import { useState, useEffect, useLayoutEffect, useRef } from 'react';
import { Mail, Menu, X } from 'lucide-react';
import { LinkedinIcon, GithubIcon, WhatsAppIcon } from '@/icons';
import { ThemeToggle, Mono } from '@/components/ui';
import { NAV_SECTIONS, type PortfolioSection } from '@/hooks';

/* ── Fixed left social strip ─────────────────────────────── */

export function SocialStrip() {
  return (
    <div className="social-strip" style={{
      position: 'fixed', left: 24, bottom: 0, zIndex: 50,
      display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14,
    }}>
      {[
        { icon: <LinkedinIcon size={15} />, href: 'https://www.linkedin.com/in/didar-ibn-firoz-376320414/', label: 'LinkedIn' },
        { icon: <GithubIcon size={15} />,   href: 'https://github.com/urSushi', label: 'GitHub' },
        { icon: <Mail size={15} />,         href: 'mailto:didarabid@gmail.com', label: 'Email' },
      ].map((s) => (
        <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}
          style={{ color: 'var(--text3)', display: 'flex', transition: 'color 0.2s, transform 0.2s' }}
          onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--accent)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
          onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text3)'; e.currentTarget.style.transform = 'translateY(0)'; }}>
          {s.icon}
        </a>
      ))}
      <div style={{ width: 1, height: 72, background: 'linear-gradient(to bottom, var(--text3), transparent)', marginTop: 4 }} />
    </div>
  );
}

/* ── Mobile slide-in sidebar ─────────────────────────────── */

export function MobileSidebar({
  open, onClose, dark, toggle, active, onCerts, onNavigate,
}: {
  open: boolean; onClose: () => void; dark: boolean; toggle: () => void; active: string;
  onCerts: () => void; onNavigate: (section: PortfolioSection) => void;
}) {
  const sidebarRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!open) return;
    const rootStyle = document.documentElement.style;
    const previous = rootStyle.overflowY;
    rootStyle.overflowY = 'hidden';
    return () => { rootStyle.overflowY = previous; };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement;
    sidebarRef.current?.querySelector('button')?.focus({ preventScroll: true });
    return () => { if (previous instanceof HTMLElement) previous.focus({ preventScroll: true }); };
  }, [open]);

  return (
    <>
      <div onClick={onClose} style={{
        position: 'fixed', inset: 0, zIndex: 199,
        background: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(6px)',
        opacity: open ? 1 : 0, pointerEvents: open ? 'auto' : 'none',
        transition: 'opacity 0.35s ease',
      }} />
      <div id="mobile-navigation" ref={sidebarRef} role="dialog" aria-modal={open || undefined}
        aria-label="Portfolio navigation" aria-hidden={!open} inert={!open} onKeyDown={(event) => {
          if (event.key === 'Escape') {
            event.preventDefault();
            onClose();
          }
          if (event.key !== 'Tab') return;
          const targets = event.currentTarget.querySelectorAll<HTMLElement>('a[href], button');
          const first = targets[0];
          const last = targets[targets.length - 1];
          if (event.shiftKey ? document.activeElement === first : document.activeElement === last) {
            event.preventDefault();
            (event.shiftKey ? last : first)?.focus();
          }
        }} style={{
        position: 'fixed', top: 0, right: 0, bottom: 0, zIndex: 200,
        width: 'min(300px, 82vw)',
        background: 'var(--surface)', borderLeft: '1px solid var(--border)',
        display: 'flex', flexDirection: 'column',
        overflowY: 'auto', overscrollBehavior: 'contain',
        padding: 'env(safe-area-inset-top, 0px) env(safe-area-inset-right, 0px) env(safe-area-inset-bottom, 0px) 0',
        transform: open ? 'translateX(0)' : 'translateX(100%)',
        visibility: open ? 'visible' : 'hidden',
        transition: `transform 0.42s cubic-bezier(0.16,1,0.3,1), visibility 0s ${open ? '0s' : '0.42s'}`,
        boxShadow: open ? '-20px 0 60px rgba(0,0,0,0.35)' : 'none',
      }}>
        <div style={{
          padding: '20px 24px', borderBottom: '1px solid var(--border)',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          <Mono style={{ fontSize: 13, fontWeight: 700 }}>
            <span className="g-text">ibn.firoz</span>
          </Mono>
          <button onClick={onClose} aria-label="Close menu" style={{
            background: 'var(--surface2)', border: '1px solid var(--border)',
            borderRadius: 8, padding: 6, cursor: 'pointer', color: 'var(--text2)',
            width: 44, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <X size={16} />
          </button>
        </div>
        <nav style={{ padding: '24px', flex: 1, display: 'flex', flexDirection: 'column', gap: 4 }}>
          {NAV_SECTIONS.map(({ id, label }) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined} onClick={(event) => {
              if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
              event.preventDefault();
              onNavigate(id);
            }}
              style={{
                display: 'block', padding: '13px 16px', borderRadius: 10,
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 14, fontWeight: active === id ? 700 : 500,
                color: active === id ? 'var(--accent)' : 'var(--text2)',
                background: active === id
                  ? 'color-mix(in srgb, var(--accent) 10%, transparent)'
                  : 'transparent',
                border: active === id
                  ? '1px solid color-mix(in srgb, var(--accent) 25%, transparent)'
                  : '1px solid transparent',
                textDecoration: 'none', transition: 'all 0.2s ease',
              }}>
              {label}
            </a>
          ))}
          <button type="button" aria-current={active === 'certifications' ? 'page' : undefined} onClick={onCerts}
            style={{
              display: 'block', padding: '13px 16px', borderRadius: 10,
              fontFamily: "'JetBrains Mono', monospace", textAlign: 'left',
              fontSize: 14, fontWeight: active === 'certifications' ? 700 : 500,
              color: active === 'certifications' ? 'var(--accent)' : 'var(--text2)',
              background: active === 'certifications'
                ? 'color-mix(in srgb, var(--accent) 10%, transparent)'
                : 'transparent',
              border: active === 'certifications'
                ? '1px solid color-mix(in srgb, var(--accent) 25%, transparent)'
                : '1px solid transparent',
              cursor: 'pointer', transition: 'all 0.2s ease', width: '100%',
            }}>
            Certifications
          </button>
        </nav>
        <div style={{ padding: '20px 24px', borderTop: '1px solid var(--border)', display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: 14, color: 'var(--text3)' }}>Theme</span>
            <ThemeToggle dark={dark} toggle={toggle} />
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {[
              { icon: <LinkedinIcon size={14} />, href: 'https://www.linkedin.com/in/didar-ibn-firoz-376320414/', label: 'LinkedIn' },
              { icon: <GithubIcon size={14} />,   href: 'https://github.com/urSushi', label: 'GitHub' },
              { icon: <Mail size={14} />,         href: 'mailto:didarabid@gmail.com', label: 'Email' },
              { icon: <WhatsAppIcon size={14} />, href: 'https://wa.me/8801959089483', label: 'WhatsApp' },
            ].map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}
                style={{
                  width: 44, height: 44, borderRadius: 9,
                  background: 'var(--surface2)', border: '1px solid var(--border)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'var(--text2)', textDecoration: 'none', transition: 'all 0.2s ease',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.color = 'var(--accent)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text2)'; }}>
                {s.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

/* ── Sliding-pill nav links ──────────────────────────────── */

function NavLinks({ active, onCerts, onNavigate }: {
  active: string; onCerts: () => void; onNavigate: (section: PortfolioSection) => void;
}) {
  const linkRefs = useRef<(HTMLElement | null)[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const [pillStyle, setPillStyle] = useState({ left: 0, width: 0, opacity: 0 });

  useLayoutEffect(() => {
    const idx = active === 'certifications'
      ? NAV_SECTIONS.length
      : NAV_SECTIONS.findIndex(({ id }) => id === active);
    const el = linkRefs.current[idx];
    const container = containerRef.current;
    if (!el || !container) {
      setPillStyle((p) => p.opacity ? { ...p, opacity: 0 } : p);
      return;
    }
    const measure = () => {
      const { left, width } = el.getBoundingClientRect();
      if (!width) return;
      const offset = left - container.getBoundingClientRect().left;
      setPillStyle((previous) => previous.left === offset && previous.width === width && previous.opacity
        ? previous
        : { left: offset, width, opacity: 1 });
    };
    measure();
    const resize = new ResizeObserver(measure);
    resize.observe(container);
    linkRefs.current.forEach((link) => { if (link) resize.observe(link); });
    return () => resize.disconnect();
  }, [active]);

  return (
    <div
      ref={containerRef}
      className="nav-desktop"
      style={{ display: 'flex', alignItems: 'center', gap: 2, position: 'relative' }}>

      {/* Sliding background pill */}
      <div aria-hidden="true" data-nav-indicator style={{
        position: 'absolute', top: '50%', left: 0,
        height: 34,
        transform: `translate(${pillStyle.left}px, -50%)`,
        width: pillStyle.width,
        borderRadius: 100,
        background: 'color-mix(in srgb, var(--accent) 12%, var(--surface))',
        border: '1px solid color-mix(in srgb, var(--accent) 30%, transparent)',
        opacity: pillStyle.opacity,
        transition: 'transform 0.36s cubic-bezier(0.22,1,0.36,1), width 0.36s cubic-bezier(0.22,1,0.36,1), opacity 0.2s ease',
        pointerEvents: 'none',
        zIndex: 0,
      }} />

      {NAV_SECTIONS.map(({ id, label }, i) => {
        const isActive = active === id;
        return (
          <a
            key={id}
            aria-current={isActive ? 'location' : undefined}
            ref={(el) => { linkRefs.current[i] = el; }}
            href={`#${id}`}
            onClick={(event) => {
              if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
              event.preventDefault();
              onNavigate(id);
            }}
            style={{
              position: 'relative', zIndex: 1,
              display: 'inline-flex', alignItems: 'center', minHeight: 44,
              padding: '6px 13px', borderRadius: 100,
              fontSize: 14, fontFamily: "'JetBrains Mono', monospace",
              fontWeight: 500,
              letterSpacing: '0.01em',
              color: isActive ? 'var(--accent)' : 'var(--text2)',
              textDecoration: 'none',
              background: 'transparent',
              border: '1px solid transparent',
              transition: 'color 0.22s ease',
              whiteSpace: 'nowrap',
            }}
            onMouseEnter={(e) => {
              if (!isActive) e.currentTarget.style.color = 'var(--text)';
            }}
            onMouseLeave={(e) => {
              if (!isActive) e.currentTarget.style.color = 'var(--text2)';
            }}>
            {label}
          </a>
        );
      })}

      {/* Certifications uses the same neutral treatment as the other links. */}
      <button
        type="button"
        aria-current={active === 'certifications' ? 'page' : undefined}
        ref={(el) => { linkRefs.current[NAV_SECTIONS.length] = el; }}
        onClick={onCerts}
        style={{
          position: 'relative', zIndex: 1,
          display: 'inline-flex', alignItems: 'center', minHeight: 44,
          padding: '6px 13px', borderRadius: 100,
          fontSize: 14, fontFamily: "'JetBrains Mono', monospace",
          fontWeight: 500, letterSpacing: '0.01em',
          color: active === 'certifications' ? 'var(--accent)' : 'var(--text2)',
          background: 'transparent',
          border: '1px solid transparent',
          cursor: 'pointer', whiteSpace: 'nowrap',
          transition: 'color 0.28s cubic-bezier(0.16,1,0.3,1)',
        }}
        onMouseEnter={(e) => { if (active !== 'certifications') e.currentTarget.style.color = 'var(--text)'; }}
        onMouseLeave={(e) => {
          e.currentTarget.style.color = active === 'certifications' ? 'var(--accent)' : 'var(--text2)';
        }}>
        Certifications
      </button>
    </div>
  );
}

/* ── Floating pill navigation ────────────────────────────── */
/*
 * Inspired by yashahire.info: a centered frosted-glass capsule that
 * floats above the page content. Logo on the left, nav links in the
 * center, theme toggle on the right — all inside one rounded pill.
 * On scroll the shadow deepens and the background becomes more opaque.
 */

export function Nav({ dark, toggle, active, menuOpen, onMenuOpen, onCerts, onNavigate }: {
  dark: boolean; toggle: () => void; active: string; menuOpen: boolean; onMenuOpen: () => void;
  onCerts: () => void; onNavigate: (section: PortfolioSection) => void;
}) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 24);
    fn();
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    /* Outer wrapper keeps the pill centred with fixed positioning */
    <div style={{
      position: 'fixed',
      top: 'calc(16px + env(safe-area-inset-top, 0px))',
      left: '50%',
      transform: 'translateX(-50%)',
      zIndex: 100,
      willChange: 'transform',
      transition: 'top 0.5s cubic-bezier(0.16,1,0.3,1)',
    }}>
      {/* The pill itself */}
      <nav id="portfolio-nav" aria-label="Main navigation" style={{
        display: 'flex',
        alignItems: 'center',
        gap: 0,
        /* Pill shape */
        borderRadius: 100,
        padding: '7px 7px 7px 20px',
        /* Frosted glass — more opaque on scroll */
        background: scrolled
          ? 'var(--nav-bg)'
          : 'color-mix(in srgb, var(--nav-bg) 94%, transparent)',
        backdropFilter: 'blur(32px) saturate(1.8)',
        WebkitBackdropFilter: 'blur(32px) saturate(1.8)',
        /* Border — brighter accent tint on scroll */
        border: scrolled
          ? '1px solid color-mix(in srgb, var(--accent) 28%, var(--border))'
          : '1px solid var(--border)',
        /* Shadow deepens on scroll */
        boxShadow: scrolled
          ? '0 8px 40px var(--shadow), 0 2px 0 color-mix(in srgb, var(--accent) 8%, transparent), inset 0 1px 0 rgba(255,255,255,0.06)'
          : '0 2px 20px var(--shadow), inset 0 1px 0 rgba(255,255,255,0.04)',
        transition: 'background 0.5s cubic-bezier(0.16,1,0.3,1), border-color 0.5s cubic-bezier(0.16,1,0.3,1), box-shadow 0.5s cubic-bezier(0.16,1,0.3,1)',
        whiteSpace: 'nowrap',
        willChange: 'box-shadow, background',
      }}>

        {/* Logo */}
        <a href="#home" aria-current={active === 'home' ? 'location' : undefined} onClick={(event) => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          event.preventDefault();
          onNavigate('home');
        }} style={{ textDecoration: 'none', marginRight: 28, flexShrink: 0 }}>
          <Mono style={{ fontSize: 14, fontWeight: 700, letterSpacing: '-0.02em' }}>
            <span className="g-text">ibn</span>
            <span style={{ color: 'var(--text3)' }}>.</span>
            <span style={{ color: 'var(--text)' }}>firoz</span>
            <span style={{
              color: 'var(--accent)',
              animation: 'cursor-blink 1.2s step-end infinite',
            }}>_</span>
          </Mono>
        </a>

        {/* Separator */}
        <div style={{ width: 1, height: 18, background: 'var(--border)', marginRight: 28, flexShrink: 0 }} />

        {/* Desktop nav links — sliding pill indicator */}
        <NavLinks active={active} onCerts={onCerts} onNavigate={onNavigate} />

        {/* Mobile: just show hamburger in place of links */}
        <div className="nav-mobile-btn" style={{ display: 'none', alignItems: 'center' }}>
          {/* intentionally empty — toggle + hamburger are after the separator below */}
        </div>

        {/* Separator */}
        <div className="nav-desktop" style={{ width: 1, height: 18, background: 'var(--border)', margin: '0 16px', flexShrink: 0 }} />

        {/* Theme toggle + (mobile) hamburger — always visible */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
          <ThemeToggle dark={dark} toggle={toggle} />
          {/* Hamburger — only on mobile */}
          <button
            onClick={onMenuOpen}
            aria-label="Open menu"
            aria-controls="mobile-navigation"
            aria-expanded={menuOpen}
            className="nav-mobile-btn"
            style={{
              display: 'none',
              background: 'var(--surface2)', border: '1px solid var(--border)',
              borderRadius: 100, padding: '7px 10px', cursor: 'pointer', color: 'var(--text)',
              width: 44, height: 44, alignItems: 'center', justifyContent: 'center', marginLeft: 4,
            }}>
            <Menu size={16} />
          </button>
        </div>
      </nav>
    </div>
  );
}
