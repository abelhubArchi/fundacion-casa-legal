<script lang="ts">
	import { asset } from '$app/paths';
	import { site, instructor, foundation } from '#lib/curso/site.ts';
	import { fx } from '#lib/curso/fx.ts';
	import Icon from '#lib/curso/components/Icon.svelte';
	import Seal from '#lib/curso/components/Seal.svelte';
</script>

<section id="instructor" use:fx class="relative overflow-hidden py-28 md:py-40">
	<p class="ghost pointer-events-none absolute top-1/2 left-0 -translate-y-1/2 font-display whitespace-nowrap select-none" data-parallax-x="0.3" aria-hidden="true">
		Autoridad · Claridad · Autoridad · Claridad
	</p>

	<div class="wrap relative grid gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
		<!-- Retrato -->
		<div class="relative mx-auto w-full max-w-md" data-reveal>
			<div class="frame relative aspect-[4/5] overflow-hidden rounded-[2rem]" data-tilt>
				{#if instructor.portrait}
					<img src={instructor.portrait} alt="Retrato de {site.instructorFull}" class="h-full w-full object-cover" data-zoom="1.15" loading="lazy" />
				{:else}
					<div class="grid h-full w-full place-items-center">
						<div class="text-center">
							<p class="font-display text-[8rem] leading-none italic gold-text">HQ</p>
							<p class="mt-4 font-mono text-[0.6rem] tracking-[0.3em] text-ivory/40 uppercase">Retrato · REEMPLAZAR</p>
						</div>
					</div>
				{/if}
				<div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink via-ink/70 to-transparent p-6 pt-20">
					<p class="font-mono text-[0.6rem] tracking-[0.24em] text-gold uppercase">Instructor</p>
					<p class="mt-1 font-display text-2xl">{site.instructorFull}</p>
				</div>
			</div>
			<div class="absolute -right-4 -bottom-8 hidden sm:block" data-parallax="-0.4">
				<div class="grid h-32 w-32 place-items-center rounded-full bg-ink shadow-2xl"><Seal size={112} spin /></div>
			</div>
		</div>

		<div>
			<p class="eyebrow" data-reveal>Quién te va a guiar</p>
			<h2 class="display h-lg mt-6 text-balance" data-split>
				Derecho propietario, <span class="italic text-gold">traducido a tu idioma.</span>
			</h2>
			<p class="lead mt-6" data-reveal>
				<strong class="font-semibold text-ivory">{site.instructorFull}</strong> es {instructor.role.toLowerCase()}. Trabaja en derecho urbano y saneamiento de la propiedad en Bolivia y es autor del
				<em>Tratado de Derecho Urbano y Saneamiento</em>.
			</p>

			<dl class="mt-10 grid gap-px overflow-hidden rounded-3xl border border-ivory/10 bg-ivory/10 sm:grid-cols-2" data-reveal="stagger">
				{#each instructor.credentials as c}
					<div class="bg-ink-2 p-5">
						<dt class="font-mono text-[0.62rem] tracking-[0.22em] text-gold uppercase">{c.k}</dt>
						<dd class="mt-2 text-sm leading-relaxed text-ivory/80">{c.v}</dd>
					</div>
				{/each}
			</dl>

			<blockquote class="mt-10 border-l-2 border-gold pl-6" data-reveal>
				<p class="font-display text-2xl leading-snug italic md:text-3xl">“{instructor.quote}”</p>
				<footer class="mt-3 text-sm text-mute">— {site.instructor}</footer>
			</blockquote>

			<a href={site.instructorUrl} class="mt-8 inline-flex items-center gap-2 text-sm text-gold-2 underline-offset-4 hover:underline" data-reveal>
				Conoce su trayectoria completa <Icon name="arrow-up-right" size={16} />
			</a>
		</div>
	</div>

	<!-- Fundación -->
	<div class="wrap relative mt-28">
		<div class="foundation relative overflow-hidden rounded-[2.2rem] p-8 md:p-14" data-reveal>
			<img class="pointer-events-none absolute -right-16 -bottom-24 w-[26rem] opacity-[0.12] md:w-[34rem]" src={asset('brand/logo-mark-640.webp')} alt="" data-parallax="-0.5" aria-hidden="true" />
			<div class="relative grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
				<div>
					<img src={asset('brand/logo-fundacion-640.webp')} alt="Logo de Fundación Casa Legal" class="mb-6 w-28 md:w-32" loading="lazy" />
					<p class="eyebrow">Organiza</p>
					<h3 class="display h-md mt-5">{site.org}</h3>
					<p class="mt-5 max-w-xl text-lg leading-relaxed text-ivory/80">{foundation.purpose}</p>
					<a href={site.orgUrl} class="btn btn-ghost mt-8">Conoce la Fundación <Icon name="arrow-up-right" size={16} /></a>
				</div>
				<ul class="grid gap-4">
					{#each foundation.pillars as p, i}
						<li class="flex gap-4 rounded-2xl border border-ivory/10 bg-ink/40 p-5">
							<span class="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gold/15 font-mono text-xs text-gold">0{i + 1}</span>
							<span><span class="block font-display text-xl">{p.k}</span><span class="text-sm text-ivory/65">{p.v}</span></span>
						</li>
					{/each}
				</ul>
			</div>
		</div>
	</div>
</section>

<style>
	.ghost {
		font-size: clamp(6rem, 16vw, 15rem);
		line-height: 1;
		color: transparent;
		-webkit-text-stroke: 1px color-mix(in oklab, var(--color-gold) 12%, transparent);
	}
	.frame {
		background:
			radial-gradient(80% 60% at 50% 30%, color-mix(in oklab, var(--color-blue) 50%, transparent), transparent 70%),
			linear-gradient(170deg, var(--color-ink-3), var(--color-ink));
		border: 1px solid color-mix(in oklab, var(--color-gold) 30%, transparent);
		box-shadow:
			0 60px 100px -50px rgb(0 0 0 / 0.9),
			0 0 0 10px color-mix(in oklab, var(--color-gold) 6%, transparent);
	}
	.foundation {
		background:
			radial-gradient(70% 120% at 100% 0%, color-mix(in oklab, var(--color-gold) 18%, transparent), transparent 60%),
			radial-gradient(60% 100% at 0% 100%, color-mix(in oklab, var(--color-blue) 40%, transparent), transparent 60%),
			var(--color-ink-2);
		border: 1px solid color-mix(in oklab, var(--color-gold) 22%, transparent);
	}
</style>
