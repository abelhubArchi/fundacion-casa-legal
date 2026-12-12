<script lang="ts">
	import { onMount } from 'svelte';
	import { modules } from '#lib/curso/site.ts';
	import { fx } from '#lib/curso/fx.ts';
	import { gsap, ScrollTrigger, MQ, prefersReduced, scrollToTarget } from '#lib/curso/motion.ts';
	import Icon from '#lib/curso/components/Icon.svelte';

	let root: HTMLElement;
	let active = $state(0);

	onMount(() => {
		const cards = Array.from(root.querySelectorAll<HTMLElement>('.mod'));
		const triggers = cards.map((el, i) =>
			ScrollTrigger.create({ trigger: el, start: 'top 55%', end: 'bottom 55%', onToggle: (s) => s.isActive && (active = i) })
		);
		if (prefersReduced()) return () => triggers.forEach((t) => t.kill());

		const mm = gsap.matchMedia();
		mm.add(MQ.desktop, () => {
			cards.forEach((el) => {
				gsap.fromTo(
					el.querySelector('.num'),
					{ yPercent: 30 },
					{ yPercent: -30, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } }
				);
			});
		});
		return () => {
			triggers.forEach((t) => t.kill());
			mm.revert();
		};
	});
</script>

<section id="temario" bind:this={root} use:fx class="on-light relative py-28 md:py-40">
	<div class="wrap grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
		<div class="lg:sticky lg:top-32 lg:self-start">
			<p class="eyebrow" data-reveal>¿De qué trata esta formación?</p>
			<h2 class="display h-lg mt-6 text-balance" data-split>
				Cinco ejes prácticos. <span class="italic text-gold-3">Cero tecnicismos.</span>
			</h2>
			<p class="lead mt-6" data-reveal>
				Cada eje responde a un problema real que vive la gente en Bolivia al comprar, vender, heredar o invertir. Sales de la sesión sabiendo
				<strong class="font-semibold text-ink">qué revisar, en qué orden y por qué</strong>.
			</p>

			<ol class="mt-10 hidden space-y-1 lg:block" aria-label="Índice del temario">
				{#each modules as m, i}
					<li>
						<button
							type="button"
							class="idx flex w-full items-center gap-4 rounded-xl px-3 py-2.5 text-left text-sm transition-colors"
							class:on={active === i}
							onclick={() => scrollToTarget(`#mod-${i}`)}
						>
							<span class="font-mono text-xs">{m.n}</span>
							<span class="truncate">{m.title}</span>
						</button>
					</li>
				{/each}
			</ol>
			<div class="mt-6 hidden h-1 overflow-hidden rounded-full bg-ink/10 lg:block" aria-hidden="true">
				<div class="h-full rounded-full bg-gradient-to-r from-gold-3 to-amber transition-[width] duration-700" style="width:{((active + 1) / modules.length) * 100}%"></div>
			</div>
		</div>

		<div class="space-y-6">
			{#each modules as m, i}
				<article id="mod-{i}" class="mod paper-card relative overflow-hidden p-7 md:p-10" class:on={active === i} data-reveal>
					<span class="num pointer-events-none absolute -top-6 right-4 font-display leading-none select-none" aria-hidden="true">{m.n}</span>
					<p class="font-mono text-xs tracking-[0.2em] text-gold-3 uppercase">Eje {m.n}</p>
					<h3 class="mt-4 max-w-[24ch] font-display text-[clamp(1.6rem,2.6vw,2.25rem)] leading-[1.1] text-balance">{m.title}</h3>

					<div class="mt-8 grid gap-6 md:grid-cols-2">
						<div>
							<p class="mb-2 inline-flex items-center gap-2 font-mono text-[0.62rem] tracking-[0.2em] text-ink/50 uppercase"><Icon name="book" size={15} /> Qué aprenderás</p>
							<p class="text-[0.98rem] leading-relaxed text-ink/80">{m.learn}</p>
						</div>
						<div class="rounded-2xl bg-ink p-5 text-ivory">
							<p class="mb-2 inline-flex items-center gap-2 font-mono text-[0.62rem] tracking-[0.2em] text-gold uppercase"><Icon name="shield" size={15} /> Qué problema resuelve</p>
							<p class="text-[0.98rem] leading-relaxed text-ivory/85">{m.solves}</p>
						</div>
					</div>
					<ul class="mt-6 flex flex-wrap gap-2">
						{#each m.tags as t}<li class="chip text-ink/60">{t}</li>{/each}
					</ul>
				</article>
			{/each}
		</div>
	</div>
</section>

<style>
	.idx {
		color: color-mix(in oklab, var(--color-ink) 50%, transparent);
	}
	.idx:hover {
		color: var(--color-ink);
	}
	.idx.on {
		background: var(--color-ink);
		color: var(--color-ivory);
	}
	.idx.on span:first-child {
		color: var(--color-gold);
	}
	.num {
		font-size: clamp(7rem, 14vw, 12rem);
		color: transparent;
		-webkit-text-stroke: 1.5px color-mix(in oklab, var(--color-gold) 45%, transparent);
		transition: -webkit-text-stroke-color 0.6s;
	}
	.mod {
		transition:
			box-shadow 0.6s,
			border-color 0.6s;
	}
	.mod.on {
		border-color: color-mix(in oklab, var(--color-gold) 55%, transparent);
		box-shadow: 0 40px 80px -45px color-mix(in oklab, var(--color-gold-3) 70%, transparent);
	}
	.mod.on .num {
		-webkit-text-stroke-color: var(--color-gold);
	}
</style>
