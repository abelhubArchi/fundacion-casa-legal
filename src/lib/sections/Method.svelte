<script lang="ts">
	import { site } from '#lib/site.ts';
</script>

<section class="relative overflow-hidden bg-ink py-28 md:py-40" aria-labelledby="metodo-t">
	<div class="wrap">
		<div class="mb-20 max-w-3xl">
			<p class="eyebrow mb-6">Proceso de trabajo</p>
			<h2 id="metodo-t" class="display h-lg" data-split>El método <span class="gold-text">C·A·S·A</span></h2>
			<p class="lead mt-6" data-reveal>Cuatro pasos, tan sencillos como el nombre que llevamos. Así acompañamos cada consulta.</p>
		</div>

		<div class="relative">
			<svg class="pointer-events-none absolute top-[3.2rem] left-0 hidden h-8 w-full text-gold lg:block" viewBox="0 0 1000 30" preserveAspectRatio="none" fill="none" data-draw aria-hidden="true">
				<path d="M0 15 C 120 -5, 200 35, 330 15 S 540 -5, 660 15 S 880 35, 1000 15" stroke="currentColor" stroke-width="1.2" />
			</svg>
			<ol class="grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8" data-reveal="stagger">
				{#each site.process as p, i}
					<li class="relative min-w-0">
						<span class="relative z-10 grid h-[6.5rem] w-[6.5rem] place-items-center rounded-full border border-gold/40 bg-ink">
							<span class="display text-6xl text-gold">{p.l}</span>
						</span>
						<p class="mt-8 font-mono text-xs tracking-[0.25em] text-ivory/40">PASO 0{i + 1}</p>
						<h3 class="display mt-2 text-3xl">{p.title}</h3>
						<p class="mt-3 text-ivory/65">{p.text}</p>
					</li>
				{/each}
			</ol>
		</div>
	</div>
</section>
