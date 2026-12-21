import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Circle, Layers } from 'lucide-react';
import { LUMEN_SCREENS } from '../data/roadmapData';
import RichText from './RichText';

export default function TimelineOverview({
  phases,
  completedIds,
  onSelectPhase,
  onHighlightScreens,
  highlightedScreens,
}) {
  const getPhaseProgress = (phase) => {
    const done = phase.tasks.filter((t) => completedIds.includes(t.id)).length;
    const total = phase.tasks.length;
    return { done, total, pct: total ? Math.round((done / total) * 100) : 0 };
  };

  const trackBars = [
    {
      id: 'phase-1',
      label: 'Phase 1 · QML Basics',
      sub: 'Watch & build Shell + Home',
      gridClass: 'md:col-start-1 md:col-span-4',
      accent: 'border-[#22C55E]/70 bg-[#0D130F]',
      barColor: 'bg-[#22C55E]',
      phaseIndex: 0,
    },
    {
      id: 'build-screens',
      label: 'Build Lumen Screens 2–5',
      sub: 'Trip Cost + OBD Lookup UI',
      gridClass: 'md:col-start-5 md:col-span-5',
      accent: 'border-[#333333] bg-[#111111]',
      barColor: 'bg-[#525252]',
      isBuildLane: true,
      screens: ['trip-ok', 'trip-over', 'obd-found', 'obd-error'],
    },
    {
      id: 'phase-2',
      label: 'Phase 2 · Parallel Habits',
      sub: 'Best Practices #5 & #6 alongside UI',
      gridClass: 'md:col-start-5 md:col-span-5',
      accent: 'border-[#22C55E]/70 bg-[#0D130F]',
      barColor: 'bg-[#22C55E]',
      phaseIndex: 1,
      parallel: true,
    },
    {
      id: 'phase-3',
      label: 'Phase 3 · Pure C++ Wire-up',
      sub: 'After UI works cleanly',
      gridClass: 'md:col-start-10 md:col-span-3',
      accent: 'border-[#22C55E]/70 bg-[#0D130F]',
      barColor: 'bg-[#22C55E]',
      phaseIndex: 2,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Intro Band */}
      <div className="rounded-md border border-[#222222] bg-[#0A0A0A] p-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <div className="mb-2 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#22C55E]">
              <span className="h-1.5 w-1.5 bg-[#22C55E]" />
              Build-As-You-Learn Execution Map
            </div>
            <h2 className="text-lg font-semibold tracking-tight text-white sm:text-xl">
              Learn only the exact Qt 6 concept you need for the next Lumen screen.
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[#8A8A8A]">
              Phase 1 lays down the matte <code className="mono-chip">#000000</code> shell.
              Phase 2 runs <span className="text-[#D4D4D4]">in parallel</span> while you build
              Screens 2–5 so you catch scoping and null-handling bugs live. Phase 3 moves math
              and the OBD-II fault map into C++ only after every UI screen works.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onSelectPhase('phase-1')}
            className="inline-flex shrink-0 items-center gap-2 rounded-sm border border-[#22C55E] bg-[#22C55E] px-3.5 py-2 text-xs font-semibold text-black transition-colors hover:bg-[#16A34A] hover:border-[#16A34A]"
          >
            Start Phase 1
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Visual Parallel Overlap Diagram */}
      <section className="rounded-md border border-[#222222] bg-[#0A0A0A] p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-white">
            Execution Flow &amp; Parallel Overlap
          </h3>
          <span className="font-mono text-[11px] text-[#8A8A8A]">
            Click any lane to jump or preview mapped screens
          </span>
        </div>

        {/* Column Stage Headers (Desktop) */}
        <div className="mb-2 hidden grid-cols-12 gap-2 border-b border-[#222222] pb-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#8A8A8A] md:grid">
          <div className="col-span-4">Stage 01 · Screen 1 (Home)</div>
          <div className="col-span-5 border-l border-[#222222] pl-2.5 text-[#22C55E]">
            Stage 02 · Screens 2–5 (Parallel Track)
          </div>
          <div className="col-span-3 border-l border-[#222222] pl-2.5">
            Stage 03 · C++ Integration
          </div>
        </div>

        {/* Visual Lanes */}
        <div className="space-y-2.5">
          {/* Lane 1: Sequential Phase 1 -> UI Screens 2-5 -> Phase 3 */}
          <div className="grid grid-cols-1 gap-2.5 md:grid-cols-12">
            <button
              type="button"
              onClick={() => onSelectPhase('phase-1')}
              onMouseEnter={() => onHighlightScreens(phases[0].screensMapped)}
              className="group rounded-sm border border-[#22C55E]/60 bg-[#0D130F] p-3 text-left transition-colors hover:border-[#22C55E] md:col-span-4"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#22C55E]">
                  Phase 1
                </span>
                <span className="font-mono text-[10px] text-[#8A8A8A]">
                  {getPhaseProgress(phases[0]).done}/{getPhaseProgress(phases[0]).total}
                </span>
              </div>
              <p className="mt-1 text-xs font-semibold text-white">
                QML Basics + Home Shell
              </p>
              <p className="mt-0.5 font-mono text-[10px] text-[#8A8A8A]">
                HeaderBrand.qml · BottomNav.qml
              </p>
            </button>

            <button
              type="button"
              onClick={() => onHighlightScreens(trackBars[1].screens)}
              onMouseEnter={() => onHighlightScreens(trackBars[1].screens)}
              className="rounded-sm border border-dashed border-[#333333] bg-[#111111] p-3 text-left transition-colors hover:border-[#555555] md:col-span-5"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#D4D4D4]">
                  Active UI Build
                </span>
                <span className="font-mono text-[10px] text-[#8A8A8A]">
                  Screens 2–5
                </span>
              </div>
              <p className="mt-1 text-xs font-semibold text-white">
                Trip Cost (Within/Over) + OBD Lookup (Found/Error)
              </p>
              <p className="mt-0.5 font-mono text-[10px] text-[#8A8A8A]">
                Mockup interactions + demo buttons
              </p>
            </button>

            <button
              type="button"
              onClick={() => onSelectPhase('phase-3')}
              onMouseEnter={() => onHighlightScreens(phases[2].screensMapped)}
              className="group rounded-sm border border-[#222222] bg-[#111111] p-3 text-left transition-colors hover:border-[#22C55E]/70 md:col-span-3"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#22C55E]">
                  Phase 3
                </span>
                <span className="font-mono text-[10px] text-[#8A8A8A]">
                  {getPhaseProgress(phases[2]).done}/{getPhaseProgress(phases[2]).total}
                </span>
              </div>
              <p className="mt-1 text-xs font-semibold text-white">
                Pure C++ Wire-up
              </p>
              <p className="mt-0.5 font-mono text-[10px] text-[#8A8A8A]">
                TripCalculator · ObdDatabase
              </p>
            </button>
          </div>

          {/* Lane 2: Parallel Overlap Track for Phase 2 */}
          <div className="grid grid-cols-1 gap-2.5 md:grid-cols-12">
            <div className="hidden items-center justify-end pr-2 font-mono text-[10px] text-[#525252] md:col-span-4 md:flex">
              <span>Parallel track begins here ──▶</span>
            </div>

            <button
              type="button"
              onClick={() => onSelectPhase('phase-2')}
              onMouseEnter={() => onHighlightScreens(phases[1].screensMapped)}
              className="rounded-sm border border-[#22C55E]/60 bg-[#0D130F] p-3 text-left transition-colors hover:border-[#22C55E] md:col-span-5"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[#22C55E]">
                  <span className="h-1.5 w-1.5 bg-[#22C55E]" />
                  Phase 2 · Watch Alongside Stage 02
                </span>
                <span className="font-mono text-[10px] text-[#8A8A8A]">
                  {getPhaseProgress(phases[1]).done}/{getPhaseProgress(phases[1]).total}
                </span>
              </div>
              <p className="mt-1 text-xs font-semibold text-white">
                Best Practice #5 (Qualified Access) + #6 (Safe JS in QML)
              </p>
              <p className="mt-0.5 font-mono text-[10px] text-[#8A8A8A]">
                Fix scoping &amp; empty/P9999 guards while writing Screens 2–5
              </p>
            </button>

            <div className="hidden items-center pl-2 font-mono text-[10px] text-[#525252] md:col-span-3 md:flex">
              <span>──▶ UI works before C++</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3 Phase Summary Cards */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        {phases.map((phase) => {
          const { done, total, pct } = getPhaseProgress(phase);
          const isComplete = done === total && total > 0;
          return (
            <motion.button
              key={phase.id}
              type="button"
              whileHover={{ y: -1 }}
              transition={{ duration: 0.15 }}
              onClick={() => onSelectPhase(phase.id)}
              onMouseEnter={() => onHighlightScreens(phase.screensMapped)}
              className="group flex flex-col justify-between rounded-md border border-[#222222] bg-[#0A0A0A] p-4 text-left transition-colors hover:border-[#22C55E]/60"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#22C55E]">
                    {phase.timingBadge}
                  </span>
                  {isComplete ? (
                    <CheckCircle2 className="h-4 w-4 text-[#22C55E]" />
                  ) : (
                    <Circle className="h-3.5 w-3.5 text-[#333333]" />
                  )}
                </div>

                <h3 className="mt-2 text-sm font-semibold text-white group-hover:text-[#22C55E]">
                  {phase.shortTitle}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#8A8A8A]">
                  <RichText text={phase.timelineNote} />
                </p>

                <div className="mt-3 flex flex-wrap gap-1">
                  {phase.videos.map((v) => (
                    <span
                      key={v.id}
                      className="rounded-sm border border-[#222222] bg-[#111111] px-1.5 py-0.5 font-mono text-[10px] text-[#8A8A8A]"
                    >
                      {v.id}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-[#181818]">
                <div className="mb-1.5 flex items-center justify-between font-mono text-[11px]">
                  <span className="text-[#8A8A8A]">
                    {done}/{total} tasks
                  </span>
                  <span className={isComplete ? 'text-[#22C55E]' : 'text-white'}>
                    {pct}%
                  </span>
                </div>
                <div className="h-[2px] w-full overflow-hidden bg-[#1A1A1A]">
                  <motion.div
                    className="h-full bg-[#22C55E]"
                    initial={false}
                    animate={{ width: `${pct}%` }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Quick Screen-to-Phase Matrix */}
      <section className="rounded-md border border-[#222222] bg-[#0A0A0A] p-4 sm:p-5">
        <div className="mb-3 flex items-center gap-2">
          <Layers className="h-3.5 w-3.5 text-[#22C55E]" />
          <h3 className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-white">
            Lumen Screen Mapping
          </h3>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
          {LUMEN_SCREENS.map((screen, index) => {
            const isHighlighted = highlightedScreens?.includes(screen.id);
            const isError = screen.id === 'trip-over' || screen.id === 'obd-error';
            return (
              <button
                key={screen.id}
                type="button"
                onClick={() => onHighlightScreens([screen.id])}
                className={`rounded-sm border p-2.5 text-left transition-colors ${
                  index === LUMEN_SCREENS.length - 1 ? 'col-span-2 sm:col-span-1' : ''
                } ${
                  isHighlighted
                    ? isError
                      ? 'border-[#EF4444]/60 bg-[#140B0B]'
                      : 'border-[#22C55E]/70 bg-[#0D130F]'
                    : 'border-[#222222] bg-[#111111] hover:border-[#333333]'
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="font-mono text-[10px] font-medium text-white">
                    {screen.shortLabel}
                  </span>
                  <span
                    className={`h-1.5 w-1.5 ${
                      isError ? 'bg-[#EF4444]' : 'bg-[#22C55E]'
                    }`}
                  />
                </div>
                <p className="mt-1 font-mono text-[10px] text-[#8A8A8A]">
                  {screen.tag}
                </p>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}

