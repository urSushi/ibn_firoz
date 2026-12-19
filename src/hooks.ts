import { useState, useEffect, useCallback, useRef } from 'react';

export function useWindowWidth() {
  const [w, setW] = useState(() => (typeof window !== 'undefined' ? window.innerWidth : 1200));
  const update = useCallback(() => setW(window.innerWidth), []);
  useEffect(() => {
    window.addEventListener('resize', update, { passive: true });
    return () => window.removeEventListener('resize', update);
  }, [update]);
  return w;
}

export function useScrollReveal() {
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('in')),
      { threshold: 0.10, rootMargin: '0px 0px -40px 0px' }
    );
    document.querySelectorAll('.reveal,.reveal-l,.reveal-r').forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

export function useScrollProgress() {
  const [pct, setPct] = useState(0);
  useEffect(() => {
    const fn = () => {
      const h = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      setPct(h > 0 ? Math.min((window.scrollY / h) * 100, 100) : 0);
    };
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);
  return pct;
}

export const NAV_SECTIONS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
] as const;

export type PortfolioSection = 'home' | typeof NAV_SECTIONS[number]['id'];

function navigationOffset() {
  return (document.getElementById('portfolio-nav')?.getBoundingClientRect().bottom ?? 76) + 12;
}

const SCROLL_KEYS = new Set(['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' ']);

export function useSectionNavigation(enabled: boolean) {
  const [active, setActive] = useState<PortfolioSection>('home');
  const animation = useRef<number | null>(null);

  const cancelScroll = useCallback(() => {
    if (animation.current !== null) window.cancelAnimationFrame(animation.current);
    animation.current = null;
  }, []);

  const updateActive = useCallback(() => {
    if (animation.current !== null) return;
    // Use the section's heading position rather than its visible percentage.
    const marker = navigationOffset() + 4;
    let current: PortfolioSection = 'home';
    for (const { id } of NAV_SECTIONS) {
      const section = document.getElementById(id);
      if (section && section.getBoundingClientRect().top <= marker) current = id;
    }
    setActive(current);
  }, []);

  const scrollToSection = useCallback((section: PortfolioSection) => {
    cancelScroll();
    setActive(section);

    // Let React reveal the portfolio and close the mobile drawer before measuring.
    animation.current = window.requestAnimationFrame((startTime) => {
      const target = document.getElementById(section);
      const root = document.scrollingElement;
      if (!target || !root) {
        animation.current = null;
        return;
      }

      const destination = () => section === 'home' ? 0 : Math.max(0, Math.min(
        window.scrollY + target.getBoundingClientRect().top - navigationOffset(),
        root.scrollHeight - root.clientHeight,
      ));
      const start = window.scrollY;
      const distance = Math.abs(destination() - start);
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const duration = reducedMotion || distance < 2 ? 0 : Math.min(680, 300 + distance * 0.16);

      const step = (now: number) => {
        const progress = duration ? Math.min((now - startTime) / duration, 1) : 1;
        const eased = progress * progress * (3 - 2 * progress);
        window.scrollTo({ top: start + (destination() - start) * eased, behavior: 'instant' });

        // Keep the clicked link selected while we glide past other sections.
        animation.current = progress < 1 ? window.requestAnimationFrame(step) : null;
      };
      step(startTime);
    });
  }, [cancelScroll]);

  useEffect(() => {
    if (!enabled) return;

    const interrupt = () => {
      if (animation.current === null) return;
      cancelScroll();
      updateActive();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || !SCROLL_KEYS.has(event.key)) return;
      const target = event.target;
      if (target instanceof HTMLElement && target.closest('input, textarea, select, [contenteditable]')) return;
      if (event.key === ' ' && target instanceof HTMLElement && target.closest('button, a')) return;
      interrupt();
    };

    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('resize', updateActive);
    window.addEventListener('wheel', interrupt, { passive: true });
    window.addEventListener('touchstart', interrupt, { passive: true });
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('scroll', updateActive);
      window.removeEventListener('resize', updateActive);
      window.removeEventListener('wheel', interrupt);
      window.removeEventListener('touchstart', interrupt);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [enabled, cancelScroll, updateActive]);

  useEffect(() => cancelScroll, [cancelScroll]);

  return { active, scrollToSection, cancelScroll };
}
