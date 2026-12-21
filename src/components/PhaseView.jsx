import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Check,
  Search,
  ChevronDown,
  NotebookPen,
  EyeOff,
  Eye,
  Smartphone,
} from 'lucide-react';
import VideoCard from './VideoCard';
import RichText from './RichText';
import { LUMEN_SCREENS } from '../data/roadmapData';

export default function PhaseView({
  phase,
  completedIds,
  onToggleTask,
  note,
  onChangeNote,
  onPreviewTaskScreens,
  hideCompleted,
  onToggleHideCompleted,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [notesOpen, setNotesOpen] = useState(false);

  const doneCount = phase.tasks.filter((t) => completedIds.includes(t.id)).length;
  const totalCount = phase.tasks.length;
  const pct = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;

  const filteredTasks = phase.tasks.filter((task) => {
    const isDone = completedIds.includes(task.id);
    if (hideCompleted && isDone) return false;
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      task.text.toLowerCase().includes(q) ||
      task.tag.toLowerCase().includes(q)
    );
  });

  const screenLabelById = Object.fromEntries(
    LUMEN_SCREENS.map((s) => [s.id, s.shortLabel])
  );

  return (
    <div className="space-y-5">
      {/* Phase Header */}
      <section className="rounded-md border border-[#222222] bg-[#0A0A0A] p-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <div className="mb-1.5 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#22C55E]">
              <span className="h-1.5 w-1.5 bg-[#22C55E]" />
              {phase.timingBadge}
            </div>
            <h2 className="text-lg font-semibold tracking-tight text-white sm:text-xl">
              {phase.title}
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[#8A8A8A]">
              <RichText text={phase.summary} />
            </p>
          </div>

          <div className="min-w-[140px] rounded-sm border border-[#222222] bg-[#111111] px-3.5 py-2.5">
            <div className="flex items-center justify-between font-mono text-[11px]">
              <span className="text-[#8A8A8A]">PHASE</span>
              <span className="text-white">
                <span className="text-[#22C55E]">{doneCount}</span>/{totalCount}
              </span>
            </div>
            <div className="mt-2 h-[3px] w-full overflow-hidden bg-[#1D1D1D]">
              <motion.div
                className="h-full bg-[#22C55E]"
                initial={false}
                animate={{ width: `${pct}%` }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Video Cards */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#8A8A8A]">
            Study Material · {phase.videos.length}{' '}
            {phase.videos.length === 1 ? 'Video' : 'Videos'}
          </h3>
          <span className="font-mono text-[10px] text-[#5A5A5A]">
            Click any timestamp pill to jump directly
          </span>
        </div>

        <div className="space-y-3">
          {phase.videos.map((video, idx) => (
            <VideoCard key={video.id} video={video} index={idx} />
          ))}
        </div>
      </section>

      {/* Checklist Section */}
      <section className="rounded-md border border-[#222222] bg-[#0A0A0A]">
        {/* Checklist Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#222222] p-4">
          <div className="flex items-center gap-2.5">
            <h3 className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-white">
              Build Checklist
            </h3>
            <span className="rounded-sm border border-[#222222] bg-[#111111] px-2 py-0.5 font-mono text-[10px] text-[#8A8A8A]">
              {doneCount}/{totalCount}
            </span>
          </div>

          <div className="flex flex-1 flex-wrap items-center justify-end gap-2 sm:flex-none">
            <div className="relative flex-1 sm:w-48 sm:flex-none">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3 w-3 -translate-y-1/2 text-[#666666]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter tasks..."
                aria-label="Filter phase tasks"
                className="w-full rounded-sm border border-[#222222] bg-[#111111] py-1.5 pl-7 pr-2.5 font-mono text-[11px] text-white placeholder-[#5A5A5A] focus:border-[#22C55E] focus:outline-none"
              />
            </div>

            <button
              type="button"
              onClick={onToggleHideCompleted}
              className={`inline-flex items-center gap-1.5 rounded-sm border px-2.5 py-1.5 font-mono text-[11px] transition-colors ${
                hideCompleted
                  ? 'border-[#22C55E]/70 bg-[#0D1610] text-[#22C55E]'
                  : 'border-[#222222] bg-[#111111] text-[#8A8A8A] hover:border-[#333333] hover:text-white'
              }`}
            >
              {hideCompleted ? (
                <EyeOff className="h-3 w-3" />
              ) : (
                <Eye className="h-3 w-3" />
              )}
              <span>{hideCompleted ? 'Hiding Done' : 'Hide Done'}</span>
            </button>
          </div>
        </div>

        {/* Checklist Items */}
        <div className="divide-y divide-[#181818]">
          {filteredTasks.length > 0 ? (
            <AnimatePresence initial={false}>
              {filteredTasks.map((task) => {
              const isChecked = completedIds.includes(task.id);
              return (
                <motion.div
                  key={task.id}
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => onPreviewTaskScreens(task)}
                  className={`group flex items-start gap-3.5 p-4 transition-colors hover:bg-[#0F0F0F] ${
                    isChecked ? 'bg-[#070A08]' : ''
                  }`}
                >
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={isChecked}
                    aria-label={`Mark task ${task.id} ${isChecked ? 'incomplete' : 'complete'}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleTask(task);
                      onPreviewTaskScreens(task);
                    }}
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-sm border transition-all duration-150 ${
                      isChecked
                        ? 'border-[#22C55E] bg-[#22C55E] text-black'
                        : 'border-[#333333] bg-[#111111] text-transparent hover:border-[#22C55E]/70'
                    }`}
                  >
                    <Check className="h-3.5 w-3.5" strokeWidth={2.75} />
                  </button>

                  <div className="min-w-0 flex-1 cursor-pointer">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[10px] text-[#666666]">
                        #{String(task.id).padStart(2, '0')}
                      </span>
                      <span className="rounded-sm border border-[#222222] bg-[#111111] px-1.5 py-0.5 font-mono text-[10px] text-[#8A8A8A]">
                        {task.tag}
                      </span>
                      {task.screens.map((sid) => (
                        <span
                          key={sid}
                          className="hidden items-center gap-1 rounded-sm border border-[#1E1E1E] bg-[#0A0A0A] px-1.5 py-0.5 font-mono text-[9px] text-[#737373] transition-colors group-hover:border-[#22C55E]/30 group-hover:text-[#A3A3A3] sm:inline-flex"
                        >
                          <Smartphone className="h-2.5 w-2.5" />
                          {screenLabelById[sid]}
                        </span>
                      ))}
                    </div>

                    <p
                      className={`mt-1.5 text-sm leading-relaxed transition-colors ${
                        isChecked
                          ? 'text-[#6E6E6E] line-through decoration-[#22C55E]/60'
                          : 'text-[#EAEAEA]'
                      }`}
                    >
                      <RichText text={task.text} />
                    </p>
                  </div>
                </motion.div>
              );
            })}
            </AnimatePresence>
          ) : (
            <div className="p-8 text-center">
              <p className="font-mono text-xs text-[#8A8A8A]">
                {hideCompleted && doneCount === totalCount
                  ? 'All milestones in this phase are completed.'
                  : 'No tasks match your current filter.'}
              </p>
              {hideCompleted && (
                <button
                  type="button"
                  onClick={onToggleHideCompleted}
                  className="mt-2.5 rounded-sm border border-[#222222] bg-[#111111] px-3 py-1 font-mono text-[11px] text-[#22C55E] hover:border-[#22C55E]/60"
                >
                  Show completed tasks
                </button>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Collapsible Personal Study Notes */}
      <section className="overflow-hidden rounded-md border border-[#222222] bg-[#0A0A0A]">
        <button
          type="button"
          onClick={() => setNotesOpen((prev) => !prev)}
          aria-expanded={notesOpen}
          className="flex w-full items-center justify-between px-4 py-3.5 text-left transition-colors hover:bg-[#0F0F0F]"
        >
          <div className="flex items-center gap-2.5">
            <NotebookPen className="h-3.5 w-3.5 text-[#22C55E]" />
            <span className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-white">
              Personal Build Notes · Phase {phase.number}
            </span>
            {note?.trim() && (
              <span className="rounded-sm border border-[#22C55E]/30 bg-[#0D1610] px-1.5 py-0.5 font-mono text-[9px] text-[#22C55E]">
                Saved
              </span>
            )}
          </div>
          <motion.span
            animate={{ rotate: notesOpen ? 180 : 0 }}
            transition={{ duration: 0.2 }}
            className="text-[#8A8A8A]"
          >
            <ChevronDown className="h-4 w-4" />
          </motion.span>
        </button>

        <AnimatePresence initial={false}>
          {notesOpen && (
            <motion.div
              key="notes-drawer"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-[#222222]"
            >
              <div className="p-4">
                <textarea
                  value={note}
                  onChange={(e) => onChangeNote(e.target.value)}
                  rows={4}
                  placeholder={`Jot down QML snippets, Qt Creator errors, or reminders for Phase ${phase.number}... (auto-saved to localStorage)`}
                  className="w-full resize-y rounded-sm border border-[#222222] bg-[#111111] p-3 font-mono text-xs leading-relaxed text-[#E5E5E5] placeholder-[#5A5A5A] focus:border-[#22C55E] focus:outline-none"
                />
                <div className="mt-2 flex items-center justify-between font-mono text-[10px] text-[#666666]">
                  <span>Auto-saved locally in browser</span>
                  <span>{note.length} chars</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </div>
  );
}

