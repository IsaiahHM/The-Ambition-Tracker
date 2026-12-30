// Native Mobile Bridge for The Ambition Tracker (Capacitor iOS & Android)
// Gracefully falls back in standard web browsers so localhost/PWA works identically.

function getCapPlugins() {
  if (typeof window === 'undefined') return {};
  return (window.Capacitor && window.Capacitor.Plugins) || {};
}

export function isNativeApp() {
  return Boolean(
    typeof window !== 'undefined' &&
    window.Capacitor &&
    typeof window.Capacitor.isNativePlatform === 'function' &&
    window.Capacitor.isNativePlatform()
  );
}

/**
 * Tactile haptic feedback on +Increment, milestone completion, or goal achievement.
 */
export async function triggerHaptic(style = 'light') {
  const { Haptics } = getCapPlugins();
  try {
    if (Haptics) {
      if (style === 'success') {
        await Haptics.notification({ type: 'SUCCESS' });
      } else if (style === 'medium') {
        await Haptics.impact({ style: 'MEDIUM' });
      } else {
        await Haptics.impact({ style: 'LIGHT' });
      }
      return;
    }
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      navigator.vibrate(style === 'success' ? [18, 40, 24] : 12);
    }
  } catch {
    // Ignore haptic errors on unsupported hardware
  }
}

/**
 * Deterministic positive 32-bit integer notification ID from a goal ID string.
 */
export function getReminderNotificationId(goalId) {
  let hash = 2166136261;
  const str = String(goalId || 'goal');
  for (let i = 0; i < str.length; i++) {
    hash ^= str.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return (Math.abs(hash) % 2000000000) + 1000;
}

/**
 * Schedules or cancels an offline repeating daily local notification for a goal.
 */
export async function syncGoalReminder(goal) {
  const { LocalNotifications } = getCapPlugins();
  if (!LocalNotifications || !goal || !goal.id) return false;

  const notifId = getReminderNotificationId(goal.id);

  try {
    await LocalNotifications.cancel({ notifications: [{ id: notifId }] });
  } catch {
    // Ignore if none was previously scheduled
  }

  if (!goal.reminderEnabled || !goal.reminderTime || goal.achieved) {
    return false;
  }

  const [hourStr, minStr] = String(goal.reminderTime).split(':');
  const hour = Number(hourStr);
  const minute = Number(minStr);
  if (!Number.isInteger(hour) || !Number.isInteger(minute)) return false;

  try {
    const perm = await LocalNotifications.requestPermissions();
    if (perm && perm.display !== 'granted') return false;

    await LocalNotifications.schedule({
      notifications: [
        {
          id: notifId,
          title: 'The Ambition Tracker',
          body: `Time to log progress on "${goal.title}"`,
          schedule: {
            on: { hour, minute },
            repeats: true,
            allowWhileIdle: true
          },
          extra: { goalId: goal.id }
        }
      ]
    });
    return true;
  } catch {
    return false;
  }
}

export async function cancelGoalReminder(goalId) {
  const { LocalNotifications } = getCapPlugins();
  if (!LocalNotifications || !goalId) return;
  try {
    await LocalNotifications.cancel({
      notifications: [{ id: getReminderNotificationId(goalId) }]
    });
  } catch {
    // Ignore
  }
}

/**
 * Builds the flat JSON payload shared with iOS WidgetKit (App Group) and Android AppWidget (SharedPreferences).
 */
export function buildWidgetSnapshot(goals, helpers) {
  const { getTheme, getBreakdownStats, getGoalProgressPct, formatAmount } = helpers;

  const timeframeShortMap = {
    daily: 'day',
    weekly: 'week',
    monthly: 'month',
    yearly: 'year',
    'multi-year': 'plan',
    'once-off': 'goal'
  };

  return (goals || []).map((g) => {
    const theme = getTheme(g.theme);
    const overallPct = getGoalProgressPct(g);
    const breakdown = getBreakdownStats(g);
    const increments = Array.isArray(g.increments) && g.increments.length ? g.increments : [1];
    const primaryIncrement = Number(increments[0]) || 1;
    const milestones = Array.isArray(g.milestones) ? g.milestones : [];
    const nextMs = milestones.find((m) => !m.done) || null;
    const doneMs = milestones.filter((m) => m.done).length;

    return {
      id: g.id,
      title: g.title,
      theme: g.theme,
      themeLabel: theme.label,
      accentHex: theme.accent || '#c89b54',
      kind: g.kind || 'numeric',
      unit: g.unit || '',
      unitPosition: g.unitPosition || 'suffix',
      target: Number(g.target) || 1,
      current: Number(g.current) || 0,
      overallPct,
      overallText: g.kind === 'once-off'
        ? (g.achieved ? 'Achieved' : (milestones.length ? `${doneMs}/${milestones.length} steps` : 'In progress'))
        : `${formatAmount(g.current, g.unit, g.unitPosition)} / ${formatAmount(g.target, g.unit, g.unitPosition)}`,
      achieved: Boolean(g.achieved),
      hasBreakdown: Boolean(breakdown),
      breakdownLabel: breakdown ? breakdown.label : '',
      breakdownPeriodKey: breakdown ? breakdown.periodKey : '',
      breakdownCurrent: breakdown ? breakdown.periodCurrent : 0,
      breakdownTarget: breakdown ? breakdown.periodTarget : 0,
      breakdownPct: breakdown ? breakdown.periodPct : overallPct,
      breakdownText: breakdown
        ? `${formatAmount(breakdown.periodCurrent, g.unit, g.unitPosition)} / ${formatAmount(breakdown.periodTarget, g.unit, g.unitPosition)} ${breakdown.label.toLowerCase()}`
        : '',
      timeframeShort: g.timeframe === 'multi-year'
        ? `${g.durationYears || 2}-yr`
        : (timeframeShortMap[g.timeframe] || 'goal'),
      primaryIncrement,
      primaryIncrementLabel: g.kind === 'once-off'
        ? (nextMs ? `Complete: ${nextMs.text}` : (g.achieved ? 'Achieved' : 'Mark Achieved'))
        : `+${formatAmount(primaryIncrement, g.unit, g.unitPosition)}`,
      nextMilestoneId: nextMs ? nextMs.id : '',
      nextMilestoneText: nextMs ? nextMs.text : '',
      milestonesDone: doneMs,
      milestonesTotal: milestones.length
    };
  });
}

/**
 * Pushes the latest goals & widget snapshot to native shared storage and reloads home-screen widgets.
 */
export async function syncNativeWidgetStorage(goals, helpers) {
  const { AmbitionWidgetBridge } = getCapPlugins();
  if (!AmbitionWidgetBridge || typeof AmbitionWidgetBridge.syncGoals !== 'function') {
    return false;
  }

  try {
    const snapshot = buildWidgetSnapshot(goals, helpers);
    await AmbitionWidgetBridge.syncGoals({
      widgetSnapshotJson: JSON.stringify(snapshot),
      updatedAt: new Date().toISOString()
    });
    return true;
  } catch {
    return false;
  }
}

/**
 * Consumes any +Increment or milestone taps performed directly on the native home-screen widget
 * while the app was closed, applying them to the JS store so history, streaks, and totals stay in sync.
 */
export async function applyPendingNativeWidgetActions(handlers) {
  const { AmbitionWidgetBridge } = getCapPlugins();
  if (!AmbitionWidgetBridge || typeof AmbitionWidgetBridge.consumePendingActions !== 'function') {
    return 0;
  }

  try {
    const res = await AmbitionWidgetBridge.consumePendingActions();
    const actions = res && res.actionsJson ? JSON.parse(res.actionsJson) : [];
    if (!Array.isArray(actions) || actions.length === 0) return 0;

    let applied = 0;
    for (const action of actions) {
      if (!action || !action.goalId) continue;
      if (action.type === 'increment') {
        const delta = Number(action.delta);
        if (Number.isFinite(delta) && delta > 0) {
          handlers.logProgress(action.goalId, delta, 'Logged from Widget');
          applied++;
        }
      } else if (action.type === 'complete_milestone' && action.milestoneId) {
        handlers.toggleMilestone(action.goalId, action.milestoneId);
        applied++;
      } else if (action.type === 'achieve_onceoff') {
        handlers.toggleOnceOffAchieved(action.goalId);
        applied++;
      }
    }
    return applied;
  } catch {
    return 0;
  }
}

/**
 * Subscribes to native app resume events so widget updates sync immediately when returning to the app.
 */
export function bindNativeResumeSync(onResume) {
  const { App } = getCapPlugins();
  if (App && typeof App.addListener === 'function') {
    App.addListener('appStateChange', ({ isActive }) => {
      if (isActive) onResume();
    });
  }
  if (typeof document !== 'undefined') {
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') onResume();
    });
  }
}
