<script lang="ts">
	let { items, tone = 'dark' }: { items: string[]; tone?: 'dark' | 'gold' } = $props();
</script>

<div
	class="marquee relative overflow-hidden border-y py-6 {tone === 'gold' ? 'border-gold-3/40 bg-gold text-ink' : 'border-ivory/10 bg-ink text-ivory'}"
	aria-hidden="true"
>
	<div class="track flex w-max gap-12">
		{#each [0, 1] as _}
			<div class="flex shrink-0 items-center gap-12">
				{#each items as it}
					<span class="display text-4xl whitespace-nowrap italic md:text-6xl">{it}</span>
					<span class="text-2xl {tone === 'gold' ? 'text-ink/50' : 'text-gold'}">✦</span>
				{/each}
			</div>
		{/each}
	</div>
</div>

<style>
	.track {
		animation: slide 38s linear infinite;
	}
	.marquee:hover .track {
		animation-play-state: paused;
	}
	@keyframes slide {
		to {
			transform: translateX(calc(-50% - 1.5rem));
		}
	}
</style>
