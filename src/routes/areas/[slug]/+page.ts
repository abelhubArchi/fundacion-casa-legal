import { error } from '@sveltejs/kit';
import { areas, getArea } from '#lib/areas.ts';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () => areas.map((a) => ({ slug: a.slug }));

export const load: PageLoad = ({ params }) => {
	const area = getArea(params.slug);
	if (!area) error(404, 'Área no encontrada');
	const i = areas.indexOf(area);
	const next = areas[(i + 1) % areas.length];
	const related = areas.filter((a) => a.group === area.group && a.slug !== area.slug);
	const extra = areas.filter((a) => a.slug !== area.slug && a.slug !== next.slug && !related.includes(a));
	return { area, next, related: [...related, ...extra].slice(0, 3) };
};
