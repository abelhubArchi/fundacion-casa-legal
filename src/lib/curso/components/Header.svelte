<script lang="ts">
	import { onMount } from 'svelte';
	import { site, event, departments } from '#lib/curso/site.ts';
	import { scrollToTarget } from '#lib/curso/motion.ts';
	import Logo from './Logo.svelte';
	import Icon from './Icon.svelte';
	import Countdown from './Countdown.svelte';
	import A11yPanel from './A11yPanel.svelte';

	const nav = [
		{ id: 'riesgos', label: 'Riesgos' },
		{ id: 'temario', label: 'Temario' },
		{ id: 'instructor', label: 'Instructor' },
		{ id: 'reservar', label: 'Evento' },
		{ id: 'certificacion', label: 'Certificado' }
	];

	let scrolled = $state(false);
	let active = $state('');
	let open = $state(false);
	let a11y = $state(false);

	onMount(() => {
		const onScroll = () => (scrolled = window.scrollY > 40);
		onScroll();
		window.addEventListener('scroll', onScroll, { passive: true });
		const io = new IntersectionObserver(
			(entries) => entries.forEach((e) => e.isIntersecting && (active = e.target.id)),
			{ rootMargin: '-45% 0px -50% 0px' }
		);
		nav.forEach((n) => {
			const el = document.getElementById(n.id);
			if (el) io.observe(el);
		});
		return () => {
			window.removeEventListener('scroll', onScroll);
			io.disconnect();
		};
	});

	function go(e: MouseEvent, id: string) {
		e.preventDefault();
		open = false;
		scrollToTarget(`#${id}`);
		history.replaceState(null, '', `#${id}`);
	}

	const ribbon = `EN VIVO PARA TODA BOLIVIA • ${event.dateLabel.toUpperCase()} • 20:00 HRS • ${departments.join(' · ').toUpperCase()} • ENTRADA GRATUITA •`;
</script>

<header class="fixed inset-x-0 top-0 z-50">
	<!-- Cinta de anuncio -->
	<div class="ribbon relative overflow-hidden bg-gradient-to-r from-gold-3 via-gold to-amber text-ink">
		<div class="track flex w-max font-mono text-[0.66rem] font-medium tracking-[0.22em] whitespace-nowrap">
			{#each [0, 1] as k}
				<span class="px-6 py-[0.42rem]" aria-hidden={k === 1}>{ribbon}&nbsp;{ribbon}</span>
			{/each}
		</div>
	</div>

	<div class="bar transition-[background-color,backdrop-filter,border-color] duration-500" class:scrolled>
		<div class="wrap flex h-16 items-center justify-between gap-4 md:h-[4.5rem]">
			<a href="#top" onclick={(e) => go(e, 'top')} class="flex min-w-0 items-center gap-3" aria-label="{site.org} · inicio">
				<Logo size={46} />
				<span class="min-w-0 leading-tight">
					<span class="block truncate font-display text-[1.05rem]">{site.org}</span>
					<span class="block truncate font-mono text-[0.6rem] tracking-[0.2em] text-gold uppercase">Derecho Propietario · En vivo</span>
				</span>
			</a>

			<nav class="hidden items-center gap-1 lg:flex" aria-label="Secciones">
				{#each nav as n}
					<a
						href="#{n.id}"
						onclick={(e) => go(e, n.id)}
						class="rounded-full px-3.5 py-2 text-sm text-ivory/70 transition-colors hover:text-ivory"
						class:is-active={active === n.id}>{n.label}</a
					>
				{/each}
			</nav>

			<div class="flex items-center gap-2">
				<span class="hidden text-gold xl:inline-flex"><Countdown variant="mini" /></span>
				<button type="button" class="grid h-10 w-10 place-items-center rounded-full text-ivory/70 hover:text-gold" onclick={() => (a11y = !a11y)} aria-label="Opciones de accesibilidad" aria-expanded={a11y}>
					<Icon name="a11y" size={20} />
				</button>
				<a href="#reservar" onclick={(e) => go(e, 'reservar')} class="btn btn-gold hidden !px-5 !py-2.5 text-sm sm:inline-flex" data-magnetic>
					Reservar gratis
				</a>
				<button
					type="button"
					class="grid h-10 w-10 place-items-center rounded-full border border-ivory/15 lg:hidden"
					onclick={() => (open = !open)}
					aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
					aria-expanded={open}
				>
					<Icon name={open ? 'close' : 'menu'} size={20} />
				</button>
			</div>
		</div>
	</div>

	{#if open}
		<nav class="mobile glass mx-3 mt-2 flex flex-col p-3 lg:hidden" aria-label="Menú">
			{#each nav as n, i}
				<a href="#{n.id}" onclick={(e) => go(e, n.id)} class="flex items-center justify-between rounded-xl px-4 py-3.5 text-lg hover:bg-ivory/5" style="animation-delay:{i * 40}ms">
					<span class="font-display">{n.label}</span><Icon name="arrow" size={18} class="text-gold" />
				</a>
			{/each}
			<a href="#reservar" onclick={(e) => go(e, 'reservar')} class="btn btn-gold mt-2">Reservar mi lugar gratis</a>
		</nav>
	{/if}
</header>

<A11yPanel bind:open={a11y} />

<style>
	.track {
		animation: marquee 60s linear infinite;
	}
	@keyframes marquee {
		to {
			transform: translateX(-50%);
		}
	}
	.bar {
		border-bottom: 1px solid transparent;
	}
	.bar.scrolled {
		background: color-mix(in oklab, var(--color-ink) 78%, transparent);
		backdrop-filter: blur(16px) saturate(1.3);
		-webkit-backdrop-filter: blur(16px) saturate(1.3);
		border-color: color-mix(in oklab, var(--color-blue-3) 10%, transparent);
	}
	.is-active {
		color: var(--color-ivory);
		background: color-mix(in oklab, var(--color-gold) 14%, transparent);
	}
	.mobile a {
		animation: in 0.5s var(--ease-out-expo) both;
	}
	@keyframes in {
		from {
			opacity: 0;
			transform: translateY(-8px);
		}
	}
</style>
