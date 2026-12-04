import { site } from '../content/site';
import { Clock } from './Clock';
import { mailtoHref, whatsappHref } from '../lib/contact';
import wordmark from '../assets/brand/logo-word-color.webp';

export function Footer() {
  return (
    <footer className="foot" data-theme-section="dark">
      <div className="foot__cols grid">
        <div className="foot__col foot__col--a">
          <span className="label">{site.tagline}</span>
          <p className="foot__summary">{site.summary}</p>
          <p>
            {site.location.city} · <Clock />
          </p>
        </div>
        <div className="foot__col">
          <span className="label">Contacto</span>
          <a href={mailtoHref()}>{site.contact.email}</a>
          {site.contact.whatsapp && (
            <a href={whatsappHref()} target="_blank" rel="noopener noreferrer">
              WhatsApp {site.contact.phoneDisplay}
            </a>
          )}
        </div>
        <div className="foot__col">
          <span className="label">Índice</span>
          <a href="#proyectos">Proyectos</a>
          <a href="#capacidades">Capacidades</a>
          <a href="#proceso">Proceso</a>
          <a href="#preguntas">Preguntas</a>
        </div>
        <div className="foot__col">
          <span className="label">Social</span>
          {site.social.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">
              {s.label}
            </a>
          ))}
        </div>
      </div>

      <img className="foot__word" src={wordmark} alt={site.name} width={1100} height={149} loading="lazy" decoding="async" />

      <div className="foot__base grid">
        <span>© {new Date().getFullYear()} {site.name}®</span>
        <span>Diseñado y programado en casa.</span>
        <a href="#top" className="foot__top">Volver arriba ↑</a>
      </div>
    </footer>
  );
}
