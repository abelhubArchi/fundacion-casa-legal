<script lang="ts">
	import { site, waLink } from '#lib/site.ts';
	import { areas } from '#lib/areas.ts';
	import { href } from '#lib/links.ts';
	import { fx } from '#lib/fx.ts';
	import Logo from './Logo.svelte';
	import Icon from './Icon.svelte';

	const year = new Date().getFullYear();
</script>

<footer class="relative overflow-hidden bg-ink pt-24 md:pt-36" use:fx>
	<div class="pointer-events-none absolute -top-40 left-1/2 h-[30rem] w-[60rem] max-w-[200vw] -translate-x-1/2 rounded-full bg-emerald-2/30 blur-[120px]"></div>

	<div class="wrap relative">
		<!-- CTA final -->
		<div class="grid gap-10 border-b border-ivory/10 pb-20 lg:grid-cols-[1.4fr_1fr] lg:items-end">
			<div class="min-w-0">
				<p class="eyebrow mb-6">El primer paso es gratis</p>
				<h2 class="display h-lg" data-split>¿Tienes una duda legal? <em class="gold-text">Escríbenos hoy.</em></h2>
			</div>
			<div class="flex flex-col gap-4 lg:items-end">
				<a href={waLink()} target="_blank" rel="noopener" class="btn btn-gold !px-8 !py-5 text-base" data-magnetic data-cursor="Hablar">
					<Icon name="whatsapp" size={20} /> {site.contact.whatsappDisplay}
				</a>
				<a href="mailto:{site.contact.email}" class="text-ivory/70 underline-offset-4 hover:text-gold hover:underline">{site.contact.email}</a>
			</div>
		</div>

		<!-- Columnas -->
		<div class="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
			<div class="min-w-0">
				<Logo size={48} id="ftr" />
				<p class="mt-6 max-w-sm text-sm text-ivory/60">{site.motto}</p>
				<div class="mt-6 flex gap-2">
					{#each site.socials as s}
						<a href={s.href} target="_blank" rel="noopener" class="rounded-full border border-ivory/15 px-4 py-2 text-xs text-ivory/70 transition-colors hover:border-gold hover:text-gold">{s.label}</a>
					{/each}
				</div>
			</div>

			<nav aria-label="Mapa del sitio" class="min-w-0">
				<p class="mb-5 font-mono text-xs tracking-[0.2em] text-gold uppercase">Mapa del sitio</p>
				<ul class="space-y-2 text-sm text-ivory/70">
					<li><a class="hover:text-gold" href={href('/')}>Inicio</a></li>
					{#each site.nav as n}<li><a class="hover:text-gold" href={href(n.href)}>{n.label}</a></li>{/each}
				</ul>
			</nav>

			<nav aria-label="Áreas" class="min-w-0">
				<p class="mb-5 font-mono text-xs tracking-[0.2em] text-gold uppercase">Áreas</p>
				<ul class="space-y-2 text-sm text-ivory/70">
					{#each areas as a}<li><a class="hover:text-gold" href={href(`/areas/${a.slug}`)}>{a.name}</a></li>{/each}
				</ul>
			</nav>

			<div class="min-w-0">
				<p class="mb-5 font-mono text-xs tracking-[0.2em] text-gold uppercase">Visítanos</p>
				<ul class="space-y-4 text-sm text-ivory/70">
					<li class="flex gap-3"><Icon name="pin" size={18} class="mt-0.5 shrink-0 text-gold" /><a href={site.contact.mapsUrl} target="_blank" rel="noopener" class="hover:text-gold">{site.contact.address}, {site.contact.city}</a></li>
					<li class="flex gap-3"><Icon name="phone" size={18} class="mt-0.5 shrink-0 text-gold" /><a href="tel:{site.contact.phone.replace(/\s/g, '')}" class="hover:text-gold">{site.contact.phone}</a></li>
					<li class="flex gap-3"><Icon name="clock" size={18} class="mt-0.5 shrink-0 text-gold" />{site.contact.hours}</li>
				</ul>
			</div>
		</div>

		<!-- Historia del nombre -->
		<div class="grid gap-6 rounded-3xl border border-gold/20 bg-gradient-to-br from-emerald/50 to-transparent p-8 md:grid-cols-[auto_1fr] md:p-12">
			<p class="display text-3xl italic text-gold md:text-4xl">{site.nameStory.title}</p>
			<p class="text-ivory/75">{site.nameStory.text}</p>
		</div>
	</div>

	<!-- Marca gigante -->
	<div class="relative mt-16 overflow-hidden" aria-hidden="true">
		<p class="display giant select-none text-center whitespace-nowrap" data-parallax="0.25">Casa Legal</p>
	</div>

	<div class="wrap flex flex-col gap-3 border-t border-ivory/10 py-8 text-xs text-ivory/50 md:flex-row md:items-center md:justify-between">
		<p>© {year} {site.name}. Orientación legal gratuita. La información de este sitio es general y no reemplaza una asesoría personalizada.</p>
		<p class="font-mono">Hecho en Bolivia · {site.contact.city}</p>
	</div>
</footer>

<style>
	.giant {
		font-size: clamp(4rem, 19vw, 20rem);
		line-height: 0.8;
		background: linear-gradient(180deg, color-mix(in oklab, var(--color-gold) 55%, transparent), transparent 85%);
		-webkit-background-clip: text;
		background-clip: text;
		color: transparent;
		margin-bottom: -0.12em;
	}
</style>
