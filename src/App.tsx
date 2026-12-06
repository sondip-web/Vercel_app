import { useCallback, useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { CollapsibleSection } from './components/CollapsibleSection';
import { ContactSection } from './components/ContactSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import type { ProjectItem, SectionId } from './data/portfolioData';

const INITIAL_SECTIONS: Record<SectionId, boolean> = {
  about: true,
  skills: true,
  projects: true,
  experience: true,
  contact: true,
};

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const saved = window.localStorage.getItem('portfolio-theme');
    return saved === 'dark';
  });

  const [openSections, setOpenSections] = useState<Record<SectionId, boolean>>(INITIAL_SECTIONS);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [contactSubject, setContactSubject] = useState<string>('');

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem('portfolio-theme', isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [isDark]);

  const allExpanded = Object.values(openSections).every(Boolean);

  const handleToggleSection = useCallback((id: SectionId) => {
    setOpenSections((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  }, []);

  const handleToggleAllSections = useCallback(() => {
    const targetState = !allExpanded;
    setOpenSections({
      about: targetState,
      skills: targetState,
      projects: targetState,
      experience: targetState,
      contact: targetState,
    });
  }, [allExpanded]);

  const handleNavigate = useCallback((sectionId: SectionId) => {
    setOpenSections((prev) => ({
      ...prev,
      [sectionId]: true,
    }));

    requestAnimationFrame(() => {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }, []);

  const handleContactAboutProject = useCallback(
    (projectTitle: string) => {
      setContactSubject(projectTitle);
      handleNavigate('contact');
    },
    [handleNavigate]
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors duration-200 dark:bg-[#090D16] dark:text-slate-100">
      <Navbar
        onNavigate={handleNavigate}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
      />

      <main>
        <Hero
          onNavigate={handleNavigate}
          isDark={isDark}
          onToggleTheme={() => setIsDark((prev) => !prev)}
          allExpanded={allExpanded}
          onToggleAllSections={handleToggleAllSections}
        />

        <CollapsibleSection
          id="about"
          indexLabel="01. Background"
          title="About Sondip Roy"
          subtitle="Bridging computer science education, CBT&A vocational training standards, and practical full-stack web engineering."
          isOpen={openSections.about}
          onToggle={handleToggleSection}
        >
          <AboutSection />
        </CollapsibleSection>

        <CollapsibleSection
          id="skills"
          indexLabel="02. Capabilities"
          title="Skills & Technical Stack"
          subtitle="Core competencies across frontend web interfaces, ASP.NET MVC architecture, SEO optimization, IT support, and certified CBT&A assessment."
          isOpen={openSections.skills}
          onToggle={handleToggleSection}
        >
          <SkillsSection />
        </CollapsibleSection>

        <CollapsibleSection
          id="projects"
          indexLabel="03. Selected Work"
          title="Projects Showcase"
          subtitle="Applied web portals, instructional ICT platforms, and technical operational tools built for academic and organizational workflows."
          isOpen={openSections.projects}
          onToggle={handleToggleSection}
        >
          <ProjectsSection onSelectProject={setSelectedProject} />
        </CollapsibleSection>

        <CollapsibleSection
          id="experience"
          indexLabel="04. Credentials"
          title="Experience, Training & Education"
          subtitle="Teaching leadership at Deokalash Bi-Lateral High School and College, enterprise technology at BRAC, and accredited engineering credentials."
          isOpen={openSections.experience}
          onToggle={handleToggleSection}
        >
          <ExperienceSection />
        </CollapsibleSection>

        <CollapsibleSection
          id="contact"
          indexLabel="05. Connect"
          title="Get in Touch"
          subtitle="Open to ICT training collaborations, ASP.NET MVC web development, SEO consulting, and academic technology initiatives."
          isOpen={openSections.contact}
          onToggle={handleToggleSection}
        >
          <ContactSection prefilledSubject={contactSubject} />
        </CollapsibleSection>
      </main>

      <Footer onNavigate={handleNavigate} />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onContactAboutProject={handleContactAboutProject}
      />
    </div>
  );
}
