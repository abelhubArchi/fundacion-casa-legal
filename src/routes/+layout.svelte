<script lang="ts">
	/**
	 * Layout raíz mínimo. Cada sección trae su propio diseño:
	 *   (fundacion)/+layout.svelte          → sitio de la Fundación
	 *   derecho-propietario/+layout.svelte  → landing del curso
	 * Al pasar de una sección a la otra se recarga la página para no mezclar sus estilos.
	 */
	import type { Snippet } from 'svelte';
	import { beforeNavigate } from '$app/navigation';

	let { children }: { children: Snippet } = $props();

	const base: string = import.meta.env.BASE_PATH_PUBLIC ?? '';
	const inCourse = (path: string) => path.startsWith(`${base}/derecho-propietario`);

	beforeNavigate(({ to, cancel, willUnload }) => {
		if (willUnload || !to?.url || to.url.origin !== location.origin) return;
		if (inCourse(location.pathname) !== inCourse(to.url.pathname)) {
			cancel();
			location.href = to.url.href;
		}
	});
</script>

{@render children()}
