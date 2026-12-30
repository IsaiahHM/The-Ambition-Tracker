package com.ambitiontracker.app

import android.content.Context
import com.getcapacitor.JSObject
import com.getcapacitor.Plugin
import com.getcapacitor.PluginCall
import com.getcapacitor.PluginMethod
import com.getcapacitor.annotation.CapacitorPlugin

@CapacitorPlugin(name = "AmbitionWidgetBridge")
class AmbitionWidgetBridgePlugin : Plugin() {

    companion object {
        const val PREFS_NAME = "ambition_tracker_widget_prefs"
        const val KEY_SNAPSHOT = "ambition_widget_snapshot_v1"
        const val KEY_PENDING_ACTIONS = "ambition_widget_pending_actions_v1"
        const val KEY_ACTIVE_INDEX = "ambition_widget_active_index_v1"
    }

    @PluginMethod
    fun syncGoals(call: PluginCall) {
        val snapshotJson = call.getString("widgetSnapshotJson")
        if (snapshotJson == null) {
            call.reject("Missing widgetSnapshotJson")
            return
        }

        val prefs = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
        prefs.edit().putString(KEY_SNAPSHOT, snapshotJson).apply()

        AmbitionWidgetProvider.refreshAllWidgets(context)

        val ret = JSObject()
        ret.put("ok", true)
        call.resolve(ret)
    }

    @PluginMethod
    fun consumePendingActions(call: PluginCall) {
        val prefs = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
        val actionsJson = prefs.getString(KEY_PENDING_ACTIONS, "[]") ?: "[]"
        prefs.edit().putString(KEY_PENDING_ACTIONS, "[]").apply()

        val ret = JSObject()
        ret.put("actionsJson", actionsJson)
        call.resolve(ret)
    }
}
