/**
 * JX ENTERPRISE — redirecciones 301
 * Manda www.jx-enterprise.com al dominio principal jx-enterprise.com.
 * Nunca usar _redirects con /* : provoca bucles infinitos en Cloudflare Pages.
 */
export async function onRequest(context) {
  const url = new URL(context.request.url);

  if (url.hostname.startsWith('www.')) {
    url.hostname = url.hostname.replace(/^www\./, '');
    return Response.redirect(url.toString(), 301);
  }

  if (url.pathname.length > 1 && url.pathname.endsWith('/index.html')) {
    url.pathname = url.pathname.replace(/index\.html$/, '');
    return Response.redirect(url.toString(), 301);
  }

  return context.next();
}
