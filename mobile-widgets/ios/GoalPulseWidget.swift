import WidgetKit
import SwiftUI
import AppIntents

// MARK: - Shared Goal Model & App Group Store

struct GoalItem: Codable, Identifiable {
    let id: String
    var title: String
    var theme: String
    var target: Double
    var current: Double
    var unit: String
    var breakdownLabel: String?
    var breakdownCurrent: Double?
    var breakdownTarget: Double?
    var increments: [Double]
    var achieved: Bool
}

enum GoalWidgetStore {
    static let appGroup = "group.com.goalpulse.shared"
    static let goalsKey = "goalpulse_widget_goals"
    static let indexKey = "goalpulse_widget_index"

    static var defaults: UserDefaults {
        UserDefaults(suiteName: appGroup) ?? .standard
    }

    static func loadGoals() -> [GoalItem] {
        guard let data = defaults.data(forKey: goalsKey),
              let decoded = try? JSONDecoder().decode([GoalItem].self, from: data),
              !decoded.isEmpty else {
            return [
                GoalItem(
                    id: "goal_run_100",
                    title: "Run 100 km",
                    theme: "running",
                    target: 100,
                    current: 42,
                    unit: "km",
                    breakdownLabel: "Today",
                    breakdownCurrent: 2,
                    breakdownTarget: 3.33,
                    increments: [1, 3, 5],
                    achieved: false
                ),
                GoalItem(
                    id: "goal_save_200",
                    title: "Save $200",
                    theme: "saving",
                    target: 200,
                    current: 85,
                    unit: "$",
                    breakdownLabel: "This Month",
                    breakdownCurrent: 10,
                    breakdownTarget: 16.67,
                    increments: [5, 10, 25],
                    achieved: false
                )
            ]
        }
        return decoded
    }

    static func saveGoals(_ goals: [GoalItem]) {
        if let data = try? JSONEncoder().encode(goals) {
            defaults.set(data, forKey: goalsKey)
        }
    }

    static func currentIndex(count: Int) -> Int {
        guard count > 0 else { return 0 }
        let idx = defaults.integer(forKey: indexKey)
        return ((idx % count) + count) % count
    }

    static func setIndex(_ idx: Int) {
        defaults.set(idx, forKey: indexKey)
    }

    static func accentColor(for theme: String) -> Color {
        switch theme {
        case "running": return Color(red: 0.06, green: 0.73, blue: 0.51)
        case "swimming": return Color(red: 0.02, green: 0.71, blue: 0.83)
        case "saving": return Color(red: 0.96, green: 0.62, blue: 0.04)
        case "studying": return Color(red: 0.55, green: 0.36, blue: 0.96)
        case "cycling": return Color(red: 0.98, green: 0.45, blue: 0.09)
        case "fitness": return Color(red: 0.96, green: 0.25, blue: 0.37)
        default: return Color(red: 0.66, green: 0.33, blue: 0.97)
        }
    }
}

// MARK: - Interactive App Intents (iOS 17+)

struct NextGoalIntent: AppIntent {
    static var title: LocalizedStringResource = "Next Goal"
    func perform() async throws -> some IntentResult {
        let goals = GoalWidgetStore.loadGoals()
        let next = GoalWidgetStore.currentIndex(count: goals.count) + 1
        GoalWidgetStore.setIndex(next)
        return .result()
    }
}

struct PrevGoalIntent: AppIntent {
    static var title: LocalizedStringResource = "Previous Goal"
    func perform() async throws -> some IntentResult {
        let goals = GoalWidgetStore.loadGoals()
        let prev = GoalWidgetStore.currentIndex(count: goals.count) - 1
        GoalWidgetStore.setIndex(prev)
        return .result()
    }
}

struct IncrementGoalIntent: AppIntent {
    static var title: LocalizedStringResource = "Add Progress"

    @Parameter(title: "Goal ID")
    var goalId: String

    @Parameter(title: "Amount")
    var amount: Double

    init() {}
    init(goalId: String, amount: Double) {
        self.goalId = goalId
        self.amount = amount
    }

    func perform() async throws -> some IntentResult {
        var goals = GoalWidgetStore.loadGoals()
        if let idx = goals.firstIndex(where: { $0.id == goalId }) {
            goals[idx].current += amount
            if let bc = goals[idx].breakdownCurrent {
                goals[idx].breakdownCurrent = bc + amount
            }
            if goals[idx].current >= goals[idx].target {
                goals[idx].achieved = true
            }
            GoalWidgetStore.saveGoals(goals)
        }
        return .result()
    }
}

// MARK: - Timeline Provider & View

struct GoalPulseEntry: TimelineEntry {
    let date: Date
    let goal: GoalItem
    let index: Int
    let total: Int
}

struct GoalPulseProvider: TimelineProvider {
    func placeholder(in context: Context) -> GoalPulseEntry {
        let goals = GoalWidgetStore.loadGoals()
        return GoalPulseEntry(date: .now, goal: goals[0], index: 0, total: goals.count)
    }

    func getSnapshot(in context: Context, completion: @escaping (GoalPulseEntry) -> Void) {
        let goals = GoalWidgetStore.loadGoals()
        let idx = GoalWidgetStore.currentIndex(count: goals.count)
        completion(GoalPulseEntry(date: .now, goal: goals[idx], index: idx, total: goals.count))
    }

    func getTimeline(in context: Context, completion: @escaping (Timeline<GoalPulseEntry>) -> Void) {
        let goals = GoalWidgetStore.loadGoals()
        let idx = GoalWidgetStore.currentIndex(count: goals.count)
        let entry = GoalPulseEntry(date: .now, goal: goals[idx], index: idx, total: goals.count)
        completion(Timeline(entries: [entry], policy: .never))
    }
}

struct GoalPulseWidgetView: View {
    let entry: GoalPulseEntry

    var accent: Color {
        GoalWidgetStore.accentColor(for: entry.goal.theme)
    }

    var progress: Double {
        min(1.0, max(0.0, entry.goal.current / max(0.01, entry.goal.target)))
    }

    var body: some View {
        VStack(alignment: .leading, spacing: 8) {
            HStack {
                Text(entry.goal.title)
                    .font(.headline)
                    .foregroundStyle(.white)
                    .lineLimit(1)
                Spacer()
                Button(intent: PrevGoalIntent()) {
                    Image(systemName: "chevron.left.circle.fill")
                        .foregroundStyle(.white.opacity(0.75))
                }
                .buttonStyle(.plain)
                Button(intent: NextGoalIntent()) {
                    Image(systemName: "chevron.right.circle.fill")
                        .foregroundStyle(.white.opacity(0.75))
                }
                .buttonStyle(.plain)
            }

            if let label = entry.goal.breakdownLabel,
               let bc = entry.goal.breakdownCurrent,
               let bt = entry.goal.breakdownTarget {
                Text("\(label): \(String(format: "%.1f", bc)) / \(String(format: "%.1f", bt)) \(entry.goal.unit)")
                    .font(.caption2)
                    .foregroundStyle(.white.opacity(0.75))
            }

            ProgressView(value: progress)
                .tint(accent)

            HStack {
                Text("\(Int(progress * 100))% • \(String(format: "%.0f", entry.goal.current))/\(String(format: "%.0f", entry.goal.target)) \(entry.goal.unit)")
                    .font(.caption.bold())
                    .foregroundStyle(.white.opacity(0.9))
                Spacer()
                Text("\(entry.index + 1)/\(entry.total)")
                    .font(.caption2)
                    .foregroundStyle(.white.opacity(0.55))
            }

            HStack(spacing: 6) {
                ForEach(entry.goal.increments.prefix(3), id: \.self) { inc in
                    Button(intent: IncrementGoalIntent(goalId: entry.goal.id, amount: inc)) {
                        Text("+\(String(format: "%g", inc))")
                            .font(.caption.bold())
                            .padding(.horizontal, 10)
                            .padding(.vertical, 5)
                            .background(accent.opacity(0.28))
                            .foregroundStyle(.white)
                            .clipShape(Capsule())
                    }
                    .buttonStyle(.plain)
                }
            }
        }
        .containerBackground(for: .widget) {
            ZStack {
                Color.black
                RadialGradient(
                    colors: [accent.opacity(0.28), .clear],
                    center: .topTrailing,
                    startRadius: 10,
                    endRadius: 160
                )
            }
        }
    }
}

struct GoalPulseWidget: Widget {
    let kind = "GoalPulseWidget"

    var body: some WidgetConfiguration {
        StaticConfiguration(kind: kind, provider: GoalPulseProvider()) { entry in
            GoalPulseWidgetView(entry: entry)
        }
        .configurationDisplayName("GoalPulse Tracker")
        .description("Swipe through your goals and log progress right from your Home Screen.")
        .supportedFamilies([.systemMedium])
    }
}
