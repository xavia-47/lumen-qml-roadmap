import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw } from 'lucide-react';

export default function TopBar({
  completedCount,
  totalCount,
  onReset,
  pulseKey,
}) {
  const [confirmReset, setConfirmReset] = useState(false);

  const percent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
  const radius = 14;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percent / 100) * circumference;

  useEffect(() => {
    if (!confirmReset) return;
    const timer = setTimeout(() => setConfirmReset(false), 4500);
    return () => clearTimeout(timer);
  }, [confirmReset]);

  const handleResetClick = () => {
    if (!confirmReset) {
      setConfirmReset(true);
      return;
    }
    onReset();
    setConfirmReset(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#222222] bg-[#000000]">
      <div className="mx-auto flex max-w-[1380px] flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        {/* Brand Wordmark + Motto */}
        <div className="flex items-center gap-4">
          <div className="flex items-baseline gap-2.5">
            <h1 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
              Lum<span className="text-[#22C55E]">e</span>n
            </h1>
            <span className="hidden h-3.5 w-px bg-[#222222] sm:inline-block" />
            <span className="hidden font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-[#8A8A8A] sm:inline-block">
              Light upon the unseen
            </span>
          </div>
          <span className="hidden rounded border border-[#222222] bg-[#0A0A0A] px-2 py-0.5 font-mono text-[10px] text-[#8A8A8A] lg:inline-block">
            QML &amp; Qt 6 Roadmap
          </span>
        </div>

        {/* Live Progress + Reset */}
        <div className="flex items-center gap-4 sm:gap-5">
          <div className="flex items-center gap-3">
            {/* Compact Progress Ring */}
            <motion.div
              key={pulseKey}
              initial={pulseKey > 0 ? { scale: 1.12 } : false}
              animate={{ scale: 1 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex h-9 w-9 items-center justify-center"
            >
              <svg
                className="h-9 w-9 -rotate-90"
                viewBox="0 0 36 36"
                aria-hidden="true"
              >
                <circle
                  cx="18"
                  cy="18"
                  r={radius}
                  fill="none"
                  stroke="#1A1A1A"
                  strokeWidth="2.5"
                />
                <motion.circle
                  cx="18"
                  cy="18"
                  r={radius}
                  fill="none"
                  stroke="#22C55E"
                  strokeWidth="2.5"
                  strokeLinecap="square"
                  strokeDasharray={circumference}
                  initial={false}
                  animate={{ strokeDashoffset }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                />
              </svg>
              <span className="absolute font-mono text-[9px] font-medium text-white">
                {percent}%
              </span>
            </motion.div>

            {/* Hairline Progress Bar + Counter */}
            <div className="hidden flex-col gap-1.5 sm:flex">
              <div className="flex items-center justify-between gap-4 font-mono text-[11px]">
                <span className="text-[#8A8A8A]">PROGRESS</span>
                <span className="text-white">
                  <span className="text-[#22C55E]">{completedCount}</span>/{totalCount}
                </span>
              </div>
              <div className="h-[3px] w-32 overflow-hidden bg-[#1A1A1A] md:w-44">
                <motion.div
                  className="h-full bg-[#22C55E]"
                  initial={false}
                  animate={{ width: `${percent}%` }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
            </div>
          </div>

          <div className="h-5 w-px bg-[#222222]" />

          {/* Reset Control */}
          <div className="flex items-center gap-1.5">
            <AnimatePresence mode="wait" initial={false}>
              {confirmReset ? (
                <motion.div
                  key="confirm"
                  initial={{ opacity: 0, x: 4 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 4 }}
                  transition={{ duration: 0.15 }}
                  className="flex items-center gap-1.5"
                >
                  <button
                    type="button"
                    onClick={handleResetClick}
                    className="rounded border border-[#EF4444]/60 bg-[#EF4444]/10 px-2.5 py-1.5 font-mono text-[11px] font-medium text-[#F87171] transition-colors hover:bg-[#EF4444]/20"
                  >
                    Confirm
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="rounded border border-[#222222] bg-[#0A0A0A] px-2.5 py-1.5 font-mono text-[11px] text-[#8A8A8A] transition-colors hover:border-[#333333] hover:text-white"
                  >
                    Cancel
                  </button>
                </motion.div>
              ) : (
                <motion.button
                  key="reset"
                  type="button"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.15 }}
                  onClick={handleResetClick}
                  disabled={completedCount === 0}
                  className="inline-flex items-center gap-1.5 rounded border border-[#222222] bg-[#0A0A0A] px-2.5 py-1.5 font-mono text-[11px] text-[#8A8A8A] transition-colors hover:border-[#333333] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
                  title="Reset all checked milestones and notes"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span className="hidden sm:inline">Reset Progress</span>
                  <span className="sm:hidden">Reset</span>
                </motion.button>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Mobile motto & hairline progress */}
      <div className="flex items-center justify-between border-t border-[#181818] px-4 py-1.5 sm:hidden">
        <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#8A8A8A]">
          Light upon the unseen
        </span>
        <span className="font-mono text-[10px] text-[#8A8A8A]">
          <span className="text-[#22C55E]">{completedCount}</span>/{totalCount} done
        </span>
      </div>
      <div className="h-[2px] w-full bg-[#111111] sm:hidden">
        <motion.div
          className="h-full bg-[#22C55E]"
          initial={false}
          animate={{ width: `${percent}%` }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </header>
  );
}

