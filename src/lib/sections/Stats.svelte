<script lang="ts">
	import { site } from '#lib/site.ts';
</script>

<section class="relative overflow-hidden border-y border-gold/15 bg-ink-2 py-20 md:py-28" aria-label="Cifras">
	<div class="wrap grid grid-cols-1 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
		{#each site.stats as s, i}
			<div class="min-w-0 px-2 lg:px-8 {i > 0 ? 'lg:border-l lg:border-ivory/10' : ''}" data-reveal>
				<p class="display text-[clamp(3.5rem,7vw,6.5rem)] leading-none">
					<span class="gold-text" data-count={s.value} data-prefix={s.prefix} data-suffix={s.suffix}>{s.prefix}{s.value}{s.suffix}</span>
				</p>
				<p class="mt-4 max-w-[22ch] text-ivory/70">{s.label}</p>
				{#if s.note}<span class="mt-3 inline-block rounded-full border border-gold/40 px-2.5 py-0.5 font-mono text-[10px] tracking-widest text-gold">{s.note}</span>{/if}
			</div>
		{/each}
	</div>
</section>
