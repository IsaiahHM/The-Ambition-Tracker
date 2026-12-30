const svgIcon = (paths) =>
  `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">${paths}</svg>`;

export const THEMES = {
  running: {
    id: 'running',
    label: 'Running',
    icon: svgIcon('<circle cx="14.5" cy="5" r="2"/><path d="M4 17h4l3-5 3 2 2 5h3"/><path d="M9 12l2-4 4 1 3-2"/>'),
    accent: '#4a9e7e',
    accentSoft: '#72c9a6',
    glow: 'rgba(74, 158, 126, 0.25)',
    tint: 'rgba(212, 220, 228, 0.04)',
    defaultUnit: 'km',
    defaultIncrements: [1, 3, 5, 10],
    keywords: ['run', 'running', 'jog', 'sprint', 'marathon', '5k', '10k', 'trail', 'steps', 'walk']
  },
  swimming: {
    id: 'swimming',
    label: 'Swimming',
    icon: svgIcon('<path d="M3 16h18M3 20h18"/><circle cx="16.5" cy="7.5" r="2"/><path d="M5 12l6-3 3 2 4-1"/>'),
    accent: '#4b92b0',
    accentSoft: '#78bdd9',
    glow: 'rgba(75, 146, 176, 0.25)',
    tint: 'rgba(212, 220, 228, 0.04)',
    defaultUnit: 'km',
    defaultIncrements: [0.5, 1, 2],
    keywords: ['swim', 'swimming', 'pool', 'laps', 'freestyle', 'ocean', 'triathlon']
  },
  saving: {
    id: 'saving',
    label: 'Saving',
    icon: svgIcon('<rect x="3" y="5" width="18" height="14"/><rect x="9" y="9" width="6" height="6"/><path d="M12 5v4M12 15v4M3 12h6M15 12h6"/>'),
    accent: '#c89b54',
    accentSoft: '#dfb973',
    glow: 'rgba(200, 155, 84, 0.25)',
    tint: 'rgba(200, 155, 84, 0.05)',
    defaultUnit: '$',
    defaultIncrements: [5, 10, 25, 50],
    keywords: ['save', 'saving', 'money', 'dollar', '$', 'budget', 'invest', 'fund', 'cash', 'debt', 'pay']
  },
  studying: {
    id: 'studying',
    label: 'Study / Uni',
    icon: svgIcon('<path d="M12 3l9 4.5-9 4.5-9-4.5L12 3z"/><path d="M6 9.5V16l6 2.5L18 16V9.5"/><path d="M21 7.5v6"/>'),
    accent: '#7d8792',
    accentSoft: '#b8c2cc',
    glow: 'rgba(184, 194, 204, 0.22)',
    tint: 'rgba(212, 220, 228, 0.04)',
    defaultUnit: 'hrs',
    defaultIncrements: [1, 2, 4],
    keywords: ['study', 'studying', 'uni', 'university', 'graduate', 'degree', 'exam', 'course', 'learn', 'homework', 'college', 'phd']
  },
  cycling: {
    id: 'cycling',
    label: 'Cycling',
    icon: svgIcon('<circle cx="6" cy="16" r="3.5"/><circle cx="18" cy="16" r="3.5"/><path d="M6 16l4-7h4l4 7M10 9l2 7h6"/>'),
    accent: '#b87b4b',
    accentSoft: '#d9a072',
    glow: 'rgba(184, 123, 75, 0.25)',
    tint: 'rgba(212, 220, 228, 0.04)',
    defaultUnit: 'km',
    defaultIncrements: [5, 10, 20, 40],
    keywords: ['cycle', 'cycling', 'bike', 'ride', 'peloton', 'spin']
  },
  fitness: {
    id: 'fitness',
    label: 'Fitness',
    icon: svgIcon('<path d="M6 7v10M18 7v10M3 9v6M21 9v6M6 12h12"/>'),
    accent: '#b85668',
    accentSoft: '#de8192',
    glow: 'rgba(184, 86, 104, 0.25)',
    tint: 'rgba(212, 220, 228, 0.04)',
    defaultUnit: 'sessions',
    defaultIncrements: [1, 2, 5],
    keywords: ['gym', 'workout', 'lift', 'fitness', 'strength', 'pushup', 'pullup', 'squat', 'muscle']
  },
  reading: {
    id: 'reading',
    label: 'Reading',
    icon: svgIcon('<path d="M4 4h8v16H4z"/><path d="M12 4h8v16h-8z"/>'),
    accent: '#5d84b8',
    accentSoft: '#8bb0e0',
    glow: 'rgba(93, 132, 184, 0.25)',
    tint: 'rgba(212, 220, 228, 0.04)',
    defaultUnit: 'pages',
    defaultIncrements: [10, 25, 50],
    keywords: ['read', 'reading', 'book', 'books', 'pages', 'chapter', 'novel', 'library']
  },
  hydration: {
    id: 'hydration',
    label: 'Hydration',
    icon: svgIcon('<path d="M7 4h10v16H7z"/><path d="M7 13h10M10 8h4"/>'),
    accent: '#489e95',
    accentSoft: '#74c7be',
    glow: 'rgba(72, 158, 149, 0.25)',
    tint: 'rgba(212, 220, 228, 0.04)',
    defaultUnit: 'L',
    defaultIncrements: [0.25, 0.5, 1],
    keywords: ['water', 'hydrate', 'hydration', 'drink', 'litres', 'liters', 'ml']
  },
  creative: {
    id: 'creative',
    label: 'Launch / Project',
    icon: svgIcon('<rect x="4" y="4" width="16" height="16"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/>'),
    accent: '#a66b8e',
    accentSoft: '#cf95b8',
    glow: 'rgba(166, 107, 142, 0.25)',
    tint: 'rgba(212, 220, 228, 0.04)',
    defaultUnit: 'tasks',
    defaultIncrements: [1, 2, 5],
    keywords: ['launch', 'build', 'app', 'project', 'art', 'music', 'write', 'create', 'startup', 'code', 'ship']
  },
  milestone: {
    id: 'milestone',
    label: 'Summit',
    icon: svgIcon('<path d="M3 19l6-10 4 6 3-4 5 8H3z"/><path d="M12 3v3"/>'),
    accent: '#9aa4ae',
    accentSoft: '#d4dce4',
    glow: 'rgba(154, 164, 174, 0.24)',
    tint: 'rgba(212, 220, 228, 0.04)',
    defaultUnit: 'steps',
    defaultIncrements: [1, 5, 10],
    keywords: ['climb', 'hike', 'summit', 'mountain', 'bucket', 'habit']
  },
  weightloss: {
    id: 'weightloss',
    label: 'Weight Loss',
    icon: svgIcon('<path d="M12 4v16M5 9h14M6 9l-2 5h4l-2-5zM18 9l-2 5h4l-2-5zM8 20h8"/>'),
    accent: '#599e7e',
    accentSoft: '#83c7a7',
    glow: 'rgba(89, 158, 126, 0.25)',
    tint: 'rgba(212, 220, 228, 0.04)',
    defaultUnit: 'kg',
    defaultIncrements: [0.5, 1, 2],
    keywords: ['weight', 'lose', 'fat', 'lbs', 'kg', 'cut', 'lean', 'body', 'scale', 'bmi']
  },
  nutrition: {
    id: 'nutrition',
    label: 'Nutrition',
    icon: svgIcon('<rect x="4" y="5" width="16" height="14"/><path d="M9 5v14M15 5v14M4 11h16"/>'),
    accent: '#789e54',
    accentSoft: '#a0c77c',
    glow: 'rgba(120, 158, 84, 0.25)',
    tint: 'rgba(212, 220, 228, 0.04)',
    defaultUnit: 'meals',
    defaultIncrements: [1, 2, 5],
    keywords: ['eat', 'diet', 'healthy', 'cook', 'meal', 'protein', 'veggies', 'salad', 'nutrition', 'fasting', 'calories', 'sugar']
  },
  meditation: {
    id: 'meditation',
    label: 'Mindfulness',
    icon: svgIcon('<path d="M3 12c3-5 6-5 9 0s6 5 9 0"/><path d="M12 4v3M12 17v3"/>'),
    accent: '#6f8fa6',
    accentSoft: '#9ab9cf',
    glow: 'rgba(111, 143, 166, 0.25)',
    tint: 'rgba(212, 220, 228, 0.04)',
    defaultUnit: 'min',
    defaultIncrements: [5, 10, 15, 30],
    keywords: ['meditate', 'meditation', 'mindful', 'breath', 'breathe', 'calm', 'zen', 'yoga', 'stress', 'anxiety']
  },
  sleep: {
    id: 'sleep',
    label: 'Sleep',
    icon: svgIcon('<path d="M16 5a7 7 0 1 0 3 12 6 6 0 1 1-3-12z"/><path d="M3 20h18"/>'),
    accent: '#6477a8',
    accentSoft: '#8fa3d4',
    glow: 'rgba(100, 119, 168, 0.25)',
    tint: 'rgba(212, 220, 228, 0.04)',
    defaultUnit: 'nights',
    defaultIncrements: [1, 3, 7],
    keywords: ['sleep', 'bed', 'rest', 'wake', 'morning', 'early', 'insomnia', 'circadian']
  },
  quithabit: {
    id: 'quithabit',
    label: 'Quit Habit',
    icon: svgIcon('<rect x="5" y="10" width="14" height="10"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v2"/>'),
    accent: '#b56757',
    accentSoft: '#de9080',
    glow: 'rgba(181, 103, 87, 0.25)',
    tint: 'rgba(212, 220, 228, 0.04)',
    defaultUnit: 'days',
    defaultIncrements: [1, 7, 30],
    keywords: ['quit', 'stop', 'sober', 'smoke', 'smoking', 'vape', 'alcohol', 'dry', 'caffeine', 'clean']
  },
  language: {
    id: 'language',
    label: 'Language',
    icon: svgIcon('<path d="M4 16v-4M8 18V6M12 15V9M16 19V5M20 14v-4"/>'),
    accent: '#5c8cb5',
    accentSoft: '#87b7e0',
    glow: 'rgba(92, 140, 181, 0.25)',
    tint: 'rgba(212, 220, 228, 0.04)',
    defaultUnit: 'lessons',
    defaultIncrements: [1, 3, 5],
    keywords: ['language', 'spanish', 'french', 'japanese', 'german', 'mandarin', 'vocab', 'duolingo', 'fluent', 'speak']
  },
  travel: {
    id: 'travel',
    label: 'Travel',
    icon: svgIcon('<path d="M3 12h18M14 5l7 7-7 7M7 8v8"/>'),
    accent: '#53949e',
    accentSoft: '#7ec0ca',
    glow: 'rgba(83, 148, 158, 0.25)',
    tint: 'rgba(212, 220, 228, 0.04)',
    defaultUnit: 'trips',
    defaultIncrements: [1, 2],
    keywords: ['travel', 'trip', 'flight', 'country', 'countries', 'visit', 'explore', 'vacation', 'passport', 'world']
  },
  screentime: {
    id: 'screentime',
    label: 'Detox',
    icon: svgIcon('<rect x="6" y="3" width="12" height="18"/><path d="M4 5l16 14"/>'),
    accent: '#8a829e',
    accentSoft: '#b4acc7',
    glow: 'rgba(138, 130, 158, 0.25)',
    tint: 'rgba(212, 220, 228, 0.04)',
    defaultUnit: 'days',
    defaultIncrements: [1, 3, 7],
    keywords: ['screen', 'phone', 'detox', 'social', 'scroll', 'offline', 'focus', 'unplug', 'doomscroll']
  },
  journaling: {
    id: 'journaling',
    label: 'Journaling',
    icon: svgIcon('<rect x="5" y="3" width="14" height="18"/><path d="M9 8h6M9 12h6M9 16h4"/>'),
    accent: '#a3895d',
    accentSoft: '#ccb284',
    glow: 'rgba(163, 137, 93, 0.25)',
    tint: 'rgba(212, 220, 228, 0.04)',
    defaultUnit: 'entries',
    defaultIncrements: [1, 3, 7],
    keywords: ['journal', 'diary', 'gratitude', 'reflect', 'blog', 'essay', 'words', 'script']
  },
  networking: {
    id: 'networking',
    label: 'Connect',
    icon: svgIcon('<rect x="3" y="9" width="5" height="6"/><rect x="16" y="9" width="5" height="6"/><path d="M8 12h8M12 6v12"/>'),
    accent: '#639483',
    accentSoft: '#8cbfae',
    glow: 'rgba(99, 148, 131, 0.25)',
    tint: 'rgba(212, 220, 228, 0.04)',
    defaultUnit: 'meetups',
    defaultIncrements: [1, 2, 5],
    keywords: ['family', 'friend', 'friends', 'date', 'call', 'network', 'connect', 'community']
  },
  music: {
    id: 'music',
    label: 'Music',
    icon: svgIcon('<path d="M9 18V5l10-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/>'),
    accent: '#a87d56',
    accentSoft: '#cfa47c',
    glow: 'rgba(168, 125, 86, 0.25)',
    tint: 'rgba(212, 220, 228, 0.04)',
    defaultUnit: 'hrs',
    defaultIncrements: [0.5, 1, 2],
    keywords: ['music', 'guitar', 'piano', 'violin', 'drums', 'sing', 'song', 'instrument', 'practice', 'chord']
  },
  coding: {
    id: 'coding',
    label: 'Coding',
    icon: svgIcon('<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13 5l-2 14"/>'),
    accent: '#598fa6',
    accentSoft: '#83b9cf',
    glow: 'rgba(89, 143, 166, 0.25)',
    tint: 'rgba(212, 220, 228, 0.04)',
    defaultUnit: 'hrs',
    defaultIncrements: [1, 2, 4],
    keywords: ['code', 'coding', 'program', 'python', 'javascript', 'dev', 'software', 'github', 'leetcode', 'algorithm']
  },
  art: {
    id: 'art',
    label: 'Art / Draw',
    icon: svgIcon('<path d="M4 20h4l10-10-4-4L4 16v4z"/><path d="M12 8l4 4"/>'),
    accent: '#a66b85',
    accentSoft: '#cf95ae',
    glow: 'rgba(166, 107, 133, 0.25)',
    tint: 'rgba(212, 220, 228, 0.04)',
    defaultUnit: 'pieces',
    defaultIncrements: [1, 2, 5],
    keywords: ['art', 'draw', 'drawing', 'paint', 'painting', 'sketch', 'illustrate', 'canvas', 'design', 'sculpt']
  },
  cooking: {
    id: 'cooking',
    label: 'Cooking',
    icon: svgIcon('<path d="M4 13h16v5H4zM7 13V9M12 13V8M17 13V9"/>'),
    accent: '#b87f52',
    accentSoft: '#dfa77a',
    glow: 'rgba(184, 127, 82, 0.25)',
    tint: 'rgba(212, 220, 228, 0.04)',
    defaultUnit: 'recipes',
    defaultIncrements: [1, 2, 5],
    keywords: ['bake', 'baking', 'recipe', 'recipes', 'chef', 'kitchen', 'bread', 'pastry', 'culinary']
  },
  yoga: {
    id: 'yoga',
    label: 'Yoga',
    icon: svgIcon('<circle cx="12" cy="5" r="2"/><path d="M6 12l6-3 6 3M12 9v7l-5 4M12 16l5 4"/>'),
    accent: '#689c8d',
    accentSoft: '#92c4b5',
    glow: 'rgba(104, 156, 141, 0.25)',
    tint: 'rgba(212, 220, 228, 0.04)',
    defaultUnit: 'sessions',
    defaultIncrements: [1, 2, 5],
    keywords: ['yoga', 'stretch', 'stretching', 'flexibility', 'mobility', 'pilates', 'posture', 'splits']
  },
  investing: {
    id: 'investing',
    label: 'Investing',
    icon: svgIcon('<path d="M4 18l5-5 4 3 7-9"/><path d="M16 7h4v4"/>'),
    accent: '#c2994a',
    accentSoft: '#e5bd71',
    glow: 'rgba(194, 153, 74, 0.25)',
    tint: 'rgba(200, 155, 84, 0.05)',
    defaultUnit: '$',
    defaultIncrements: [50, 100, 500],
    keywords: ['invest', 'investing', 'stock', 'stocks', 'etf', 'crypto', 'portfolio', 'dividend', 'retire']
  },
  cleaning: {
    id: 'cleaning',
    label: 'Organize',
    icon: svgIcon('<rect x="4" y="5" width="7" height="6"/><rect x="13" y="5" width="7" height="6"/><rect x="4" y="13" width="16" height="6"/>'),
    accent: '#7894a6',
    accentSoft: '#a2bece',
    glow: 'rgba(120, 148, 166, 0.25)',
    tint: 'rgba(212, 220, 228, 0.04)',
    defaultUnit: 'areas',
    defaultIncrements: [1, 2, 5],
    keywords: ['clean', 'declutter', 'organize', 'tidy', 'minimalist', 'house', 'room', 'closet', 'chores']
  },
  photography: {
    id: 'photography',
    label: 'Photo / Film',
    icon: svgIcon('<rect x="3" y="6" width="18" height="13"/><circle cx="12" cy="12.5" r="3.5"/><path d="M8 6l1.5-2h5L16 6"/>'),
    accent: '#8a85a8',
    accentSoft: '#b4afd1',
    glow: 'rgba(138, 133, 168, 0.25)',
    tint: 'rgba(212, 220, 228, 0.04)',
    defaultUnit: 'shoots',
    defaultIncrements: [1, 2, 5],
    keywords: ['photo', 'photography', 'camera', 'film', 'video', 'youtube', 'shoot', 'lens', 'edit']
  },
  gardening: {
    id: 'gardening',
    label: 'Gardening',
    icon: svgIcon('<path d="M12 20V9"/><path d="M12 13c-4 0-6-3-6-6 3 0 6 2 6 6zM12 11c4 0 6-3 6-6-3 0-6 2-6 6z"/><path d="M7 20h10"/>'),
    accent: '#639967',
    accentSoft: '#8dc291',
    glow: 'rgba(99, 153, 103, 0.25)',
    tint: 'rgba(212, 220, 228, 0.04)',
    defaultUnit: 'plants',
    defaultIncrements: [1, 2, 5],
    keywords: ['garden', 'plant', 'plants', 'grow', 'herb', 'flower', 'tree', 'botanical', 'yard']
  },
  volunteering: {
    id: 'volunteering',
    label: 'Giving',
    icon: svgIcon('<rect x="4" y="10" width="5" height="8"/><rect x="15" y="10" width="5" height="8"/><path d="M9 13h6M12 7v12"/>'),
    accent: '#ad7a74',
    accentSoft: '#d4a29c',
    glow: 'rgba(173, 122, 116, 0.25)',
    tint: 'rgba(212, 220, 228, 0.04)',
    defaultUnit: 'hrs',
    defaultIncrements: [1, 2, 4],
    keywords: ['volunteer', 'charity', 'donate', 'give', 'help', 'service', 'kindness', 'mentor']
  }
};

export function getTheme(themeId) {
  return THEMES[themeId] || THEMES.milestone;
}

export function detectTheme(title = '') {
  const lower = String(title).toLowerCase();
  if (!lower.trim()) return null;

  for (const theme of Object.values(THEMES)) {
    if (theme.keywords.some((kw) => lower.includes(kw))) {
      return theme.id;
    }
  }
  return null;
}

function safeId(goalId, suffix = '') {
  const base = String(goalId || 'g').replace(/[^a-zA-Z0-9_-]/g, '_');
  return suffix ? `${base}_${suffix}` : base;
}

function machinedDefs(id, theme) {
  return `
    <defs>
      <linearGradient id="${id}_steel" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#d6dee6"/>
        <stop offset="50%" stop-color="#7e8790"/>
        <stop offset="100%" stop-color="#373d43"/>
      </linearGradient>
      <linearGradient id="${id}_titanium" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#454c54"/>
        <stop offset="55%" stop-color="#22262b"/>
        <stop offset="100%" stop-color="#101215"/>
      </linearGradient>
      <linearGradient id="${id}_brass" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#dfb973"/>
        <stop offset="55%" stop-color="#a37835"/>
        <stop offset="100%" stop-color="#5e4117"/>
      </linearGradient>
      <pattern id="${id}_mesh" width="6" height="6" patternUnits="userSpaceOnUse">
        <path d="M0 6 L6 0 M-1 1 L1 -1 M5 7 L7 5" stroke="rgba(212,220,228,0.06)" stroke-width="0.7"/>
      </pattern>
      <radialGradient id="${id}_jewel" cx="35%" cy="35%" r="65%">
        <stop offset="0%" stop-color="${theme.accentSoft}"/>
        <stop offset="100%" stop-color="${theme.accent}"/>
      </radialGradient>
      <filter id="${id}_shadow" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="2" stdDeviation="1.8" flood-color="#000000" flood-opacity="0.82"/>
      </filter>
    </defs>
  `;
}

function rivet(cx, cy, id) {
  return `
    <g transform="translate(${cx}, ${cy})">
      <circle cx="0" cy="0" r="2.4" fill="url(#${id}_steel)" stroke="#121518" stroke-width="0.6"/>
      <line x1="-1.4" y1="0" x2="1.4" y2="0" stroke="#1b2025" stroke-width="0.7"/>
    </g>
  `;
}

function draftingHousing(id) {
  return `
    <rect x="0" y="0" width="320" height="110" fill="url(#${id}_mesh)"/>
    <rect x="0" y="0" width="320" height="9" fill="url(#${id}_titanium)" stroke="#3b424a" stroke-width="0.6"/>
    <rect x="0" y="101" width="320" height="9" fill="url(#${id}_titanium)" stroke="#3b424a" stroke-width="0.6"/>
    <line x1="0" y1="101" x2="320" y2="101" stroke="url(#${id}_brass)" stroke-width="0.9"/>
    ${rivet(10, 4.5, id)}
    ${rivet(310, 4.5, id)}
    ${rivet(10, 105.5, id)}
    ${rivet(310, 105.5, id)}
  `;
}

function progressRail(id, pct, y = 84, x = 36, width = 248) {
  const fillW = Math.max(0, Math.min(width, (pct / 100) * width));
  return `
    <rect x="${x}" y="${y}" width="${width}" height="5" fill="#101316" stroke="#363d45" stroke-width="0.7"/>
    <rect x="${x}" y="${y}" width="${fillW}" height="5" fill="url(#${id}_brass)" class="actuator-bar"/>
  `;
}

function celebrationOverlay(id, label = 'TARGET ACHIEVED') {
  return `
    <g class="anim-celebration-overlay" filter="url(#${id}_shadow)">
      <rect x="82" y="13" width="156" height="19" fill="#14181c" stroke="url(#${id}_brass)" stroke-width="1.2"/>
      <rect x="85" y="16" width="4" height="13" fill="url(#${id}_steel)"/>
      <rect x="231" y="16" width="4" height="13" fill="url(#${id}_steel)"/>
      <text x="160" y="25.5" text-anchor="middle" fill="#eef2f6" font-size="8.2" font-weight="700" font-family="ui-monospace, SFMono-Regular, monospace" letter-spacing="1.2">${label}</text>
    </g>
  `;
}

export function renderGoalAnimation(goal, pct, uidSuffix = 'dash') {
  const theme = getTheme(goal.theme);
  const clamped = Math.min(100, Math.max(0, Number(pct) || 0));
  const id = safeId(goal.id, uidSuffix);
  const achieved = Boolean(goal.achieved);

  switch (theme.id) {
    case 'running':
      return renderRunningSvg(id, theme, clamped, achieved);
    case 'swimming':
      return renderSwimmingSvg(id, theme, clamped, achieved);
    case 'saving':
      return renderSavingSvg(id, theme, clamped, achieved);
    case 'studying':
      return renderStudyingSvg(id, theme, clamped, achieved);
    case 'cycling':
      return renderCyclingSvg(id, theme, clamped, achieved);
    case 'fitness':
      return renderFitnessSvg(id, theme, clamped, achieved);
    case 'reading':
      return renderReadingSvg(id, theme, clamped, achieved);
    case 'hydration':
      return renderHydrationSvg(id, theme, clamped, achieved);
    case 'creative':
      return renderCreativeSvg(id, theme, clamped, achieved);
    case 'weightloss':
      return renderWeightLossSvg(id, theme, clamped, achieved);
    case 'nutrition':
      return renderNutritionSvg(id, theme, clamped, achieved);
    case 'meditation':
      return renderMeditationSvg(id, theme, clamped, achieved);
    case 'sleep':
      return renderSleepSvg(id, theme, clamped, achieved);
    case 'quithabit':
      return renderQuitHabitSvg(id, theme, clamped, achieved);
    case 'language':
      return renderLanguageSvg(id, theme, clamped, achieved);
    case 'travel':
      return renderTravelSvg(id, theme, clamped, achieved);
    case 'screentime':
      return renderScreenTimeSvg(id, theme, clamped, achieved);
    case 'journaling':
      return renderJournalingSvg(id, theme, clamped, achieved);
    case 'networking':
      return renderNetworkingSvg(id, theme, clamped, achieved);
    case 'music':
      return renderMusicSvg(id, theme, clamped, achieved);
    case 'coding':
      return renderCodingSvg(id, theme, clamped, achieved);
    case 'art':
      return renderArtSvg(id, theme, clamped, achieved);
    case 'cooking':
      return renderCookingSvg(id, theme, clamped, achieved);
    case 'yoga':
      return renderYogaSvg(id, theme, clamped, achieved);
    case 'investing':
      return renderInvestingSvg(id, theme, clamped, achieved);
    case 'cleaning':
      return renderCleaningSvg(id, theme, clamped, achieved);
    case 'photography':
      return renderPhotographySvg(id, theme, clamped, achieved);
    case 'gardening':
      return renderGardeningSvg(id, theme, clamped, achieved);
    case 'volunteering':
      return renderVolunteeringSvg(id, theme, clamped, achieved);
    default:
      return renderMilestoneSvg(id, theme, clamped, achieved);
  }
}

function renderRunningSvg(id, theme, pct, achieved) {
  const x = 44 + (pct / 100) * 224;
  return `
    <svg viewBox="0 0 320 110" class="goal-svg" aria-hidden="true">
      ${machinedDefs(id, theme)}
      ${draftingHousing(id)}
      ${progressRail(id, pct, 84, 36, 248)}
      <line x1="30" y1="42" x2="72" y2="42" stroke="rgba(214,222,230,0.22)" stroke-width="1" class="wave-glide-1"/>
      <line x1="22" y1="54" x2="64" y2="54" stroke="rgba(223,185,115,0.24)" stroke-width="1" class="wave-glide-2"/>
      <g class="caliper-slide" transform="translate(${x}, 28)" filter="url(#${id}_shadow)">
        <g class="run-torso">
          <!-- Back leg (thigh -> knee -> shin -> foot) -->
          <g transform="translate(-2, 27)">
            <g class="run-leg-b">
              <line x1="0" y1="0" x2="0" y2="10" stroke="#9aa4ae" stroke-width="2.5" stroke-linecap="round"/>
              <g transform="translate(0, 10)">
                <g class="run-knee-b">
                  <line x1="0" y1="0" x2="0" y2="10" stroke="#dfb973" stroke-width="2.1" stroke-linecap="round"/>
                  <line x1="0" y1="10" x2="4" y2="10" stroke="#d6dee6" stroke-width="2" stroke-linecap="round"/>
                </g>
                <circle cx="0" cy="0" r="1.7" fill="url(#${id}_brass)"/>
              </g>
            </g>
          </g>
          <!-- Back arm (upper arm -> elbow -> forearm) -->
          <g transform="translate(1, 14)">
            <g class="run-arm-b">
              <line x1="0" y1="0" x2="0" y2="8" stroke="#89939d" stroke-width="2.1" stroke-linecap="round"/>
              <g transform="translate(0, 8)">
                <g class="run-elbow-b">
                  <line x1="0" y1="0" x2="0" y2="7" stroke="#aeb8c2" stroke-width="1.8" stroke-linecap="round"/>
                </g>
                <circle cx="0" cy="0" r="1.5" fill="url(#${id}_steel)"/>
              </g>
            </g>
          </g>
          <!-- Leaning Torso & Head -->
          <path d="M2 11 L-2 27" stroke="#d6dee6" stroke-width="3" stroke-linecap="round"/>
          <circle cx="4" cy="6" r="4.2" fill="url(#${id}_steel)"/>
          <circle cx="4" cy="6" r="1.5" fill="url(#${id}_jewel)"/>
          <!-- Front leg (thigh -> knee -> shin -> foot) -->
          <g transform="translate(-2, 27)">
            <g class="run-leg-a">
              <line x1="0" y1="0" x2="0" y2="10" stroke="#d6dee6" stroke-width="2.6" stroke-linecap="round"/>
              <g transform="translate(0, 10)">
                <g class="run-knee-a">
                  <line x1="0" y1="0" x2="0" y2="10" stroke="#dfb973" stroke-width="2.2" stroke-linecap="round"/>
                  <line x1="0" y1="10" x2="4.5" y2="10" stroke="#eef2f6" stroke-width="2" stroke-linecap="round"/>
                </g>
                <circle cx="0" cy="0" r="1.8" fill="url(#${id}_brass)"/>
              </g>
            </g>
          </g>
          <!-- Front arm (upper arm -> elbow -> forearm) -->
          <g transform="translate(1, 14)">
            <g class="run-arm-a">
              <line x1="0" y1="0" x2="0" y2="8" stroke="#dfb973" stroke-width="2.2" stroke-linecap="round"/>
              <g transform="translate(0, 8)">
                <g class="run-elbow-a">
                  <line x1="0" y1="0" x2="0" y2="7" stroke="#eef2f6" stroke-width="1.9" stroke-linecap="round"/>
                </g>
                <circle cx="0" cy="0" r="1.6" fill="url(#${id}_steel)"/>
              </g>
            </g>
          </g>
          <circle cx="1" cy="14" r="1.8" fill="url(#${id}_steel)"/>
          <circle cx="-2" cy="27" r="1.9" fill="url(#${id}_steel)"/>
        </g>
      </g>
      ${achieved ? celebrationOverlay(id, 'DISTANCE COMPLETE') : ''}
    </svg>
  `;
}

function renderSwimmingSvg(id, theme, pct, achieved) {
  const x = 52 + (pct / 100) * 204;
  return `
    <svg viewBox="0 0 320 110" class="goal-svg" aria-hidden="true">
      ${machinedDefs(id, theme)}
      ${draftingHousing(id)}
      ${progressRail(id, pct, 84, 36, 248)}
      <!-- 3 Dynamic rolling water wave layers -->
      <path d="M16 48 Q 52 38, 88 48 T 160 48 T 232 48 T 304 48" fill="none" stroke="rgba(120,189,217,0.34)" stroke-width="1.3" class="swim-wave-slow"/>
      <path d="M16 58 Q 52 47, 88 58 T 160 58 T 232 58 T 304 58" fill="none" stroke="url(#${id}_steel)" stroke-width="1.6" class="swim-wave-med"/>
      <path d="M16 68 Q 52 57, 88 68 T 160 68 T 232 68 T 304 68" fill="none" stroke="url(#${id}_brass)" stroke-width="1.3" class="swim-wave-fast"/>
      <!-- Active multi-joint freestyle swimmer -->
      <g class="caliper-slide" transform="translate(${x}, 50)" filter="url(#${id}_shadow)">
        <g class="run-torso">
          <circle cx="-22" cy="0" r="1.6" fill="#78bdd9" class="swim-splash"/>
          <circle cx="-18" cy="-4" r="1.3" fill="#d6dee6" class="swim-splash delay-2"/>
          <!-- Articulated kicking legs (hip -> knee -> foot) -->
          <path d="M-12 2 L-19 0 L-26 -3" fill="none" stroke="#89939d" stroke-width="2" stroke-linecap="round" class="swim-kick"/>
          <path d="M-12 3 L-19 5 L-26 8" fill="none" stroke="url(#${id}_brass)" stroke-width="2" stroke-linecap="round" class="swim-kick delay-2"/>
          <!-- Torso & Head -->
          <path d="M-12 2 L10 0" stroke="#d6dee6" stroke-width="3.2" stroke-linecap="round"/>
          <circle cx="15" cy="-1" r="3.6" fill="url(#${id}_steel)"/>
          <circle cx="15" cy="-1" r="1.3" fill="url(#${id}_jewel)"/>
          <!-- 2-segment freestyle recovery & pull arm -->
          <path d="M3 0 L10 -9 L18 -2" fill="none" stroke="url(#${id}_brass)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <animate attributeName="d" dur="1.3s" repeatCount="indefinite"
              values="M 3 0 L 10 -10 L 19 -2; M 3 0 L 14 -1 L 11 8; M 3 0 L -2 8 L -9 3; M 3 0 L 4 -8 L 12 -9; M 3 0 L 10 -10 L 19 -2" />
          </path>
          <circle cx="3" cy="0" r="1.7" fill="url(#${id}_steel)"/>
          <circle cx="-12" cy="2.5" r="1.7" fill="url(#${id}_steel)"/>
        </g>
      </g>
      ${achieved ? celebrationOverlay(id, 'CHANNEL COMPLETE') : ''}
    </svg>
  `;
}

function renderCyclingSvg(id, theme, pct, achieved) {
  const x = 52 + (pct / 100) * 204;
  return `
    <svg viewBox="0 0 320 110" class="goal-svg" aria-hidden="true">
      ${machinedDefs(id, theme)}
      ${draftingHousing(id)}
      ${progressRail(id, pct, 84, 36, 248)}
      <line x1="26" y1="44" x2="64" y2="44" stroke="rgba(214,222,230,0.22)" stroke-width="1" class="wave-glide-1"/>
      <g class="caliper-slide" transform="translate(${x}, 58)" filter="url(#${id}_shadow)">
        <g class="bike-hum">
          <!-- Rear wheel -->
          <g transform="translate(-14, 10)">
            <g class="wheel-rotate">
              <circle cx="0" cy="0" r="10" fill="none" stroke="url(#${id}_steel)" stroke-width="2"/>
              <line x1="-10" y1="0" x2="10" y2="0" stroke="rgba(214,222,230,0.45)" stroke-width="0.9"/>
              <line x1="0" y1="-10" x2="0" y2="10" stroke="rgba(214,222,230,0.45)" stroke-width="0.9"/>
            </g>
          </g>
          <!-- Front wheel -->
          <g transform="translate(14, 10)">
            <g class="wheel-rotate">
              <circle cx="0" cy="0" r="10" fill="none" stroke="url(#${id}_steel)" stroke-width="2"/>
              <line x1="-10" y1="0" x2="10" y2="0" stroke="rgba(214,222,230,0.45)" stroke-width="0.9"/>
              <line x1="0" y1="-10" x2="0" y2="10" stroke="rgba(214,222,230,0.45)" stroke-width="0.9"/>
            </g>
          </g>
          <!-- Frame & Handlebar -->
          <path d="M-14 10 L-4 -3 L9 -3 L14 10 M-4 -3 L1 10 L-14 10 M9 -3 L12 -7" fill="none" stroke="url(#${id}_brass)" stroke-width="2" stroke-linecap="round"/>
          <!-- Articulated Rider -->
          <circle cx="4" cy="-19" r="3.8" fill="url(#${id}_steel)"/>
          <circle cx="4" cy="-19" r="1.4" fill="url(#${id}_jewel)"/>
          <path d="M2 -15 L-5 -5" stroke="#d6dee6" stroke-width="2.6" stroke-linecap="round"/>
          <!-- Arm (shoulder -> elbow -> hand gripping handlebar) -->
          <path d="M2 -14 L8 -11 L12 -7" fill="none" stroke="#aeb8c2" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="8" cy="-11" r="1.5" fill="url(#${id}_brass)"/>
          <!-- Articulated pedaling leg (hip -> knee -> pedal) -->
          <path d="M-5 -5 L4 1 L1 10" fill="none" stroke="#d6dee6" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <animate attributeName="d" dur="0.9s" repeatCount="indefinite"
              values="M -5 -5 L 4 1 L 1 10; M -5 -5 L 5 3 L 5 11; M -5 -5 L 1 6 L -3 11; M -5 -5 L 0 2 L 1 6; M -5 -5 L 4 1 L 1 10" />
          </path>
          <circle cx="-5" cy="-5" r="1.7" fill="url(#${id}_steel)"/>
        </g>
      </g>
      ${achieved ? celebrationOverlay(id, 'STAGE COMPLETE') : ''}
    </svg>
  `;
}

function renderTravelSvg(id, theme, pct, achieved) {
  const x = 60 + (pct / 100) * 190;
  return `
    <svg viewBox="0 0 320 110" class="goal-svg" aria-hidden="true">
      ${machinedDefs(id, theme)}
      ${draftingHousing(id)}
      ${progressRail(id, pct, 84, 36, 248)}
      <line x1="36" y1="45" x2="${x - 24}" y2="45" stroke="rgba(214,222,230,0.28)" stroke-width="1" class="contrail-flow"/>
      <line x1="36" y1="53" x2="${x - 24}" y2="53" stroke="url(#${id}_brass)" stroke-width="1.2" class="contrail-flow"/>
      <g class="caliper-slide" transform="translate(${x}, 48)" filter="url(#${id}_shadow)">
        <g class="plane-bank">
          <!-- Far swept wing & jet engine nacelle -->
          <polygon points="-2,-4 -12,-21 -5,-21 8,-4" fill="url(#${id}_titanium)" stroke="url(#${id}_steel)" stroke-width="0.6"/>
          <rect x="-5" y="-14" width="9" height="4" rx="1.5" fill="url(#${id}_brass)" stroke="#1b2025" stroke-width="0.5"/>
          <!-- Tail fin & horizontal stabilizer -->
          <polygon points="-22,-2 -28,-13 -21,-13 -15,-2" fill="url(#${id}_brass)" stroke="#23282e" stroke-width="0.5"/>
          <polygon points="-23,1 -27,7 -21,7 -17,1" fill="url(#${id}_titanium)"/>
          <!-- Commercial airliner fuselage -->
          <path d="M-24 -2.5 L16 -4 C24 -4 28 -1.5 28 0.5 C28 2.5 24 4.5 16 4.5 L-22 3.5 Z" fill="url(#${id}_steel)" stroke="#1b2025" stroke-width="0.7"/>
          <!-- Cockpit windshield & cabin window row -->
          <path d="M17 -3 L23 -1.5 L22 0.2 L17 0.2 Z" fill="#0d1115" stroke="url(#${id}_jewel)" stroke-width="0.5"/>
          <line x1="-14" y1="-0.8" x2="12" y2="-0.8" stroke="#15191d" stroke-width="1.4" stroke-dasharray="2 2"/>
          <!-- Near swept wing & jet engine nacelle -->
          <polygon points="-1,3 -13,22 -5,22 10,3" fill="url(#${id}_steel)" stroke="#23282e" stroke-width="0.6"/>
          <rect x="-4" y="10" width="10" height="4.4" rx="1.6" fill="url(#${id}_brass)" stroke="#1b2025" stroke-width="0.5"/>
          <ellipse cx="6" cy="12.2" rx="1.1" ry="2" fill="#0b0d0f"/>
        </g>
      </g>
      ${achieved ? celebrationOverlay(id, 'ROUTE COMPLETE') : ''}
    </svg>
  `;
}

function renderFitnessSvg(id, theme, pct, achieved) {
  let platesLeft = '';
  let platesRight = '';
  if (pct < 25) {
    platesLeft = `<rect x="-34" y="-8" width="6" height="16" fill="url(#${id}_steel)"/>`;
    platesRight = `<rect x="28" y="-8" width="6" height="16" fill="url(#${id}_steel)"/>`;
  } else if (pct < 50) {
    platesLeft = `<rect x="-38" y="-11" width="8" height="22" fill="url(#${id}_brass)"/>`;
    platesRight = `<rect x="30" y="-11" width="8" height="22" fill="url(#${id}_brass)"/>`;
  } else if (pct < 75) {
    platesLeft = `
      <rect x="-38" y="-12" width="7" height="24" fill="url(#${id}_steel)"/>
      <rect x="-46" y="-10" width="6" height="20" fill="url(#${id}_brass)"/>
    `;
    platesRight = `
      <rect x="31" y="-12" width="7" height="24" fill="url(#${id}_steel)"/>
      <rect x="40" y="-10" width="6" height="20" fill="url(#${id}_brass)"/>
    `;
  } else {
    platesLeft = `
      <rect x="-38" y="-14" width="7" height="28" fill="url(#${id}_steel)"/>
      <rect x="-47" y="-12" width="7" height="24" fill="url(#${id}_brass)"/>
      <rect x="-55" y="-9" width="6" height="18" fill="url(#${id}_titanium)" stroke="url(#${id}_steel)" stroke-width="0.6"/>
    `;
    platesRight = `
      <rect x="31" y="-14" width="7" height="28" fill="url(#${id}_steel)"/>
      <rect x="40" y="-12" width="7" height="24" fill="url(#${id}_brass)"/>
      <rect x="49" y="-9" width="6" height="18" fill="url(#${id}_titanium)" stroke="url(#${id}_steel)" stroke-width="0.6"/>
    `;
  }

  const timing = 'dur="2.2s" repeatCount="indefinite" calcMode="spline" keyTimes="0;0.25;0.5;0.75;1" keySplines="0.42 0 0.58 1;0.42 0 0.58 1;0.42 0 0.58 1;0.42 0 0.58 1"';

  return `
    <svg viewBox="0 0 320 110" class="goal-svg" aria-hidden="true">
      ${machinedDefs(id, theme)}
      ${draftingHousing(id)}
      <!-- Multi-joint lifter with locked barbell grip -->
      <g transform="translate(160, 68)" filter="url(#${id}_shadow)">
        <!-- Head, Neck, Shoulders & Torso -->
        <circle cx="0" cy="-19" r="4.8" fill="url(#${id}_steel)"/>
        <circle cx="0" cy="-19" r="1.7" fill="url(#${id}_jewel)"/>
        <line x1="-9" y1="-11" x2="9" y2="-11" stroke="#aeb8c2" stroke-width="2.6" stroke-linecap="round"/>
        <line x1="0" y1="-14" x2="0" y2="8" stroke="#d6dee6" stroke-width="3.2" stroke-linecap="round"/>
        <circle cx="-9" cy="-11" r="2.2" fill="url(#${id}_steel)"/>
        <circle cx="9" cy="-11" r="2.2" fill="url(#${id}_steel)"/>
        <circle cx="0" cy="8" r="2.3" fill="url(#${id}_steel)"/>

        <!-- Articulated Athletic Legs (hip -> knee -> ankle -> foot) -->
        <path d="M0 8 L-8 17 L-11 26 L-15 26" fill="none" stroke="#d6dee6" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M0 8 L8 17 L11 26 L15 26" fill="none" stroke="#d6dee6" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="-8" cy="17" r="1.9" fill="url(#${id}_brass)"/>
        <circle cx="8" cy="17" r="1.9" fill="url(#${id}_brass)"/>

        <!-- 2-Bone IK Arms (shoulder -> elbow -> gripping hand) -->
        <path d="M -9 -11 L -22 1 L -20 -10" fill="none" stroke="url(#${id}_brass)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <animate attributeName="d" ${timing}
            values="M -9 -11 L -22 1 L -20 -10; M -9 -11 L -23 -15 L -20 -23; M -9 -11 L -16 -24 L -20 -38; M -9 -11 L -23 -15 L -20 -23; M -9 -11 L -22 1 L -20 -10" />
        </path>
        <path d="M 9 -11 L 22 1 L 20 -10" fill="none" stroke="url(#${id}_brass)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <animate attributeName="d" ${timing}
            values="M 9 -11 L 22 1 L 20 -10; M 9 -11 L 23 -15 L 20 -23; M 9 -11 L 16 -24 L 20 -38; M 9 -11 L 23 -15 L 20 -23; M 9 -11 L 22 1 L 20 -10" />
        </path>
        <!-- Animated Elbow Joint Pins -->
        <circle cx="-22" cy="1" r="2.1" fill="url(#${id}_steel)">
          <animate attributeName="cx" ${timing} values="-22;-23;-16;-23;-22" />
          <animate attributeName="cy" ${timing} values="1;-15;-24;-15;1" />
        </circle>
        <circle cx="22" cy="1" r="2.1" fill="url(#${id}_steel)">
          <animate attributeName="cx" ${timing} values="22;23;16;23;22" />
          <animate attributeName="cy" ${timing} values="1;-15;-24;-15;1" />
        </circle>

        <!-- Barbell, Scaling Weight Plates & Gripping Hands Moving in 1:1 Lockstep -->
        <g transform="translate(0, -10)">
          <animateTransform attributeName="transform" type="translate" ${timing}
            values="0,-10; 0,-23; 0,-38; 0,-23; 0,-10" />
          <rect x="-60" y="-2" width="120" height="4" fill="url(#${id}_steel)"/>
          ${platesLeft}
          ${platesRight}
          <!-- Left & Right Gripping Hands Wrapped Around Barbell Shaft -->
          <g transform="translate(-20, 0)">
            <rect x="-3.5" y="-3.8" width="7" height="7.6" rx="1.5" fill="#d6dee6" stroke="#1b2025" stroke-width="0.8"/>
            <line x1="-1.5" y1="-3.5" x2="-1.5" y2="3.5" stroke="url(#${id}_brass)" stroke-width="1"/>
            <line x1="1.5" y1="-3.5" x2="1.5" y2="3.5" stroke="url(#${id}_brass)" stroke-width="1"/>
          </g>
          <g transform="translate(20, 0)">
            <rect x="-3.5" y="-3.8" width="7" height="7.6" rx="1.5" fill="#d6dee6" stroke="#1b2025" stroke-width="0.8"/>
            <line x1="-1.5" y1="-3.5" x2="-1.5" y2="3.5" stroke="url(#${id}_brass)" stroke-width="1"/>
            <line x1="1.5" y1="-3.5" x2="1.5" y2="3.5" stroke="url(#${id}_brass)" stroke-width="1"/>
          </g>
        </g>
      </g>
      ${achieved ? celebrationOverlay(id, 'BENCHMARK MET') : ''}
    </svg>
  `;
}

function renderJournalingSvg(id, theme, pct, achieved) {
  const sheets = Math.max(1, Math.min(16, Math.round((pct / 100) * 15) + 1));
  let paperPile = '';
  for (let i = 0; i < sheets; i++) {
    const sy = 80 - i * 2.6;
    const isTop = i === sheets - 1;
    paperPile += `<rect x="206" y="${sy.toFixed(1)}" width="48" height="2.2" fill="${isTop ? '#eef2f6' : (i % 2 === 0 ? '#aeb8c2' : '#7e8790')}" stroke="#23282e" stroke-width="0.4"/>`;
  }

  return `
    <svg viewBox="0 0 320 110" class="goal-svg" aria-hidden="true">
      ${machinedDefs(id, theme)}
      ${draftingHousing(id)}
      <!-- Desk -->
      <rect x="44" y="82" width="232" height="5" fill="url(#${id}_titanium)" stroke="url(#${id}_steel)" stroke-width="0.7"/>
      <!-- Seated writer with 2-segment articulated arm -->
      <g transform="translate(106, 56)" filter="url(#${id}_shadow)">
        <circle cx="0" cy="-16" r="5" fill="url(#${id}_steel)"/>
        <circle cx="0" cy="-16" r="1.8" fill="url(#${id}_jewel)"/>
        <path d="M-8 26 C-8 4, 8 4, 8 26 Z" fill="url(#${id}_titanium)" stroke="url(#${id}_steel)" stroke-width="0.9"/>
        <!-- Thinking dots appearing during pause -->
        <g transform="translate(14, -28)">
          <g class="think-dots">
            <circle cx="0" cy="0" r="1.8" fill="url(#${id}_brass)"/>
            <circle cx="6" cy="-2" r="2" fill="url(#${id}_brass)"/>
            <circle cx="13" cy="-4" r="2.2" fill="#eef2f6"/>
          </g>
        </g>
        <!-- Paper sheet on desk -->
        <rect x="14" y="21" width="38" height="5" fill="#d6dee6" stroke="#23282e" stroke-width="0.5"/>
        <!-- Articulated writing arm (shoulder -> elbow -> forearm + pen) -->
        <g transform="translate(4, 2)">
          <g class="write-pen">
            <path d="M0 0 L8 10 L18 18" fill="none" stroke="url(#${id}_brass)" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="8" cy="10" r="1.7" fill="url(#${id}_steel)"/>
            <line x1="16" y1="14" x2="22" y2="20" stroke="#eef2f6" stroke-width="1.6"/>
          </g>
        </g>
        <circle cx="4" cy="2" r="1.8" fill="url(#${id}_steel)"/>
      </g>
      <!-- Growing paper pile next to them -->
      ${paperPile}
      ${achieved ? celebrationOverlay(id, 'LOG COMPLETE') : ''}
    </svg>
  `;
}

function renderReadingSvg(id, theme, pct, achieved) {
  const totalBooks = Math.min(10, Math.floor(pct / 10));
  const pile1 = Math.min(5, totalBooks);
  const pile2 = Math.max(0, totalBooks - 5);

  let booksHtml = '';
  for (let i = 0; i < pile1; i++) {
    const by = 76 - i * 8;
    const fill = i % 2 === 0 ? `url(#${id}_steel)` : `url(#${id}_brass)`;
    booksHtml += `<rect x="176" y="${by}" width="42" height="7" fill="${fill}" stroke="#1b2025" stroke-width="0.7" filter="url(#${id}_shadow)"/>`;
  }
  for (let i = 0; i < pile2; i++) {
    const by = 76 - i * 8;
    const fill = i % 2 === 0 ? `url(#${id}_brass)` : `url(#${id}_steel)`;
    booksHtml += `<rect x="224" y="${by}" width="42" height="7" fill="${fill}" stroke="#1b2025" stroke-width="0.7" filter="url(#${id}_shadow)"/>`;
  }

  return `
    <svg viewBox="0 0 320 110" class="goal-svg" aria-hidden="true">
      ${machinedDefs(id, theme)}
      ${draftingHousing(id)}
      <rect x="44" y="83" width="232" height="4" fill="url(#${id}_titanium)" stroke="#3b424a" stroke-width="0.6"/>
      <!-- Seated reader with articulated arms gripping book -->
      <g transform="translate(100, 56)" filter="url(#${id}_shadow)">
        <g class="reader-nod">
          <circle cx="0" cy="-16" r="5" fill="url(#${id}_steel)"/>
          <circle cx="0" cy="-16" r="1.7" fill="url(#${id}_jewel)"/>
        </g>
        <path d="M-9 27 C-9 5, 9 5, 9 27 Z" fill="url(#${id}_titanium)" stroke="url(#${id}_steel)" stroke-width="0.9"/>
        <!-- Open book held cleanly with no pen -->
        <g transform="translate(14, 12)">
          <polygon points="-14,-4 0,0 0,12 -14,8" fill="#d6dee6" stroke="#23282e" stroke-width="0.6"/>
          <polygon points="0,0 14,-4 14,8 0,12" fill="#aeb8c2" stroke="#23282e" stroke-width="0.6"/>
          <polygon points="0,0 12,-5 12,7 0,12" fill="#eef2f6" class="page-turn"/>
          <circle cx="-13" cy="5" r="1.8" fill="url(#${id}_steel)"/>
          <circle cx="13" cy="5" r="1.8" fill="url(#${id}_steel)"/>
        </g>
      </g>
      <!-- Dynamic book stacks (max 5 per pile) -->
      ${booksHtml}
      ${achieved ? celebrationOverlay(id, 'VOLUME COMPLETE') : ''}
    </svg>
  `;
}

function renderQuitHabitSvg(id, theme, pct, achieved) {
  const x = 52 + (pct / 100) * 184;
  return `
    <svg viewBox="0 0 320 110" class="goal-svg" aria-hidden="true">
      ${machinedDefs(id, theme)}
      ${draftingHousing(id)}
      <line x1="36" y1="84" x2="284" y2="84" stroke="#3a424b" stroke-width="1.5"/>
      <!-- EXIT Door on the right -->
      <g transform="translate(248, 22)" filter="url(#${id}_shadow)">
        <rect x="0" y="0" width="32" height="10" fill="#14181c" stroke="url(#${id}_brass)" stroke-width="0.9"/>
        <text x="16" y="7.5" text-anchor="middle" fill="#dfb973" font-size="6.5" font-weight="700" font-family="ui-monospace, SFMono-Regular, monospace">EXIT</text>
        <rect x="2" y="12" width="28" height="50" fill="${achieved ? 'url(#${id}_brass)' : 'url(#${id}_titanium)'}" stroke="url(#${id}_steel)" stroke-width="1.1"/>
        <circle cx="8" cy="38" r="2" fill="url(#${id}_brass)"/>
      </g>
      <!-- Multi-joint sneaking figure tiptoeing toward EXIT door -->
      <g class="caliper-slide" transform="translate(${x}, 36)" filter="url(#${id}_shadow)">
        <g class="sneak-body">
          <!-- Back sneaking leg (thigh -> knee -> shin -> foot) -->
          <g transform="translate(0, 26)">
            <g class="sneak-leg-b">
              <line x1="0" y1="0" x2="0" y2="10" stroke="#89939d" stroke-width="2.3" stroke-linecap="round"/>
              <g transform="translate(0, 10)">
                <g class="sneak-knee-b">
                  <line x1="0" y1="0" x2="0" y2="10" stroke="#dfb973" stroke-width="2" stroke-linecap="round"/>
                  <line x1="0" y1="10" x2="4" y2="10" stroke="#aeb8c2" stroke-width="1.8" stroke-linecap="round"/>
                </g>
                <circle cx="0" cy="0" r="1.6" fill="url(#${id}_brass)"/>
              </g>
            </g>
          </g>
          <!-- Hunched torso & head -->
          <path d="M4 10 L0 26" stroke="#d6dee6" stroke-width="2.8" stroke-linecap="round"/>
          <circle cx="6" cy="6" r="4" fill="url(#${id}_steel)"/>
          <circle cx="6" cy="6" r="1.4" fill="url(#${id}_jewel)"/>
          <!-- Stealthily bent arm (shoulder -> elbow -> hand) -->
          <path d="M3 13 L10 18 L14 14" fill="none" stroke="url(#${id}_brass)" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="10" cy="18" r="1.5" fill="url(#${id}_steel)"/>
          <!-- Front sneaking leg (thigh -> knee -> shin -> foot) -->
          <g transform="translate(0, 26)">
            <g class="sneak-leg-a">
              <line x1="0" y1="0" x2="0" y2="10" stroke="#d6dee6" stroke-width="2.4" stroke-linecap="round"/>
              <g transform="translate(0, 10)">
                <g class="sneak-knee-a">
                  <line x1="0" y1="0" x2="0" y2="10" stroke="#dfb973" stroke-width="2.1" stroke-linecap="round"/>
                  <line x1="0" y1="10" x2="4" y2="10" stroke="#eef2f6" stroke-width="1.9" stroke-linecap="round"/>
                </g>
                <circle cx="0" cy="0" r="1.7" fill="url(#${id}_brass)"/>
              </g>
            </g>
          </g>
          <circle cx="3" cy="13" r="1.7" fill="url(#${id}_steel)"/>
          <circle cx="0" cy="26" r="1.8" fill="url(#${id}_steel)"/>
        </g>
      </g>
      ${achieved ? celebrationOverlay(id, 'FREE & CLEAR') : ''}
    </svg>
  `;
}

function renderSavingSvg(id, theme, pct, achieved) {
  const pigScale = (0.55 + (pct / 100) * 0.65).toFixed(2);
  return `
    <svg viewBox="0 0 320 110" class="goal-svg" aria-hidden="true">
      ${machinedDefs(id, theme)}
      ${draftingHousing(id)}
      <line x1="44" y1="84" x2="276" y2="84" stroke="#3a424b" stroke-width="1.2"/>
      <!-- Multi-joint articulated person putting coins into piggy bank -->
      <g transform="translate(96, 56)" filter="url(#${id}_shadow)">
        <circle cx="0" cy="-18" r="4.5" fill="url(#${id}_steel)"/>
        <circle cx="0" cy="-18" r="1.5" fill="url(#${id}_jewel)"/>
        <line x1="0" y1="-13" x2="0" y2="8" stroke="#d6dee6" stroke-width="2.8" stroke-linecap="round"/>
        <!-- Articulated legs (hip -> knee -> foot) -->
        <path d="M0 8 L-5 17 L-7 27 M0 8 L5 17 L7 27" fill="none" stroke="#d6dee6" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="-5" cy="17" r="1.6" fill="url(#${id}_brass)"/>
        <circle cx="5" cy="17" r="1.6" fill="url(#${id}_brass)"/>
        <circle cx="0" cy="8" r="1.8" fill="url(#${id}_steel)"/>
        <!-- 2-segment articulated arm dropping coin -->
        <path d="M0 -9 L16 -2 L32 -12" fill="none" stroke="url(#${id}_brass)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <animate attributeName="d" dur="1.8s" repeatCount="indefinite"
            values="M 0 -9 L 15 -2 L 32 -12; M 0 -9 L 19 -11 L 42 -16; M 0 -9 L 15 -2 L 32 -12" />
        </path>
        <circle cx="0" cy="-9" r="1.7" fill="url(#${id}_steel)"/>
      </g>
      <!-- Falling brass coin -->
      <g transform="translate(182, 42)">
        <circle cx="0" cy="0" r="4.8" fill="url(#${id}_brass)" stroke="#23282e" stroke-width="0.7" class="coin-fall"/>
      </g>
      <!-- Piggy bank that starts small and grows bigger with goal progress -->
      <g transform="translate(184, 83) scale(${pigScale})" filter="url(#${id}_shadow)">
        <!-- Curly tail -->
        <path d="M24 -16 Q 31 -22 28 -12" fill="none" stroke="url(#${id}_brass)" stroke-width="1.8" stroke-linecap="round"/>
        <!-- Legs -->
        <rect x="-15" y="-6" width="6" height="6" fill="url(#${id}_titanium)" stroke="url(#${id}_steel)" stroke-width="0.6"/>
        <rect x="9" y="-6" width="6" height="6" fill="url(#${id}_titanium)" stroke="url(#${id}_steel)" stroke-width="0.6"/>
        <!-- Body -->
        <ellipse cx="0" cy="-18" rx="24" ry="15" fill="url(#${id}_titanium)" stroke="url(#${id}_brass)" stroke-width="1.2"/>
        <!-- Snout -->
        <rect x="-29" y="-22" width="7" height="9" rx="2" fill="url(#${id}_steel)" stroke="#1b2025" stroke-width="0.6"/>
        <!-- Ear & Eye -->
        <polygon points="-14,-30 -8,-37 -5,-29" fill="url(#${id}_brass)"/>
        <circle cx="-14" cy="-21" r="1.6" fill="url(#${id}_jewel)"/>
        <!-- Top coin slot -->
        <rect x="-6" y="-31" width="12" height="2.4" fill="#090b0d" stroke="url(#${id}_brass)" stroke-width="0.5"/>
      </g>
      ${achieved ? celebrationOverlay(id, 'VAULT FUNDED') : ''}
    </svg>
  `;
}

function renderStudyingSvg(id, theme, pct, achieved) {
  if (achieved) {
    return `
      <svg viewBox="0 0 320 110" class="goal-svg" aria-hidden="true">
        ${machinedDefs(id, theme)}
        ${draftingHousing(id)}
        <line x1="48" y1="56" x2="272" y2="56" stroke="url(#${id}_brass)" stroke-width="1.4" class="signal-travel"/>
        <g transform="translate(160, 56)" filter="url(#${id}_shadow)">
          <rect x="-28" y="-14" width="56" height="28" fill="url(#${id}_titanium)" stroke="url(#${id}_brass)" stroke-width="1.2"/>
          <polygon points="0,-10 18,-2 0,6 -18,-2" fill="url(#${id}_steel)"/>
          <circle cx="0" cy="-2" r="2.2" fill="url(#${id}_jewel)" class="reticle-lock"/>
        </g>
        ${celebrationOverlay(id, 'DEGREE CONFERRED')}
      </svg>
    `;
  }

  return `
    <svg viewBox="0 0 320 110" class="goal-svg" aria-hidden="true">
      ${machinedDefs(id, theme)}
      ${draftingHousing(id)}
      <rect x="52" y="82" width="216" height="5" fill="url(#${id}_titanium)" stroke="url(#${id}_steel)" stroke-width="0.7"/>
      <g transform="translate(110, 56)" filter="url(#${id}_shadow)">
        <g class="reader-nod">
          <circle cx="0" cy="-16" r="5" fill="url(#${id}_steel)"/>
          <circle cx="0" cy="-16" r="1.7" fill="url(#${id}_jewel)"/>
        </g>
        <path d="M-9 26 C-9 4, 9 4, 9 26 Z" fill="url(#${id}_titanium)" stroke="url(#${id}_steel)" stroke-width="0.9"/>
        <!-- Articulated 2-segment study arm (shoulder -> elbow -> hand) -->
        <g transform="translate(5, 3)">
          <g class="write-pen">
            <path d="M0 0 L9 9 L19 16" fill="none" stroke="url(#${id}_brass)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="9" cy="9" r="1.6" fill="url(#${id}_steel)"/>
          </g>
        </g>
        <circle cx="5" cy="3" r="1.7" fill="url(#${id}_steel)"/>
      </g>
      <rect x="176" y="54" width="14" height="28" fill="url(#${id}_steel)" stroke="#dfb973" stroke-width="0.8" class="eq-bar delay-1"/>
      <rect x="198" y="42" width="14" height="40" fill="url(#${id}_steel)" stroke="#dfb973" stroke-width="0.8" class="eq-bar delay-2"/>
      <rect x="220" y="34" width="14" height="48" fill="url(#${id}_steel)" stroke="#dfb973" stroke-width="0.8" class="eq-bar delay-3"/>
    </svg>
  `;
}

function renderHydrationSvg(id, theme, pct, achieved) {
  const fillH = Math.max(8, Math.round((pct / 100) * 50));
  const fillY = 81 - fillH;
  return `
    <svg viewBox="0 0 320 110" class="goal-svg" aria-hidden="true">
      ${machinedDefs(id, theme)}
      <defs>
        <clipPath id="${id}_tank">
          <rect x="138" y="26" width="120" height="54"/>
        </clipPath>
      </defs>
      ${draftingHousing(id)}
      <!-- Standing multi-joint person lifting glass to drink -->
      <g transform="translate(88, 56)" filter="url(#${id}_shadow)">
        <circle cx="0" cy="-18" r="4.5" fill="url(#${id}_steel)"/>
        <circle cx="0" cy="-18" r="1.5" fill="url(#${id}_jewel)"/>
        <line x1="0" y1="-13" x2="0" y2="8" stroke="#d6dee6" stroke-width="2.8" stroke-linecap="round"/>
        <path d="M0 8 L-5 17 L-7 27 M0 8 L5 17 L7 27" fill="none" stroke="#d6dee6" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="-5" cy="17" r="1.6" fill="url(#${id}_brass)"/>
        <circle cx="5" cy="17" r="1.6" fill="url(#${id}_brass)"/>
        <circle cx="0" cy="8" r="1.8" fill="url(#${id}_steel)"/>
        <path d="M0 -9 L10 -2 L14 -14" fill="none" stroke="url(#${id}_brass)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <animate attributeName="d" dur="2.4s" repeatCount="indefinite"
            values="M 0 -9 L 11 0 L 16 -4; M 0 -9 L 10 -4 L 7 -15; M 0 -9 L 10 -4 L 7 -15; M 0 -9 L 11 0 L 16 -4" />
        </path>
        <circle cx="0" cy="-9" r="1.7" fill="url(#${id}_steel)"/>
        <rect x="14" y="-8" width="5" height="7" fill="url(#${id}_steel)" stroke="url(#${id}_brass)" stroke-width="0.6">
          <animate attributeName="x" dur="2.4s" repeatCount="indefinite" values="14;5;5;14" />
          <animate attributeName="y" dur="2.4s" repeatCount="indefinite" values="-8;-19;-19;-8" />
        </rect>
      </g>
      <!-- Water tank with connected rolling waves clipped strictly inside the box -->
      <rect x="136" y="24" width="124" height="58" fill="#0b0d0f" stroke="url(#${id}_steel)" stroke-width="1.2" filter="url(#${id}_shadow)"/>
      <g clip-path="url(#${id}_tank)">
        <path d="M100 ${fillY + 2} Q 125 ${fillY - 3}, 150 ${fillY + 2} T 200 ${fillY + 2} T 250 ${fillY + 2} T 300 ${fillY + 2} L 300 90 L 100 90 Z" fill="rgba(72,158,149,0.28)" class="swim-wave-med"/>
        <path d="M100 ${fillY} Q 125 ${fillY - 5}, 150 ${fillY} T 200 ${fillY} T 250 ${fillY} T 300 ${fillY} L 300 90 L 100 90 Z" fill="url(#${id}_titanium)" stroke="url(#${id}_brass)" stroke-width="1.4" class="swim-wave-fast actuator-bar"/>
        <circle cx="168" cy="${Math.min(76, fillY + 12)}" r="2" fill="url(#${id}_jewel)" class="bubble-drift delay-1"/>
        <circle cx="198" cy="${Math.min(76, fillY + 16)}" r="1.6" fill="#d6dee6" class="bubble-drift delay-2"/>
        <circle cx="226" cy="${Math.min(76, fillY + 10)}" r="1.9" fill="url(#${id}_jewel)" class="bubble-drift delay-3"/>
      </g>
      ${achieved ? celebrationOverlay(id, 'QUOTA MET') : ''}
    </svg>
  `;
}

function renderCreativeSvg(id, theme, pct, achieved) {
  const x = 104 + (pct / 100) * 150;
  return `
    <svg viewBox="0 0 320 110" class="goal-svg" aria-hidden="true">
      ${machinedDefs(id, theme)}
      ${draftingHousing(id)}
      ${progressRail(id, pct, 84, 36, 248)}
      <!-- Multi-joint launch engineer operating console -->
      <g transform="translate(56, 56)" filter="url(#${id}_shadow)">
        <circle cx="0" cy="-16" r="4.2" fill="url(#${id}_steel)"/>
        <circle cx="0" cy="-16" r="1.4" fill="url(#${id}_jewel)"/>
        <line x1="0" y1="-11" x2="0" y2="8" stroke="#d6dee6" stroke-width="2.6" stroke-linecap="round"/>
        <path d="M0 8 L-4 16 L-6 25 M0 8 L4 16 L6 25" fill="none" stroke="#d6dee6" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="-4" cy="16" r="1.5" fill="url(#${id}_brass)"/>
        <circle cx="4" cy="16" r="1.5" fill="url(#${id}_brass)"/>
        <circle cx="0" cy="8" r="1.7" fill="url(#${id}_steel)"/>
        <path d="M0 -7 L9 -2 L16 -7" fill="none" stroke="url(#${id}_brass)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <animate attributeName="d" dur="1.8s" repeatCount="indefinite"
            values="M 0 -7 L 9 -2 L 16 -7; M 0 -7 L 10 -4 L 18 -3; M 0 -7 L 9 -2 L 16 -7" />
        </path>
        <circle cx="0" cy="-7" r="1.6" fill="url(#${id}_steel)"/>
        <rect x="14" y="-2" width="12" height="26" fill="url(#${id}_titanium)" stroke="url(#${id}_steel)" stroke-width="0.8"/>
      </g>
      <g class="caliper-slide" transform="translate(${x}, 48)" filter="url(#${id}_shadow)">
        <polygon points="-22,0 -10,-4 -10,4" fill="url(#${id}_brass)" class="thruster-flicker"/>
        <polygon points="-10,-6 12,-6 20,0 12,6 -10,6" fill="url(#${id}_steel)" stroke="#23282e" stroke-width="0.7"/>
        <circle cx="6" cy="0" r="2.2" fill="url(#${id}_jewel)"/>
      </g>
      ${achieved ? celebrationOverlay(id, 'ORBIT ACHIEVED') : ''}
    </svg>
  `;
}

function renderMilestoneSvg(id, theme, pct, achieved) {
  const t = pct / 100;
  const cx = 68 + t * 88;
  const cy = 82 - t * 54;
  return `
    <svg viewBox="0 0 320 110" class="goal-svg" aria-hidden="true">
      ${machinedDefs(id, theme)}
      ${draftingHousing(id)}
      <!-- Subtle rising sun disc & drifting cloud behind Mt. Fuji -->
      <circle cx="238" cy="30" r="12" fill="rgba(200,155,84,0.22)" stroke="url(#${id}_brass)" stroke-width="0.9"/>
      <line x1="202" y1="36" x2="262" y2="36" stroke="rgba(214,222,230,0.22)" stroke-width="1.4" class="wave-glide-2"/>
      <!-- Iconic Mt. Fuji broad volcanic cone with crater summit -->
      <path d="M40 86 Q 112 78, 146 28 L 174 28 Q 208 78, 280 86 Z" fill="url(#${id}_titanium)" stroke="url(#${id}_steel)" stroke-width="1.1" filter="url(#${id}_shadow)"/>
      <!-- Jagged snowcap draping Mt. Fuji summit -->
      <path d="M146 28 L174 28 L192 50 L181 44 L173 53 L161 45 L150 53 L141 44 L128 50 Z" fill="#eef2f6" stroke="#b8c2cc" stroke-width="0.6"/>
      <!-- Subtle ridge shading -->
      <path d="M160 45 L180 86" stroke="rgba(0,0,0,0.28)" stroke-width="1.2"/>
      <!-- Small pine trees along the foothills -->
      <g fill="url(#${id}_steel)" opacity="0.85">
        <polygon points="58,86 63,75 68,86"/><polygon points="74,86 78,77 82,86"/>
        <polygon points="236,86 241,75 246,86"/><polygon points="252,86 257,74 262,86"/><polygon points="268,86 272,78 276,86"/>
      </g>
      <!-- Summit flag -->
      <line x1="160" y1="14" x2="160" y2="28" stroke="url(#${id}_brass)" stroke-width="1.4"/>
      <polygon points="160,14 172,18 160,22" fill="url(#${id}_brass)"/>
      <!-- Multi-joint articulated climber ascending Mt. Fuji -->
      <g class="caliper-slide" transform="translate(${cx}, ${cy})" filter="url(#${id}_shadow)">
        <g class="run-torso">
          <circle cx="0" cy="-12" r="3.6" fill="url(#${id}_steel)"/>
          <circle cx="0" cy="-12" r="1.3" fill="url(#${id}_jewel)"/>
          <line x1="0" y1="-8" x2="0" y2="2" stroke="#d6dee6" stroke-width="2.5" stroke-linecap="round"/>
          <path d="M0 -6 L-4 -9 L-7 -13" fill="none" stroke="url(#${id}_brass)" stroke-width="1.9" stroke-linecap="round" class="climb-arm-a"/>
          <path d="M0 -6 L4 -9 L7 -13" fill="none" stroke="#aeb8c2" stroke-width="1.9" stroke-linecap="round" class="climb-arm-b"/>
          <path d="M0 2 L-3 6 L-5 10" fill="none" stroke="#d6dee6" stroke-width="2" stroke-linecap="round" class="climb-leg-a"/>
          <path d="M0 2 L3 6 L5 10" fill="none" stroke="url(#${id}_brass)" stroke-width="2" stroke-linecap="round" class="climb-leg-b"/>
        </g>
      </g>
      ${achieved ? celebrationOverlay(id, 'SUMMIT REACHED') : ''}
    </svg>
  `;
}

function renderWeightLossSvg(id, theme, pct, achieved) {
  const tilt = -8 + (pct / 100) * 8;
  return `
    <svg viewBox="0 0 320 110" class="goal-svg" aria-hidden="true">
      ${machinedDefs(id, theme)}
      ${draftingHousing(id)}
      <polygon points="150,86 160,58 170,86" fill="url(#${id}_titanium)" stroke="url(#${id}_steel)" stroke-width="1" filter="url(#${id}_shadow)"/>
      <g transform="translate(160, 58) rotate(${tilt})" filter="url(#${id}_shadow)">
        <g class="beam-balance">
          <rect x="-82" y="-3" width="164" height="6" fill="url(#${id}_steel)" stroke="#23282e" stroke-width="0.6"/>
          <rect x="-74" y="3" width="24" height="12" fill="url(#${id}_titanium)" stroke="url(#${id}_brass)" stroke-width="0.9"/>
          <rect x="50" y="3" width="24" height="12" fill="url(#${id}_titanium)" stroke="url(#${id}_steel)" stroke-width="0.9"/>
          <!-- Multi-joint articulated person balancing on the beam -->
          <g transform="translate(0, -3)">
            <circle cx="0" cy="-32" r="4" fill="url(#${id}_steel)"/>
            <circle cx="0" cy="-32" r="1.4" fill="url(#${id}_jewel)"/>
            <line x1="0" y1="-27" x2="0" y2="-11" stroke="#d6dee6" stroke-width="2.6" stroke-linecap="round"/>
            <path d="M-18 -21 L-9 -25 L0 -24 L9 -25 L18 -21" fill="none" stroke="url(#${id}_brass)" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="-9" cy="-25" r="1.4" fill="url(#${id}_steel)"/>
            <circle cx="9" cy="-25" r="1.4" fill="url(#${id}_steel)"/>
            <path d="M0 -11 L-5 -5 L-6 0 M0 -11 L5 -5 L6 0" fill="none" stroke="#d6dee6" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="-5" cy="-5" r="1.4" fill="url(#${id}_brass)"/>
            <circle cx="5" cy="-5" r="1.4" fill="url(#${id}_brass)"/>
            <circle cx="0" cy="-11" r="1.6" fill="url(#${id}_steel)"/>
          </g>
          <circle cx="0" cy="0" r="3.6" fill="url(#${id}_brass)"/>
        </g>
      </g>
      ${achieved ? celebrationOverlay(id, 'TARGET WEIGHT') : ''}
    </svg>
  `;
}

function renderNutritionSvg(id, theme, pct, achieved) {
  const fillH = Math.max(8, Math.round((pct / 100) * 44));
  const cols = [
    { x: 146, label: 'PRO', delay: 'delay-1' },
    { x: 192, label: 'MIC', delay: 'delay-2' },
    { x: 238, label: 'BAL', delay: 'delay-3' }
  ];
  const colsHtml = cols.map((c) => `
    <rect x="${c.x}" y="24" width="28" height="52" fill="#0b0d0f" stroke="url(#${id}_steel)" stroke-width="1" filter="url(#${id}_shadow)"/>
    <rect x="${c.x + 2}" y="${74 - fillH}" width="24" height="${fillH}" fill="url(#${id}_steel)" class="actuator-bar"/>
    <path d="M${c.x + 14} 22 Q ${c.x + 18} 16, ${c.x + 14} 12" fill="none" stroke="url(#${id}_brass)" stroke-width="1.2" class="steam-rise ${c.delay}"/>
    <text x="${c.x + 14}" y="88" text-anchor="middle" fill="#89939d" font-size="7" font-family="ui-monospace, SFMono-Regular, monospace" font-weight="700">${c.label}</text>
  `).join('');
  return `
    <svg viewBox="0 0 320 110" class="goal-svg" aria-hidden="true">
      ${machinedDefs(id, theme)}
      ${draftingHousing(id)}
      <!-- Articulated person eating healthy bowl -->
      <rect x="44" y="80" width="84" height="4" fill="url(#${id}_titanium)"/>
      <g transform="translate(76, 54)" filter="url(#${id}_shadow)">
        <circle cx="0" cy="-16" r="4.6" fill="url(#${id}_steel)"/>
        <circle cx="0" cy="-16" r="1.5" fill="url(#${id}_jewel)"/>
        <path d="M-8 26 C-8 4, 8 4, 8 26 Z" fill="url(#${id}_titanium)" stroke="url(#${id}_steel)" stroke-width="0.9"/>
        <path d="M16 20 Q 26 28 36 20 Z" fill="url(#${id}_brass)" stroke="#23282e" stroke-width="0.6"/>
        <path d="M4 2 L14 8 L22 16" fill="none" stroke="url(#${id}_brass)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <animate attributeName="d" dur="2.2s" repeatCount="indefinite"
            values="M 4 2 L 14 10 L 24 18; M 4 2 L 12 -4 L 7 -13; M 4 2 L 14 10 L 24 18" />
        </path>
        <circle cx="14" cy="10" r="1.6" fill="url(#${id}_steel)">
          <animate attributeName="cx" dur="2.2s" repeatCount="indefinite" values="14;12;14" />
          <animate attributeName="cy" dur="2.2s" repeatCount="indefinite" values="10;-4;10" />
        </circle>
        <circle cx="4" cy="2" r="1.7" fill="url(#${id}_steel)"/>
      </g>
      ${colsHtml}
      ${achieved ? celebrationOverlay(id, 'NUTRITION MET') : ''}
    </svg>
  `;
}

function renderMeditationSvg(id, theme, pct, achieved) {
  return `
    <svg viewBox="0 0 320 110" class="goal-svg" aria-hidden="true">
      ${machinedDefs(id, theme)}
      ${draftingHousing(id)}
      <!-- Calm meditation mat & clean concentric aura (no squiggly lines through body) -->
      <rect x="96" y="82" width="128" height="4" fill="url(#${id}_titanium)" stroke="url(#${id}_brass)" stroke-width="0.7"/>
      <g transform="translate(160, 52)" filter="url(#${id}_shadow)">
        <circle cx="0" cy="0" r="32" fill="none" stroke="rgba(223,185,115,0.28)" stroke-width="1" class="breath-ring"/>
        <circle cx="0" cy="0" r="22" fill="none" stroke="rgba(154,185,207,0.34)" stroke-width="1" class="breath-ring delay-2"/>
        <!-- Full-body articulated person meditating with crossed lotus legs -->
        <g class="piston-stroke">
          <circle cx="0" cy="-20" r="5" fill="url(#${id}_steel)"/>
          <circle cx="0" cy="-20" r="1.6" fill="url(#${id}_jewel)"/>
          <!-- Shoulders & upright torso -->
          <line x1="-10" y1="-12" x2="10" y2="-12" stroke="#aeb8c2" stroke-width="2.4" stroke-linecap="round"/>
          <line x1="0" y1="-15" x2="0" y2="12" stroke="#d6dee6" stroke-width="3.2" stroke-linecap="round"/>
          <!-- Crossed lotus legs (hips -> outer knees -> crossed shins & feet) -->
          <path d="M0 12 L-19 20 L-5 27 L8 24" fill="none" stroke="#d6dee6" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M0 12 L19 20 L5 27 L-8 24" fill="none" stroke="url(#${id}_brass)" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="-19" cy="20" r="2" fill="url(#${id}_steel)"/>
          <circle cx="19" cy="20" r="2" fill="url(#${id}_steel)"/>
          <!-- Articulated arms (shoulders -> elbows -> forearms -> hands resting on knees) -->
          <path d="M-10 -12 L-18 4 L-19 18" fill="none" stroke="url(#${id}_brass)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M10 -12 L18 4 L19 18" fill="none" stroke="url(#${id}_brass)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="-18" cy="4" r="1.7" fill="url(#${id}_steel)"/>
          <circle cx="18" cy="4" r="1.7" fill="url(#${id}_steel)"/>
          <circle cx="-19" cy="18" r="1.8" fill="#eef2f6"/>
          <circle cx="19" cy="18" r="1.8" fill="#eef2f6"/>
        </g>
      </g>
      ${achieved ? celebrationOverlay(id, 'CALM MASTERED') : ''}
    </svg>
  `;
}

function renderSleepSvg(id, theme, pct, achieved) {
  return `
    <svg viewBox="0 0 320 110" class="goal-svg" aria-hidden="true">
      ${machinedDefs(id, theme)}
      ${draftingHousing(id)}
      <!-- Bed frame & headboard -->
      <rect x="64" y="48" width="8" height="34" fill="url(#${id}_steel)"/>
      <rect x="64" y="68" width="192" height="10" fill="url(#${id}_titanium)" stroke="url(#${id}_steel)" stroke-width="1"/>
      <rect x="74" y="60" width="22" height="8" rx="2" fill="#aeb8c2"/>
      <!-- Sleeping person resting on pillow under breathing blanket -->
      <g class="piston-stroke" filter="url(#${id}_shadow)">
        <circle cx="88" cy="54" r="5.2" fill="url(#${id}_steel)"/>
        <circle cx="89" cy="54" r="1.6" fill="url(#${id}_jewel)"/>
        <path d="M98 68 C108 50, 146 50, 166 56 L246 58 L246 68 Z" fill="url(#${id}_brass)" stroke="#23282e" stroke-width="0.7"/>
      </g>
      <text x="108" y="42" fill="#d6dee6" font-size="10" font-weight="700" font-family="ui-monospace, SFMono-Regular, monospace" class="sleep-z delay-1">Z</text>
      <text x="124" y="34" fill="url(#${id}_brass)" font-size="12" font-weight="700" font-family="ui-monospace, SFMono-Regular, monospace" class="sleep-z delay-2">Z</text>
      ${achieved ? celebrationOverlay(id, 'REST RESTORED') : ''}
    </svg>
  `;
}

function renderLanguageSvg(id, theme, pct, achieved) {
  const WORLD_LANGS = [
    { a: 'Hello!', b: 'Great!' },
    { a: 'Ni hao!', b: 'Hen hao!' },
    { a: 'Namaste!', b: 'Shukriya!' },
    { a: 'Hola!', b: 'Muy bien!' },
    { a: 'Bonjour!', b: 'Tres bien!' },
    { a: 'Marhaba!', b: 'Shukran!' },
    { a: 'Nomoshkar!', b: 'Bhalo!' },
    { a: 'Ola!', b: 'Tudo bem!' },
    { a: 'Privet!', b: 'Otlichno!' },
    { a: 'Salam!', b: 'Theek hai!' }
  ];
  const unlocked = Math.min(10, Math.max(1, Math.floor(pct / 10) + 1));
  const activeLangs = WORLD_LANGS.slice(0, unlocked);
  const stepDur = 2.0;
  const totalDur = (activeLangs.length * stepDur).toFixed(1);

  const buildCyclingText = (side, x, y) => {
    if (activeLangs.length === 1) {
      return `<text x="${x}" y="${y}" text-anchor="middle" fill="#eef2f6" font-size="8" font-weight="700" font-family="ui-monospace, SFMono-Regular, monospace">${activeLangs[0][side]}</text>`;
    }
    return activeLangs.map((lang, idx) => {
      const vals = activeLangs.map((_, j) => (j === idx ? '1' : '0')).join(';');
      return `
        <text x="${x}" y="${y}" text-anchor="middle" fill="${idx === 0 ? '#eef2f6' : '#dfb973'}" font-size="8" font-weight="700" font-family="ui-monospace, SFMono-Regular, monospace" opacity="${idx === 0 ? 1 : 0}">
          ${lang[side]}
          <animate attributeName="opacity" values="${vals}" dur="${totalDur}s" calcMode="discrete" repeatCount="indefinite" />
        </text>
      `;
    }).join('');
  };

  return `
    <svg viewBox="0 0 320 110" class="goal-svg" aria-hidden="true">
      ${machinedDefs(id, theme)}
      ${draftingHousing(id)}
      <line x1="48" y1="84" x2="272" y2="84" stroke="#3a424b" stroke-width="1.2"/>
      <!-- Speech bubbles rotating from English into up to 10 world languages -->
      <g filter="url(#${id}_shadow)">
        <rect x="86" y="18" width="66" height="18" fill="#14181c" stroke="url(#${id}_steel)" stroke-width="0.9"/>
        ${buildCyclingText('a', 119, 30)}
        <rect x="168" y="24" width="66" height="18" fill="#14181c" stroke="url(#${id}_brass)" stroke-width="0.9"/>
        ${buildCyclingText('b', 201, 36)}
      </g>
      <!-- Left articulated person conversing -->
      <g transform="translate(88, 58)" filter="url(#${id}_shadow)">
        <g class="reader-nod">
          <circle cx="0" cy="-18" r="4.5" fill="url(#${id}_steel)"/>
          <circle cx="0" cy="-18" r="1.5" fill="url(#${id}_jewel)"/>
        </g>
        <line x1="0" y1="-13" x2="0" y2="8" stroke="#d6dee6" stroke-width="2.8" stroke-linecap="round"/>
        <path d="M0 8 L-5 17 L-6 26 M0 8 L5 17 L6 26" fill="none" stroke="#d6dee6" stroke-width="2.3" stroke-linecap="round"/>
        <circle cx="-5" cy="17" r="1.5" fill="url(#${id}_brass)"/>
        <circle cx="5" cy="17" r="1.5" fill="url(#${id}_brass)"/>
        <path d="M0 -8 L12 -3 L22 -9" fill="none" stroke="url(#${id}_brass)" stroke-width="2.2" stroke-linecap="round" class="write-pen"/>
        <circle cx="12" cy="-3" r="1.5" fill="url(#${id}_steel)"/>
      </g>
      <!-- Right articulated person conversing -->
      <g transform="translate(232, 58)" filter="url(#${id}_shadow)">
        <g class="reader-nod delay-2">
          <circle cx="0" cy="-18" r="4.5" fill="url(#${id}_steel)"/>
          <circle cx="0" cy="-18" r="1.5" fill="url(#${id}_jewel)"/>
        </g>
        <line x1="0" y1="-13" x2="0" y2="8" stroke="#d6dee6" stroke-width="2.8" stroke-linecap="round"/>
        <path d="M0 8 L-5 17 L-6 26 M0 8 L5 17 L6 26" fill="none" stroke="#d6dee6" stroke-width="2.3" stroke-linecap="round"/>
        <circle cx="-5" cy="17" r="1.5" fill="url(#${id}_brass)"/>
        <circle cx="5" cy="17" r="1.5" fill="url(#${id}_brass)"/>
        <path d="M0 -8 L-12 -3 L-22 -9" fill="none" stroke="url(#${id}_steel)" stroke-width="2.2" stroke-linecap="round" class="write-pen"/>
        <circle cx="-12" cy="-3" r="1.5" fill="url(#${id}_brass)"/>
      </g>
      ${achieved ? celebrationOverlay(id, '10 LANGUAGES LIVE') : ''}
    </svg>
  `;
}

function renderScreenTimeSvg(id, theme, pct, achieved) {
  const closedCount = Math.round((pct / 100) * 5);
  let louvers = '';
  const delays = ['delay-1', 'delay-2', 'delay-3', 'delay-4', 'delay-1'];
  for (let i = 0; i < 5; i++) {
    const lx = 52 + i * 24;
    const closed = i < closedCount;
    louvers += `<rect x="${lx}" y="28" width="${closed ? 20 : 9}" height="48" fill="url(#${id}_titanium)" stroke="url(#${id}_steel)" stroke-width="0.9" class="louver-breathe ${delays[i]}" filter="url(#${id}_shadow)"/>`;
  }
  const px = 198 + (pct / 100) * 58;
  return `
    <svg viewBox="0 0 320 110" class="goal-svg" aria-hidden="true">
      ${machinedDefs(id, theme)}
      ${draftingHousing(id)}
      <rect x="46" y="24" width="128" height="56" fill="#090b0d" stroke="#3c444d" stroke-width="0.9"/>
      ${louvers}
      <!-- Multi-joint person walking away from closed screen -->
      <g class="caliper-slide" transform="translate(${px}, 34)" filter="url(#${id}_shadow)">
        <g class="sneak-body">
          <circle cx="0" cy="6" r="4.2" fill="url(#${id}_steel)"/>
          <circle cx="0" cy="6" r="1.4" fill="url(#${id}_jewel)"/>
          <line x1="0" y1="10" x2="0" y2="27" stroke="#d6dee6" stroke-width="2.8" stroke-linecap="round"/>
          <!-- Articulated 2-segment swinging arms -->
          <g transform="translate(0, 14)">
            <g class="run-arm-a">
              <line x1="0" y1="0" x2="0" y2="7" stroke="#dfb973" stroke-width="2.1" stroke-linecap="round"/>
              <g transform="translate(0, 7)">
                <line x1="0" y1="0" x2="4" y2="6" stroke="#d6dee6" stroke-width="1.8" stroke-linecap="round"/>
                <circle cx="0" cy="0" r="1.4" fill="url(#${id}_steel)"/>
              </g>
            </g>
          </g>
          <!-- Articulated walking legs (thigh -> knee -> shin -> foot) -->
          <g transform="translate(0, 27)">
            <g class="sneak-leg-a">
              <line x1="0" y1="0" x2="0" y2="10" stroke="#d6dee6" stroke-width="2.3" stroke-linecap="round"/>
              <g transform="translate(0, 10)">
                <g class="sneak-knee-a">
                  <line x1="0" y1="0" x2="0" y2="10" stroke="#dfb973" stroke-width="2" stroke-linecap="round"/>
                  <line x1="0" y1="10" x2="3.5" y2="10" stroke="#eef2f6" stroke-width="1.8" stroke-linecap="round"/>
                </g>
                <circle cx="0" cy="0" r="1.6" fill="url(#${id}_brass)"/>
              </g>
            </g>
            <g class="sneak-leg-b">
              <line x1="0" y1="0" x2="0" y2="10" stroke="#89939d" stroke-width="2.3" stroke-linecap="round"/>
              <g transform="translate(0, 10)">
                <g class="sneak-knee-b">
                  <line x1="0" y1="0" x2="0" y2="10" stroke="#aeb8c2" stroke-width="2" stroke-linecap="round"/>
                  <line x1="0" y1="10" x2="3.5" y2="10" stroke="#aeb8c2" stroke-width="1.8" stroke-linecap="round"/>
                </g>
                <circle cx="0" cy="0" r="1.5" fill="url(#${id}_steel)"/>
              </g>
            </g>
          </g>
          <circle cx="0" cy="14" r="1.6" fill="url(#${id}_steel)"/>
          <circle cx="0" cy="27" r="1.7" fill="url(#${id}_steel)"/>
        </g>
      </g>
      ${achieved ? celebrationOverlay(id, 'SIGNAL CLEAR') : ''}
    </svg>
  `;
}

function renderNetworkingSvg(id, theme, pct, achieved) {
  const walkBase = 78 + (pct / 100) * 68;
  const walker = (ox, delayClass, chatClass, gibberish) => `
    <g transform="translate(${ox}, 40)" filter="url(#${id}_shadow)">
      <!-- Chatter English bubble -->
      <g class="${chatClass}" transform="translate(0, -18)">
        <rect x="-24" y="-8" width="48" height="12" fill="#14181c" stroke="url(#${id}_brass)" stroke-width="0.7"/>
        <text x="0" y="0.5" text-anchor="middle" fill="#dfb973" font-size="6.1" font-family="ui-monospace, SFMono-Regular, monospace" font-weight="700">${gibberish}</text>
      </g>
      <g class="sneak-body ${delayClass}">
        <circle cx="0" cy="4" r="3.8" fill="url(#${id}_steel)"/>
        <circle cx="0" cy="4" r="1.3" fill="url(#${id}_jewel)"/>
        <line x1="0" y1="8" x2="0" y2="23" stroke="#d6dee6" stroke-width="2.5" stroke-linecap="round"/>
        <!-- Articulated walking arm (shoulder -> elbow -> forearm) -->
        <g transform="translate(0, 11)">
          <g class="run-arm-a ${delayClass}">
            <line x1="0" y1="0" x2="0" y2="6" stroke="#dfb973" stroke-width="1.9" stroke-linecap="round"/>
            <g transform="translate(0, 6)">
              <line x1="0" y1="0" x2="4" y2="5" stroke="#d6dee6" stroke-width="1.7" stroke-linecap="round"/>
            </g>
          </g>
        </g>
        <!-- Articulated walking legs (thigh -> knee -> shin -> foot) -->
        <g transform="translate(0, 23)">
          <g class="sneak-leg-a ${delayClass}">
            <line x1="0" y1="0" x2="0" y2="9" stroke="#d6dee6" stroke-width="2.1" stroke-linecap="round"/>
            <g transform="translate(0, 9)">
              <g class="sneak-knee-a ${delayClass}">
                <line x1="0" y1="0" x2="0" y2="9" stroke="#dfb973" stroke-width="1.9" stroke-linecap="round"/>
                <line x1="0" y1="9" x2="3.2" y2="9" stroke="#eef2f6" stroke-width="1.7" stroke-linecap="round"/>
              </g>
              <circle cx="0" cy="0" r="1.4" fill="#dfb973"/>
            </g>
          </g>
          <g class="sneak-leg-b ${delayClass}">
            <line x1="0" y1="0" x2="0" y2="9" stroke="#89939d" stroke-width="2.1" stroke-linecap="round"/>
            <g transform="translate(0, 9)">
              <g class="sneak-knee-b ${delayClass}">
                <line x1="0" y1="0" x2="0" y2="9" stroke="#aeb8c2" stroke-width="1.9" stroke-linecap="round"/>
                <line x1="0" y1="9" x2="3.2" y2="9" stroke="#aeb8c2" stroke-width="1.7" stroke-linecap="round"/>
              </g>
              <circle cx="0" cy="0" r="1.4" fill="#aeb8c2"/>
            </g>
          </g>
        </g>
      </g>
    </g>
  `;
  return `
    <svg viewBox="0 0 320 110" class="goal-svg" aria-hidden="true">
      ${machinedDefs(id, theme)}
      ${draftingHousing(id)}
      <!-- Park walkway & trees -->
      <line x1="28" y1="84" x2="292" y2="84" stroke="url(#${id}_brass)" stroke-width="1.3"/>
      <g opacity="0.65">
        <line x1="48" y1="84" x2="48" y2="62" stroke="#68717a" stroke-width="2.2"/>
        <polygon points="36,64 48,38 60,64" fill="url(#${id}_titanium)" stroke="url(#${id}_steel)" stroke-width="0.7"/>
        <line x1="274" y1="84" x2="274" y2="60" stroke="#68717a" stroke-width="2.2"/>
        <polygon points="260,62 274,34 288,62" fill="url(#${id}_titanium)" stroke="url(#${id}_steel)" stroke-width="0.7"/>
      </g>
      <!-- Three articulated people walking & chatting in English in the park -->
      <g class="caliper-slide">
        ${walker(walkBase, 'delay-1', 'chat-pop-1', 'Nice day!')}
        ${walker(walkBase + 46, 'delay-2', 'chat-pop-2', "How's it?")}
        ${walker(walkBase + 92, 'delay-3', 'chat-pop-3', 'So good!')}
      </g>
      ${achieved ? celebrationOverlay(id, 'PARK WALK COMPLETE') : ''}
    </svg>
  `;
}

function renderMusicSvg(id, theme, pct, achieved) {
  return `
    <svg viewBox="0 0 320 110" class="goal-svg" aria-hidden="true">
      ${machinedDefs(id, theme)}
      ${draftingHousing(id)}
      ${progressRail(id, pct, 84, 36, 248)}
      <!-- Multi-joint musician playing guitar -->
      <g transform="translate(96, 56)" filter="url(#${id}_shadow)">
        <g class="reader-nod">
          <circle cx="0" cy="-18" r="4.6" fill="url(#${id}_steel)"/>
          <circle cx="0" cy="-18" r="1.5" fill="url(#${id}_jewel)"/>
        </g>
        <line x1="0" y1="-13" x2="0" y2="8" stroke="#d6dee6" stroke-width="2.8" stroke-linecap="round"/>
        <path d="M0 8 L-5 16 L-6 25 M0 8 L5 16 L6 25" fill="none" stroke="#d6dee6" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="-5" cy="16" r="1.5" fill="url(#${id}_brass)"/>
        <circle cx="5" cy="16" r="1.5" fill="url(#${id}_brass)"/>
        <circle cx="0" cy="8" r="1.7" fill="url(#${id}_steel)"/>
        <!-- Guitar body & neck -->
        <ellipse cx="4" cy="2" rx="9" ry="7" fill="url(#${id}_brass)" stroke="#23282e" stroke-width="0.7"/>
        <line x1="12" y1="0" x2="32" y2="-8" stroke="url(#${id}_steel)" stroke-width="3" stroke-linecap="round"/>
        <!-- 2-segment fretting arm holding guitar neck -->
        <path d="M3 -9 L14 -1 L23 -5" fill="none" stroke="#aeb8c2" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="14" cy="-1" r="1.4" fill="url(#${id}_steel)"/>
        <!-- 2-segment animated strumming arm -->
        <path d="M-2 -8 L-9 1 L4 3" fill="none" stroke="#d6dee6" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
          <animate attributeName="d" dur="0.9s" repeatCount="indefinite"
            values="M -2 -8 L -9 0 L 4 0; M -2 -8 L -9 2 L 4 5; M -2 -8 L -9 0 L 4 0" />
        </path>
        <circle cx="-9" cy="1" r="1.5" fill="url(#${id}_brass)"/>
        <circle cx="-2" cy="-8" r="1.6" fill="url(#${id}_steel)"/>
      </g>
      <!-- Vibrating strings & rising vector music notes -->
      <line x1="150" y1="38" x2="274" y2="38" stroke="url(#${id}_brass)" stroke-width="1.2" opacity="0.55" class="wave-glide-1"/>
      <line x1="150" y1="48" x2="274" y2="48" stroke="#d6dee6" stroke-width="1" opacity="0.45" class="wave-glide-2"/>
      <line x1="150" y1="58" x2="274" y2="58" stroke="url(#${id}_brass)" stroke-width="1.2" opacity="0.55" class="wave-glide-1"/>
      <!-- Eighth note 1 -->
      <g transform="translate(172, 54)">
        <g class="bubble-drift delay-1">
          <ellipse cx="0" cy="0" rx="3.4" ry="2.4" transform="rotate(-18)" fill="url(#${id}_brass)"/>
          <line x1="2.8" y1="-0.5" x2="2.8" y2="-13" stroke="url(#${id}_brass)" stroke-width="1.6"/>
          <path d="M2.8 -13 Q 8.5 -10, 6.8 -4.5" fill="none" stroke="url(#${id}_brass)" stroke-width="1.6" stroke-linecap="round"/>
        </g>
      </g>
      <!-- Beamed double eighth notes -->
      <g transform="translate(212, 60)">
        <g class="bubble-drift delay-2">
          <ellipse cx="0" cy="0" rx="3.2" ry="2.2" transform="rotate(-18)" fill="#eef2f6"/>
          <line x1="2.6" y1="-0.5" x2="2.6" y2="-12" stroke="#eef2f6" stroke-width="1.5"/>
          <ellipse cx="10" cy="-2.5" rx="3.2" ry="2.2" transform="rotate(-18 10 -2.5)" fill="#eef2f6"/>
          <line x1="12.6" y1="-3" x2="12.6" y2="-14.5" stroke="#eef2f6" stroke-width="1.5"/>
          <path d="M2.6 -12 L12.6 -14.5" stroke="url(#${id}_brass)" stroke-width="2.4" stroke-linecap="round"/>
        </g>
      </g>
      <!-- Eighth note 3 -->
      <g transform="translate(254, 52)">
        <g class="bubble-drift delay-3">
          <ellipse cx="0" cy="0" rx="3.2" ry="2.2" transform="rotate(-18)" fill="url(#${id}_jewel)"/>
          <line x1="2.6" y1="-0.5" x2="2.6" y2="-12" stroke="url(#${id}_jewel)" stroke-width="1.5"/>
          <path d="M2.6 -12 Q 8 -9.5, 6.4 -4.5" fill="none" stroke="url(#${id}_jewel)" stroke-width="1.5" stroke-linecap="round"/>
        </g>
      </g>
      ${achieved ? celebrationOverlay(id, 'PIECE MASTERED') : ''}
    </svg>
  `;
}

function renderCodingSvg(id, theme, pct, achieved) {
  return `
    <svg viewBox="0 0 320 110" class="goal-svg" aria-hidden="true">
      ${machinedDefs(id, theme)}
      ${draftingHousing(id)}
      ${progressRail(id, pct, 84, 36, 248)}
      <!-- Multi-joint seated developer typing at terminal -->
      <g transform="translate(86, 56)" filter="url(#${id}_shadow)">
        <circle cx="0" cy="-16" r="4.6" fill="url(#${id}_steel)"/>
        <circle cx="0" cy="-16" r="1.5" fill="url(#${id}_jewel)"/>
        <path d="M-8 24 C-8 4, 8 4, 8 24 Z" fill="url(#${id}_titanium)" stroke="url(#${id}_steel)" stroke-width="0.9"/>
        <path d="M4 2 L14 9 L24 12" fill="none" stroke="url(#${id}_brass)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <animate attributeName="d" dur="0.7s" repeatCount="indefinite"
            values="M 4 2 L 14 9 L 25 12; M 4 2 L 14 7 L 25 10; M 4 2 L 14 9 L 25 12" />
        </path>
        <circle cx="14" cy="8" r="1.6" fill="url(#${id}_steel)"/>
        <circle cx="4" cy="2" r="1.7" fill="url(#${id}_steel)"/>
      </g>
      <rect x="122" y="20" width="150" height="54" fill="#090b0d" stroke="url(#${id}_steel)" stroke-width="1" filter="url(#${id}_shadow)"/>
      <line x1="136" y1="32" x2="220" y2="32" stroke="url(#${id}_brass)" stroke-width="2"/>
      <line x1="144" y1="42" x2="248" y2="42" stroke="#89939d" stroke-width="2"/>
      <line x1="144" y1="52" x2="232" y2="52" stroke="#d6dee6" stroke-width="2"/>
      <rect x="238" y="48" width="7" height="8" fill="url(#${id}_jewel)" class="reticle-lock"/>
      <rect x="126" y="44" width="142" height="2" fill="url(#${id}_brass)" opacity="0.65" class="scan-line"/>
      ${achieved ? celebrationOverlay(id, 'BUILD SHIPPED') : ''}
    </svg>
  `;
}

function renderArtSvg(id, theme, pct, achieved) {
  // Exact 1:1 synchronized path & pencil-tip tracing of a simple house, then clearing on completion
  // Path: (170,66) -> (170,46) -> (190,30) -> (210,46) -> (210,66) -> (170,66) | total length = 131.2
  const kt = '0;0.116;0.264;0.413;0.529;0.76;0.90;0.95;1';
  const dur = '6s';
  return `
    <svg viewBox="0 0 320 110" class="goal-svg" aria-hidden="true">
      ${machinedDefs(id, theme)}
      ${draftingHousing(id)}
      <rect x="44" y="84" width="232" height="4" fill="url(#${id}_titanium)"/>
      <!-- Background Easel & Canvas -->
      <line x1="170" y1="78" x2="164" y2="84" stroke="url(#${id}_steel)" stroke-width="1.8"/>
      <line x1="226" y1="78" x2="232" y2="84" stroke="url(#${id}_steel)" stroke-width="1.8"/>
      <rect x="156" y="20" width="84" height="58" fill="#0b0d0f" stroke="url(#${id}_steel)" stroke-width="1.1" filter="url(#${id}_shadow)"/>
      <!-- Drawn shape that reveals in exact lockstep with the pencil tip, then clears -->
      <path d="M 170 66 L 170 46 L 190 30 L 210 46 L 210 66 L 170 66"
        fill="none" stroke="url(#${id}_brass)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
        stroke-dasharray="132" stroke-dashoffset="132">
        <animate attributeName="stroke-dashoffset" dur="${dur}" repeatCount="indefinite"
          keyTimes="${kt}" values="132;112;86.4;60.8;40.8;0;0;0;132" />
        <animate attributeName="opacity" dur="${dur}" repeatCount="indefinite"
          keyTimes="${kt}" values="1;1;1;1;1;1;1;0;0" />
      </path>
      <!-- Multi-joint artist whose arm & pencil tip follow the drawn path exactly -->
      <g filter="url(#${id}_shadow)">
        <circle cx="128" cy="40" r="4.8" fill="url(#${id}_steel)"/>
        <circle cx="128" cy="40" r="1.6" fill="url(#${id}_jewel)"/>
        <line x1="128" y1="45" x2="128" y2="65" stroke="#d6dee6" stroke-width="2.8" stroke-linecap="round"/>
        <path d="M128 65 L123 74 L121 84 M128 65 L133 74 L135 84" fill="none" stroke="#d6dee6" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="123" cy="74" r="1.5" fill="url(#${id}_brass)"/>
        <circle cx="133" cy="74" r="1.5" fill="url(#${id}_brass)"/>
        <circle cx="128" cy="65" r="1.7" fill="url(#${id}_steel)"/>
        <!-- 2-segment arm (shoulder 130,49 -> elbow -> hand gripping pencil) -->
        <path d="M 130 49 L 146 60 L 161 59" fill="none" stroke="url(#${id}_brass)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <animate attributeName="d" dur="${dur}" repeatCount="indefinite" keyTimes="${kt}"
            values="M 130 49 L 146 60 L 161 59; M 130 49 L 145 50 L 161 39; M 130 49 L 154 41 L 181 23; M 130 49 L 165 50 L 201 39; M 130 49 L 165 62 L 201 59; M 130 49 L 146 60 L 161 59; M 130 49 L 146 60 L 161 59; M 130 49 L 146 60 L 161 59; M 130 49 L 146 60 L 161 59" />
        </path>
        <circle cx="146" cy="60" r="1.6" fill="url(#${id}_steel)">
          <animate attributeName="cx" dur="${dur}" repeatCount="indefinite" keyTimes="${kt}" values="146;145;154;165;165;146;146;146;146" />
          <animate attributeName="cy" dur="${dur}" repeatCount="indefinite" keyTimes="${kt}" values="60;50;41;50;62;60;60;60;60" />
        </circle>
        <circle cx="130" cy="49" r="1.7" fill="url(#${id}_steel)"/>
        <!-- Pencil whose tip (0,0) rides the exact drawn coordinates -->
        <g transform="translate(170, 66)">
          <animateTransform attributeName="transform" type="translate" dur="${dur}" repeatCount="indefinite" keyTimes="${kt}"
            values="170,66; 170,46; 190,30; 210,46; 210,66; 170,66; 170,66; 170,66; 170,66" />
          <line x1="-11" y1="-8.5" x2="0" y2="0" stroke="#eef2f6" stroke-width="2.1" stroke-linecap="round"/>
          <circle cx="0" cy="0" r="1.2" fill="url(#${id}_brass)"/>
        </g>
      </g>
      ${achieved ? celebrationOverlay(id, 'CANVAS COMPLETE') : ''}
    </svg>
  `;
}

function renderCookingSvg(id, theme, pct, achieved) {
  return `
    <svg viewBox="0 0 320 110" class="goal-svg" aria-hidden="true">
      ${machinedDefs(id, theme)}
      ${draftingHousing(id)}
      <line x1="28" y1="84" x2="292" y2="84" stroke="#3a424b" stroke-width="1.2"/>
      <!-- LEFT SIDE: Multi-joint person feeding food into an animated mouth -->
      <g transform="translate(74, 56)" filter="url(#${id}_shadow)">
        <circle cx="0" cy="-18" r="5.5" fill="url(#${id}_steel)"/>
        <!-- Animated eating mouth -->
        <ellipse cx="4.5" cy="-16.5" rx="2.4" ry="2" fill="#0b0d0f" stroke="url(#${id}_brass)" stroke-width="0.6" class="mouth-chew"/>
        <line x1="0" y1="-12" x2="0" y2="8" stroke="#d6dee6" stroke-width="2.8" stroke-linecap="round"/>
        <path d="M0 8 L-5 17 L-6 27 M0 8 L5 17 L6 27" fill="none" stroke="#d6dee6" stroke-width="2.3" stroke-linecap="round"/>
        <circle cx="-5" cy="17" r="1.5" fill="url(#${id}_brass)"/>
        <circle cx="5" cy="17" r="1.5" fill="url(#${id}_brass)"/>
        <!-- Bowl & 2-segment feeding arm bringing spoon to mouth -->
        <path d="M12 10 Q 22 18 32 10 Z" fill="url(#${id}_brass)"/>
        <path d="M0 -8 L14 0 L22 8" fill="none" stroke="url(#${id}_brass)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <animate attributeName="d" dur="2.2s" repeatCount="indefinite"
            values="M 0 -8 L 14 2 L 22 8; M 0 -8 L 12 -6 L 6 -16; M 0 -8 L 12 -6 L 6 -16; M 0 -8 L 14 2 L 22 8" />
        </path>
        <circle cx="0" cy="-8" r="1.6" fill="url(#${id}_steel)"/>
      </g>
      <!-- Divider between dining and kitchen -->
      <line x1="138" y1="22" x2="138" y2="84" stroke="rgba(214,222,230,0.14)" stroke-width="1" stroke-dasharray="3 3"/>
      <!-- RIGHT SIDE: Multi-joint chef cooking at kitchen stove with reactive flames -->
      <g transform="translate(174, 56)" filter="url(#${id}_shadow)">
        <rect x="-5" y="-27" width="10" height="6" fill="#eef2f6"/>
        <circle cx="0" cy="-17" r="4.6" fill="url(#${id}_steel)"/>
        <circle cx="0" cy="-17" r="1.4" fill="url(#${id}_jewel)"/>
        <line x1="0" y1="-12" x2="0" y2="8" stroke="#d6dee6" stroke-width="2.8" stroke-linecap="round"/>
        <path d="M0 8 L-5 17 L-6 27 M0 8 L5 17 L6 27" fill="none" stroke="#d6dee6" stroke-width="2.3" stroke-linecap="round"/>
        <circle cx="-5" cy="17" r="1.5" fill="url(#${id}_brass)"/>
        <circle cx="5" cy="17" r="1.5" fill="url(#${id}_brass)"/>
        <path d="M0 -8 L14 -3 L34 -10" fill="none" stroke="url(#${id}_brass)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <animate attributeName="d" dur="1.6s" repeatCount="indefinite"
            values="M 0 -8 L 14 -3 L 34 -10; M 0 -8 L 18 -6 L 42 -8; M 0 -8 L 14 -3 L 34 -10" />
        </path>
        <circle cx="0" cy="-8" r="1.6" fill="url(#${id}_steel)"/>
      </g>
      <!-- Kitchen stove, pot & fire that flares big on meal add (.stove-flame) -->
      <rect x="206" y="64" width="70" height="20" fill="url(#${id}_titanium)" stroke="url(#${id}_steel)" stroke-width="1"/>
      <rect x="214" y="42" width="54" height="16" fill="url(#${id}_titanium)" stroke="url(#${id}_steel)" stroke-width="1" filter="url(#${id}_shadow)"/>
      <g class="stove-flame">
        <polygon points="222,64 227,55 232,64" fill="#d95b26" class="stove-burner-flame"/>
        <polygon points="236,64 241,53 246,64" fill="#f59e0b" class="stove-burner-flame delay-2"/>
        <polygon points="250,64 255,55 260,64" fill="#d95b26" class="stove-burner-flame delay-3"/>
      </g>
      <path d="M228 38 Q 232 28, 228 22" fill="none" stroke="url(#${id}_steel)" stroke-width="1.3" class="steam-rise delay-1"/>
      <path d="M248 38 Q 252 26, 248 20" fill="none" stroke="url(#${id}_brass)" stroke-width="1.3" class="steam-rise delay-2"/>
      ${achieved ? celebrationOverlay(id, 'MENU MASTERED') : ''}
    </svg>
  `;
}

function renderYogaSvg(id, theme, pct, achieved) {
  return `
    <svg viewBox="0 0 320 110" class="goal-svg" aria-hidden="true">
      ${machinedDefs(id, theme)}
      ${draftingHousing(id)}
      <rect x="64" y="82" width="192" height="5" fill="url(#${id}_titanium)" stroke="url(#${id}_brass)" stroke-width="0.8"/>
      <g transform="translate(160, 58)" filter="url(#${id}_shadow)">
        <circle cx="0" cy="0" r="24" fill="none" stroke="rgba(146,196,181,0.45)" stroke-width="1.2" class="breath-ring"/>
        <circle cx="0" cy="-16" r="4.4" fill="url(#${id}_steel)"/>
        <circle cx="0" cy="-16" r="1.5" fill="url(#${id}_jewel)"/>
        <line x1="0" y1="-11" x2="0" y2="8" stroke="#d6dee6" stroke-width="2.8" stroke-linecap="round"/>
        <path d="M0 8 L-10 22 L-4 24 M0 8 L10 22 L4 24" fill="none" stroke="url(#${id}_brass)" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="-10" cy="22" r="1.6" fill="url(#${id}_steel)"/>
        <circle cx="10" cy="22" r="1.6" fill="url(#${id}_steel)"/>
        <circle cx="0" cy="8" r="1.7" fill="url(#${id}_steel)"/>
        <circle cx="0" cy="-8" r="1.7" fill="url(#${id}_steel)"/>
        <path d="M 0 -8 L -14 -16 L -8 -24" fill="none" stroke="#d6dee6" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
          <animate attributeName="d" dur="3.4s" repeatCount="indefinite"
            values="M 0 -8 L -14 -16 L -8 -24; M 0 -8 L -18 -6 L -22 2; M 0 -8 L -14 -16 L -8 -24" />
        </path>
        <path d="M 0 -8 L 14 -16 L 8 -24" fill="none" stroke="#d6dee6" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
          <animate attributeName="d" dur="3.4s" repeatCount="indefinite"
            values="M 0 -8 L 14 -16 L 8 -24; M 0 -8 L 18 -6 L 22 2; M 0 -8 L 14 -16 L 8 -24" />
        </path>
      </g>
      ${achieved ? celebrationOverlay(id, 'BALANCE ACHIEVED') : ''}
    </svg>
  `;
}

function renderInvestingSvg(id, theme, pct, achieved) {
  const graphs = [
    { pts: '142,62 162,56 182,58 202,44 224,38 248,26 264,22', color: '#4ade80', label: '+4.8%' },
    { pts: '142,52 162,38 182,48 202,32 224,42 248,28 264,31', color: '#dfb973', label: '+2.1%' },
    { pts: '142,40 162,54 182,62 202,48 224,34 248,29 264,24', color: '#38bdf8', label: '+3.4%' },
    { pts: '142,28 162,34 182,30 202,46 224,52 248,48 264,56', color: '#f87171', label: '-0.9%' }
  ];
  const graphLayers = graphs.map((g, idx) => {
    const vals = graphs.map((_, j) => (j === idx ? '1' : '0')).join(';');
    return `
      <g opacity="${idx === 0 ? 1 : 0}">
        <animate attributeName="opacity" values="${vals}" dur="10s" calcMode="discrete" repeatCount="indefinite" />
        <polyline points="${g.pts}" fill="none" stroke="${g.color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        <text x="262" y="29" text-anchor="end" fill="${g.color}" font-size="7" font-weight="700" font-family="ui-monospace, SFMono-Regular, monospace">${g.label}</text>
      </g>
    `;
  }).join('');

  return `
    <svg viewBox="0 0 320 110" class="goal-svg" aria-hidden="true">
      ${machinedDefs(id, theme)}
      ${draftingHousing(id)}
      <!-- Desk & Computer Workstation -->
      <rect x="52" y="78" width="224" height="5" fill="url(#${id}_titanium)" stroke="url(#${id}_steel)" stroke-width="0.7"/>
      <!-- Multi-joint investor seated at computer -->
      <g transform="translate(86, 54)" filter="url(#${id}_shadow)">
        <g class="reader-nod">
          <circle cx="0" cy="-16" r="4.6" fill="url(#${id}_steel)"/>
          <circle cx="0" cy="-16" r="1.5" fill="url(#${id}_jewel)"/>
        </g>
        <path d="M-8 24 C-8 4, 8 4, 8 24 Z" fill="url(#${id}_titanium)" stroke="url(#${id}_steel)" stroke-width="0.9"/>
        <!-- 2-segment typing arm on keyboard -->
        <path d="M4 2 L14 11 L28 19" fill="none" stroke="url(#${id}_brass)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <animate attributeName="d" dur="0.9s" repeatCount="indefinite"
            values="M 4 2 L 14 11 L 28 20; M 4 2 L 14 9 L 28 18; M 4 2 L 14 11 L 28 20" />
        </path>
        <circle cx="14" cy="10" r="1.5" fill="url(#${id}_steel)"/>
        <circle cx="4" cy="2" r="1.7" fill="url(#${id}_steel)"/>
        <!-- Keyboard -->
        <rect x="24" y="21" width="22" height="3" fill="url(#${id}_steel)"/>
      </g>
      <!-- Monitor stand & screen with constantly changing stock graphs -->
      <rect x="196" y="70" width="16" height="8" fill="url(#${id}_steel)"/>
      <rect x="134" y="18" width="138" height="54" fill="#090b0d" stroke="url(#${id}_steel)" stroke-width="1.2" filter="url(#${id}_shadow)"/>
      <!-- Subtle chart grid -->
      <line x1="140" y1="32" x2="266" y2="32" stroke="rgba(214,222,230,0.08)" stroke-width="0.8"/>
      <line x1="140" y1="46" x2="266" y2="46" stroke="rgba(214,222,230,0.08)" stroke-width="0.8"/>
      <line x1="140" y1="60" x2="266" y2="60" stroke="rgba(214,222,230,0.08)" stroke-width="0.8"/>
      ${graphLayers}
      ${achieved ? celebrationOverlay(id, 'PORTFOLIO FUNDED') : ''}
    </svg>
  `;
}

function renderCleaningSvg(id, theme, pct, achieved) {
  const boxes = Math.max(1, Math.round((pct / 100) * 4));
  let crateHtml = '';
  for (let i = 0; i < boxes; i++) {
    crateHtml += `<rect x="${132 + i * 36}" y="52" width="28" height="22" fill="url(#${id}_titanium)" stroke="url(#${id}_steel)" stroke-width="1" filter="url(#${id}_shadow)"/>`;
    crateHtml += `<rect x="${138 + i * 36}" y="60" width="16" height="4" fill="url(#${id}_brass)"/>`;
  }
  return `
    <svg viewBox="0 0 320 110" class="goal-svg" aria-hidden="true">
      ${machinedDefs(id, theme)}
      ${draftingHousing(id)}
      <rect x="44" y="76" width="232" height="5" fill="url(#${id}_steel)"/>
      <!-- Multi-joint person lifting/stacking crate -->
      <g transform="translate(82, 54)" filter="url(#${id}_shadow)">
        <circle cx="0" cy="-16" r="4.5" fill="url(#${id}_steel)"/>
        <circle cx="0" cy="-16" r="1.5" fill="url(#${id}_jewel)"/>
        <line x1="0" y1="-11" x2="0" y2="8" stroke="#d6dee6" stroke-width="2.8" stroke-linecap="round"/>
        <path d="M0 8 L-6 15 L-5 22 M0 8 L6 15 L5 22" fill="none" stroke="#d6dee6" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="-6" cy="15" r="1.5" fill="url(#${id}_brass)"/>
        <circle cx="6" cy="15" r="1.5" fill="url(#${id}_brass)"/>
        <circle cx="0" cy="8" r="1.7" fill="url(#${id}_steel)"/>
        <g class="piston-vertical">
          <path d="M0 -6 L11 -1 L18 -4" fill="none" stroke="url(#${id}_brass)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="11" cy="-1" r="1.5" fill="url(#${id}_steel)"/>
          <rect x="16" y="-12" width="18" height="14" fill="url(#${id}_titanium)" stroke="url(#${id}_brass)" stroke-width="0.9"/>
        </g>
        <circle cx="0" cy="-6" r="1.6" fill="url(#${id}_steel)"/>
      </g>
      ${crateHtml}
      ${achieved ? celebrationOverlay(id, 'SPACE ORGANIZED') : ''}
    </svg>
  `;
}

function renderPhotographySvg(id, theme, pct, achieved) {
  return `
    <svg viewBox="0 0 320 110" class="goal-svg" aria-hidden="true">
      ${machinedDefs(id, theme)}
      <defs>
        <clipPath id="${id}_scenery">
          <rect x="130" y="18" width="150" height="62"/>
        </clipPath>
        <linearGradient id="${id}_sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#172436"/>
          <stop offset="65%" stop-color="#2c3e50"/>
          <stop offset="100%" stop-color="#5e4b3c"/>
        </linearGradient>
      </defs>
      ${draftingHousing(id)}
      <line x1="36" y1="84" x2="284" y2="84" stroke="#3a424b" stroke-width="1.2"/>
      <!-- Multi-joint photographer holding a DSLR camera with lens & flash -->
      <g transform="translate(74, 57)" filter="url(#${id}_shadow)">
        <circle cx="0" cy="-18" r="4.5" fill="url(#${id}_steel)"/>
        <circle cx="0" cy="-18" r="1.5" fill="url(#${id}_jewel)"/>
        <line x1="0" y1="-13" x2="0" y2="8" stroke="#d6dee6" stroke-width="2.8" stroke-linecap="round"/>
        <path d="M0 8 L-5 16 L-7 26 M0 8 L5 16 L7 26" fill="none" stroke="#d6dee6" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="-5" cy="16" r="1.5" fill="url(#${id}_brass)"/>
        <circle cx="5" cy="16" r="1.5" fill="url(#${id}_brass)"/>
        <circle cx="0" cy="8" r="1.7" fill="url(#${id}_steel)"/>
        <!-- 2-segment arms cradling DSLR camera -->
        <path d="M0 -9 L9 -10 L14 -16" fill="none" stroke="url(#${id}_brass)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M0 -9 L14 -8 L21 -14" fill="none" stroke="#aeb8c2" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="9" cy="-10" r="1.5" fill="url(#${id}_steel)"/>
        <circle cx="0" cy="-9" r="1.6" fill="url(#${id}_steel)"/>
        <!-- Detailed DSLR Camera (body, viewfinder hump, shutter, flash & lens barrel) -->
        <polygon points="11,-22 14,-25 19,-25 21,-22" fill="url(#${id}_steel)"/>
        <rect x="8" y="-22" width="15" height="10" rx="1" fill="url(#${id}_titanium)" stroke="url(#${id}_steel)" stroke-width="0.9"/>
        <rect x="23" y="-20" width="7" height="6" fill="url(#${id}_steel)" stroke="#1b2025" stroke-width="0.6"/>
        <line x1="26" y1="-20" x2="26" y2="-14" stroke="url(#${id}_brass)" stroke-width="1.2"/>
        <!-- Camera flash burst going off every 7 seconds -->
        <g transform="translate(22, -24)" opacity="0">
          <animate attributeName="opacity" dur="7s" repeatCount="indefinite" keyTimes="0;0.44;0.46;0.52;1" values="0;0;1;0;0"/>
          <circle cx="0" cy="0" r="11" fill="rgba(255,250,220,0.45)"/>
          <polygon points="0,-13 2,-3 12,-2 3,2 6,11 0,4 -6,11 -3,2 -12,-2 -2,-3" fill="#fffbeb"/>
        </g>
      </g>
      <!-- Framed Nature Scenery (sunset sky, mountains, pine trees, tranquil lake) -->
      <rect x="130" y="18" width="150" height="62" fill="#090b0d" stroke="url(#${id}_steel)" stroke-width="1.1" filter="url(#${id}_shadow)"/>
      <g clip-path="url(#${id}_scenery)">
        <rect x="130" y="18" width="150" height="44" fill="url(#${id}_sky)"/>
        <circle cx="242" cy="34" r="9" fill="#fbbf24" opacity="0.88"/>
        <ellipse cx="176" cy="30" rx="16" ry="4" fill="rgba(238,242,246,0.22)" class="wave-glide-1"/>
        <!-- Layered mountain peaks -->
        <polygon points="128,62 164,34 200,62" fill="#334155"/>
        <polygon points="164,34 174,42 166,41 162,44 155,41" fill="#e2e8f0" opacity="0.85"/>
        <polygon points="178,62 218,28 262,62" fill="#1e293b"/>
        <polygon points="218,28 228,37 220,35 215,39 208,36" fill="#f8fafc" opacity="0.9"/>
        <!-- Pine silhouettes -->
        <g fill="#14532d">
          <polygon points="138,62 143,50 148,62"/><polygon points="148,62 152,53 156,62"/>
          <polygon points="256,62 261,49 266,62"/><polygon points="266,62 271,52 276,62"/>
        </g>
        <!-- Lake & shimmer -->
        <rect x="130" y="62" width="150" height="18" fill="#1e3a5f"/>
        <line x1="230" y1="68" x2="254" y2="68" stroke="#fbbf24" stroke-width="1.2" opacity="0.6" class="wave-glide-2"/>
        <line x1="152" y1="73" x2="186" y2="73" stroke="rgba(226,232,240,0.35)" stroke-width="1" class="wave-glide-1"/>
        <!-- Brief white flash illumination synced with the 7s camera flash -->
        <rect x="130" y="18" width="150" height="62" fill="#ffffff" opacity="0">
          <animate attributeName="opacity" dur="7s" repeatCount="indefinite" keyTimes="0;0.44;0.46;0.52;1" values="0;0;0.55;0;0"/>
        </rect>
      </g>
      ${achieved ? celebrationOverlay(id, 'SHOOT COMPLETE') : ''}
    </svg>
  `;
}

function renderGardeningSvg(id, theme, pct, achieved) {
  const t = pct / 100;
  const plants = [
    { x: 152, base: 10, max: 32, type: 'flower', color: '#f472b6', delay: 'delay-1' },
    { x: 176, base: 12, max: 38, type: 'fruit',  color: '#ef4444', delay: 'delay-2' },
    { x: 200, base: 11, max: 42, type: 'flower', color: '#facc15', delay: 'delay-3' },
    { x: 224, base: 10, max: 36, type: 'fruit',  color: '#fb923c', delay: 'delay-4' },
    { x: 248, base: 9,  max: 30, type: 'flower', color: '#c084fc', delay: 'delay-1' }
  ];

  const plantsHtml = plants.map((p) => {
    const h = p.base + t * (p.max - p.base);
    const leafSpan = 4 + t * 6;
    const bloomR = 2.2 + t * 2.8;
    const crown = p.type === 'flower'
      ? `
        <circle cx="${(-bloomR * 0.7).toFixed(1)}" cy="${(-h - bloomR * 0.4).toFixed(1)}" r="${(bloomR * 0.65).toFixed(1)}" fill="${p.color}"/>
        <circle cx="${(bloomR * 0.7).toFixed(1)}" cy="${(-h - bloomR * 0.4).toFixed(1)}" r="${(bloomR * 0.65).toFixed(1)}" fill="${p.color}"/>
        <circle cx="0" cy="${(-h - bloomR * 0.9).toFixed(1)}" r="${(bloomR * 0.65).toFixed(1)}" fill="${p.color}"/>
        <circle cx="0" cy="${(-h + bloomR * 0.2).toFixed(1)}" r="${(bloomR * 0.65).toFixed(1)}" fill="${p.color}"/>
        <circle cx="0" cy="${(-h - bloomR * 0.3).toFixed(1)}" r="${(bloomR * 0.5).toFixed(1)}" fill="#fef08a"/>
      `
      : `
        <circle cx="-3.5" cy="${(-h * 0.75).toFixed(1)}" r="${(bloomR * 0.72).toFixed(1)}" fill="${p.color}" stroke="#7f1d1d" stroke-width="0.4"/>
        <circle cx="3.8" cy="${(-h * 0.92).toFixed(1)}" r="${(bloomR * 0.78).toFixed(1)}" fill="${p.color}" stroke="#7f1d1d" stroke-width="0.4"/>
      `;
    return `
      <g transform="translate(${p.x}, 72)">
        <g class="pendulum-drift ${p.delay}">
          <line x1="0" y1="0" x2="0" y2="${(-h).toFixed(1)}" stroke="#4ade80" stroke-width="2" stroke-linecap="round"/>
          <path d="M0 ${(-h * 0.45).toFixed(1)} Q ${(-leafSpan).toFixed(1)} ${(-h * 0.55).toFixed(1)}, ${(-leafSpan * 0.85).toFixed(1)} ${(-h * 0.65).toFixed(1)} Q ${(-leafSpan * 0.2).toFixed(1)} ${(-h * 0.62).toFixed(1)}, 0 ${(-h * 0.52).toFixed(1)}" fill="#22c55e"/>
          <path d="M0 ${(-h * 0.62).toFixed(1)} Q ${(leafSpan).toFixed(1)} ${(-h * 0.72).toFixed(1)}, ${(leafSpan * 0.85).toFixed(1)} ${(-h * 0.82).toFixed(1)} Q ${(leafSpan * 0.2).toFixed(1)} ${(-h * 0.78).toFixed(1)}, 0 ${(-h * 0.68).toFixed(1)}" fill="#22c55e"/>
          ${crown}
        </g>
      </g>
    `;
  }).join('');

  return `
    <svg viewBox="0 0 320 110" class="goal-svg" aria-hidden="true">
      ${machinedDefs(id, theme)}
      ${draftingHousing(id)}
      <!-- Multi-joint gardener watering 5 growing plants with blue water drops -->
      <g transform="translate(80, 56)" filter="url(#${id}_shadow)">
        <circle cx="0" cy="-16" r="4.5" fill="url(#${id}_steel)"/>
        <circle cx="0" cy="-16" r="1.5" fill="url(#${id}_jewel)"/>
        <line x1="0" y1="-11" x2="-2" y2="8" stroke="#d6dee6" stroke-width="2.8" stroke-linecap="round"/>
        <path d="M-2 8 L-7 17 L-8 26 M-2 8 L5 17 L6 26" fill="none" stroke="#d6dee6" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="-7" cy="17" r="1.5" fill="url(#${id}_brass)"/>
        <circle cx="5" cy="17" r="1.5" fill="url(#${id}_brass)"/>
        <circle cx="-2" cy="8" r="1.7" fill="url(#${id}_steel)"/>
        <path d="M0 -7 L13 -1 L24 -4" fill="none" stroke="url(#${id}_brass)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <animate attributeName="d" dur="2.2s" repeatCount="indefinite"
            values="M 0 -7 L 13 -1 L 24 -4; M 0 -7 L 14 -3 L 25 -1; M 0 -7 L 13 -1 L 24 -4" />
        </path>
        <circle cx="13" cy="-1" r="1.5" fill="url(#${id}_steel)"/>
        <circle cx="0" cy="-7" r="1.6" fill="url(#${id}_steel)"/>
        <!-- Watering can & blue water droplets -->
        <rect x="22" y="-10" width="14" height="10" fill="url(#${id}_steel)" stroke="#23282e" stroke-width="0.6"/>
        <line x1="36" y1="-6" x2="47" y2="-11" stroke="url(#${id}_brass)" stroke-width="2"/>
        <ellipse cx="52" cy="-5" rx="1.6" ry="2.4" fill="#38bdf8" class="coin-fall delay-1"/>
        <ellipse cx="57" cy="-2" rx="1.4" ry="2.2" fill="#60a5fa" class="coin-fall delay-2"/>
        <ellipse cx="62" cy="-4" rx="1.5" ry="2.3" fill="#0ea5e9" class="coin-fall delay-3"/>
      </g>
      <!-- Planter bed holding 5 growing flower & fruit plants -->
      <rect x="136" y="72" width="128" height="13" fill="url(#${id}_titanium)" stroke="url(#${id}_steel)" stroke-width="1" filter="url(#${id}_shadow)"/>
      ${plantsHtml}
      ${achieved ? celebrationOverlay(id, 'GARDEN THRIVING') : ''}
    </svg>
  `;
}

function renderVolunteeringSvg(id, theme, pct, achieved) {
  // Giver walks to 3 seated people individually (x=114, 186, 258) and hands each a gift
  const kt = '0;0.14;0.24;0.42;0.52;0.70;0.80;0.94;1';
  const dur = '9s';
  const seatedPerson = (sx, giftVals) => `
    <g transform="translate(${sx}, 58)" filter="url(#${id}_shadow)">
      <!-- Chair / bench -->
      <rect x="-8" y="12" width="16" height="3" fill="url(#${id}_titanium)" stroke="url(#${id}_steel)" stroke-width="0.6"/>
      <line x1="-6" y1="15" x2="-6" y2="26" stroke="#68717a" stroke-width="1.5"/>
      <line x1="6" y1="15" x2="6" y2="26" stroke="#68717a" stroke-width="1.5"/>
      <!-- Multi-joint seated figure -->
      <circle cx="0" cy="-14" r="4" fill="url(#${id}_steel)"/>
      <circle cx="0" cy="-14" r="1.3" fill="url(#${id}_jewel)"/>
      <line x1="0" y1="-9" x2="0" y2="10" stroke="#d6dee6" stroke-width="2.6" stroke-linecap="round"/>
      <!-- Seated legs (hip -> knee forward -> shin down to ground) -->
      <path d="M0 10 L-9 12 L-10 26" fill="none" stroke="#d6dee6" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="-9" cy="12" r="1.4" fill="url(#${id}_brass)"/>
      <circle cx="0" cy="10" r="1.5" fill="url(#${id}_steel)"/>
      <!-- Seated receiving arm -->
      <path d="M0 -5 L-8 2 L-13 4" fill="none" stroke="url(#${id}_brass)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="-8" cy="2" r="1.3" fill="url(#${id}_steel)"/>
      <!-- Received gift box (appears once the giver reaches this person) -->
      <g transform="translate(-16, -2)" opacity="0">
        <animate attributeName="opacity" dur="${dur}" repeatCount="indefinite" calcMode="discrete" keyTimes="${kt}" values="${giftVals}"/>
        <rect x="0" y="0" width="9" height="8" fill="url(#${id}_brass)" stroke="#1b2025" stroke-width="0.6"/>
        <line x1="4.5" y1="0" x2="4.5" y2="8" stroke="#eef2f6" stroke-width="1"/>
        <line x1="0" y1="4" x2="9" y2="4" stroke="#eef2f6" stroke-width="1"/>
      </g>
    </g>
  `;

  return `
    <svg viewBox="0 0 320 110" class="goal-svg" aria-hidden="true">
      ${machinedDefs(id, theme)}
      ${draftingHousing(id)}
      <line x1="30" y1="84" x2="290" y2="84" stroke="#3a424b" stroke-width="1.3"/>
      <!-- Three people sitting down separately -->
      ${seatedPerson(116, '0;0;1;1;1;1;1;1;0')}
      ${seatedPerson(188, '0;0;0;0;1;1;1;1;0')}
      ${seatedPerson(260, '0;0;0;0;0;0;1;1;0')}
      <!-- Multi-joint walking giver visiting each seated person one by one -->
      <g transform="translate(46, 38)" filter="url(#${id}_shadow)">
        <animateTransform attributeName="transform" type="translate" dur="${dur}" repeatCount="indefinite" keyTimes="${kt}"
          values="46,38; 86,38; 86,38; 158,38; 158,38; 230,38; 230,38; 230,38; 46,38" />
        <g class="sneak-body">
          <circle cx="0" cy="4" r="4" fill="url(#${id}_steel)"/>
          <circle cx="0" cy="4" r="1.4" fill="url(#${id}_jewel)"/>
          <line x1="0" y1="8" x2="0" y2="25" stroke="#d6dee6" stroke-width="2.6" stroke-linecap="round"/>
          <!-- Articulated walking legs (thigh -> knee -> shin -> foot) -->
          <g transform="translate(0, 25)">
            <g class="sneak-leg-a">
              <line x1="0" y1="0" x2="0" y2="10" stroke="#d6dee6" stroke-width="2.1" stroke-linecap="round"/>
              <g transform="translate(0, 10)">
                <g class="sneak-knee-a">
                  <line x1="0" y1="0" x2="0" y2="10" stroke="#dfb973" stroke-width="1.9" stroke-linecap="round"/>
                  <line x1="0" y1="10" x2="3.5" y2="10" stroke="#eef2f6" stroke-width="1.8" stroke-linecap="round"/>
                </g>
                <circle cx="0" cy="0" r="1.4" fill="#dfb973"/>
              </g>
            </g>
            <g class="sneak-leg-b">
              <line x1="0" y1="0" x2="0" y2="10" stroke="#89939d" stroke-width="2.1" stroke-linecap="round"/>
              <g transform="translate(0, 10)">
                <g class="sneak-knee-b">
                  <line x1="0" y1="0" x2="0" y2="10" stroke="#aeb8c2" stroke-width="1.9" stroke-linecap="round"/>
                  <line x1="0" y1="10" x2="3.5" y2="10" stroke="#aeb8c2" stroke-width="1.8" stroke-linecap="round"/>
                </g>
                <circle cx="0" cy="0" r="1.4" fill="#aeb8c2"/>
              </g>
            </g>
          </g>
          <!-- 2-segment arm carrying gift box -->
          <path d="M0 12 L8 17 L15 15" fill="none" stroke="url(#${id}_brass)" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="8" cy="17" r="1.4" fill="url(#${id}_steel)"/>
          <circle cx="0" cy="12" r="1.5" fill="url(#${id}_steel)"/>
          <!-- Carried gift box -->
          <rect x="13" y="10" width="9" height="8" fill="url(#${id}_brass)" stroke="#1b2025" stroke-width="0.6"/>
          <line x1="17.5" y1="10" x2="17.5" y2="18" stroke="#eef2f6" stroke-width="1"/>
        </g>
      </g>
      ${achieved ? celebrationOverlay(id, 'IMPACT DELIVERED') : ''}
    </svg>
  `;
}
