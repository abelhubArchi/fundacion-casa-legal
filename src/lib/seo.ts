import { site } from './site';

/** Ruta base (BASE_PATH) inyectada por Vite en tiempo de build */
export const BASE: string = import.meta.env.BASE_PATH_PUBLIC ?? '';

export function absUrl(path: string) {
	const p = path.endsWith('/') ? path : `${path}/`;
	return `${site.domain}${BASE}${p === '//' ? '/' : p}`;
}

export function orgJsonLd() {
	return {
		'@context': 'https://schema.org',
		'@type': ['NGO', 'LegalService'],
		name: site.name,
		alternateName: site.shortName,
		slogan: site.motto,
		description: site.description,
		url: absUrl('/'),
		logo: absUrl('/') + 'brand/logo-fundacion-640.webp',
		email: site.contact.email,
		telephone: site.contact.phone,
		priceRange: 'Gratuito',
		areaServed: { '@type': 'Country', name: 'Bolivia' },
		address: {
			'@type': 'PostalAddress',
			streetAddress: site.contact.address,
			addressLocality: site.contact.city,
			addressCountry: 'BO'
		},
		sameAs: site.socials.map((s) => s.href),
		contactPoint: {
			'@type': 'ContactPoint',
			contactType: 'Asesoría legal gratuita',
			telephone: '+' + site.contact.whatsapp,
			availableLanguage: ['es']
		}
	};
}
