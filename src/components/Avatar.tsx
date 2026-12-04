/**
 * Elio, el asesor de STUDIOEE: personaje original con lentes redondos,
 * cuello alto negro y un lápiz detrás de la oreja. Parpadea y sus lentes destellan.
 */
export function Avatar({ size = 64, className = '' }: { size?: number; className?: string }) {
  const skin = '#D9A27C';
  const skinShade = '#B97F5A';
  const ink = 'var(--ink)';
  return (
    <svg className={`avatar ${className}`} width={size} height={size} viewBox="0 0 120 120" aria-hidden="true">
      <defs>
        <clipPath id="avatar-clip">
          <circle cx="60" cy="60" r="60" />
        </clipPath>
      </defs>
      <g clipPath="url(#avatar-clip)">
        <rect width="120" height="120" fill="var(--signal)" />
        {/* hombros y cuello alto */}
        <path d="M14 124 C18 96 40 86 60 86 C80 86 102 96 106 124 Z" fill={ink} />
        <rect x="50" y="70" width="20" height="18" rx="4" fill={skinShade} />
        <rect x="46" y="80" width="28" height="12" rx="6" fill={ink} />
        <path d="M44 86 C52 92 68 92 76 86" stroke="#2a2a2a" strokeWidth="1.5" fill="none" />
        {/* lápiz detrás de la oreja */}
        <g transform="rotate(-24 84 52)">
          <rect x="78" y="49" width="22" height="5" fill="var(--paper)" stroke={ink} strokeWidth="1.2" />
          <path d="M100 49 L106 51.5 L100 54 Z" fill={skin} stroke={ink} strokeWidth="1.2" strokeLinejoin="round" />
          <rect x="76" y="49" width="3" height="5" fill={ink} />
        </g>
        {/* orejas */}
        <ellipse cx="37.5" cy="57" rx="5" ry="6.5" fill={skin} />
        <ellipse cx="82.5" cy="57" rx="5" ry="6.5" fill={skin} />
        {/* cabeza */}
        <ellipse cx="60" cy="55" rx="22.5" ry="25.5" fill={skin} />
        {/* cabello */}
        <path d="M36.5 52 C33 31 45 21 61 21 C77 21 89 30 84.5 52 C82 43 77 38.5 70 37 C64 41 52 42 43 40 C40 43 37.5 47 36.5 52 Z" fill={ink} />
        <path d="M58 23 C66 18 78 21 81 30 C74 26 66 26 58 23 Z" fill={ink} />
        {/* cejas (una levantada: curioso) */}
        <path d="M43 44.5 Q49 41.5 55 44" stroke={ink} strokeWidth="2.8" strokeLinecap="round" fill="none" />
        <path d="M65 43 Q71 39.5 77 42.5" stroke={ink} strokeWidth="2.8" strokeLinecap="round" fill="none" />
        {/* ojos */}
        <g className="avatar__eyes">
          <circle cx="49.5" cy="55.5" r="2.5" fill={ink} />
          <circle cx="70.5" cy="55.5" r="2.5" fill={ink} />
        </g>
        {/* lentes */}
        <g fill="rgba(255,255,255,0.22)" stroke={ink} strokeWidth="3">
          <circle cx="49.5" cy="55.5" r="9.5" />
          <circle cx="70.5" cy="55.5" r="9.5" />
        </g>
        <path d="M59 54.5 Q60 52.5 61 54.5" stroke={ink} strokeWidth="2.6" fill="none" />
        <path d="M40 54 L36 52.5 M80 54 L84 52.5" stroke={ink} strokeWidth="2.4" strokeLinecap="round" />
        <g className="avatar__glint" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" opacity="0.85">
          <path d="M44 51 L47.5 48" />
          <path d="M65 51 L68.5 48" />
        </g>
        {/* nariz y sonrisa */}
        <path d="M60 59 Q57.5 65 60.5 66" stroke={skinShade} strokeWidth="2" strokeLinecap="round" fill="none" />
        <path d="M52.5 70.5 Q60 76 67.5 70.5" stroke={ink} strokeWidth="2.4" strokeLinecap="round" fill="none" />
      </g>
    </svg>
  );
}
