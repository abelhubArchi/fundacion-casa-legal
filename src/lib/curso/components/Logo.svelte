<script lang="ts">
	/** Logo oficial de Fundación Casa Legal (sin fondo) */
	import { asset } from '$app/paths';
	let { size = 44, class: klass = '' }: { size?: number; class?: string } = $props();
	const src = $derived(asset(size > 80 ? 'brand/logo-mark-640.webp' : 'brand/logo-mark-160.webp'));
</script>

<img {src} alt="" width={size} height={Math.round(size * 0.86)} style="width:{size}px;height:auto" class="shrink-0 object-contain drop-shadow-[0_6px_14px_rgba(0,0,0,0.4)] {klass}" decoding="async" />
