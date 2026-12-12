<script lang="ts">
	/** Tipografía gigante que se cruza con el scroll (parallax horizontal en sentidos opuestos) */
	import { fx } from '#lib/curso/fx.ts';
	const rows = [
		{ t: 'Compra segura · Herencia clara · Compra segura · Herencia clara', s: -0.5, c: 'solid' },
		{ t: 'Anticrético respaldado · Título inscrito · Anticrético respaldado', s: 0.55, c: 'outline' },
		{ t: 'Patrimonio protegido · Familia tranquila · Patrimonio protegido', s: -0.4, c: 'gold' }
	];
</script>

<section use:fx class="echo relative overflow-hidden py-24 md:py-36" aria-label="Lo que ganas">
	<div class="space-y-2 md:space-y-4" aria-hidden="true">
		{#each rows as r}
			<p class="row {r.c} font-display whitespace-nowrap" data-parallax-x={r.s}>{r.t}</p>
		{/each}
	</div>
	<p class="sr-only">Compra segura, herencia clara, anticrético respaldado, título inscrito, patrimonio protegido.</p>
</section>

<style>
	.row {
		font-size: clamp(3.4rem, 10vw, 9.5rem);
		line-height: 1.02;
		letter-spacing: -0.03em;
		margin-left: -30%;
	}
	.solid {
		color: var(--color-ivory);
	}
	.outline {
		color: transparent;
		-webkit-text-stroke: 1.2px color-mix(in oklab, var(--color-blue-3) 55%, transparent);
		font-style: italic;
	}
	.gold {
		font-style: italic;
		background: linear-gradient(100deg, var(--color-gold-3), var(--color-gold-2) 35%, var(--color-amber) 62%, var(--color-gold-2));
		-webkit-background-clip: text;
		background-clip: text;
		color: transparent;
	}
</style>
