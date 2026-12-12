<script lang="ts">
	import { site } from '#lib/curso/site.ts';
	import { absUrl, eventJsonLd, faqJsonLd } from '#lib/curso/seo.ts';

	let { title, description = site.description, path = '/' }: { title: string; description?: string; path?: string } = $props();

	const url = $derived(absUrl(path));
	const image = absUrl('/') + 'og.png';
	const ld = [eventJsonLd(), faqJsonLd()]
		.map((o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</` + 'script>')
		.join('');
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={url} />
	<meta property="og:type" content="website" />
	<meta property="og:locale" content="es_BO" />
	<meta property="og:site_name" content={site.org} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={url} />
	<meta property="og:image" content={image} />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={image} />
	{@html ld}
</svelte:head>
