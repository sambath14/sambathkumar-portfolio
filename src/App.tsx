import { useCallback, useEffect, useState } from 'react';
import { AboutAndSkills } from './components/AboutAndSkills';
import { BottomNav } from './components/BottomNav';
import { ContactAndFooter } from './components/ContactAndFooter';
import { DeepDivesAndExperience } from './components/DeepDivesAndExperience';
import { Header, NavSectionId } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeModal } from './components/ResumeModal';
import { AdminPanel, MobileProject } from './data/portfolioData';

const SECTION_MAP: Record<NavSectionId, string> = {
  about: 'about-section',
  skills: 'skills-section',
  projects: 'projects-section',
  experience: 'experience-section',
  contact: 'contact-section',
};

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSectionId>('about');
  const [selectedMobileProject, setSelectedMobileProject] = useState<MobileProject | null>(null);
  const [selectedAdminPanel, setSelectedAdminPanel] = useState<AdminPanel | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);

  const handleNavigate = useCallback((section: NavSectionId) => {
    setActiveSection(section);
    const target = document.getElementById(SECTION_MAP[section]);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  useEffect(() => {
    const entries: [NavSectionId, HTMLElement | null][] = (
      Object.keys(SECTION_MAP) as NavSectionId[]
    ).map((id) => [id, document.getElementById(SECTION_MAP[id])]);

    const observer = new IntersectionObserver(
      (observed) => {
        const visible = observed
          .filter((item) => item.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const matched = entries.find(([, el]) => el === visible[0].target);
          if (matched) {
            setActiveSection(matched[0]);
          }
        }
      },
      { rootMargin: '-20% 0px -55% 0px', threshold: [0.1, 0.35] }
    );

    entries.forEach(([, el]) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#111318] text-[#e2e2e9] flex flex-col">
      <Header activeSection={activeSection} onNavigate={handleNavigate} />

      <main className="flex-1 w-full pt-16 md:pt-20 pb-24 md:pb-14">
        <div className="max-w-5xl mx-auto px-5 md:px-8 space-y-8">
          <HeroSection
            onNavigate={handleNavigate}
            onOpenResume={() => setResumeOpen(true)}
          />

          <AboutAndSkills />

          <ProjectsSection
            onSelectMobileProject={(project) => setSelectedMobileProject(project)}
            onSelectAdminPanel={(panel) => setSelectedAdminPanel(panel)}
          />

          <DeepDivesAndExperience onOpenResume={() => setResumeOpen(true)} />

          <ContactAndFooter />
        </div>
      </main>

      <BottomNav activeSection={activeSection} onNavigate={handleNavigate} />

      <ProjectModal
        mobileProject={selectedMobileProject}
        adminPanel={selectedAdminPanel}
        onClose={() => {
          setSelectedMobileProject(null);
          setSelectedAdminPanel(null);
        }}
      />

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
