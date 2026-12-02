# CLAUDE.md — Web oficial de JX Enterprise

Contexto para futuras sesiones. Léelo antes de tocar nada de este proyecto.

> **Última actualización:** 1-dic-2026, 19:18 (hora de Colombia) — proyecto reorganizado:
> la web pública vive en `sitio/`, backend en `functions/`, base de datos futura en `basedatos/`.
> Se trabaja en local (VS Code en el PC de JX) + nube (GitHub → Cloudflare Pages). Ver **Historial**.

---

## Qué es

Página web **oficial** de JX Enterprise (la empresa de JX y su socio). Es el sitio principal
de la marca, no una landing de cliente.
One-page comercial + 4 páginas legales + 404.

- **URL actual (en vivo):** https://jx-enterprise.pages.dev/ ← todas las URL absolutas apuntan aquí.
- **Dominio destino:** `jx-enterprise.com` — **{POR CONFIRMAR}: todavía no está comprado/conectado**
  (a 1-dic-2026 no resuelve). Ver sección "Dominio".
- **Hosting:** Cloudflare Pages (cuenta de JX). Repo: `jxenterprise/JX_Enterprise` en GitHub.

**Fundadores:** Jehanpier Estrada Cabarcas (la J) y Axael Siani Sánchez (la X).
Ambos autorizados por JX para aparecer públicamente. Nada más personal de ellos va en la web.

---

## REGLA IMPORTANTE DE MARCA

En las páginas de la **propia marca JX** NO se pone el crédito
`Diseño y desarrollo: JX Company` del footer, aunque la skill `jx-company-landing` lo exija.
Ese crédito es solo para páginas de **clientes**. Aquí está deliberadamente omitido.
Solo se agrega si JX lo pide expresamente.

## Lo que JX pidió conservar SÍ O SÍ

1. **La pantalla de carga (preloader)**: logo dorado + barra dorada + porcentaje, mínimo 2 s.
2. **La J y la X separadas con el nombre de cada dueño** (sección Nosotros).
3. Nada de neones, glows ni diseño genérico. Botones planos.

---

## 🎨 REGLA DE DISEÑO — TODO LO NUEVO USA ESTE MISMO DISEÑO

Cualquier sección, componente, botón o página que se agregue a futuro debe usar **exactamente**
el diseño de esta web: mismos colores, mismas tipografías, mismos tamaños, radios, sombras y
espaciados, y los mismos patrones de componente que ya existen. **Nunca un diseño distinto.**
Si algo no alcanza con lo que hay, preguntarle a JX antes de inventar.

**Ficha de diseño de este proyecto** (rediseño editorial del 1-dic-2026):

- **Modo de diseño:** Modo 1 — "Diseño JX" autorizado por JX: negro + plata + dorado, del logo real.
  Estilo **editorial**: tipografía protagonista, filetes finos de 1px, numeración de secciones
  (01, 02…), mucho aire. **Prohibido:** neón, glow, `text-shadow`/`box-shadow` de color,
  `drop-shadow` dorado, halos radiales, pastillas con brillo, animaciones que pulsan.
- **Paleta** (variables `:root` de `css/styles.css`):
  | Variable | Hex | Uso |
  |---|---|---|
  | `--bg-900` | `#0a0a0b` | fondo general |
  | `--bg-850` | `#0e0e10` | secciones alternas (`.section--alt`) |
  | `--bg-800` | `#121214` | superficies (formulario, aviso de cookies) |
  | `--bg-750` | `#17171a` | campos de formulario |
  | `--bg-700` | `#1c1c20` | bordes de superficies |
  | `--text-100` | `#f3f2ef` | títulos |
  | `--text-300` | `#c9c8c3` | cuerpo |
  | `--text-500` | `#8f8e89` | texto secundario |
  | `--gold-300` | `#f0d9a0` | hover de dorados |
  | `--gold-400` | `#e8c47a` | acentos de texto, enlaces, cursivas del título |
  | `--gold-500` | `#d4af37` | botón principal, WhatsApp flotante, marcadores |
  | `--gold-600` | `#b8932e` | ampersand, bordes de foco |
  | `--chrome-light/mid/dark` | `#e6e7e9` / `#a8abb0` / `#6b6e73` | wordmark, etiquetas, números grandes |
  | `--line` / `--line-soft` / `--line-strong` | dorado 22% / blanco 8% / blanco 14% | filetes |
- **Tipografías:** títulos `Cormorant Garamond` 500/600 (+ cursiva 500/600 para la palabra en dorado);
  cuerpo `Inter` 400/500/600. Cargadas desde Google Fonts sin bloquear.
- **Tamaños:** `--fs-hero` clamp(2.35→5rem), `--fs-h2` clamp(1.9→3.1rem), `--fs-h3` clamp(1.3→1.6rem),
  cuerpo clamp(.95→1.03rem). Etiquetas: .66–.78rem, MAYÚSCULAS, `letter-spacing` .14–.24em.
- **Radios:** `--r: 4px` (botones, imágenes, campos) · `--r-lg: 6px` (cajas). Casi rectos a propósito.
- **Sombras:** solo neutras y solo en elementos flotantes (aviso de cookies, botón de WhatsApp).
- **Espacios:** `--sec-y` clamp(4→7.5rem) vertical de secciones · `--pad-x` clamp(1→3rem) lateral ·
  contenedor 1200px (1280px desde 1440px).
- **Patrones de componente:**
  - **Botones:** `.btn--primary` (relleno dorado sólido, texto negro) · `.btn--line` (filete fino) ·
    `.link-arrow` (texto dorado + flecha). Mayúsculas, 48px mín. Hover = cambio de color, nada más.
  - **Cabecera de sección `.sec-head`:** eyebrow `<span class="eyebrow__n">NN</span>Etiqueta` +
    `h2.section__title` a la izquierda, `.section__lead` a la derecha (desde 768px).
  - **Listas editoriales:** filas separadas por filetes (`.svc`, `.reason`, `.ticks`, `.faq`), no tarjetas.
  - **Cajas:** borde `--line-soft` 1px, radio `--r-lg`, sin sombra.

---

## 🖼️ REGLA DE IMÁGENES — SIEMPRE WebP

Todas las imágenes de este proyecto van en **WebP**, sin excepción. Cualquier foto nueva que JX
entregue (JPG, PNG, HEIC, capturas, lo que sea) se **convierte a WebP de inmediato** antes de
meterla al proyecto, conservando resolución y calidad originales, y se guarda en `img/`.
Nunca dejar JPG/PNG en el proyecto ni entregar copias de respaldo en otros formatos.
**Única excepción técnica**: `favicon` (`.ico`/`.png`/`.svg`), `apple-touch-icon.png` y los
iconos del `site.webmanifest`, porque ningún navegador soporta favicons en WebP.

---

## Estructura del proyecto (reorganizada el 1-dic-2026, 19:18)

```
JX_Enterprise_Web_Oficial/          ← raíz del repo (jxenterprise/JX_Enterprise)
├── sitio/                          ← LA WEB PÚBLICA. Solo esto se publica en Cloudflare.
│   ├── index.html                  Página principal (one-page)
│   ├── 404.html                    Página de error (rutas absolutas /css /img a propósito)
│   ├── privacidad.html             Tratamiento de datos (Ley 1581/2012) — noindex
│   ├── terminos.html               Términos y condiciones + derechos de autor — noindex
│   ├── cookies.html                Política de cookies — noindex
│   ├── pqr.html                    Peticiones, quejas y reclamos — indexable
│   ├── css/styles.css              TODO el CSS (tokens en :root), bloques numerados 1–28
│   ├── js/script.js                Preloader, menú, reveal, videos, cookies, formulario
│   ├── img/marca/                  logos, logo-jx-hd (hero), letra-j-jehanpier, letra-x-axael, og-image
│   ├── img/iconos/                 favicon.ico, favicon-32, apple-touch-icon, icon-192/512 (únicos PNG/ICO)
│   ├── img/portafolio/             mockups, capturas de proyectos y testimonios
│   ├── img/videos/                 portadas de los reels
│   ├── video/                      los 4 reels comprimidos
│   ├── _headers                    seguridad + caché (CSS/JS no-cache)
│   └── robots.txt · sitemap.xml · llms.txt · site.webmanifest
├── functions/                      ← BACKEND (Cloudflare Pages Functions). Debe estar en la RAÍZ.
│   ├── _middleware.js              301: www → raíz, /index.html → /, pages.dev → dominio (APAGADO)
│   └── api/contacto.js             POST /api/contacto → correo con Resend
├── basedatos/                      ← FUTURO: Cloudflare D1 (hoy vacío, ver su README)
│   └── migraciones/                un .sql numerado por cambio (0001_…, 0002_…)
├── .vscode/                        tarea "Ver la web en local", Live Server apuntando a sitio/
├── package.json                    solo atajos: `npm run dev` (no hay dependencias ni build)
├── .dev.vars.example               plantilla de claves para probar el formulario en local
├── .gitignore · .gitattributes     secretos y basura fuera de Git; saltos de línea LF
├── CLAUDE.md                       este archivo (privado: ya NO se publica)
└── README.md                       guía para humanos
```

Reglas:
- **Todo lo que ve el visitante va en `sitio/`.** Nada de documentación, notas ni claves ahí dentro.
- **`functions/` siempre en la raíz**, nunca dentro de `sitio/` (Cloudflare lo busca en la raíz;
  dentro de `sitio/` además se publicaría el código fuente).
- **Nunca** CSS o JS sueltos fuera de `sitio/css` y `sitio/js`. **Nunca** un solo archivo autocontenido.
- Imagen nueva → WebP → su subcarpeta de `sitio/img/` según qué es.
- Cloudflare Pages: **Build output directory = `sitio`**, build command vacío, root directory vacío.

### Trabajar en local (PC de JX, Windows + VS Code)
- Carpeta: `C:\Users\jampi\Documents\JX ENTERPRISE\JX INTERPRISE WEB\JX_Enterprise_Web_Oficial`
  (clon de GitHub). Respaldo de la versión vieja de agosto en
  `..\_respaldo_web_vieja_2026-12-01` (fuera del repo; se puede borrar cuando JX quiera).
- Ver la web: `npm run dev` (o VS Code → Ctrl+Shift+B) → http://localhost:8788 — corre el mismo
  motor de Cloudflare, con `_headers`, 404, redirecciones y el formulario.
  Alternativa rápida: extensión Live Server → "Go Live" (solo HTML/CSS/JS, sin formulario).
- Para probar el envío real de correos: copiar `.dev.vars.example` → `.dev.vars` y poner las claves.
- GitHub en este PC: **usar la cuenta `jxenterprise`** (dueña del repo, permiso total). El PC
  también tiene `Jampier-Developer`, que solo puede LEER este repo. Si un push falla por permisos:
  `gh auth switch -u jxenterprise` y luego `gh auth setup-git`. (Activada así el 1-dic-2026.)
- Live Server lee `.vscode/settings.json` solo al arrancar: si sale "Cannot GET /index.html",
  detenerlo (clic en "Port: 5500" abajo en la barra de VS Code) y volver a darle "Go Live".

---

## Secciones de index.html (en orden)

1. Preloader — logo dorado + "JX ENTERPRISE" + barra dorada fina + porcentaje, mínimo 2 s
2. Header fijo — logo, nav (6 enlaces), botón "Cotizar" (→ formulario), hamburguesa en ≤900px
   (en ≤480px el "Cotizar" pasa dentro del menú)
3. Hero (`#inicio`) — h1 + párrafo + "Cotizar mi proyecto" + 4 sellos + monograma JX enmarcado
   con "J Jehanpier Estrada · X Axael Siani"
4. Vitrina — mockup de páginas + 5 cosas que incluye una página web
5. **Servicios** (`#servicios`, 01) — índice editorial de 10 servicios en 4 grupos; cada uno con
   precio "desde" y enlace "Cotizar" que preselecciona el servicio en el formulario
6. Cómo trabajamos (`#proceso`, 02) — línea de tiempo de 4 pasos
7. Proyectos (`#proyectos`, 03) — 3 capturas + muro tipográfico con nombres de clientes reales
8. Videos (`#videos`, 04) — 4 reels (carrusel deslizable en móvil, 4 columnas en escritorio)
9. Testimonios (`#testimonios`, 05) — capturas de WhatsApp + bloque hojas de vida + muestras
10. Fundadores (`#fundadores`, 06) — la J y la X en HD, separadas, con nombre y rol
11. Confianza (`#confianza`, 07) — 4 razones (I–IV)
12. **Preguntas frecuentes** (`#preguntas`, 08) — 6 preguntas con `<details>` (NUEVA, 1-dic-2026)
13. Contacto (`#contacto`, 09) — formulario + canales + PQR
14. Cierre — frase final + WhatsApp y correo en texto grande
15. Footer con enlaces legales, "Configuración de cookies" y redes
16. Aviso de cookies + botón flotante de WhatsApp (el único botón de WhatsApp)

---

## Los 10 servicios

Páginas web · Tiendas online · Hosting y dominio · Hojas de vida · Cartas y apoyo para empleo ·
Documentos y trámites · Diseño gráfico · Video y contenido · Apoyo académico y trabajos digitales ·
Acompañamiento digital personalizado (adultos mayores y gente que no maneja lo virtual).

Agrupados en: **Web y ventas** (01–03) · **Empleo y documentos** (04–06) ·
**Imagen y contenido** (07–08) · **Apoyo y acompañamiento** (09–10).

⚠ El `data-servicio` de cada enlace "Cotizar" debe ser **idéntico** a una `<option>` del
`<select id="servicio">` del formulario.

---

## 🗂️ ÍNDICE DE ZONAS EDITABLES

| Zona | Dónde | Qué contiene | ¿Se repite? |
|---|---|---|---|
| `ZONA EDITABLE · TEXTOS` | `index.html`, hero | titular, párrafo y 4 sellos | Sí: `<title>`, meta description, og:description |
| `ZONA EDITABLE · PRECIOS` | `index.html`, servicios | los 10 precios "desde" (`.svc__price-v`) | No (no hay `Offer.price` en el JSON-LD todavía) |
| `ZONA EDITABLE · CONTACTO` | `index.html`, contacto | WhatsApp, correo, ubicación, horario | Sí: wa.me en toda la página, `js/script.js` (WA, CORREO), JSON-LD, FAQ del horario, 404, legales, llms.txt |

Al ampliar la página se respetan estos nombres. Máximo 6 zonas. Nunca zonas en CSS, JS, `<head>` ni imágenes.

---

## PENDIENTES `{POR CONFIRMAR}` — 21 marcadores

| Qué | Dónde | Cuántos |
|---|---|---|
| **Precios "desde"** de los 10 servicios | `index.html` → `<span class="svc__price-v">` | 10 |
| **Enlaces de redes** (Instagram, Facebook, TikTok, Threads, X, YouTube) | `index.html` → footer, `<a class="social pendiente">` | 6 |
| **Razón social y NIT** | `privacidad.html` y `terminos.html` | 2 |
| **Dirección física** | `privacidad.html` y `terminos.html` | 2 |
| **Dominio propio** (`jx-enterprise.com`) | `functions/_middleware.js` → `DOMINIO_FINAL` + ver "Dominio" | 1 |

Otros pendientes (no son marcadores):
- Las capturas `img/portafolio/proy-*.webp` son pequeñas (≈270 px): se ven algo suaves en
  pantallas grandes. Si JX tiene las capturas originales en mejor resolución, reemplazarlas.
- Google Search Console: verificar `jx-enterprise.pages.dev` y enviar el sitemap.
- Variables de Resend en Cloudflare (ver "Formulario").
- GA4: **no instalado** (decisión vigente; por eso el aviso de cookies solo habla de cookies técnicas).

### Cómo activar las redes sociales
Los 6 iconos ya están maquetados pero ocultos con la clase `pendiente`
(`.social.pendiente{display:none}`). Para activar cada uno:
1. Reemplaza `href="{POR CONFIRMAR}"` por la URL real.
2. Borra la palabra `pendiente` de su `class`.
3. Agrega la URL al JSON-LD (`"sameAs": [...]` dentro de `Organization`).

Así la página nunca muestra enlaces rotos.

---

## Dominio

Hoy todo apunta a **`https://jx-enterprise.pages.dev`** (canonical, og:url, og:image, twitter:image,
JSON-LD, sitemap, robots, llms.txt, contacto.js). Antes del 1-dic-2026 apuntaba a `jx-enterprise.com`,
que no existe todavía: **eso rompía la vista previa al compartir por WhatsApp**. Ya está corregido.

Cuando JX compre y conecte `jx-enterprise.com`:
1. Buscar y reemplazar `jx-enterprise.pages.dev` → `jx-enterprise.com` en todos los archivos
   (menos la constante `DOMINIO_PAGES` del middleware).
2. En `functions/_middleware.js` poner `const DOMINIO_FINAL = 'jx-enterprise.com';` (activa el 301).
3. Verificar el dominio nuevo en Search Console y enviar el sitemap.
4. Re-scrapear la vista previa en el Sharing Debugger de Facebook.

---

## Formulario de contacto

Envía `POST /api/contacto` → `functions/api/contacto.js` → API de **Resend**.

Variables de entorno en Cloudflare Pages → Settings → Variables:
- `RESEND_API_KEY`
- `MAIL_TO` = `jxenterpriseshop@gmail.com`
- `MAIL_FROM` = `JX Enterprise <no-responder@jx-enterprise.com>` (requiere el dominio verificado en Resend)

**Si no están configuradas**, el endpoint responde 503 y el JS abre WhatsApp con el mensaje
ya escrito. Nunca se pierde un contacto. Trae límite de 3 envíos por minuto por IP y campo
trampa antibots (`empresa_web`).

---

## Legal (revisado contra normativa colombiana vigente)

- Ley 1581 de 2012 + Decreto 1377 de 2013 — datos personales, derechos del titular, plazos
- Ley 1480 de 2011 (Estatuto del Consumidor) + Ley 2439 de 2024 — retracto 5 días hábiles,
  devolución en comercio electrónico máximo 15 días calendario, respuesta a reclamos 15 días hábiles
- Ley 23 de 1982, Ley 1915 de 2018 y Decisión Andina 351 de 1993 — derechos de autor
- Resolución SIC 32.126 de 2022 — cookies: consentimiento previo; Aceptar y Rechazar con el mismo peso
- Autoridad de control: Superintendencia de Industria y Comercio (SIC)

Los textos son un buen punto de partida, **no son asesoría jurídica**. Antes de operar en firme
conviene que un abogado los revise y que se completen razón social, NIT y dirección.

---

## Notas de los videos

- Los 4 reels se comprimieron de 50 MB a 5,3 MB para web. Los originales HD siguen intactos.
- `jx-video-3.mp4` viene **recortado a 6,65 s con fundido**: la tarjeta final del original decía
  *"services profesionales"* (en inglés, error de generación). Se cortó antes de que apareciera.
  Si algún día se corrige el original, hay que reemplazar este archivo.
- `preload="none"` y carga solo al pulsar play. Solo un video suena a la vez.
- Portadas en `img/videos/poster-video-N.webp`.

---

## 🧭 MAPA DEL CÓDIGO

Registro acumulativo: se suma, nunca se borra.

### `sitio/index.html`
- Cada sección lleva encima un comentario `SECCIÓN / Qué es / Función / Depende de`.
- `<head>`: SEO completo, OG con URL absoluta a `img/marca/og-image.webp`, JSON-LD
  (`Organization`, `WebSite`, `ProfessionalService` con catálogo de 10 servicios, `FAQPage`).
- Encabezados: un solo `h1` (hero); `h2` por sección; en servicios `h3` = grupo y `h4` = servicio.
- Sin botones de WhatsApp repetidos: el header, el hero y "Quiero mi hoja de vida" llevan al
  formulario (`#contacto`); WhatsApp = botón flotante + número en texto (contacto, cierre, footer).

### `sitio/css/styles.css` (bloques numerados 1–28)
1 tokens · 2 base · 3 preloader · 4 botones · 5 header/nav · 6 sección base · 7 hero ·
8 vitrina · 9 servicios · 10 proceso · 11 proyectos · 12 videos · 13 testimonios ·
14 fundadores · 15 confianza · 16 FAQ · 17 contacto · 18 cierre · 19 footer · 20 cookies ·
21 WhatsApp flotante · 22 legales · 23 404 · 24 reveal · 25 breakpoints · 26 hover ·
27 reduced-motion · 28 impresión.
- Breakpoints: min-width 480 / 600 / 768 / 901 / 1024 / 1440 y max-width 900 (menú) / 480 / 380.
- ⚠ En ≤900px el header **no** usa `backdrop-filter`: si lo usa, el panel del menú
  (`position:fixed` dentro del header) queda recortado a la altura del header.
- ⚠ Las animaciones `.reveal` solo ocultan si existe `html.js` (lo pone el JS): sin JS todo se ve.
- ⚠ El preloader tiene red de seguridad en CSS (`preFail`, 8 s) por si el JS no corre.
- ⚠ Hamburguesa: las 3 líneas van en `position:absolute` centradas; al abrir rotan ±45° → X exacta.

### `sitio/js/script.js` (bloques 0–10)
0 clase `js` · 1 preloader · 2 header + ocultar WhatsApp (en el hero en ≤900px y sobre el footer) ·
3 menú móvil (`#navScrim`, `inert`, Escape, foco) · 4 reveal · 5 un video a la vez · 6 año ·
7 cookies (+ `#ckConfig` del footer, `body.has-cookies` oculta el WhatsApp flotante) ·
8 preselección de servicio (`data-servicio`) · 9 formulario · 10 enlace activo del menú.

### Imágenes generadas el 1-dic-2026
- `sitio/img/marca/logo-jx-hd.webp` (743×645), `letra-j-jehanpier.webp` (319×550),
  `letra-x-axael.webp` (590×638): recortadas del logo cuadrado dorado/plata de 1254 px que mandó JX.
  Método: alfa por luminancia sobre el fondo negro + segmentación por componentes conectados;
  la J y la X se tocan en la barra del serif superior (y≈250–360) y el corte va en x≈579–580.
  Se limpió el "humo" de arriba quedándose solo con el núcleo sólido de cada letra.

---

## Historial

- **24-ago-2026** — Creación completa del sitio. Recorte de la J y la X del logo dorado
  (estaban fusionadas en la barra del serif superior, y≈304–321; el corte va en x≈579).
  Auditoría responsive verificada de 320 px a 1920 px.
- **1-dic-2026, 18:58 (COT)** — Revisión de pies a cabeza + rediseño (sesión de Claude Code):
  - **Bug crítico corregido:** canonical, og:image, JSON-LD, sitemap y robots apuntaban a
    `jx-enterprise.com` (no existe) → la vista previa en WhatsApp salía sin imagen. Ahora apuntan a
    `jx-enterprise.pages.dev`; middleware listo para el 301 cuando haya dominio.
  - **Rediseño editorial** (sin neón ni glows): botones planos rectos, hero en dos columnas con
    monograma enmarcado, servicios como índice numerado por grupos, proceso como línea de tiempo,
    clientes como muro tipográfico, razones con numeración romana, FAQ nueva, cierre con contacto en texto.
  - Preloader conservado (sin glow ni pulso infinito). J y X conservadas, ahora en HD.
  - Carpetas `img/` ordenadas (`marca/ iconos/ portafolio/ videos/`), PNG duplicados eliminados,
    posters y og-image convertidos a WebP. Nuevo `site.webmanifest`.
  - Legales: `noindex` en privacidad/términos/cookies (fuera del sitemap); PQR sigue indexable.
  - Accesibilidad: menú con `inert` cerrado, Escape devuelve el foco, campos con `aria-describedby`,
    enlace activo en el menú, botón "Configuración de cookies" en el footer.
  - Verificado con Playwright: 0 errores de consola, 0 scroll horizontal en 320, 360, 375, 390, 412,
    430, 480, 600, 768, 820, 900, 1024, 1280, 1440 y 1920 px; emulación iPhone SE, iPhone 15 Pro Max,
    Pixel 7 y Galaxy S9+ (imágenes, menú, cookies, fundadores).
  - Publicación: PR jxenterprise/JX_Enterprise#1 (rama `claude/pensive-maxwell-n0lihb`) revisado en la
    vista previa de Cloudflare (`https://claude-pensive-maxwell-n0lih.jx-enterprise.pages.dev`) y
    **fusionado a `main` con aprobación de JX el 1-dic-2026** → Cloudflare Pages publica `main` en
    `https://jx-enterprise.pages.dev`.
- **1-dic-2026, 19:18 (COT)** — Reorganización del proyecto (sesión de Claude Code en el PC de JX):
  - La carpeta local vieja (versión de agosto, sin Git) se movió a
    `..\_respaldo_web_vieja_2026-12-01` y se clonó el repo de GitHub en su lugar.
  - Web pública movida a `sitio/` con `git mv` (historial conservado). `functions/` queda en la raíz.
  - Nuevas: `basedatos/` (plan D1), `.vscode/`, `package.json` (`npm run dev`), `.gitignore`,
    `.gitattributes`, `.dev.vars.example`.
  - **Arreglo de privacidad:** antes `CLAUDE.md` y `README.md` se podían abrir en
    `jx-enterprise.pages.dev/CLAUDE.md`. Con `sitio/` como salida ya no se publican.
  - Probado en local con `wrangler pages dev sitio`: inicio, CSS, JS, imágenes, video, sitemap,
    404, 301 de /index.html, cabeceras no-cache y /api/contacto (503 esperado) → todo OK.
  - ⚠ Requiere cambiar en Cloudflare: Settings → Builds → **Build output directory = `sitio`**
    ANTES de fusionar a `main` (si no, la web publicada sale vacía). El cambio no afecta la
    versión ya publicada: solo aplica a los próximos despliegues.
  - JX cambió en Cloudflare el **directorio de salida a `sitio`** (1-dic-2026, ~19:35 COT).

## Cómo se publica (flujo de trabajo)

0. En el PC: `git checkout main` + `git pull` antes de empezar, para tener lo último de la nube.
1. Trabajar en una rama, hacer push y abrir PR contra `main`.
2. Cloudflare Pages (conectado al repo) crea una **vista previa por rama** y la comenta en el PR.
3. Revisar la vista previa en celular y computador.
4. Fusionar a `main` **solo con permiso de JX** → se publica solo en 1–2 minutos.
5. Anotar el cambio en el Historial de este archivo y del `README.md` con fecha y hora.
