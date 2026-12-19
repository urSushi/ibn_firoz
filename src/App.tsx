import { useState, useEffect, useLayoutEffect, useRef } from 'react';

import { useScrollReveal, useSectionNavigation, type PortfolioSection } from '@/hooks';
import { ScrollProgressBar } from '@/components/ui';
import { Nav, SocialStrip, MobileSidebar } from '@/components/Nav';
import { Hero }               from '@/components/Hero';
import { DesignationTicker }  from '@/components/DesignationTicker';
import { About }              from '@/components/About';
import { Languages }          from '@/components/Languages';
import { Skills }             from '@/components/Skills';
import { Experience }         from '@/components/Experience';
import { Projects }           from '@/components/Projects';
import { Contact }            from '@/components/Contact';
import { Footer, WhatsAppFloat } from '@/components/Footer';
import { SplashScreen }       from '@/components/SplashScreen';
import { Certificates }       from '@/components/Certificates';

type View = 'home' | 'certificates';

export default function App() {
  /* Open the portfolio in dark mode by default. */
  const [dark, setDark] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [view, setView] = useState<View>('home');
  const portfolioScrollPosition = useRef(0);
  const viewScroll = useRef(0);

  const [showSplash, setShowSplash] = useState(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    return !sessionStorage.getItem('splash-seen');
  });

  const { active, scrollToSection, cancelScroll } = useSectionNavigation(view === 'home');
  useScrollReveal();

  useLayoutEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    const themeColor = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim();
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', themeColor);
  }, [dark]);

  const toggle = () => setDark((d) => !d);

  const handleSplashDone = () => {
    sessionStorage.setItem('splash-seen', '1');
    setShowSplash(false);
  };

  const handleCerts = () => {
    cancelScroll();
    cancelAnimationFrame(viewScroll.current);
    if (view === 'home') portfolioScrollPosition.current = window.scrollY;
    setMobileMenuOpen(false);
    window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`);
    window.scrollTo({ top: 0, behavior: 'instant' });
    setView('certificates');
    viewScroll.current = requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  };

  const handleBack = () => {
    cancelAnimationFrame(viewScroll.current);
    setView('home');
    viewScroll.current = requestAnimationFrame(() => {
      window.scrollTo({ top: portfolioScrollPosition.current, behavior: 'instant' });
    });
  };

  const handleNavigate = (section: PortfolioSection) => {
    cancelAnimationFrame(viewScroll.current);
    setMobileMenuOpen(false);
    setView('home');
    const { pathname, search } = window.location;
    window.history.replaceState(null, '', `${pathname}${search}${section === 'home' ? '' : `#${section}`}`);
    scrollToSection(section);
  };

  return (
    <div style={{ minHeight: '100%', background: 'var(--bg)', transition: 'background 0.5s ease' }}>

      {showSplash && <SplashScreen onDone={handleSplashDone} />}

      <ScrollProgressBar />
      <SocialStrip />

      <Nav
        dark={dark} toggle={toggle} active={view === 'certificates' ? 'certifications' : active} menuOpen={mobileMenuOpen}
        onMenuOpen={() => setMobileMenuOpen(true)}
        onCerts={handleCerts}
        onNavigate={handleNavigate}
      />
      <MobileSidebar
        open={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)}
        dark={dark} toggle={toggle} active={view === 'certificates' ? 'certifications' : active}
        onCerts={handleCerts}
        onNavigate={handleNavigate}
      />

      {/* Certificates page — mounted on top, home always stays mounted below */}
      {view === 'certificates' && (
        <div inert={mobileMenuOpen} style={{ position: 'relative', zIndex: 10, background: 'var(--bg)', minHeight: '100vh' }}>
          <Certificates onBack={handleBack} />
        </div>
      )}

      {/* Home — always mounted so IntersectionObserver keeps .in classes */}
      <div style={{ display: view === 'home' ? 'block' : 'none' }} inert={showSplash || mobileMenuOpen}>
        <Hero dark={dark} />
        <DesignationTicker />
        <About />
        <Languages />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
        <WhatsAppFloat />
        <Footer />
      </div>
    </div>
  );
}
