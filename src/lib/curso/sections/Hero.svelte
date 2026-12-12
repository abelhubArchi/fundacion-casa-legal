<script lang="ts">
	import { onMount } from 'svelte';
	import { asset } from '$app/paths';
	import { site, event } from '#lib/curso/site.ts';
	import { gsap, SplitText, prefersReduced, scrollToTarget } from '#lib/curso/motion.ts';
	import { fx } from '#lib/curso/fx.ts';
	import { START } from '#lib/curso/state.svelte.ts';
	import Countdown from '#lib/curso/components/Countdown.svelte';
	import FolioCard from '#lib/curso/components/FolioCard.svelte';
	import Icon from '#lib/curso/components/Icon.svelte';

	let root: HTMLElement;
	let title: HTMLHeadingElement;
	let localTime = $state('');

	onMount(() => {
		// Si la persona no está en hora de Bolivia, le mostramos su hora local
		const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
		if (new Date(START).getTimezoneOffset() !== 240) {
			localTime = new Intl.DateTimeFormat('es', { weekday: 'long', hour: '2-digit', minute: '2-digit', timeZoneName: 'short' }).format(START) + ` (${tz})`;
		}

		// Luz que sigue al mouse sobre la cuadrícula
		const move = (e: PointerEvent) => {
			const r = root.getBoundingClientRect();
			root.style.setProperty('--sx', `${e.clientX - r.left}px`);
			root.style.setProperty('--sy', `${e.clientY - r.top}px`);
		};
		root.addEventListener('pointermove', move);

		if (prefersReduced()) return () => root.removeEventListener('pointermove', move);

		const split = SplitText.create(title, { type: 'lines', linesClass: 'split-line', mask: 'lines' });
		const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
		tl.from('.h-pill', { y: 20, autoAlpha: 0, duration: 0.9 })
			.from(split.lines, { yPercent: 115, duration: 1.4, stagger: 0.1 }, 0.1)
			.from('.h-sub > *', { y: 24, autoAlpha: 0, duration: 1.1, stagger: 0.08 }, 0.5)
			.from('.h-folio', { y: 60, rotate: 4, autoAlpha: 0, duration: 1.6 }, 0.35)
			.from('.bp path, .bp line, .bp rect, .bp circle', { drawSVG: '0%', duration: 2.6, stagger: 0.03, ease: 'power2.inOut' }, 0);

		// el plano y el folio se alejan al bajar
		gsap.to('.h-bp', { yPercent: 18, ease: 'none', scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: true } });
		gsap.to('.h-folio', { yPercent: -12, ease: 'none', scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: true } });
		gsap.to('.h-copy', { yPercent: 10, autoAlpha: 0.2, ease: 'none', scrollTrigger: { trigger: root, start: 'center center', end: 'bottom top', scrub: true } });

		return () => {
			root.removeEventListener('pointermove', move);
			tl.kill();
			split.revert();
		};
	});

	function go(e: MouseEvent, id: string) {
		e.preventDefault();
		scrollToTarget(`#${id}`);
	}
</script>

<section id="top" bind:this={root} use:fx class="hero relative isolate overflow-hidden pt-36 pb-24 md:pt-44 lg:min-h-[100svh] lg:pb-28">
	<!-- Fondo: cuadrícula de plano + luz del mouse + resplandores -->
	<div class="blueprint absolute inset-0 -z-20" aria-hidden="true"></div>
	<div class="spot blueprint absolute inset-0 -z-20" aria-hidden="true"></div>
	<div class="glow-a absolute -z-10" aria-hidden="true"></div>
	<div class="glow-b absolute -z-10" aria-hidden="true"></div>

	<!-- Capas de profundidad: emblema gigante, columnas de luz y partículas doradas -->
	<div class="emblem pointer-events-none absolute -z-10" data-parallax="0.6" aria-hidden="true">
		<img src={asset('brand/logo-mark-640.webp')} alt="" data-depth="0.12" />
	</div>
	{#each [12, 38, 64, 88] as x, i}
		<span class="beam-col pointer-events-none absolute top-0 -z-10 h-full" style="left:{x}%" data-parallax={0.2 + i * 0.12} aria-hidden="true"></span>
	{/each}
	{#each Array(14) as _, i}
		<span
			class="mote pointer-events-none absolute -z-10 rounded-full"
			style="left:{(i * 37 + 7) % 100}%; top:{(i * 53 + 11) % 90}%; width:{2 + (i % 4)}px; height:{2 + (i % 4)}px; animation-delay:{-i * 0.7}s"
			data-parallax={((i % 5) + 1) * 0.35}
			data-depth={0.3 + (i % 4) * 0.25}
			aria-hidden="true"
		></span>
	{/each}

	<!-- Plano arquitectónico que se dibuja -->
	<svg class="h-bp bp absolute top-24 -right-40 -z-10 w-[60rem] max-w-none opacity-[0.16] lg:-right-10" viewBox="0 0 800 560" fill="none" stroke="#9cc0f5" stroke-width="1.2" aria-hidden="true">
		<rect x="60" y="120" width="520" height="360" />
		<line x1="60" y1="300" x2="330" y2="300" />
		<line x1="330" y1="120" x2="330" y2="480" />
		<line x1="330" y1="360" x2="580" y2="360" />
		<path d="M190 300v-60M190 300a60 60 0 0 1 60 -60" stroke-dasharray="4 4" />
		<path d="M460 360a50 50 0 0 0 -50 50" stroke-dasharray="4 4" />
		<rect x="100" y="150" width="90" height="60" />
		<rect x="380" y="160" width="160" height="150" />
		<line x1="60" y1="520" x2="580" y2="520" />
		<line x1="60" y1="510" x2="60" y2="530" />
		<line x1="580" y1="510" x2="580" y2="530" />
		<path d="M620 120v360M610 120h20M610 480h20" />
		<circle cx="700" cy="90" r="40" />
		<path d="M700 50v80M660 90h80M700 50l-8 16h16z" />
		<path d="M60 120 320 20l260 100" />
	</svg>
	<div class="pointer-events-none absolute top-28 right-[6%] hidden font-mono text-[0.6rem] tracking-[0.3em] text-blue-3/40 uppercase lg:block" aria-hidden="true">
		Plano · Lote 00 · Esc. 1:100
	</div>

	<div class="wrap grid items-center gap-16 lg:grid-cols-[1.25fr_1fr] lg:gap-10">
		<div class="h-copy">
			<p class="h-pill inline-flex max-w-full flex-wrap items-center gap-x-3 gap-y-1 rounded-full border border-gold/35 bg-ink/50 px-4 py-2 font-mono text-[0.64rem] tracking-[0.2em] text-gold-2 uppercase backdrop-blur">
				<span class="relative flex h-2 w-2"><span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-risk opacity-75"></span><span class="relative inline-flex h-2 w-2 rounded-full bg-risk"></span></span>
				En vivo para toda Bolivia <span class="text-gold/50">•</span> {event.dateLabel} <span class="text-gold/50">•</span> 20:00 hrs
			</p>

			<h1 bind:this={title} class="display h-xl mt-7 max-w-[13ch] text-balance">
				Protege lo que te costó <em class="gold-text pr-2 not-italic md:italic">toda una vida.</em>
			</h1>

			<div class="h-sub">
				<p class="mt-6 max-w-[38ch] font-display text-[clamp(1.3rem,2.2vw,1.75rem)] leading-snug text-ivory/90">
					Domina el derecho propietario en Bolivia con <span class="text-gold-2">{site.instructor}</span> y <span class="text-gold-2">{site.org}</span>.
				</p>
				<p class="lead mt-5">
					Comprar, heredar, dar o tomar un anticrético o invertir en un lote no debería ser un salto al vacío. En una sola noche vas a aprender a revisar lo que casi
					nadie revisa —y a detectar la trampa <strong class="font-semibold text-ivory">antes</strong> de entregar un solo boliviano.
				</p>

				<div class="mt-9">
					<p class="mb-3 font-mono text-[0.64rem] tracking-[0.24em] text-mute uppercase">La transmisión empieza en</p>
					<Countdown />
					{#if localTime}
						<p class="mt-3 text-xs text-mute">En tu hora local: <span class="text-ivory/80 capitalize">{localTime}</span></p>
					{/if}
				</div>

				<div class="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
					<a href="#reservar" onclick={(e) => go(e, 'reservar')} class="btn btn-gold !py-4 text-base" data-magnetic data-cursor="Reservar">
						Reservar Mi Lugar Gratis <span class="font-normal opacity-70">(Lunes 21, 20:00)</span>
					</a>
					<a href="#certificacion" onclick={(e) => go(e, 'certificacion')} class="btn btn-ghost !py-4">
						<Icon name="award" size={18} /> Ir al Examen y Certificación
					</a>
				</div>

				<ul class="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ivory/65">
					{#each ['Entrada gratuita', 'En vivo desde tu celular', 'Sin tecnicismos', 'Certificado opcional'] as t}
						<li class="inline-flex items-center gap-2"><Icon name="check" size={16} stroke={2} class="text-gold" />{t}</li>
					{/each}
				</ul>
			</div>
		</div>

		<div class="h-folio relative px-4 sm:px-8" data-depth="0.25">
			<FolioCard />
		</div>
	</div>

	<div class="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ink" aria-hidden="true"></div>
</section>

<style>
	.hero {
		--sx: 70%;
		--sy: 30%;
	}
	.spot {
		filter: brightness(3.2);
		-webkit-mask-image: radial-gradient(260px circle at var(--sx) var(--sy), #000, transparent 70%);
		mask-image: radial-gradient(260px circle at var(--sx) var(--sy), #000, transparent 70%);
	}
	.emblem {
		inset: 0;
		display: grid;
		place-items: center;
		opacity: 0.07;
		mix-blend-mode: screen;
		filter: saturate(0.6) blur(0.5px);
	}
	.emblem img {
		width: min(60rem, 120vw);
		height: auto;
	}
	.beam-col {
		width: 1px;
		background: linear-gradient(180deg, transparent, color-mix(in oklab, var(--color-gold) 30%, transparent) 40%, transparent);
	}
	.mote {
		background: var(--color-gold-2);
		box-shadow: 0 0 10px 2px color-mix(in oklab, var(--color-amber) 60%, transparent);
		animation: twinkle 5s ease-in-out infinite;
	}
	@keyframes twinkle {
		50% {
			opacity: 0.25;
		}
	}
	.glow-a {
		top: -18rem;
		right: -12rem;
		width: 52rem;
		height: 52rem;
		border-radius: 50%;
		background: radial-gradient(circle, color-mix(in oklab, var(--color-amber) 22%, transparent), transparent 62%);
	}
	.glow-b {
		bottom: -24rem;
		left: -20rem;
		width: 60rem;
		height: 60rem;
		border-radius: 50%;
		background: radial-gradient(circle, color-mix(in oklab, var(--color-blue) 45%, transparent), transparent 60%);
	}
</style>
