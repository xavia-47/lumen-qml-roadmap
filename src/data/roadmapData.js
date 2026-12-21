export function timestampToSeconds(timeStr) {
  const parts = timeStr.split(':').map(Number);
  if (parts.length === 2) {
    return parts[0] * 60 + parts[1];
  }
  if (parts.length === 3) {
    return parts[0] * 3600 + parts[1] * 60 + parts[2];
  }
  return 0;
}

export function buildYoutubeUrl(videoId, timeStr) {
  const base = `https://www.youtube.com/watch?v=${videoId}`;
  if (!timeStr) return base;
  const seconds = timestampToSeconds(timeStr);
  return `${base}&t=${seconds}s`;
}

export function buildThumbnailUrl(videoId) {
  return `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
}

export const LUMEN_SCREENS = [
  {
    id: 'home',
    shortLabel: 'Home',
    label: 'Screen 1 — Home',
    tag: 'QML Shell',
    description: 'Brand header, matte #000000 canvas, two entry cards, and BottomNav.',
  },
  {
    id: 'trip-ok',
    shortLabel: 'Trip ✓',
    label: 'Screen 2 — Trip Cost (Within)',
    tag: 'Within Budget',
    description: 'Route & Distance, Fuel & Budget inputs, green Trip Summary state.',
  },
  {
    id: 'trip-over',
    shortLabel: 'Trip !',
    label: 'Screen 3 — Trip Cost (Over)',
    tag: 'Over Budget',
    description: 'Same calculator with budget exceeded — red status indicator.',
  },
  {
    id: 'obd-found',
    shortLabel: 'OBD ✓',
    label: 'Screen 4 — OBD Lookup (Found)',
    tag: 'P0300',
    description: 'Search input, 4 demo chips, green diagnostic fault result card.',
  },
  {
    id: 'obd-error',
    shortLabel: 'OBD ✕',
    label: 'Screen 5 — OBD Lookup (Error)',
    tag: 'P9999',
    description: 'Graceful not-found handling with red error state — zero crashes.',
  },
];

export const OBD_DEMO_CODES = {
  P0300: {
    code: 'P0300',
    found: true,
    severity: 'High',
    title: 'Random / Multiple Cylinder Misfire',
    causes: 'Worn spark plugs, ignition coils, vacuum leak, low fuel pressure.',
    action: 'Reduce load, inspect ignition system and live misfire counters.',
  },
  P0420: {
    code: 'P0420',
    found: true,
    severity: 'Moderate',
    title: 'Catalyst System Efficiency Below Threshold',
    causes: 'Aging catalytic converter, exhaust leak, faulty downstream O2 sensor.',
    action: 'Verify O2 sensor waveforms before replacing the catalyst.',
  },
  P0171: {
    code: 'P0171',
    found: true,
    severity: 'Moderate',
    title: 'System Too Lean (Bank 1)',
    causes: 'Intake vacuum leak, dirty MAF sensor, weak fuel pump.',
    action: 'Smoke-test intake hoses and inspect short/long-term fuel trims.',
  },
  P0128: {
    code: 'P0128',
    found: true,
    severity: 'Low',
    title: 'Coolant Thermostat Below Regulating Temp',
    causes: 'Stuck-open thermostat, inaccurate ECT sensor, low coolant level.',
    action: 'Confirm coolant level and warm-up temperature curve.',
  },
  P9999: {
    code: 'P9999',
    found: false,
    severity: 'Not Found',
    title: 'Unknown Diagnostic Trouble Code',
    causes: 'Code is not in Lumen’s offline OBD-II map.',
    action: 'Double-check the 5-character code (e.g. P0300, P0420, P0171).',
  },
};

export const PHASES = [
  {
    id: 'phase-1',
    number: 1,
    tabLabel: 'Phase 1: Start Here',
    shortTitle: 'Start Here',
    title: 'Phase 1 — Start Here (QML Basics)',
    timingBadge: 'Step 01 · Build First',
    summary:
      'Get comfortable with QtQuick layout primitives, anchoring, and reusable components by building the matte #000000 Lumen shell and Home screen immediately.',
    screensMapped: ['home'],
    timelineNote: 'Foundation before Screens 2–5',
    videos: [
      {
        id: 'eP0l0Px8OJM',
        title: 'Qt 6 For Beginners #7 – Introduction to QtQuick & QML',
        channel: 'Misha dev Diary',
        timestamps: [
          { time: '0:51', label: 'QML' },
          { time: '2:24', label: 'QtQuick' },
          { time: '8:58', label: 'Overview' },
          { time: '17:51', label: 'First GUI' },
        ],
        pauseAndBuild:
          'Pause at 17:51 right after the first GUI window compiles. Swap the sample rectangle for your #000000 window, HeaderBrand.qml, BottomNav.qml, and Home cards before moving on.',
        lumenLink:
          'Build `#000000` canvas, `HeaderBrand.qml` (logo + green motto), `BottomNav.qml` (`Trip Cost` | `OBD Lookup`), Home cards + `Get Started` button.',
      },
    ],
    tasks: [
      {
        id: 1,
        text: 'Create a Qt 6 Quick project and set window background to `#000000`.',
        tag: 'Setup',
        screens: ['home'],
      },
      {
        id: 2,
        text: 'Build `HeaderBrand.qml` with the Lumen logo, green motto, and subtitle.',
        tag: 'Component',
        screens: ['home'],
      },
      {
        id: 3,
        text: 'Build `BottomNav.qml` with two tabs: Trip Cost and OBD Lookup.',
        tag: 'Navigation',
        screens: ['home', 'trip-ok', 'obd-found'],
      },
      {
        id: 4,
        text: 'Build the Home screen cards ("Trip & Budget Calculator" & "OBD-II Fault Lookup") + Get Started button.',
        tag: 'Screen 1',
        screens: ['home'],
      },
    ],
  },
  {
    id: 'phase-2',
    number: 2,
    tabLabel: 'Phase 2: Parallel Habits',
    shortTitle: 'Parallel Habits',
    title: 'Phase 2 — Watch in Parallel (While Building Screens 2–5)',
    timingBadge: 'Step 02 · Parallel Track',
    summary:
      'Watch these two short Qt Group best-practice videos alongside coding Trip Cost and OBD Lookup so your QML stays bug-free, explicitly scoped, and safe against empty inputs.',
    screensMapped: ['trip-ok', 'trip-over', 'obd-found', 'obd-error'],
    timelineNote: 'Runs alongside building Screens 2–5',
    videos: [
      {
        id: 'GocuxnGQb9o',
        title: 'Unqualified Access Will Break Your QML Code | QML Best Practice #5',
        channel: 'Qt Group',
        timestamps: [
          { time: '0:00', label: 'Intro' },
          { time: '2:24', label: 'Root scope' },
          { time: '6:00', label: 'Parent keyword' },
        ],
        pauseAndBuild:
          'Pause at 6:00 and audit your Trip Cost screen: replace every bare property lookup with explicit root or component `id` references so nested layouts never silently fail.',
        lumenLink:
          'Prevents broken lookups when Trip Summary reads inputs from Fuel & Budget (`id: fuelEconomyInput.text`).',
      },
      {
        id: '1RBMGt_Eo_I',
        title: 'JavaScript in QML: Start Using It Right | QML Best Practice #6',
        channel: 'Qt Group',
        timestamps: [
          { time: '1:27', label: 'Types' },
          { time: '3:28', label: '`let` vs `var`' },
          { time: '5:20', label: '`??` & `?.`' },
        ],
        pauseAndBuild:
          'Pause at 5:20 while wiring OBD Lookup. Guard missing fault codes (`P9999`) and blank budget fields using `??` and `?.` instead of nested null checks.',
        lumenLink:
          'Keeps temporary trip formulas clean and handles empty budgets / missing OBD codes (`P9999`) without crashing.',
      },
    ],
    tasks: [
      {
        id: 5,
        text: 'Build Trip Cost screen: Route & Distance, Fuel & Budget, Round-trip checkbox.',
        tag: 'Screen 2',
        screens: ['trip-ok'],
      },
      {
        id: 6,
        text: 'Show red/green budget status in Trip Summary (Over budget vs Within budget).',
        tag: 'Screen 2–3',
        screens: ['trip-ok', 'trip-over'],
      },
      {
        id: 7,
        text: 'Build OBD Lookup screen: Search box + Result card (green for `P0300`, red for `P9999`).',
        tag: 'Screen 4–5',
        screens: ['obd-found', 'obd-error'],
      },
      {
        id: 8,
        text: 'Add the 4 clickable demo buttons (`P0420`, `P0171`, `P0128`, `P9999`) using explicit `id`s.',
        tag: 'Interaction',
        screens: ['obd-found', 'obd-error'],
      },
    ],
  },
  {
    id: 'phase-3',
    number: 3,
    tabLabel: 'Phase 3: C++ Wire-up',
    shortTitle: 'C++ Wire-up',
    title: 'Phase 3 — After UI Works (Pure C++ Wire-up)',
    timingBadge: 'Step 03 · Backend Logic',
    summary:
      'Once all 5 screens render and interact cleanly, migrate calculations and the offline DTC dictionary into focused C++ classes so QML remains a thin, reactive display layer.',
    screensMapped: ['home', 'trip-ok', 'trip-over', 'obd-found', 'obd-error'],
    timelineNote: 'Starts only after all 5 UI screens work',
    videos: [
      {
        id: 'YP6_dWqa-AM',
        title: 'Qt 6 (part #8) – Full QML and C++ Integration Tutorial',
        channel: 'Misha dev Diary',
        timestamps: [
          { time: '32:00', label: 'Context Properties' },
          { time: '42:24', label: 'Singletons' },
          { time: '58:46', label: 'Instantiable QML Type' },
        ],
        pauseAndBuild:
          'Pick either Singleton (42:24) for `ObdDatabase` or Instantiable Type (58:46) for `TripCalculator`. Expose clean `Q_PROPERTY` / `Q_INVOKABLE` APIs and delete inline JS math from QML.',
        lumenLink:
          'Move fuel-cost math and offline OBD-II fault code map into C++ so QML only displays results.',
      },
      {
        id: 'l-0f4bvMUto',
        title: 'QML/C++ Architecture Best Practices & Tips',
        channel: 'Qt Group',
        timestamps: [],
        pauseAndBuild:
          'Review after your first C++ class compiles. Verify QML holds zero business logic and emits signals cleanly so real data sources can plug in later with minimal refactors.',
        lumenLink:
          'Clean separation before adding real distance APIs, SQLite/JSON DTC storage, or future OBD-II hardware data.',
      },
    ],
    tasks: [
      {
        id: 9,
        text: 'Create one C++ class `TripCalculator` and expose it to QML.',
        tag: 'C++ Core',
        screens: ['trip-ok', 'trip-over'],
      },
      {
        id: 10,
        text: 'Create one C++ lookup class `ObdDatabase` returning code, severity, causes, and action.',
        tag: 'C++ Data',
        screens: ['obd-found', 'obd-error'],
      },
      {
        id: 11,
        text: 'Fix default fuel economy in mockup (use realistic `10.0 km/L`, not `1.0 km/L`).',
        tag: 'Bugfix',
        screens: ['trip-ok', 'trip-over'],
      },
      {
        id: 12,
        text: 'Test every screen: Home → Trip Cost (within & over budget) → OBD Lookup (found & not found).',
        tag: 'QA Pass',
        screens: ['home', 'trip-ok', 'trip-over', 'obd-found', 'obd-error'],
      },
    ],
  },
];

export const ALL_TASKS = PHASES.flatMap((phase) =>
  phase.tasks.map((task) => ({ ...task, phaseId: phase.id, phaseNumber: phase.number }))
);

