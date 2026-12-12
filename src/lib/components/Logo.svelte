<script lang="ts">
	/** Logo oficial de Fundación Casa Legal (casa + columna + manos), sin fondo */
	import { asset } from '$app/paths';

	let {
		size = 44,
		wordmark = true,
		class: klass = '',
		id = 'logo'
	}: { size?: number; wordmark?: boolean; class?: string; id?: string } = $props();

	const src = $derived(asset(size > 160 ? 'brand/logo-mark-640.webp' : size > 80 ? 'brand/logo-mark-320.webp' : 'brand/logo-mark-160.webp'));
</script>

<span class="inline-flex items-center gap-3 {klass}" data-logo={id}>
	<img
		{src}
		alt=""
		width={size}
		height={Math.round(size * 0.86)}
		class="logo-mark shrink-0 object-contain drop-shadow-[0_6px_14px_rgba(0,0,0,0.35)]"
		style="width:{size}px;height:auto"
		decoding="async"
	/>
	{#if wordmark}
		<span class="flex flex-col leading-none">
			<span class="font-display text-[1.45rem] font-semibold tracking-tight">Casa Legal</span>
			<span class="mt-1 font-mono text-[0.58rem] tracking-[0.42em] text-gold uppercase">Fundación</span>
		</span>
	{/if}
</span>
