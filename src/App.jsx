import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PHASES, ALL_TASKS } from './data/roadmapData';
import TopBar from './components/TopBar';
import TimelineOverview from './components/TimelineOverview';
import PhaseView from './components/PhaseView';
import LumenPreviewWidget from './components/LumenPreviewWidget';
import Toast from './components/Toast';

const STORAGE_KEYS = {
  completed: 'lumen_qml_roadmap_completed_v1',
  notes: 'lumen_qml_roadmap_notes_v1',
};

const TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'phase-1', label: 'Phase 1: Start Here' },
  { id: 'phase-2', label: 'Phase 2: Parallel Habits' },
  { id: 'phase-3', label: 'Phase 3: C++ Wire-up' },
];

function loadJson(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState('overview');
  const [completedIds, setCompletedIds] = useState(() =>
    loadJson(STORAGE_KEYS.completed, [])
  );
  const [notes, setNotes] = useState(() => loadJson(STORAGE_KEYS.notes, {}));
  const [hideCompleted, setHideCompleted] = useState(false);

  const [activeScreen, setActiveScreen] = useState('home');
  const [highlightedScreens, setHighlightedScreens] = useState(['home']);
  const [previewContext, setPreviewContext] = useState(
    'Phase 1 maps to Screen 1 — Home'
  );

  const [toast, setToast] = useState(null);
  const [pulseKey, setPulseKey] = useState(0);
  const toastTimerRef = useRef(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.completed,
        JSON.stringify(completedIds)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [completedIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.notes, JSON.stringify(notes));
    } catch {
      // Ignore storage quota errors
    }
  }, [notes]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showToast = useCallback((message, variant = 'complete', meta = '') => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast({ id: Date.now(), message, variant, meta });
    toastTimerRef.current = setTimeout(() => setToast(null), 2400);
  }, []);

  const handleSelectTab = (tabId) => {
    setActiveTab(tabId);
    const phase = PHASES.find((p) => p.id === tabId);
    if (phase) {
      setHighlightedScreens(phase.screensMapped);
      setActiveScreen(phase.screensMapped[0]);
      setPreviewContext(`Phase ${phase.number} · ${phase.screensMapped.length} mapped screen(s)`);
    } else {
      setHighlightedScreens(['home']);
      setActiveScreen('home');
      setPreviewContext('Overview · click any lane or screen to inspect');
    }
  };

  const handleToggleTask = (task) => {
    setCompletedIds((prev) => {
      const exists = prev.includes(task.id);
      const next = exists
        ? prev.filter((id) => id !== task.id)
        : [...prev, task.id];

      if (!exists) {
        setPulseKey((k) => k + 1);
        showToast(
          `Milestone #${String(task.id).padStart(2, '0')} complete`,
          'complete',
          `${next.length}/${ALL_TASKS.length}`
        );
      } else {
        showToast(
          `Milestone #${String(task.id).padStart(2, '0')} unchecked`,
          'info',
          `${next.length}/${ALL_TASKS.length}`
        );
      }
      return next;
    });
  };

  const handleReset = () => {
    setCompletedIds([]);
    setNotes({});
    setPulseKey((k) => k + 1);
    showToast('Progress and notes cleared', 'reset', `0/${ALL_TASKS.length}`);
  };

  const handleChangeNote = (phaseId, value) => {
    setNotes((prev) => ({ ...prev, [phaseId]: value }));
  };

  const handleHighlightScreens = (screenIds, label) => {
    if (!screenIds || screenIds.length === 0) return;
    setHighlightedScreens(screenIds);
    setActiveScreen(screenIds[0]);
    if (label) {
      setPreviewContext(label);
    } else {
      setPreviewContext(`Showing ${screenIds.length} mapped screen(s)`);
    }
  };

  const handlePreviewTaskScreens = (task) => {
    if (!task.screens || task.screens.length === 0) return;
    setHighlightedScreens(task.screens);
    setActiveScreen(task.screens[0]);
    setPreviewContext(`Task #${String(task.id).padStart(2, '0')} (${task.tag})`);
  };

  const currentPhase = PHASES.find((p) => p.id === activeTab);

  const getTabCount = (tabId) => {
    const phase = PHASES.find((p) => p.id === tabId);
    if (!phase) return null;
    const done = phase.tasks.filter((t) => completedIds.includes(t.id)).length;
    return `${done}/${phase.tasks.length}`;
  };

  return (
    <div className="min-h-screen bg-[#000000] text-white">
      <TopBar
        completedCount={completedIds.length}
        totalCount={ALL_TASKS.length}
        onReset={handleReset}
        pulseKey={pulseKey}
      />

      {/* Sticky Navigation Tabs Bar */}
      <nav
        aria-label="Roadmap navigation"
        className="border-b border-[#222222] bg-[#000000]"
      >
        <div className="no-scrollbar mx-auto flex max-w-[1380px] overflow-x-auto px-4 sm:px-6">
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            const count = getTabCount(tab.id);
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleSelectTab(tab.id)}
                className={`relative flex shrink-0 items-center gap-2 whitespace-nowrap px-3.5 py-3 text-xs font-medium transition-colors sm:px-4 sm:text-[13px] ${
                  isActive
                    ? 'text-white'
                    : 'text-[#8A8A8A] hover:text-[#D4D4D4]'
                }`}
              >
                <span>{tab.label}</span>
                {count && (
                  <span
                    className={`rounded-sm border px-1.5 py-0.5 font-mono text-[10px] ${
                      isActive
                        ? 'border-[#22C55E]/50 bg-[#0D1610] text-[#22C55E]'
                        : 'border-[#222222] bg-[#0A0A0A] text-[#737373]'
                    }`}
                  >
                    {count}
                  </span>
                )}
                {isActive && (
                  <motion.span
                    layoutId="activeTabUnderline"
                    transition={{ type: 'spring', stiffness: 520, damping: 40 }}
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#22C55E]"
                  />
                )}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Main Split Workspace */}
      <main className="mx-auto max-w-[1380px] px-4 py-6 sm:px-6 sm:py-7">
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          {/* Left: Roadmap Content */}
          <div className="lg:col-span-8 xl:col-span-9">
            <AnimatePresence mode="wait" initial={false}>
              {activeTab === 'overview' ? (
                <motion.div
                  key="overview"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                >
                  <TimelineOverview
                    phases={PHASES}
                    completedIds={completedIds}
                    onSelectPhase={handleSelectTab}
                    onHighlightScreens={handleHighlightScreens}
                    highlightedScreens={highlightedScreens}
                  />
                </motion.div>
              ) : (
                <motion.div
                  key={currentPhase.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                >
                  <PhaseView
                    phase={currentPhase}
                    completedIds={completedIds}
                    onToggleTask={handleToggleTask}
                    note={notes[currentPhase.id] || ''}
                    onChangeNote={(val) => handleChangeNote(currentPhase.id, val)}
                    onPreviewTaskScreens={handlePreviewTaskScreens}
                    hideCompleted={hideCompleted}
                    onToggleHideCompleted={() => setHideCompleted((v) => !v)}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right: Sticky Lumen App Preview */}
          <div className="lg:sticky lg:top-[84px] lg:col-span-4 xl:col-span-3">
            <LumenPreviewWidget
              activeScreen={activeScreen}
              onSelectScreen={(screenId) => {
                setActiveScreen(screenId);
                setPreviewContext(`Manual preview · ${screenId}`);
              }}
              highlightedScreens={highlightedScreens}
              contextLabel={previewContext}
            />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-8 border-t border-[#181818] bg-[#000000]">
        <div className="mx-auto flex max-w-[1380px] flex-wrap items-center justify-between gap-2 px-4 py-4 font-mono text-[10px] text-[#666666] sm:px-6">
          <span>
            Lum<span className="text-[#22C55E]">e</span>n · QML &amp; Qt 6
            Build-as-You-Learn Roadmap
          </span>
          <span>Offline localStorage persistence · Matte Dark Edition</span>
        </div>
      </footer>

      <Toast toast={toast} />
    </div>
  );
}

