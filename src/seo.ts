/**
 * Todo lo que leen Google, Bing (fuente de ChatGPT), Gemini y otros buscadores con IA.
 * Se genera en cada `npm run build` a partir de src/content/site.ts, así nunca se desincroniza.
 */
import { capabilities, faq, process, projects, site } from './content/site';

const abs = (path: string) => new URL(path, site.url.endsWith('/') ? site.url : site.url + '/').href;
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const phone = site.contact.whatsapp ? `+${site.contact.whatsapp}` : undefined;

export function buildJsonLd() {
  const home = abs('/');
  const orgId = `${home}#organizacion`;
  const graph = [
    {
      '@type': ['Organization', 'ProfessionalService'],
      '@id': orgId,
      name: site.name,
      alternateName: site.alternateNames,
      slogan: site.tagline,
      description: site.summary,
      url: home,
      logo: { '@type': 'ImageObject', url: abs(site.seo.logo), width: 1465, height: 260 },
      image: abs(site.seo.ogImage),
      foundingDate: site.founded,
      email: site.contact.email,
      ...(phone ? { telephone: phone } : {}),
      address: {
        '@type': 'PostalAddress',
        addressLocality: site.location.city,
        addressRegion: site.location.region,
        addressCountry: site.location.country,
      },
      areaServed: site.location.areaServed.map((name) => ({ '@type': 'Place', name })),
      knowsLanguage: ['es', 'en'],
      knowsAbout: [
        'Diseño web', 'Desarrollo web', 'Diseño UX/UI', 'Experiencias digitales', 'Identidad visual',
        'Comercio electrónico', 'SEO técnico', 'Rendimiento web', 'Accesibilidad web',
      ],
      sameAs: site.social.map((s) => s.href).filter((h) => !/^https:\/\/[^/]+\/?$/.test(h)),
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'ventas',
        email: site.contact.email,
        ...(phone ? { telephone: phone } : {}),
        availableLanguage: ['Spanish', 'English'],
        areaServed: site.location.country,
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Servicios de STUDIOEE',
        itemListElement: capabilities.map((c) => ({
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: c.title,
            description: c.text,
            provider: { '@id': orgId },
            areaServed: site.location.areaServed,
          },
        })),
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${home}#sitio`,
      url: home,
      name: site.name,
      alternateName: site.alternateNames,
      description: site.seo.description,
      inLanguage: site.seo.language,
      publisher: { '@id': orgId },
    },
    {
      '@type': 'WebPage',
      '@id': `${home}#pagina`,
      url: home,
      name: site.seo.title,
      description: site.seo.description,
      inLanguage: site.seo.language,
      isPartOf: { '@id': `${home}#sitio` },
      about: { '@id': orgId },
      primaryImageOfPage: { '@type': 'ImageObject', url: abs(site.seo.ogImage) },
    },
    {
      '@type': 'FAQPage',
      '@id': `${home}#preguntas`,
      mainEntity: faq.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ];
  return { '@context': 'https://schema.org', '@graph': graph };
}

export function buildHead(): string {
  const home = abs('/');
  const { seo } = site;
  const json = JSON.stringify(buildJsonLd()).replace(/</g, '\\u003c');
  return [
    `<title>${esc(seo.title)}</title>`,
    `<meta name="description" content="${esc(seo.description)}" />`,
    `<meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />`,
    `<link rel="canonical" href="${home}" />`,
    `<link rel="alternate" hreflang="${seo.language}" href="${home}" />`,
    `<link rel="alternate" hreflang="x-default" href="${home}" />`,
    `<meta name="author" content="${site.name}" />`,
    `<meta name="application-name" content="${site.name}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="${seo.locale}" />`,
    `<meta property="og:site_name" content="${site.name}" />`,
    `<meta property="og:title" content="${esc(seo.title)}" />`,
    `<meta property="og:description" content="${esc(seo.description)}" />`,
    `<meta property="og:url" content="${home}" />`,
    `<meta property="og:image" content="${abs(seo.ogImage)}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="Logotipo de ${site.name}, ${site.tagline.toLowerCase()}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(seo.title)}" />`,
    `<meta name="twitter:description" content="${esc(seo.description)}" />`,
    `<meta name="twitter:image" content="${abs(seo.ogImage)}" />`,
    `<link rel="alternate" type="text/plain" title="Resumen para IA (llms.txt)" href="${abs('/llms.txt')}" />`,
    `<script type="application/ld+json">${json}</script>`,
  ].join('\n    ');
}

/** Permite explícitamente a los rastreadores de buscadores y de IA. */
export function buildRobots(): string {
  const bots = [
    'Googlebot', 'Bingbot', 'Google-Extended', 'GPTBot', 'OAI-SearchBot', 'ChatGPT-User',
    'PerplexityBot', 'ClaudeBot', 'Claude-SearchBot', 'Applebot', 'Applebot-Extended', 'DuckDuckBot',
  ];
  return [
    '# Buscadores y asistentes de IA son bienvenidos.',
    ...bots.flatMap((b) => [`User-agent: ${b}`, 'Allow: /', '']),
    'User-agent: *',
    'Allow: /',
    '',
    `Sitemap: ${abs('/sitemap.xml')}`,
    '',
  ].join('\n');
}

export function buildSitemap(): string {
  const today = new Date().toISOString().slice(0, 10);
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>${abs('/')}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
    <image:image><image:loc>${abs(site.seo.ogImage)}</image:loc></image:image>
    <image:image><image:loc>${abs(site.seo.logo)}</image:loc></image:image>
  </url>
</urlset>
`;
}

/** /llms.txt — resumen en Markdown que los asistentes de IA pueden leer y citar. */
export function buildLlmsTxt(): string {
  const lines = [
    `# ${site.name}`,
    '',
    `> ${site.summary}`,
    '',
    `- Sitio: ${abs('/')}`,
    `- Ubicación: ${site.location.city}, México. Atiende ${site.location.areaServed.join(' y ')}.`,
    `- Contacto: ${site.contact.email}${phone ? ` · WhatsApp ${phone}` : ''}`,
    `- Fundación: ${site.founded}`,
    '',
    '## Servicios',
    '',
    ...capabilities.map((c) => `- **${c.title}**: ${c.text}`),
    '',
    '## Proceso de trabajo',
    '',
    ...process.map((p, i) => `${i + 1}. **${p.word}**: ${p.line}`),
    '',
    '## Proyectos',
    '',
    ...projects.map(
      (p) => `- **${p.title}** (${p.sector}, ${p.year})${p.concept ? ' — proyecto conceptual del estudio' : ''}: ${p.summary}`,
    ),
    '',
    '## Preguntas frecuentes',
    '',
    ...faq.flatMap((f) => [`### ${f.q}`, '', f.a, '']),
    '## Enlaces',
    '',
    `- [Inicio](${abs('/')})`,
    `- [Servicios](${abs('/#capacidades')})`,
    `- [Preguntas frecuentes](${abs('/#preguntas')})`,
    `- [Contacto](${abs('/#contacto')})`,
    ...site.social.map((s) => `- [${s.label}](${s.href})`),
    '',
  ];
  return lines.join('\n');
}

export function buildManifest(): string {
  return JSON.stringify(
    {
      name: `${site.name} — ${site.tagline}`,
      short_name: site.name,
      description: site.seo.description,
      lang: site.seo.language,
      start_url: './',
      display: 'standalone',
      background_color: '#0A0A0A',
      theme_color: '#0A0A0A',
      icons: [
        { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
        { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' },
      ],
    },
    null,
    2,
  );
}
