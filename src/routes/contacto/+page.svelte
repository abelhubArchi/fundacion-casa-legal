<script lang="ts">
	import { site, waLink } from '#lib/site.ts';
	import { fx } from '#lib/fx.ts';
	import Seo from '#lib/components/Seo.svelte';
	import PageHero from '#lib/components/PageHero.svelte';
	import Icon from '#lib/components/Icon.svelte';
	import ContactForm from '#lib/components/ContactForm.svelte';

	const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent('Edificio Gundlach, Av. Federico Zuazo, La Paz, Bolivia')}&output=embed`;
	let showMap = $state(false);
</script>

<Seo title="Contacto" description="Escríbenos por WhatsApp o visítanos en la Av. Federico Zuazo, Edificio Gundlach, piso 10. Asesoría legal gratuita de la Fundación Casa Legal." path="/contacto/" />

<div use:fx>
	<PageHero eyebrow="Contacto" title={'Estamos a <em class="gold-text">un mensaje.</em>'} lead="Elige el canal que te resulte más cómodo. La primera orientación siempre es gratuita." />

	<section class="on-light py-24 md:py-32">
		<div class="wrap grid gap-5 md:grid-cols-3" data-reveal="stagger">
			<a href={waLink()} target="_blank" rel="noopener" class="card group min-w-0 p-8" data-cursor="Chat">
				<Icon name="whatsapp" size={32} class="text-emerald-2" />
				<p class="mt-8 font-mono text-xs tracking-widest text-ink/50 uppercase">WhatsApp</p>
				<p class="display mt-2 text-3xl">{site.contact.whatsappDisplay}</p>
				<p class="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-emerald-2">Abrir chat <Icon name="arrow" size={16} /></p>
			</a>
			<a href="mailto:{site.contact.email}" class="card group min-w-0 p-8">
				<Icon name="mail" size={32} class="text-emerald-2" />
				<p class="mt-8 font-mono text-xs tracking-widest text-ink/50 uppercase">Correo</p>
				<p class="display mt-2 text-3xl break-words">{site.contact.email}</p>
				<p class="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-emerald-2">Escribir <Icon name="arrow" size={16} /></p>
			</a>
			<a href={site.contact.mapsUrl} target="_blank" rel="noopener" class="card group min-w-0 p-8">
				<Icon name="pin" size={32} class="text-emerald-2" />
				<p class="mt-8 font-mono text-xs tracking-widest text-ink/50 uppercase">Oficina · {site.contact.city}</p>
				<p class="mt-2 text-lg">{site.contact.address}</p>
				<p class="mt-2 text-sm text-ink/55">{site.contact.hours}</p>
			</a>
		</div>
	</section>

	<section class="bg-ink py-24 md:py-32">
		<div class="wrap grid gap-12 lg:grid-cols-2">
			<div class="min-w-0">
				<p class="eyebrow mb-6">Formulario</p>
				<h2 class="display h-md mb-10" data-split>Cuéntanos tu caso</h2>
				<ContactForm />
			</div>
			<div class="min-w-0">
				<div class="relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-gold/25 bg-ink-2" data-mask="inset">
					{#if showMap}
						<iframe title="Mapa de la oficina" src={mapSrc} class="h-full w-full grayscale invert-[.9] hue-rotate-180" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
					{:else}
						<button type="button" class="absolute inset-0 grid place-items-center p-8 text-center" onclick={() => (showMap = true)}>
							<span>
								<Icon name="pin" size={48} class="mx-auto text-gold" />
								<span class="display mt-4 block text-3xl">Ver mapa</span>
								<span class="mt-2 block text-sm text-ivory/55">Se cargará Google Maps.</span>
							</span>
						</button>
					{/if}
				</div>
				<p class="mt-8 rounded-2xl border border-gold/30 bg-gold/5 p-5 text-sm text-ivory/80">
					<strong class="text-gold">¿Emergencia?</strong> Si hay peligro inmediato, llama a la Policía al <a href="tel:110" class="font-semibold underline">110</a>.
				</p>
			</div>
		</div>
	</section>
</div>
