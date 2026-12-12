<script lang="ts">
	/** Autodiagnóstico: micro-compromiso antes de reservar (no guarda ni envía nada) */
	import { selfCheck } from '#lib/curso/site.ts';
	import { fx } from '#lib/curso/fx.ts';
	import { scrollToTarget } from '#lib/curso/motion.ts';
	import Icon from '#lib/curso/components/Icon.svelte';

	type A = 'si' | 'no' | 'nose' | null;
	let answers = $state<A[]>(selfCheck.map(() => null));

	const answered = $derived(answers.filter(Boolean).length);
	const score = $derived(answers.filter((a) => a === 'si').length);
	const pct = $derived(Math.round((score / selfCheck.length) * 100));
	const done = $derived(answered === selfCheck.length);
	const level = $derived(
		!done
			? { t: 'Responde las 6 preguntas', c: 'var(--color-mute)', m: 'Tu nivel de protección aparecerá aquí.' }
			: pct >= 84
				? { t: 'Bien blindado', c: 'var(--color-safe)', m: 'Vas por buen camino. La sesión te dará el criterio para confirmar cada paso y ayudar a tu familia.' }
				: pct >= 50
					? { t: 'Protección parcial', c: 'var(--color-amber)', m: 'Tienes puntos ciegos que pueden costarte caro. La sesión del lunes está hecha para cerrarlos.' }
					: { t: 'Patrimonio expuesto', c: 'var(--color-risk)', m: 'Hoy decides con información incompleta. Una noche puede cambiar eso: reserva tu lugar.' }
	);
	// arco del medidor (semicírculo de radio 90)
	const ARC = Math.PI * 90;
	const dash = $derived(done ? (pct / 100) * ARC : (answered / selfCheck.length) * ARC * 0.15);
</script>

<section id="diagnostico" use:fx class="relative overflow-hidden bg-ink-2 py-28 md:py-36">
	<div class="blueprint absolute inset-0 opacity-50" aria-hidden="true"></div>
	<div class="wrap relative grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
		<div>
			<p class="eyebrow" data-reveal>Autodiagnóstico de 30 segundos</p>
			<h2 class="display h-md mt-6 text-balance" data-split>¿Qué tan blindado está tu patrimonio hoy?</h2>
			<p class="mt-4 text-sm text-mute" data-reveal>Responde con sinceridad. Nada se guarda ni se envía: es solo para ti.</p>

			<ol class="mt-10 space-y-3">
				{#each selfCheck as q, i}
					<li class="q glass !rounded-2xl p-4 md:p-5" class:is-done={answers[i]} data-reveal>
						<p class="flex gap-3 text-[0.98rem] leading-snug"><span class="font-mono text-xs text-gold">0{i + 1}</span>{q}</p>
						<div class="mt-3 flex flex-wrap gap-2 pl-7" role="radiogroup" aria-label="Respuesta a la pregunta {i + 1}">
							{#each [['si', 'Sí'], ['no', 'No'], ['nose', 'No estoy seguro']] as [v, l]}
								<button
									type="button"
									role="radio"
									aria-checked={answers[i] === v}
									class="opt"
									class:sel={answers[i] === v}
									data-v={v}
									onclick={() => (answers[i] = v as A)}>{l}</button
								>
							{/each}
						</div>
					</li>
				{/each}
			</ol>
		</div>

		<div class="lg:sticky lg:top-32">
			<div class="glass relative overflow-hidden p-8 text-center md:p-10" aria-live="polite">
				<svg viewBox="0 0 220 130" class="mx-auto w-full max-w-[20rem]" aria-hidden="true">
					<defs>
						<linearGradient id="gauge" x1="0" x2="1">
							<stop offset="0" stop-color="#e0644f" />
							<stop offset=".5" stop-color="#eda43a" />
							<stop offset="1" stop-color="#46b383" />
						</linearGradient>
					</defs>
					<path d="M20 115a90 90 0 0 1 180 0" fill="none" stroke="rgb(255 255 255 / .08)" stroke-width="14" stroke-linecap="round" />
					<path
						d="M20 115a90 90 0 0 1 180 0"
						fill="none"
						stroke="url(#gauge)"
						stroke-width="14"
						stroke-linecap="round"
						stroke-dasharray="{dash} {ARC}"
						class="transition-[stroke-dasharray] duration-1000 ease-[var(--ease-out-expo)]"
					/>
					{#each Array(11) as _, k}
						{@const a = Math.PI - (k / 10) * Math.PI}
						<line x1={110 + Math.cos(a) * 70} y1={115 - Math.sin(a) * 70} x2={110 + Math.cos(a) * 64} y2={115 - Math.sin(a) * 64} stroke="rgb(255 255 255 / .25)" stroke-width="1.5" />
					{/each}
				</svg>
				<p class="-mt-10 font-display text-6xl tabular-nums" style="color:{level.c}">{done ? pct : '—'}<span class="text-2xl">{done ? '%' : ''}</span></p>
				<p class="mt-3 font-mono text-xs tracking-[0.24em] uppercase" style="color:{level.c}">{level.t}</p>
				<p class="mx-auto mt-4 max-w-sm text-ivory/75">{level.m}</p>
				<p class="mt-3 font-mono text-[0.62rem] tracking-[0.2em] text-mute uppercase">{answered}/{selfCheck.length} respondidas</p>

				{#if done}
					<button type="button" class="btn btn-gold mt-7 w-full" onclick={() => scrollToTarget('#reservar')}>
						Quiero cerrar mis puntos ciegos <Icon name="arrow" size={18} />
					</button>
					<button type="button" class="mt-3 text-xs text-mute underline-offset-4 hover:underline" onclick={() => (answers = selfCheck.map(() => null))}>Volver a empezar</button>
				{/if}
			</div>
		</div>
	</div>
</section>

<style>
	.q {
		transition: border-color 0.5s;
	}
	.q.is-done {
		border-color: color-mix(in oklab, var(--color-gold) 35%, transparent);
	}
	.opt {
		padding: 0.45rem 0.95rem;
		border-radius: 999px;
		font-size: 0.82rem;
		border: 1px solid color-mix(in oklab, var(--color-ivory) 18%, transparent);
		color: color-mix(in oklab, var(--color-ivory) 75%, transparent);
		transition:
			background-color 0.35s,
			color 0.35s,
			border-color 0.35s,
			transform 0.35s var(--ease-out-expo);
	}
	.opt:hover {
		border-color: var(--color-gold);
	}
	.opt.sel {
		transform: scale(1.04);
		color: var(--color-ink);
		border-color: transparent;
	}
	.opt.sel[data-v='si'] {
		background: var(--color-safe);
	}
	.opt.sel[data-v='no'] {
		background: var(--color-risk);
		color: #fff;
	}
	.opt.sel[data-v='nose'] {
		background: var(--color-amber);
	}
</style>
