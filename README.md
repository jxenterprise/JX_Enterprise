# JX Enterprise — Web oficial

Sitio principal de la marca. HTML, CSS y JavaScript puros, sin frameworks ni compilación.
Pensado para publicarse en **Cloudflare Pages** en el dominio **jx-enterprise.com**.

---

## 1. Verlo en tu computador

Descomprime la carpeta y abre `index.html` con doble clic. Funciona casi todo.

El formulario de contacto necesita servidor. Para probarlo completo:

```bash
npx wrangler pages dev .
```

Y abre `http://localhost:8788`.

---

## 2. Publicarlo en Cloudflare Pages

### Paso 1 — Comprar el dominio
Todavía no tienes `jx-enterprise.com`. Cómpralo primero (en Cloudflare mismo es lo más cómodo,
así queda todo en un solo panel). Sin el dominio, el sitio funciona igual pero en una dirección
tipo `jx-enterprise.pages.dev`.

### Paso 2 — Crear el proyecto
1. Entra a **Cloudflare → Workers & Pages → Create → Pages → Upload assets**.
2. Arrastra el contenido de esta carpeta (no la carpeta comprimida, sino lo de adentro).
3. Nombre del proyecto: `jx-enterprise`.

### Paso 3 — Conectar el dominio
En **Custom domains**, agrega `jx-enterprise.com` y `www.jx-enterprise.com`.
El archivo `functions/_middleware.js` ya redirige el `www` al dominio principal con un 301.

> Nunca uses un archivo `_redirects` con `/*` en Cloudflare Pages: provoca bucles infinitos.

### Paso 4 — Activar el correo del formulario
1. Crea una cuenta gratis en [resend.com](https://resend.com) (3.000 correos al mes).
2. Verifica el dominio `jx-enterprise.com` dentro de Resend.
3. En Cloudflare → tu proyecto → **Settings → Variables and Secrets**, agrega:

| Variable | Valor |
|---|---|
| `RESEND_API_KEY` | la clave que te da Resend |
| `MAIL_TO` | `jxenterpriseshop@gmail.com` |
| `MAIL_FROM` | `JX Enterprise <no-responder@jx-enterprise.com>` |

4. Vuelve a desplegar.

**Si te saltas este paso el sitio no se rompe:** el formulario detecta que el correo no está
configurado y abre WhatsApp con el mensaje del cliente ya escrito.

### Paso 5 — Google
1. Entra a **Google Search Console** y verifica la propiedad `jx-enterprise.com`.
2. Envía el sitemap: `https://jx-enterprise.com/sitemap.xml`.
3. **Nunca borres** el archivo de verificación que Google te pida subir.

---

## 3. Qué cambiar y dónde

| Quiero cambiar… | Archivo | Dónde exactamente |
|---|---|---|
| Los colores de toda la web | `css/styles.css` | bloque `:root` del principio |
| Los precios | `index.html` | los `<p class="card__price">` de cada tarjeta |
| Un texto de servicio | `index.html` | sección `id="servicios"` |
| El número de WhatsApp | `index.html` + `js/script.js` | busca `573150519663` |
| El correo | `index.html` + `js/script.js` | busca `jxenterpriseshop` |
| Los enlaces de redes | `index.html` | footer, `<a class="social pendiente">` |
| Cuánto dura la animación de carga | `js/script.js` | constante `MIN_PRELOADER` (en milisegundos) |
| Los nombres de proyectos | `index.html` | lista `<ul class="chips">` |
| Los videos | `video/` | reemplaza el `.mp4` con el mismo nombre |

---

## 4. Lo que falta por completar

Busca `{POR CONFIRMAR}` en los archivos. Hay 20 marcadores:

- **10 precios** de servicios en `index.html`
- **6 enlaces de redes** en el footer (Instagram, Facebook, TikTok, Threads, X, YouTube)
- **Razón social y NIT** en `privacidad.html` y `terminos.html`
- **Dirección física** en `privacidad.html` y `terminos.html`

Para activar un icono de red social: pon la URL real en el `href` y borra la palabra
`pendiente` de su `class`. Mientras tanto quedan ocultos, así nadie se topa con un enlace roto.

---

## 5. Qué trae incluido

**Rendimiento**
- Imágenes en WebP, videos comprimidos de 50 MB a 5,3 MB
- Fuentes de Google cargadas sin bloquear el renderizado
- `loading="lazy"` en todas las imágenes menos el logo
- `preload="none"` en los videos: solo cargan si el visitante les da play
- Sin librerías externas, sin frameworks, sin bundle de JavaScript

**Posicionamiento**
- Title y meta description propios en cada página
- Canonical, Open Graph completo, Twitter Card
- Etiquetas geográficas de Cartagena
- JSON-LD con `Organization`, `WebSite` y `ProfessionalService` con catálogo de los 10 servicios
- `sitemap.xml`, `robots.txt` que permite bots de IA, `llms.txt`, página 404 propia
- Un solo `<h1>` por página

**Accesibilidad**
- Enlace para saltar al contenido, contornos de foco visibles
- `alt` en todas las imágenes, etiquetas ARIA en el menú y los botones
- Menú móvil no enfocable cuando está cerrado
- Respeta `prefers-reduced-motion`
- Campos de formulario a 16 px para que iPhone no haga zoom solo

**Responsive verificado**
320 · 360 · 380 · 414 · 480 · 500 · 600 · 768 · 820 · 900 · 1024 · 1200 · 1440 · 1920 px

**Legal**
Tratamiento de datos, términos y condiciones, cookies con aviso, PQR y aviso de derechos de autor,
conforme a la normativa colombiana vigente.

---

## 6. Aviso

Los textos legales son un punto de partida sólido, pero no son asesoría jurídica.
Antes de operar en firme, conviene que un abogado los revise y que completes razón social,
NIT y dirección física.
