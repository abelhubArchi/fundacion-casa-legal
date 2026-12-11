<script lang="ts">
	import { site } from '#lib/site.ts';
	import Icon from '#lib/components/Icon.svelte';

	type Item = { k: string; title: string; text: string; big?: boolean; tall?: boolean; wide?: boolean };
	const items = site.bento as readonly Item[];
</script>

<section class="on-light relative py-28 md:py-40" aria-labelledby="bento-t">
	<div class="wrap">
		<div class="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
			<div class="min-w-0">
				<p class="eyebrow mb-6">Nuestro compromiso</p>
				<h2 id="bento-t" class="display h-lg max-w-[16ch]" data-split>Así atendemos <em class="italic text-emerald-2">a cada persona.</em></h2>
			</div>
			<p class="max-w-sm text-ink/70" data-reveal>Siete promesas que guían cada conversación, desde el primer mensaje hasta el último trámite.</p>
		</div>

		<div class="bento grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:grid-flow-dense" data-reveal="stagger">
			{#each items as b, i}
				<article
					class="card group relative flex min-w-0 flex-col justify-between overflow-hidden p-7 md:p-8 {b.big ? 'lg:col-span-2 lg:row-span-2 !bg-ink ![background-image:none] text-ivory' : ''} {b.tall ? 'lg:row-span-2 !bg-emerald ![background-image:none] text-ivory' : ''} {b.wide ? 'sm:col-span-2' : ''}"
					data-tilt
				>
					<div class="flex items-start justify-between">
						<span class="grid h-12 w-12 place-items-center rounded-2xl {b.big || b.tall ? 'bg-gold/15 text-gold' : 'bg-emerald/10 text-emerald-2'}">
							<Icon name={b.k} size={24} />
						</span>
						<span class="font-mono text-xs opacity-40">0{i + 1}</span>
					</div>
					{#if b.big}
						<p class="display my-10 text-[clamp(5rem,12vw,10rem)] leading-none"><span class="gold-text" data-count="0" data-prefix="Bs " data-suffix="">Bs 0</span></p>
					{/if}
					<div class="mt-10">
						<h3 class="display {b.big ? 'text-5xl' : 'text-3xl'}">{b.title}</h3>
						<p class="mt-3 {b.big || b.tall ? 'text-ivory/70' : 'text-ink/65'}">{b.text}</p>
					</div>
				</article>
			{/each}
		</div>
	</div>
</section>

<style>
	@media (min-width: 1024px) {
		.bento {
			grid-auto-rows: minmax(15rem, auto);
		}
	}
</style>
