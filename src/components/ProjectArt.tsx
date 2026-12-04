import type { ArtKind } from '../content/site';

/**
 * Composiciones generativas originales para los proyectos conceptuales.
 * Los grupos con clase `px-*` se desplazan con el cursor (variables --mx / --my).
 */
export function ProjectArt({ kind, title }: { kind: ArtKind; title: string }) {
  const label = `Composición conceptual para ${title}`;
  switch (kind) {
    case 'orbit':
      return <Orbit label={label} />;
    case 'grid':
      return <Plan label={label} />;
    case 'type':
      return <Letters label={label} />;
    case 'wave':
      return <Breath label={label} />;
  }
}

function Orbit({ label }: { label: string }) {
  const rings = Array.from({ length: 14 }, (_, i) => 60 + i * 34);
  const ticks = Array.from({ length: 120 }, (_, i) => (i / 120) * Math.PI * 2);
  return (
    <svg className="art art--orbit" viewBox="0 0 1600 900" preserveAspectRatio="xMinYMid slice" role="img" aria-label={label}>
      <rect width="1600" height="900" fill="var(--ink)" />
      <g className="px-1">
        {rings.map((r, i) => (
          <circle key={r} cx="1040" cy="450" r={r} fill="none" stroke="var(--paper)" strokeOpacity={i % 4 === 0 ? 0.55 : 0.16} strokeWidth="1" />
        ))}
        {ticks.map((a, i) => (
          <line
            key={i}
            x1={1040 + Math.cos(a) * 520}
            y1={450 + Math.sin(a) * 520}
            x2={1040 + Math.cos(a) * (i % 10 === 0 ? 556 : 534)}
            y2={450 + Math.sin(a) * (i % 10 === 0 ? 556 : 534)}
            stroke="var(--paper)"
            strokeOpacity="0.5"
          />
        ))}
      </g>
      <g className="px-2">
        <line x1="1040" y1="450" x2="1040" y2="-20" stroke="var(--paper)" strokeOpacity="0.4" />
        <circle className="art__orbiter" cx="1040" cy="450" r="0" fill="none" />
        <g className="art__spin">
          <circle cx="1040" cy="178" r="34" fill="var(--signal)" />
        </g>
      </g>
      <g className="art__text" fill="var(--paper)">
        <text x="72" y="120" fontSize="22" opacity="0.7">ORIGEN 04°35′N — 74°04′O</text>
        <text x="72" y="152" fontSize="22" opacity="0.7">ALTITUD 1,850 MSNM</text>
        <text x="72" y="820" fontSize="150" fontWeight="600" letterSpacing="-6">Nómada</text>
      </g>
    </svg>
  );
}

function Plan({ label }: { label: string }) {
  const cols = 12, rows = 15, W = 1200, H = 1500;
  const cw = W / cols, rh = H / rows;
  return (
    <svg className="art art--plan" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" role="img" aria-label={label}>
      <rect width={W} height={H} fill="#ebeae4" />
      <g stroke="var(--ink)" strokeOpacity="0.14">
        {Array.from({ length: cols + 1 }, (_, i) => <line key={`c${i}`} x1={i * cw} y1="0" x2={i * cw} y2={H} />)}
        {Array.from({ length: rows + 1 }, (_, j) => <line key={`r${j}`} x1="0" y1={j * rh} x2={W} y2={j * rh} />)}
      </g>
      <g className="px-1">
        <rect x={cw * 1} y={rh * 2} width={cw * 6} height={rh * 7} fill="var(--ink)" />
        <rect x={cw * 7} y={rh * 5} width={cw * 4} height={rh * 3} fill="none" stroke="var(--ink)" strokeWidth="2" />
        <rect x={cw * 8} y={rh * 9} width={cw * 3} height={rh * 4} fill="var(--signal)" />
        <rect x={cw * 2} y={rh * 10} width={cw * 5} height={rh * 2} fill="var(--mute)" />
      </g>
      <g className="px-2" stroke="var(--ink)" strokeWidth="1.5">
        <line x1={cw * 1} y1={rh * 1.3} x2={cw * 7} y2={rh * 1.3} />
        <line x1={cw * 1} y1={rh * 1.05} x2={cw * 1} y2={rh * 1.55} />
        <line x1={cw * 7} y1={rh * 1.05} x2={cw * 7} y2={rh * 1.55} />
        <circle cx={cw * 9.5} cy={rh * 3} r={rh * 0.9} fill="none" />
        <line x1={cw * 9.5} y1={rh * 2.1} x2={cw * 9.5} y2={rh * 3.9} />
        <line x1={cw * 8.6} y1={rh * 3} x2={cw * 10.4} y2={rh * 3} />
      </g>
      <g className="art__text" fill="var(--ink)">
        <text x={cw * 3.2} y={rh * 1.1} fontSize="26">7,200 mm</text>
        <text x={cw * 1} y={rh * 14.2} fontSize="120" fontWeight="600" letterSpacing="-4">Atlas</text>
        <text x={cw * 8} y={rh * 14.2} fontSize="24">PLANTA — NIVEL 02</text>
      </g>
    </svg>
  );
}

function Letters({ label }: { label: string }) {
  return (
    <svg className="art art--letters" viewBox="0 0 1200 1200" preserveAspectRatio="xMidYMid slice" role="img" aria-label={label}>
      <rect width="1200" height="1200" fill="var(--signal)" />
      <g className="px-2 art__text" fill="var(--ink)">
        <text x="230" y="1050" fontSize="1220" fontWeight="700" letterSpacing="-60">V</text>
      </g>
      <g className="px-1 art__text">
        <text x="610" y="640" fontSize="560" fontWeight="300" fill="none" stroke="var(--ink)" strokeWidth="2" letterSpacing="-20">ér</text>
      </g>
      <g stroke="var(--ink)" strokeWidth="1.5">
        <line x1="0" y1="140" x2="1200" y2="140" />
        <line x1="0" y1="1080" x2="1200" y2="1080" />
        <line x1="900" y1="0" x2="900" y2="1200" />
      </g>
      <g className="art__text" fill="var(--ink)">
        <text x="924" y="118" fontSize="26">COLECCIÓN 01</text>
        <text x="924" y="1130" fontSize="26">VÉRTICE / OTOÑO</text>
      </g>
    </svg>
  );
}

function Breath({ label }: { label: string }) {
  const lines = Array.from({ length: 34 }, (_, i) => i);
  const path = (i: number) => {
    const y0 = 120 + i * 20;
    let d = `M -20 ${y0}`;
    for (let x = -20; x <= 1620; x += 40) {
      const amp = 26 * Math.exp(-Math.pow((x - 1100) / 420, 2)) * Math.sin(i * 0.28);
      d += ` L ${x} ${(y0 + Math.sin(x * 0.006 + i * 0.4) * amp).toFixed(1)}`;
    }
    return d;
  };
  return (
    <svg className="art art--breath" viewBox="0 0 1600 900" preserveAspectRatio="xMinYMid slice" role="img" aria-label={label}>
      <rect width="1600" height="900" fill="#cfcec8" />
      <g className="px-1" fill="none" stroke="var(--ink)" strokeOpacity="0.55" strokeWidth="1.2">
        {lines.map((i) => <path key={i} d={path(i)} />)}
      </g>
      <g className="px-2">
        <circle className="art__breath" cx="1100" cy="450" r="150" fill="var(--paper)" />
        <circle cx="1100" cy="450" r="150" fill="none" stroke="var(--ink)" strokeWidth="1.5" />
      </g>
      <g className="art__text" fill="var(--ink)">
        <text x="72" y="110" fontSize="22">INHALA 4 — SOSTÉN 4 — EXHALA 4 — PAUSA 4</text>
        <text x="72" y="820" fontSize="150" fontWeight="600" letterSpacing="-6">Marea</text>
      </g>
    </svg>
  );
}
