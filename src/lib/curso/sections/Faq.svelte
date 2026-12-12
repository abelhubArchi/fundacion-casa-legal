<script lang="ts">
	import { faq } from '#lib/curso/site.ts';
	import { fx } from '#lib/curso/fx.ts';
	import Icon from '#lib/curso/components/Icon.svelte';
	let open = $state<number | null>(0);
</script>

<section id="preguntas" use:fx class="relative py-24 md:py-32">
	<div class="wrap grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
		<div>
			<p class="eyebrow" data-reveal>Preguntas frecuentes</p>
			<h2 class="display h-md mt-6" data-split>Antes de que preguntes.</h2>
		</div>
		<ul class="divide-y divide-ivory/10 border-y border-ivory/10">
			{#each faq as f, i}
				<li>
					<button type="button" class="flex w-full items-center justify-between gap-6 py-6 text-left" aria-expanded={open === i} onclick={() => (open = open === i ? null : i)}>
						<span class="font-display text-xl md:text-2xl">{f.q}</span>
						<span class="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-ivory/15 text-gold transition-transform duration-500" class:rotate-45={open === i}>
							<Icon name="plus" size={18} />
						</span>
					</button>
					<div class="ans grid transition-[grid-template-rows] duration-500 ease-[var(--ease-out-expo)]" style="grid-template-rows:{open === i ? '1fr' : '0fr'}">
						<p class="overflow-hidden pr-14 text-ivory/70" class:pb-6={open === i}>{f.a}</p>
					</div>
				</li>
			{/each}
		</ul>
	</div>
</section>
