<script lang="ts">
	import { onMount } from 'svelte';
	import { site, waLink, course } from '#lib/site.ts';
	import { href } from '#lib/links.ts';
	import { gsap, ScrollTrigger, SplitText, MQ, prefersReduced } from '#lib/motion.ts';
	import { ui } from '#lib/state.svelte.ts';
	import HeroScene from '#lib/components/HeroScene.svelte';
	import Icon from '#lib/components/Icon.svelte';

	let section: HTMLElement;
	let title: HTMLHeadingElement;
	let progress = $state(0);
	let intro: gsap.core.Timeline | null = null;
	let played = false;

	onMount(() => {
		if (prefersReduced()) return;
		// Si el JavaScript llegó tarde (celular lento), el texto ya está a la vista: no se oculta para animarlo de nuevo
		const late = performance.now() > 2500;
		let split: ReturnType<typeof SplitText.create> | null = null;
		if (!late) {
			split = SplitText.create(title.querySelectorAll('.h-line'), { type: 'chars', charsClass: 'h-char' });
			const fades = section.querySelectorAll('.h-fade');
			gsap.set(split.chars, { yPercent: 115, rotate: 6 });
			gsap.set(fades, { autoAlpha: 0, y: 24 });

			intro = gsap
				.timeline({ paused: true })
				.to(split.chars, { yPercent: 0, rotate: 0, duration: 1.4, stagger: 0.022, ease: 'expo.out' })
				.to(fades, { autoAlpha: 1, y: 0, duration: 1.1, stagger: 0.1 }, 0.5)
				.fromTo(
					section.querySelector('.h-motto'),
					{ scrambleText: { text: ' ' } },
					{ scrambleText: { text: site.motto, chars: 'abcdefghijklmnñopqrstuvwxyz', speed: 0.6 }, duration: 2, ease: 'none' },
					0.9
				);
		}

		const mm = gsap.matchMedia();
		mm.add(MQ.motion, () => {
			ScrollTrigger.create({
				trigger: section,
				start: 'top top',
				end: 'bottom top',
				scrub: true,
				onUpdate: (s) => (progress = s.progress)
			});
			gsap.to(section.querySelector('.h-copy'), {
				yPercent: -18,
				autoAlpha: 0.2,
				ease: 'none',
				scrollTrigger: { trigger: section, start: 'top top', end: 'bottom top', scrub: true }
			});
		});

		if (ui.ready) play();
		return () => {
			intro?.kill();
			mm.revert();
			split?.revert();
		};
	});

	function play() {
		if (played || !intro) return;
		played = true;
		intro.play();
	}

	$effect(() => {
		if (ui.ready) play();
	});
</script>

<section bind:this={section} class="grain relative flex min-h-[100svh] items-end overflow-hidden bg-ink pt-28 pb-14 md:items-center md:pb-24">
	<!-- Fondo -->
	<div class="pointer-events-none absolute inset-0" aria-hidden="true">
		<div class="absolute top-[-20%] right-[-10%] h-[80vh] w-[80vh] rounded-full bg-emerald-2/40 blur-[140px]"></div>
		<div class="absolute bottom-[-30%] left-[-10%] h-[60vh] w-[60vh] rounded-full bg-gold/10 blur-[120px]"></div>
	</div>
	<div class="absolute inset-0 translate-y-[18%] opacity-45 md:left-[30%] md:translate-y-0 md:opacity-100">
		<HeroScene {progress} />
	</div>
	<div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent md:bg-gradient-to-r md:from-ink md:via-ink/50 md:to-transparent" aria-hidden="true"></div>

	<div class="wrap h-copy relative z-10">
		{#if course.show}
			<a href="#curso" class="h-fade group mb-7 flex w-fit max-w-full items-center gap-3 rounded-full border border-gold/35 bg-ink/50 py-1.5 pr-4 pl-1.5 text-sm backdrop-blur transition-colors hover:border-gold">
				<span class="rounded-full bg-gold px-2.5 py-1 font-mono text-[0.6rem] tracking-[0.18em] text-ink uppercase">Nuevo</span>
				<span class="truncate text-ivory/85">Curso en vivo · {course.dateLabel}, 20:00</span>
				<Icon name="arrow" size={16} class="shrink-0 text-gold transition-transform group-hover:translate-x-1" />
			</a>
		{/if}
		<p class="eyebrow h-fade mb-8">Fundación · Asesoría legal gratuita · Bolivia</p>
		<h1 bind:this={title} class="display h-xl max-w-[14ch]" aria-label={site.slogan.join(' ')}>
			{#each site.slogan as line, i}
				<span class="h-line block overflow-hidden pb-[0.06em]" aria-hidden="true">
					{#if i === 2}<em class="gold-text pr-2">{line}</em>{:else}{line}{/if}
				</span>
			{/each}
		</h1>
		<p class="lead h-fade mt-8">{site.subtitle}</p>
		<div class="h-fade mt-10 flex flex-wrap gap-3">
			<a href={waLink()} target="_blank" rel="noopener" class="btn btn-gold" data-magnetic data-cursor="Gratis">
				<Icon name="whatsapp" size={18} /> Pedir asesoría gratis
			</a>
			<a href={href('/orientador')} class="btn btn-ghost" data-magnetic>
				<Icon name="compass" size={18} /> Orientador en 1 minuto
			</a>
		</div>

		<div class="h-fade mt-16 flex flex-col gap-4 border-t border-ivory/10 pt-6 md:flex-row md:items-center md:justify-between">
			<p class="h-motto min-h-[1.5em] font-mono text-xs tracking-wider text-ivory/60">{site.motto}</p>
			<p class="hidden items-center gap-3 font-mono text-[0.7rem] tracking-[0.25em] text-gold uppercase md:flex">
				<span class="scroll-line"></span> Desliza
			</p>
		</div>
	</div>
</section>

<style>
	.scroll-line {
		width: 1px;
		height: 2.5rem;
		background: linear-gradient(var(--color-gold), transparent);
		animation: drip 2s ease-in-out infinite;
		transform-origin: top;
	}
	@keyframes drip {
		0% {
			transform: scaleY(0);
		}
		50% {
			transform: scaleY(1);
		}
		100% {
			transform: scaleY(1);
			opacity: 0;
		}
	}
	:global(.h-char) {
		display: inline-block;
	}
	:global(em.gold-text .h-char) {
		background-image: inherit;
		-webkit-background-clip: text;
		background-clip: text;
		color: transparent;
	}
</style>
