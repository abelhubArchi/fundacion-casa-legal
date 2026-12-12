<script lang="ts">
	import { onMount } from 'svelte';
	import { gsap, prefersReduced } from '#lib/motion.ts';
	import { ui } from '#lib/state.svelte.ts';
	import Logo from './Logo.svelte';

	let el = $state<HTMLDivElement>();
	let counter = $state<HTMLSpanElement>();
	let gone = $state(false);

	onMount(() => {
		const finish = () => {
			ui.ready = true;
			gone = true;
		};
		let seen = false;
		try {
			seen = sessionStorage.getItem('cl-loaded') === '1';
			sessionStorage.setItem('cl-loaded', '1');
		} catch {}

		// si el JS llegó tarde, la cortina ya se retiró sola por CSS: no repetirla
		if (prefersReduced() || seen || performance.now() > 1300) {
			finish();
			return;
		}

		// Entrada breve (≈1,2 s). El CSS la retira solo aunque el JavaScript tarde en cargar.
		el!.style.animation = 'none';
		const obj = { v: 0 };
		const tl = gsap.timeline({ onComplete: finish });
		tl.fromTo(
			el!.querySelector('.logo-mark'),
			{ clipPath: 'inset(100% 0% 0% 0%)', scale: 0.9 },
			{ clipPath: 'inset(0% 0% 0% 0%)', scale: 1, duration: 0.7, ease: 'expo.out' },
			0
		)
			.from(el!.querySelectorAll('.ld-word'), { yPercent: 110, stagger: 0.06, duration: 0.6 }, 0.15)
			.to(obj, { v: 100, duration: 0.8, ease: 'power2.inOut', onUpdate: () => (counter!.textContent = String(Math.round(obj.v)).padStart(3, '0')) }, 0)
			.to(el!.querySelector('.ld-inner'), { y: -30, autoAlpha: 0, duration: 0.35, ease: 'power2.in' }, 0.75)
			.to(el!, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.6, ease: 'expo.inOut' }, 0.9)
			.add(() => (ui.ready = true), 0.95);
		return () => tl.kill();
	});
</script>

<noscript><style>.cl-loader{display:none!important}</style></noscript>

<style>
	/* Seguro: si el JavaScript tarda (celulares, 3G), la cortina se retira sola a los 1,4 s */
	.cl-loader {
		animation: cl-out 0.5s ease 1.4s forwards;
	}
	:global(html.no-loader) .cl-loader {
		display: none;
	}
	@keyframes cl-out {
		to {
			opacity: 0;
			visibility: hidden;
			pointer-events: none;
		}
	}
</style>

{#if !gone}
	<div
		bind:this={el}
		class="cl-loader fixed inset-0 z-[100] grid place-items-center bg-ink"
		style="clip-path: inset(0% 0% 0% 0%)"
		role="status"
		aria-label="Cargando Fundación Casa Legal"
	>
		<div class="ld-inner flex flex-col items-center gap-8 px-6 text-center">
			<Logo size={130} wordmark={false} id="loader" />
			<p class="display overflow-hidden text-4xl md:text-6xl">
				<span class="ld-word inline-block">Casa</span>
				<span class="ld-word inline-block italic gold-text">Legal</span>
			</p>
			<p class="font-mono text-xs tracking-[0.4em] text-mute uppercase">
				Fundación · <span bind:this={counter}>000</span>
			</p>
		</div>
	</div>
{/if}
