import type { PointerEvent } from 'react';
import { projects, type Project } from '../content/site';
import { useReveal } from '../lib/motion';
import { ProjectArt } from './ProjectArt';

export function Projects() {
  const headRef = useReveal<HTMLDivElement>();
  return (
    <section id="proyectos" className="works" data-theme-section="dark" aria-labelledby="works-title">
      <div className="works__head grid" ref={headRef}>
        <span className="label works__label">(Proyectos seleccionados)</span>
        <h2 id="works-title" className="works__title">
          <span className="mask"><span>Galería</span></span>
          <sup className="works__count">({String(projects.length).padStart(2, '0')})</sup>
        </h2>
        <p className="works__note">
          Conceptos de estudio: ideas propias que muestran cómo pensamos. Están marcadas como tales y se sustituirán por
          trabajos de clientes.
        </p>
      </div>

      {projects.map((p, i) => (
        <Work key={p.id} project={p} index={i} />
      ))}
    </section>
  );
}

function Work({ project: p, index }: { project: Project; index: number }) {
  const ref = useReveal<HTMLElement>(0.15);
  const n = String(index + 1).padStart(2, '0');

  const onMove = (e: PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', String(((e.clientX - r.left) / r.width - 0.5) * 2));
    e.currentTarget.style.setProperty('--my', String(((e.clientY - r.top) / r.height - 0.5) * 2));
  };
  const onLeave = (e: PointerEvent<HTMLElement>) => {
    e.currentTarget.style.setProperty('--mx', '0');
    e.currentTarget.style.setProperty('--my', '0');
  };

  const art = (extraClass = '') => (
    <figure className={`work__art ${extraClass}`} onPointerMove={onMove} onPointerLeave={onLeave}>
      {p.image ? <img src={p.image} alt={`${p.title}, ${p.sector}`} loading="lazy" /> : <ProjectArt kind={p.art} title={p.title} />}
      <figcaption className="work__hover" aria-hidden="true">
        {p.concept ? 'Concepto' : 'Proyecto'} {n} — {p.title}
      </figcaption>
    </figure>
  );

  return (
    <article className={`work work--${p.layout}`} ref={ref} aria-labelledby={`w-${p.id}`}>
      {p.layout === 'pair' ? (
        <div className="work__pair">
          {art('work__art--a')}
          {art('work__art--b')}
        </div>
      ) : (
        art()
      )}
      <div className="work__info">
        <span className="work__n" aria-hidden="true">{n}</span>
        <h3 id={`w-${p.id}`} className="work__title">
          <span className="mask"><span>{p.title}</span></span>
        </h3>
        <p className="work__meta">
          {p.sector} <span aria-hidden="true">/</span> {p.year}
          {p.concept && <span className="tag">Concepto</span>}
        </p>
        <p className="work__summary">{p.summary}</p>
        <ul className="work__scope">
          {p.scope.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}
