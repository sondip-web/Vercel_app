import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { ReactNode } from 'react';
import type { SectionId } from '../data/portfolioData';

interface CollapsibleSectionProps {
  id: SectionId;
  indexLabel: string;
  title: string;
  subtitle: string;
  isOpen: boolean;
  onToggle: (id: SectionId) => void;
  children: ReactNode;
}

export function CollapsibleSection({
  id,
  indexLabel,
  title,
  subtitle,
  isOpen,
  onToggle,
  children,
}: CollapsibleSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="border-t border-slate-200/80 py-14 sm:py-20 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-wide text-blue-700 dark:text-blue-400">
              {indexLabel}
            </p>
            <h2
              id={`${id}-heading`}
              className="mt-1.5 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white"
              style={{ textWrap: 'balance' }}
            >
              {title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
              {subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onToggle(id)}
            aria-expanded={isOpen}
            aria-controls={`${id}-panel`}
            className="inline-flex min-h-[40px] w-fit items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors duration-150 hover:border-slate-300 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 whitespace-nowrap shrink-0 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-700 dark:hover:bg-slate-800"
          >
            <span>{isOpen ? 'Collapse Section' : 'Expand Section'}</span>
            <ChevronDown
              className={`h-4 w-4 text-slate-500 transition-transform duration-200 dark:text-slate-400 ${
                isOpen ? 'rotate-180' : 'rotate-0'
              }`}
              aria-hidden="true"
            />
          </button>
        </div>

        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              id={`${id}-panel`}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 sm:mt-10"
            >
              {children}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
