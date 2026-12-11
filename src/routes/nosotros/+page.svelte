<script lang="ts">
	import { site } from '#lib/site.ts';
	import { href } from '#lib/links.ts';
	import { fx } from '#lib/fx.ts';
	import Seo from '#lib/components/Seo.svelte';
	import PageHero from '#lib/components/PageHero.svelte';
	import Icon from '#lib/components/Icon.svelte';

	const timeline = [
		{ k: 'Origen', t: 'Una firma jurídica', d: 'Casa Legal nace como firma especializada en derecho, acompañando a personas y familias en sus trámites más importantes.' },
		{ k: 'Crecimiento', t: 'El hogar como centro', d: 'La experiencia jurídica se une al mundo inmobiliario: compra, venta y alquiler con respaldo legal riguroso.' },
		{ k: 'Hoy', t: 'Nace la fundación', d: 'Decidimos abrir las puertas a quienes no pueden pagar un abogado. La Fundación Casa Legal ofrece asesoría gratuita.' },
		{ k: 'Mañana', t: 'Una red que crece', d: 'Más voluntarios, más alianzas, más ciudades. Una Bolivia donde la justicia sea una casa abierta para todos.' }
	];
	const mission = site.mission.replace(' (Propuesta — revisar)', '');
	const vision = site.vision.replace(' (Propuesta — revisar)', '');
</script>

<Seo title="Nosotros" description="Conoce la Fundación Casa Legal: nuestra misión, visión, valores y la historia detrás del nombre. Asesoría legal gratuita en Bolivia." path="/nosotros/" />

<div use:fx>
	<PageHero eyebrow="Quiénes somos" title={'Abrimos la puerta <em class="gold-text">que otros cierran.</em>'} lead={site.motto} />

	<!-- Misión / Visión con máscara diagonal -->
	<section class="on-light py-24 md:py-36">
		<div class="wrap grid gap-6 lg:grid-cols-2">
			<article class="min-w-0 overflow-hidden rounded-[2rem] bg-ink p-10 text-ivory md:p-14" data-mask="diagonal">
				<p class="eyebrow mb-8">Misión</p>
				<p class="display text-3xl leading-tight md:text-4xl">{mission}</p>
			</article>
			<article class="min-w-0 overflow-hidden rounded-[2rem] bg-emerald p-10 text-ivory md:p-14" data-mask="inset">
				<p class="eyebrow mb-8">Visión</p>
				<p class="display text-3xl leading-tight md:text-4xl">{vision}</p>
			</article>
		</div>
	</section>

	<!-- Valores -->
	<section class="bg-ink py-24 md:py-36">
		<div class="wrap">
			<p class="eyebrow mb-6">Valores</p>
			<h2 class="display h-lg mb-16" data-split>Lo que no <em class="gold-text">negociamos.</em></h2>
			<ul class="border-t border-ivory/10">
				{#each site.values as v, i}
					<li class="value group grid gap-2 border-b border-ivory/10 py-8 md:grid-cols-[6rem_1fr_1.2fr] md:items-center md:gap-8" data-reveal>
						<span class="font-mono text-xs text-gold">0{i + 1}</span>
						<span class="display text-5xl transition-all duration-500 group-hover:translate-x-3 group-hover:italic md:text-7xl">{v.k}</span>
						<span class="text-ivory/65 md:text-lg">{v.v}</span>
					</li>
				{/each}
			</ul>
		</div>
	</section>

	<!-- Historia -->
	<section class="on-green relative overflow-hidden py-24 md:py-36">
		<div class="wrap">
			<div class="mb-16 grid gap-6 lg:grid-cols-2 lg:items-end">
				<div class="min-w-0">
					<p class="eyebrow mb-6">Nuestra historia</p>
					<h2 class="display h-lg" data-split>{site.nameStory.title}</h2>
				</div>
				<p class="lead min-w-0" data-reveal>{site.nameStory.text}</p>
			</div>
			<ol class="relative grid gap-10 md:grid-cols-4" data-reveal="stagger">
				{#each timeline as t}
					<li class="min-w-0 border-t border-gold/40 pt-6">
						<p class="font-mono text-xs tracking-[0.25em] text-gold uppercase">{t.k}</p>
						<p class="display mt-3 text-3xl">{t.t}</p>
						<p class="mt-3 text-ivory/70">{t.d}</p>
					</li>
				{/each}
			</ol>
			<p class="mt-10 font-mono text-[10px] tracking-widest text-ivory/40 uppercase">REEMPLAZAR: agregar años reales y datos de constitución de la fundación.</p>
		</div>
	</section>

	<!-- Equipo y transparencia -->
	<section class="on-light py-24 md:py-36">
		<div class="wrap grid gap-16 lg:grid-cols-2">
			<div class="min-w-0">
				<p class="eyebrow mb-6">Equipo</p>
				<h2 class="display h-md mb-8" data-split>Personas que creen en la justicia cercana.</h2>
				<div class="grid grid-cols-2 gap-4" data-reveal="stagger">
					{#each ['Dirección', 'Coordinación legal', 'Abogados/as voluntarios', 'Trabajo social'] as role}
						<div class="card flex aspect-[4/5] min-w-0 flex-col justify-end p-5">
							<span class="mb-auto grid h-14 w-14 place-items-center rounded-full bg-ivory-2 text-ink/30"><Icon name="family" size={26} /></span>
							<p class="font-mono text-[10px] tracking-widest text-gold-3 uppercase">REEMPLAZAR nombre</p>
							<p class="display text-xl">{role}</p>
						</div>
					{/each}
				</div>
			</div>
			<div class="min-w-0">
				<p class="eyebrow mb-6">Transparencia</p>
				<h2 class="display h-md mb-8" data-split>Cuentas claras, como la ley que explicamos.</h2>
				<ul class="space-y-4" data-reveal="stagger">
					{#each [['Razón social', site.legalName], ['Personería jurídica', 'REEMPLAZAR número y fecha'], ['NIT', 'REEMPLAZAR'], ['Informe anual', 'REEMPLAZAR enlace al informe de actividades']] as [k, v]}
						<li class="flex flex-col gap-1 border-b border-ink/10 pb-4 sm:flex-row sm:justify-between">
							<span class="text-ink/55">{k}</span><span class="font-medium sm:text-right">{v}</span>
						</li>
					{/each}
				</ul>
				<a href={href('/sumate')} class="btn btn-dark mt-10" data-magnetic>Súmate a la fundación <Icon name="arrow" size={18} /></a>
			</div>
		</div>
	</section>
</div>
