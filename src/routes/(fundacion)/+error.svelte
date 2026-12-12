<script lang="ts">
	import { page } from '$app/state';
	import { href } from '#lib/links.ts';
</script>

<svelte:head><title>Página no encontrada · Fundación Casa Legal</title><meta name="robots" content="noindex" /></svelte:head>

<section class="grid min-h-[90svh] place-items-center bg-ink px-6 pt-32 text-center">
	<div>
		<p class="display gold-text text-[clamp(7rem,25vw,16rem)] leading-none">{page.status}</p>
		<h1 class="display mt-4 text-4xl">Esta puerta no lleva a ningún lado.</h1>
		<p class="mt-4 text-ivory/60">Pero todas las demás siguen abiertas.</p>
		<div class="mt-10 flex flex-wrap justify-center gap-3">
			<a href={href('/')} class="btn btn-gold">Volver al inicio</a>
			<a href={href('/areas')} class="btn btn-ghost">Ver áreas</a>
		</div>
	</div>
</section>
