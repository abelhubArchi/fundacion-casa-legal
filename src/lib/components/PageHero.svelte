<script lang="ts">
	import type { Snippet } from 'svelte';

	let {
		eyebrow,
		title,
		lead = '',
		crumbs = [],
		children
	}: { eyebrow: string; title: string; lead?: string; crumbs?: { href: string; label: string }[]; children?: Snippet } = $props();
</script>

<section class="grain relative overflow-hidden bg-ink pt-40 pb-20 md:pt-52 md:pb-28">
	<div class="pointer-events-none absolute inset-0" aria-hidden="true">
		<div class="absolute -top-1/3 right-[-10%] h-[70vh] w-[70vh] rounded-full bg-emerald-2/35 blur-[130px]" data-parallax="0.4"></div>
		<svg class="absolute right-[6%] bottom-[-10%] hidden w-[28rem] text-gold/25 lg:block" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width=".35" data-draw>
			<path d="M6 30 L32 8 L58 30" /><path d="M13 25 V56 H51 V25" /><path d="M32 17 V47" /><path d="M20 26 H44" />
			<path d="M20 26 L15.5 37 H24.5 Z" /><path d="M44 26 L39.5 37 H48.5 Z" /><path d="M26 47 H38" />
		</svg>
	</div>
	<div class="wrap relative">
		{#if crumbs.length}
			<nav aria-label="Ruta" class="mb-8 font-mono text-xs text-ivory/50">
				{#each crumbs as c, i}
					<a href={c.href} class="hover:text-gold">{c.label}</a>{#if i < crumbs.length - 1}<span class="mx-2">/</span>{/if}
				{/each}
			</nav>
		{/if}
		<p class="eyebrow mb-8" data-scramble>{eyebrow}</p>
		<h1 class="display h-xl max-w-[16ch]" data-split>{@html title}</h1>
		{#if lead}<p class="lead mt-8" data-reveal>{lead}</p>{/if}
		{#if children}<div class="mt-10" data-reveal>{@render children()}</div>{/if}
	</div>
</section>
