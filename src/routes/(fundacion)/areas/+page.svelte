<script lang="ts">
	import { tick } from 'svelte';
	import { areas, groups, type Group } from '#lib/areas.ts';
	import { href } from '#lib/links.ts';
	import { fx } from '#lib/fx.ts';
	import { Flip, ScrollTrigger, prefersReduced } from '#lib/motion.ts';
	import Seo from '#lib/components/Seo.svelte';
	import PageHero from '#lib/components/PageHero.svelte';
	import Icon from '#lib/components/Icon.svelte';

	let filter = $state<Group | 'Todas'>('Todas');
	let query = $state('');
	let grid: HTMLDivElement;

	const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
	const visible = $derived(
		areas.filter(
			(a) =>
				(filter === 'Todas' || a.group === filter) &&
				(!query || norm([a.name, a.short, ...a.problems].join(' ')).includes(norm(query)))
		)
	);

	async function animate(fn: () => void) {
		const state = Flip.getState(grid.querySelectorAll('.area-card'));
		fn();
		await tick();
		if (prefersReduced()) return ScrollTrigger.refresh();
		Flip.from(state, {
			onComplete: () => ScrollTrigger.refresh(),
			duration: 0.7,
			ease: 'expo.out',
			absolute: true,
			scale: true,
			onEnter: (els) => els.forEach((e) => e.animate([{ opacity: 0, transform: 'scale(.9)' }, { opacity: 1, transform: 'scale(1)' }], { duration: 500, easing: 'cubic-bezier(.16,1,.3,1)' })),
			onLeave: (els) => els.forEach((e) => e.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300 }))
		});
	}

	const setFilter = (g: Group | 'Todas') => animate(() => (filter = g));
	let qTimer: ReturnType<typeof setTimeout>;
	const onSearch = (e: Event) => {
		const v = (e.target as HTMLInputElement).value;
		clearTimeout(qTimer);
		qTimer = setTimeout(() => animate(() => (query = v)), 180);
	};
</script>

<Seo title="Áreas de asesoría" description="Familia, violencia, trabajo, vivienda, herencias, contratos, trámites y orientación penal: conoce las áreas de asesoría legal gratuita de la Fundación Casa Legal." path="/areas/" />

<div use:fx>
	<PageHero
		eyebrow="Áreas de asesoría"
		title={'Encuentra tu <em class="gold-text">puerta de entrada.</em>'}
		lead="Elige el tema que se parece a tu situación. Si no estás seguro, el orientador te ayuda a decidir en un minuto."
	/>

	<section class="on-light min-h-[60vh] py-20 md:py-28">
		<div class="wrap">
			<div class="mb-12 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
				<div class="flex flex-wrap gap-2" role="group" aria-label="Filtrar por grupo">
					{#each ['Todas', ...groups] as g}
						<button
							type="button"
							class="rounded-full border px-5 py-2.5 text-sm transition-colors {filter === g ? 'border-ink bg-ink text-ivory' : 'border-ink/20 hover:border-ink'}"
							aria-pressed={filter === g}
							onclick={() => setFilter(g as Group | 'Todas')}>{g}</button
						>
					{/each}
				</div>
				<label class="relative block w-full min-w-0 lg:w-80">
					<span class="sr-only">Buscar un tema</span>
					<Icon name="search" size={18} class="absolute top-1/2 left-0 -translate-y-1/2 opacity-50" />
					<input class="field !pl-8" type="search" placeholder="Busca: despido, pensión, anticrético…" oninput={onSearch} />
				</label>
			</div>

			<div bind:this={grid} class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
				{#each visible as a (a.slug)}
					<a
						href={href(`/areas/${a.slug}`)}
						data-flip-id={a.slug}
						class="area-card card group relative flex min-w-0 flex-col overflow-hidden p-8 transition-shadow hover:shadow-2xl"
						data-cursor="Ver"
					>
						<div class="flex items-start justify-between">
							<span class="grid h-14 w-14 place-items-center rounded-2xl bg-emerald text-gold transition-transform duration-500 group-hover:rotate-[-8deg]">
								<Icon name={a.icon} size={28} />
							</span>
							<span class="font-mono text-xs text-ink/40">{a.n}</span>
						</div>
						<h2 class="display mt-10 text-4xl">{a.name}</h2>
						<p class="mt-3 text-ink/65">{a.short}</p>
						<p class="mt-8 flex items-center justify-between border-t border-ink/10 pt-5 text-sm">
							<span class="text-ink/50">{a.group}</span>
							<span class="inline-flex items-center gap-2 font-semibold text-emerald-2">Ver área <Icon name="arrow" size={16} class="transition-transform group-hover:translate-x-1" /></span>
						</p>
					</a>
				{/each}
			</div>
			{#if !visible.length}
				<p class="py-16 text-center text-ink/60">No encontramos ese tema. <a class="underline" href={href('/orientador')}>Prueba con el orientador</a> o escríbenos.</p>
			{/if}
		</div>
	</section>
</div>
