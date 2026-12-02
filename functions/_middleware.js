/**
 * JX ENTERPRISE — redirecciones 301 (Cloudflare Pages Functions)
 * Qué hace:
 *   1. (APAGADO) jx-enterprise.pages.dev → dominio propio.
 *      Cuando JX compre y conecte el dominio, poner DOMINIO_FINAL
 *      (ej. 'jx-enterprise.com') y las visitas al .pages.dev se
 *      redirigirán solas con 301, sin perder posicionamiento.
 *   2. www.<dominio>  → <dominio>  (una sola versión canónica)
 *   3. /index.html    → /          (evita contenido duplicado)
 * ⚠ Nunca usar _redirects con /* : provoca bucles infinitos en Cloudflare Pages.
 */
const DOMINIO_FINAL = ''; // {POR CONFIRMAR} p. ej. 'jx-enterprise.com'
const DOMINIO_PAGES = 'jx-enterprise.pages.dev';

export async function onRequest(context) {
  const url = new URL(context.request.url);

  if (DOMINIO_FINAL && url.hostname === DOMINIO_PAGES) {
    url.hostname = DOMINIO_FINAL;
    return Response.redirect(url.toString(), 301);
  }

  if (url.hostname.startsWith('www.')) {
    url.hostname = url.hostname.replace(/^www\./, '');
    return Response.redirect(url.toString(), 301);
  }

  if (url.pathname.endsWith('/index.html')) {
    url.pathname = url.pathname.replace(/index\.html$/, '');
    return Response.redirect(url.toString(), 301);
  }

  return context.next();
}
