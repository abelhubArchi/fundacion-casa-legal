import { resolve } from '$app/paths';

/**
 * Enlace interno respetando BASE_PATH y la barra final (trailingSlash: 'always').
 * href('/') → '/fundacion/derecho-propietario/'
 */
export function href(path: string): string {
	// las rutas del curso cuelgan de /derecho-propietario
	let p = `/derecho-propietario${path.startsWith('/') ? path : `/${path}`}`;
	const hashIdx = p.search(/[#?]/);
	const pathname = hashIdx === -1 ? p : p.slice(0, hashIdx);
	const rest = hashIdx === -1 ? '' : p.slice(hashIdx);
	const withSlash = pathname.endsWith('/') ? pathname : `${pathname}/`;
	p = withSlash + rest;
	return (resolve as unknown as (p: string) => string)(p);
}
