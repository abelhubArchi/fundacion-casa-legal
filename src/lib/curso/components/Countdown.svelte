<script lang="ts">
	/**
	 * Contador regresivo hacia el lunes 21 de diciembre, 20:00 (Bolivia).
	 * Cada dígito "rueda" al cambiar. Muestra "EN VIVO" durante la sesión.
	 */
	import { clock, remaining, phaseAt, pad } from '#lib/curso/state.svelte.ts';

	let { variant = 'hero' }: { variant?: 'hero' | 'mini' } = $props();

	const r = $derived(remaining(clock.now));
	const phase = $derived(phaseAt(clock.now));
	const units = $derived([
		{ v: pad(r.d), l: 'Días' },
		{ v: pad(r.h), l: 'Horas' },
		{ v: pad(r.m), l: 'Min' },
		{ v: pad(r.s), l: 'Seg' }
	]);
	const label = $derived(`Faltan ${r.d} días, ${r.h} horas y ${r.m} minutos`);
</script>

{#if phase === 'live'}
	<div class="live {variant}" role="status">
		<span class="dot"></span> EN VIVO AHORA
	</div>
{:else if phase === 'after'}
	<div class="ended {variant}" role="status">La sesión en vivo ya se realizó · rinde tu examen</div>
{:else if variant === 'mini'}
	<span class="mini font-mono tabular-nums" aria-label={label}>
		{#each units as u, i}
			<span>{u.v}<small>{u.l[0].toLowerCase()}</small></span>{#if i < 3}<i>:</i>{/if}
		{/each}
	</span>
{:else}
	<div class="cd" role="timer" aria-label={label}>
		{#each units as u, i}
			<div class="unit">
				<div class="digits" aria-hidden="true">
					{#each u.v.split('') as ch, j (j + '-' + ch)}
						<span class="digit">{ch}</span>
					{/each}
				</div>
				<span class="lbl">{u.l}</span>
			</div>
			{#if i < 3}<span class="sep" aria-hidden="true">:</span>{/if}
		{/each}
	</div>
{/if}

<style>
	.cd {
		display: inline-flex;
		align-items: flex-start;
		gap: clamp(0.2rem, 1.2vw, 0.9rem);
	}
	.unit {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.55rem;
	}
	.digits {
		display: flex;
		gap: 0.2rem;
	}
	.digit {
		display: grid;
		place-items: center;
		width: clamp(1.8rem, 5.2vw, 3.4rem);
		height: clamp(2.9rem, 7vw, 4.4rem);
		border-radius: 0.7rem;
		font-family: var(--font-display);
		font-size: clamp(1.7rem, 4.4vw, 2.9rem);
		font-variant-numeric: tabular-nums lining-nums;
		color: var(--color-ivory);
		background:
			linear-gradient(180deg, rgb(255 255 255 / 0.09), rgb(255 255 255 / 0.02) 50%, rgb(0 0 0 / 0.15) 50%, rgb(255 255 255 / 0.03)),
			var(--color-ink-2);
		border: 1px solid color-mix(in oklab, var(--color-gold) 26%, transparent);
		box-shadow:
			0 18px 30px -18px rgb(0 0 0 / 0.8),
			inset 0 1px 0 rgb(255 255 255 / 0.08);
		animation: roll 0.55s var(--ease-out-expo);
	}
	@keyframes roll {
		from {
			transform: perspective(300px) rotateX(-80deg);
			opacity: 0.2;
			color: var(--color-gold-2);
		}
		to {
			transform: none;
			opacity: 1;
		}
	}
	.lbl {
		font-family: var(--font-mono);
		font-size: 0.62rem;
		letter-spacing: 0.24em;
		text-transform: uppercase;
		color: var(--color-mute);
	}
	.sep {
		font-family: var(--font-display);
		font-size: clamp(1.5rem, 4vw, 2.6rem);
		line-height: clamp(2.9rem, 7vw, 4.4rem);
		color: var(--color-gold);
		animation: blink 1s steps(2) infinite;
	}
	@keyframes blink {
		50% {
			opacity: 0.25;
		}
	}
	.mini {
		display: inline-flex;
		align-items: baseline;
		gap: 0.2rem;
		font-size: 0.85rem;
	}
	.mini small {
		font-size: 0.65em;
		opacity: 0.6;
		margin-left: 1px;
	}
	.mini i {
		opacity: 0.4;
		font-style: normal;
	}
	.live,
	.ended {
		display: inline-flex;
		align-items: center;
		gap: 0.6rem;
		font-family: var(--font-mono);
		letter-spacing: 0.18em;
		font-size: 0.8rem;
	}
	.live.hero {
		font-size: 1.1rem;
		padding: 1rem 1.6rem;
		border-radius: 999px;
		background: color-mix(in oklab, var(--color-risk) 18%, transparent);
		border: 1px solid var(--color-risk);
	}
	.ended.hero {
		padding: 1rem 1.4rem;
		border-radius: 1rem;
		border: 1px solid color-mix(in oklab, var(--color-gold) 40%, transparent);
		letter-spacing: 0.06em;
	}
	.dot {
		width: 0.6rem;
		height: 0.6rem;
		border-radius: 50%;
		background: var(--color-risk);
		box-shadow: 0 0 0 0 var(--color-risk);
		animation: ping 1.4s infinite;
	}
	@keyframes ping {
		to {
			box-shadow: 0 0 0 10px transparent;
		}
	}
</style>
