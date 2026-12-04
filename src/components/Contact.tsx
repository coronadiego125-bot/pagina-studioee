import { useState, type FormEvent } from 'react';
import { contactCopy, site } from '../content/site';
import { useReveal } from '../lib/motion';
import { mailtoHref, sendLead, whatsappHref } from '../lib/contact';

type Status = { kind: 'idle' | 'sending' | 'ok' | 'error'; msg: string; href?: string };

export function Contact() {
  const { contact } = site;
  const [status, setStatus] = useState<Status>({ kind: 'idle', msg: '' });
  const headRef = useReveal<HTMLHeadingElement>(0.3);
  const waHref = contact.whatsapp ? whatsappHref() : '';

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    if (data.get('bot-field')) return;
    const get = (k: string) => String(data.get(k) || '').trim();

    setStatus({ kind: 'sending', msg: 'Enviando tu mensaje…' });
    const res = await sendLead({
      nombre: get('nombre'),
      correo: get('correo'),
      empresa: get('empresa'),
      tipo: get('tipo'),
      presupuesto: get('presupuesto'),
      mensaje: get('mensaje'),
      origen: 'formulario',
    });
    if (res.ok) {
      form.reset();
      setStatus({ kind: 'ok', msg: `Mensaje enviado. Te respondemos a ${get('correo')} muy pronto.` });
    } else {
      setStatus({
        kind: 'error',
        msg: 'No pudimos enviarlo desde aquí. Abre tu correo con el mensaje ya escrito:',
        href: res.href,
      });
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
          <a className="contact__mail" href={mailtoHref()}>{contact.email}</a>
          {contact.phoneDisplay && <p className="contact__phone">Tel. y WhatsApp {contact.phoneDisplay}</p>}
          {waHref && (
            <a className="btn btn--ink" href={waHref} target="_blank" rel="noopener noreferrer">
              Escríbenos por WhatsApp <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>

        <form className="form" name="contacto" method="POST" onSubmit={onSubmit}>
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
              {status.href && (
                <>
                  {' '}
                  <a href={status.href}>Abrir correo</a>
                </>
              )}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
