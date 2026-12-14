import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { AppShell, SECTION_LINKS, SectionId } from './components/AppShell';
import { ModalSelection } from './components/DetailModal';
import { HeroSection } from './components/HeroSection';

const LiveAppsSection = lazy(() =>
  import('./components/LiveAppsSection').then((m) => ({ default: m.LiveAppsSection }))
);
const MorningPailSection = lazy(() =>
  import('./components/MorningPailSection').then((m) => ({ default: m.MorningPailSection }))
);
const OtherProjectsSection = lazy(() =>
  import('./components/OtherProjectsSection').then((m) => ({ default: m.OtherProjectsSection }))
);
const StackAndWorkflowSection = lazy(() =>
  import('./components/StackAndWorkflowSection').then((m) => ({
    default: m.StackAndWorkflowSection,
  }))
);
const ExperienceSection = lazy(() =>
  import('./components/ExperienceSection').then((m) => ({ default: m.ExperienceSection }))
);
const ContactSection = lazy(() =>
  import('./components/ContactSection').then((m) => ({ default: m.ContactSection }))
);
const DetailModal = lazy(() => import('./components/DetailModal'));

const SectionFallback = () => (
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20">
    <div className="h-44 rounded-[24px] glass-card animate-pulse" aria-hidden="true" />
  </div>
);

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const [selection, setSelection] = useState<ModalSelection>(null);
  const [isNotFound, setIsNotFound] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const p = window.location.pathname;
    return p !== '/' && p !== '/index.html';
  });
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window === 'undefined') return 'dark';
    const saved = window.localStorage.getItem('portfolio-theme');
    return saved === 'light' ? 'light' : 'dark';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    window.localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  // Optional privacy-friendly analytics (disabled unless configured via env vars)
  useEffect(() => {
    const src = import.meta.env.VITE_ANALYTICS_SRC;
    const domain = import.meta.env.VITE_ANALYTICS_DOMAIN;
    if (!src || !domain) return;

    const script = document.createElement('script');
    script.defer = true;
    script.src = src;
    script.setAttribute('data-domain', domain);
    document.head.appendChild(script);
    return () => {
      if (script.parentNode) script.parentNode.removeChild(script);
    };
  }, []);

  const handleNavigate = useCallback(
    (id: SectionId) => {
      if (isNotFound) {
        window.history.replaceState(null, '', `/#${id}`);
        setIsNotFound(false);
      }
      setActiveSection(id);
      window.setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 20);
    },
    [isNotFound]
  );

  useEffect(() => {
    if (isNotFound) return;

    const observeTargets = () =>
      SECTION_LINKS.map((s) => ({
        id: s.id,
        el: document.getElementById(s.id),
      })).filter((entry): entry is { id: SectionId; el: HTMLElement } => Boolean(entry.el));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((item) => item.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const targets = observeTargets();
          const match = targets.find((s) => s.el === visible[0].target);
          if (match) setActiveSection(match.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.25, 0.5] }
    );

    const attach = () => {
      observeTargets().forEach(({ el }) => observer.observe(el));
    };

    attach();
    const timer = window.setTimeout(attach, 400);
    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
    };
  }, [isNotFound]);

  return (
    <MotionConfig reducedMotion="user">
      <AppShell
        activeSection={activeSection}
        onNavigate={handleNavigate}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
      >
        {isNotFound ? (
          <section className="max-w-3xl mx-auto px-4 sm:px-6 pt-10">
            <div className="glass-card rounded-[24px] p-8 sm:p-10 text-center space-y-4 border border-slate-900/10 dark:border-white/15">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0E7490] dark:text-[#5DE6FF]">
                404 · Page Not Found
              </span>
              <h1 className="text-3xl font-extrabold tracking-tight">
                This route doesn&apos;t exist
              </h1>
              <p className="text-sm sm:text-base text-slate-700 dark:text-[#B4BED6]">
                Return to Sambathkumar S&apos;s developer portfolio to view live store apps,
                MorningPail, engineering stack, and direct contact details.
              </p>
              <button
                type="button"
                onClick={() => handleNavigate('home')}
                className="min-h-[44px] px-6 py-2.5 rounded-[14px] bg-[#FFB020] hover:bg-[#FFBA4B] text-[#120D02] font-bold text-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB020]"
              >
                Back to Portfolio Home
              </button>
            </div>
          </section>
        ) : (
          <>
            <HeroSection onNavigate={handleNavigate} />

            <Suspense fallback={<SectionFallback />}>
              <LiveAppsSection onSelectApp={(item) => setSelection({ type: 'live', item })} />
            </Suspense>

            <Suspense fallback={<SectionFallback />}>
              <MorningPailSection />
            </Suspense>

            <Suspense fallback={<SectionFallback />}>
              <OtherProjectsSection
                onSelectProject={(item) => setSelection({ type: 'other', item })}
                onSelectAdminPanel={(item) => setSelection({ type: 'admin', item })}
              />
            </Suspense>

            <Suspense fallback={<SectionFallback />}>
              <StackAndWorkflowSection />
            </Suspense>

            <Suspense fallback={<SectionFallback />}>
              <ExperienceSection />
            </Suspense>

            <Suspense fallback={<SectionFallback />}>
              <ContactSection />
            </Suspense>

            {selection ? (
              <Suspense fallback={null}>
                <DetailModal selection={selection} onClose={() => setSelection(null)} />
              </Suspense>
            ) : null}
          </>
        )}
      </AppShell>
    </MotionConfig>
  );
}
