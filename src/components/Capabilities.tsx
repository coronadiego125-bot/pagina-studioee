import { useRef, useState, type PointerEvent } from 'react';
import { capabilities, type Capability } from '../content/site';
import { useReveal } from '../lib/motion';

export function Capabilities() {
  const [open, setOpen] = useState<number | null>(null);
  const [hover, setHover] = useState<number | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const headRef = useReveal<HTMLDivElement>();

  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse' || !previewRef.current) return;
    // la tarjeta sigue al cursor, pero siempre en el tercio derecho para no tapar el título
    const x = Math.min(Math.max(e.clientX + 32, window.innerWidth * 0.64), window.innerWidth - 324);
    previewRef.current.style.transform = `translate3d(${x}px, ${e.clientY - 90}px, 0)`;
  };

  return (
    <section id="capacidades" className="caps" data-theme-section="light" aria-labelledby="caps-title" onPointerMove={onMove}>
      <div className="caps__head grid" ref={headRef}>
        <span className="label">(Capacidades)</span>
        <h2 id="caps-title" className="caps__title">
          <span className="mask"><span>Lo que</span></span>
          <span className="mask"><span>hacemos bien.</span></span>
        </h2>
      </div>

      <ol className="caps__list" onPointerLeave={() => setHover(null)}>
        {capabilities.map((c, i) => {
          const isOpen = open === i;
          return (
            <li key={c.n} className={`cap${isOpen ? ' is-open' : ''}${hover === i ? ' is-hover' : ''}`}>
              <button
                className="cap__row"
                aria-expanded={isOpen}
                aria-controls={`cap-${c.n}`}
                onClick={() => setOpen(isOpen ? null : i)}
                onPointerEnter={(e) => e.pointerType === 'mouse' && setHover(i)}
              >
                <span className="cap__n">{c.n}</span>
                <span className="cap__dash" aria-hidden="true">—</span>
                <span className="cap__title">{c.title}</span>
                <span className="cap__plus" aria-hidden="true" />
              </button>
              <div id={`cap-${c.n}`} className="cap__body" role="region" aria-label={c.title}>
                <div className="cap__body-inner">
                  <p>{c.text}</p>
                  <Glyph kind={c.glyph} className="cap__glyph-inline" />
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      <div className={`caps__preview${hover !== null ? ' is-on' : ''}`} ref={previewRef} aria-hidden="true">
        {capabilities.map((c, i) => (
          <div key={c.n} className={`caps__card${hover === i ? ' is-on' : ''}`}>
            <Glyph kind={c.glyph} />
            <p>{c.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Glyph({ kind, className = '' }: { kind: Capability['glyph']; className?: string }) {
  const common = { className: `glyph ${className}`, viewBox: '0 0 240 160', 'aria-hidden': true as const };
  const S = { stroke: 'var(--ink)', strokeWidth: 1.5, fill: 'none' };
  switch (kind) {
    case 'frame':
      return (
        <svg {...common}>
          <rect x="20" y="20" width="200" height="120" {...S} />
          <rect x="20" y="20" width="200" height="22" fill="var(--ink)" />
          <rect x="36" y="58" width="90" height="10" fill="var(--ink)" />
          <rect x="36" y="76" width="64" height="6" fill="var(--ink)" opacity=".5" />
          <rect x="140" y="58" width="64" height="66" {...S} />
          <line x1="140" y1="58" x2="204" y2="124" {...S} />
          <line x1="204" y1="58" x2="140" y2="124" {...S} />
        </svg>
      );
    case 'code':
      return (
        <svg {...common}>
          <path d="M70 40 L30 80 L70 120 M170 40 L210 80 L170 120 M135 30 L105 130" {...S} strokeWidth={3} />
        </svg>
      );
    case 'motion':
      return (
        <svg {...common}>
          {[0, 1, 2, 3, 4].map((i) => (
            <circle key={i} cx={40 + i * 40} cy={80 - Math.sin(i * 0.8) * 34} r={14} fill={i === 4 ? 'var(--ink)' : 'none'} stroke="var(--ink)" strokeOpacity={0.25 + i * 0.18} strokeWidth={1.5} />
          ))}
        </svg>
      );
    case 'mark':
      return (
        <svg {...common}>
          <path d="M60 36v88M60 36h44M60 80h32M60 124h44M180 36v88M180 36h-44M180 80h-32M180 124h-44" {...S} strokeWidth={10} strokeLinecap="square" />
        </svg>
      );
    case 'cart':
      return (
        <svg {...common}>
          {Array.from({ length: 8 }, (_, i) => (
            <rect key={i} x={28 + (i % 4) * 48} y={30 + Math.floor(i / 4) * 54} width="38" height="44" fill={i === 5 ? 'var(--ink)' : 'none'} stroke="var(--ink)" strokeWidth={1.5} />
          ))}
        </svg>
      );
    case 'speed':
      return (
        <svg {...common}>
          {Array.from({ length: 9 }, (_, i) => (
            <rect key={i} x={30 + i * 21} y={130 - (i + 1) * 11} width="12" height={(i + 1) * 11} fill="var(--ink)" opacity={0.2 + i * 0.1} />
          ))}
          <line x1="20" y1="131" x2="220" y2="131" {...S} />
        </svg>
      );
  }
}
