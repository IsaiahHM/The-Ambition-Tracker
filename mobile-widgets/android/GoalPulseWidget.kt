package com.goalpulse.widget

import android.content.Context
import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.datastore.preferences.core.Preferences
import androidx.datastore.preferences.core.intPreferencesKey
import androidx.datastore.preferences.core.stringPreferencesKey
import androidx.glance.Button
import androidx.glance.GlanceId
import androidx.glance.GlanceModifier
import androidx.glance.action.ActionParameters
import androidx.glance.action.actionParametersOf
import androidx.glance.appwidget.GlanceAppWidget
import androidx.glance.appwidget.GlanceAppWidgetReceiver
import androidx.glance.appwidget.LinearProgressIndicator
import androidx.glance.appwidget.action.ActionCallback
import androidx.glance.appwidget.action.actionRunCallback
import androidx.glance.appwidget.provideContent
import androidx.glance.appwidget.state.updateAppWidgetState
import androidx.glance.background
import androidx.glance.currentState
import androidx.glance.layout.Alignment
import androidx.glance.layout.Column
import androidx.glance.layout.Row
import androidx.glance.layout.Spacer
import androidx.glance.layout.fillMaxSize
import androidx.glance.layout.fillMaxWidth
import androidx.glance.layout.height
import androidx.glance.layout.padding
import androidx.glance.layout.width
import androidx.glance.text.FontWeight
import androidx.glance.text.Text
import androidx.glance.text.TextStyle
import androidx.glance.unit.ColorProvider
import org.json.JSONArray
import org.json.JSONObject
import kotlin.math.min

object GoalKeys {
    val GOALS_JSON = stringPreferencesKey("goalpulse_goals_json")
    val CURRENT_INDEX = intPreferencesKey("goalpulse_current_index")
    val PARAM_DELTA = ActionParameters.Key<Double>("delta")
    val PARAM_DIR = ActionParameters.Key<Int>("direction")
}

class GoalPulseWidget : GlanceAppWidget() {

    override suspend fun provideGlance(context: Context, id: GlanceId) {
        provideContent {
            val prefs = currentState<Preferences>()
            val goals = parseGoals(prefs[GoalKeys.GOALS_JSON])
            val rawIndex = prefs[GoalKeys.CURRENT_INDEX] ?: 0
            val index = if (goals.isEmpty()) 0 else ((rawIndex % goals.size) + goals.size) % goals.size
            val goal = goals[index]
            WidgetContent(goal = goal, index = index, total = goals.size)
        }
    }

    @Composable
    private fun WidgetContent(goal: JSONObject, index: Int, total: Int) {
        val title = goal.optString("title", "Run 100 km")
        val target = goal.optDouble("target", 100.0).coerceAtLeast(0.01)
        val current = goal.optDouble("current", 42.0)
        val unit = goal.optString("unit", "km")
        val theme = goal.optString("theme", "running")
        val accent = themeColor(theme)
        val progress = min(1f, (current / target).toFloat().coerceAtLeast(0f))
        val increments = goal.optJSONArray("increments") ?: JSONArray(listOf(1.0, 3.0, 5.0))

        Column(
            modifier = GlanceModifier
                .fillMaxSize()
                .background(Color(0xFF000000))
                .padding(14.dp),
            verticalAlignment = Alignment.Vertical.CenterVertically
        ) {
            Row(
                modifier = GlanceModifier.fillMaxWidth(),
                verticalAlignment = Alignment.Vertical.CenterVertically
            ) {
                Text(
                    text = title,
                    style = TextStyle(
                        color = ColorProvider(Color.White),
                        fontSize = 16.sp,
                        fontWeight = FontWeight.Bold
                    ),
                    modifier = GlanceModifier.defaultWeight()
                )
                Button(
                    text = "‹",
                    onClick = actionRunCallback<CycleGoalAction>(
                        actionParametersOf(GoalKeys.PARAM_DIR to -1)
                    )
                )
                Spacer(GlanceModifier.width(4.dp))
                Button(
                    text = "›",
                    onClick = actionRunCallback<CycleGoalAction>(
                        actionParametersOf(GoalKeys.PARAM_DIR to 1)
                    )
                )
            }

            Spacer(GlanceModifier.height(8.dp))

            LinearProgressIndicator(
                progress = progress,
                modifier = GlanceModifier.fillMaxWidth().height(8.dp),
                color = ColorProvider(accent),
                backgroundColor = ColorProvider(Color(0xFF1E1E28))
            )

            Spacer(GlanceModifier.height(6.dp))

            Text(
                text = "${(progress * 100).toInt()}% • ${current.toInt()} / ${target.toInt()} $unit  (${index + 1}/$total)",
                style = TextStyle(color = ColorProvider(Color(0xFFB4B4C7)), fontSize = 12.sp)
            )

            Spacer(GlanceModifier.height(10.dp))

            Row(modifier = GlanceModifier.fillMaxWidth()) {
                val count = min(3, increments.length())
                for (i in 0 until count) {
                    val inc = increments.optDouble(i, 1.0)
                    Button(
                        text = "+${inc.let { if (it % 1.0 == 0.0) it.toInt().toString() else it.toString() }}",
                        onClick = actionRunCallback<IncrementGoalAction>(
                            actionParametersOf(GoalKeys.PARAM_DELTA to inc)
                        )
                    )
                    if (i < count - 1) Spacer(GlanceModifier.width(6.dp))
                }
            }
        }
    }

    private fun themeColor(theme: String): Color = when (theme) {
        "running" -> Color(0xFF10B981)
        "swimming" -> Color(0xFF06B6D4)
        "saving" -> Color(0xFFF59E0B)
        "studying" -> Color(0xFF8B5CF6)
        "cycling" -> Color(0xFFF97316)
        "fitness" -> Color(0xFFF43F5E)
        else -> Color(0xFFA855F7)
    }

    private fun parseGoals(raw: String?): List<JSONObject> {
        if (!raw.isNullOrBlank()) {
            val arr = JSONArray(raw)
            return List(arr.length()) { arr.getJSONObject(it) }
        }
        return listOf(
            JSONObject().apply {
                put("id", "goal_run_100")
                put("title", "Run 100 km")
                put("theme", "running")
                put("target", 100.0)
                put("current", 42.0)
                put("unit", "km")
                put("increments", JSONArray(listOf(1.0, 3.0, 5.0)))
            },
            JSONObject().apply {
                put("id", "goal_save_200")
                put("title", "Save $200")
                put("theme", "saving")
                put("target", 200.0)
                put("current", 85.0)
                put("unit", "$")
                put("increments", JSONArray(listOf(5.0, 10.0, 25.0)))
            }
        )
    }
}

class CycleGoalAction : ActionCallback {
    override suspend fun onAction(
        context: Context,
        glanceId: GlanceId,
        parameters: ActionParameters
    ) {
        val dir = parameters[GoalKeys.PARAM_DIR] ?: 1
        updateAppWidgetState(context, glanceId) { prefs ->
            val current = prefs[GoalKeys.CURRENT_INDEX] ?: 0
            prefs[GoalKeys.CURRENT_INDEX] = current + dir
        }
        GoalPulseWidget().update(context, glanceId)
    }
}

class IncrementGoalAction : ActionCallback {
    override suspend fun onAction(
        context: Context,
        glanceId: GlanceId,
        parameters: ActionParameters
    ) {
        val delta = parameters[GoalKeys.PARAM_DELTA] ?: 1.0
        updateAppWidgetState(context, glanceId) { prefs ->
            val raw = prefs[GoalKeys.GOALS_JSON]
            val arr = if (!raw.isNullOrBlank()) JSONArray(raw) else JSONArray().apply {
                put(JSONObject().apply {
                    put("id", "goal_run_100")
                    put("title", "Run 100 km")
                    put("theme", "running")
                    put("target", 100.0)
                    put("current", 42.0)
                    put("unit", "km")
                    put("increments", JSONArray(listOf(1.0, 3.0, 5.0)))
                })
            }
            val idx = ((prefs[GoalKeys.CURRENT_INDEX] ?: 0) % arr.length() + arr.length()) % arr.length()
            val obj = arr.getJSONObject(idx)
            obj.put("current", obj.optDouble("current", 0.0) + delta)
            prefs[GoalKeys.GOALS_JSON] = arr.toString()
        }
        GoalPulseWidget().update(context, glanceId)
    }
}

class GoalPulseWidgetReceiver : GlanceAppWidgetReceiver() {
    override val glanceAppWidget: GlanceAppWidget = GoalPulseWidget()
}
