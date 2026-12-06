import type { ProjectItem } from '../data/portfolioData';

interface ProjectVisualProps {
  variant: ProjectItem['visualVariant'];
  title: string;
}

export function ProjectVisual({ variant, title }: ProjectVisualProps) {
  return (
    <div
      aria-label={`${title} architectural preview`}
      className="relative aspect-[16/10] w-full overflow-hidden rounded-t-xl border-b border-slate-200 bg-slate-100 p-4 dark:border-slate-800 dark:bg-[#0D1320]"
    >
      {variant === 'mvc-portal' && (
        <div className="flex h-full flex-col justify-between rounded-lg border border-slate-200 bg-white p-3.5 shadow-xs dark:border-slate-700/80 dark:bg-slate-900">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2 dark:border-slate-800">
            <span className="font-mono text-[11px] font-medium text-slate-700 dark:text-slate-200">
              Controllers / ResultSummary
            </span>
            <span className="font-mono text-[11px] text-blue-700 dark:text-blue-400">
              ASP.NET MVC
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2 py-2">
            <div className="rounded border border-slate-100 bg-slate-50 p-2 dark:border-slate-800 dark:bg-slate-800/60">
              <div className="text-[10px] text-slate-500 dark:text-slate-400">Batch</div>
              <div className="mt-0.5 font-mono text-xs font-semibold tabular-nums text-slate-900 dark:text-white">
                HSC-26
              </div>
            </div>
            <div className="rounded border border-slate-100 bg-slate-50 p-2 dark:border-slate-800 dark:bg-slate-800/60">
              <div className="text-[10px] text-slate-500 dark:text-slate-400">ICT Avg</div>
              <div className="mt-0.5 font-mono text-xs font-semibold tabular-nums text-slate-900 dark:text-white">
                84.6%
              </div>
            </div>
            <div className="rounded border border-slate-100 bg-slate-50 p-2 dark:border-slate-800 dark:bg-slate-800/60">
              <div className="text-[10px] text-slate-500 dark:text-slate-400">Records</div>
              <div className="mt-0.5 font-mono text-xs font-semibold tabular-nums text-slate-900 dark:text-white">
                240
              </div>
            </div>
          </div>
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-[11px] text-slate-600 dark:text-slate-300">
              <span>Roll 104 · Practical Lab</span>
              <span className="font-mono tabular-nums font-medium text-slate-900 dark:text-white">
                A+ (92)
              </span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
              <div className="h-full w-[92%] bg-blue-700 dark:bg-blue-500" />
            </div>
          </div>
        </div>
      )}

      {variant === 'cbta-matrix' && (
        <div className="flex h-full flex-col justify-between rounded-lg border border-slate-200 bg-white p-3.5 shadow-xs dark:border-slate-700/80 dark:bg-slate-900">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2 dark:border-slate-800">
            <span className="font-mono text-[11px] font-medium text-slate-700 dark:text-slate-200">
              CBT&amp;A Level-4 Rubric
            </span>
            <span className="font-mono text-[11px] text-blue-700 dark:text-blue-400">
              Assessor Log
            </span>
          </div>
          <div className="space-y-2 py-1">
            {[
              { unit: 'U01 · Session Plan Design', status: 'Competent' },
              { unit: 'U02 · Practical Demonstration', status: 'Competent' },
              { unit: 'U03 · Evidence Portfolio', status: 'Verified' },
            ].map((row) => (
              <div
                key={row.unit}
                className="flex items-center justify-between rounded border border-slate-100 bg-slate-50 px-2.5 py-1.5 text-[11px] dark:border-slate-800 dark:bg-slate-800/60"
              >
                <span className="text-slate-700 dark:text-slate-200">{row.unit}</span>
                <span className="font-mono font-medium text-blue-700 dark:text-blue-400">
                  {row.status}
                </span>
              </div>
            ))}
          </div>
          <div className="text-[10px] text-slate-500 dark:text-slate-400">
            NTVQF Assessment Protocol · Structured Rubric
          </div>
        </div>
      )}

      {variant === 'seo-audit' && (
        <div className="flex h-full flex-col justify-between rounded-lg border border-slate-200 bg-white p-3.5 shadow-xs dark:border-slate-700/80 dark:bg-slate-900">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2 dark:border-slate-800">
            <span className="font-mono text-[11px] font-medium text-slate-700 dark:text-slate-200">
              Crawl &amp; Metadata Audit
            </span>
            <span className="font-mono text-[11px] text-blue-700 dark:text-blue-400">
              Technical SEO
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2.5 py-2">
            <div className="rounded border border-slate-100 bg-slate-50 p-2.5 dark:border-slate-800 dark:bg-slate-800/60">
              <div className="text-[10px] text-slate-500 dark:text-slate-400">Semantic H1-H3</div>
              <div className="mt-1 font-mono text-sm font-semibold tabular-nums text-slate-900 dark:text-white">
                Pass · 100%
              </div>
            </div>
            <div className="rounded border border-slate-100 bg-slate-50 p-2.5 dark:border-slate-800 dark:bg-slate-800/60">
              <div className="text-[10px] text-slate-500 dark:text-slate-400">Meta &amp; Schema</div>
              <div className="mt-1 font-mono text-sm font-semibold tabular-nums text-slate-900 dark:text-white">
                Valid JSON-LD
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between border-t border-slate-100 pt-2 text-[11px] text-slate-500 dark:border-slate-800 dark:text-slate-400">
            <span>Canonical URLs · Sitemap.xml</span>
            <span className="font-mono text-slate-800 dark:text-slate-200">Indexed</span>
          </div>
        </div>
      )}

      {variant === 'ict-lab' && (
        <div className="flex h-full flex-col justify-between rounded-lg border border-slate-200 bg-white p-3.5 shadow-xs dark:border-slate-700/80 dark:bg-slate-900">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2 dark:border-slate-800">
            <span className="font-mono text-[11px] font-medium text-slate-700 dark:text-slate-200">
              HSC ICT · Chapter 4 HTML
            </span>
            <span className="font-mono text-[11px] text-blue-700 dark:text-blue-400">
              Lab Module
            </span>
          </div>
          <div className="rounded border border-slate-200 bg-slate-950 p-2.5 font-mono text-[10px] leading-relaxed text-slate-200 dark:border-slate-700">
            <div>&lt;table border="1"&gt;</div>
            <div className="pl-3 text-blue-300">&lt;tr&gt;&lt;th&gt;Roll&lt;/th&gt;&lt;th&gt;Grade&lt;/th&gt;&lt;/tr&gt;</div>
            <div className="pl-3">&lt;tr&gt;&lt;td&gt;101&lt;/td&gt;&lt;td&gt;A+&lt;/td&gt;&lt;/tr&gt;</div>
            <div>&lt;/table&gt;</div>
          </div>
          <div className="text-[10px] text-slate-500 dark:text-slate-400">
            Interactive Classroom Lab Sheet &amp; Binary Exercises
          </div>
        </div>
      )}

      {variant === 'helpdesk' && (
        <div className="flex h-full flex-col justify-between rounded-lg border border-slate-200 bg-white p-3.5 shadow-xs dark:border-slate-700/80 dark:bg-slate-900">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2 dark:border-slate-800">
            <span className="font-mono text-[11px] font-medium text-slate-700 dark:text-slate-200">
              Lab Workstation Queue
            </span>
            <span className="font-mono text-[11px] text-blue-700 dark:text-blue-400">
              IT Support L1
            </span>
          </div>
          <div className="space-y-1.5 py-1">
            {[
              { id: '#108', task: 'LAN Switch Port Patch — Lab B', state: 'Resolved' },
              { id: '#109', task: 'OS Image & Antivirus Audit', state: 'Scheduled' },
              { id: '#110', task: 'Projector HDMI Driver Sync', state: 'Resolved' },
            ].map((ticket) => (
              <div
                key={ticket.id}
                className="flex items-center justify-between rounded border border-slate-100 bg-slate-50 px-2.5 py-1.5 text-[11px] dark:border-slate-800 dark:bg-slate-800/60"
              >
                <span className="truncate pr-2 text-slate-700 dark:text-slate-200">
                  <span className="font-mono text-slate-400">{ticket.id}</span> {ticket.task}
                </span>
                <span className="font-mono shrink-0 text-[10px] font-medium text-slate-800 dark:text-slate-200">
                  {ticket.state}
                </span>
              </div>
            ))}
          </div>
          <div className="text-[10px] text-slate-500 dark:text-slate-400">
            Workstation Diagnostics &amp; Asset Inventory
          </div>
        </div>
      )}

      {variant === 'institute-web' && (
        <div className="flex h-full flex-col justify-between rounded-lg border border-slate-200 bg-white p-3.5 shadow-xs dark:border-slate-700/80 dark:bg-slate-900">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2 dark:border-slate-800">
            <span className="font-mono text-[11px] font-medium text-slate-700 dark:text-slate-200">
              College Notice &amp; Directory
            </span>
            <span className="font-mono text-[11px] text-blue-700 dark:text-blue-400">
              Mobile-First
            </span>
          </div>
          <div className="grid grid-cols-12 gap-2 py-2">
            <div className="col-span-7 space-y-1.5">
              <div className="rounded border border-slate-100 bg-slate-50 p-2 dark:border-slate-800 dark:bg-slate-800/60">
                <div className="text-[10px] font-semibold text-slate-900 dark:text-white">
                  HSC Practical Schedule 2026
                </div>
                <div className="mt-0.5 text-[10px] text-slate-500 dark:text-slate-400">
                  ICT Lab Room 202 · 10:00 AM
                </div>
              </div>
              <div className="rounded border border-slate-100 bg-slate-50 p-2 dark:border-slate-800 dark:bg-slate-800/60">
                <div className="text-[10px] font-semibold text-slate-900 dark:text-white">
                  Admission Circular Notice
                </div>
                <div className="mt-0.5 text-[10px] text-slate-500 dark:text-slate-400">
                  Science &amp; Humanities Stream
                </div>
              </div>
            </div>
            <div className="col-span-5 flex flex-col justify-between rounded border border-slate-100 bg-slate-50 p-2 dark:border-slate-800 dark:bg-slate-800/60">
              <div className="text-[10px] font-medium text-slate-500 dark:text-slate-400">
                Faculty Dept
              </div>
              <div className="font-mono text-xs font-semibold text-slate-900 dark:text-white">
                ICT · CSE
              </div>
              <div className="text-[10px] text-blue-700 dark:text-blue-400">Accessible UI</div>
            </div>
          </div>
          <div className="text-[10px] text-slate-500 dark:text-slate-400">
            Sylhet Regional Institution Web Template
          </div>
        </div>
      )}
    </div>
  );
}
