/**
 * JX ENTERPRISE — endpoint del formulario de contacto
 * Ruta: POST /api/contacto   (Cloudflare Pages Functions)
 *
 * Variables de entorno necesarias (Cloudflare → Pages → Settings → Variables):
 *   RESEND_API_KEY   clave de https://resend.com  (plan gratis: 3.000 correos/mes)
 *   MAIL_TO          jxenterpriseshop@gmail.com
 *   MAIL_FROM        JX Enterprise <no-responder@jx-enterprise.com>
 *
 * Si no están configuradas, el endpoint responde 503 y la página abre
 * WhatsApp automáticamente con el mensaje del cliente. Nada se pierde.
 */

const LIMITE = { ventana: 60_000, maximo: 3 };
const memoria = new Map();

function limpio(v, max) {
  return String(v ?? '').replace(/[\u0000-\u001F\u007F]/g, ' ').trim().slice(0, max);
}

function escapa(s) {
  return String(s).replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function json(data, status) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }
  });
}

export async function onRequestPost({ request, env }) {
  try {
    const ip = request.headers.get('CF-Connecting-IP') || 'sin-ip';
    const ahora = Date.now();
    const previos = (memoria.get(ip) || []).filter((t) => ahora - t < LIMITE.ventana);
    if (previos.length >= LIMITE.maximo) {
      return json({ ok: false, error: 'Demasiados envíos seguidos. Intenta en un minuto.' }, 429);
    }
    previos.push(ahora);
    memoria.set(ip, previos);

    const body = await request.json().catch(() => null);
    if (!body) return json({ ok: false, error: 'Solicitud inválida.' }, 400);

    if (limpio(body.trampa, 50)) return json({ ok: true }, 200); // bot

    const d = {
      nombre: limpio(body.nombre, 120),
      correo: limpio(body.correo, 160),
      telefono: limpio(body.telefono, 40),
      tipo: limpio(body.tipo, 60) || 'Cotización',
      servicio: limpio(body.servicio, 90),
      mensaje: limpio(body.mensaje, 4000)
    };

    if (d.nombre.length < 3) return json({ ok: false, error: 'Nombre inválido.' }, 400);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.correo)) return json({ ok: false, error: 'Correo inválido.' }, 400);
    if (d.mensaje.length < 10) return json({ ok: false, error: 'Mensaje muy corto.' }, 400);

    const KEY = env.RESEND_API_KEY;
    const PARA = env.MAIL_TO;
    const DE = env.MAIL_FROM;
    if (!KEY || !PARA || !DE) {
      return json({ ok: false, error: 'Correo no configurado.' }, 503);
    }

    const fecha = new Date().toLocaleString('es-CO', { timeZone: 'America/Bogota' });

    const html = `
<div style="font-family:Arial,Helvetica,sans-serif;background:#0f0f11;padding:24px;color:#e8e8e6">
  <div style="max-width:600px;margin:0 auto;background:#17171a;border:1px solid #2a2a2e;border-radius:14px;padding:26px">
    <p style="margin:0 0 4px;color:#d4af37;font-size:12px;letter-spacing:3px">JX ENTERPRISE</p>
    <h2 style="margin:0 0 20px;color:#fff;font-size:19px">Nuevo mensaje desde la web</h2>
    <table style="width:100%;border-collapse:collapse;font-size:14px">
      <tr><td style="padding:7px 0;color:#8a8a86;width:110px">Tipo</td><td style="padding:7px 0;color:#fff"><b>${escapa(d.tipo)}</b></td></tr>
      <tr><td style="padding:7px 0;color:#8a8a86">Nombre</td><td style="padding:7px 0;color:#fff">${escapa(d.nombre)}</td></tr>
      <tr><td style="padding:7px 0;color:#8a8a86">Correo</td><td style="padding:7px 0"><a href="mailto:${escapa(d.correo)}" style="color:#e8c47a">${escapa(d.correo)}</a></td></tr>
      ${d.telefono ? `<tr><td style="padding:7px 0;color:#8a8a86">WhatsApp</td><td style="padding:7px 0"><a href="https://wa.me/${escapa(d.telefono.replace(/\D/g, ''))}" style="color:#e8c47a">${escapa(d.telefono)}</a></td></tr>` : ''}
      ${d.servicio ? `<tr><td style="padding:7px 0;color:#8a8a86">Servicio</td><td style="padding:7px 0;color:#fff">${escapa(d.servicio)}</td></tr>` : ''}
      <tr><td style="padding:7px 0;color:#8a8a86">Fecha</td><td style="padding:7px 0;color:#fff">${escapa(fecha)}</td></tr>
    </table>
    <div style="margin-top:18px;padding-top:18px;border-top:1px solid #2a2a2e">
      <p style="margin:0 0 8px;color:#8a8a86;font-size:12px;letter-spacing:2px">MENSAJE</p>
      <p style="margin:0;color:#e8e8e6;font-size:14px;line-height:1.7;white-space:pre-wrap">${escapa(d.mensaje)}</p>
    </div>
    <p style="margin:22px 0 0;color:#6b6e73;font-size:11px">
      El titular autorizó el tratamiento de sus datos conforme a la política publicada en jx-enterprise.pages.dev/privacidad.html
    </p>
  </div>
</div>`;

    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: DE,
        to: [PARA],
        reply_to: d.correo,
        subject: `[${d.tipo}] ${d.nombre}${d.servicio ? ' — ' + d.servicio : ''}`,
        html
      })
    });

    if (!r.ok) {
      return json({ ok: false, error: 'No se pudo enviar el correo.' }, 502);
    }

    return json({ ok: true }, 200);
  } catch (e) {
    return json({ ok: false, error: 'Error inesperado.' }, 500);
  }
}
