<script lang="ts">
	import { tick } from 'svelte';
	import { glossary, rightsCards } from '#lib/derechos.ts';
	import { areas } from '#lib/areas.ts';
	import { href } from '#lib/links.ts';
	import { fx } from '#lib/fx.ts';
	import { Flip, ScrollTrigger, prefersReduced } from '#lib/motion.ts';
	import Seo from '#lib/components/Seo.svelte';
	import PageHero from '#lib/components/PageHero.svelte';
	import Icon from '#lib/components/Icon.svelte';
	import Marquee from '#lib/sections/Marquee.svelte';

	let q = $state('');
	let area = $state('');
	let list: HTMLDivElement;
	let flipped = $state<Record<number, boolean>>({});

	const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
	const terms = $derived(
		glossary
			.filter((t) => (!area || t.area === area) && (!q || norm(t.term + ' ' + t.def).includes(norm(q))))
			.sort((a, b) => a.term.localeCompare(b.term, 'es'))
	);
	const areaName = (slug: string) => areas.find((a) => a.slug === slug)?.name ?? slug;

	async function setArea(v: string) {
		const state = Flip.getState(list.querySelectorAll('.term'));
		area = v;
		await tick();
		if (!prefersReduced()) Flip.from(state, { onComplete: () => ScrollTrigger.refresh(), duration: 0.6, ease: 'expo.out', absolute: true, onEnter: (e) => e.forEach((x) => x.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 400 })) });
	}

	const termLd = {
		'@context': 'https://schema.org',
		'@type': 'DefinedTermSet',
		name: 'Glosario legal en lenguaje claro — Fundación Casa Legal',
		hasDefinedTerm: glossary.map((t) => ({ '@type': 'DefinedTerm', name: t.term, description: t.def }))
	};
</script>

<Seo title="Derechos en claro — glosario legal" description="Glosario legal en lenguaje claro y derechos básicos que toda persona en Bolivia debería conocer. Por la Fundación Casa Legal." path="/derechos/" jsonld={[termLd]} />

<div use:fx>
	<PageHero
		eyebrow="Biblioteca abierta"
		title={'La ley, <em class="gold-text">sin jerga.</em>'}
		lead="Palabras que escucharás en un juzgado, una notaría o una oficina pública, explicadas como se las explicarías a tu familia."
	/>

	<!-- Derechos básicos: tarjetas que giran -->
	<section class="on-light py-24 md:py-32">
		<div class="wrap">
			<div class="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
				<div class="min-w-0">
					<p class="eyebrow mb-6">Seis derechos para llevar en el bolsillo</p>
					<h2 class="display h-md" data-split>Toca una tarjeta para <em class="italic text-emerald-2">darle la vuelta.</em></h2>
				</div>
			</div>
			<div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" data-reveal="stagger">
				{#each rightsCards as r, i}
					<button
						type="button"
						class="flip-card relative h-64 min-w-0 text-left [perspective:1200px]"
						aria-pressed={!!flipped[i]}
						onclick={() => (flipped[i] = !flipped[i])}
						data-cursor="Girar"
					>
						<span class="flip-inner absolute inset-0 block transition-transform duration-700 [transform-style:preserve-3d]" class:is-flipped={flipped[i]}>
							<span class="absolute inset-0 flex flex-col justify-between rounded-[1.5rem] bg-ink p-8 text-ivory [backface-visibility:hidden]">
								<span class="font-mono text-xs text-gold">DERECHO 0{i + 1}</span>
								<span class="display text-4xl">{r.title}</span>
								<span class="flex items-center gap-2 text-sm text-ivory/50"><Icon name="plus" size={14} /> Ver más</span>
							</span>
							<span class="absolute inset-0 flex items-center rounded-[1.5rem] bg-emerald p-8 text-lg text-ivory [backface-visibility:hidden] [transform:rotateY(180deg)]">
								{r.text}
							</span>
						</span>
					</button>
				{/each}
			</div>
		</div>
	</section>

	<Marquee tone="gold" items={['Anticrético', 'Asistencia familiar', 'Folio real', 'Finiquito', 'Querella', 'Poder notarial']} />

	<!-- Glosario -->
	<section class="bg-ink py-24 md:py-32">
		<div class="wrap">
			<div class="mb-12 grid gap-8 lg:grid-cols-2 lg:items-end">
				<div class="min-w-0">
					<p class="eyebrow mb-6">Glosario</p>
					<h2 class="display h-md" data-split>{glossary.length} términos, <span class="gold-text">cero tecnicismos.</span></h2>
				</div>
				<label class="relative block min-w-0">
					<span class="sr-only">Buscar término</span>
					<Icon name="search" size={18} class="absolute top-1/2 left-0 -translate-y-1/2 text-gold" />
					<input class="field !pl-8" type="search" placeholder="Buscar una palabra…" bind:value={q} />
				</label>
			</div>
			<div class="mb-10 flex flex-wrap gap-2" role="group" aria-label="Filtrar por área">
				<button type="button" class="chip" class:on={!area} onclick={() => setArea('')}>Todas</button>
				{#each areas as a}
					<button type="button" class="chip" class:on={area === a.slug} onclick={() => setArea(a.slug)}>{a.name}</button>
				{/each}
			</div>

			<div bind:this={list} class="grid gap-x-10 md:grid-cols-2">
				{#each terms as t (t.term)}
					<dl class="term min-w-0 border-t border-ivory/10 py-6" data-flip-id={t.term}>
						<dt class="flex items-baseline justify-between gap-4">
							<span class="display text-3xl">{t.term}</span>
							<a href={href(`/areas/${t.area}`)} class="shrink-0 font-mono text-[10px] tracking-widest text-gold uppercase hover:underline">{areaName(t.area)}</a>
						</dt>
						<dd class="mt-2 text-ivory/70">{t.def}</dd>
					</dl>
				{/each}
			</div>
			{#if !terms.length}<p class="py-10 text-ivory/60">Sin resultados. ¿Quieres que lo expliquemos? Escríbenos.</p>{/if}
			<p class="mt-12 text-sm text-ivory/45">Contenido divulgativo y general. Para tu caso concreto, consulta con la fundación.</p>
		</div>
	</section>
</div>

<style>
	.is-flipped {
		transform: rotateY(180deg);
	}
	.chip {
		border-radius: 999px;
		border: 1px solid color-mix(in oklab, var(--color-ivory) 18%, transparent);
		padding: 0.5rem 1rem;
		font-size: 0.85rem;
		color: color-mix(in oklab, var(--color-ivory) 75%, transparent);
		transition: all 0.3s;
	}
	.chip:hover {
		border-color: var(--color-gold);
	}
	.chip.on {
		background: var(--color-gold);
		border-color: var(--color-gold);
		color: var(--color-ink);
	}
</style>
