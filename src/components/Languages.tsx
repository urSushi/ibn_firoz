import { useEffect, useRef, useState } from 'react';
import { Mono, SecHead } from '@/components/ui';
import { LANGS } from '@/data';

const GLOBE_SIZE = 240;
const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ── Globe — receives shared selected state ─────────────────── */

function LanguageGlobe({
  selected,
  onSelect,
}: {
  selected: string | null;
  onSelect: (name: string) => void;
}) {
  const [animationReady, setLineReady] = useState(Boolean(selected));
  const lineReady = animationReady || prefersReducedMotion();
  const isInitialSelection = useRef(true);

  /* Wait for the globe rotation before revealing the location and detail line. */
  useEffect(() => {
    if (isInitialSelection.current) {
      isInitialSelection.current = false;
      return;
    }
    setLineReady(false);
    if (!selected) return;
    const timer = window.setTimeout(() => setLineReady(true), 1250);
    return () => window.clearTimeout(timer);
  }, [selected]);

  const sel = LANGS.find((l) => l.n === selected);
  const WORLD_WIDTH = GLOBE_SIZE * 2;
  const DEFAULT_LONGITUDE = 90;
  const longitude = sel?.lon ?? DEFAULT_LONGITUDE;
  const rawMapOffset = GLOBE_SIZE / 2 - ((longitude + 180) / 360) * WORLD_WIDTH;
  const mapOffset = rawMapOffset > 0 ? rawMapOffset - WORLD_WIDTH : rawMapOffset;
  const markerX = GLOBE_SIZE / 2;
  const markerY = sel ? ((90 - sel.lat) / 180) * GLOBE_SIZE : GLOBE_SIZE / 2;
  const PANEL_ENTRY_X = GLOBE_SIZE + 36;
  const PANEL_ENTRY_Y = GLOBE_SIZE / 2;
  const circuitPath = sel
    ? `M ${markerX} ${markerY} L ${markerX + 20} ${markerY} L ${PANEL_ENTRY_X} ${PANEL_ENTRY_Y}`
    : '';

  return (
    <div className="@container">
      <div style={{ display: 'flex', gap: 24, alignItems: 'center', flexWrap: 'wrap' }}>
        {/* Globe sphere */}
        <div style={{ position: 'relative', flexShrink: 0, width: GLOBE_SIZE, height: GLOBE_SIZE }}>
          <div style={{
            position: 'absolute', inset: -12, borderRadius: '50%',
            background: 'radial-gradient(circle, color-mix(in srgb, var(--accent) 18%, transparent), transparent 70%)',
            pointerEvents: 'none',
          }} />

          {selected && sel && (
            <svg width={PANEL_ENTRY_X + 8} height={GLOBE_SIZE} aria-hidden="true"
              className="hidden @min-[444px]:block"
              style={{ position: 'absolute', top: 0, left: 0, overflow: 'visible', pointerEvents: 'none', zIndex: 20 }}>
              <path d={circuitPath} fill="none" stroke={sel.c} strokeWidth="1.5"
                strokeLinecap="round" strokeLinejoin="round" pathLength="1"
                strokeDasharray="1" strokeDashoffset={lineReady ? 0 : 1}
                style={{ transition: 'stroke-dashoffset 0.8s cubic-bezier(0.22,1,0.36,1)' }} />
              <circle cx={markerX} cy={markerY} r={9} fill="none" stroke={sel.c}
                strokeWidth="1" opacity={lineReady ? 0.45 : 0}
                style={{ transition: 'opacity 0.45s ease 0.12s' }} />
              <circle cx={PANEL_ENTRY_X} cy={PANEL_ENTRY_Y} r={3} fill={sel.c}
                opacity={lineReady ? 1 : 0}
                style={{ transition: 'opacity 0.4s ease 0.45s' }} />
            </svg>
          )}

          <div style={{
            width: GLOBE_SIZE, height: GLOBE_SIZE, borderRadius: '50%',
            position: 'relative', overflow: 'hidden',
            background: 'radial-gradient(circle at 30% 24%, #25416A 0%, #1B2B45 40%, #111D30 74%, #080F1C 100%)',
            boxShadow: [
              'inset -24px -18px 44px rgba(0,0,0,0.72)',
              'inset 10px 8px 24px rgb(182 203 255 / 12%)',
              '0 0 0 1px var(--control-border)',
              '0 18px 48px var(--shadow)',
            ].join(','),
          }}>
            {/* The world remains still until a selected language rotates into view. */}
            <div style={{
              position: 'absolute', top: 0, left: 0,
              width: GLOBE_SIZE * 4, height: GLOBE_SIZE,
              display: 'flex',
              transform: `translate3d(${mapOffset}px, 0, 0)`,
              transition: 'transform 1.45s cubic-bezier(0.22, 1, 0.36, 1)',
              willChange: 'transform',
            }}>
              {[0, 1].map((copy) => (
                <svg
                  key={copy}
                  width={GLOBE_SIZE * 2}
                  height={GLOBE_SIZE}
                  viewBox="0 0 360 180"
                  style={{ flexShrink: 0 }}
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id={`land-${copy}`} x1="0" y1="0" x2="0.8" y2="1">
                      <stop offset="0" stopColor="var(--globe-land)" />
                      <stop offset="0.52" stopColor="var(--globe-mid)" />
                      <stop offset="1" stopColor="var(--globe-edge)" />
                    </linearGradient>
                  </defs>
                  <g
                    fill={`url(#land-${copy})`}
                    stroke="var(--globe-land)"
                    strokeWidth="0.7"
                    strokeLinejoin="round"
                    opacity="0.82"
                  >
                    {/* North America */}
                    <path d="M14 39 C22 25 42 17 63 19 C77 20 88 27 101 29 L109 39 L99 46 L94 57 L84 59 L76 70 L66 69 L58 61 L44 58 L34 50 L20 48 Z" />
                    <path d="M99 19 L114 13 L125 17 L119 29 L108 35 L101 29 Z" />
                    {/* Central America and Caribbean */}
                    <path d="M76 69 L86 72 L91 79 L99 82 L96 87 L87 83 L81 77 Z" />
                    <path d="M101 75 L107 76 L105 79 L99 78 Z" />
                    {/* South America */}
                    <path d="M96 86 C109 84 124 91 128 103 C126 114 119 124 116 136 C111 147 104 158 97 163 L92 148 L85 137 L82 123 L76 112 L79 99 L88 91 Z" />
                    {/* Europe */}
                    <path d="M166 42 L174 35 L184 38 L191 35 L199 40 L196 48 L187 49 L182 55 L173 53 L168 57 L162 51 Z" />
                    <path d="M158 35 L164 30 L170 33 L167 39 L161 40 Z" />
                    {/* Africa */}
                    <path d="M171 57 C184 51 203 55 213 65 L217 80 L208 94 L205 111 L195 128 L185 135 L179 119 L170 105 L165 87 L157 74 L161 62 Z" />
                    <path d="M211 116 L217 111 L220 126 L214 137 L209 131 Z" />
                    {/* Asia */}
                    <path d="M194 41 C211 28 235 24 256 27 L274 23 L293 29 L310 35 L327 47 L322 58 L307 61 L300 70 L286 67 L276 76 L264 72 L254 78 L245 70 L231 69 L222 61 L210 63 L203 52 L195 49 Z" />
                    {/* Arabian Peninsula, India and Southeast Asia */}
                    <path d="M215 67 L228 70 L232 82 L224 90 L215 82 Z" />
                    <path d="M240 72 L253 78 L259 91 L251 108 L243 98 L237 84 Z" />
                    <path d="M267 79 L279 83 L286 93 L281 102 L271 96 L263 87 Z" />
                    <path d="M286 98 L292 99 L297 110 L291 116 L286 108 Z" />
                    <path d="M303 66 L309 62 L312 72 L307 80 L303 75 Z" />
                    {/* Australia and nearby islands */}
                    <path d="M283 123 C294 114 313 112 327 119 L336 132 L331 147 L316 154 L299 151 L286 141 Z" />
                    <path d="M340 145 L347 141 L350 150 L345 157 Z" />
                    <path d="M297 104 L303 105 L306 111 L300 113 Z" />
                  </g>
                  {/* Ice masses */}
                  <path d="M0 169 C42 163 75 171 113 167 C151 163 188 172 228 168 C270 164 315 172 360 166 L360 180 L0 180 Z"
                    fill="rgb(234 241 255 / 34%)" />
                </svg>
              ))}
            </div>
            {/* Curved cartographic grid */}
            <svg viewBox="0 0 240 240" aria-hidden="true"
              style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.16 }}>
              <g fill="none" stroke="#B6CBFF" strokeWidth="0.65">
                <ellipse cx="120" cy="120" rx="42" ry="119" />
                <ellipse cx="120" cy="120" rx="83" ry="119" />
                <ellipse cx="120" cy="120" rx="119" ry="34" />
                <ellipse cx="120" cy="120" rx="119" ry="72" />
                <path d="M1 120 H239" />
              </g>
            </svg>
            {/* Atmospheric reflection and day-night falloff */}
            <div style={{
              position: 'absolute', inset: 0, pointerEvents: 'none',
              background: [
                'radial-gradient(circle at 28% 20%, rgba(186,230,253,0.18), transparent 36%)',
                'linear-gradient(105deg, rgba(255,255,255,0.035) 5%, transparent 42%)',
                'radial-gradient(circle at 76% 58%, transparent 34%, rgba(0,0,0,0.42) 78%)',
              ].join(','),
            }} />
            {/* Atmospheric rim */}
            <div style={{
              position: 'absolute', inset: 0, pointerEvents: 'none', borderRadius: '50%',
              boxShadow: 'inset 0 0 3px rgba(186,230,253,0.4), inset 0 0 42px rgba(0,0,0,0.5)',
            }} />
            {/* Exact geographic location appears once the rotation completes. */}
            {sel && (
              <button type="button"
                onClick={() => onSelect(sel.n)}
                aria-label={`Clear ${sel.location}, ${sel.country} selection`}
                disabled={!lineReady}
                style={{
                  position: 'absolute', left: markerX, top: markerY,
                  width: 44, height: 44, borderRadius: '50%',
                  display: 'grid', placeItems: 'center', color: 'var(--globe-land)',
                  transform: `translate(-50%, -50%) scale(${lineReady ? 1 : 0.45})`,
                  opacity: lineReady ? 1 : 0,
                  cursor: 'pointer', zIndex: 10,
                  transition: 'opacity 0.4s ease, transform 0.55s cubic-bezier(0.22,1,0.36,1)',
                }}>
                <span style={{
                  position: 'absolute', inset: 9, borderRadius: '50%',
                  border: '1.5px solid currentColor',
                  boxShadow: '0 0 18px currentColor',
                  animation: 'pulse-ring 2.4s cubic-bezier(0.66,0,0,1) infinite',
                }} />
                <span style={{
                  width: 11, height: 11, borderRadius: '50%',
                  background: 'var(--action)', border: '2px solid currentColor',
                  boxShadow: '0 0 14px currentColor',
                }} />
              </button>
            )}
          </div>

          {/* Ground shadow */}
          <div style={{
            position: 'absolute', bottom: -14, left: '10%', right: '10%', height: 20,
            background: 'radial-gradient(ellipse, color-mix(in srgb, var(--accent) 22%, transparent), transparent 70%)',
            filter: 'blur(8px)', pointerEvents: 'none',
          }} />
        </div>

        {/* Info panel - appears with circuit line */}
        <div aria-live="polite" style={{
          flex: '1 1 180px', minWidth: 0,
          opacity: sel && lineReady ? 1 : 0,
          transform: sel && lineReady ? 'translateX(0)' : 'translateX(-12px)',
          transition: 'opacity 0.55s ease 0.12s, transform 0.55s cubic-bezier(0.22,1,0.36,1) 0.12s',
          pointerEvents: sel ? 'auto' : 'none',
        }}>
          {sel && (
            <div style={{
              padding: '22px 24px',
              background: 'var(--surface)',
              border: `1.5px solid color-mix(in srgb, ${sel.c} 40%, transparent)`,
              borderLeft: `3px solid ${sel.c}`,
              borderRadius: 14,
              boxShadow: `0 8px 32px color-mix(in srgb, ${sel.c} 15%, transparent)`,
            }}>
              <div style={{ fontSize: 32, marginBottom: 8 }}>{sel.flag}</div>
              <div style={{ fontFamily: "'Outfit',sans-serif", fontSize: 22, fontWeight: 800,
                color: sel.c, letterSpacing: '-0.02em', marginBottom: 2 }}>{sel.n}</div>
              <Mono style={{ fontSize: 14, color: 'var(--text3)', display: 'block', marginBottom: 12 }}>
                {sel.location}, {sel.country}
              </Mono>
              <div style={{
                display: 'inline-block', padding: '4px 14px',
                background: `color-mix(in srgb, ${sel.c} 14%, transparent)`,
                color: sel.c, borderRadius: 20,
                fontSize: 12, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase',
                fontFamily: "'JetBrains Mono',monospace", marginBottom: 14,
              }}>{sel.l}</div>
            </div>
          )}
        </div>
      </div>

      {/* Hint + legend pills */}
      <div style={{ marginTop: 14 }}>
        <Mono style={{ fontSize: 14, color: 'var(--text3)' }}>
          {selected ? 'Select another language to travel there.' : 'Select a language to rotate the globe.'}
        </Mono>
      </div>
      <div style={{ marginTop: 16, display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        {LANGS.map((lang) => (
          <button type="button" key={lang.n} onClick={() => onSelect(lang.n)} aria-pressed={selected === lang.n}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 7,
              padding: '6px 14px', minHeight: 44,
              background: selected === lang.n
                ? `color-mix(in srgb, ${lang.c} 14%, var(--surface))`
                : 'var(--surface)',
              border: selected === lang.n
                ? `1px solid ${lang.c}`
                : '1px solid var(--border)',
              borderRadius: 20, cursor: 'pointer', transition: 'all 0.4s cubic-bezier(0.22,1,0.36,1)',
            }}>
            <span style={{ width: 7, height: 7, borderRadius: '50%', background: lang.c, boxShadow: `0 0 6px ${lang.c}` }} />
            <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--text)' }}>{lang.n}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ── Languages section ────────────────────────────────────────── */

export function Languages() {
  const [selected, setSelected] = useState<string | null>('Bangla');
  /* Track click count per language to re-trigger bar animation */
  const [clickCounts, setClickCounts] = useState<Record<string, number>>({});

  const handleSelect = (name: string) => {
    const next = selected === name ? null : name;
    setSelected(next);
    if (next) {
      setClickCounts((prev) => ({ ...prev, [name]: (prev[name] ?? 0) + 1 }));
    }
  };

  return (
    <section id="languages" style={{ padding: '120px 24px', background: 'var(--bg2)' }}>
      <div style={{ maxWidth: 1180, margin: '0 auto' }}>
        <SecHead eyebrow="Languages" title={<>Global <span className="g-text">proficiency</span></>} />

        <div className="about-grid reveal" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'start' }}>
          {/* Left: globe */}
          <div>
            <LanguageGlobe selected={selected} onSelect={handleSelect} />
          </div>

          {/* Right: proficiency bars — bar animates when its language is clicked */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {LANGS.map((lang) => {
              const isSelected = selected === lang.n;
              const clickKey = clickCounts[lang.n] ?? 0;
              return (
                <button type="button" aria-pressed={isSelected}
                  key={lang.n}
                  onClick={() => handleSelect(lang.n)}
                  style={{
                    cursor: 'pointer', textAlign: 'left',
                    padding: '14px 16px', borderRadius: 12,
                    background: isSelected
                      ? `color-mix(in srgb, ${lang.c} 6%, var(--surface))`
                      : 'var(--surface)',
                    border: isSelected
                      ? `1px solid color-mix(in srgb, ${lang.c} 35%, transparent)`
                      : '1px solid var(--border)',
                    transition: 'all 0.45s cubic-bezier(0.22,1,0.36,1)',
                  }}>
                  <span style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <span style={{ fontSize: 22 }}>{lang.flag}</span>
                      <span>
                        <span style={{
                          display: 'block',
                          fontFamily: "'Outfit',sans-serif", fontSize: 15, fontWeight: 700,
                          color: isSelected ? lang.c : 'var(--text)',
                          transition: 'color 0.3s ease',
                        }}>{lang.n}</span>
                        <span style={{ fontSize: 12, color: 'var(--text3)', fontFamily: "'JetBrains Mono',monospace", letterSpacing: '0.08em', textTransform: 'uppercase' }}>{lang.l}</span>
                      </span>
                    </span>
                    <Mono style={{ fontSize: 14, color: lang.c, fontWeight: 800 }}>{lang.p}%</Mono>
                  </span>

                  {/* Bar track */}
                  <span aria-hidden="true" style={{ display: 'block', height: 7, background: 'var(--surface2)', borderRadius: 100, overflow: 'hidden', border: '1px solid var(--border)' }}>
                    {/*
                      Key changes on every click → element remounts → CSS transition fires from width:0 → lang.p%
                      This creates the fill animation on each click.
                    */}
                    <span style={{ display: 'block', width: `${lang.p}%`, height: '100%', transformOrigin: 'left center' }}>
                      <span
                        key={`bar-${lang.n}-${clickKey}`}
                        style={{
                          display: 'block', height: '100%', width: '100%',
                          background: isSelected
                            ? `linear-gradient(90deg, ${lang.c}, color-mix(in srgb, ${lang.c} 70%, white))`
                            : lang.c,
                          borderRadius: 100,
                          boxShadow: isSelected ? `0 0 10px ${lang.c}` : `0 0 5px ${lang.c}60`,
                          transformOrigin: 'left center',
                          animation: 'bar-fill-in 1.1s cubic-bezier(0.16,1,0.3,1) forwards',
                          transition: 'box-shadow 0.35s ease, background 0.35s ease',
                        }}
                      />
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
