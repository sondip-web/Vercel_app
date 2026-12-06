import { ArrowUpRight, Code2 } from 'lucide-react';
import { useState } from 'react';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../data/portfolioData';
import { ProjectVisual } from './ProjectVisual';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'ASP.NET & Web',
  'ICT & CBT&A',
  'SEO & IT Support',
];

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [filter, setFilter] = useState<ProjectCategory>('All');

  const visibleProjects =
    filter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === filter);

  return (
    <div>
      {/* Interactive Filter Tabs */}
      <div
        role="tablist"
        aria-label="Filter projects by domain"
        className="inline-flex max-w-full flex-wrap items-center gap-1 rounded-xl border border-slate-200 bg-slate-100/80 p-1 dark:border-slate-800 dark:bg-slate-900"
      >
        {PROJECT_CATEGORIES.map((category) => {
          const isActive = filter === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setFilter(category)}
              className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 whitespace-nowrap shrink-0 ${
                isActive
                  ? 'bg-white text-slate-950 shadow-sm dark:bg-slate-800 dark:text-white'
                  : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* 3-Column Desktop Grid of 6 Project Cards */}
      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visibleProjects.map((project) => (
          <article
            key={project.id}
            className="group flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700"
          >
            <div>
              <ProjectVisual variant={project.visualVariant} title={project.title} />

              <div className="p-5">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                  <span className="text-blue-700 dark:text-blue-400">{project.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{project.year}</span>
                </div>

                <h3 className="mt-2 font-display text-lg font-bold tracking-tight text-slate-950 dark:text-white">
                  {project.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {project.summary}
                </p>

                {/* Unboxed tech stack text list */}
                <p className="mt-4 font-mono text-xs text-slate-500 dark:text-slate-400">
                  {project.techStack.join(' · ')}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-slate-100 px-5 py-3.5 dark:border-slate-800">
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-semibold text-blue-700 transition-colors hover:text-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 whitespace-nowrap shrink-0 dark:text-blue-400 dark:hover:text-blue-300"
              >
                <span>Live Preview</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onSelectProject(project)}
                className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-medium text-slate-600 transition-colors hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 whitespace-nowrap shrink-0 dark:text-slate-400 dark:hover:text-white"
              >
                <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Specs &amp; Repo</span>
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
