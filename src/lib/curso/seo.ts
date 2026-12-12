import { site, event, faq } from './site.ts';

/** Ruta del curso: BASE_PATH de la Fundación + /derecho-propietario */
export const BASE: string = `${import.meta.env.BASE_PATH_PUBLIC ?? ''}/derecho-propietario`;

export function absUrl(path: string) {
	const p = path.endsWith('/') ? path : `${path}/`;
	return `${site.domain}${BASE}${p === '//' ? '/' : p}`;
}

/** Datos estructurados del evento (Google puede mostrarlo como evento) */
export function eventJsonLd() {
	const end = new Date(new Date(event.startISO).getTime() + event.durationMin * 60_000);
	return {
		'@context': 'https://schema.org',
		'@type': 'EducationEvent',
		name: `${site.courseName} · Sesión en vivo`,
		description: site.description,
		startDate: event.startISO,
		endDate: end.toISOString(),
		eventAttendanceMode: 'https://schema.org/OnlineEventAttendanceMode',
		eventStatus: 'https://schema.org/EventScheduled',
		inLanguage: 'es-BO',
		isAccessibleForFree: true,
		image: absUrl('/') + 'og.png',
		location: { '@type': 'VirtualLocation', url: event.liveUrl || absUrl('/') },
		organizer: { '@type': 'Organization', name: site.org, url: site.orgUrl },
		performer: { '@type': 'Person', name: site.instructorFull, url: site.instructorUrl },
		offers: {
			'@type': 'Offer',
			price: '0',
			priceCurrency: 'BOB',
			availability: 'https://schema.org/InStock',
			url: absUrl('/')
		}
	};
}

export function faqJsonLd() {
	return {
		'@context': 'https://schema.org',
		'@type': 'FAQPage',
		mainEntity: faq
			.filter((f) => !f.a.includes('REEMPLAZAR'))
			.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } }))
	};
}
