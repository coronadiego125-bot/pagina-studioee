import { useEffect, useRef, useState } from 'react';
import { site } from '../content/site';
import { Clock } from './Clock';
import { Logo } from './Logo';
import { mailtoHref } from '../lib/contact';

const links = [
  { href: '#manifiesto', label: 'Manifiesto' },
  { href: '#proyectos', label: 'Proyectos' },
  { href: '#capacidades', label: 'Capacidades' },
  { href: '#proceso', label: 'Proceso' },
  { href: '#preguntas', label: 'Preguntas' },
  { href: '#contacto', label: 'Contacto' },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const barRef = useRef<HTMLSpanElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLElement>(null);

  // Línea de progreso de lectura
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      if (barRef.current) barRef.current.style.transform = `scaleX(${p})`;
      navRef.current?.classList.toggle('is-solid', window.scrollY > 40);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Menú: bloquea el scroll y cierra con Escape
  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        btnRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <header className="nav" ref={navRef}>
        <a href="#top" className="nav__logo" aria-label={`${site.name}, inicio`} onClick={() => setOpen(false)}>
          <span data-logo className="nav__logo-box"><Logo eager /></span>
        </a>
        <span className="nav__meta" aria-hidden="true">
          {site.location.short} <Clock />
        </span>
        <button
          ref={btnRef}
          className="nav__toggle"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="nav__toggle-label">{open ? 'Cerrar' : 'Índice'}</span>
          <span className="nav__toggle-mark" aria-hidden="true" />
        </button>
        <span className="nav__progress" ref={barRef} aria-hidden="true" />
      </header>

      <nav id="menu" className={`menu${open ? ' is-open' : ''}`} aria-label="Principal" aria-hidden={!open}>
        <ol className="menu__list">
          {links.map((l, i) => (
            <li key={l.href} style={{ transitionDelay: open ? `${80 + i * 45}ms` : '0ms' }}>
              <a href={l.href} tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>
                <span className="menu__n">{String(i + 1).padStart(2, '0')}</span>
                <span className="menu__label">{l.label}</span>
              </a>
            </li>
          ))}
        </ol>
        <div className="menu__foot">
          <a href={mailtoHref()} tabIndex={open ? 0 : -1}>
            {site.contact.email}
          </a>
          <span>{site.location.city}</span>
        </div>
      </nav>
    </>
  );
}
