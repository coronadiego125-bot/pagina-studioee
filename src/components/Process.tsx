import { useEffect, useRef } from 'react';
import { process } from '../content/site';
import { useScrollProgress } from '../lib/motion';

/**
 * Narrativa horizontal: al desplazar hacia abajo, el proceso avanza de lado.
 * Un mismo signo evoluciona en cada etapa: punto → ideas → retícula → bloques → crecimiento.
 * En móvil y con movimiento reducido se presenta en vertical.
 */
export function Process() {
  const trackRef = useRef<HTMLDivElement>(null);
  const horizontal = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 900px) and (min-height: 560px) and (prefers-reduced-motion: no-preference)');
    const update = () => {
      horizontal.current = mq.matches;
      if (!mq.matches && trackRef.current) trackRef.current.style.transform = '';
    };
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const ref = useScrollProgress<HTMLElement>((p, el) => {
    el.style.setProperty('--proc-p', p.toFixed(4));
    const step = Math.min(process.length - 1, Math.floor(p * process.length * 0.999));
    el.dataset.step = String(step);
    const track = trackRef.current;
    if (!track || !horizontal.current) return;
    const max = track.scrollWidth - window.innerWidth;
    track.style.transform = `translate3d(${-p * max}px,0,0)`;
  }, 'sticky');

  return (
    <section id="proceso" className="proc" data-theme-section="dark" ref={ref} aria-labelledby="proc-title">
      <div className="proc__sticky">
        <div className="proc__head grid">
          <span className="label">(Proceso creativo)</span>
          <h2 id="proc-title" className="proc__title">
            {process.map((s, i) => (
              <span key={s.word} className="proc__crumb" data-i={i}>
                {s.word}
                {i < process.length - 1 && <span aria-hidden="true"> → </span>}
              </span>
            ))}
          </h2>
        </div>

        <div className="proc__track" ref={trackRef}>
          {process.map((s, i) => (
            <article key={s.word} className={`proc__panel${i === process.length - 1 ? ' proc__panel--last' : ''}`} data-i={i}>
              <span className="proc__n">{String(i + 1).padStart(2, '0')}/{String(process.length).padStart(2, '0')}</span>
              <StepSign i={i} />
              <h3 className="proc__word">{s.word}</h3>
              <p className="proc__line">{s.line}</p>
            </article>
          ))}
        </div>

        <div className="proc__rail" aria-hidden="true">
          <span className="proc__rail-fill" />
        </div>
      </div>
    </section>
  );
}

function StepSign({ i }: { i: number }) {
  const s = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.5 };
  return (
    <svg className="proc__sign" viewBox="0 0 320 220" aria-hidden="true">
      {i === 0 && (
        <g>
          {[30, 60, 90].map((r) => <circle key={r} cx="160" cy="110" r={r} {...s} strokeDasharray="3 7" />)}
          <circle cx="160" cy="110" r="8" fill="var(--signal)" />
        </g>
      )}
      {i === 1 && (
        <g>
          {[[60, 50], [120, 150], [200, 40], [250, 130], [90, 110], [170, 90], [280, 70], [40, 170]].map(([x, y], k) => (
            <circle key={k} cx={x} cy={y} r="5" fill="currentColor" opacity={0.6} />
          ))}
          <circle cx="170" cy="90" r="24" {...s} />
          <circle cx="170" cy="90" r="7" fill="var(--signal)" />
        </g>
      )}
      {i === 2 && (
        <g>
          {Array.from({ length: 7 }, (_, k) => <line key={`v${k}`} x1={40 + k * 40} y1="20" x2={40 + k * 40} y2="200" {...s} opacity={0.3} />)}
          {Array.from({ length: 5 }, (_, k) => <line key={`h${k}`} x1="20" y1={30 + k * 40} x2="300" y2={30 + k * 40} {...s} opacity={0.3} />)}
          <rect x="120" y="70" width="80" height="80" fill="var(--signal)" />
        </g>
      )}
      {i === 3 && (
        <g>
          <rect x="70" y="150" width="180" height="40" fill="currentColor" />
          <rect x="100" y="104" width="120" height="40" fill="currentColor" opacity={0.75} />
          <rect x="130" y="58" width="60" height="40" fill="var(--signal)" />
          <line x1="40" y1="196" x2="280" y2="196" {...s} />
        </g>
      )}
      {i === 4 && (
        <g>
          {[14, 26, 44, 70, 104].map((z, k) => (
            <rect key={z} x={60 + k * 34 - z / 2 + 30} y={190 - z} width={z} height={z} fill={k === 4 ? 'var(--ink)' : 'none'} stroke="var(--ink)" strokeWidth={1.5} />
          ))}
        </g>
      )}
    </svg>
  );
}
