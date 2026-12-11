<script lang="ts">
	import { site } from '#lib/site.ts';

	const ba = site.beforeAfter;
	let v = $state(50);
</script>

<section class="on-light relative py-28 md:py-40" aria-labelledby="ba-t">
	<div class="wrap">
		<div class="mb-14 grid gap-6 lg:grid-cols-2 lg:items-end">
			<div class="min-w-0">
				<p class="eyebrow mb-6">Antes / después</p>
				<h2 id="ba-t" class="display h-lg" data-split>Una pregunta a tiempo <em class="italic text-emerald-2">cambia la historia.</em></h2>
			</div>
			<p class="min-w-0 text-ink/70" data-reveal>Arrastra la línea para comparar el mismo caso con y sin orientación legal.</p>
		</div>

		<div class="ba relative isolate min-h-[34rem] overflow-hidden rounded-[2rem] select-none md:min-h-[28rem]" style="--v: {v}%" data-reveal>
			<!-- Antes -->
			<div class="absolute inset-0 grid bg-[#d9d4c6] p-8 text-ink md:p-14">
				<div class="max-w-md">
					<p class="font-mono text-xs tracking-[0.25em] text-ink/50 uppercase">Escenario A</p>
					<h3 class="display mt-3 text-4xl md:text-5xl">{ba.before.title}</h3>
					<ol class="mt-8 space-y-4">
						{#each ba.before.items as it, i}
							<li class="flex gap-4 text-ink/75"><span class="font-mono text-xs text-ink/40">0{i + 1}</span>{it}</li>
						{/each}
					</ol>
				</div>
			</div>
			<!-- Después -->
			<div class="after absolute inset-0 grid justify-end bg-emerald p-8 text-ivory md:p-14">
				<div class="max-w-md md:text-right">
					<p class="font-mono text-xs tracking-[0.25em] text-gold uppercase">Escenario B</p>
					<h3 class="display mt-3 text-4xl md:text-5xl"><span class="gold-text">{ba.after.title}</span></h3>
					<ol class="mt-8 space-y-4">
						{#each ba.after.items as it, i}
							<li class="flex gap-4 text-ivory/80 md:flex-row-reverse"><span class="font-mono text-xs text-gold">0{i + 1}</span>{it}</li>
						{/each}
					</ol>
				</div>
			</div>
			<!-- Divisor -->
			<div class="handle pointer-events-none absolute inset-y-0 z-10 w-px bg-gold" aria-hidden="true">
				<span class="absolute top-1/2 left-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-gold font-mono text-ink shadow-xl">⟷</span>
			</div>
			<input
				type="range"
				min="0"
				max="100"
				bind:value={v}
				class="absolute inset-0 z-20 h-full w-full cursor-ew-resize opacity-0"
				aria-label="Comparar escenario sin orientación y con orientación"
				data-cursor="Arrastra"
			/>
		</div>
		<p class="mt-4 font-mono text-[10px] tracking-widest text-ink/50 uppercase">{ba.note}</p>
	</div>
</section>

<style>
	.after {
		clip-path: inset(0 0 0 var(--v));
	}
	.handle {
		left: var(--v);
	}
</style>
