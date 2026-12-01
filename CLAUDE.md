# CLAUDE.md — Web oficial de JX Enterprise

Contexto para futuras sesiones. Léelo antes de tocar nada de este proyecto.

---

## Qué es

Página web **oficial** de JX Enterprise (la empresa de JX y su socio). Es el sitio principal
de la marca, no una landing de cliente. Dominio destino: **jx-enterprise.com**.
One-page comercial + 4 páginas legales + 404.

**Fundadores:** Jehanpier Estrada Cabarcas (la J) y Axael Siani Sánchez (la X).
Ambos autorizados por JX para aparecer públicamente. Nada más personal de ellos va en la web.

---

## REGLA IMPORTANTE DE MARCA

En las páginas de la **propia marca JX** NO se pone el crédito
`Diseño y desarrollo: JX Company` del footer, aunque la skill `jx-company-landing` lo exija.
Ese crédito es solo para páginas de **clientes**. Aquí está deliberadamente omitido.
Solo se agrega si JX lo pide expresamente.

---

## Diseño

Modo 1 — **"Diseño JX"** (autorizado por JX para este proyecto): fondo negro + plateado/cromo + dorado,
tomado directamente del logo real.

| Token | Valor |
|---|---|
| Fondos | `#0a0a0b` · `#0e0e10` · `#121214` · `#17171a` · `#1c1c20` |
| Dorado | `#f0d9a0` → `#e8c47a` → `#d4af37` → `#b8932e` |
| Cromo | `#e6e7e9` → `#a8abb0` → `#6b6e73` |
| Display | Cormorant Garamond |
| Texto | Inter |

Todos los tokens están en `:root` de `css/styles.css`. Cambiando ahí se cambia toda la piel.

---

## Estructura de archivos

```
index.html              Página principal (one-page)
404.html                Página de error
privacidad.html         Política de tratamiento de datos (Ley 1581/2012)
terminos.html           Términos y condiciones + derechos de autor
cookies.html            Política de cookies
pqr.html                Peticiones, quejas y reclamos
css/styles.css          TODO el CSS (tokens en :root)
js/script.js            Preloader, menú, reveal, videos, cookies, formulario
img/                    Logos, letras J y X, favicons, og-image, portafolio, posters
video/                  Los 4 reels comprimidos para web
functions/_middleware.js       Redirección 301 de www → dominio raíz
functions/api/contacto.js      Endpoint del formulario (Resend)
_headers                Cabeceras de seguridad y caché
robots.txt              Permite bots de IA, apunta al sitemap
sitemap.xml             5 URLs
llms.txt                Resumen de la empresa para modelos de IA
```

**Nunca** poner CSS o JS sueltos en la raíz. **Nunca** un solo archivo autocontenido.

---

## Secciones de index.html (en orden)

1. Preloader — logo dorado + barra dorada + porcentaje, mínimo 2 s
2. Header fijo — logo, nav, botón WhatsApp, hamburguesa en ≤900px
3. Hero — h1 + 4 sellos de confianza
4. Mockup de páginas web
5. **Servicios** — 10 tarjetas, cada una con su línea de precio
6. Cómo trabajamos — 4 pasos
7. Proyectos — 3 tipos + chips con nombres de clientes reales
8. Videos — 4 reels
9. Testimonios — capturas de WhatsApp + muestras de hojas de vida
10. Fundadores — la J y la X recortadas del logo
11. Confianza — 4 razones
12. Contacto — formulario + canales + PQR
13. CTA final
14. Footer con enlaces legales y redes
15. Aviso de cookies + botón flotante de WhatsApp

---

## Los 10 servicios

Páginas web · Tiendas online · Hosting y dominio · Hojas de vida · Cartas y apoyo para empleo ·
Documentos y trámites · Diseño gráfico · Video y contenido · Apoyo académico y trabajos digitales ·
Acompañamiento digital personalizado (adultos mayores y gente que no maneja lo virtual).

---

## PENDIENTES `{POR CONFIRMAR}` — 20 marcadores

| Qué | Dónde | Cuántos |
|---|---|---|
| **Precios "desde"** de los 10 servicios | `index.html` → `<p class="card__price">` | 10 |
| **Enlaces de redes** (Instagram, Facebook, TikTok, Threads, X, YouTube) | `index.html` → footer, `<a class="social pendiente">` | 6 |
| **Razón social y NIT** | `privacidad.html` y `terminos.html` | 2 |
| **Dirección física** | `privacidad.html` y `terminos.html` | 2 |

### Cómo activar las redes sociales
Los 6 iconos ya están maquetados pero ocultos con la clase `pendiente`
(`.social.pendiente{display:none}`). Para activar cada uno:
1. Reemplaza `href="{POR CONFIRMAR}"` por la URL real.
2. Borra la palabra `pendiente` de su `class`.

Así la página nunca muestra enlaces rotos.

---

## Formulario de contacto

Envía `POST /api/contacto` → `functions/api/contacto.js` → API de **Resend**.

Variables de entorno en Cloudflare Pages → Settings → Variables:
- `RESEND_API_KEY`
- `MAIL_TO` = `jxenterpriseshop@gmail.com`
- `MAIL_FROM` = `JX Enterprise <no-responder@jx-enterprise.com>`

**Si no están configuradas**, el endpoint responde 503 y el JS abre WhatsApp con el mensaje
ya escrito. Nunca se pierde un contacto. Trae límite de 3 envíos por minuto por IP y campo
trampa antibots.

---

## Legal (revisado contra normativa colombiana vigente)

- Ley 1581 de 2012 + Decreto 1377 de 2013 — datos personales, derechos del titular, plazos
- Ley 1480 de 2011 (Estatuto del Consumidor) + Ley 2439 de 2024 — retracto 5 días hábiles,
  devolución en comercio electrónico máximo 15 días calendario, respuesta a reclamos 15 días hábiles
- Ley 23 de 1982, Ley 1915 de 2018 y Decisión Andina 351 de 1993 — derechos de autor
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

---

## Historial

- **24-ago-2026** — Creación completa del sitio. Recorte de la J y la X del logo dorado
  (estaban fusionadas en la barra del serif superior, y≈304–321; el corte va en x≈579).
  Auditoría responsive verificada de 320 px a 1920 px.
