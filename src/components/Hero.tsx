import { site } from '../content/site';
import { FieldCanvas } from './FieldCanvas';

export function Hero() {
  const { hero } = site;
  return (
    <section id="top" className="hero" data-theme-section="dark" aria-labelledby="hero-title">
      <FieldCanvas className="hero__field" />

      <div className="hero__meta grid">
        <span className="hero__est">Est. {site.founded}</span>
        <p className="hero__desc">{site.descriptor}</p>
        <span className="hero__coords">{site.location.coords}</span>
        <span className="hero__index">(01 — 07)</span>
      </div>

      <h1 id="hero-title" className="hero__title">
        <span className="hero__line hero__line--a" style={{ ['--i' as string]: 0 }}>
          <span>{hero.lineA}</span>
        </span>
        <span className="hero__line hero__line--b" style={{ ['--i' as string]: 1 }}>
          <span className="hero__strike">{hero.lineAStrike}</span>
        </span>
        <span className="hero__line hero__line--c" style={{ ['--i' as string]: 2 }}>
          <span>{hero.lineB}</span>
        </span>
        <span className="hero__line hero__line--d" style={{ ['--i' as string]: 3 }}>
          <span className="hero__mark">{hero.lineBMark}</span>
        </span>
      </h1>

      <a href="#manifiesto" className="hero__scroll">
        <span>Desliza</span>
        <span className="hero__scroll-line" aria-hidden="true" />
      </a>
    </section>
  );
}
