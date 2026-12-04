import { site } from '../content/site';
import { useScrollProgress } from '../lib/motion';

/** Declaración que se enciende palabra por palabra mientras desplazas. */
export function Manifesto() {
  const { manifesto } = site;
  const words = manifesto.text.split(' ');

  const ref = useScrollProgress<HTMLElement>((p, el) => {
    const spans = el.querySelectorAll<HTMLElement>('.mani__w');
    // enciende entre el 8% y el 78% del recorrido
    const lit = Math.round(((p - 0.08) / 0.7) * spans.length);
    spans.forEach((s, i) => s.classList.toggle('is-lit', i < lit));
    el.style.setProperty('--mani-p', String(p));
  }, 'sticky');

  return (
    <section id="manifiesto" className="mani" data-theme-section="light" ref={ref} aria-labelledby="mani-label">
      <div className="mani__sticky">
        <div className="mani__head grid">
          <span id="mani-label" className="label">({manifesto.label})</span>
          <span className="label mani__n">02</span>
        </div>
        <p className="mani__text">
          {words.map((w, i) => (
            <span key={i} className={`mani__w${w === manifesto.accentWord ? ' mani__w--accent' : ''}`}>
              {w}{' '}
            </span>
          ))}
        </p>
        <div className="mani__foot grid">
          <span className="mani__rule" aria-hidden="true" />
          <p className="mani__aside">{manifesto.aside}</p>
        </div>
      </div>
    </section>
  );
}
