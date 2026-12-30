import {
  loadGoals,
  addGoal,
  updateGoal,
  deleteGoal,
  logProgress,
  toggleMilestone,
  toggleOnceOffAchieved,
  getBreakdownStats,
  getAllowedBreakdowns,
  getBreakdownDivisor,
  getGoalProgressPct,
  getTimeframeLabel,
  getDaysRemaining,
  isTimeframeExpired,
  keepProgressAndContinue,
  restartGoalTimeframe,
  simulateExpireGoal,
  deleteHistoryEntry,
  getPaceStats,
  getGoalStreak,
  getActivitySeries,
  exportGoalsJson,
  importGoalsJson,
  loadAllThemesShowcase,
  formatAmount
} from './store.js?v=20';
import { THEMES, getTheme, detectTheme, renderGoalAnimation } from './themes.js?v=21';
import { triggerCelebration } from './confetti.js';
import { createWidgetController } from './widget-preview.js';
import { isMuted, toggleMute, playRatchetClick, playUndoClick, playAchievedChime } from './sound.js';
import {
  triggerHaptic,
  syncGoalReminder,
  cancelGoalReminder,
  syncNativeWidgetStorage,
  applyPendingNativeWidgetActions,
  bindNativeResumeSync
} from './native-bridge.js?v=20';

// State
let activeFilter = 'all';
let editingGoalId = null;
let openMenuGoalId = null;
let formKind = 'numeric';
let formTheme = 'running';
let themeManuallyChosen = false;
let formIncrements = [1, 3, 5, 10];
let formMilestones = [];

// DOM refs
const sidebar = document.getElementById('goal-sidebar');
const sidebarBackdrop = document.getElementById('sidebar-backdrop');
const sidebarToggleBtn = document.getElementById('sidebar-toggle-btn');
const sidebarToggleIcon = document.getElementById('sidebar-toggle-icon');
const sidebarToggleText = document.getElementById('sidebar-toggle-text');
const sidebarCloseBtn = document.getElementById('sidebar-close-btn');

const formHeading = document.getElementById('form-heading');
const goalForm = document.getElementById('goal-form');
const goalTitleInput = document.getElementById('goal-title');
const themeDropdown = document.getElementById('theme-dropdown');
const themeDropdownTrigger = document.getElementById('theme-dropdown-trigger');
const themeDropdownMenu = document.getElementById('theme-dropdown-menu');
const numericFields = document.getElementById('numeric-fields');
const onceoffFields = document.getElementById('onceoff-fields');
const goalTargetInput = document.getElementById('goal-target');
const goalUnitInput = document.getElementById('goal-unit');
const goalTimeframeSelect = document.getElementById('goal-timeframe');
const multiYearWrap = document.getElementById('multi-year-wrap');
const goalYearsInput = document.getElementById('goal-years');
const goalYearsLabel = document.getElementById('goal-years-label');
const breakdownWrap = document.getElementById('breakdown-wrap');
const goalBreakdownSelect = document.getElementById('goal-breakdown');
const breakdownPreview = document.getElementById('breakdown-preview');
const incrementsChips = document.getElementById('increments-chips');
const newIncrementInput = document.getElementById('new-increment-input');
const addIncrementBtn = document.getElementById('add-increment-btn');
const goalOnceoffDate = document.getElementById('goal-onceoff-date');
const milestoneBuilderList = document.getElementById('milestone-builder-list');
const newMilestoneInput = document.getElementById('new-milestone-input');
const addMilestoneBtn = document.getElementById('add-milestone-btn');
const goalReminderEnabled = document.getElementById('goal-reminder-enabled');
const reminderTimeWrap = document.getElementById('reminder-time-wrap');
const goalReminderTime = document.getElementById('goal-reminder-time');
const submitGoalBtn = document.getElementById('submit-goal-btn');
const cancelEditBtn = document.getElementById('cancel-edit-btn');

const goalsGrid = document.getElementById('goals-grid');
const statTotal = document.getElementById('stat-total');
const statAchieved = document.getElementById('stat-achieved');

const widgetModalOverlay = document.getElementById('widget-modal-overlay');
const widgetModalMount = document.getElementById('widget-modal-mount');
const openWidgetBtn = document.getElementById('open-widget-btn');
const closeWidgetBtn = document.getElementById('close-widget-btn');

const soundToggleBtn = document.getElementById('sound-toggle-btn');
const exportJsonBtn = document.getElementById('export-json-btn');
const importJsonBtn = document.getElementById('import-json-btn');
const importJsonFile = document.getElementById('import-json-file');
const loadShowcaseBtn = document.getElementById('load-showcase-btn');
const backupStatus = document.getElementById('backup-status');

const chronoModalOverlay = document.getElementById('chronograph-modal-overlay');
const chronoModalTitle = document.getElementById('chrono-modal-title');
const chronoModalMount = document.getElementById('chronograph-modal-mount');
const closeChronoBtn = document.getElementById('close-chrono-btn');

const widgetController = createWidgetController(widgetModalMount, {
  standalone: false,
  onGoalsChanged: () => renderDashboard()
});

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// Sidebar Collapse / Expand
function setSidebarCollapsed(collapsed) {
  sidebar.classList.toggle('collapsed', collapsed);
  sidebarBackdrop.classList.toggle('visible', !collapsed && window.innerWidth <= 900);
  sidebarToggleIcon.textContent = collapsed ? '▶' : '◀';
  sidebarToggleText.textContent = collapsed ? '+ New Goal' : 'Hide Goal Builder';
}

sidebarToggleBtn.addEventListener('click', () => {
  setSidebarCollapsed(!sidebar.classList.contains('collapsed'));
});

sidebarCloseBtn.addEventListener('click', () => setSidebarCollapsed(true));
sidebarBackdrop.addEventListener('click', () => setSidebarCollapsed(true));

// Theme Dropdown
function closeThemeDropdown() {
  themeDropdownMenu.classList.add('hidden');
  themeDropdownTrigger.setAttribute('aria-expanded', 'false');
}

function renderThemeDropdown() {
  const current = getTheme(formTheme);
  const triggerSvg = renderGoalAnimation({ id: `trig_${current.id}`, theme: current.id, achieved: false }, 60, 'trig');
  themeDropdownTrigger.innerHTML = `
    <div style="display:flex;align-items:center;gap:10px;min-width:0;flex:1;">
      <div class="theme-mini-preview">${triggerSvg}</div>
      <span class="theme-option-name">${escapeHtml(current.label)}</span>
    </div>
    <span class="theme-dropdown-caret">▾</span>
  `;

  themeDropdownMenu.innerHTML = Object.values(THEMES).map((t) => {
    const miniSvg = renderGoalAnimation({ id: `opt_${t.id}`, theme: t.id, achieved: false }, 60, 'dd');
    return `
      <button
        type="button"
        class="theme-dropdown-option ${formTheme === t.id ? 'active' : ''}"
        data-theme-id="${t.id}"
        role="option"
        aria-selected="${formTheme === t.id}"
      >
        <div class="theme-mini-preview">${miniSvg}</div>
        <span class="theme-option-name">${escapeHtml(t.label)}</span>
      </button>
    `;
  }).join('');

  themeDropdownMenu.querySelectorAll('[data-theme-id]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      formTheme = btn.dataset.themeId;
      themeManuallyChosen = true;
      const theme = getTheme(formTheme);
      if (!editingGoalId) {
        goalUnitInput.value = theme.defaultUnit;
        formIncrements = [...theme.defaultIncrements];
        renderIncrementsChips();
        updateBreakdownPreview();
      }
      closeThemeDropdown();
      renderThemeDropdown();
    });
  });
}

themeDropdownTrigger.addEventListener('click', (e) => {
  e.stopPropagation();
  const willOpen = themeDropdownMenu.classList.contains('hidden');
  themeDropdownMenu.classList.toggle('hidden', !willOpen);
  themeDropdownTrigger.setAttribute('aria-expanded', String(willOpen));
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeThemeDropdown();
});

// Kind Toggle
document.querySelectorAll('[data-kind-btn]').forEach((btn) => {
  btn.addEventListener('click', () => {
    formKind = btn.dataset.kindBtn;
    updateKindUI();
  });
});

function updateKindUI() {
  document.querySelectorAll('[data-kind-btn]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.kindBtn === formKind);
  });
  numericFields.style.display = formKind === 'numeric' ? 'flex' : 'none';
  onceoffFields.style.display = formKind === 'once-off' ? 'flex' : 'none';
}

// Auto-detect theme from title
goalTitleInput.addEventListener('input', () => {
  if (themeManuallyChosen || editingGoalId) return;
  const detected = detectTheme(goalTitleInput.value);
  if (detected && detected !== formTheme) {
    formTheme = detected;
    const theme = getTheme(detected);
    goalUnitInput.value = theme.defaultUnit;
    formIncrements = [...theme.defaultIncrements];
    renderThemeDropdown();
    renderIncrementsChips();
    updateBreakdownPreview();
  }
});

// Timeframe & Breakdown
function syncBreakdownOptions(selectedValue = null) {
  const tf = goalTimeframeSelect.value;
  multiYearWrap.style.display = tf === 'multi-year' ? 'flex' : 'none';

  const options = getAllowedBreakdowns(tf);
  breakdownWrap.style.display = options.length > 1 ? 'flex' : 'none';

  const currentVal = selectedValue || goalBreakdownSelect.value;
  goalBreakdownSelect.innerHTML = options.map((opt) => `
    <option value="${opt.value}">${escapeHtml(opt.label)}</option>
  `).join('');

  if (options.some((o) => o.value === currentVal)) {
    goalBreakdownSelect.value = currentVal;
  } else {
    goalBreakdownSelect.value = options[0].value;
  }

  updateBreakdownPreview();
}

function updateBreakdownPreview() {
  const tf = goalTimeframeSelect.value;
  const bd = goalBreakdownSelect.value;
  const years = Number(goalYearsInput.value) || 3;
  goalYearsLabel.textContent = `${years} Years`;

  if (!bd || bd === 'none') {
    breakdownPreview.style.display = 'none';
    return;
  }

  const target = Number(goalTargetInput.value) || 0;
  const unit = goalUnitInput.value.trim();
  const unitPos = unit === '$' || unit === '€' || unit === '£' ? 'prefix' : 'suffix';
  const divisor = getBreakdownDivisor(tf, bd, years);
  const perPeriod = target / divisor;
  const periodWord = bd === 'daily' ? 'day' : bd === 'monthly' ? 'month' : 'year';

  breakdownPreview.style.display = 'block';
  breakdownPreview.innerHTML = `Sub-goal target: <strong>${formatAmount(perPeriod, unit, unitPos)} / ${periodWord}</strong> (${divisor} ${periodWord}s)`;
}

goalTimeframeSelect.addEventListener('change', () => syncBreakdownOptions());
goalYearsInput.addEventListener('input', () => updateBreakdownPreview());
goalBreakdownSelect.addEventListener('change', () => updateBreakdownPreview());
goalTargetInput.addEventListener('input', () => updateBreakdownPreview());
goalUnitInput.addEventListener('input', () => updateBreakdownPreview());

// Increments Editor
function renderIncrementsChips() {
  incrementsChips.innerHTML = formIncrements.map((val, idx) => `
    <span class="inc-chip">
      +${val}
      <button type="button" data-remove-inc="${idx}" aria-label="Remove increment">×</button>
    </span>
  `).join('');

  incrementsChips.querySelectorAll('[data-remove-inc]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.removeInc);
      if (formIncrements.length > 1) {
        formIncrements.splice(idx, 1);
        renderIncrementsChips();
      }
    });
  });
}

addIncrementBtn.addEventListener('click', () => {
  const val = Number(newIncrementInput.value);
  if (Number.isFinite(val) && val > 0 && !formIncrements.includes(val)) {
    formIncrements.push(val);
    formIncrements.sort((a, b) => a - b);
    newIncrementInput.value = '';
    renderIncrementsChips();
  }
});

// Milestones Builder
function renderMilestoneBuilder() {
  milestoneBuilderList.innerHTML = formMilestones.map((m, idx) => `
    <div class="milestone-builder-item">
      <span>${escapeHtml(m.text)}</span>
      <button type="button" data-remove-ms="${idx}" aria-label="Remove step">×</button>
    </div>
  `).join('');

  milestoneBuilderList.querySelectorAll('[data-remove-ms]').forEach((btn) => {
    btn.addEventListener('click', () => {
      formMilestones.splice(Number(btn.dataset.removeMs), 1);
      renderMilestoneBuilder();
    });
  });
}

addMilestoneBtn.addEventListener('click', () => {
  const text = newMilestoneInput.value.trim();
  if (!text) return;
  formMilestones.push({ text, done: false });
  newMilestoneInput.value = '';
  renderMilestoneBuilder();
});

// Reset Form
function resetForm() {
  editingGoalId = null;
  themeManuallyChosen = false;
  formHeading.textContent = 'Create a Goal';
  submitGoalBtn.textContent = 'Create Goal';
  cancelEditBtn.style.display = 'none';

  goalTitleInput.value = '';
  formKind = 'numeric';
  formTheme = 'running';
  goalTargetInput.value = '100';
  goalUnitInput.value = 'km';
  goalTimeframeSelect.value = 'monthly';
  goalYearsInput.value = '3';
  formIncrements = [1, 3, 5, 10];
  formMilestones = [];
  goalOnceoffDate.value = '';
  if (goalReminderEnabled) {
    goalReminderEnabled.checked = false;
    reminderTimeWrap.style.display = 'none';
    goalReminderTime.value = '09:00';
  }

  updateKindUI();
  renderThemeDropdown();
  syncBreakdownOptions('daily');
  renderIncrementsChips();
  renderMilestoneBuilder();
}

cancelEditBtn.addEventListener('click', () => resetForm());

// Submit Goal Form
goalForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const title = goalTitleInput.value.trim();
  if (!title) return;

  const payload = {
    title,
    theme: formTheme,
    kind: formKind,
    target: Number(goalTargetInput.value) || 1,
    unit: goalUnitInput.value.trim(),
    timeframe: formKind === 'once-off' ? 'once-off' : goalTimeframeSelect.value,
    durationYears: Number(goalYearsInput.value) || 2,
    breakdown: formKind === 'once-off' ? 'none' : goalBreakdownSelect.value,
    increments: [...formIncrements],
    endDate: formKind === 'once-off' && goalOnceoffDate.value
      ? new Date(goalOnceoffDate.value + 'T23:59:59').toISOString()
      : null,
    milestones: formMilestones,
    reminderEnabled: Boolean(goalReminderEnabled && goalReminderEnabled.checked),
    reminderTime: (goalReminderTime && goalReminderTime.value) || '09:00'
  };

  let savedGoal = null;
  if (editingGoalId) {
    savedGoal = updateGoal(editingGoalId, payload);
  } else {
    savedGoal = addGoal(payload);
  }
  if (savedGoal) {
    syncGoalReminder(savedGoal);
  }

  resetForm();
  if (window.innerWidth <= 900) {
    setSidebarCollapsed(true);
  }
  renderDashboard();
});

// Load goal into sidebar for editing
function startEditingGoal(goal) {
  editingGoalId = goal.id;
  themeManuallyChosen = true;
  formHeading.textContent = 'Edit Goal';
  submitGoalBtn.textContent = 'Save Changes';
  cancelEditBtn.style.display = 'block';

  goalTitleInput.value = goal.title;
  formKind = goal.kind;
  formTheme = goal.theme;
  goalTargetInput.value = goal.target;
  goalUnitInput.value = goal.unit || '';
  goalTimeframeSelect.value = goal.kind === 'once-off' ? 'monthly' : goal.timeframe;
  goalYearsInput.value = goal.durationYears || 3;
  formIncrements = Array.isArray(goal.increments) && goal.increments.length ? [...goal.increments] : [1, 5, 10];
  formMilestones = (goal.milestones || []).map((m) => ({ ...m }));
  goalOnceoffDate.value = goal.kind === 'once-off' && goal.endDate ? goal.endDate.slice(0, 10) : '';
  if (goalReminderEnabled) {
    goalReminderEnabled.checked = Boolean(goal.reminderEnabled);
    reminderTimeWrap.style.display = goal.reminderEnabled ? 'block' : 'none';
    goalReminderTime.value = goal.reminderTime || '09:00';
  }

  updateKindUI();
  renderThemeDropdown();
  syncBreakdownOptions(goal.breakdown);
  renderIncrementsChips();
  renderMilestoneBuilder();
  setSidebarCollapsed(false);
}

// Filter Tabs
document.querySelectorAll('[data-filter]').forEach((tab) => {
  tab.addEventListener('click', () => {
    activeFilter = tab.dataset.filter;
    document.querySelectorAll('[data-filter]').forEach((t) => {
      t.classList.toggle('active', t.dataset.filter === activeFilter);
    });
    renderDashboard();
  });
});

// Dashboard Rendering
function renderDashboard() {
  const allGoals = loadGoals();
  const achievedCount = allGoals.filter((g) => g.achieved).length;
  statTotal.textContent = String(allGoals.length);
  statAchieved.textContent = String(achievedCount);

  const filtered = allGoals.filter((g) => {
    const expired = isTimeframeExpired(g);
    if (activeFilter === 'active') return !g.achieved && !expired;
    if (activeFilter === 'achieved') return g.achieved;
    if (activeFilter === 'expired') return expired;
    return true;
  });

  if (filtered.length === 0) {
    goalsGrid.innerHTML = `
      <div class="empty-state">
        <p style="font-size:1.05rem;font-weight:700;color:#fff;margin:0 0 6px;">No goals in this view</p>
        <p style="margin:0;">Use the Goal Builder sidebar to create a new goal or switch filters above.</p>
      </div>
    `;
    return;
  }

  goalsGrid.innerHTML = filtered.map((goal) => renderGoalCard(goal)).join('');
  bindCardEvents();
}

function renderGoalCard(goal) {
  const theme = getTheme(goal.theme);
  const pct = getGoalProgressPct(goal);
  const expired = isTimeframeExpired(goal);
  const breakdown = getBreakdownStats(goal);
  const pace = getPaceStats(goal);
  const streak = getGoalStreak(goal);
  const daysLeft = getDaysRemaining(goal);
  const styleVars = `--accent:${theme.accent};--accent-soft:${theme.accentSoft};--glow:${theme.glow};--tint:${theme.tint};`;

  let timeBadgeText = '';
  if (goal.achieved) {
    timeBadgeText = 'Achieved!';
  } else if (goal.extended) {
    timeBadgeText = 'Extended — Keep Going';
  } else if (expired) {
    timeBadgeText = 'Timeframe Ended';
  } else if (daysLeft !== null) {
    timeBadgeText = `${Math.max(0, daysLeft)}d left`;
  }

  const paceHtml = pace
    ? `<span class="pace-badge pace-${pace.status}">${escapeHtml(pace.label)}</span>`
    : '';

  const streakHtml = goal.kind === 'numeric'
    ? `<button type="button" class="streak-pill" data-open-chrono="${goal.id}" title="Open Chronograph Log">${streak.count > 0 ? `${streak.count}${streak.unit} streak` : 'Log'}</button>`
    : '';

  const reminderBadgeHtml = goal.reminderEnabled && !goal.achieved
    ? `<span class="reminder-badge" title="Daily mobile reminder">${escapeHtml(goal.reminderTime || '09:00')}</span>`
    : '';

  const adjustedHintHtml = pace && breakdown
    ? `<div class="adjusted-pace-hint">Pace needed: ${formatAmount(pace.adjustedTarget, goal.unit, goal.unitPosition)} / ${pace.unitWord}</div>`
    : '';

  const breakdownHtml = breakdown
    ? `
      <div class="progress-block">
        <div class="progress-label-row">
          <span class="progress-sub-title">${escapeHtml(breakdown.label)} (${breakdown.periodPct}%)</span>
          <span class="progress-numbers">
            ${formatAmount(breakdown.periodCurrent, goal.unit, goal.unitPosition)} / ${formatAmount(breakdown.periodTarget, goal.unit, goal.unitPosition)}
          </span>
        </div>
        <div class="progress-track sub">
          <div class="progress-fill sub" style="width:${breakdown.periodPct}%"></div>
        </div>
        ${adjustedHintHtml}
      </div>
    `
    : '';

  const overallLabel = goal.kind === 'once-off'
    ? `${pct}% complete`
    : `${formatAmount(goal.current, goal.unit, goal.unitPosition)} / ${formatAmount(goal.target, goal.unit, goal.unitPosition)}`;

  const expiredHtml = expired
    ? `
      <div class="expired-banner">
        <div class="expired-banner-title">Timeframe ended before reaching target</div>
        <div class="expired-banner-sub">Keep your current progress (${overallLabel}) until you finish, or restart fresh?</div>
        <div class="expired-actions">
          <button type="button" class="btn-keep" data-keep-goal="${goal.id}">Keep Progress</button>
          <button type="button" class="btn-restart" data-restart-goal="${goal.id}">Restart</button>
        </div>
      </div>
    `
    : '';

  let controlsHtml = '';
  if (goal.kind === 'once-off') {
    const msHtml = (goal.milestones || []).length > 0
      ? `
        <div class="milestones-list">
          ${goal.milestones.map((m) => `
            <label class="milestone-item ${m.done ? 'done' : ''}">
              <input type="checkbox" ${m.done ? 'checked' : ''} data-toggle-ms="${m.id}" data-goal-id="${goal.id}" />
              <span>${escapeHtml(m.text)}</span>
            </label>
          `).join('')}
        </div>
      `
      : '';

    controlsHtml = `
      ${msHtml}
      <button type="button" class="achieve-btn ${goal.achieved ? 'completed' : ''}" data-achieve-onceoff="${goal.id}">
        ${goal.achieved ? 'Achieved — Reopen' : 'Mark Achieved'}
      </button>
    `;
  } else {
    const smallestInc = (goal.increments && goal.increments[0]) || 1;
    controlsHtml = `
      <div class="increment-row">
        ${(goal.increments || [1, 5, 10]).map((inc) => `
          <button type="button" class="inc-btn" data-inc-val="${inc}" data-goal-id="${goal.id}">
            +${inc}${goal.unit === '$' ? '' : (goal.unit ? ' ' + escapeHtml(goal.unit) : '')}
          </button>
        `).join('')}
        <button type="button" class="inc-btn undo" data-inc-val="${-smallestInc}" data-goal-id="${goal.id}" title="Subtract ${smallestInc}">
          -${smallestInc}
        </button>
      </div>
      <form class="custom-inc-form" data-custom-inc-form="${goal.id}">
        <input class="form-input" type="number" step="any" min="0.01" placeholder="Custom +" />
        <button type="submit" class="btn-secondary">Add</button>
      </form>
    `;
  }

  const menuOpen = openMenuGoalId === goal.id;
  const menuHtml = menuOpen
    ? `
      <div class="card-menu-dropdown">
        <button type="button" data-edit-goal="${goal.id}">Edit Goal</button>
        ${goal.kind === 'numeric' && !goal.achieved ? `<button type="button" data-expire-goal="${goal.id}">Simulate Timeframe End</button>` : ''}
        <button type="button" class="danger" data-delete-goal="${goal.id}">Delete Goal</button>
      </div>
    `
    : '';

  return `
    <article class="goal-card ${goal.achieved ? 'achieved' : ''}" data-card-id="${goal.id}" style="${styleVars}">
      <div class="card-header">
        <div class="card-title-group">
          <div class="card-theme-badge">${theme.icon}</div>
          <div style="min-width:0;">
            <h3 class="card-title">${escapeHtml(goal.title)}</h3>
            <div class="card-meta-row">
              <span class="timeframe-pill">${escapeHtml(getTimeframeLabel(goal))}</span>
              ${paceHtml}
              ${streakHtml}
              ${reminderBadgeHtml}
              ${timeBadgeText ? `<span class="days-pill">${escapeHtml(timeBadgeText)}</span>` : ''}
            </div>
          </div>
        </div>
        <div class="card-menu-wrap">
          <button type="button" class="icon-btn" data-menu-toggle="${goal.id}" aria-label="Goal options">⋯</button>
          ${menuHtml}
        </div>
      </div>

      <div class="anim-stage">
        ${renderGoalAnimation(goal, pct, 'dash')}
      </div>

      ${expiredHtml}

      <div class="progress-stack">
        ${breakdownHtml}
        <div class="progress-block">
          <div class="progress-label-row">
            <span class="progress-sub-title">Overall (${pct}%)</span>
            <span class="progress-numbers">${escapeHtml(overallLabel)}</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill" style="width:${pct}%"></div>
          </div>
        </div>
      </div>

      ${controlsHtml}
    </article>
  `;
}

function showFloatingToast(cardEl, text) {
  if (!cardEl) return;
  const toast = document.createElement('span');
  toast.className = 'floating-toast';
  toast.textContent = text;
  cardEl.appendChild(toast);
  setTimeout(() => toast.remove(), 900);
}

function bindCardEvents() {
  goalsGrid.querySelectorAll('[data-menu-toggle]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = btn.dataset.menuToggle;
      openMenuGoalId = openMenuGoalId === id ? null : id;
      renderDashboard();
    });
  });

  goalsGrid.querySelectorAll('[data-edit-goal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const goal = loadGoals().find((g) => g.id === btn.dataset.editGoal);
      openMenuGoalId = null;
      if (goal) startEditingGoal(goal);
    });
  });

  goalsGrid.querySelectorAll('[data-expire-goal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openMenuGoalId = null;
      simulateExpireGoal(btn.dataset.expireGoal);
      renderDashboard();
    });
  });

  goalsGrid.querySelectorAll('[data-delete-goal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openMenuGoalId = null;
      cancelGoalReminder(btn.dataset.deleteGoal);
      deleteGoal(btn.dataset.deleteGoal);
      renderDashboard();
    });
  });

  goalsGrid.querySelectorAll('[data-inc-val]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const goalId = btn.dataset.goalId;
      const delta = Number(btn.dataset.incVal);
      if (delta > 0) {
        playRatchetClick();
        triggerHaptic('light');
      } else {
        playUndoClick();
      }
      const { goal, justAchieved } = logProgress(goalId, delta);
      renderDashboard();
      const updatedCard = goalsGrid.querySelector(`[data-card-id="${goalId}"]`);
      if (updatedCard) {
        updatedCard.classList.add('pulse-bump', 'ratchet-burst');
        setTimeout(() => updatedCard.classList.remove('ratchet-burst'), 1000);
        const label = delta > 0 ? `+${delta}` : `${delta}`;
        showFloatingToast(updatedCard, label);
      }
      if (justAchieved && goal) {
        playAchievedChime();
        triggerHaptic('success');
        cancelGoalReminder(goal.id);
        triggerCelebration(getTheme(goal.theme).accent, updatedCard);
      }
    });
  });

  goalsGrid.querySelectorAll('[data-custom-inc-form]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const goalId = form.dataset.customIncForm;
      const input = form.querySelector('input');
      const val = Number(input.value);
      if (!Number.isFinite(val) || val <= 0) return;
      playRatchetClick();
      triggerHaptic('light');
      const { goal, justAchieved } = logProgress(goalId, val);
      renderDashboard();
      const updatedCard = goalsGrid.querySelector(`[data-card-id="${goalId}"]`);
      if (updatedCard) {
        updatedCard.classList.add('pulse-bump', 'ratchet-burst');
        setTimeout(() => updatedCard.classList.remove('ratchet-burst'), 1000);
        showFloatingToast(updatedCard, `+${val}`);
      }
      if (justAchieved && goal) {
        playAchievedChime();
        triggerHaptic('success');
        cancelGoalReminder(goal.id);
        triggerCelebration(getTheme(goal.theme).accent, updatedCard);
      }
    });
  });

  goalsGrid.querySelectorAll('[data-open-chrono]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openChronographModal(btn.dataset.openChrono);
    });
  });

  goalsGrid.querySelectorAll('[data-toggle-ms]').forEach((cb) => {
    cb.addEventListener('change', () => {
      const goalId = cb.dataset.goalId;
      const msId = cb.dataset.toggleMs;
      triggerHaptic('light');
      const { goal, justAchieved } = toggleMilestone(goalId, msId);
      renderDashboard();
      if (justAchieved && goal) {
        playAchievedChime();
        triggerHaptic('success');
        cancelGoalReminder(goal.id);
        const updatedCard = goalsGrid.querySelector(`[data-card-id="${goalId}"]`);
        triggerCelebration(getTheme(goal.theme).accent, updatedCard);
      }
    });
  });

  goalsGrid.querySelectorAll('[data-achieve-onceoff]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const goalId = btn.dataset.achieveOnceoff;
      triggerHaptic('medium');
      const { goal, justAchieved } = toggleOnceOffAchieved(goalId);
      renderDashboard();
      if (justAchieved && goal) {
        playAchievedChime();
        triggerHaptic('success');
        cancelGoalReminder(goal.id);
        const updatedCard = goalsGrid.querySelector(`[data-card-id="${goalId}"]`);
        triggerCelebration(getTheme(goal.theme).accent, updatedCard);
      }
    });
  });

  goalsGrid.querySelectorAll('[data-keep-goal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      keepProgressAndContinue(btn.dataset.keepGoal);
      renderDashboard();
    });
  });

  goalsGrid.querySelectorAll('[data-restart-goal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      restartGoalTimeframe(btn.dataset.restartGoal);
      renderDashboard();
    });
  });
}

// Close card menu or theme dropdown when clicking outside
document.addEventListener('click', (e) => {
  if (openMenuGoalId !== null) {
    openMenuGoalId = null;
    renderDashboard();
  }
  if (!themeDropdown.contains(e.target)) {
    closeThemeDropdown();
  }
});

// Phone Widget Modal
openWidgetBtn.addEventListener('click', () => {
  widgetModalOverlay.classList.remove('hidden');
  widgetController.render();
});

closeWidgetBtn.addEventListener('click', () => {
  widgetModalOverlay.classList.add('hidden');
});

widgetModalOverlay.addEventListener('click', (e) => {
  if (e.target === widgetModalOverlay) {
    widgetModalOverlay.classList.add('hidden');
  }
});

// Sync across tabs/widget
window.addEventListener('storage', () => {
  renderDashboard();
  if (!widgetModalOverlay.classList.contains('hidden')) {
    widgetController.render();
  }
});

// Sound Toggle
function renderSoundBtn() {
  const muted = isMuted();
  soundToggleBtn.textContent = muted ? 'Sound: Muted' : 'Sound: On';
  soundToggleBtn.classList.toggle('muted', muted);
}

soundToggleBtn.addEventListener('click', () => {
  const muted = toggleMute();
  renderSoundBtn();
  if (!muted) playRatchetClick();
});

// Chronograph Log Modal
function openChronographModal(goalId) {
  const goal = loadGoals().find((g) => g.id === goalId);
  if (!goal) return;

  chronoModalTitle.textContent = `${goal.title} — Chronograph Log`;
  const streak = getGoalStreak(goal);
  const pace = getPaceStats(goal);
  const series = getActivitySeries(goal);
  const maxVal = Math.max(0.01, ...series.map((s) => s.value));
  const history = Array.isArray(goal.history) ? [...goal.history].reverse() : [];

  const chartHtml = series.map((pt) => {
    const heightPct = pt.value > 0 ? Math.max(8, Math.round((pt.value / maxVal) * 100)) : 2;
    return `
      <div class="chrono-bar-col" title="${escapeHtml(pt.label)}: ${formatAmount(pt.value, goal.unit, goal.unitPosition)}">
        <div class="chrono-bar-track">
          <div class="chrono-bar-fill ${pt.value === 0 ? 'empty' : ''}" style="height:${heightPct}%"></div>
        </div>
        <span class="chrono-bar-label">${escapeHtml(pt.label)}</span>
      </div>
    `;
  }).join('');

  const historyHtml = history.length
    ? history.map((entry, idx) => {
      const entryId = entry.id || `idx_${goal.history.length - 1 - idx}`;
      const d = new Date(entry.timestamp);
      const dateStr = d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) + ' ' + d.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' });
      const sign = entry.delta >= 0 ? '+' : '';
      return `
        <div class="chrono-history-row">
          <div class="chrono-history-meta">
            <strong>${sign}${formatAmount(entry.delta, goal.unit, goal.unitPosition)} — ${escapeHtml(entry.note || 'Logged')}</strong>
            <span class="chrono-history-date">${escapeHtml(dateStr)}</span>
          </div>
          <button type="button" class="chrono-delete-btn" data-delete-entry="${escapeHtml(entryId)}" data-goal-id="${goal.id}" title="Delete entry">×</button>
        </div>
      `;
    }).join('')
    : '<p class="days-pill" style="margin:0;">No logged entries yet.</p>';

  chronoModalMount.innerHTML = `
    <div class="chrono-stats-grid">
      <div class="chrono-stat-tile">
        <span class="chrono-stat-label">Streak</span>
        <span class="chrono-stat-value">${streak.count}${streak.unit}</span>
      </div>
      <div class="chrono-stat-tile">
        <span class="chrono-stat-label">Pace Status</span>
        <span class="chrono-stat-value">${pace ? escapeHtml(pace.label) : (goal.achieved ? 'Achieved' : '—')}</span>
      </div>
      <div class="chrono-stat-tile">
        <span class="chrono-stat-label">Adjusted Needed</span>
        <span class="chrono-stat-value">${pace ? `${formatAmount(pace.adjustedTarget, goal.unit, goal.unitPosition)}/${pace.unitWord}` : '—'}</span>
      </div>
    </div>

    <div class="chrono-chart">${chartHtml}</div>

    <div class="form-group">
      <span class="form-label">Timestamped Entries</span>
      <div class="chrono-history-list">${historyHtml}</div>
    </div>
  `;

  chronoModalMount.querySelectorAll('[data-delete-entry]').forEach((btn) => {
    btn.addEventListener('click', () => {
      playUndoClick();
      deleteHistoryEntry(btn.dataset.goalId, btn.dataset.deleteEntry);
      renderDashboard();
      openChronographModal(btn.dataset.goalId);
    });
  });

  chronoModalOverlay.classList.remove('hidden');
}

closeChronoBtn.addEventListener('click', () => {
  chronoModalOverlay.classList.add('hidden');
});

chronoModalOverlay.addEventListener('click', (e) => {
  if (e.target === chronoModalOverlay) {
    chronoModalOverlay.classList.add('hidden');
  }
});

// Load All 30 Themes Showcase
loadShowcaseBtn.addEventListener('click', () => {
  loadAllThemesShowcase();
  backupStatus.textContent = 'Loaded all 30 theme showcase goals.';
  renderDashboard();
});

// JSON Export / Import Backup
exportJsonBtn.addEventListener('click', () => {
  const json = exportGoalsJson();
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `ambition-tracker-backup-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  backupStatus.textContent = 'Exported JSON backup.';
});

importJsonBtn.addEventListener('click', () => {
  importJsonFile.value = '';
  importJsonFile.click();
});

importJsonFile.addEventListener('change', () => {
  const file = importJsonFile.files && importJsonFile.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const count = importGoalsJson(String(reader.result || ''));
      backupStatus.textContent = `Imported ${count} goals.`;
      renderDashboard();
    } catch (err) {
      backupStatus.textContent = err.message || 'Import failed.';
    }
  };
  reader.readAsText(file);
});

// Daily Reminder Toggle UI
if (goalReminderEnabled) {
  goalReminderEnabled.addEventListener('change', () => {
    reminderTimeWrap.style.display = goalReminderEnabled.checked ? 'block' : 'none';
  });
}

// Native Widget Bridge Sync
const widgetHelpers = { getTheme, getBreakdownStats, getGoalProgressPct, formatAmount };

window.addEventListener('ambition:goals-saved', (e) => {
  const goals = (e.detail && e.detail.goals) || loadGoals();
  syncNativeWidgetStorage(goals, widgetHelpers);
});

async function reconcileNativeWidgetActions() {
  const applied = await applyPendingNativeWidgetActions({
    logProgress,
    toggleMilestone,
    toggleOnceOffAchieved
  });
  if (applied > 0) {
    renderDashboard();
  }
  syncNativeWidgetStorage(loadGoals(), widgetHelpers);
}

bindNativeResumeSync(reconcileNativeWidgetActions);

// Service Worker
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}

// Init
renderSoundBtn();
resetForm();
renderDashboard();
reconcileNativeWidgetActions();
