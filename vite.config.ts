import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// `vite build --mode single` produce un único index.html autocontenido
// (útil para compartir una vista previa). El build normal genera assets separados.
/**
 * Dominio público del sitio, en este orden:
 *  1. SITE_URL (defínela en Vercel → Settings → Environment Variables si quieres fijarla).
 *  2. VERCEL_PROJECT_PRODUCTION_URL: Vercel la pone sola con tu dominio de producción
 *     (tu dominio propio en cuanto lo conectes, o el .vercel.app mientras tanto).
 *  3. Respaldo para compilar en tu computadora.
 */
const FALLBACK_URL = 'https://estudioee.com.mx';
function siteUrl(): string {
  const raw =
    process.env.SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : '') ||
    FALLBACK_URL;
  return raw.replace(/\/+$/, '');
}

export default defineConfig(({ mode }) => ({
  base: '/',
  define: {
    'import.meta.env.VITE_SITE_URL': JSON.stringify(siteUrl()),
  },
  plugins: [react(), ...(mode === 'single' ? [viteSingleFile()] : [])],
  build: {
    outDir: mode === 'single' ? 'dist-single' : 'dist',
    cssMinify: true,
    // En la vista previa de un solo archivo, imágenes y fuentes van incrustadas.
    assetsInlineLimit: mode === 'single' ? 100_000_000 : 4096,
  },
}));
