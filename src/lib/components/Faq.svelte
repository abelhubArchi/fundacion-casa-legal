<script lang="ts">
	import { onMount } from 'svelte';
	import { gsap, prefersReduced } from '#lib/motion.ts';
	import Icon from './Icon.svelte';

	let { items }: { items: readonly { q: string; a: string }[] } = $props();
	let open = $state<number | null>(0);
	let root: HTMLDivElement;

	function toggle(i: number) {
		const prev = open;
		open = open === i ? null : i;
		const panels = root.querySelectorAll<HTMLElement>('.faq-panel');
		const d = prefersReduced() ? 0 : 0.6;
		if (prev !== null) gsap.to(panels[prev], { height: 0, duration: d, ease: 'expo.out' });
		if (open !== null) gsap.fromTo(panels[open], { height: 0 }, { height: 'auto', duration: d, ease: 'expo.out' });
	}

	onMount(() => {
		root.querySelectorAll<HTMLElement>('.faq-panel').forEach((p, i) => gsap.set(p, { height: i === open ? 'auto' : 0 }));
	});
</script>

<div bind:this={root} class="divide-y divide-current/10 border-y border-current/10">
	{#each items as f, i}
		<div>
			<h3>
				<button
					type="button"
					class="flex w-full items-center justify-between gap-6 py-6 text-left"
					aria-expanded={open === i}
					aria-controls="faq-{i}"
					onclick={() => toggle(i)}
				>
					<span class="display text-2xl md:text-3xl">{f.q}</span>
					<span class="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-current/20 transition-transform duration-500 {open === i ? 'rotate-45 border-gold bg-gold text-ink' : ''}">
						<Icon name="plus" size={18} />
					</span>
				</button>
			</h3>
			<div id="faq-{i}" class="faq-panel overflow-hidden" role="region">
				<p class="max-w-3xl pb-7 opacity-75">{f.a}</p>
			</div>
		</div>
	{/each}
</div>
