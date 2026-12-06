import { ArrowDownRight, Download, Mail, MapPin, Moon, Sun } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { HERO_METRICS, PROFILE, type SectionId } from '../data/portfolioData';

interface HeroProps {
  onNavigate: (sectionId: SectionId) => void;
  isDark: boolean;
  onToggleTheme: () => void;
  allExpanded: boolean;
  onToggleAllSections: () => void;
}

export function Hero({
  onNavigate,
  isDark,
  onToggleTheme,
  allExpanded,
  onToggleAllSections,
}: HeroProps) {
  const [imgError, setImgError] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="top" className="relative overflow-hidden bg-architectural-grid pt-8 pb-14 sm:pt-12 sm:pb-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-slate-50/30 via-transparent to-slate-50 dark:from-[#090D16]/40 dark:via-transparent dark:to-[#090D16]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Workspace Toolbar: Theme Toggle + Global Section Toggle */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 pb-4 dark:border-slate-800/80">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-300">
            <MapPin className="h-3.5 w-3.5 text-blue-700 dark:text-blue-400" aria-hidden="true" />
            <span>{PROFILE.location}</span>
            <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">
              ·
            </span>
            <span>{PROFILE.role}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleAllSections}
              className="inline-flex min-h-[40px] items-center justify-center rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 whitespace-nowrap shrink-0 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              {allExpanded ? 'Collapse All Sections' : 'Expand All Sections'}
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 whitespace-nowrap shrink-0 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              {isDark ? (
                <>
                  <Sun className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                  <span>Light</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5 text-slate-600" aria-hidden="true" />
                  <span>Dark</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Split-Screen Hero */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Typographic Hierarchy & CTAs */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-7"
          >
            <div>
              <p className="text-sm font-medium text-blue-700 dark:text-blue-400">
                ICT Educator &amp; Full-Stack Web Practitioner
              </p>

              <h1
                className="mt-3 font-display text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08] dark:text-white"
                style={{ textWrap: 'balance' }}
              >
                Sondip Roy — Lecturer in ICT &amp; Web Developer
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
                {PROFILE.bioShort}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('projects')}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 whitespace-nowrap shrink-0 dark:bg-blue-600 dark:hover:bg-blue-500"
                >
                  <span>View Projects</span>
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <a
                  href={PROFILE.cvDownloadUrl}
                  download={PROFILE.cvFileName}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 transition-colors duration-150 hover:border-slate-400 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-slate-600 dark:hover:bg-slate-800"
                >
                  <Download className="h-4 w-4 text-slate-600 dark:text-slate-300" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-slate-200 pt-5 text-sm text-slate-600 dark:border-slate-800 dark:text-slate-300">
              <a
                href={`mailto:${PROFILE.emails[0]}`}
                className="inline-flex items-center gap-2 transition-colors hover:text-blue-700 dark:hover:text-blue-400"
              >
                <Mail className="h-4 w-4 text-slate-400" aria-hidden="true" />
                <span>{PROFILE.emails[0]}</span>
              </a>
              <span aria-hidden="true" className="hidden sm:inline text-slate-300 dark:text-slate-700">
                /
              </span>
              <a
                href={PROFILE.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-blue-700 dark:hover:text-blue-400"
              >
                Facebook Profile
              </a>
            </div>
          </motion.div>

          {/* Right Column: Balanced Portrait Frame */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-xl bg-slate-100 lg:aspect-auto lg:h-full lg:min-h-[320px] dark:bg-slate-800">
                {!imgError ? (
                  <img
                    src={PROFILE.profileImageUrl}
                    alt="Portrait of Sondip Roy, ICT Lecturer and Web Developer"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 p-6 text-center dark:from-slate-800 dark:to-slate-900">
                    <span className="font-display text-4xl font-bold tracking-tight text-slate-700 dark:text-slate-200">
                      SR
                    </span>
                    <span className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                      Sondip Roy · Lecturer, ICT
                    </span>
                  </div>
                )}
              </div>

              <div className="mt-4 flex items-center justify-between gap-4 border-t border-slate-100 pt-3 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-300">
                <span className="font-semibold text-slate-900 dark:text-white">{PROFILE.name}</span>
                <span className="text-right text-slate-500 dark:text-slate-400">
                  BSc CSE (IUBAT) · CBT&amp;A Level-4
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Metrics Strip Below Hero Split */}
        <div className="mt-10 grid grid-cols-1 gap-4 border-t border-slate-200 pt-8 sm:grid-cols-2 lg:grid-cols-4 dark:border-slate-800">
          {HERO_METRICS.map((metric) => (
            <div
              key={metric.label}
              className="rounded-xl border border-slate-200/80 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/70"
            >
              <p className="font-mono text-2xl font-semibold tracking-tight text-slate-950 tabular-nums dark:text-white">
                {metric.value}
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-800 dark:text-slate-200">
                {metric.label}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                {metric.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
