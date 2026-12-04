import { site } from '../content/site';

export interface Lead {
  nombre: string;
  correo?: string;
  telefono?: string;
  empresa?: string;
  tipo?: string;
  objetivo?: string;
  plazo?: string;
  presupuesto?: string;
  mensaje?: string;
  origen?: 'formulario' | 'asistente';
}

export type SendResult = { ok: true; via: 'zoho' | 'formsubmit' } | { ok: false; via: 'mailto'; href: string };

const LABELS: Record<string, string> = {
  nombre: 'Nombre', correo: 'Correo', telefono: 'Teléfono', empresa: 'Empresa o giro', tipo: 'Necesito',
  objetivo: 'Objetivo', plazo: 'Cuándo', presupuesto: 'Presupuesto', mensaje: 'Mensaje',
};

/** Texto legible del contacto (para correo y WhatsApp). */
export function leadText(lead: Lead): string {
  return Object.keys(LABELS)
    .filter((k) => lead[k as keyof Lead])
    .map((k) => `${LABELS[k]}: ${lead[k as keyof Lead]}`)
    .join('\n');
}

/** Enlace que abre un correo nuevo ya dirigido a STUDIOEE, con asunto y texto. */
export function mailtoHref(subject = 'Quiero platicar sobre un proyecto', body = ''): string {
  const q = [`subject=${encodeURIComponent(subject)}`, body && `body=${encodeURIComponent(body)}`].filter(Boolean).join('&');
  return `mailto:${site.contact.email}?${q}`;
}

/** Enlace de WhatsApp con mensaje ya escrito. */
export function whatsappHref(text = site.contact.whatsappMessage): string {
  return `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(text)}`;
}

async function post(url: string, data: unknown): Promise<Response> {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), 12_000);
  try {
    return await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(data),
      signal: ctrl.signal,
    });
  } finally {
    clearTimeout(t);
  }
}

/**
 * Envía el contacto directo a la bandeja de STUDIOEE:
 *  1. /api/contacto (tu Zoho Mail, si configuraste las variables en Vercel)
 *  2. FormSubmit (gratuito, sin servidor) como respaldo
 *  3. Si nada responde, devuelve un enlace mailto con el mensaje listo.
 */
export async function sendLead(lead: Lead): Promise<SendResult> {
  const subject = `${lead.origen === 'asistente' ? 'Asistente' : 'Formulario'}: ${lead.tipo || 'Nuevo proyecto'} — ${lead.nombre}`;
  const { formMode } = site.contact;

  if (formMode === 'auto' || formMode === 'zoho') {
    try {
      const r = await post('/api/contacto', lead);
      if (r.ok) return { ok: true, via: 'zoho' };
    } catch {}
  }
  if (formMode === 'auto' || formMode === 'formsubmit') {
    try {
      const r = await post(`https://formsubmit.co/ajax/${site.contact.email}`, {
        ...lead,
        _subject: subject,
        _template: 'table',
        ...(lead.correo ? { _replyto: lead.correo } : {}),
      });
      const j = r.ok ? await r.json().catch(() => ({})) : {};
      if (r.ok && String((j as { success?: unknown }).success) === 'true') return { ok: true, via: 'formsubmit' };
    } catch {}
  }
  return { ok: false, via: 'mailto', href: mailtoHref(subject, leadText(lead)) };
}
