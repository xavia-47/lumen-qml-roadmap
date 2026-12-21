import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, RotateCcw, CircleSlash } from 'lucide-react';

export default function Toast({ toast }) {
  return (
    <div
      className="pointer-events-none fixed bottom-4 left-4 right-4 z-50 flex flex-col items-center gap-2 sm:bottom-5 sm:left-auto sm:right-5 sm:items-end"
      aria-live="polite"
    >
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className={`flex items-center gap-2.5 rounded-md border bg-[#0A0A0A] px-3.5 py-2.5 text-xs ${
              toast.variant === 'complete'
                ? 'border-[#22C55E]/60 text-white'
                : 'border-[#222222] text-[#D4D4D4]'
            }`}
          >
            <span
              className={`flex h-4 w-4 items-center justify-center rounded-sm border ${
                toast.variant === 'complete'
                  ? 'border-[#22C55E] bg-[#22C55E]/15 text-[#22C55E]'
                  : 'border-[#333333] bg-[#111111] text-[#8A8A8A]'
              }`}
            >
              {toast.variant === 'complete' ? (
                <Check className="h-3 w-3" strokeWidth={2.5} />
              ) : toast.variant === 'reset' ? (
                <RotateCcw className="h-2.5 w-2.5" />
              ) : (
                <CircleSlash className="h-2.5 w-2.5" />
              )}
            </span>
            <span className="font-medium tracking-tight">{toast.message}</span>
            {toast.meta && (
              <span className="font-mono text-[11px] text-[#22C55E]">
                {toast.meta}
              </span>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

