// Función de Vercel: recibe el formulario y el asistente, y envía el correo
// desde tu cuenta de Zoho Mail a tu bandeja. Configura en Vercel → Settings →
// Environment Variables:
//   ZOHO_USER        hola@estudioee.com.mx        (cuenta que envía)
//   ZOHO_PASS        contraseña de aplicación de Zoho (no tu contraseña normal)
//   ZOHO_SMTP_HOST   smtppro.zoho.com             (opcional; .eu/.in según tu región)
//   CONTACT_TO       hola@estudioee.com.mx        (opcional; a dónde llegan los mensajes)
import nodemailer from 'nodemailer';

const LIMITS = { nombre: 120, correo: 160, telefono: 40, empresa: 160, tipo: 80, presupuesto: 80, objetivo: 160, plazo: 80, mensaje: 4000, origen: 40 };
const LABELS = {
  nombre: 'Nombre', correo: 'Correo', telefono: 'Teléfono / WhatsApp', empresa: 'Empresa o giro',
  tipo: 'Qué necesita', objetivo: 'Objetivo', plazo: 'Cuándo', presupuesto: 'Presupuesto', mensaje: 'Mensaje',
};
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const hits = new Map(); // límite simple por IP (mejor esfuerzo)

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, reason: 'method' });
  }
  const { ZOHO_USER, ZOHO_PASS } = process.env;
  if (!ZOHO_USER || !ZOHO_PASS) return res.status(503).json({ ok: false, reason: 'not_configured' });

  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'anon';
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 10 * 60_000);
  if (recent.length >= 5) return res.status(429).json({ ok: false, reason: 'rate' });
  hits.set(ip, [...recent, now]);

  let body = req.body || {};
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch { body = {}; }
  }
  if (body['bot-field']) return res.status(200).json({ ok: true }); // trampa para bots

  const data = {};
  for (const [k, max] of Object.entries(LIMITS)) {
    const v = typeof body[k] === 'string' ? body[k].trim().slice(0, max) : '';
    if (v) data[k] = v;
  }
  const hasEmail = data.correo && EMAIL_RE.test(data.correo);
  if (!data.nombre || (!hasEmail && !data.telefono) || (!data.mensaje && !data.tipo)) {
    return res.status(400).json({ ok: false, reason: 'invalid' });
  }

  const origen = data.origen === 'asistente' ? 'Asistente Elio' : 'Formulario';
  const rows = Object.keys(LABELS).filter((k) => data[k]);
  const text = [`Nuevo contacto desde ${origen} — STUDIOEE`, '', ...rows.map((k) => `${LABELS[k]}: ${data[k]}`)].join('\n');
  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;color:#0a0a0a">
    <p style="margin:0 0 12px"><strong>Nuevo contacto</strong> · ${esc(origen)}</p>
    <table cellpadding="8" style="border-collapse:collapse">${rows
      .map((k) => `<tr><td style="border-bottom:1px solid #ddd;color:#555;vertical-align:top">${esc(LABELS[k])}</td><td style="border-bottom:1px solid #ddd;white-space:pre-wrap">${esc(data[k])}</td></tr>`)
      .join('')}</table></div>`;

  try {
    const transport = nodemailer.createTransport({
      host: process.env.ZOHO_SMTP_HOST || 'smtppro.zoho.com',
      port: Number(process.env.ZOHO_SMTP_PORT || 465),
      secure: Number(process.env.ZOHO_SMTP_PORT || 465) === 465,
      auth: { user: ZOHO_USER, pass: ZOHO_PASS },
    });
    await transport.sendMail({
      from: `"STUDIOEE Web" <${ZOHO_USER}>`,
      to: process.env.CONTACT_TO || ZOHO_USER,
      ...(hasEmail ? { replyTo: `"${data.nombre.replace(/"/g, '')}" <${data.correo}>` } : {}),
      subject: `${origen}: ${data.tipo || 'Nuevo proyecto'} — ${data.nombre}`,
      text,
      html,
    });
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('Error enviando correo', err?.code || '', err?.response || err?.message);
    return res.status(500).json({ ok: false, reason: 'send_failed' });
  }
}
