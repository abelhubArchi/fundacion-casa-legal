<script lang="ts">
	import { site } from '#lib/site.ts';
</script>

<section class="on-light relative overflow-hidden py-28 md:py-44" aria-labelledby="manifiesto-t">
	<div class="wrap grid gap-12 lg:grid-cols-[14rem_1fr]">
		<div class="min-w-0">
			<p class="eyebrow" id="manifiesto-t">Manifiesto</p>
			<svg viewBox="0 0 120 120" class="mt-10 hidden w-28 text-gold-3 lg:block" fill="none" stroke="currentColor" stroke-width="1" data-draw aria-hidden="true">
				<circle cx="60" cy="60" r="56" />
				<path d="M20 64 L60 30 L100 64" />
				<path d="M30 58 V96 H90 V58" />
				<path d="M60 44 V86" />
				<path d="M42 56 H78" />
			</svg>
		</div>
		<p class="display min-w-0 text-[clamp(1.9rem,4.4vw,4.1rem)] leading-[1.12]" data-words>
			{site.manifesto}
		</p>
	</div>
</section>
