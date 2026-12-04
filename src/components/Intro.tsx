import { useEffect, useRef } from 'react';
import { site } from '../content/site';
import { logoColor } from './Logo';

/**
 * Apertura: sobre negro, el logotipo se revela de izquierda a derecha con su lema,
 * luego viaja hasta su lugar en la navegación mientras el telón sube.
 * Solo una vez por sesión y nunca con movimiento reducido (lo decide index.html).
 */
export function Intro() {
  const ref = useRef<HTMLDivElement>(null);
  const markRef = useRef<HTMLSpanElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const html = document.documentElement;
    if (!html.classList.contains('play-intro')) return;
    const el = ref.current!;
    const mark = markRef.current!;
    let done = false;
    const timers: number[] = [];

    const finish = () => {
      if (done) return;
      done = true;
      timers.forEach(clearTimeout);
      try {
        sessionStorage.setItem('studioee-intro', '1');
      } catch {}
      html.classList.remove('play-intro');
      html.classList.add('intro-done');
    };

    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / 1200);
      if (countRef.current) countRef.current.textContent = String(Math.round(p * 100)).padStart(3, '0');
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    timers.push(
      window.setTimeout(() => {
        const target = document.querySelector<HTMLElement>('[data-logo]');
        if (target && mark.animate) {
          const a = mark.getBoundingClientRect();
          const b = target.getBoundingClientRect();
          const s = b.width / a.width;
          mark.animate(
            [{ transform: 'translate(0,0) scale(1)' }, { transform: `translate(${b.left - a.left}px, ${b.top - a.top}px) scale(${s})` }],
            { duration: 950, easing: 'cubic-bezier(0.7, 0, 0.2, 1)', fill: 'forwards' },
          );
        }
        el.classList.add('is-leaving');
      }, 1500),
    );
    timers.push(window.setTimeout(finish, 2500));

    const skip = () => finish();
    el.addEventListener('click', skip);
    window.addEventListener('keydown', skip, { once: true });
    return () => {
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
      el.removeEventListener('click', skip);
      window.removeEventListener('keydown', skip);
    };
  }, []);

  return (
    <div className="intro" ref={ref} aria-hidden="true">
      <div className="intro__curtain" />
      <div className="intro__stack">
        <span className="intro__mark" ref={markRef}>
          <img src={logoColor} alt="" width={1465} height={213} />
        </span>
        <span className="intro__tag">
          <span className="intro__rule" />
          {site.tagline}
          <span className="intro__rule" />
        </span>
      </div>
      <span className="intro__meta intro__meta--l">{site.location.city}</span>
      <span className="intro__meta intro__meta--r">
        <span ref={countRef}>000</span>
      </span>
    </div>
  );
}
