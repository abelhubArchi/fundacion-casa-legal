<script lang="ts">
	import { site, event } from '#lib/site.ts';
	import { fx, scaleIn } from '#lib/fx.ts';
	import Journey from '#lib/sections/Journey.svelte';
	import Echo from '#lib/sections/Echo.svelte';
	import { scrollToTarget } from '#lib/motion.ts';
	import Seo from '#lib/components/Seo.svelte';
	import Countdown from '#lib/components/Countdown.svelte';
	import Icon from '#lib/components/Icon.svelte';
	import Hero from '#lib/sections/Hero.svelte';
	import Stakes from '#lib/sections/Stakes.svelte';
	import Syllabus from '#lib/sections/Syllabus.svelte';
	import Contrast from '#lib/sections/Contrast.svelte';
	import SelfCheck from '#lib/sections/SelfCheck.svelte';
	import Instructor from '#lib/sections/Instructor.svelte';
	import Reserve from '#lib/sections/Reserve.svelte';
	import Faq from '#lib/sections/Faq.svelte';
	import Certification from '#lib/sections/Certification.svelte';

	const words = ['Folio Real', 'Saneamiento', 'Anticrético', 'Catastro', 'Herencias', 'Preventas', 'Gravámenes', 'Derechos Reales'];
</script>

<Seo title="{site.courseName} · En vivo con {site.instructor} | {site.org}" />

<Hero />

<!-- Cinta de conceptos -->
<div class="relative overflow-hidden border-y border-ivory/10 bg-ink-2 py-6" aria-hidden="true">
	<div class="words flex w-max gap-10 font-display text-3xl whitespace-nowrap text-ivory/80 italic md:text-5xl">
		{#each [0, 1] as _}
			{#each words as w}
				<span class="flex items-center gap-10">{w}<span class="text-xl text-gold not-italic md:text-2xl">✦</span></span>
			{/each}
		{/each}
	</div>
</div>

<Stakes />
<Journey />
<div use:scaleIn class="origin-top overflow-clip">
	<Syllabus />
</div>
<Contrast />
<Echo />
<SelfCheck />
<Instructor />
<Reserve />
<Faq />
<Certification />

<!-- Cierre -->
<section use:fx class="relative overflow-hidden py-28 text-center md:py-40">
	<div class="blueprint absolute inset-0 opacity-60" aria-hidden="true"></div>
	<div class="glow absolute top-1/2 left-1/2 h-[46rem] w-[46rem] -translate-x-1/2 -translate-y-1/2 rounded-full" aria-hidden="true"></div>
	<div class="wrap relative">
		<p class="eyebrow justify-center" data-reveal>{event.dateLabel} · 20:00 hrs · toda Bolivia</p>
		<h2 class="display h-xl mx-auto mt-8 max-w-[14ch] text-balance" data-split>
			La decisión más barata es la que tomas <span class="italic gold-text">informado.</span>
		</h2>
		<div class="mt-12 flex justify-center" data-reveal><Countdown /></div>
		<div class="mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row" data-reveal>
			<a href="#reservar" onclick={(e) => { e.preventDefault(); scrollToTarget('#reservar'); }} class="btn btn-gold !px-8 !py-4 text-base" data-magnetic>
				Reservar Mi Lugar Gratis
			</a>
			<a href="#certificacion" onclick={(e) => { e.preventDefault(); scrollToTarget('#certificacion'); }} class="btn btn-ghost !py-4">
				<Icon name="award" size={18} /> Examen y Certificación
			</a>
		</div>
	</div>
</section>

<style>
	.words {
		animation: slide 40s linear infinite;
	}
	@keyframes slide {
		to {
			transform: translateX(-50%);
		}
	}
	.glow {
		background: radial-gradient(circle, color-mix(in oklab, var(--color-gold) 16%, transparent), transparent 65%);
	}
</style>
