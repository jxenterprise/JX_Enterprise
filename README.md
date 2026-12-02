# JX Enterprise — Web oficial

Sitio principal de la marca. HTML, CSS y JavaScript puros, sin frameworks ni compilación.
Publicado en **Cloudflare Pages**: **https://jx-enterprise.pages.dev/**
(dominio propio `jx-enterprise.com` pendiente).

> **Última actualización:** 1-dic-2026, 19:18 (hora de Colombia) — proyecto reorganizado: la web
> pública vive en `sitio/`; se trabaja en local con VS Code y se publica desde GitHub a Cloudflare.
> El detalle técnico completo está en `CLAUDE.md`.

---

## 1. Verlo en tu computador

**Opción completa (recomendada)** — igual que en Cloudflare, con formulario y página 404:

```bash
npm run dev
```

Y abre `http://localhost:8788`. En VS Code también: **Ctrl+Shift+B** ("Ver la web en local").
Solo necesitas tener Node.js instalado; no hay que instalar nada más.

**Opción rápida** — extensión **Live Server** de VS Code → botón **Go Live** (abre `sitio/`).
Sirve para ver diseño y textos; el formulario no envía.

Para probar el envío de correos en local: copia `.dev.vars.example` como `.dev.vars` y pon tus
claves. Ese archivo nunca se sube a GitHub.

---

## 2. Carpetas

```
sitio/                LA WEB PÚBLICA (lo único que se publica)
  index.html, 404.html, privacidad, términos, cookies, pqr
  css/styles.css      todo el diseño (colores y tipos en :root, al principio)
  js/script.js        todo el comportamiento
  img/marca/          logos, letras J y X, imagen para compartir (og-image)
  img/iconos/         favicon e iconos del celular (únicos PNG/ICO permitidos)
  img/portafolio/     capturas de trabajos, mockups y testimonios
  img/videos/         portadas de los reels
  video/              los 4 reels
  _headers, robots.txt, sitemap.xml, llms.txt, site.webmanifest
functions/            el "backend": redirecciones y el envío del formulario (Cloudflare)
basedatos/            reservada para una base de datos futura (Cloudflare D1)
.vscode/              atajos de VS Code
CLAUDE.md, README.md  documentación (privada: no se publica)
```

Todas las imágenes van en **WebP** (salvo favicon e iconos). Si te llega una foto nueva en JPG/PNG,
conviértela a WebP antes de meterla en `sitio/img/`.

---

## 3. Publicarlo en Cloudflare Pages

### Si el proyecto está conectado a GitHub (así está hoy)
Cada `push` a `main` redespliega solo en 1–2 minutos, y cada rama tiene su propia vista previa.
- **Framework preset:** None · **Build command:** (vacío) · **Build output directory:** `sitio`
- ⚠ Desde el 1-dic-2026 la web está en `sitio/`. En Cloudflare → tu proyecto → **Settings →
  Builds → Build output directory** debe decir `sitio`.
- La carpeta `functions/` la detecta Cloudflare sola.

### Si se sube a mano
**Workers & Pages → tu proyecto → Create deployment → Upload assets** y arrastra el contenido de
la carpeta `sitio/` (ojo: así el formulario no funciona, porque `functions/` solo se activa con GitHub
o con `npx wrangler pages deploy sitio`).

### Conectar el dominio propio (cuando lo compres)
1. **Custom domains** → agrega `jx-enterprise.com` y `www.jx-enterprise.com`.
2. Reemplaza `jx-enterprise.pages.dev` por `jx-enterprise.com` en todos los archivos.
3. En `functions/_middleware.js` pon `const DOMINIO_FINAL = 'jx-enterprise.com';`
   (así el `.pages.dev` redirige solo con 301 y no se pierde posicionamiento).

> Nunca uses un archivo `_redirects` con `/*` en Cloudflare Pages: provoca bucles infinitos.

### Activar el correo del formulario
1. Crea una cuenta gratis en [resend.com](https://resend.com).
2. Verifica el dominio dentro de Resend (necesitas el dominio propio).
3. En Cloudflare → tu proyecto → **Settings → Variables and Secrets**, agrega:

| Variable | Valor |
|---|---|
| `RESEND_API_KEY` | la clave que te da Resend |
| `MAIL_TO` | `jxenterpriseshop@gmail.com` |
| `MAIL_FROM` | `JX Enterprise <no-responder@jx-enterprise.com>` |

4. Vuelve a desplegar.

**Si te saltas este paso el sitio no se rompe:** el formulario abre WhatsApp con el mensaje del
cliente ya escrito.

### Google
1. **Google Search Console** → verifica la propiedad del dominio actual.
2. Envía el sitemap: `https://jx-enterprise.pages.dev/sitemap.xml`.
3. **Nunca borres** el archivo de verificación que Google te pida subir.
4. Si la vista previa de WhatsApp sale vieja, es caché: comparte el link con `?v=2` al final
   o fuerza la actualización en el Sharing Debugger de Facebook.

---

## 4. Qué cambiar y dónde

Busca `ZONA EDITABLE` con Ctrl+F en `sitio/index.html`: cada zona explica qué se puede cambiar.

| Zona / cosa | Qué cambia | Archivo | ¿Se repite en otro lado? |
|---|---|---|---|
| `ZONA EDITABLE · TEXTOS` | titular, párrafo y sellos del inicio | `index.html` | Sí: título y descripción del `<head>` |
| `ZONA EDITABLE · PRECIOS` | los 10 precios "desde" | `index.html` | No |
| `ZONA EDITABLE · CONTACTO` | WhatsApp, correo, ubicación, horario | `index.html` | Sí: botones de WhatsApp, `js/script.js`, datos estructurados, FAQ, 404, legales, `llms.txt` |
| Colores de toda la web | | `css/styles.css` | bloque `:root` del principio |
| Enlaces de redes | | `index.html` | footer, `<a class="social pendiente">` |
| Preguntas frecuentes | | `index.html` | Sí: JSON-LD `FAQPage` del `<head>` |
| Duración de la pantalla de carga | | `js/script.js` | constante `MIN_PRELOADER` (ms) |
| Nombres de clientes | | `index.html` | lista `.clients__list` |
| Videos | | `video/` | reemplaza el `.mp4` con el mismo nombre |
| Imágenes | | `img/…` | **las cambia JX** (convertir a WebP y cuidar el peso) |

Pasos: busca la zona → cambia solo lo que dice el comentario → guarda → `git push` (o súbelo a
Cloudflare). En 1–2 minutos está en vivo.

---

## 5. Lo que falta por completar

Busca `{POR CONFIRMAR}` en los archivos. Hay 21 marcadores:

- **10 precios** de servicios en `index.html`
- **6 enlaces de redes** en el footer (Instagram, Facebook, TikTok, Threads, X, YouTube)
- **Razón social y NIT** en `privacidad.html` y `terminos.html`
- **Dirección física** en `privacidad.html` y `terminos.html`
- **Dominio propio** en `functions/_middleware.js`

Para activar un icono de red social: pon la URL real en el `href` y borra la palabra
`pendiente` de su `class`. Mientras tanto quedan ocultos, así nadie se topa con un enlace roto.

---

## 6. Qué trae incluido

**Diseño (1-dic-2026)**
- "Diseño JX" editorial: negro, plata y dorado del logo; Cormorant Garamond + Inter
- Botones planos, sin neón ni brillos; filetes finos y numeración de secciones
- Pantalla de carga con el logo y barra dorada (se conserva)
- La J y la X del logo separadas con el nombre de cada fundador

**Rendimiento**
- Imágenes en WebP, videos comprimidos de 50 MB a 5,3 MB
- Fuentes de Google sin bloquear el renderizado
- `fetchpriority="high"` en el monograma del inicio; `loading="lazy"` en el resto
- `preload="none"` en los videos: solo cargan si el visitante les da play
- Sin librerías externas ni frameworks

**Posicionamiento**
- Title y meta description propios en cada página
- Canonical, Open Graph completo (imagen con URL absoluta), Twitter Card
- Etiquetas geográficas de Cartagena
- JSON-LD con `Organization`, `WebSite`, `ProfessionalService` (10 servicios) y `FAQPage`
- `sitemap.xml`, `robots.txt` que permite bots de IA, `llms.txt`, `site.webmanifest`, 404 propia
- Un solo `<h1>` por página

**Accesibilidad**
- Enlace para saltar al contenido, foco visible, menú con teclado (Escape cierra)
- `alt` en todas las imágenes, etiquetas ARIA, errores del formulario enlazados al campo
- Respeta `prefers-reduced-motion`
- Campos a 16 px para que iPhone no haga zoom; áreas táctiles de 48 px; zonas seguras del iPhone

**Responsive verificado (1-dic-2026)**
320 · 360 · 375 · 390 · 412 · 430 · 480 · 600 · 768 · 820 · 900 · 1024 · 1280 · 1440 · 1920 px,
más emulación de iPhone SE, iPhone 15 Pro Max, Pixel 7 y Galaxy S9+. 0 errores de consola.

**Legal**
Tratamiento de datos, términos y condiciones, cookies con aviso (Aceptar / Solo las necesarias con el
mismo peso y opción de cambiarlo desde el footer), PQR y aviso de derechos de autor, conforme a la
normativa colombiana vigente.

---

## 7. Propiedad y respaldo

El código, el diseño y el contenido son propiedad de **JX Enterprise**. El sitio vive en la cuenta
de Cloudflare de JX y el código en GitHub (`jxenterprise/JX_Enterprise`).
**Backup:** el repositorio de GitHub es el respaldo; además puedes descargar el ZIP desde GitHub
(Code → Download ZIP) cuando quieras.

---

## 8. Aviso

Los textos legales son un punto de partida sólido, pero no son asesoría jurídica.
Antes de operar en firme, conviene que un abogado los revise y que completes razón social,
NIT y dirección física.

---

## Historial

- **24-ago-2026** — Creación del sitio.
- **1-dic-2026, 18:58 (COT)** — Rediseño editorial completo, FAQ nueva, J y X en HD, carpetas de
  imágenes ordenadas, todo en WebP, dominio corregido a `jx-enterprise.pages.dev` (arregla la vista
  previa en WhatsApp), legales con `noindex`, `site.webmanifest`, auditoría responsive en Android e iPhone.
- **1-dic-2026, 19:18 (COT)** — Proyecto reorganizado: web pública en `sitio/`, `basedatos/` lista
  para el futuro, atajos de VS Code y `npm run dev` para verla en local. `CLAUDE.md` y `README.md`
  dejan de ser públicos.
