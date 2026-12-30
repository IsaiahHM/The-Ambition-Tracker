import WidgetKit
import SwiftUI
import AppIntents

// MARK: - Shared App Group Store

private let kAppGroupId = "group.com.ambitiontracker.shared"
private let kSnapshotKey = "ambition_widget_snapshot_v1"
private let kPendingActionsKey = "ambition_widget_pending_actions_v1"
private let kActiveIndexKey = "ambition_widget_active_index_v1"

struct WidgetGoal: Codable, Identifiable {
    let id: String
    let title: String
    let theme: String
    let themeLabel: String
    let accentHex: String
    let kind: String
    let unit: String
    let unitPosition: String
    var target: Double
    var current: Double
    var overallPct: Int
    var overallText: String
    var achieved: Bool
    let hasBreakdown: Bool
    let breakdownLabel: String
    let breakdownPeriodKey: String
    var breakdownCurrent: Double
    let breakdownTarget: Double
    var breakdownPct: Int
    var breakdownText: String
    let timeframeShort: String
    let primaryIncrement: Double
    var primaryIncrementLabel: String
    var nextMilestoneId: String
    var nextMilestoneText: String
    var milestonesDone: Int
    let milestonesTotal: Int
}

struct PendingWidgetAction: Codable {
    let type: String // "increment" | "complete_milestone" | "achieve_onceoff"
    let goalId: String
    let delta: Double?
    let milestoneId: String?
    let timestamp: String
}

enum SharedWidgetStore {
    static var defaults: UserDefaults? {
        UserDefaults(suiteName: kAppGroupId)
    }

    static func loadGoals() -> [WidgetGoal] {
        guard let json = defaults?.string(forKey: kSnapshotKey),
              let data = json.data(using: .utf8),
              let decoded = try? JSONDecoder().decode([WidgetGoal].self, from: data) else {
            return []
        }
        return decoded
    }

    static func saveGoals(_ goals: [WidgetGoal]) {
        if let data = try? JSONEncoder().encode(goals),
           let json = String(data: data, encoding: .utf8) {
            defaults?.set(json, forKey: kSnapshotKey)
            defaults?.synchronize()
        }
    }

    static func activeIndex(count: Int) -> Int {
        guard count > 0 else { return 0 }
        let idx = defaults?.integer(forKey: kActiveIndexKey) ?? 0
        return ((idx % count) + count) % count
    }

    static func shiftIndex(by delta: Int) {
        let goals = loadGoals()
        guard !goals.isEmpty else { return }
        let next = ((activeIndex(count: goals.count) + delta) % goals.count + goals.count) % goals.count
        defaults?.set(next, forKey: kActiveIndexKey)
        defaults?.synchronize()
    }

    static func enqueueAction(_ action: PendingWidgetAction) {
        var existing: [PendingWidgetAction] = []
        if let json = defaults?.string(forKey: kPendingActionsKey),
           let data = json.data(using: .utf8),
           let decoded = try? JSONDecoder().decode([PendingWidgetAction].self, from: data) {
            existing = decoded
        }
        existing.append(action)
        if let data = try? JSONEncoder().encode(existing),
           let json = String(data: data, encoding: .utf8) {
            defaults?.set(json, forKey: kPendingActionsKey)
            defaults?.synchronize()
        }
    }

    static func formatNum(_ value: Double) -> String {
        if abs(value - value.rounded()) < 0.005 {
            return String(Int(value.rounded()))
        }
        return String(format: "%.2f", value)
            .replacingOccurrences(of: #"\.?0+$"#, with: "", options: .regularExpression)
    }

    static func formatAmount(_ value: Double, unit: String, position: String) -> String {
        let num = formatNum(value)
        if unit.isEmpty { return num }
        if position == "prefix" || unit == "$" { return "\(unit)\(num)" }
        return "\(num) \(unit)"
    }
}

// MARK: - Interactive AppIntents (iOS 17+)

@available(iOS 17.0, *)
struct CycleGoalIntent: AppIntent {
    static var title: LocalizedStringResource = "Cycle Goal"
    @Parameter(title: "Direction") var direction: Int

    init() { self.direction = 1 }
    init(direction: Int) { self.direction = direction }

    func perform() async throws -> some IntentResult {
        SharedWidgetStore.shiftIndex(by: direction)
        WidgetCenter.shared.reloadAllTimelines()
        return .result()
    }
}

@available(iOS 17.0, *)
struct LogGoalActionIntent: AppIntent {
    static var title: LocalizedStringResource = "Log Goal Progress"
    @Parameter(title: "Goal ID") var goalId: String

    init() { self.goalId = "" }
    init(goalId: String) { self.goalId = goalId }

    func perform() async throws -> some IntentResult {
        var goals = SharedWidgetStore.loadGoals()
        guard let idx = goals.firstIndex(where: { $0.id == goalId }) else {
            return .result()
        }

        let nowIso = ISO8601DateFormatter().string(from: Date())
        var g = goals[idx]

        if g.kind == "once-off" {
            if !g.nextMilestoneId.isEmpty {
                let completedId = g.nextMilestoneId
                g.milestonesDone = min(g.milestonesTotal, g.milestonesDone + 1)
                g.overallPct = g.milestonesTotal > 0 ? Int(round(Double(g.milestonesDone) / Double(g.milestonesTotal) * 100.0)) : 100
                g.overallText = "\(g.milestonesDone)/\(g.milestonesTotal) steps"
                g.nextMilestoneId = ""
                g.nextMilestoneText = ""
                if g.milestonesDone >= g.milestonesTotal {
                    g.achieved = true
                    g.primaryIncrementLabel = "Achieved"
                } else {
                    g.primaryIncrementLabel = "Open for next step"
                }
                SharedWidgetStore.enqueueAction(PendingWidgetAction(
                    type: "complete_milestone",
                    goalId: g.id,
                    delta: nil,
                    milestoneId: completedId,
                    timestamp: nowIso
                ))
            } else if !g.achieved {
                g.achieved = true
                g.overallPct = 100
                g.overallText = "Achieved"
                g.primaryIncrementLabel = "Achieved"
                SharedWidgetStore.enqueueAction(PendingWidgetAction(
                    type: "achieve_onceoff",
                    goalId: g.id,
                    delta: nil,
                    milestoneId: nil,
                    timestamp: nowIso
                ))
            }
        } else {
            let delta = max(0.01, g.primaryIncrement)
            g.current += delta
            g.overallPct = min(100, Int(round((g.current / max(0.0001, g.target)) * 100.0)))
            g.overallText = "\(SharedWidgetStore.formatAmount(g.current, unit: g.unit, position: g.unitPosition)) / \(SharedWidgetStore.formatAmount(g.target, unit: g.unit, position: g.unitPosition))"
            if g.current >= g.target { g.achieved = true }

            if g.hasBreakdown && g.breakdownTarget > 0 {
                g.breakdownCurrent += delta
                g.breakdownPct = min(100, Int(round((g.breakdownCurrent / g.breakdownTarget) * 100.0)))
                g.breakdownText = "\(SharedWidgetStore.formatAmount(g.breakdownCurrent, unit: g.unit, position: g.unitPosition)) / \(SharedWidgetStore.formatAmount(g.breakdownTarget, unit: g.unit, position: g.unitPosition)) \(g.breakdownLabel.lowercased())"
            }

            SharedWidgetStore.enqueueAction(PendingWidgetAction(
                type: "increment",
                goalId: g.id,
                delta: delta,
                milestoneId: nil,
                timestamp: nowIso
            ))
        }

        goals[idx] = g
        SharedWidgetStore.saveGoals(goals)
        WidgetCenter.shared.reloadAllTimelines()
        return .result()
    }
}

// MARK: - Timeline Provider

struct AmbitionEntry: TimelineEntry {
    let date: Date
    let goal: WidgetGoal?
    let index: Int
    let totalCount: Int
}

struct AmbitionProvider: TimelineProvider {
    func placeholder(in context: Context) -> AmbitionEntry {
        AmbitionEntry(date: Date(), goal: nil, index: 0, totalCount: 0)
    }

    func getSnapshot(in context: Context, completion: @escaping (AmbitionEntry) -> Void) {
        completion(currentEntry())
    }

    func getTimeline(in context: Context, completion: @escaping (Timeline<AmbitionEntry>) -> Void) {
        let entry = currentEntry()
        let nextRefresh = Calendar.current.date(byAdding: .minute, value: 30, to: Date()) ?? Date().addingTimeInterval(1800)
        completion(Timeline(entries: [entry], policy: .after(nextRefresh)))
    }

    private func currentEntry() -> AmbitionEntry {
        let goals = SharedWidgetStore.loadGoals()
        guard !goals.isEmpty else {
            return AmbitionEntry(date: Date(), goal: nil, index: 0, totalCount: 0)
        }
        let idx = SharedWidgetStore.activeIndex(count: goals.count)
        return AmbitionEntry(date: Date(), goal: goals[idx], index: idx, totalCount: goals.count)
    }
}

// MARK: - Color Helper

extension Color {
    init(hex: String) {
        let cleaned = hex.trimmingCharacters(in: CharacterSet.alphanumerics.inverted)
        var int: UInt64 = 0
        Scanner(string: cleaned).scanHexInt64(&int)
        let r = Double((int >> 16) & 0xFF) / 255.0
        let g = Double((int >> 8) & 0xFF) / 255.0
        let b = Double(int & 0xFF) / 255.0
        self.init(red: r, green: g, blue: b)
    }
}

// MARK: - SwiftUI Widget Views (Medium 4x2 & Small 2x2)

struct AmbitionWidgetEntryView: View {
    @Environment(\.widgetFamily) var family
    var entry: AmbitionEntry

    private let bgColor = Color(hex: "#0b0d0f")
    private let panelColor = Color(hex: "#161a1f")
    private let steelColor = Color(hex: "#d6dee6")
    private let brassColor = Color(hex: "#c89b54")

    var body: some View {
        Group {
            if let goal = entry.goal {
                if family == .systemSmall {
                    smallView(goal: goal)
                } else {
                    mediumView(goal: goal)
                }
            } else {
                VStack(spacing: 6) {
                    Text("THE AMBITION TRACKER")
                        .font(.system(size: 10, weight: .bold, design: .monospaced))
                        .foregroundColor(brassColor)
                    Text("Open app to add your first goal")
                        .font(.system(size: 12))
                        .foregroundColor(.gray)
                }
                .frame(maxWidth: .infinity, maxHeight: .infinity)
            }
        }
        .containerBackground(bgColor, for: .widget)
    }

    private func mediumView(goal: WidgetGoal) -> some View {
        let accent = Color(hex: goal.accentHex)
        let barPct = goal.hasBreakdown ? goal.breakdownPct : goal.overallPct

        return VStack(alignment: .leading, spacing: 8) {
            // Header row with title & Prev/Next controls
            HStack(spacing: 6) {
                VStack(alignment: .leading, spacing: 2) {
                    Text(goal.themeLabel.uppercased())
                        .font(.system(size: 9, weight: .bold, design: .monospaced))
                        .foregroundColor(accent)
                    Text(goal.title)
                        .font(.system(size: 15, weight: .bold))
                        .foregroundColor(.white)
                        .lineLimit(1)
                }
                Spacer()
                if entry.totalCount > 1, #available(iOS 17.0, *) {
                    HStack(spacing: 4) {
                        Button(intent: CycleGoalIntent(direction: -1)) {
                            Text("‹")
                                .font(.system(size: 14, weight: .bold))
                                .frame(width: 24, height: 24)
                                .background(panelColor)
                                .foregroundColor(steelColor)
                                .overlay(Rectangle().stroke(Color.white.opacity(0.18), lineWidth: 1))
                        }
                        .buttonStyle(.plain)

                        Text("\(entry.index + 1)/\(entry.totalCount)")
                            .font(.system(size: 10, weight: .semibold, design: .monospaced))
                            .foregroundColor(.gray)

                        Button(intent: CycleGoalIntent(direction: 1)) {
                            Text("›")
                                .font(.system(size: 14, weight: .bold))
                                .frame(width: 24, height: 24)
                                .background(panelColor)
                                .foregroundColor(steelColor)
                                .overlay(Rectangle().stroke(Color.white.opacity(0.18), lineWidth: 1))
                        }
                        .buttonStyle(.plain)
                    }
                }
            }

            // Progress readout (Breakdown primary + Overall badge)
            HStack {
                Text(goal.hasBreakdown ? goal.breakdownText : goal.overallText)
                    .font(.system(size: 12, weight: .semibold, design: .monospaced))
                    .foregroundColor(steelColor)
                    .lineLimit(1)
                Spacer()
                Text(goal.hasBreakdown ? "\(goal.overallPct)% of \(goal.timeframeShort)" : "\(goal.overallPct)%")
                    .font(.system(size: 10, weight: .bold, design: .monospaced))
                    .padding(.horizontal, 6)
                    .padding(.vertical, 2)
                    .background(panelColor)
                    .foregroundColor(brassColor)
                    .overlay(Rectangle().stroke(brassColor.opacity(0.45), lineWidth: 1))
            }

            // Sharp boxy progress bar
            GeometryReader { geo in
                ZStack(alignment: .leading) {
                    Rectangle().fill(panelColor)
                    Rectangle()
                        .fill(accent)
                        .frame(width: geo.size.width * CGFloat(min(100, max(0, barPct))) / 100.0)
                }
            }
            .frame(height: 8)

            // Action button (+Increment or Complete Next Milestone)
            if #available(iOS 17.0, *) {
                Button(intent: LogGoalActionIntent(goalId: goal.id)) {
                    Text(goal.achieved ? "✓ ACHIEVED" : goal.primaryIncrementLabel)
                        .font(.system(size: 12, weight: .heavy, design: .monospaced))
                        .frame(maxWidth: .infinity)
                        .padding(.vertical, 7)
                        .background(goal.achieved ? brassColor.opacity(0.25) : steelColor)
                        .foregroundColor(goal.achieved ? brassColor : bgColor)
                }
                .buttonStyle(.plain)
            }
        }
        .padding(12)
    }

    private func smallView(goal: WidgetGoal) -> some View {
        let accent = Color(hex: goal.accentHex)
        let barPct = goal.hasBreakdown ? goal.breakdownPct : goal.overallPct

        return VStack(alignment: .leading, spacing: 6) {
            HStack {
                Text(goal.themeLabel.uppercased())
                    .font(.system(size: 8, weight: .bold, design: .monospaced))
                    .foregroundColor(accent)
                    .lineLimit(1)
                Spacer()
                if entry.totalCount > 1, #available(iOS 17.0, *) {
                    Button(intent: CycleGoalIntent(direction: 1)) {
                        Text("›")
                            .font(.system(size: 13, weight: .bold))
                            .frame(width: 22, height: 22)
                            .background(panelColor)
                            .foregroundColor(steelColor)
                    }
                    .buttonStyle(.plain)
                }
            }

            Text(goal.title)
                .font(.system(size: 13, weight: .bold))
                .foregroundColor(.white)
                .lineLimit(2)

            Spacer()

            Text(goal.hasBreakdown ? "\(goal.breakdownPct)% today · \(goal.overallPct)%" : "\(goal.overallPct)%")
                .font(.system(size: 10, weight: .bold, design: .monospaced))
                .foregroundColor(brassColor)

            GeometryReader { geo in
                ZStack(alignment: .leading) {
                    Rectangle().fill(panelColor)
                    Rectangle()
                        .fill(accent)
                        .frame(width: geo.size.width * CGFloat(min(100, max(0, barPct))) / 100.0)
                }
            }
            .frame(height: 6)

            if #available(iOS 17.0, *) {
                Button(intent: LogGoalActionIntent(goalId: goal.id)) {
                    Text(goal.achieved ? "✓ DONE" : goal.primaryIncrementLabel)
                        .font(.system(size: 11, weight: .heavy, design: .monospaced))
                        .lineLimit(1)
                        .frame(maxWidth: .infinity)
                        .padding(.vertical, 6)
                        .background(goal.achieved ? brassColor.opacity(0.25) : steelColor)
                        .foregroundColor(goal.achieved ? brassColor : bgColor)
                }
                .buttonStyle(.plain)
            }
        }
        .padding(10)
    }
}

@main
struct AmbitionWidget: Widget {
    let kind: String = "AmbitionWidget"

    var body: some WidgetConfiguration {
        StaticConfiguration(kind: kind, provider: AmbitionProvider()) { entry in
            AmbitionWidgetEntryView(entry: entry)
        }
        .configurationDisplayName("The Ambition Tracker")
        .description("Cycle through your goals and log progress directly from your Home Screen.")
        .supportedFamilies([.systemSmall, .systemMedium])
    }
}
