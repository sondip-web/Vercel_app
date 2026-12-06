import { PROFILE } from '../data/portfolioData';

export function AboutSection() {
  const details = [
    { label: 'Current Role', value: 'Lecturer, ICT — Deokalash Bi-Lateral High School and College' },
    { label: 'Prior Industry Role', value: 'Senior Officer, Technology — BRAC' },
    { label: 'Academic Degree', value: 'BSc in Computer Science & Engineering, IUBAT (2018)' },
    { label: 'Certifications', value: 'CBT&A Level-4 Trainer & Assessor · NTVQF IT Support L1' },
    { label: 'Location', value: `${PROFILE.location} (${PROFILE.nationality})` },
    { label: 'Date of Birth', value: PROFILE.dob },
  ];

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
      <div className="space-y-4 lg:col-span-7">
        {PROFILE.bioExtended.map((paragraph, idx) => (
          <p
            key={idx}
            className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300"
          >
            {paragraph}
          </p>
        ))}

        <div className="pt-2">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
            Focus Areas &amp; What I Enjoy Building
          </h3>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            I enjoy building clean academic portals with ASP.NET MVC, structured ICT learning hubs
            that demystify web design and programming for students, and SEO-ready responsive web
            experiences backed by dependable IT support practices.
          </p>
        </div>
      </div>

      <div className="lg:col-span-5">
        <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
            Profile Summary
          </h3>
          <dl className="mt-4 divide-y divide-slate-100 dark:divide-slate-800">
            {details.map((item) => (
              <div key={item.label} className="py-3 first:pt-0 last:pb-0">
                <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {item.label}
                </dt>
                <dd className="mt-0.5 text-sm font-medium text-slate-900 dark:text-slate-100">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}
