import { site, event } from './site.ts';
import { START, END } from './state.svelte.ts';
import { absUrl } from './seo.ts';

const stamp = (ms: number) => new Date(ms).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');

const title = `${site.courseName} · En vivo con ${site.instructor}`;
const details = `Sesión en vivo y gratuita de ${site.org} con ${site.instructor}.\nEnlace de conexión: ${event.liveUrl || 'te lo enviamos por WhatsApp al reservar'}.\nMás información: ${absUrl('/')}`;

/** Enlace para agregar el evento a Google Calendar */
export function googleCalendarUrl() {
	const p = new URLSearchParams({
		action: 'TEMPLATE',
		text: title,
		dates: `${stamp(START)}/${stamp(END)}`,
		details,
		location: event.liveUrl || 'En línea · toda Bolivia',
		ctz: 'America/La_Paz'
	});
	return `https://calendar.google.com/calendar/render?${p.toString()}`;
}

/** Descarga un archivo .ics (Apple Calendar, Outlook, etc.) con recordatorios */
export function downloadIcs() {
	const esc = (s: string) => s.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;');
	const ics = [
		'BEGIN:VCALENDAR',
		'VERSION:2.0',
		'PRODID:-//Fundacion Casa Legal//Derecho Propietario//ES',
		'CALSCALE:GREGORIAN',
		'METHOD:PUBLISH',
		'BEGIN:VEVENT',
		`UID:derecho-propietario-${START}@casalegalbolivia.com`,
		`DTSTAMP:${stamp(Date.now())}`,
		`DTSTART:${stamp(START)}`,
		`DTEND:${stamp(END)}`,
		`SUMMARY:${esc(title)}`,
		`DESCRIPTION:${esc(details)}`,
		`LOCATION:${esc(event.liveUrl || 'En línea · toda Bolivia')}`,
		`URL:${absUrl('/')}`,
		'BEGIN:VALARM',
		'TRIGGER:-PT1H',
		'ACTION:DISPLAY',
		'DESCRIPTION:En 1 hora empieza la sesión en vivo',
		'END:VALARM',
		'BEGIN:VALARM',
		'TRIGGER:-PT10M',
		'ACTION:DISPLAY',
		'DESCRIPTION:En 10 minutos empieza la sesión en vivo',
		'END:VALARM',
		'END:VEVENT',
		'END:VCALENDAR'
	].join('\r\n');
	const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }));
	const a = document.createElement('a');
	a.href = url;
	a.download = 'derecho-propietario-21-dic.ics';
	document.body.appendChild(a);
	a.click();
	a.remove();
	setTimeout(() => URL.revokeObjectURL(url), 2000);
}
