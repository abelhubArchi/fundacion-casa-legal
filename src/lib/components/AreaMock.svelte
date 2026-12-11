<script lang="ts">
	import type { Area } from '#lib/areas.ts';
	import Icon from './Icon.svelte';
	import Logo from './Logo.svelte';

	let { area }: { area: Area } = $props();
</script>

<!-- Maqueta: ficha de caso de ejemplo -->
<div class="relative mx-auto w-full max-w-md" data-tilt>
	<div class="absolute -inset-6 -z-10 rounded-[2.5rem] bg-gradient-to-br from-gold/30 via-emerald-2/30 to-transparent blur-2xl" aria-hidden="true"></div>
	<div class="overflow-hidden rounded-[2rem] border border-gold/30 bg-paper text-ink shadow-2xl">
		<div class="flex items-center justify-between bg-ink px-6 py-4 text-ivory">
			<Logo size={26} id="mock-{area.slug}" />
			<span class="font-mono text-[10px] tracking-widest text-gold uppercase">Ficha · Ejemplo</span>
		</div>
		<div class="p-6 md:p-8">
			<div class="flex items-center gap-4">
				<span class="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-emerald text-gold"><Icon name={area.icon} size={24} /></span>
				<div class="min-w-0">
					<p class="font-mono text-[10px] tracking-widest text-ink/50 uppercase">{area.name}</p>
					<p class="display text-2xl leading-tight">{area.mock.title}</p>
				</div>
			</div>
			<ol class="mt-8 space-y-0">
				{#each area.mock.steps as s, i}
					<li class="relative flex gap-4 pb-6 last:pb-0">
						{#if i < area.mock.steps.length - 1}<span class="absolute top-7 left-[13px] h-[calc(100%-1.5rem)] w-px bg-ink/15"></span>{/if}
						<span class="relative grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs font-semibold {i < 2 ? 'bg-emerald text-ivory' : 'border border-ink/20 text-ink/50'}">
							{#if i < 2}✓{:else}{i + 1}{/if}
						</span>
						<span class="pt-0.5 {i < 2 ? '' : 'text-ink/50'}">{s}</span>
					</li>
				{/each}
			</ol>
			<div class="mt-8 flex items-center justify-between rounded-2xl bg-ivory-2 px-5 py-4">
				<span class="text-sm text-ink/60">Estado</span>
				<span class="flex items-center gap-2 text-sm font-semibold text-emerald-2"><span class="h-2 w-2 animate-pulse rounded-full bg-emerald-3"></span>{area.mock.status}</span>
			</div>
			<div class="mt-4 flex items-center justify-between text-xs text-ink/50">
				<span>Costo para ti</span>
				<span class="display text-2xl text-ink">Bs 0</span>
			</div>
		</div>
	</div>
</div>
