import Foundation
import Capacitor
import WidgetKit

@objc(AmbitionWidgetBridgePlugin)
public class AmbitionWidgetBridgePlugin: CAPPlugin, CAPBridgedPlugin {
    public let identifier = "AmbitionWidgetBridgePlugin"
    public let jsName = "AmbitionWidgetBridge"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "syncGoals", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "consumePendingActions", returnType: CAPPluginReturnPromise)
    ]

    private let appGroupId = "group.com.ambitiontracker.shared"
    private let snapshotKey = "ambition_widget_snapshot_v1"
    private let pendingActionsKey = "ambition_widget_pending_actions_v1"

    @objc func syncGoals(_ call: CAPPluginCall) {
        guard let snapshotJson = call.getString("widgetSnapshotJson") else {
            call.reject("Missing widgetSnapshotJson")
            return
        }

        if let defaults = UserDefaults(suiteName: appGroupId) {
            defaults.set(snapshotJson, forKey: snapshotKey)
            defaults.synchronize()
        }

        if #available(iOS 14.0, *) {
            WidgetCenter.shared.reloadAllTimelines()
        }

        call.resolve(["ok": true])
    }

    @objc func consumePendingActions(_ call: CAPPluginCall) {
        guard let defaults = UserDefaults(suiteName: appGroupId) else {
            call.resolve(["actionsJson": "[]"])
            return
        }

        let actionsJson = defaults.string(forKey: pendingActionsKey) ?? "[]"
        defaults.set("[]", forKey: pendingActionsKey)
        defaults.synchronize()

        call.resolve(["actionsJson": actionsJson])
    }
}
