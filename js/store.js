export const STORAGE_KEY = 'goalpulse_goals_v1';

const DAY_MS = 86_400_000;

function makeId(prefix = 'goal') {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}_${crypto.randomUUID().slice(0, 8)}`;
  }
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}

export function getPeriodKey(breakdown, date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  if (breakdown === 'daily') return `${y}-${m}-${d}`;
  if (breakdown === 'monthly') return `${y}-${m}`;
  if (breakdown === 'yearly') return `${y}`;
  return 'total';
}

export function computeEndDate(timeframe, durationYears = 2, startDate = new Date()) {
  const start = new Date(startDate);
  if (timeframe === 'once-off') return null;

  const end = new Date(start);
  if (timeframe === 'daily') {
    end.setDate(end.getDate() + 1);
  } else if (timeframe === 'weekly') {
    end.setDate(end.getDate() + 7);
  } else if (timeframe === 'monthly') {
    end.setDate(end.getDate() + 30);
  } else if (timeframe === 'yearly') {
    end.setDate(end.getDate() + 365);
  } else if (timeframe === 'multi-year') {
    const years = Math.min(5, Math.max(2, Number(durationYears) || 2));
    end.setDate(end.getDate() + years * 365);
  }
  return end.toISOString();
}

export function getAllowedBreakdowns(timeframe) {
  if (timeframe === 'monthly') {
    return [
      { value: 'none', label: 'No breakdown (track overall)' },
      { value: 'daily', label: 'Daily sub-goals (÷ 30 days)' }
    ];
  }
  if (timeframe === 'yearly') {
    return [
      { value: 'none', label: 'No breakdown (track overall)' },
      { value: 'monthly', label: 'Monthly sub-goals (÷ 12 months)' },
      { value: 'daily', label: 'Daily sub-goals (÷ 365 days)' }
    ];
  }
  if (timeframe === 'multi-year') {
    return [
      { value: 'none', label: 'No breakdown (track overall)' },
      { value: 'yearly', label: 'Yearly sub-goals' },
      { value: 'monthly', label: 'Monthly sub-goals' },
      { value: 'daily', label: 'Daily sub-goals' }
    ];
  }
  return [{ value: 'none', label: 'No breakdown' }];
}

export function getBreakdownDivisor(timeframe, breakdown, durationYears = 2) {
  if (!breakdown || breakdown === 'none') return 1;
  const years = Math.min(5, Math.max(2, Number(durationYears) || 2));

  if (timeframe === 'monthly' && breakdown === 'daily') return 30;
  if (timeframe === 'yearly') {
    if (breakdown === 'monthly') return 12;
    if (breakdown === 'daily') return 365;
  }
  if (timeframe === 'multi-year') {
    if (breakdown === 'yearly') return years;
    if (breakdown === 'monthly') return years * 12;
    if (breakdown === 'daily') return years * 365;
  }
  return 1;
}

export function formatNumber(value) {
  const num = Number(value) || 0;
  if (Math.abs(num - Math.round(num)) < 0.005) {
    return String(Math.round(num));
  }
  const fixed = num.toFixed(2);
  return fixed.replace(/\.00$/, '').replace(/(\.\d)0$/, '$1');
}

export function formatAmount(value, unit = '', unitPosition = 'suffix') {
  const formatted = formatNumber(value);
  if (!unit) return formatted;
  if (unitPosition === 'prefix' || unit === '$') {
    return `${unit}${formatted}`;
  }
  return `${formatted} ${unit}`;
}

export function getTimeframeLabel(goal) {
  if (goal.kind === 'once-off' || goal.timeframe === 'once-off') {
    if (goal.endDate) {
      const d = new Date(goal.endDate);
      return `Target: ${d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}`;
    }
    return 'Once-Off Goal';
  }
  if (goal.timeframe === 'multi-year') {
    return `${goal.durationYears || 2}-Year Goal`;
  }
  const labels = {
    daily: 'Daily Goal',
    weekly: 'Weekly Goal',
    monthly: 'Monthly Goal',
    yearly: 'Yearly Goal'
  };
  return labels[goal.timeframe] || 'Goal';
}

export function getDaysRemaining(goal) {
  if (!goal.endDate) return null;
  const diff = new Date(goal.endDate).getTime() - Date.now();
  return Math.ceil(diff / DAY_MS);
}

export function isTimeframeExpired(goal) {
  if (!goal.endDate || goal.achieved || goal.extended) return false;
  return new Date(goal.endDate).getTime() < Date.now();
}

export function getGoalProgressPct(goal) {
  if (goal.kind === 'once-off') {
    if (goal.achieved) return 100;
    const ms = goal.milestones || [];
    if (ms.length === 0) return 0;
    const doneCount = ms.filter((m) => m.done).length;
    return Math.round((doneCount / ms.length) * 100);
  }
  const target = Math.max(0.0001, Number(goal.target) || 1);
  return Math.min(100, Math.max(0, Math.round(((Number(goal.current) || 0) / target) * 100)));
}

export function getBreakdownStats(goal) {
  if (goal.kind === 'once-off' || !goal.breakdown || goal.breakdown === 'none') {
    return null;
  }
  const divisor = getBreakdownDivisor(goal.timeframe, goal.breakdown, goal.durationYears);
  if (divisor <= 1) return null;

  const periodTarget = (Number(goal.target) || 0) / divisor;
  const periodKey = getPeriodKey(goal.breakdown);
  const periodCurrent = Number((goal.periodLogs && goal.periodLogs[periodKey]) || 0);
  const periodPct = periodTarget > 0
    ? Math.min(100, Math.max(0, Math.round((periodCurrent / periodTarget) * 100)))
    : 0;

  const labelMap = {
    daily: 'Today',
    monthly: 'This Month',
    yearly: 'This Year'
  };
  const suffixMap = {
    daily: '/ day',
    monthly: '/ mo',
    yearly: '/ yr'
  };

  return {
    label: labelMap[goal.breakdown] || 'Current Period',
    unitSuffix: suffixMap[goal.breakdown] || '',
    periodTarget,
    periodCurrent,
    periodPct,
    periodKey,
    divisor
  };
}

export function createAllThemesShowcase() {
  const now = new Date();
  const d1 = new Date(now.getTime() - DAY_MS);
  const d2 = new Date(now.getTime() - 2 * DAY_MS);
  const todayKey = getPeriodKey('daily', now);
  const d1Key = getPeriodKey('daily', d1);
  const d2Key = getPeriodKey('daily', d2);
  const monthKey = getPeriodKey('monthly', now);
  const startMonth = new Date(now.getTime() - 15 * DAY_MS);
  const startYear = new Date(now.getTime() - 150 * DAY_MS);

  const makeNumeric = (id, title, theme, target, current, unit, timeframe, breakdown, increments, extra = {}) => ({
    id,
    title,
    theme,
    kind: 'numeric',
    target,
    current,
    unit,
    unitPosition: unit === '$' ? 'prefix' : 'suffix',
    timeframe,
    durationYears: extra.durationYears || 2,
    startDate: (extra.startDate || startMonth).toISOString(),
    endDate: extra.endDate !== undefined ? extra.endDate : computeEndDate(timeframe, extra.durationYears || 2, extra.startDate || startMonth),
    extended: false,
    breakdown,
    increments,
    periodLogs: extra.periodLogs || { [d2Key]: increments[0], [d1Key]: increments[0], [todayKey]: increments[0] },
    history: extra.history || [
      { id: `${id}_h1`, timestamp: d1.toISOString(), delta: increments[0], periodKey: todayKey, note: 'Logged progress' },
      { id: `${id}_h2`, timestamp: now.toISOString(), delta: increments[0], periodKey: todayKey, note: 'Logged progress' }
    ],
    milestones: [],
    achieved: false,
    achievedAt: null
  });

  return [
    makeNumeric('showcase_running', 'Run 100 km', 'running', 100, 58, 'km', 'monthly', 'daily', [1, 3, 5, 10]),
    makeNumeric('showcase_swimming', 'Swim 20 km', 'swimming', 20, 13, 'km', 'monthly', 'daily', [0.5, 1, 2]),
    makeNumeric('showcase_cycling', 'Cycle 300 km', 'cycling', 300, 180, 'km', 'monthly', 'daily', [5, 10, 25]),
    makeNumeric('showcase_fitness', 'Lift 40 Gym Sessions', 'fitness', 40, 30, 'sessions', 'yearly', 'monthly', [1, 2, 5], { startDate: startYear }),
    makeNumeric('showcase_reading', 'Read 10 Books', 'reading', 10, 6, 'books', 'yearly', 'monthly', [1, 2], { startDate: startYear, periodLogs: { [monthKey]: 1 } }),
    makeNumeric('showcase_journaling', 'Journal 30 Entries', 'journaling', 30, 20, 'entries', 'monthly', 'daily', [1, 3, 5]),
    makeNumeric('showcase_quithabit', 'Quit Sugar 30 Days', 'quithabit', 30, 21, 'days', 'monthly', 'daily', [1, 3, 7]),
    makeNumeric('showcase_travel', 'Travel to 5 Countries', 'travel', 5, 3, 'trips', 'yearly', 'none', [1], { startDate: startYear }),
    makeNumeric('showcase_saving', 'Save $2000', 'saving', 2000, 1250, '$', 'yearly', 'monthly', [25, 50, 100], { startDate: startYear, periodLogs: { [monthKey]: 100 } }),
    {
      id: 'showcase_studying',
      title: 'Graduate University',
      theme: 'studying',
      kind: 'once-off',
      target: 1,
      current: 0,
      unit: '',
      unitPosition: 'suffix',
      timeframe: 'once-off',
      durationYears: 2,
      startDate: now.toISOString(),
      endDate: null,
      extended: false,
      breakdown: 'none',
      increments: [1],
      periodLogs: {},
      history: [],
      milestones: [
        { id: 'ms_s1', text: 'Complete core coursework', done: true },
        { id: 'ms_s2', text: 'Submit final thesis', done: true },
        { id: 'ms_s3', text: 'Pass final exams', done: false }
      ],
      achieved: false,
      achievedAt: null
    },
    makeNumeric('showcase_hydration', 'Drink 60 L Water', 'hydration', 60, 38, 'L', 'monthly', 'daily', [0.5, 1, 2]),
    makeNumeric('showcase_creative', 'Launch 10 App Features', 'creative', 10, 6, 'tasks', 'monthly', 'daily', [1, 2]),
    makeNumeric('showcase_milestone', 'Summit 10 Peaks', 'milestone', 10, 7, 'steps', 'yearly', 'none', [1, 2], { startDate: startYear }),
    makeNumeric('showcase_weightloss', 'Lose 10 kg', 'weightloss', 10, 6, 'kg', 'yearly', 'monthly', [0.5, 1], { startDate: startYear }),
    makeNumeric('showcase_nutrition', 'Cook 60 Healthy Meals', 'nutrition', 60, 36, 'meals', 'monthly', 'daily', [1, 2, 5]),
    makeNumeric('showcase_meditation', 'Meditate 300 min', 'meditation', 300, 180, 'min', 'monthly', 'daily', [5, 10, 20]),
    makeNumeric('showcase_sleep', 'Sleep 8h for 30 Nights', 'sleep', 30, 18, 'nights', 'monthly', 'daily', [1, 3, 7]),
    makeNumeric('showcase_language', 'Complete 50 Spanish Lessons', 'language', 50, 32, 'lessons', 'yearly', 'monthly', [1, 3, 5], { startDate: startYear }),
    makeNumeric('showcase_screentime', 'Phone Detox 30 Days', 'screentime', 30, 18, 'days', 'monthly', 'daily', [1, 3, 7]),
    makeNumeric('showcase_networking', 'Connect 20 Meetups', 'networking', 20, 12, 'meetups', 'yearly', 'monthly', [1, 2, 5], { startDate: startYear }),
    makeNumeric('showcase_music', 'Practice Guitar 40 hrs', 'music', 40, 24, 'hrs', 'monthly', 'daily', [0.5, 1, 2]),
    makeNumeric('showcase_coding', 'Build 100 Coding Hours', 'coding', 100, 62, 'hrs', 'yearly', 'monthly', [1, 2, 4], { startDate: startYear }),
    makeNumeric('showcase_art', 'Draw 20 Sketches', 'art', 20, 14, 'pieces', 'monthly', 'daily', [1, 2, 5]),
    makeNumeric('showcase_cooking', 'Cook 25 New Recipes', 'cooking', 25, 15, 'recipes', 'yearly', 'monthly', [1, 2], { startDate: startYear }),
    makeNumeric('showcase_yoga', 'Complete 30 Yoga Sessions', 'yoga', 30, 19, 'sessions', 'monthly', 'daily', [1, 2]),
    makeNumeric('showcase_investing', 'Invest $5000', 'investing', 5000, 3200, '$', 'yearly', 'monthly', [100, 250, 500], { startDate: startYear }),
    makeNumeric('showcase_cleaning', 'Organize 10 Home Zones', 'cleaning', 10, 7, 'areas', 'monthly', 'none', [1, 2]),
    makeNumeric('showcase_photography', 'Shoot 12 Photo Projects', 'photography', 12, 8, 'shoots', 'yearly', 'monthly', [1, 2], { startDate: startYear }),
    makeNumeric('showcase_gardening', 'Grow 15 Plants', 'gardening', 15, 10, 'plants', 'yearly', 'none', [1, 2], { startDate: startYear }),
    makeNumeric('showcase_volunteering', 'Volunteer 30 hrs', 'volunteering', 30, 20, 'hrs', 'yearly', 'monthly', [1, 2, 4], { startDate: startYear })
  ];
}

export function loadAllThemesShowcase() {
  const showcase = createAllThemesShowcase();
  saveGoals(showcase);
  return showcase;
}

function createStarterGoals() {
  return createAllThemesShowcase();
}

export function loadGoals() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === null) {
      const seeded = createStarterGoals();
      saveGoals(seeded);
      return seeded;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return createStarterGoals();
  }
}

export function saveGoals(goals) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(goals));
  if (typeof window !== 'undefined' && typeof window.dispatchEvent === 'function') {
    window.dispatchEvent(new CustomEvent('ambition:goals-saved', { detail: { goals } }));
  }
}

export function addGoal(goalData) {
  const goals = loadGoals();
  const now = new Date();
  const kind = goalData.kind === 'once-off' ? 'once-off' : 'numeric';
  const timeframe = kind === 'once-off' ? 'once-off' : (goalData.timeframe || 'monthly');
  const durationYears = Math.min(5, Math.max(2, Number(goalData.durationYears) || 2));

  const allowedBreakdowns = getAllowedBreakdowns(timeframe).map((b) => b.value);
  const breakdown = allowedBreakdowns.includes(goalData.breakdown) ? goalData.breakdown : 'none';

  const unit = (goalData.unit || '').trim();
  const unitPosition = unit === '$' || unit === '€' || unit === '£' ? 'prefix' : (goalData.unitPosition || 'suffix');

  const increments = Array.isArray(goalData.increments) && goalData.increments.length > 0
    ? goalData.increments.map(Number).filter((n) => Number.isFinite(n) && n > 0)
    : [1, 5, 10];

  const newGoal = {
    id: makeId('goal'),
    title: (goalData.title || 'Untitled Goal').trim(),
    theme: goalData.theme || 'milestone',
    kind,
    target: kind === 'numeric' ? Math.max(0.01, Number(goalData.target) || 1) : 1,
    current: kind === 'numeric' ? Math.max(0, Number(goalData.current) || 0) : 0,
    unit,
    unitPosition,
    timeframe,
    durationYears,
    startDate: now.toISOString(),
    endDate: kind === 'once-off'
      ? (goalData.endDate || null)
      : computeEndDate(timeframe, durationYears, now),
    extended: false,
    breakdown,
    increments: increments.length ? increments : [1],
    periodLogs: {},
    history: [],
    milestones: Array.isArray(goalData.milestones)
      ? goalData.milestones
        .filter((m) => m && String(m.text || m).trim())
        .map((m) => ({
          id: m.id || makeId('ms'),
          text: String(m.text || m).trim(),
          done: Boolean(m.done)
        }))
      : [],
    reminderEnabled: Boolean(goalData.reminderEnabled),
    reminderTime: goalData.reminderTime || '09:00',
    achieved: false,
    achievedAt: null
  };

  if (kind === 'numeric' && newGoal.current >= newGoal.target) {
    newGoal.achieved = true;
    newGoal.achievedAt = now.toISOString();
  }

  goals.unshift(newGoal);
  saveGoals(goals);
  return newGoal;
}

export function updateGoal(id, patch) {
  const goals = loadGoals();
  const idx = goals.findIndex((g) => g.id === id);
  if (idx === -1) return null;

  const existing = goals[idx];
  const updated = { ...existing, ...patch };

  if (patch.unit !== undefined) {
    const unit = String(patch.unit || '').trim();
    updated.unit = unit;
    updated.unitPosition = unit === '$' || unit === '€' || unit === '£' ? 'prefix' : 'suffix';
  }

  if (patch.timeframe !== undefined || patch.durationYears !== undefined) {
    if (updated.kind !== 'once-off') {
      updated.endDate = computeEndDate(
        updated.timeframe,
        updated.durationYears,
        updated.startDate || new Date()
      );
      const allowed = getAllowedBreakdowns(updated.timeframe).map((b) => b.value);
      if (!allowed.includes(updated.breakdown)) {
        updated.breakdown = 'none';
      }
    }
  }

  if (updated.kind === 'numeric') {
    if (updated.current >= updated.target && !updated.achieved) {
      updated.achieved = true;
      updated.achievedAt = new Date().toISOString();
    } else if (updated.current < updated.target && updated.achieved) {
      updated.achieved = false;
      updated.achievedAt = null;
    }
  }

  goals[idx] = updated;
  saveGoals(goals);
  return updated;
}

export function deleteGoal(id) {
  const goals = loadGoals().filter((g) => g.id !== id);
  saveGoals(goals);
  return goals;
}

export function logProgress(id, delta) {
  const goals = loadGoals();
  const idx = goals.findIndex((g) => g.id === id);
  if (idx === -1) return { goal: null, justAchieved: false };

  const goal = { ...goals[idx] };
  const amount = Number(delta);
  if (!Number.isFinite(amount) || amount === 0) {
    return { goal, justAchieved: false };
  }

  const prevAchieved = Boolean(goal.achieved);
  const nextCurrent = Math.max(0, Math.round(((Number(goal.current) || 0) + amount) * 1000) / 1000);
  const actualDelta = Math.round((nextCurrent - (Number(goal.current) || 0)) * 1000) / 1000;
  goal.current = nextCurrent;

  const periodLogs = { ...(goal.periodLogs || {}) };
  const logGranularity = goal.breakdown && goal.breakdown !== 'none' ? goal.breakdown : 'daily';
  const periodKey = getPeriodKey(logGranularity);
  const prevLog = Number(periodLogs[periodKey] || 0);
  periodLogs[periodKey] = Math.max(0, Math.round((prevLog + actualDelta) * 1000) / 1000);
  goal.periodLogs = periodLogs;

  const history = Array.isArray(goal.history) ? [...goal.history] : [];
  history.push({
    id: makeId('log'),
    timestamp: new Date().toISOString(),
    delta: actualDelta,
    periodKey,
    note: actualDelta >= 0 ? 'Logged progress' : 'Adjusted progress'
  });
  goal.history = history.slice(-60);

  if (goal.current >= goal.target) {
    goal.achieved = true;
    if (!goal.achievedAt) {
      goal.achievedAt = new Date().toISOString();
    }
  } else {
    goal.achieved = false;
    goal.achievedAt = null;
  }

  goals[idx] = goal;
  saveGoals(goals);

  return {
    goal,
    justAchieved: !prevAchieved && goal.achieved
  };
}

export function toggleMilestone(goalId, milestoneId) {
  const goals = loadGoals();
  const idx = goals.findIndex((g) => g.id === goalId);
  if (idx === -1) return { goal: null, justAchieved: false };

  const goal = { ...goals[idx] };
  const prevAchieved = Boolean(goal.achieved);

  goal.milestones = (goal.milestones || []).map((m) =>
    m.id === milestoneId ? { ...m, done: !m.done } : m
  );

  if (goal.milestones.length > 0 && goal.milestones.every((m) => m.done)) {
    goal.achieved = true;
    goal.achievedAt = new Date().toISOString();
  } else if (goal.milestones.some((m) => !m.done)) {
    goal.achieved = false;
    goal.achievedAt = null;
  }

  goals[idx] = goal;
  saveGoals(goals);

  return {
    goal,
    justAchieved: !prevAchieved && goal.achieved
  };
}

export function toggleOnceOffAchieved(goalId) {
  const goals = loadGoals();
  const idx = goals.findIndex((g) => g.id === goalId);
  if (idx === -1) return { goal: null, justAchieved: false };

  const goal = { ...goals[idx] };
  const prevAchieved = Boolean(goal.achieved);
  goal.achieved = !prevAchieved;
  goal.achievedAt = goal.achieved ? new Date().toISOString() : null;

  if (goal.achieved && Array.isArray(goal.milestones) && goal.milestones.length > 0) {
    goal.milestones = goal.milestones.map((m) => ({ ...m, done: true }));
  }

  goals[idx] = goal;
  saveGoals(goals);

  return {
    goal,
    justAchieved: !prevAchieved && goal.achieved
  };
}

export function keepProgressAndContinue(id) {
  const goals = loadGoals();
  const idx = goals.findIndex((g) => g.id === id);
  if (idx === -1) return null;

  const goal = { ...goals[idx], extended: true };
  goals[idx] = goal;
  saveGoals(goals);
  return goal;
}

export function restartGoalTimeframe(id) {
  const goals = loadGoals();
  const idx = goals.findIndex((g) => g.id === id);
  if (idx === -1) return null;

  const prev = goals[idx];
  const now = new Date();
  const history = Array.isArray(prev.history) ? [...prev.history] : [];
  history.push({
    timestamp: now.toISOString(),
    delta: 0,
    note: `Restarted timeframe (previous: ${formatAmount(prev.current, prev.unit, prev.unitPosition)})`
  });

  const restarted = {
    ...prev,
    current: 0,
    periodLogs: {},
    achieved: false,
    achievedAt: null,
    extended: false,
    startDate: now.toISOString(),
    endDate: computeEndDate(prev.timeframe, prev.durationYears, now),
    history: history.slice(-50)
  };

  goals[idx] = restarted;
  saveGoals(goals);
  return restarted;
}

export function simulateExpireGoal(id) {
  const goals = loadGoals();
  const idx = goals.findIndex((g) => g.id === id);
  if (idx === -1) return null;

  const yesterday = new Date(Date.now() - DAY_MS).toISOString();
  const updated = {
    ...goals[idx],
    endDate: yesterday,
    extended: false,
    reminderEnabled: Boolean(goalData.reminderEnabled),
    reminderTime: goalData.reminderTime || '09:00',
    achieved: false,
    achievedAt: null
  };
  goals[idx] = updated;
  saveGoals(goals);
  return updated;
}

export function deleteHistoryEntry(goalId, entryId) {
  const goals = loadGoals();
  const idx = goals.findIndex((g) => g.id === goalId);
  if (idx === -1) return null;

  const goal = { ...goals[idx] };
  const history = Array.isArray(goal.history) ? [...goal.history] : [];
  const entryIdx = history.findIndex((h, i) => (h.id || `idx_${i}`) === entryId);
  if (entryIdx === -1) return goal;

  const [removed] = history.splice(entryIdx, 1);
  goal.history = history;

  const delta = Number(removed.delta) || 0;
  goal.current = Math.max(0, Math.round(((Number(goal.current) || 0) - delta) * 1000) / 1000);

  if (removed.periodKey && goal.periodLogs && goal.periodLogs[removed.periodKey] !== undefined) {
    const nextLogs = { ...goal.periodLogs };
    nextLogs[removed.periodKey] = Math.max(
      0,
      Math.round(((Number(nextLogs[removed.periodKey]) || 0) - delta) * 1000) / 1000
    );
    goal.periodLogs = nextLogs;
  }

  if (goal.kind === 'numeric') {
    if (goal.current >= goal.target) {
      goal.achieved = true;
      if (!goal.achievedAt) goal.achievedAt = new Date().toISOString();
    } else {
      goal.achieved = false;
      goal.achievedAt = null;
    }
  }

  goals[idx] = goal;
  saveGoals(goals);
  return goal;
}

export function getPaceStats(goal) {
  if (!goal || goal.kind === 'once-off' || goal.achieved || !goal.endDate) {
    return null;
  }

  const now = Date.now();
  const start = new Date(goal.startDate || now).getTime();
  const end = new Date(goal.endDate).getTime();
  const totalSpan = Math.max(DAY_MS, end - start);
  const elapsedRatio = Math.min(1, Math.max(0, (now - start) / totalSpan));

  const target = Number(goal.target) || 1;
  const current = Number(goal.current) || 0;
  const expectedByNow = target * elapsedRatio;
  const remaining = Math.max(0, target - current);

  let status = 'on-track';
  let label = 'On Track';
  if (current >= expectedByNow * 1.05 || (current > 0 && elapsedRatio < 0.02)) {
    status = 'ahead';
    label = 'Ahead';
  } else if (current < expectedByNow * 0.88) {
    status = 'behind';
    label = 'Behind';
  }

  const daysLeft = Math.max(1, Math.ceil((end - now) / DAY_MS));
  let breakdownMode = goal.breakdown;
  if (!breakdownMode || breakdownMode === 'none') {
    breakdownMode = goal.timeframe === 'yearly' || goal.timeframe === 'multi-year' ? 'monthly' : 'daily';
  }

  let remainingPeriods = daysLeft;
  let unitWord = 'day';
  if (breakdownMode === 'monthly') {
    remainingPeriods = Math.max(1, daysLeft / 30);
    unitWord = 'mo';
  } else if (breakdownMode === 'yearly') {
    remainingPeriods = Math.max(1, daysLeft / 365);
    unitWord = 'yr';
  }

  const adjustedTarget = remaining / remainingPeriods;

  return {
    status,
    label,
    expectedByNow,
    remaining,
    adjustedTarget,
    unitWord
  };
}

export function getGoalStreak(goal) {
  if (!goal || goal.kind === 'once-off') return { count: 0, unit: 'd' };

  const logs = goal.periodLogs || {};
  const granularity = goal.breakdown && goal.breakdown !== 'none' ? goal.breakdown : 'daily';
  const unit = granularity === 'daily' ? 'd' : granularity === 'monthly' ? 'mo' : 'yr';
  const now = new Date();

  const stepBack = (offset) => {
    const d = new Date(now);
    if (granularity === 'daily') d.setDate(d.getDate() - offset);
    else if (granularity === 'monthly') d.setMonth(d.getMonth() - offset);
    else d.setFullYear(d.getFullYear() - offset);
    return getPeriodKey(granularity, d);
  };

  let count = 0;
  let offset = Number(logs[stepBack(0)] || 0) > 0 ? 0 : 1;
  while (offset < 365) {
    const key = stepBack(offset);
    if (Number(logs[key] || 0) > 0) {
      count++;
      offset++;
    } else {
      break;
    }
  }

  return { count, unit };
}

export function getActivitySeries(goal) {
  const logs = goal.periodLogs || {};
  const granularity = goal.breakdown && goal.breakdown !== 'none' ? goal.breakdown : 'daily';
  const now = new Date();
  const series = [];

  if (granularity === 'daily') {
    for (let i = 13; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(d.getDate() - i);
      const key = getPeriodKey('daily', d);
      const label = `${d.getMonth() + 1}/${d.getDate()}`;
      series.push({ key, label, value: Number(logs[key] || 0) });
    }
  } else if (granularity === 'monthly') {
    for (let i = 11; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const key = getPeriodKey('monthly', d);
      const label = d.toLocaleDateString(undefined, { month: 'short' });
      series.push({ key, label, value: Number(logs[key] || 0) });
    }
  } else {
    for (let i = 4; i >= 0; i--) {
      const d = new Date(now.getFullYear() - i, 0, 1);
      const key = getPeriodKey('yearly', d);
      series.push({ key, label: key, value: Number(logs[key] || 0) });
    }
  }

  return series;
}

export function exportGoalsJson() {
  return JSON.stringify(loadGoals(), null, 2);
}

export function importGoalsJson(rawText) {
  const parsed = JSON.parse(rawText);
  if (!Array.isArray(parsed)) {
    throw new Error('Backup file must contain a JSON array of goals.');
  }
  for (const item of parsed) {
    if (!item || typeof item !== 'object' || !item.id || !item.title) {
      throw new Error('Invalid goal entry found in backup file.');
    }
  }
  saveGoals(parsed);
  return parsed.length;
}
