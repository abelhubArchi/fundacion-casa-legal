<script lang="ts">
	import { page } from '$app/state';
	import { href } from '#lib/curso/links.ts';
</script>

<svelte:head><title>Página no encontrada · Fundación Casa Legal</title><meta name="robots" content="noindex" /></svelte:head>

<section class="blueprint grid min-h-[90svh] place-items-center px-6 pt-32 text-center">
	<div>
		<p class="display gold-text text-[clamp(7rem,25vw,16rem)] leading-none">{page.status}</p>
		<h1 class="display mt-4 text-4xl">Este terreno no figura en el plano.</h1>
		<p class="mt-4 text-ivory/60">Vuelve al inicio y reserva tu lugar en la sesión en vivo.</p>
		<a href={href('/')} class="btn btn-gold mt-10">Volver al inicio</a>
	</div>
</section>
