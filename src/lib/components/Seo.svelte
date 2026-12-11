<script lang="ts">
	import { site } from '#lib/site.ts';
	import { absUrl, orgJsonLd } from '#lib/seo.ts';

	let {
		title,
		description = site.description,
		path = '/',
		jsonld = []
	}: { title: string; description?: string; path?: string; jsonld?: object[] } = $props();

	const fullTitle = $derived(title === site.name ? `${site.name} · Asesoría legal gratuita en Bolivia` : `${title} · ${site.name}`);
	const url = $derived(absUrl(path));
	const image = absUrl('/') + 'og.png';
	const ld = $derived(
		[orgJsonLd(), ...jsonld].map((o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</` + 'script>').join('')
	);
</script>

<svelte:head>
	<title>{fullTitle}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={url} />
	<meta property="og:type" content="website" />
	<meta property="og:locale" content="es_BO" />
	<meta property="og:site_name" content={site.name} />
	<meta property="og:title" content={fullTitle} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={url} />
	<meta property="og:image" content={image} />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={fullTitle} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={image} />
	{@html ld}
</svelte:head>
