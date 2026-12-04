import { faq } from '../content/site';
import { useReveal } from '../lib/motion';

/**
 * Preguntas frecuentes en formato editorial.
 * El contenido está en el HTML aunque esté plegado (lo leen buscadores e IA),
 * y se publica también como FAQPage en los datos estructurados.
 */
export function Faq() {
  const headRef = useReveal<HTMLDivElement>();
  return (
    <section id="preguntas" className="faq" data-theme-section="light" aria-labelledby="faq-title">
      <div className="faq__head grid" ref={headRef}>
        <span className="label">(Preguntas frecuentes)</span>
        <h2 id="faq-title" className="faq__title">
          <span className="mask"><span>Antes de</span></span>
          <span className="mask"><span>empezar.</span></span>
        </h2>
      </div>
      <div className="faq__list">
        {faq.map((f, i) => (
          <details key={f.q} className="qa" open={i === 0}>
            <summary className="qa__q">
              <span className="qa__n">{String(i + 1).padStart(2, '0')}</span>
              <span className="qa__text">{f.q}</span>
              <span className="qa__plus" aria-hidden="true" />
            </summary>
            <p className="qa__a">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
