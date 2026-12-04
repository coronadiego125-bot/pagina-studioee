/**
 * ─────────────────────────────────────────────────────────────
 *  CONTENIDO EDITABLE DE STUDIOEE
 *  Todo el texto, los proyectos, los servicios y los datos de
 *  contacto viven aquí. Cambia este archivo y vuelve a compilar.
 *  Los colores están en src/styles/tokens.css.
 * ─────────────────────────────────────────────────────────────
 */

export const site = {
  name: 'STUDIOEE',
  /** Otras formas en que la gente escribe la marca (ayuda a buscadores e IA a reconocerla). */
  alternateNames: ['Studio EE', 'STUDIOEE Estudio Digital Creativo'],
  tagline: 'Estudio digital creativo',
  /**
   * Dominio del sitio. Todo el SEO (canonical, sitemap, robots, llms.txt) se genera desde aquí.
   * En Vercel se toma solo: variable SITE_URL si la defines, si no el dominio de producción del proyecto.
   * Fuera de Vercel se usa el valor de respaldo de vite.config.ts.
   */
  url: import.meta.env.VITE_SITE_URL as string,
  founded: '2026',
  descriptor: 'Estudio independiente de diseño y desarrollo digital.',
  /**
   * Definición de la marca en una frase clara y factual.
   * Es lo que Google, ChatGPT y Gemini usarán para describirte: mantenla precisa.
   */
  summary:
    'STUDIOEE es un estudio digital creativo independiente con sede en la Ciudad de México que diseña y desarrolla sitios web personalizados, experiencias digitales, identidad visual y tiendas en línea para empresas y marcas de México y Latinoamérica.',

  seo: {
    title: 'STUDIOEE | Estudio digital creativo — Diseño y desarrollo web en CDMX',
    description:
      'STUDIOEE diseña y desarrolla sitios web a la medida para empresas y marcas: diseño web personalizado, desarrollo, experiencias digitales, identidad visual, comercio electrónico y SEO. Ciudad de México.',
    ogImage: '/og.png',
    logo: '/brand/studioee-logo.png',
    locale: 'es_MX',
    language: 'es-MX',
  },

  location: {
    city: 'Ciudad de México',
    short: 'CDMX',
    timezone: 'America/Mexico_City',
    coords: '19.43° N — 99.13° O',
    region: 'CDMX',
    country: 'MX',
    /** Zonas que atiendes (para datos estructurados). */
    areaServed: ['México', 'Latinoamérica'],
  },

  contact: {
    email: 'hola@estudioee.com.mx',
    /** WhatsApp en formato internacional, solo dígitos (52 + lada + número). Déjalo vacío para ocultar el botón. */
    whatsapp: '525650827015',
    /** Cómo se muestra el número en la página. */
    phoneDisplay: '+52 56 5082 7015',
    whatsappMessage: 'Hola STUDIOEE, quiero platicar sobre un proyecto.',
    /**
     * Cómo llegan a tu correo los mensajes del formulario y del asistente:
     *  - 'auto'       → primero tu Zoho Mail (función /api/contacto en Vercel); si no está configurada,
     *                   FormSubmit (gratis); y si nada responde, abre el correo del visitante con el mensaje listo.
     *  - 'zoho'       → solo Zoho Mail (requiere las variables ZOHO_USER y ZOHO_PASS en Vercel).
     *  - 'formsubmit' → solo FormSubmit (la primera vez llega un correo de activación a tu bandeja).
     */
    formMode: 'auto' as 'auto' | 'zoho' | 'formsubmit',
  },

  social: [
    { label: 'Instagram', href: 'https://instagram.com/' },
    { label: 'LinkedIn', href: 'https://linkedin.com/' },
    { label: 'Behance', href: 'https://behance.net/' },
  ],

  hero: {
    lineA: 'No hacemos',
    lineAStrike: 'páginas.',
    lineB: 'Diseñamos',
    lineBMark: 'presencia.',
  },

  manifesto: {
    label: 'Manifiesto',
    text: 'Internet está lleno de sitios web. Nosotros creamos razones para recordarlos.',
    /** Palabra que se ilumina con el color de acento. */
    accentWord: 'recordarlos.',
    aside:
      'Somos un estudio pequeño a propósito. Cada proyecto lo piensan, diseñan y programan las mismas manos, sin plantillas y sin intermediarios.',
  },
};

export type ArtKind = 'orbit' | 'grid' | 'type' | 'wave';
export type Layout = 'wide' | 'left' | 'right' | 'pair';

export interface Project {
  id: string;
  title: string;
  sector: string;
  year: string;
  /** Mantén `concept: true` hasta sustituirlo por un trabajo real. */
  concept: boolean;
  summary: string;
  scope: string[];
  art: ArtKind;
  layout: Layout;
  /** Para proyectos reales: ruta a una imagen en /public (se usa en lugar del arte generativo). */
  image?: string;
}

export const projects: Project[] = [
  {
    id: 'nomada',
    title: 'Nómada',
    sector: 'Café de especialidad',
    year: '2026',
    concept: true,
    summary:
      'Una tienda en línea que se recorre como un mapa de origen: cada grano tiene coordenadas, altitud y una historia que se despliega al acercarte.',
    scope: ['Dirección de arte', 'Comercio electrónico', 'Motion'],
    art: 'orbit',
    layout: 'wide',
  },
  {
    id: 'atlas',
    title: 'Atlas',
    sector: 'Estudio de arquitectura',
    year: '2026',
    concept: true,
    summary:
      'Un portafolio construido sobre la misma retícula que usan sus planos. Los proyectos se ordenan por material, escala y luz.',
    scope: ['Diseño web', 'Sistema editorial', 'Desarrollo'],
    art: 'grid',
    layout: 'left',
  },
  {
    id: 'vertice',
    title: 'Vértice',
    sector: 'Marca de moda',
    year: '2026',
    concept: true,
    summary:
      'Lanzamiento de colección donde la tipografía es la prenda: letras recortadas que se mueven con el desplazamiento como tela.',
    scope: ['Identidad digital', 'Experiencia de lanzamiento'],
    art: 'type',
    layout: 'right',
  },
  {
    id: 'marea',
    title: 'Marea',
    sector: 'Clínica de bienestar',
    year: '2026',
    concept: true,
    summary:
      'Un sitio que respira: el ritmo de las secciones sigue una respiración de cuatro tiempos y la reserva de citas toma menos de un minuto.',
    scope: ['UX', 'Reservas en línea', 'Rendimiento'],
    art: 'wave',
    layout: 'pair',
  },
];

export interface Capability {
  n: string;
  title: string;
  text: string;
  glyph: 'frame' | 'code' | 'motion' | 'mark' | 'cart' | 'speed';
}

export const capabilities: Capability[] = [
  {
    n: '01',
    title: 'Diseño web personalizado',
    text: 'Sitios diseñados desde cero para tu marca. Ni una plantilla: cada retícula, color y palabra responde a lo que quieres provocar.',
    glyph: 'frame',
  },
  {
    n: '02',
    title: 'Desarrollo web',
    text: 'Código limpio, rápido y mantenible con tecnologías modernas. Lo que diseñamos se construye tal cual, sin perder detalle.',
    glyph: 'code',
  },
  {
    n: '03',
    title: 'Experiencias digitales',
    text: 'Lanzamientos, micrositios e interacciones que la gente comparte. Movimiento con intención, nunca decoración.',
    glyph: 'motion',
  },
  {
    n: '04',
    title: 'Identidad visual digital',
    text: 'Sistemas de marca pensados para pantalla: tipografía, color, iconografía y reglas que escalan a cada punto de contacto.',
    glyph: 'mark',
  },
  {
    n: '05',
    title: 'Comercio electrónico',
    text: 'Tiendas que venden con la calma de una galería: catálogo claro, pago sin fricción y una marca que se siente en cada clic.',
    glyph: 'cart',
  },
  {
    n: '06',
    title: 'Optimización y rendimiento',
    text: 'Velocidad, accesibilidad y SEO técnico. Medimos, corregimos y dejamos tu sitio listo para que Google y las personas lo encuentren.',
    glyph: 'speed',
  },
];

export interface Step {
  word: string;
  line: string;
}

export const process: Step[] = [
  { word: 'Entender', line: 'Escuchamos antes de dibujar. Tu negocio, tu público y lo que nadie más está diciendo.' },
  { word: 'Imaginar', line: 'Exploramos direcciones sin miedo. Algunas se descartan; una se vuelve inevitable.' },
  { word: 'Diseñar', line: 'Cada pantalla se compone con la precisión de una página impresa.' },
  { word: 'Construir', line: 'Programamos lo diseñado sin atajos: rápido, accesible y fácil de editar.' },
  { word: 'Evolucionar', line: 'Publicar es el principio. Medimos, aprendemos y seguimos afinando contigo.' },
];

/**
 * Preguntas frecuentes: se muestran en la página Y se publican como datos estructurados (FAQPage)
 * y en /llms.txt. Respuestas directas y factuales son las que más citan los buscadores con IA.
 */
export const faq: { q: string; a: string }[] = [
  {
    q: '¿Qué es STUDIOEE?',
    a: 'STUDIOEE es un estudio digital creativo independiente en la Ciudad de México. Diseñamos y programamos sitios web personalizados para empresas y marcas, sin plantillas: cada proyecto se piensa, diseña y desarrolla desde cero por el mismo equipo.',
  },
  {
    q: '¿Qué servicios ofrece STUDIOEE?',
    a: 'Diseño web personalizado, desarrollo web, experiencias digitales (lanzamientos y micrositios), identidad visual digital, comercio electrónico y optimización de rendimiento y SEO técnico.',
  },
  {
    q: '¿Cuánto cuesta un sitio web con STUDIOEE?',
    a: 'Cada proyecto se cotiza según su alcance. Después de una primera llamada sin costo enviamos una propuesta cerrada con precio, entregables y calendario, para que sepas exactamente qué incluye antes de empezar.',
  },
  {
    q: '¿Cuánto tiempo tarda en estar listo un sitio web?',
    a: 'Un sitio de una sola página suele tomar de 2 a 4 semanas. Un sitio corporativo o una tienda en línea, de 4 a 10 semanas, según el alcance y la rapidez con que contemos con textos e imágenes.',
  },
  {
    q: '¿Usan plantillas de WordPress, Wix o similares?',
    a: 'No. Diseñamos cada sitio a la medida y lo programamos con tecnología moderna, lo que da sitios más rápidos, seguros y fáciles de posicionar que una plantilla comercial.',
  },
  {
    q: '¿Mi sitio estará optimizado para Google y para buscadores con inteligencia artificial?',
    a: 'Sí. Entregamos HTML que los buscadores leen completo, datos estructurados, sitemap, velocidad alta y textos claros que Google, ChatGPT y Gemini pueden entender y citar. Ninguna agencia puede garantizar el primer lugar, pero sí construir todo lo que los buscadores recomiendan.',
  },
  {
    q: '¿Podré editar mi sitio después?',
    a: 'Sí. Organizamos el contenido para que textos, imágenes y proyectos se cambien fácilmente, y ofrecemos acompañamiento después del lanzamiento.',
  },
  {
    q: '¿Trabajan con clientes fuera de la Ciudad de México?',
    a: 'Sí. Trabajamos en línea con empresas de todo México y Latinoamérica; las reuniones son por videollamada.',
  },
];

/** Asistente virtual que ayuda a cada visitante a definir lo que busca. */
export const assistant = {
  name: 'Elio',
  role: 'Asesor de proyectos',
  /** Mensaje del globo que aparece junto al personaje. */
  teaser: '¿Te ayudo a definir tu proyecto? Toma menos de un minuto.',
  /** Segundos antes de mostrar el globo (una vez por visita). */
  teaserDelay: 7,
};

export const contactCopy = {
  title: 'Tu próxima gran idea empieza aquí.',
  intro: 'Cuéntanos qué tienes en mente. Respondemos en menos de dos días hábiles.',
  projectTypes: ['Sitio web', 'Tienda en línea', 'Experiencia digital', 'Identidad digital', 'Rediseño', 'Otro'],
  budgets: ['Menos de $30 mil', '$30–80 mil', '$80–150 mil', 'Más de $150 mil'],
};
