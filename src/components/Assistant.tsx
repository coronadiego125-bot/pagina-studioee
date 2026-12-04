import { useEffect, useRef, useState, type FormEvent } from 'react';
import { assistant, contactCopy, site } from '../content/site';
import { leadText, sendLead, whatsappHref, type Lead } from '../lib/contact';
import { Avatar } from './Avatar';

/**
 * Botones flotantes (WhatsApp + Elio) y el asistente que entrevista al visitante:
 * 7 preguntas guiadas → resumen con recomendación → envío al equipo por correo o WhatsApp.
 * No usa IA externa ni guarda datos: todo ocurre en el navegador hasta que el visitante envía.
 */

type Answers = Partial<Record<StepId, string>>;
type StepId = 'tipo' | 'empresa' | 'objetivo' | 'plazo' | 'presupuesto' | 'nombre' | 'contacto';
interface Step {
  id: StepId;
  ask: (a: Answers) => string;
  options?: string[];
  input?: { placeholder: string; autoComplete?: string; type?: string };
  react?: (value: string, a: Answers) => string;
  validate?: (v: string) => string | null;
}
interface Msg {
  from: 'bot' | 'user';
  text: string;
  summary?: boolean;
}

const STEPS: Step[] = [
  {
    id: 'tipo',
    ask: () => 'Para empezar, ¿qué necesitas?',
    options: ['Un sitio web nuevo', 'Rediseñar mi sitio actual', 'Una tienda en línea', 'Identidad visual digital', 'Un lanzamiento o experiencia digital', 'Aún no lo tengo claro'],
    react: (v) => (v === 'Aún no lo tengo claro' ? 'Sin problema, para eso estoy. Vamos a aclararlo juntos.' : 'Perfecto, es justo lo que hacemos.'),
  },
  {
    id: 'empresa',
    ask: () => '¿A qué se dedica tu negocio o marca?',
    input: { placeholder: 'Ej. clínica dental, cafetería, despacho…', autoComplete: 'organization' },
    options: ['Prefiero no decirlo'],
    react: (v) => (v === 'Prefiero no decirlo' ? 'Entendido.' : 'Muy bien, eso me ayuda a pensar en tu público.'),
  },
  {
    id: 'objetivo',
    ask: () => '¿Qué es lo más importante que debe lograr?',
    options: ['Conseguir más clientes', 'Vender en línea', 'Verme más profesional', 'Aparecer en Google', 'Lanzar algo nuevo'],
    react: () => 'Anotado: ese será el foco de todo el diseño.',
  },
  {
    id: 'plazo',
    ask: () => '¿Para cuándo lo necesitas?',
    options: ['Lo antes posible', 'En 1 a 2 meses', 'En 3 meses o más', 'Solo estoy explorando'],
  },
  {
    id: 'presupuesto',
    ask: () => '¿Tienes un presupuesto aproximado? (MXN)',
    options: [...contactCopy.budgets, 'Prefiero platicarlo'],
    react: () => 'Gracias, así te proponemos algo realista desde el inicio.',
  },
  {
    id: 'nombre',
    ask: () => 'Casi terminamos. ¿Cómo te llamas?',
    input: { placeholder: 'Tu nombre', autoComplete: 'given-name' },
    react: (v) => `Mucho gusto, ${v.split(' ')[0]}.`,
    validate: (v) => (v.length < 2 ? 'Escribe tu nombre, por favor.' : null),
  },
  {
    id: 'contacto',
    ask: () => '¿A qué correo o WhatsApp te escribimos?',
    input: { placeholder: 'correo@empresa.com o 55 1234 5678', autoComplete: 'email' },
    validate: (v) =>
      /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) || v.replace(/\D/g, '').length >= 8
        ? null
        : 'Escribe un correo válido o un teléfono de al menos 8 dígitos.',
  },
];

function recommend(a: Answers): { service: string; time: string } {
  const map: Record<string, { service: string; time: string }> = {
    'Un sitio web nuevo': { service: 'Diseño web personalizado + Desarrollo web', time: '4 a 10 semanas (2 a 4 si es una sola página)' },
    'Rediseñar mi sitio actual': { service: 'Rediseño con Optimización y rendimiento', time: '3 a 8 semanas' },
    'Una tienda en línea': { service: 'Comercio electrónico', time: '4 a 10 semanas' },
    'Identidad visual digital': { service: 'Identidad visual digital', time: '2 a 5 semanas' },
    'Un lanzamiento o experiencia digital': { service: 'Experiencias digitales', time: '3 a 8 semanas' },
  };
  const r = map[a.tipo || ''] || { service: 'Una llamada de diagnóstico sin costo', time: 'lo definimos juntos en la llamada' };
  if (a.objetivo === 'Aparecer en Google') r.service += ' (con SEO técnico incluido)';
  return r;
}

function toLead(a: Answers): Lead {
  const c = a.contacto || '';
  const isMail = c.includes('@');
  const r = recommend(a);
  return {
    nombre: a.nombre || '',
    correo: isMail ? c : undefined,
    telefono: isMail ? undefined : c,
    empresa: a.empresa && a.empresa !== 'Prefiero no decirlo' ? a.empresa : undefined,
    tipo: a.tipo,
    objetivo: a.objetivo,
    plazo: a.plazo,
    presupuesto: a.presupuesto,
    mensaje: `Recomendación del asistente: ${r.service}. Tiempo estimado: ${r.time}.`,
    origen: 'asistente',
  };
}

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

export function Assistant() {
  const [open, setOpen] = useState(false);
  const [teaser, setTeaser] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [step, setStep] = useState(-1); // -1 = sin iniciar; STEPS.length = terminado
  const [answers, setAnswers] = useState<Answers>({});
  const [typing, setTyping] = useState(false);
  const [value, setValue] = useState('');
  const [error, setError] = useState('');
  const [sendState, setSendState] = useState<'idle' | 'sending' | 'sent' | 'fallback'>('idle');
  const [mailFallback, setMailFallback] = useState('');
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const reduce = useRef(false);

  useEffect(() => {
    reduce.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let seen = false;
    try {
      seen = !!sessionStorage.getItem('studioee-elio');
    } catch {}
    if (seen) return;
    // En teléfono el globo espera a que la persona empiece a bajar, para no tapar la portada.
    let timeUp = false;
    const canShow = () => window.innerWidth >= 600 || window.scrollY > window.innerHeight * 0.6;
    const tryShow = () => {
      if (timeUp && canShow()) {
        setTeaser(true);
        window.removeEventListener('scroll', tryShow);
      }
    };
    const t = window.setTimeout(() => {
      timeUp = true;
      tryShow();
    }, assistant.teaserDelay * 1000);
    window.addEventListener('scroll', tryShow, { passive: true });
    return () => {
      clearTimeout(t);
      window.removeEventListener('scroll', tryShow);
    };
  }, []);

  // En teléfono los botones se esconden al bajar leyendo y vuelven al detenerse o subir.
  const [away, setAway] = useState(false);
  useEffect(() => {
    let last = window.scrollY;
    let idle = 0;
    const onScroll = () => {
      if (window.innerWidth >= 600) return;
      const y = window.scrollY;
      if (y > last + 6 && y > 240) setAway(true);
      else if (y < last - 6) setAway(false);
      last = y;
      clearTimeout(idle);
      idle = window.setTimeout(() => setAway(false), 900);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      clearTimeout(idle);
    };
  }, []);

  const dismissTeaser = () => {
    setTeaser(false);
    try {
      sessionStorage.setItem('studioee-elio', '1');
    } catch {}
  };

  const botSay = async (texts: string[], extra?: Partial<Msg>) => {
    for (const text of texts) {
      setTyping(true);
      await wait(reduce.current ? 0 : 450 + Math.min(900, text.length * 12));
      setTyping(false);
      setMsgs((m) => [...m, { from: 'bot', text, ...extra }]);
    }
  };

  const start = async () => {
    setMsgs([]);
    setAnswers({});
    setSendState('idle');
    setStep(-1);
    await botSay([
      `Hola, soy ${assistant.name}, ${assistant.role.toLowerCase()} de ${site.name}.`,
      'Te hago unas preguntas rápidas para entender qué buscas y paso tu resumen al equipo.',
      STEPS[0].ask({}),
    ]);
    setStep(0);
  };

  const openPanel = () => {
    dismissTeaser();
    setOpen(true);
    if (step === -1 && msgs.length === 0) void start();
  };

  const closePanel = () => {
    setOpen(false);
    launcherRef.current?.focus();
  };

  // Escape cierra
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && closePanel();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  // Desplaza al último mensaje y enfoca el campo de texto
  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight, behavior: reduce.current ? 'auto' : 'smooth' });
  }, [msgs, typing, step, sendState]);
  useEffect(() => {
    if (open && STEPS[step]?.input) inputRef.current?.focus();
  }, [open, step]);

  const answer = async (raw: string) => {
    const s = STEPS[step];
    if (!s || typing) return;
    const v = raw.trim();
    const err = s.validate?.(v);
    if (err) {
      setError(err);
      return;
    }
    setError('');
    setValue('');
    const next = { ...answers, [s.id]: v };
    setAnswers(next);
    setMsgs((m) => [...m, { from: 'user', text: v }]);
    setStep(-2); // bloquea entradas mientras responde
    const reaction = s.react?.(v, next);
    const ni = STEPS.indexOf(s) + 1;
    if (ni < STEPS.length) {
      await botSay([...(reaction ? [reaction] : []), STEPS[ni].ask(next)]);
      setStep(ni);
    } else {
      const r = recommend(next);
      const first = (next.nombre || '').split(' ')[0];
      await botSay([`Listo, ${first}. Esto es lo que entendí:`]);
      await botSay(
        [
          [
            `Necesitas: ${next.tipo}`,
            ...(next.empresa && next.empresa !== 'Prefiero no decirlo' ? [`Giro: ${next.empresa}`] : []),
            `Objetivo: ${next.objetivo}`,
            `Plazo: ${next.plazo}`,
            `Presupuesto: ${next.presupuesto}`,
            '',
            `Te recomiendo: ${r.service}.`,
            `Tiempo estimado: ${r.time}.`,
          ].join('\n'),
        ],
        { summary: true },
      );
      await botSay(['¿Cómo prefieres continuar?']);
      setStep(STEPS.length);
    }
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (value.trim()) void answer(value);
  };

  const sendToTeam = async () => {
    setSendState('sending');
    const res = await sendLead(toLead(answers));
    if (res.ok) {
      setSendState('sent');
      await botSay([`Enviado. El equipo ya tiene tu resumen y te escribe a ${answers.contacto} en menos de dos días hábiles.`]);
    } else {
      setSendState('fallback');
      setMailFallback(res.href);
      await botSay(['No pude enviarlo desde aquí. Puedes mandarlo con un clic por correo o seguir por WhatsApp:']);
    }
  };

  const waSummary = whatsappHref(`Hola ${site.name}, soy ${answers.nombre || ''}. Esto es lo que busco:\n${leadText(toLead(answers))}`);
  const current = step >= 0 ? STEPS[step] : undefined;
  const finished = step === STEPS.length;

  return (
    <div className={`fab${away && !open && !teaser ? ' is-away' : ''}`} data-open={open || undefined}>
      {/* Panel del asistente */}
      <section
        className={`bot${open ? ' is-open' : ''}`}
        role="dialog"
        aria-modal="false"
        aria-labelledby="bot-title"
        aria-hidden={!open}
        hidden={!open}
      >
        <header className="bot__head">
          <Avatar size={44} className="bot__avatar" />
          <div className="bot__who">
            <p id="bot-title" className="bot__name">{assistant.name}</p>
            <p className="bot__role">{assistant.role} · Asistente virtual</p>
          </div>
          <button className="bot__close" onClick={closePanel} aria-label="Cerrar asistente">
            <span aria-hidden="true" />
          </button>
        </header>

        <div className="bot__log" ref={logRef} aria-live="polite">
          {msgs.map((m, i) => (
            <div key={i} className={`bot__msg bot__msg--${m.from}${m.summary ? ' bot__msg--summary' : ''}`}>
              {m.text}
            </div>
          ))}
          {typing && (
            <div className="bot__msg bot__msg--bot bot__typing" aria-label={`${assistant.name} está escribiendo`}>
              <span /><span /><span />
            </div>
          )}

          {current?.options && !typing && (
            <div className="bot__options">
              {current.options.map((o) => (
                <button key={o} className="bot__chip" onClick={() => void answer(o)}>
                  {o}
                </button>
              ))}
            </div>
          )}

          {finished && !typing && (
            <div className="bot__actions">
              {sendState !== 'sent' && sendState !== 'fallback' && (
                <button className="bot__cta" onClick={() => void sendToTeam()} disabled={sendState === 'sending'}>
                  {sendState === 'sending' ? 'Enviando…' : 'Enviar al equipo'}
                </button>
              )}
              {sendState === 'fallback' && (
                <a className="bot__cta" href={mailFallback}>Enviar por correo</a>
              )}
              {site.contact.whatsapp && (
                <a className="bot__cta bot__cta--ghost" href={waSummary} target="_blank" rel="noopener noreferrer">
                  Seguir por WhatsApp
                </a>
              )}
              <button className="bot__restart" onClick={() => void start()}>
                Empezar de nuevo
              </button>
            </div>
          )}
        </div>

        {current?.input && !typing && (
          <form className="bot__input" onSubmit={onSubmit}>
            <label className="sr-only" htmlFor="bot-field-input">{current.ask(answers)}</label>
            <input
              id="bot-field-input"
              ref={inputRef}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder={current.input.placeholder}
              autoComplete={current.input.autoComplete}
              aria-invalid={!!error}
              aria-describedby={error ? 'bot-error' : undefined}
              maxLength={160}
            />
            <button type="submit" aria-label="Enviar respuesta" disabled={!value.trim()}>→</button>
            {error && <p id="bot-error" className="bot__error">{error}</p>}
          </form>
        )}
      </section>

      {/* Botones flotantes */}
      <div className="fab__stack">
        {teaser && !open && (
          <div className="fab__teaser" role="status">
            <button className="fab__teaser-text" onClick={openPanel}>
              {assistant.teaser}
            </button>
            <button className="fab__teaser-x" onClick={dismissTeaser} aria-label="Ocultar mensaje">
              <span aria-hidden="true" />
            </button>
          </div>
        )}
        {site.contact.whatsapp && (
          <a className="fab__wa" href={whatsappHref()} target="_blank" rel="noopener noreferrer" aria-label={`Escribir por WhatsApp a ${site.name}`}>
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
              <path d="M4 19.5l1.2-3.6A8 8 0 1 1 8.4 19L4 19.5z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
              <path d="M9.2 8.6c.3-.6.6-.6.9-.6h.6c.2 0 .4.1.5.4l.7 1.6c.1.2 0 .5-.1.6l-.5.6c-.1.2-.1.4 0 .5.6 1 1.4 1.8 2.4 2.4.2.1.4.1.5 0l.6-.6c.2-.2.4-.2.6-.1l1.6.7c.3.1.4.3.4.5v.6c0 .3-.1.6-.6.9-.5.3-1.6.5-3.3-.3-1.5-.7-2.9-2.1-3.6-3.6-.8-1.7-.6-2.8-.3-3.3z" fill="currentColor" />
            </svg>
            <span className="fab__wa-label">WhatsApp</span>
          </a>
        )}
        <button
          ref={launcherRef}
          className="fab__elio"
          onClick={() => (open ? closePanel() : openPanel())}
          aria-expanded={open}
          aria-label={open ? `Cerrar a ${assistant.name}` : `Hablar con ${assistant.name}, ${assistant.role.toLowerCase()}`}
        >
          <Avatar size={64} />
          <span className="fab__dot" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
