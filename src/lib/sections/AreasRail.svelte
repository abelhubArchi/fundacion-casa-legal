<script lang="ts">
	import { onMount, flushSync } from 'svelte';
	import { areas } from '#lib/areas.ts';
	import { href } from '#lib/links.ts';
	import { gsap, MQ } from '#lib/motion.ts';
	import Icon from '#lib/components/Icon.svelte';

	let section: HTMLElement;
	let track: HTMLDivElement;
	let bar: HTMLDivElement;
	let pinned = $state(false);

	onMount(() => {
		const mm = gsap.matchMedia();
		mm.add(`${MQ.desktop} and ${MQ.motion}`, () => {
			flushSync(() => (pinned = true));
			return setup();
		});
		return () => mm.revert();
	});

	function setup() {
		{
			const dist = () => track.scrollWidth - window.innerWidth;
			const tween = gsap.to(track, {
				x: () => -dist(),
				ease: 'none',
				scrollTrigger: {
					trigger: section,
					start: 'top top',
					end: () => `+=${dist()}`,
					pin: true,
					scrub: 0.8,
					invalidateOnRefresh: true,
					onUpdate: (s) => gsap.set(bar, { scaleX: s.progress })
				}
			});
			// parallax interno de cada tarjeta mientras se desplaza
			track.querySelectorAll<HTMLElement>('.rail-icon').forEach((el) => {
				gsap.fromTo(
					el,
					{ x: 60, rotate: -12 },
					{
						x: -60,
						rotate: 12,
						ease: 'none',
						scrollTrigger: { trigger: el.closest('article'), containerAnimation: tween, start: 'left right', end: 'right left', scrub: true }
					}
				);
			});
		}
		return () => (pinned = false);
	}
</script>

<section bind:this={section} class="on-green relative overflow-hidden" class:is-pinned={pinned} aria-labelledby="areas-t">
	<div class="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,color-mix(in_oklab,var(--color-gold)_14%,transparent),transparent_55%)]" aria-hidden="true"></div>

	<div bind:this={track} class="track relative flex flex-col gap-6 px-[var(--gutter)] py-24">
		<div class="intro flex min-w-0 shrink-0 flex-col justify-center">
			<p class="eyebrow mb-6">Áreas de asesoría</p>
			<h2 id="areas-t" class="display h-lg">Ocho puertas, <em class="gold-text">una sola casa.</em></h2>
			<p class="lead mt-6">Orientamos en las ramas del derecho que más afectan la vida diaria de las familias bolivianas.</p>
			<a href={href('/areas')} class="btn btn-ghost mt-8 w-fit" data-magnetic>Ver todas las áreas <Icon name="arrow" size={18} /></a>
		</div>

		<div class="cards grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
			{#each areas as a}
				<article class="rail-card group relative min-w-0 shrink-0 overflow-hidden rounded-[1.75rem] border border-ivory/15 bg-ink/30 p-7 backdrop-blur-sm" data-tilt>
					<div class="flex items-start justify-between">
						<span class="font-mono text-xs tracking-[0.25em] text-gold">{a.n} / 08</span>
						<span class="rounded-full border border-ivory/20 px-3 py-1 text-[0.7rem] text-ivory/70">{a.group}</span>
					</div>
					<div class="rail-icon my-6 text-gold md:my-10">
						<Icon name={a.icon} size={88} stroke={0.9} />
					</div>
					<h3 class="display text-4xl">{a.name}</h3>
					<p class="mt-3 text-ivory/70">{a.short}</p>
					<a href={href(`/areas/${a.slug}`)} class="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-gold after:absolute after:inset-0" data-cursor="Abrir">
						Conocer más <Icon name="arrow-up-right" size={16} />
					</a>
					<div class="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 [background:radial-gradient(circle_at_var(--mx,50%)_var(--my,50%),color-mix(in_oklab,var(--color-gold)_18%,transparent),transparent_55%)]"></div>
				</article>
			{/each}
		</div>
		{#if pinned}<div class="w-[10vw] shrink-0"></div>{/if}
	</div>

	<div class="bar absolute right-[var(--gutter)] bottom-8 left-[var(--gutter)] hidden h-px bg-ivory/15" aria-hidden="true">
		<div bind:this={bar} class="h-full origin-left scale-x-0 bg-gold"></div>
	</div>
</section>

<style>
	.is-pinned {
		height: 100vh;
	}
	.is-pinned .track {
		flex-direction: row;
		align-items: center;
		width: max-content;
		height: 100%;
		gap: 2rem;
		padding-block: 0;
	}
	.is-pinned .intro {
		width: 36rem;
		padding-right: 3rem;
	}
	.is-pinned .cards {
		display: contents;
	}
	.is-pinned .rail-card {
		display: flex;
		flex-direction: column;
		width: 25rem;
		height: 68vh;
		padding: 2.25rem;
	}
	.is-pinned .rail-icon {
		margin-block: auto;
	}
	.is-pinned .bar {
		display: block;
	}
</style>
