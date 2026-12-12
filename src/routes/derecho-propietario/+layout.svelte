<script lang="ts">
	import '#lib/curso/app.css';
	import { onMount, type Snippet } from 'svelte';
	import { gsap, ScrollTrigger, startLenis, scrollToTarget } from '#lib/curso/motion.ts';
	import { clock, phaseAt } from '#lib/curso/state.svelte.ts';
	import { waLink } from '#lib/curso/site.ts';
	import Header from '#lib/curso/components/Header.svelte';
	import Footer from '#lib/curso/components/Footer.svelte';
	import Cursor from '#lib/curso/components/Cursor.svelte';
	import Countdown from '#lib/curso/components/Countdown.svelte';
	import Icon from '#lib/curso/components/Icon.svelte';

	let { children }: { children: Snippet } = $props();
	let progress: HTMLDivElement;
	let showBar = $state(false);
	const phase = $derived(phaseAt(clock.now));

	onMount(() => {
		// reloj compartido para todos los contadores
		clock.now = Date.now();
		const tick = setInterval(() => (clock.now = Date.now()), 1000);

		startLenis();
		const st = ScrollTrigger.create({
			start: 0,
			end: 'max',
			onUpdate: (self) => {
				gsap.set(progress, { scaleX: self.progress });
				// barra fija inferior: aparece tras el hero y se oculta en la zona de reserva/certificación
				const y = window.scrollY;
				const hide = ['reservar', 'certificacion'].some((id) => {
					const r = document.getElementById(id)?.getBoundingClientRect();
					return r ? r.top < window.innerHeight * 0.85 && r.bottom > 0 : false;
				});
				showBar = y > window.innerHeight * 0.8 && !hide;
			}
		});
		return () => {
			clearInterval(tick);
			st.kill();
		};
	});

	function go(e: MouseEvent, id: string) {
		e.preventDefault();
		scrollToTarget(`#${id}`);
	}
</script>

<svelte:head>
	<meta name="theme-color" content="#050d1a" />
	<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..800;1,9..144,300..700&family=Pinyon+Script&display=swap" rel="stylesheet" />
</svelte:head>

<Cursor />
<Header />

<div bind:this={progress} class="fixed top-0 left-0 z-[60] h-[2px] w-full origin-left scale-x-0 bg-gradient-to-r from-blue-2 via-gold-2 to-amber" aria-hidden="true"></div>

<main id="main">
	{@render children()}
</main>

<Footer />

<!-- Barra de conversión fija (celular y escritorio) -->
<div class="sticky-cta fixed inset-x-0 bottom-0 z-40 p-3 md:right-auto md:bottom-6 md:left-1/2 md:p-0" class:show={showBar} aria-hidden={!showBar}>
	<div class="glass flex items-center gap-3 !rounded-full p-1.5 pl-5 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.8)]">
		<div class="min-w-0 flex-1 leading-tight">
			<p class="truncate font-mono text-[0.62rem] tracking-[0.2em] text-mute uppercase">
				{phase === 'live' ? 'Transmitiendo ahora' : phase === 'after' ? 'Certificación abierta' : 'Lunes 21 · 20:00'}
			</p>
			<p class="truncate text-sm text-gold"><Countdown variant="mini" /></p>
		</div>
		<a href={phase === 'after' ? '#certificacion' : '#reservar'} onclick={(e) => go(e, phase === 'after' ? 'certificacion' : 'reservar')} class="btn btn-gold !px-5 !py-3 text-sm" tabindex={showBar ? 0 : -1}>
			{phase === 'after' ? 'Rendir examen' : 'Reservar gratis'}
		</a>
		<a href={waLink()} target="_blank" rel="noopener" class="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-safe/90 text-ink" aria-label="Reservar por WhatsApp" tabindex={showBar ? 0 : -1}>
			<Icon name="whatsapp" size={22} />
		</a>
	</div>
</div>

<style>
	.sticky-cta {
		transform: translateY(130%);
		transition: transform 0.7s var(--ease-out-expo);
		pointer-events: none;
	}
	@media (min-width: 768px) {
		.sticky-cta {
			width: min(30rem, calc(100vw - 2rem));
			transform: translate(-50%, 160%);
		}
		.sticky-cta.show {
			transform: translate(-50%, 0) !important;
		}
	}
	.sticky-cta.show {
		transform: none;
		pointer-events: auto;
	}
</style>
