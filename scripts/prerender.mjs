// Después de compilar:
//  1. Inserta el HTML de la app y todas las etiquetas SEO en index.html (contenido legible sin JavaScript).
//  2. Genera robots.txt, sitemap.xml, llms.txt y site.webmanifest desde src/content/site.ts.
import { readFile, writeFile, rm } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const targets = process.argv.slice(2).length ? process.argv.slice(2) : ['dist'];
const ssr = await import(pathToFileURL(resolve('dist-ssr/entry-server.js')).href);
const appHtml = ssr.render();
const head = ssr.buildHead();

for (const dir of targets) {
  const file = resolve(dir, 'index.html');
  let html = await readFile(file, 'utf8');
  for (const mark of ['<!--app-->', '<!--head-->']) {
    if (!html.includes(mark)) throw new Error(`No se encontró ${mark} en ${file}`);
  }
  html = html.replace('<!--head-->', head).replace('<!--app-->', appHtml);
  await writeFile(file, html);
  await writeFile(resolve(dir, 'robots.txt'), ssr.buildRobots());
  await writeFile(resolve(dir, 'sitemap.xml'), ssr.buildSitemap());
  await writeFile(resolve(dir, 'llms.txt'), ssr.buildLlmsTxt());
  await writeFile(resolve(dir, 'site.webmanifest'), ssr.buildManifest());
  console.log(`✓ ${dir}: index.html prerenderizado + robots.txt, sitemap.xml, llms.txt, site.webmanifest`);
}
if (!process.env.KEEP_SSR) await rm('dist-ssr', { recursive: true, force: true });
