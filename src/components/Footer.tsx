import { PROFILE, type SectionId } from '../data/portfolioData';

interface FooterProps {
  onNavigate: (sectionId: SectionId) => void;
}

const FOOTER_LINKS: { id: SectionId; label: string }[] = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-slate-200 bg-white py-8 dark:border-slate-800 dark:bg-[#090D16]">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div className="text-xs text-slate-600 dark:text-slate-400">
          <span>&copy; 2026 {PROFILE.name}. All rights reserved.</span>
          <span aria-hidden="true" className="mx-2 text-slate-300 dark:text-slate-700">
            ·
          </span>
          <span>{PROFILE.location}</span>
        </div>

        <nav aria-label="Footer quick links" className="flex flex-wrap items-center gap-5">
          {FOOTER_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(link.id);
              }}
              className="text-xs font-medium text-slate-600 transition-colors hover:text-slate-950 whitespace-nowrap shrink-0 dark:text-slate-400 dark:hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
