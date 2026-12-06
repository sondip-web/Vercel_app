import { useState } from 'react';
import {
  EDUCATION_TIMELINE,
  EXPERIENCE_TIMELINE,
  TRAINING_TIMELINE,
  type TimelineEntry,
} from '../data/portfolioData';

type TimelineFilter = 'all' | 'experience' | 'training' | 'education';

const TIMELINE_TABS: { id: TimelineFilter; label: string }[] = [
  { id: 'all', label: 'All Milestones' },
  { id: 'experience', label: 'Work Experience' },
  { id: 'training', label: 'Certifications' },
  { id: 'education', label: 'Education' },
];

function TimelineGroup({ heading, entries }: { heading: string; entries: TimelineEntry[] }) {
  return (
    <div>
      <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
        {heading}
      </h3>
      <div className="mt-4 space-y-4">
        {entries.map((entry) => (
          <article
            key={entry.id}
            className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <h4 className="font-display text-base font-semibold text-slate-950 dark:text-white">
                {entry.roleOrDegree}
              </h4>
              <span className="font-mono text-xs font-medium text-blue-700 tabular-nums shrink-0 dark:text-blue-400">
                {entry.durationOrYear}
              </span>
            </div>

            <div className="mt-1 flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
              <span>{entry.organization}</span>
              {entry.metric && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums text-slate-700 dark:text-slate-300">
                    {entry.metric}
                  </span>
                </>
              )}
            </div>

            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {entry.description}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}

export function ExperienceSection() {
  const [activeTab, setActiveTab] = useState<TimelineFilter>('all');

  return (
    <div>
      <div
        role="tablist"
        aria-label="Filter career and academic milestones"
        className="inline-flex max-w-full flex-wrap items-center gap-1 rounded-xl border border-slate-200 bg-slate-100/80 p-1 dark:border-slate-800 dark:bg-slate-900"
      >
        {TIMELINE_TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.id)}
              className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 whitespace-nowrap shrink-0 ${
                isActive
                  ? 'bg-white text-slate-950 shadow-sm dark:bg-slate-800 dark:text-white'
                  : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-2">
        {(activeTab === 'all' || activeTab === 'experience') && (
          <TimelineGroup heading="Professional Experience" entries={EXPERIENCE_TIMELINE} />
        )}

        {(activeTab === 'all' || activeTab === 'training') && (
          <TimelineGroup heading="CBT&A & Technical Training" entries={TRAINING_TIMELINE} />
        )}

        {(activeTab === 'all' || activeTab === 'education') && (
          <div className={activeTab === 'all' ? 'lg:col-span-2' : ''}>
            <TimelineGroup heading="Academic Education" entries={EDUCATION_TIMELINE} />
          </div>
        )}
      </div>
    </div>
  );
}
