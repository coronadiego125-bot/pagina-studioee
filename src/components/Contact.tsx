import { useState, type FormEvent } from 'react';
import { contactCopy, site } from '../content/site';
import { useReveal } from '../lib/motion';

type Status = { kind: 'idle' | 'sending' | 'ok' | 'error'; msg: string };

export function Contact() {
  const { contact } = site;
  const [status, setStatus] = useState<Status>({ kind: 'idle', msg: '' });
  const headRef = useReveal<HTMLHeadingElement>(0.3);
  const isNetlify = contact.formMode === 'netlify';

  const waHref = contact.whatsapp
    ? `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(contact.whatsappMessage)}`
    : '';

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    if (data.get('bot-field')) return;

    const fields = {
      nombre: String(data.get('nombre') || ''),
      correo: String(data.get('correo') || ''),
      empresa: String(data.get('empresa') || ''),
      tipo: String(data.get('tipo') || ''),
      presupuesto: String(data.get('presupuesto') || ''),
      mensaje: String(data.get('mensaje') || ''),
    };

    if (contact.formMode === 'mailto' || (contact.formMode === 'endpoint' && !contact.formEndpoint)) {
      const body = [
        `Nombre: ${fields.nombre}`,
        `Correo: ${fields.correo}`,
        fields.empresa && `Empresa: ${fields.empresa}`,
        fields.tipo && `Proyecto: ${fields.tipo}`,
        fields.presupuesto && `Presupuesto: ${fields.presupuesto}`,
        '',
        fields.mensaje,
      ]
        .filter((l): l is string => typeof l === 'string')
        .join('\n')
        .replace(/\n{3,}/g, '\n\n');
      window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(`Proyecto — ${fields.nombre}`)}&body=${encodeURIComponent(body)}`;
      setStatus({ kind: 'ok', msg: 'Abrimos tu aplicación de correo con el mensaje listo para enviar.' });
      return;
    }

    setStatus({ kind: 'sending', msg: 'Enviando…' });
    try {
      const res =
        contact.formMode === 'netlify'
          ? await fetch('/', {
              method: 'POST',
              headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
              body: new URLSearchParams({ 'form-name': 'contacto', ...fields }).toString(),
            })
          : await fetch(contact.formEndpoint, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
              body: JSON.stringify(fields),
            });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus({ kind: 'ok', msg: 'Mensaje recibido. Te escribimos muy pronto.' });
    } catch {
      setStatus({ kind: 'error', msg: `No pudimos enviarlo. Escríbenos a ${contact.email}.` });
    }
  }

  return (
    <section id="contacto" className="contact" data-theme-section="signal" aria-labelledby="contact-title">
      <div className="contact__top grid">
        <span className="label">(Contacto)</span>
        <span className="label contact__n">07</span>
      </div>

      <h2 id="contact-title" className="contact__title" ref={headRef}>
        {contactCopy.title.split(' ').reduce<string[][]>((acc, w, i) => {
          // agrupa en líneas: "Tu próxima" / "gran idea" / "empieza aquí."
          const line = i < 2 ? 0 : i < 4 ? 1 : 2;
          (acc[line] ||= []).push(w);
          return acc;
        }, []).map((ws, i) => (
          <span key={i} className={`mask contact__line contact__line--${i}`} style={{ ['--i' as string]: i }}>
            <span>{ws.join(' ')}</span>
          </span>
        ))}
      </h2>

      <div className="contact__body grid">
        <div className="contact__aside">
          <p>{contactCopy.intro}</p>
          <a className="contact__mail" href={`mailto:${contact.email}`}>{contact.email}</a>
          {contact.phoneDisplay && <p className="contact__phone">Tel. y WhatsApp {contact.phoneDisplay}</p>}
          {waHref && (
            <a className="btn btn--ink" href={waHref} target="_blank" rel="noopener noreferrer">
              Escríbenos por WhatsApp <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>

        <form
          className="form"
          name="contacto"
          method="POST"
          onSubmit={onSubmit}
          noValidate={false}
          {...(isNetlify ? { 'data-netlify': 'true', 'netlify-honeypot': 'bot-field' } : {})}
        >
          {isNetlify && <input type="hidden" name="form-name" value="contacto" />}
          <p className="form__hp" aria-hidden="true">
            <label>
              No llenar <input name="bot-field" tabIndex={-1} autoComplete="off" />
            </label>
          </p>

          <div className="form__row form__row--2">
            <label className="field">
              <span className="field__label">Nombre</span>
              <input name="nombre" required autoComplete="name" />
            </label>
            <label className="field">
              <span className="field__label">Correo</span>
              <input name="correo" type="email" required autoComplete="email" />
            </label>
          </div>
          <label className="field">
            <span className="field__label">Empresa o marca <em>(opcional)</em></span>
            <input name="empresa" autoComplete="organization" />
          </label>

          <fieldset className="chips">
            <legend className="field__label">¿Qué necesitas?</legend>
            {contactCopy.projectTypes.map((t, i) => (
              <label key={t} className="chip">
                <input type="radio" name="tipo" value={t} defaultChecked={i === 0} />
                <span>{t}</span>
              </label>
            ))}
          </fieldset>

          <fieldset className="chips">
            <legend className="field__label">Presupuesto aproximado (MXN)</legend>
            {contactCopy.budgets.map((b) => (
              <label key={b} className="chip">
                <input type="radio" name="presupuesto" value={b} />
                <span>{b}</span>
              </label>
            ))}
          </fieldset>

          <label className="field">
            <span className="field__label">Cuéntanos la idea</span>
            <textarea name="mensaje" rows={4} required />
          </label>

          <div className="form__foot">
            <button className="btn btn--ink btn--big" type="submit" disabled={status.kind === 'sending'}>
              Enviar <span aria-hidden="true">→</span>
            </button>
            <p className={`form__status form__status--${status.kind}`} role="status" aria-live="polite">
              {status.msg}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
