<script lang="ts">
	/**
	 * Apartado de portada que anuncia el próximo curso en vivo.
	 * Parallax en capas: fecha gigante, emblema, casa en línea dorada y partículas.
	 * Los efectos data-* los activa el `use:fx` que envuelve la portada.
	 */
	import { onMount } from 'svelte';
	import { asset } from '$app/paths';
	import { course } from '#lib/site.ts';
	import Icon from '#lib/components/Icon.svelte';

	const START = new Date(course.startISO).getTime();
	let now = $state(0);
	onMount(() => {
		now = Date.now();
		const t = setInterval(() => (now = Date.now()), 1000);
		return () => clearInterval(t);
	});
	const ms = $derived(Math.max(0, START - (now || START)));
	const live = $derived(now >= START && now < START + 2 * 3600_000);
	const past = $derived(now >= START + 2 * 3600_000);
	const parts = $derived([
		{ v: Math.floor(ms / 86400000), l: 'días' },
		{ v: Math.floor((ms % 86400000) / 3600000), l: 'horas' },
		{ v: Math.floor((ms % 3600000) / 60000), l: 'min' },
		{ v: Math.floor((ms % 60000) / 1000), l: 'seg' }
	]);
</script>

{#if course.show}
	<section id="curso" class="relative overflow-hidden bg-ink py-24 md:py-36" aria-labelledby="curso-t">
		<!-- Capas de fondo con parallax -->
		<p class="big-date pointer-events-none absolute -top-6 left-[-2%] font-display leading-none select-none" data-parallax="0.5" aria-hidden="true">21·12</p>
		{#each Array(10) as _, i}
			<span class="mote pointer-events-none absolute rounded-full" style="left:{(i * 41 + 9) % 100}%; top:{(i * 29 + 13) % 95}%; width:{2 + (i % 3)}px; height:{2 + (i % 3)}px" data-parallax={((i % 4) + 1) * 0.4} aria-hidden="true"></span>
		{/each}

		<div class="wrap relative">
			<div class="card relative overflow-hidden rounded-[2.5rem] p-7 md:p-14" data-reveal>
				<div class="pointer-events-none absolute inset-0 grid place-items-center" aria-hidden="true">
					<img src={asset('brand/logo-mark-640.webp')} srcset="{asset('brand/logo-mark-320.webp')} 320w, {asset('brand/logo-mark-640.webp')} 640w" sizes="(max-width: 767px) 90vw, 40rem" alt="" loading="lazy" decoding="async" class="emblem w-[min(40rem,110%)]" data-parallax="-0.45" />
				</div>
				<svg class="house pointer-events-none absolute -right-10 -bottom-10 w-[28rem] opacity-30 md:opacity-50" viewBox="0 0 300 260" fill="none" stroke="url(#cf-g)" stroke-width="1.3" data-draw aria-hidden="true">
					<defs>
						<linearGradient id="cf-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e8d08f" /><stop offset="1" stop-color="#8f6f2a" /></linearGradient>
					</defs>
					<path d="M20 120 150 20l130 100" />
					<path d="M45 102v138h210V102" />
					<path d="M125 240v-70h50v70" />
					<rect x="70" y="130" width="40" height="34" />
					<rect x="190" y="130" width="40" height="34" />
					<path d="M10 248h280" />
					<path d="M150 20v-12M144 8h12" />
				</svg>

				<div class="relative grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
					<div class="min-w-0">
						<p class="inline-flex flex-wrap items-center gap-3 rounded-full border border-gold/35 bg-ink/40 px-4 py-2 font-mono text-[0.64rem] tracking-[0.22em] text-gold-2 uppercase">
							<span class="relative flex h-2 w-2"><span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#e0644f] opacity-75"></span><span class="relative inline-flex h-2 w-2 rounded-full bg-[#e0644f]"></span></span>
							Próximo curso en vivo · gratis
						</p>
						<h2 id="curso-t" class="display h-lg mt-7 text-balance" data-split>
							{course.title}: <em class="text-gold">{course.tagline.toLowerCase()}</em>
						</h2>
						<p class="lead mt-6">
							Una sesión en vivo para toda Bolivia con <strong class="text-ivory">{course.instructor}</strong>: cómo comprar, vender, heredar o dar en anticrético sin caer en
							estafas, doble venta ni gravámenes ocultos.
						</p>
						<ul class="mt-8 grid gap-2 sm:grid-cols-2" data-reveal="stagger">
							{#each course.topics as t}
								<li class="flex items-center gap-3 text-sm text-ivory/80"><span class="h-1.5 w-1.5 rounded-full bg-gold"></span>{t}</li>
							{/each}
						</ul>
					</div>

					<div class="ticket relative rounded-[2rem] p-6 md:p-8" data-tilt>
						<div class="flex items-end gap-5">
							<span class="font-display text-[5.5rem] leading-[0.8] gold-text">21</span>
							<span class="pb-1 text-sm leading-snug text-ivory/80">
								<span class="block font-mono text-[0.62rem] tracking-[0.24em] text-gold uppercase">Diciembre · lunes</span>
								{course.timeLabel}
							</span>
						</div>
						<div class="hairline my-6"></div>
						{#if live}
							<p class="font-mono text-sm tracking-[0.2em] text-[#ff8b77]">● EN VIVO AHORA</p>
						{:else if past}
							<p class="text-sm text-ivory/75">La sesión ya se realizó. Aún puedes rendir el examen y solicitar tu certificado.</p>
						{:else}
							<div class="grid grid-cols-4 gap-2 text-center" role="timer" aria-label="Faltan {parts[0].v} días y {parts[1].v} horas">
								{#each parts as p}
									<div class="rounded-xl border border-gold/20 bg-ink/50 py-3">
										<span class="block font-display text-3xl tabular-nums">{String(p.v).padStart(2, '0')}</span>
										<span class="font-mono text-[0.55rem] tracking-[0.2em] text-mute uppercase">{p.l}</span>
									</div>
								{/each}
							</div>
						{/if}
						<a href={course.url} data-sveltekit-reload class="btn btn-gold mt-6 w-full !py-4" data-magnetic data-cursor="Ver">
							{past ? 'Ir al examen y certificado' : 'Reservar mi lugar gratis'} <Icon name="arrow" size={18} />
						</a>
						<p class="mt-4 flex items-center justify-center gap-2 text-center text-xs text-mute">
							<Icon name="spark" size={14} /> {course.certificate}
						</p>
					</div>
				</div>
			</div>
		</div>
	</section>
{/if}

<style>
	.big-date {
		font-size: clamp(9rem, 30vw, 28rem);
		color: transparent;
		-webkit-text-stroke: 1px color-mix(in oklab, var(--color-gold) 16%, transparent);
		letter-spacing: -0.04em;
	}
	.emblem {
		opacity: 0.09;
		filter: saturate(0.7);
	}
	.mote {
		background: var(--color-gold-2);
		box-shadow: 0 0 10px 2px color-mix(in oklab, var(--color-gold) 55%, transparent);
		opacity: 0.7;
	}
	.card {
		background:
			radial-gradient(80% 90% at 0% 0%, color-mix(in oklab, #1f4f94 35%, transparent), transparent 60%),
			radial-gradient(70% 80% at 100% 100%, color-mix(in oklab, var(--color-gold) 16%, transparent), transparent 60%),
			linear-gradient(150deg, #0b1a30, var(--color-emerald) 140%);
		border: 1px solid color-mix(in oklab, var(--color-gold) 25%, transparent);
		box-shadow: 0 60px 120px -60px rgb(0 0 0 / 0.9);
	}
	.ticket {
		background: color-mix(in oklab, var(--color-ink) 55%, transparent);
		border: 1px solid color-mix(in oklab, var(--color-gold) 28%, transparent);
		backdrop-filter: blur(12px);
		-webkit-backdrop-filter: blur(12px);
	}
</style>
