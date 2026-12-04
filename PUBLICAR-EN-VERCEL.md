# Publicar STUDIOEE en Vercel

El proyecto ya trae todo configurado (`vercel.json`): Vercel instala, compila y publica solo.
No necesitas cambiar ningún ajuste en el panel de Vercel.

Tienes dos caminos. El **A** no requiere instalar nada en tu computadora.

---

## Opción A — Con GitHub (recomendada)

Cada vez que cambies algo en GitHub, Vercel publica la nueva versión automáticamente.

### 1. Sube el proyecto a GitHub

1. Entra a [github.com](https://github.com) (crea una cuenta gratuita si no tienes).
2. Arriba a la derecha: **+ → New repository**.
3. Nombre: `studioee`. Déjalo en **Private** si no quieres que el código sea público. Clic en **Create repository**.
4. En la página del repositorio vacío, clic en **uploading an existing file**.
5. Descomprime `STUDIOEE-vercel.zip` en tu computadora, abre la carpeta `studioee`
   y **arrastra todo su contenido** (no la carpeta, sino lo que hay dentro: `src`, `public`, `package.json`, etc.).
   > En Mac, los archivos que empiezan con punto (`.gitignore`, `.nvmrc`) están ocultos: presiona `Cmd + Shift + .` para verlos. No son indispensables.
6. Clic en **Commit changes**.

### 2. Conecta el repositorio con Vercel

1. Entra a [vercel.com](https://vercel.com) y elige **Continue with GitHub**.
2. **Add New… → Project**.
3. Busca `studioee` y clic en **Import** (si no aparece, clic en *Adjust GitHub App Permissions* y dale acceso al repositorio).
4. Vercel detecta **Vite** y la configuración. No cambies nada: clic en **Deploy**.
5. En 1–2 minutos verás tu sitio en una dirección como `studioee.vercel.app`.

---

## Opción B — Desde tu computadora (Vercel CLI)

Requiere [Node.js](https://nodejs.org) 20 o más reciente.

```bash
cd studioee
npm install
npx vercel          # primera vez: inicia sesión y acepta los valores propuestos
npx vercel --prod   # publica en producción
```

---

## Conecta tu dominio `estudioee.com.mx`

1. En Vercel: tu proyecto → **Settings → Domains** → escribe `estudioee.com.mx` → **Add**.
   Agrega también `www.estudioee.com.mx` y deja que redirija al dominio principal.
2. Vercel te mostrará los **registros DNS** exactos (normalmente un registro `A` para el dominio y un `CNAME` para `www`).
3. Entra al panel donde compraste el dominio (por ejemplo Akky, GoDaddy, Neubox) → **DNS** → crea esos registros tal como los muestra Vercel.
4. Espera a que Vercel marque el dominio como **Valid Configuration** (de minutos a unas horas). El certificado HTTPS se crea solo.
5. **Importante para el SEO**: en **Deployments**, abre el último y elige **⋯ → Redeploy**.
   Así el sitio se vuelve a generar con tu dominio en el canonical, el sitemap, `robots.txt` y `llms.txt`.

> El dominio se toma automáticamente del dominio de producción de Vercel. Si alguna vez quieres fijarlo a mano:
> **Settings → Environment Variables** → nombre `SITE_URL`, valor `https://estudioee.com.mx` → Save → Redeploy.

⚠️ Si tu correo `hola@estudioee.com.mx` funciona con el mismo dominio, **no borres los registros `MX`** que ya existan en tu DNS: solo agrega los que pide Vercel.

---

## Después de publicar

1. Abre `https://estudioee.com.mx/llms.txt` y `https://estudioee.com.mx/sitemap.xml` para confirmar que muestran tu dominio.
2. **Google Search Console** → agrega el dominio → envía `https://estudioee.com.mx/sitemap.xml` (Google y Gemini).
3. **Bing Webmaster Tools** → importa desde Search Console → envía el sitemap (ChatGPT busca en Bing).
4. Revisa la vista previa al compartir en [opengraph.xyz](https://www.opengraph.xyz) y los datos estructurados en la
   [prueba de resultados enriquecidos de Google](https://search.google.com/test/rich-results).

## Hacer cambios

Edita `src/content/site.ts` (textos, proyectos, contacto) o `src/styles/tokens.css` (colores).
- **Con GitHub**: abre el archivo en github.com → ícono de lápiz → edita → **Commit changes**. Vercel publica solo.
- **Con la CLI**: guarda el cambio y ejecuta `npx vercel --prod`.

## Recibir los mensajes en tu Zoho Mail (formulario y asistente Elio)

El formulario y el asistente envían el mensaje **directo a tu bandeja**, desde tu propia cuenta de Zoho,
mediante la función `api/contacto.js` que Vercel publica sola. Solo falta darle acceso a tu correo:

1. **Crea una contraseña de aplicación en Zoho** (no uses tu contraseña normal):
   entra a [accounts.zoho.com](https://accounts.zoho.com) → **Seguridad** → **Contraseñas específicas de la aplicación**
   → **Generar nueva contraseña** → nombre: `Sitio web Vercel` → copia la contraseña que te muestra.
   > Si tu cuenta no tiene verificación en dos pasos, actívala primero: es más seguro y habilita esta opción.
2. En Vercel → tu proyecto → **Settings → Environment Variables**, agrega:

   | Nombre | Valor |
   |---|---|
   | `ZOHO_USER` | `hola@estudioee.com.mx` |
   | `ZOHO_PASS` | la contraseña de aplicación del paso 1 |

   Opcionales: `CONTACT_TO` (si quieres recibir en otra dirección) y `ZOHO_SMTP_HOST`
   (`smtppro.zoho.com` por defecto; usa `smtppro.zoho.eu` o `.in` si tu cuenta de Zoho está en ese centro de datos:
   lo ves en la dirección con la que entras a Zoho Mail).
3. **Deployments → ⋯ → Redeploy**.
4. Prueba: llena el formulario del sitio. El correo llega a tu bandeja con el asunto "Formulario: …" o "Asistente Elio: …";
   al darle **Responder**, le contestas directamente al cliente.

**Mientras no configures Zoho**, el sitio usa como respaldo [FormSubmit](https://formsubmit.co) (gratuito):
el primer mensaje provoca un correo de activación en `hola@estudioee.com.mx` que debes confirmar una sola vez.
Si nada de eso responde, el sitio abre el correo del visitante con el mensaje ya escrito.
Puedes cambiar este comportamiento con `formMode` en `src/content/site.ts`.

## Asistente Elio

El personaje de lentes en la esquina inferior derecha hace 7 preguntas (qué necesita, giro, objetivo, plazo, presupuesto,
nombre y contacto), muestra un resumen con una recomendación de servicio y tiempo estimado, y lo envía al equipo
por correo o lo continúa por WhatsApp con todo el resumen escrito. No usa servicios de IA de pago ni guarda datos.
Sus preguntas y respuestas se editan en `src/components/Assistant.tsx`; nombre y mensaje de bienvenida en `site.ts → assistant`.
