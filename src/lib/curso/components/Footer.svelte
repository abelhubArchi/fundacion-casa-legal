<script lang="ts">
	import { site, event, waLink } from '#lib/curso/site.ts';
	import Logo from './Logo.svelte';
	import Icon from './Icon.svelte';
	import { onMount } from 'svelte';
	import { asset } from '$app/paths';
	import { gsap, prefersReduced } from '#lib/curso/motion.ts';
	const year = new Date(event.startISO).getFullYear();

	let root: HTMLElement;
	let inner: HTMLDivElement;
	// el pie "emerge" desde abajo, como si estuviera escondido bajo la página
	onMount(() => {
		if (prefersReduced()) return;
		const t = gsap.fromTo(inner, { yPercent: -30, autoAlpha: 0.4 }, { yPercent: 0, autoAlpha: 1, ease: 'none', scrollTrigger: { trigger: root, start: 'top bottom', end: 'top 30%', scrub: true } });
		return () => {
			t.scrollTrigger?.kill();
			t.kill();
		};
	});
</script>

<footer bind:this={root} class="relative overflow-hidden border-t border-ivory/10 bg-ink pt-20 pb-28 md:pb-12">
	<div bind:this={inner}>
	<img class="ft-emblem pointer-events-none absolute top-6 right-[4%] hidden w-[22rem] opacity-[0.08] lg:block" src={asset('brand/logo-fundacion-640.webp')} alt="" aria-hidden="true" />
	<div class="wrap relative z-10">
		<div class="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
			<div>
				<div class="flex items-center gap-4">
					<Logo size={78} />
					<div>
						<p class="font-display text-2xl">{site.org}</p>
						<p class="text-sm text-mute">Derecho cercano, claro y humano para toda Bolivia.</p>
					</div>
				</div>
				<p class="mt-8 max-w-md text-sm text-ivory/60">
					Sesión en vivo “{site.courseName}” con {site.instructor}. {event.dateLabel} · {event.timeLabel}.
				</p>
			</div>
			<div>
				<p class="eyebrow mb-5">Contacto</p>
				<ul class="space-y-3 text-sm text-ivory/75">
					<li><a class="inline-flex items-center gap-2 hover:text-gold" href={waLink('Hola Fundación Casa Legal, tengo una consulta sobre la sesión de Derecho Propietario.')} target="_blank" rel="noopener"><Icon name="whatsapp" size={18} /> WhatsApp {site.contact.phone}</a></li>
					<li><a class="inline-flex items-center gap-2 hover:text-gold" href="mailto:{site.contact.email}"><Icon name="mail" size={18} /> {site.contact.email}</a></li>
				</ul>
			</div>
			<div>
				<p class="eyebrow mb-5">Conoce más</p>
				<ul class="space-y-3 text-sm text-ivory/75">
					<li><a class="inline-flex items-center gap-2 hover:text-gold" href={site.orgUrl}>Fundación Casa Legal <Icon name="arrow-up-right" size={14} /></a></li>
					<li><a class="inline-flex items-center gap-2 hover:text-gold" href={site.instructorUrl}>{site.instructor} <Icon name="arrow-up-right" size={14} /></a></li>
					{#each site.socials as s}
						<li><a class="inline-flex items-center gap-2 hover:text-gold" href={s.href} target="_blank" rel="noopener">{s.label} <Icon name="arrow-up-right" size={14} /></a></li>
					{/each}
				</ul>
			</div>
		</div>
		<div class="hairline my-10"></div>
		<div class="flex flex-col gap-3 text-xs text-ivory/45 md:flex-row md:items-center md:justify-between">
			<p>© {year} {site.org}. Contenido informativo: no reemplaza la asesoría legal sobre tu caso concreto.</p>
			<p>Hora oficial de Bolivia (BOT, UTC−4)</p>
		</div>
	</div>
	<p class="giant pointer-events-none absolute inset-x-0 -bottom-[0.18em] text-center font-display leading-none text-ivory/[0.03] select-none" aria-hidden="true">
		Patrimonio
	</p>
	</div>
</footer>

<style>
	.giant {
		font-size: clamp(5rem, 21vw, 20rem);
		letter-spacing: -0.04em;
	}
</style>
