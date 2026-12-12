<script lang="ts">
	/**
	 * Neuro-conexión: comparador deslizable "A ciegas" vs "Con filtro legal"
	 * + tabla "Lo que te ocultan / Lo que vas a dominar".
	 */
	import { onMount } from 'svelte';
	import { contrast } from '#lib/curso/site.ts';
	import { fx } from '#lib/curso/fx.ts';
	import Icon from '#lib/curso/components/Icon.svelte';

	let pos = $state(50);
	let box: HTMLDivElement;
	let dragging = false;
	let mobile = $state(false);

	onMount(() => {
		const mq = window.matchMedia('(max-width: 767.98px)');
		const sync = () => {
			mobile = mq.matches;
			pos = mobile ? 100 : 50;
		};
		sync();
		mq.addEventListener('change', sync);
		return () => mq.removeEventListener('change', sync);
	});

	function setFrom(e: PointerEvent) {
		const r = box.getBoundingClientRect();
		pos = Math.min(96, Math.max(4, ((e.clientX - r.left) / r.width) * 100));
	}
</script>

<section id="conexion" use:fx class="relative overflow-hidden py-28 md:py-40">
	<div class="glow pointer-events-none absolute top-1/3 left-1/2 -z-0 h-[40rem] w-[40rem] -translate-x-1/2 rounded-full" aria-hidden="true"></div>
	<div class="wrap relative">
		<div class="mx-auto max-w-3xl text-center">
			<p class="eyebrow justify-center" data-reveal>Por qué tanta gente pierde dinero o tiempo en inmuebles</p>
			<h2 class="display h-lg mt-6 text-balance" data-split>
				La diferencia no es la suerte. <span class="italic text-gold">Es el filtro.</span>
			</h2>
			<p class="lead mx-auto mt-6" data-reveal>Desliza para ver cómo decide quien confía a ciegas y cómo decide quien aplica un filtro legal antes de firmar.</p>
		</div>

		<!-- En celular: selector de dos opciones en lugar del arrastre -->
		<div class="mx-auto mt-12 flex w-fit rounded-full border border-ivory/15 p-1 md:hidden" role="tablist" aria-label="Elegir comparación">
			<button type="button" role="tab" aria-selected={pos > 50} class="seg" class:on-bad={pos > 50} onclick={() => (pos = 100)}>A ciegas</button>
			<button type="button" role="tab" aria-selected={pos <= 50} class="seg" class:on-good={pos <= 50} onclick={() => (pos = 0)}>Con filtro legal</button>
		</div>

		<!-- Comparador -->
		<div
			bind:this={box}
			class="compare relative mt-6 md:mt-16 overflow-hidden rounded-[2rem] select-none"
			style="--p:{pos}%"
			role="group"
			aria-label="Comparación entre decidir a ciegas y decidir con filtro legal"
			onpointerdown={(e) => {
				if (mobile) return;
				dragging = true;
				box.setPointerCapture(e.pointerId);
				setFrom(e);
			}}
			onpointermove={(e) => dragging && setFrom(e)}
			onpointerup={() => (dragging = false)}
			onpointercancel={() => (dragging = false)}
			data-reveal
		>
			<!-- Lado "con filtro" (fondo) -->
			<div class="side good">
				<div class="ml-auto w-full md:w-1/2 md:pl-12">
					<p class="tag text-safe"><Icon name="shield" size={16} /> Con filtro legal</p>
					<ul class="mt-6 space-y-4">
						{#each contrast.filter as t}
							<li class="flex gap-3"><span class="mt-1 text-safe"><Icon name="check" size={18} stroke={2.2} /></span><span>{t}</span></li>
						{/each}
					</ul>
					<p class="mt-8 font-display text-2xl text-gold-2 italic">Duerme tranquilo.</p>
				</div>
			</div>
			<!-- Lado "a ciegas" (recortado) -->
			<div class="side bad" aria-hidden={pos < 20}>
				<div class="w-full md:w-1/2 md:pr-12">
					<p class="tag text-risk"><Icon name="eye" size={16} /> A ciegas</p>
					<ul class="mt-6 space-y-4">
						{#each contrast.blind as t}
							<li class="flex gap-3"><span class="mt-1 text-risk"><Icon name="x" size={18} stroke={2.2} /></span><span>{t}</span></li>
						{/each}
					</ul>
					<p class="mt-8 font-display text-2xl text-risk italic">Y descubre el problema cuando ya pagó.</p>
				</div>
			</div>

			<div class="handle" aria-hidden="true"><span><Icon name="arrow" size={16} class="rotate-180" /><Icon name="arrow" size={16} /></span></div>
			<input
				type="range"
				min="4"
				max="96"
				bind:value={pos}
				class="sr-only"
				aria-label="Mover el comparador: izquierda muestra a ciegas, derecha muestra con filtro legal"
			/>
		</div>

		<!-- Lo que te ocultan vs lo que vas a dominar -->
		<div class="mt-24 grid gap-px overflow-hidden rounded-[2rem] border border-ivory/10 bg-ivory/10 md:grid-cols-2">
			<div class="bg-ink-2 p-7 md:p-10">
				<p class="font-mono text-[0.66rem] tracking-[0.24em] text-risk uppercase">Lo que te ocultan</p>
			</div>
			<div class="hidden bg-ink-3 p-7 md:block md:p-10">
				<p class="font-mono text-[0.66rem] tracking-[0.24em] text-gold uppercase">Lo que vas a dominar</p>
			</div>
			{#each contrast.pairs as p}
				<div class="bg-ink-2 p-7 md:p-10" data-reveal>
					<p class="font-display text-xl text-ivory/55 italic line-through decoration-risk/60 decoration-1">{p.hidden}</p>
				</div>
				<div class="bg-ink-3 p-7 md:p-10" data-reveal>
					<p class="mb-2 font-mono text-[0.6rem] tracking-[0.22em] text-gold uppercase md:hidden">Lo que vas a dominar</p>
					<p class="flex gap-3 text-lg"><span class="mt-1 text-gold"><Icon name="bolt" size={18} /></span>{p.master}</p>
				</div>
			{/each}
		</div>
	</div>
</section>

<style>
	.glow {
		background: radial-gradient(circle, color-mix(in oklab, var(--color-blue) 35%, transparent), transparent 65%);
	}
	.compare {
		display: grid;
		min-height: 30rem;
		cursor: ew-resize;
		touch-action: pan-y;
		border: 1px solid color-mix(in oklab, var(--color-blue-3) 14%, transparent);
	}
	.side {
		grid-area: 1 / 1;
		display: flex;
		align-items: center;
		padding: clamp(1.6rem, 4vw, 3.5rem);
		font-size: 1.02rem;
		line-height: 1.5;
	}
	.good {
		background:
			radial-gradient(80% 90% at 100% 50%, color-mix(in oklab, var(--color-safe) 16%, transparent), transparent 70%),
			linear-gradient(120deg, var(--color-ink-2), var(--color-navy));
	}
	.bad {
		clip-path: inset(0 calc(100% - var(--p)) 0 0);
		background:
			radial-gradient(80% 90% at 0% 50%, color-mix(in oklab, var(--color-risk) 16%, transparent), transparent 70%),
			linear-gradient(120deg, #1a1416, #120f13);
		filter: saturate(0.85);
	}
	.tag {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		font-family: var(--font-mono);
		font-size: 0.68rem;
		letter-spacing: 0.24em;
		text-transform: uppercase;
	}
	.handle {
		position: absolute;
		top: 0;
		bottom: 0;
		left: var(--p);
		width: 2px;
		transform: translateX(-1px);
		background: linear-gradient(transparent, var(--color-gold), transparent);
		pointer-events: none;
	}
	.handle span {
		position: absolute;
		top: 50%;
		left: 50%;
		display: flex;
		gap: 2px;
		align-items: center;
		justify-content: center;
		width: 3.4rem;
		height: 3.4rem;
		transform: translate(-50%, -50%);
		border-radius: 50%;
		color: var(--color-ink);
		background: linear-gradient(140deg, var(--color-gold-2), var(--color-amber));
		box-shadow:
			0 0 0 6px color-mix(in oklab, var(--color-gold) 20%, transparent),
			0 20px 40px -10px rgb(0 0 0 / 0.6);
	}
	.seg {
		padding: 0.6rem 1.2rem;
		border-radius: 999px;
		font-size: 0.85rem;
		color: color-mix(in oklab, var(--color-ivory) 60%, transparent);
		transition: background-color 0.4s, color 0.4s;
	}
	.seg.on-bad {
		background: var(--color-risk);
		color: #fff;
	}
	.seg.on-good {
		background: var(--color-safe);
		color: var(--color-ink);
	}
	@media (max-width: 767.98px) {
		.compare {
			cursor: default;
		}
		.handle {
			display: none;
		}
		.bad {
			transition: clip-path 0.8s var(--ease-out-expo);
		}
	}
</style>
