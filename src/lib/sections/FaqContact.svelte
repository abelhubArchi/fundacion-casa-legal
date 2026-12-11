<script lang="ts">
	import { site } from '#lib/site.ts';
	import Faq from '#lib/components/Faq.svelte';
	import ContactForm from '#lib/components/ContactForm.svelte';
	import Icon from '#lib/components/Icon.svelte';
</script>

<section class="on-light py-28 md:py-40" aria-labelledby="faq-t">
	<div class="wrap grid gap-16 lg:grid-cols-[1fr_1.6fr]">
		<div class="min-w-0">
			<p class="eyebrow mb-6">Preguntas frecuentes</p>
			<h2 id="faq-t" class="display h-md" data-split>Lo que casi todos nos preguntan.</h2>
			<p class="mt-6 text-ink/65" data-reveal>¿No encuentras tu respuesta? Escríbenos: no existen preguntas tontas.</p>
		</div>
		<div class="min-w-0"><Faq items={site.faqs} /></div>
	</div>
</section>

<section id="contacto" class="relative overflow-hidden bg-ink py-28 md:py-40" aria-labelledby="contacto-t">
	<div class="pointer-events-none absolute top-0 right-0 h-full w-1/2 bg-[radial-gradient(circle_at_80%_30%,color-mix(in_oklab,var(--color-emerald-2)_45%,transparent),transparent_60%)]" aria-hidden="true"></div>
	<div class="wrap relative grid gap-16 lg:grid-cols-[1fr_1.3fr]">
		<div class="min-w-0">
			<p class="eyebrow mb-6">Contacto</p>
			<h2 id="contacto-t" class="display h-lg" data-split>Cuéntanos <em class="gold-text">qué pasó.</em></h2>
			<p class="lead mt-6" data-reveal>Llena estos datos y te abrimos WhatsApp con el mensaje listo. Te respondemos lo antes posible.</p>
			<ul class="mt-12 space-y-5" data-reveal="stagger">
				<li class="flex gap-4"><Icon name="whatsapp" class="shrink-0 text-gold" /><span>{site.contact.whatsappDisplay}</span></li>
				<li class="flex gap-4"><Icon name="mail" class="shrink-0 text-gold" /><a href="mailto:{site.contact.email}" class="hover:text-gold">{site.contact.email}</a></li>
				<li class="flex gap-4"><Icon name="pin" class="shrink-0 text-gold" /><span>{site.contact.address}, {site.contact.city}</span></li>
			</ul>
			<p class="mt-10 rounded-2xl border border-gold/30 bg-gold/5 p-5 text-sm text-ivory/80">
				<strong class="text-gold">¿Emergencia?</strong> Si tu vida o la de alguien corre peligro, llama primero a la Policía: <a href="tel:110" class="font-semibold underline">110</a>.
			</p>
		</div>
		<div class="card min-w-0 p-7 md:p-12" data-reveal><ContactForm /></div>
	</div>
</section>
