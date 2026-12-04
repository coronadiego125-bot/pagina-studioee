# STUDIOEE — sitio oficial

Sitio de una sola página para STUDIOEE, estudio independiente de diseño y desarrollo digital.
React 19 + Vite + TypeScript + CSS propio, sin dependencias de animación ni servicios de pago.
Tipografías: Unbounded y Montserrat (auto-hospedadas, licencia OFL).

## Identidad: "Señal sobre negro"

Basada en el logotipo de STUDIOEE: negro profundo, blanco y un solo acento en el verde del logo.

| Token | Valor | Uso |
|---|---|---|
| `--ink` | `#0A0A0A` | Negro del logotipo: portada, galería, proceso, pie |
| `--paper` | `#F4F4F1` | Blanco: manifiesto, capacidades, preguntas |
| `--signal` | `#C7FB08` | Verde exacto del logo: acentos, contacto, foco |
| `--mute` | `#8E8E8E` | Gris neutro |

- **Titulares: Unbounded** — extendida y geométrica, de la misma familia visual que el logotipo.
- **Texto e interfaz: Montserrat** — la voz del lema "Estudio digital creativo", con su espaciado amplio en las etiquetas.
- El logotipo aparece en la apertura (se revela y viaja a la navegación), en la navegación (a color sobre negro, en negro sobre blanco y verde) y a todo lo ancho en el pie de página.
- Tamaños calculados para que la palabra más larga quepa en cualquier pantalla: probado en 320, 390, 768, 1024, 1440 y 1920 px y en teléfono horizontal.

| Sección | Idea |
|---|---|
| 01 Apertura | El logotipo se revela sobre negro con su lema y viaja a la navegación mientras el telón sube. Una vez por sesión; se salta con clic o tecla. |
| 02 Hero | Tipografía monumental en escalera asimétrica: "páginas" se tacha y "presencia" queda marcada en verde. Detrás, el campo de agujas sigue al cursor. |
| 03 Manifiesto | Pantalla fija en carbón; la frase se enciende palabra por palabra al desplazar. |
| 04 Proyectos | Galería con cuatro composiciones distintas (panorámica, vertical, póster superpuesto y díptico). Arte generativo con paralaje al cursor. |
| 05 Capacidades | Lista editorial; al pasar el cursor la fila se pinta y aparece una tarjeta gráfica. En táctil se abre como acordeón. |
| 06 Proceso | Narrativa horizontal: un mismo signo evoluciona de punto a crecimiento en cinco etapas. |
| 06 Preguntas | Ocho respuestas directas: lo que más citan Google y los asistentes de IA. |
| 07 Contacto | Cierre en el verde del logo, formulario y WhatsApp configurables. |
| 08 Footer | El logotipo STUDIOEE ocupa todo el ancho, con la definición de la marca. |

La navegación cambia de color según la sección (claro, carbón, señal). Con *movimiento reducido* se desactivan la apertura, las animaciones y el desplazamiento horizontal.

## Empezar

```bash
npm install
npm run dev       # desarrollo en http://localhost:5173
npm run build     # compila y prerenderiza en /dist
npm run preview   # sirve /dist localmente
```

`npm run build` genera HTML **prerenderizado**: todo el contenido está en el HTML inicial, así Google y las redes sociales lo leen sin ejecutar JavaScript.

## Editar contenido

Todo está en **`src/content/site.ts`**:

- Textos del hero, manifiesto y contacto.
- **Proyectos**: cambia `title`, `sector`, `summary`, etc. Para un trabajo real pon `concept: false` y agrega `image: '/proyectos/mi-cliente.jpg'` (guarda la imagen en `public/proyectos/`). El arte generativo se reemplaza automáticamente.
- Capacidades, pasos del proceso, opciones del formulario.
- Correo, WhatsApp, ciudad, zona horaria y redes sociales.

Colores y tipografías: **`src/styles/tokens.css`**.

## Formulario de contacto

En `site.ts → contact.formMode`:

| Modo | Qué hace | Configuración |
|---|---|---|
| `'mailto'` (predeterminado) | Abre el correo del visitante con el mensaje ya escrito. Funciona en cualquier hosting. | Solo `email`. |
| `'netlify'` | Netlify Forms recibe los mensajes y te los manda por correo (plan gratuito). | Despliega en Netlify y activa las notificaciones en *Forms*. |
| `'endpoint'` | Envía JSON por POST a la URL que indiques (Formspree, Basin, tu API…). | `formEndpoint: 'https://…'`. |

WhatsApp: `contact.whatsapp` en formato internacional solo con dígitos (México: `52` + 10 dígitos, por ejemplo `525650827015`). Déjalo vacío para ocultar el botón.

## Publicar

**Vercel**: sigue **`PUBLICAR-EN-VERCEL.md`** (paso a paso, con o sin GitHub). `vercel.json` ya define instalación, compilación, caché y encabezados de seguridad.
**Netlify**: importa el repositorio; `netlify.toml` ya lo tiene configurado.

El dominio para el SEO se toma solo: variable `SITE_URL` si existe, si no el dominio de producción de Vercel, y fuera de Vercel el respaldo `https://estudioee.com.mx` de `vite.config.ts`.

## SEO y buscadores con IA (Google, ChatGPT, Gemini)

Todo se genera al compilar desde `src/content/site.ts` (archivo `src/seo.ts`), así que basta con mantener ese archivo al día.

**Incluido en el sitio**

- **HTML prerenderizado**: los rastreadores leen todo el contenido sin ejecutar JavaScript (muchos bots de IA no lo ejecutan).
- **Definición de marca** (`site.summary`): una frase factual que aparece en el pie, en los datos estructurados y en `llms.txt`. Es lo que los asistentes usarán para describirte.
- **Datos estructurados JSON-LD**: `Organization` + `ProfessionalService` (logo, lema, contacto, zona atendida, catálogo de 6 servicios), `WebSite`, `WebPage` y `FAQPage` con las 8 preguntas visibles.
- **Preguntas frecuentes visibles**: respuestas cortas y directas, el formato que más citan Google (resúmenes con IA), ChatGPT y Gemini.
- **`/llms.txt`**: resumen en Markdown de la marca, servicios, proceso, proyectos y preguntas, pensado para modelos de lenguaje.
- **`robots.txt`** que permite explícitamente a Googlebot, Bingbot, Google-Extended (Gemini), GPTBot, OAI-SearchBot y ChatGPT-User (ChatGPT), PerplexityBot, ClaudeBot y Applebot.
- **`sitemap.xml`** con fecha de actualización e imágenes; canonical, `hreflang`, Open Graph, Twitter Card y meta `robots` con vista previa grande.
- **Imagen para compartir** (`public/og.png`, 1200×630) con el logotipo, favicon, ícono para iPhone y `site.webmanifest`.
- Una sola `h1`, jerarquía de encabezados correcta, textos alternativos, fuentes auto-hospedadas y carga rápida.

**Lo que tienes que hacer tú al publicar** (ningún sitio aparece arriba sin esto)

1. **Dominio**: conecta `estudioee.com.mx` en Vercel y vuelve a publicar (*Redeploy*): canonical, sitemap, robots y `llms.txt` lo toman solos.
2. **Redes reales**: pon tus URLs en `site.social`. Las que se dejan genéricas no se publican en los datos estructurados; las reales ayudan a que Google y la IA confirmen que eres la misma marca (`sameAs`).
3. **Google Search Console**: verifica el dominio y envía `https://tudominio.com/sitemap.xml`. Esto cubre Google y Gemini.
4. **Bing Webmaster Tools**: verifica el dominio (puedes importarlo desde Search Console) y envía el sitemap. **ChatGPT busca en el índice de Bing**, así que este paso es clave para aparecer ahí.
5. **Perfil de Empresa de Google** (Google Maps) con el mismo nombre, sitio, correo y teléfono que el sitio.
6. **Presencia consistente**: LinkedIn, Instagram, Behance, Clutch, directorios locales. Mismo nombre ("STUDIOEE"), misma descripción y enlace al sitio. Los asistentes de IA cruzan estas fuentes.
7. **Reseñas reales** de clientes en Google y **casos reales** en la galería (`concept: false`) en cuanto los tengas.
8. **Contenido nuevo**: cada pregunta que te hagan los clientes es una candidata para `faq`. Un blog o páginas por servicio son el siguiente paso para competir por más búsquedas.
9. Si usas Cloudflare u otro firewall, revisa que no bloquee a los bots de IA permitidos en `robots.txt`.

Nadie puede garantizar el primer lugar en Google ni que una IA te recomiende; este sitio cumple lo que recomiendan los propios buscadores, y los pasos anteriores hacen el resto.

## Accesibilidad

Enlace "Saltar al contenido", foco visible, menú con `aria-expanded` y cierre con Escape, lista de capacidades operable con teclado, formulario con etiquetas reales y estado anunciado (`aria-live`), y respeto a `prefers-reduced-motion`.

## Estructura

```
src/
  content/site.ts        ← todo el contenido editable
  seo.ts                 ← metadatos, JSON-LD, robots, sitemap, llms.txt
  assets/brand/          ← logotipo en versiones web
  styles/tokens.css      ← colores y tipografías
  styles/base.css        ← base, apertura, navegación
  styles/sections.css    ← estilos por sección
  components/            ← una pieza por sección (+ FieldCanvas, ProjectArt)
  lib/motion.ts          ← utilidades de scroll y movimiento
scripts/prerender.mjs    ← inserta HTML y SEO en dist/ y genera los archivos para buscadores
public/brand/            ← logotipo en PNG (color, negro y original) para descargar o usar en otros medios
```
