import { useEffect, useRef } from 'react';

/**
 * Campo de agujas: una retícula de trazos finos que gira hacia el cursor.
 * Cerca del puntero las agujas crecen y se entintan; lejos, descansan en gris.
 * Sin cursor (táctil) un punto invisible recorre una curva lenta.
 * Se pausa fuera de pantalla y queda estático con movimiento reducido.
 */
export function FieldCanvas({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let w = 0, h = 0, dpr = 1, step = 28;
    let raf = 0;
    let visible = true;
    const target = { x: 0, y: 0 };
    const p = { x: 0, y: 0 };
    let lastMove = -1e9;

    // Colores definidos en CSS (.hero__field): --field-near, --field-far, --field-dot
    const css = getComputedStyle(canvas);
    const ink = css.getPropertyValue('--field-near').trim() || '#f4f4f1';
    const mute = css.getPropertyValue('--field-far').trim() || '#4a4a4a';
    const signal = css.getPropertyValue('--field-dot').trim() || '#c7fb08';

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      step = w < 640 ? 24 : w < 1100 ? 28 : 32;
      if (!lastMove || lastMove < 0) {
        p.x = target.x = w * 0.62;
        p.y = target.y = h * 0.38;
      }
      if (reduce) draw(0);
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      const R = Math.max(180, Math.min(w, h) * 0.32);
      const cols = Math.ceil(w / step) + 1;
      const rows = Math.ceil(h / step) + 1;
      const ox = (w - (cols - 1) * step) / 2;
      const oy = (h - (rows - 1) * step) / 2;
      ctx.lineCap = 'butt';

      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const x = ox + i * step;
          const y = oy + j * step;
          const dx = p.x - x;
          const dy = p.y - y;
          const d = Math.hypot(dx, dy);
          const k = Math.max(0, 1 - d / R); // 0 lejos → 1 cerca
          const wave = reduce ? 0 : Math.sin(t * 0.0006 + i * 0.35 + j * 0.22) * 0.25;
          const a = Math.atan2(dy, dx) + wave * (1 - k);
          const len = 5 + k * k * 15;
          const cx = Math.cos(a) * len * 0.5;
          const cy = Math.sin(a) * len * 0.5;
          ctx.strokeStyle = k > 0.05 ? ink : mute;
          ctx.globalAlpha = 0.35 + k * 0.65;
          ctx.lineWidth = 1 + k * 0.6;
          ctx.beginPath();
          ctx.moveTo(x - cx, y - cy);
          ctx.lineTo(x + cx, y + cy);
          ctx.stroke();
        }
      }
      // foco
      ctx.globalAlpha = 1;
      ctx.fillStyle = signal;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 7, 0, Math.PI * 2);
      ctx.fill();
    };

    const loop = (t: number) => {
      raf = 0;
      if (!visible) return;
      // Sin cursor reciente: deriva lenta tipo Lissajous
      if (t - lastMove > 2600) {
        target.x = w * (0.55 + 0.3 * Math.sin(t * 0.00023));
        target.y = h * (0.42 + 0.22 * Math.sin(t * 0.00031 + 1.2));
      }
      p.x += (target.x - p.x) * 0.09;
      p.y += (target.y - p.y) * 0.09;
      draw(t);
      raf = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const r = canvas.getBoundingClientRect();
      target.x = e.clientX - r.left;
      target.y = e.clientY - r.top;
      lastMove = performance.now();
      if (reduce) {
        p.x = target.x;
        p.y = target.y;
        draw(0);
      }
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !reduce && !raf) raf = requestAnimationFrame(loop);
    });
    io.observe(canvas);

    const onVis = () => {
      visible = document.visibilityState === 'visible';
      if (visible && !reduce && !raf) raf = requestAnimationFrame(loop);
    };
    document.addEventListener('visibilitychange', onVis);
    window.addEventListener('pointermove', onMove, { passive: true });
    if (!reduce) raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
