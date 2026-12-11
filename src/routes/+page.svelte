<script lang="ts">
	import { site } from '#lib/site.ts';
	import { fx } from '#lib/fx.ts';
	import Seo from '#lib/components/Seo.svelte';
	import Hero from '#lib/sections/Hero.svelte';
	import Marquee from '#lib/sections/Marquee.svelte';
	import Manifesto from '#lib/sections/Manifesto.svelte';
	import Consultas from '#lib/sections/Consultas.svelte';
	import AreasRail from '#lib/sections/AreasRail.svelte';
	import Bento from '#lib/sections/Bento.svelte';
	import Method from '#lib/sections/Method.svelte';
	import Stats from '#lib/sections/Stats.svelte';
	import BeforeAfter from '#lib/sections/BeforeAfter.svelte';
	import OrientadorCta from '#lib/sections/OrientadorCta.svelte';
	import CourseFeature from '#lib/sections/CourseFeature.svelte';
	import FaqContact from '#lib/sections/FaqContact.svelte';

	const faqLd = {
		'@context': 'https://schema.org',
		'@type': 'FAQPage',
		mainEntity: site.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } }))
	};
</script>

<Seo title={site.name} path="/" jsonld={[faqLd]} />

<div use:fx>
	<Hero />
	<Marquee items={['Justicia accesible', 'Asesoría gratuita', 'Lenguaje claro', 'Confidencial', 'Para todos']} />
	<Manifesto />
	<CourseFeature />
	<Consultas />
	<AreasRail />
	<Bento />
	<Method />
	<Stats />
	<BeforeAfter />
	<OrientadorCta />
	<FaqContact />
</div>
