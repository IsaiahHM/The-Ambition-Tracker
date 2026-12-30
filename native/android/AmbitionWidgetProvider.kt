package com.ambitiontracker.app

import android.app.PendingIntent
import android.appwidget.AppWidgetManager
import android.appwidget.AppWidgetProvider
import android.content.ComponentName
import android.content.Context
import android.content.Intent
import android.widget.RemoteViews
import org.json.JSONArray
import org.json.JSONObject
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale
import kotlin.math.abs
import kotlin.math.max
import kotlin.math.min
import kotlin.math.roundToInt

class AmbitionWidgetProvider : AppWidgetProvider() {

    companion object {
        const val ACTION_PREV_GOAL = "com.ambitiontracker.app.ACTION_PREV_GOAL"
        const val ACTION_NEXT_GOAL = "com.ambitiontracker.app.ACTION_NEXT_GOAL"
        const val ACTION_LOG_PROGRESS = "com.ambitiontracker.app.ACTION_LOG_PROGRESS"
        const val EXTRA_GOAL_ID = "extra_goal_id"

        fun refreshAllWidgets(context: Context) {
            val manager = AppWidgetManager.getInstance(context)
            val ids = manager.getAppWidgetIds(ComponentName(context, AmbitionWidgetProvider::class.java))
            if (ids.isNotEmpty()) {
                val intent = Intent(context, AmbitionWidgetProvider::class.java).apply {
                    action = AppWidgetManager.ACTION_APPWIDGET_UPDATE
                    putExtra(AppWidgetManager.EXTRA_APPWIDGET_IDS, ids)
                }
                context.sendBroadcast(intent)
            }
        }
    }

    override fun onUpdate(context: Context, appWidgetManager: AppWidgetManager, appWidgetIds: IntArray) {
        for (widgetId in appWidgetIds) {
            updateWidgetView(context, appWidgetManager, widgetId)
        }
    }

    override fun onReceive(context: Context, intent: Intent) {
        super.onReceive(context, intent)
        when (intent.action) {
            ACTION_PREV_GOAL -> {
                shiftGoalIndex(context, -1)
                refreshAllWidgets(context)
            }
            ACTION_NEXT_GOAL -> {
                shiftGoalIndex(context, 1)
                refreshAllWidgets(context)
            }
            ACTION_LOG_PROGRESS -> {
                val goalId = intent.getStringExtra(EXTRA_GOAL_ID)
                if (!goalId.isNullOrEmpty()) {
                    handleLogAction(context, goalId)
                    refreshAllWidgets(context)
                }
            }
        }
    }

    private fun shiftGoalIndex(context: Context, delta: Int) {
        val prefs = context.getSharedPreferences(AmbitionWidgetBridgePlugin.PREFS_NAME, Context.MODE_PRIVATE)
        val goals = JSONArray(prefs.getString(AmbitionWidgetBridgePlugin.KEY_SNAPSHOT, "[]") ?: "[]")
        if (goals.length() == 0) return
        val current = prefs.getInt(AmbitionWidgetBridgePlugin.KEY_ACTIVE_INDEX, 0)
        val next = ((current + delta) % goals.length() + goals.length()) % goals.length()
        prefs.edit().putInt(AmbitionWidgetBridgePlugin.KEY_ACTIVE_INDEX, next).apply()
    }

    private fun handleLogAction(context: Context, goalId: String) {
        val prefs = context.getSharedPreferences(AmbitionWidgetBridgePlugin.PREFS_NAME, Context.MODE_PRIVATE)
        val goals = JSONArray(prefs.getString(AmbitionWidgetBridgePlugin.KEY_SNAPSHOT, "[]") ?: "[]")
        val pending = JSONArray(prefs.getString(AmbitionWidgetBridgePlugin.KEY_PENDING_ACTIONS, "[]") ?: "[]")
        val nowIso = SimpleDateFormat("yyyy-MM-dd'T'HH:mm:ss'Z'", Locale.US).format(Date())

        for (i in 0 until goals.length()) {
            val g = goals.getJSONObject(i)
            if (g.optString("id") != goalId) continue

            val kind = g.optString("kind", "numeric")
            if (kind == "once-off") {
                val nextMsId = g.optString("nextMilestoneId", "")
                if (nextMsId.isNotEmpty()) {
                    val done = min(g.optInt("milestonesTotal", 1), g.optInt("milestonesDone", 0) + 1)
                    val total = max(1, g.optInt("milestonesTotal", 1))
                    g.put("milestonesDone", done)
                    g.put("overallPct", ((done.toDouble() / total) * 100.0).roundToInt())
                    g.put("overallText", "$done/$total steps")
                    g.put("nextMilestoneId", "")
                    if (done >= total) {
                        g.put("achieved", true)
                        g.put("primaryIncrementLabel", "Achieved")
                    } else {
                        g.put("primaryIncrementLabel", "Open for next step")
                    }
                    pending.put(JSONObject().apply {
                        put("type", "complete_milestone")
                        put("goalId", goalId)
                        put("milestoneId", nextMsId)
                        put("timestamp", nowIso)
                    })
                } else if (!g.optBoolean("achieved", false)) {
                    g.put("achieved", true)
                    g.put("overallPct", 100)
                    g.put("overallText", "Achieved")
                    g.put("primaryIncrementLabel", "Achieved")
                    pending.put(JSONObject().apply {
                        put("type", "achieve_onceoff")
                        put("goalId", goalId)
                        put("timestamp", nowIso)
                    })
                }
            } else {
                val delta = max(0.01, g.optDouble("primaryIncrement", 1.0))
                val target = max(0.0001, g.optDouble("target", 1.0))
                val current = g.optDouble("current", 0.0) + delta
                val unit = g.optString("unit", "")
                val unitPos = g.optString("unitPosition", "suffix")

                g.put("current", current)
                g.put("overallPct", min(100, ((current / target) * 100.0).roundToInt()))
                g.put("overallText", "${formatAmount(current, unit, unitPos)} / ${formatAmount(target, unit, unitPos)}")
                if (current >= target) g.put("achieved", true)

                if (g.optBoolean("hasBreakdown", false)) {
                    val bdTarget = max(0.0001, g.optDouble("breakdownTarget", 1.0))
                    val bdCurrent = g.optDouble("breakdownCurrent", 0.0) + delta
                    val bdLabel = g.optString("breakdownLabel", "today").lowercase(Locale.US)
                    g.put("breakdownCurrent", bdCurrent)
                    g.put("breakdownPct", min(100, ((bdCurrent / bdTarget) * 100.0).roundToInt()))
                    g.put("breakdownText", "${formatAmount(bdCurrent, unit, unitPos)} / ${formatAmount(bdTarget, unit, unitPos)} $bdLabel")
                }

                pending.put(JSONObject().apply {
                    put("type", "increment")
                    put("goalId", goalId)
                    put("delta", delta)
                    put("timestamp", nowIso)
                })
            }

            goals.put(i, g)
            break
        }

        prefs.edit()
            .putString(AmbitionWidgetBridgePlugin.KEY_SNAPSHOT, goals.toString())
            .putString(AmbitionWidgetBridgePlugin.KEY_PENDING_ACTIONS, pending.toString())
            .apply()
    }

    private fun updateWidgetView(context: Context, manager: AppWidgetManager, widgetId: Int) {
        val views = RemoteViews(context.packageName, R.layout.ambition_widget_layout)
        val prefs = context.getSharedPreferences(AmbitionWidgetBridgePlugin.PREFS_NAME, Context.MODE_PRIVATE)
        val goals = JSONArray(prefs.getString(AmbitionWidgetBridgePlugin.KEY_SNAPSHOT, "[]") ?: "[]")

        // Tap title/background to open app
        val launchIntent = context.packageManager.getLaunchIntentForPackage(context.packageName)
        if (launchIntent != null) {
            val openPi = PendingIntent.getActivity(
                context, 0, launchIntent,
                PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
            )
            views.setOnClickPendingIntent(R.id.widget_title, openPi)
        }

        if (goals.length() == 0) {
            views.setTextViewText(R.id.widget_theme_label, "THE AMBITION TRACKER")
            views.setTextViewText(R.id.widget_title, "Open app to add a goal")
            views.setTextViewText(R.id.widget_progress_text, "")
            views.setTextViewText(R.id.widget_overall_badge, "0%")
            views.setProgressBar(R.id.widget_progress_bar, 100, 0, false)
            views.setTextViewText(R.id.widget_action_btn, "OPEN APP")
            manager.updateAppWidget(widgetId, views)
            return
        }

        val rawIdx = prefs.getInt(AmbitionWidgetBridgePlugin.KEY_ACTIVE_INDEX, 0)
        val idx = ((rawIdx % goals.length()) + goals.length()) % goals.length()
        val g = goals.getJSONObject(idx)

        val goalId = g.optString("id")
        val hasBreakdown = g.optBoolean("hasBreakdown", false)
        val barPct = if (hasBreakdown) g.optInt("breakdownPct", 0) else g.optInt("overallPct", 0)
        val achieved = g.optBoolean("achieved", false)

        views.setTextViewText(R.id.widget_theme_label, g.optString("themeLabel", "GOAL").uppercase(Locale.US))
        views.setTextViewText(R.id.widget_title, g.optString("title", "Goal"))
        views.setTextViewText(R.id.widget_counter, "${idx + 1}/${goals.length()}")
        views.setTextViewText(
            R.id.widget_progress_text,
            if (hasBreakdown) g.optString("breakdownText") else g.optString("overallText")
        )
        views.setTextViewText(
            R.id.widget_overall_badge,
            if (hasBreakdown) "${g.optInt("overallPct")}% of ${g.optString("timeframeShort")}" else "${g.optInt("overallPct")}%"
        )
        views.setProgressBar(R.id.widget_progress_bar, 100, min(100, max(0, barPct)), false)
        views.setTextViewText(
            R.id.widget_action_btn,
            if (achieved) "✓ ACHIEVED" else g.optString("primaryIncrementLabel", "+1")
        )

        views.setOnClickPendingIntent(R.id.widget_prev_btn, makeBroadcastPi(context, ACTION_PREV_GOAL, 101))
        views.setOnClickPendingIntent(R.id.widget_next_btn, makeBroadcastPi(context, ACTION_NEXT_GOAL, 102))

        val logIntent = Intent(context, AmbitionWidgetProvider::class.java).apply {
            action = ACTION_LOG_PROGRESS
            putExtra(EXTRA_GOAL_ID, goalId)
        }
        val logPi = PendingIntent.getBroadcast(
            context, 103, logIntent,
            PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
        )
        views.setOnClickPendingIntent(R.id.widget_action_btn, logPi)

        manager.updateAppWidget(widgetId, views)
    }

    private fun makeBroadcastPi(context: Context, action: String, reqCode: Int): PendingIntent {
        val intent = Intent(context, AmbitionWidgetProvider::class.java).apply {
            this.action = action
        }
        return PendingIntent.getBroadcast(
            context, reqCode, intent,
            PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
        )
    }

    private fun formatAmount(value: Double, unit: String, position: String): String {
        val num = if (abs(value - value.roundToInt()) < 0.005) {
            value.roundToInt().toString()
        } else {
            String.format(Locale.US, "%.2f", value).replace(Regex("\\.?0+$"), "")
        }
        if (unit.isEmpty()) return num
        return if (position == "prefix" || unit == "$") "$unit$num" else "$num $unit"
    }
}
