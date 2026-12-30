import {
  loadGoals,
  logProgress,
  toggleOnceOffAchieved,
  getBreakdownStats,
  getGoalProgressPct,
  formatAmount,
  getTimeframeLabel
} from './store.js?v=14';
import { getTheme, renderGoalAnimation } from './themes.js?v=21';
import { triggerCelebration } from './confetti.js';
import { playRatchetClick, playAchievedChime } from './sound.js';

export function createWidgetController(container, options = {}) {
  const {
    standalone = false,
    onGoalsChanged = () => {}
  } = options;

  let currentIndex = 0;
  let activeMode = 'ios'; // 'ios' | 'android' | 'install'
  let dragStartX = null;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderCarousel(goals) {
    if (!goals.length) {
      return `
        <div class="phone-frame">
          <div class="phone-notch"></div>
          <div class="empty-state" style="padding: 28px 16px; width: 100%;">
            No goals yet. Create a goal in the sidebar to see it on your widget!
          </div>
        </div>
      `;
    }

    if (currentIndex >= goals.length) currentIndex = 0;
    if (currentIndex < 0) currentIndex = goals.length - 1;

    const goal = goals[currentIndex];
    const theme = getTheme(goal.theme);
    const pct = getGoalProgressPct(goal);
    const breakdown = getBreakdownStats(goal);
    const styleVars = `--accent:${theme.accent};--accent-soft:${theme.accentSoft};--glow:${theme.glow};--tint:${theme.tint};`;

    const progressSummary = goal.kind === 'once-off'
      ? (goal.achieved ? 'Achieved!' : `${pct}% milestones`)
      : `${formatAmount(goal.current, goal.unit, goal.unitPosition)} / ${formatAmount(goal.target, goal.unit, goal.unitPosition)}`;

    const breakdownHtml = breakdown
      ? `
        <div class="progress-block">
          <div class="progress-label-row" style="font-size:0.75rem;">
            <span class="progress-sub-title">${escapeHtml(breakdown.label)}</span>
            <span class="progress-numbers">${formatAmount(breakdown.periodCurrent, goal.unit, goal.unitPosition)} / ${formatAmount(breakdown.periodTarget, goal.unit, goal.unitPosition)}</span>
          </div>
          <div class="progress-track sub">
            <div class="progress-fill sub" style="width:${breakdown.periodPct}%"></div>
          </div>
        </div>
      `
      : '';

    const actionsHtml = goal.kind === 'once-off'
      ? `
        <button class="achieve-btn ${goal.achieved ? 'completed' : ''}" data-widget-achieve="${goal.id}">
          ${goal.achieved ? 'Achieved — Reopen' : 'Mark Achieved'}
        </button>
      `
      : `
        <div class="increment-row">
          ${(goal.increments || [1, 5, 10]).map((inc) => `
            <button class="inc-btn" data-widget-inc="${inc}" data-goal-id="${goal.id}">
              +${inc}${goal.unit === '$' ? '' : (goal.unit ? ' ' + escapeHtml(goal.unit) : '')}
            </button>
          `).join('')}
        </div>
      `;

    const dotsHtml = goals.map((_, idx) => `
      <button class="widget-dot ${idx === currentIndex ? 'active' : ''}" data-widget-dot="${idx}" aria-label="Goal ${idx + 1}"></button>
    `).join('');

    return `
      <div class="phone-frame">
        <div class="phone-notch"></div>
        <div class="widget-carousel-wrap">
          <button class="widget-nav-arrow" data-widget-prev aria-label="Previous goal">‹</button>
          <div class="widget-card-viewport" id="widget-swipe-area">
            <div class="phone-widget-card ${activeMode}" style="${styleVars}">
              <div class="widget-top">
                <div style="display:flex;align-items:center;gap:8px;min-width:0;">
                  <span style="display:inline-flex;align-items:center;color:var(--accent-soft);">${theme.icon}</span>
                  <div style="min-width:0;">
                    <h4 class="widget-title">${escapeHtml(goal.title)}</h4>
                    <span class="days-pill">${escapeHtml(getTimeframeLabel(goal))}</span>
                  </div>
                </div>
                <span class="timeframe-pill">${pct}%</span>
              </div>

              <div class="widget-mini-anim">
                ${renderGoalAnimation(goal, pct, 'widget')}
              </div>

              ${breakdownHtml}

              <div class="progress-block">
                <div class="progress-label-row" style="font-size:0.78rem;">
                  <span class="progress-sub-title">Overall</span>
                  <span class="progress-numbers">${escapeHtml(progressSummary)}</span>
                </div>
                <div class="progress-track">
                  <div class="progress-fill" style="width:${pct}%"></div>
                </div>
              </div>

              ${actionsHtml}
            </div>
          </div>
          <button class="widget-nav-arrow" data-widget-next aria-label="Next goal">›</button>
        </div>
        <div class="widget-dots">${dotsHtml}</div>
        <span class="days-pill" style="font-size:0.74rem;">Swipe or tap arrows to switch goals (${currentIndex + 1} of ${goals.length})</span>
      </div>
    `;
  }

  function renderInstallGuide() {
    return `
      <div class="install-guide">
        <h4>Use Instantly as a Mobile Web Widget (iOS & Android)</h4>
        <p>1. Open <a href="widget.html" target="_blank" style="color:#38bdf8;">widget.html</a> on your phone browser.</p>
        <p>2. <strong>iPhone (Safari):</strong> Tap <em>Share</em> → <em>Add to Home Screen</em> to launch the swipeable widget full-screen.</p>
        <p>3. <strong>Android (Chrome):</strong> Tap <em>⋮ Menu</em> → <em>Add to Home screen</em> / <em>Install app</em>.</p>
        <h4>Native Home-Screen Widgets Included</h4>
        <p>Ready-to-compile native widget code is included in this project:</p>
        <ul style="margin:6px 0 0;padding-left:18px;">
          <li><strong>iOS WidgetKit:</strong> <code>mobile-widgets/ios/GoalPulseWidget.swift</code></li>
          <li><strong>Android Jetpack Glance:</strong> <code>mobile-widgets/android/GoalPulseWidget.kt</code></li>
        </ul>
      </div>
    `;
  }

  function render() {
    const goals = loadGoals();
    const tabsHtml = standalone
      ? `
        <div class="os-tabs" style="grid-template-columns: 1fr 1fr;">
          <button class="os-tab ${activeMode === 'ios' ? 'active' : ''}" data-os-tab="ios">iOS Style</button>
          <button class="os-tab ${activeMode === 'android' ? 'active' : ''}" data-os-tab="android">Android Style</button>
        </div>
      `
      : `
        <div class="os-tabs">
          <button class="os-tab ${activeMode === 'ios' ? 'active' : ''}" data-os-tab="ios">iOS Widget</button>
          <button class="os-tab ${activeMode === 'android' ? 'active' : ''}" data-os-tab="android">Android Widget</button>
          <button class="os-tab ${activeMode === 'install' ? 'active' : ''}" data-os-tab="install">Install Guide</button>
        </div>
      `;

    const bodyHtml = activeMode === 'install'
      ? renderInstallGuide()
      : renderCarousel(goals);

    container.innerHTML = `${tabsHtml}${bodyHtml}`;
    bindEvents();
  }

  function bindEvents() {
    container.querySelectorAll('[data-os-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeMode = btn.dataset.osTab;
        render();
      });
    });

    const prevBtn = container.querySelector('[data-widget-prev]');
    const nextBtn = container.querySelector('[data-widget-next]');
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        currentIndex--;
        render();
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        currentIndex++;
        render();
      });
    }

    container.querySelectorAll('[data-widget-dot]').forEach((dot) => {
      dot.addEventListener('click', () => {
        currentIndex = Number(dot.dataset.widgetDot) || 0;
        render();
      });
    });

    container.querySelectorAll('[data-widget-inc]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const goalId = btn.dataset.goalId;
        const delta = Number(btn.dataset.widgetInc);
        playRatchetClick();
        const { goal, justAchieved } = logProgress(goalId, delta);
        if (justAchieved && goal) {
          playAchievedChime();
          triggerCelebration(getTheme(goal.theme).accent, btn);
        }
        render();
        onGoalsChanged();
      });
    });

    const achieveBtn = container.querySelector('[data-widget-achieve]');
    if (achieveBtn) {
      achieveBtn.addEventListener('click', () => {
        const goalId = achieveBtn.dataset.widgetAchieve;
        const { goal, justAchieved } = toggleOnceOffAchieved(goalId);
        if (justAchieved && goal) {
          playAchievedChime();
          triggerCelebration(getTheme(goal.theme).accent, achieveBtn);
        }
        render();
        onGoalsChanged();
      });
    }

    const swipeArea = container.querySelector('#widget-swipe-area');
    if (swipeArea) {
      swipeArea.addEventListener('pointerdown', (e) => {
        if (e.target.closest('button')) return;
        dragStartX = e.clientX;
      });
      swipeArea.addEventListener('pointerup', (e) => {
        if (dragStartX === null) return;
        const diff = e.clientX - dragStartX;
        dragStartX = null;
        if (Math.abs(diff) > 38) {
          currentIndex += diff < 0 ? 1 : -1;
          render();
        }
      });
      swipeArea.addEventListener('pointercancel', () => {
        dragStartX = null;
      });
    }
  }

  return {
    render,
    setIndex(idx) {
      currentIndex = idx;
      render();
    }
  };
}
