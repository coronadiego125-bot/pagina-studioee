import { useEffect, useState } from 'react';
import { site } from '../content/site';

/** Hora local del estudio. En el servidor muestra un marcador para no romper la hidratación. */
export function Clock() {
  const [time, setTime] = useState('--:--');
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('es-MX', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      timeZone: site.location.timezone,
    });
    const update = () => setTime(fmt.format(new Date()));
    update();
    const id = window.setInterval(update, 15_000);
    return () => clearInterval(id);
  }, []);
  return <time className="clock">{time}</time>;
}
