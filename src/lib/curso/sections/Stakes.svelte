<script lang="ts">
	import { risks } from '#lib/curso/site.ts';
	import { fx } from '#lib/curso/fx.ts';
	import Icon from '#lib/curso/components/Icon.svelte';

	let flipped = $state<boolean[]>(risks.map(() => false));
</script>

<section id="riesgos" use:fx class="relative overflow-hidden py-28 md:py-40">
	<p class="ghost pointer-events-none absolute top-16 left-0 font-display whitespace-nowrap italic select-none" data-parallax-x="-0.35" aria-hidden="true">
		Estafa · Doble venta · Gravamen · Estafa · Doble venta · Gravamen
	</p>

	<div class="wrap relative">
		<div class="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-end">
			<div>
				<p class="eyebrow" data-reveal>Lo que está en juego</p>
				<h2 class="display h-lg mt-6 text-balance" data-split>
					Un solo papel mal revisado puede costarte <span class="italic text-gold">años de esfuerzo.</span>
				</h2>
			</div>
			<p class="lead lg:justify-self-end" data-reveal>
				Tu casa, tu lote, el anticrético que juntaste con sacrificio. Estas son las trampas más comunes en Bolivia. Toca cada tarjeta para ver
				<span class="text-gold-2">cómo te protege la sesión</span>.
			</p>
		</div>

		<div class="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" data-reveal="stagger">
			{#each risks as r, i}
				<button
					type="button"
					class="flip text-left"
					class:is-flipped={flipped[i]}
					aria-pressed={flipped[i]}
					onclick={() => (flipped[i] = !flipped[i])}
					data-cursor={flipped[i] ? 'Volver' : 'Ver'}
				>
					<span class="inner">
						<span class="face front">
							<span class="flex items-start justify-between">
								<span class="ic grid h-12 w-12 place-items-center rounded-2xl"><Icon name={r.icon} size={24} /></span>
								<span class="font-mono text-xs text-ivory/30">0{i + 1}</span>
							</span>
							<span class="mt-8 block font-display text-2xl leading-tight">{r.title}</span>
							<span class="mt-3 block text-sm leading-relaxed text-ivory/65">{r.how}</span>
							<span class="mt-auto inline-flex items-center gap-2 pt-6 font-mono text-[0.62rem] tracking-[0.2em] text-risk uppercase">
								<Icon name="alert" size={14} /> Riesgo real
							</span>
						</span>
						<span class="face back">
							<span class="grid h-12 w-12 place-items-center rounded-2xl bg-ink/10"><Icon name="shield" size={24} /></span>
							<span class="mt-8 block font-mono text-[0.62rem] tracking-[0.2em] uppercase opacity-70">Cómo te protege la sesión</span>
							<span class="mt-3 block font-display text-[1.45rem] leading-snug">{r.fix}</span>
							<span class="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold">
								<Icon name="check" size={16} stroke={2.2} /> Filtro legal aplicado
							</span>
						</span>
					</span>
				</button>
			{/each}
		</div>
	</div>
</section>

<style>
	.ghost {
		font-size: clamp(5rem, 14vw, 13rem);
		line-height: 1;
		color: transparent;
		-webkit-text-stroke: 1px color-mix(in oklab, var(--color-risk) 22%, transparent);
	}
	.flip {
		perspective: 1400px;
		min-height: 22rem;
		border-radius: 1.5rem;
	}
	.inner {
		position: relative;
		display: block;
		height: 100%;
		min-height: inherit;
		transform-style: preserve-3d;
		transition: transform 0.9s var(--ease-out-expo);
	}
	.flip.is-flipped .inner {
		transform: rotateY(180deg);
	}
	@media (hover: hover) {
		.flip:hover:not(.is-flipped) .inner {
			transform: rotateY(-8deg) rotateX(3deg);
		}
	}
	.face {
		position: absolute;
		inset: 0;
		display: flex;
		flex-direction: column;
		padding: 1.8rem;
		border-radius: 1.5rem;
		backface-visibility: hidden;
		-webkit-backface-visibility: hidden;
	}
	.front {
		border: 1px solid color-mix(in oklab, var(--color-blue-3) 14%, transparent);
		background:
			radial-gradient(120% 80% at 0% 0%, color-mix(in oklab, var(--color-risk) 10%, transparent), transparent 60%),
			linear-gradient(170deg, var(--color-ink-3), var(--color-ink-2));
	}
	.front .ic {
		color: #ff8b77;
		background: color-mix(in oklab, var(--color-risk) 14%, transparent);
	}
	.back {
		transform: rotateY(180deg);
		color: var(--color-ink);
		background: linear-gradient(150deg, var(--color-gold-2), var(--color-gold) 60%, var(--color-amber));
	}
</style>
