<script lang="ts">
	import { waLink } from '#lib/site.ts';
	import { href } from '#lib/links.ts';
	import { fx } from '#lib/fx.ts';
	import { absUrl } from '#lib/seo.ts';
	import Seo from '#lib/components/Seo.svelte';
	import Icon from '#lib/components/Icon.svelte';
	import AreaMock from '#lib/components/AreaMock.svelte';
	import ContactForm from '#lib/components/ContactForm.svelte';

	let { data } = $props();
	const a = $derived(data.area);

	const ld = $derived({
		'@context': 'https://schema.org',
		'@type': 'Service',
		name: `Asesoría legal gratuita en ${a.name}`,
		description: a.intro,
		provider: { '@type': 'NGO', name: 'Fundación Casa Legal' },
		areaServed: 'Bolivia',
		offers: { '@type': 'Offer', price: '0', priceCurrency: 'BOB' },
		url: absUrl(`/areas/${a.slug}/`)
	});
</script>

<Seo title={`${a.name} — asesoría gratuita`} description={`${a.short} ${a.intro}`.slice(0, 158)} path={`/areas/${a.slug}/`} jsonld={[ld]} />

{#key a.slug}
	<div use:fx>
		<!-- Hero del área -->
		<section class="grain relative overflow-hidden bg-ink pt-36 pb-20 md:pt-48 md:pb-32">
			<div class="pointer-events-none absolute inset-0" aria-hidden="true">
				<p class="display absolute -top-[0.1em] right-[-0.05em] text-[clamp(14rem,40vw,36rem)] leading-none text-ivory/[0.035]" data-parallax="0.5">{a.n}</p>
				<div class="absolute bottom-[-20%] left-[-10%] h-[60vh] w-[60vh] rounded-full bg-emerald-2/30 blur-[120px]"></div>
			</div>
			<div class="wrap relative grid gap-16 lg:grid-cols-[1.2fr_1fr] lg:items-center">
				<div class="min-w-0">
					<nav aria-label="Ruta" class="mb-8 font-mono text-xs text-ivory/50">
						<a href={href('/')} class="hover:text-gold">Inicio</a><span class="mx-2">/</span><a href={href('/areas')} class="hover:text-gold">Áreas</a><span class="mx-2">/</span><span class="text-gold">{a.name}</span>
					</nav>
					<p class="eyebrow mb-6" data-scramble>Área {a.n} · {a.group}</p>
					<h1 class="display h-xl" data-split>{a.name}</h1>
					<p class="lead mt-8" data-reveal>{a.intro}</p>
					<div class="mt-10 flex flex-wrap gap-3" data-reveal>
						<a href={waLink(`Hola, necesito orientación sobre ${a.name.toLowerCase()}.`)} target="_blank" rel="noopener" class="btn btn-gold" data-magnetic>
							<Icon name="whatsapp" size={18} /> Consultar gratis
						</a>
						<a href="#formulario" class="btn btn-ghost" data-magnetic>Escribir mi caso</a>
					</div>
				</div>
				<div class="min-w-0" data-reveal><AreaMock area={a} /></div>
			</div>
		</section>

		<!-- Problemas -->
		<section class="on-light py-24 md:py-36">
			<div class="wrap grid gap-14 lg:grid-cols-[1fr_1.5fr]">
				<div class="min-w-0">
					<p class="eyebrow mb-6">¿Te pasa esto?</p>
					<h2 class="display h-md" data-split>Situaciones que <em class="italic text-emerald-2">resolvemos contigo.</em></h2>
				</div>
				<ul class="min-w-0 divide-y divide-ink/10 border-y border-ink/10" data-reveal="stagger">
					{#each a.problems as p, i}
						<li class="group flex items-baseline gap-6 py-6">
							<span class="font-mono text-xs text-gold-3">{String(i + 1).padStart(2, '0')}</span>
							<span class="display text-2xl transition-transform duration-500 group-hover:translate-x-2 md:text-3xl">{p}</span>
						</li>
					{/each}
				</ul>
			</div>
		</section>

		<!-- Funciones -->
		<section class="relative bg-ink py-24 md:py-36">
			<div class="wrap">
				<div class="mb-14 max-w-2xl">
					<p class="eyebrow mb-6">Lo que hacemos</p>
					<h2 class="display h-md" data-split>Cómo te <span class="gold-text">acompañamos.</span></h2>
				</div>
				<div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" data-reveal="stagger">
					{#each a.services as s, i}
						<div class="card flex min-w-0 flex-col gap-6 p-7" data-tilt>
							<span class="display text-5xl text-gold/70">{String(i + 1).padStart(2, '0')}</span>
							<p class="text-lg">{s}</p>
						</div>
					{/each}
					<div class="flex min-w-0 flex-col justify-between gap-6 rounded-[1.5rem] bg-emerald p-7">
						<p class="text-lg">¿Tu caso no está en la lista? Igual escríbenos: te decimos a dónde acudir.</p>
						<a href={waLink(`Hola, tengo una consulta sobre ${a.name.toLowerCase()}.`)} target="_blank" rel="noopener" class="inline-flex items-center gap-2 font-semibold text-gold">Preguntar <Icon name="arrow" size={16} /></a>
					</div>
				</div>
			</div>
		</section>

		<!-- Documentos + normas -->
		<section class="on-green py-24 md:py-32">
			<div class="wrap grid gap-12 lg:grid-cols-2">
				<div class="min-w-0">
					<p class="eyebrow mb-6">Prepara tu visita</p>
					<h2 class="display h-md mb-10">Documentos que conviene traer</h2>
					<ul class="space-y-4" data-reveal="stagger">
						{#each a.docs as d}
							<li class="flex items-center gap-4 rounded-2xl border border-ivory/15 bg-ink/20 px-5 py-4">
								<span class="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gold text-ink"><Icon name="document" size={16} /></span>{d}
							</li>
						{/each}
					</ul>
					<p class="mt-5 text-sm text-ivory/60">Lista orientativa. Si te falta algo, igual consúltanos.</p>
				</div>
				<div class="min-w-0">
					<p class="eyebrow mb-6">Marco legal de referencia</p>
					<ul class="space-y-3">
						{#each a.laws as l}
							<li class="flex gap-3 text-ivory/80"><Icon name="book" size={20} class="mt-0.5 shrink-0 text-gold" />{l}</li>
						{/each}
					</ul>
					<p class="mt-5 text-sm text-ivory/55">Normas citadas a modo de referencia general. Su aplicación depende de cada caso.</p>
					<div id="formulario" class="mt-12 scroll-mt-28 rounded-[1.75rem] bg-ivory p-7 text-ink md:p-10">
						<p class="display mb-6 text-3xl">Cuéntanos tu caso</p>
						<ContactForm preset={a.slug} />
					</div>
				</div>
			</div>
		</section>

		<!-- Relacionados -->
		<section class="on-light py-24 md:py-32">
			<div class="wrap">
				<p class="eyebrow mb-10">También te puede servir</p>
				<div class="grid gap-5 md:grid-cols-3">
					{#each data.related as r}
						<a href={href(`/areas/${r.slug}`)} class="card group flex min-w-0 items-center gap-5 p-6" data-cursor="Ver">
							<span class="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-emerald text-gold"><Icon name={r.icon} size={22} /></span>
							<span class="min-w-0 flex-1">
								<span class="display block text-2xl">{r.name}</span>
								<span class="block truncate text-sm text-ink/55">{r.short}</span>
							</span>
							<Icon name="arrow-up-right" size={18} class="shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
						</a>
					{/each}
				</div>
			</div>
		</section>

		<!-- Siguiente -->
		<a href={href(`/areas/${data.next.slug}`)} class="next group relative block overflow-hidden bg-ink py-24 md:py-36" data-cursor="Siguiente">
			<div class="wrap relative z-10">
				<p class="eyebrow mb-6">Siguiente área · {data.next.n}</p>
				<p class="display h-xl flex items-center gap-6 transition-colors duration-500 group-hover:text-ink">
					{data.next.name}
					<Icon name="arrow" size={72} stroke={0.8} class="hidden shrink-0 transition-transform duration-700 group-hover:translate-x-4 md:block" />
				</p>
			</div>
			<span class="absolute inset-0 origin-bottom scale-y-0 bg-gold transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-y-100" aria-hidden="true"></span>
		</a>
	</div>
{/key}
