import { TICKER_ITEMS } from '@/data';

export function DesignationTicker() {
  const SEP = (
    <span style={{ margin: '0 22px', opacity: 0.45, fontSize: 9, lineHeight: 1 }}>◆</span>
  );

  /* Identical groups travel together so one replaces the other seamlessly. */
  const Block = () => (
    <>
      {TICKER_ITEMS.map((item, i) => (
        <span key={i} style={{
          display: 'inline-flex', alignItems: 'center',
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 14, fontWeight: 500, letterSpacing: '0.06em',
          textTransform: 'uppercase', lineHeight: 1.3,
        }}>
          {item}{SEP}
        </span>
      ))}
    </>
  );

  return (
    /* Extra vertical padding prevents descenders (g, y, p) from clipping */
    <div style={{ background: 'var(--surface2)', borderBlock: '1px solid var(--border)', overflow: 'hidden', padding: '15px 0', color: 'var(--accent)' }}>
      <div className="ticker-track">
        <span className="ticker-group"><Block /></span>
        <span className="ticker-group" aria-hidden="true"><Block /></span>
        <span className="ticker-group" aria-hidden="true"><Block /></span>
        <span className="ticker-group" aria-hidden="true"><Block /></span>
      </div>
    </div>
  );
}
