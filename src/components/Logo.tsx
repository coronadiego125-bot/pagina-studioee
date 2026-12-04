import logoColor from '../assets/brand/logo-h-color.webp';
import logoInk from '../assets/brand/logo-h-ink.webp';
import { site } from '../content/site';

/**
 * Logotipo horizontal (ícono + nombre). Trae dos versiones:
 * a color para fondos oscuros y en negro para fondos claros o verde.
 * El CSS muestra la correcta según el tema de la sección visible.
 */
export function Logo({ className = '', eager = false }: { className?: string; eager?: boolean }) {
  return (
    <span className={`logo ${className}`}>
      <img
        className="logo__img logo__img--color"
        src={logoColor}
        alt={site.name}
        width={1465}
        height={213}
        decoding="async"
        fetchPriority={eager ? 'high' : 'auto'}
      />
      <img className="logo__img logo__img--ink" src={logoInk} alt="" aria-hidden="true" width={1465} height={213} decoding="async" />
    </span>
  );
}

export { logoColor };
