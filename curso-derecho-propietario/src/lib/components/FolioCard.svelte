<script lang="ts">
	/**
	 * Ilustración: un "Folio Real" de ejemplo que se escanea y marca alertas.
	 * Datos ficticios — solo para explicar visualmente qué se revisa.
	 */
	import Icon from './Icon.svelte';

	const rows = [
		{ k: 'Titularidad', v: 'Titular inscrito: J. P. M. (ejemplo)', s: 'ok' },
		{ k: 'Superficie', v: '250,00 m² · coincide con el plano', s: 'ok' },
		{ k: 'Gravámenes', v: 'Hipoteca vigente a favor de entidad financiera', s: 'risk' },
		{ k: 'Anotaciones', v: 'Anotación preventiva por demanda', s: 'risk' },
		{ k: 'Impuestos', v: 'Gestiones pendientes de pago', s: 'warn' }
	];
</script>

<div class="folio" data-tilt>
	<div class="sheet">
		<div class="head">
			<div>
				<p class="font-mono text-[0.58rem] tracking-[0.28em] text-gold-3 uppercase">Registro · Derechos Reales</p>
				<p class="mt-1 font-display text-[1.35rem] leading-tight text-ink">Folio Real</p>
			</div>
			<div class="stamp">
				<span>EJEMPLO</span>
			</div>
		</div>
		<p class="font-mono text-[0.62rem] text-ink/45">Matrícula N.° 0.00.0.00.0000000 · Lote 00, Mz. 0</p>

		<ul class="mt-4 space-y-2">
			{#each rows as r, i}
				<li class="row {r.s}" style="--i:{i}">
					<span class="k">{r.k}</span>
					<span class="v">{r.v}</span>
					<span class="flag" aria-hidden="true">
						<Icon name={r.s === 'ok' ? 'check' : 'alert'} size={13} stroke={2.2} />
					</span>
				</li>
			{/each}
		</ul>

		<div class="verdict">
			<span class="font-mono text-[0.6rem] tracking-[0.2em] uppercase">Diagnóstico</span>
			<span class="font-display text-lg">3 alertas antes de firmar</span>
		</div>
		<div class="beam" aria-hidden="true"></div>
	</div>

	<div class="badge b1"><Icon name="check" size={14} stroke={2.4} /> Titular verificado</div>
	<div class="badge b2"><Icon name="alert" size={14} stroke={2.2} /> Gravamen detectado</div>
	<p class="caption">Ilustración con datos ficticios</p>
</div>

<style>
	.folio {
		position: relative;
		width: min(100%, 27rem);
		margin-inline: auto;
		--mx: 50%;
		--my: 50%;
	}
	.sheet {
		position: relative;
		overflow: hidden;
		border-radius: 1.4rem;
		padding: 1.6rem 1.5rem 1.4rem;
		background:
			radial-gradient(circle at var(--mx) var(--my), rgb(255 255 255 / 0.9), transparent 55%),
			linear-gradient(170deg, #fffdf7, #f1ead9);
		color: var(--color-ink);
		box-shadow:
			0 50px 90px -40px rgb(0 0 0 / 0.9),
			0 0 0 1px rgb(255 255 255 / 0.5) inset,
			0 0 0 8px color-mix(in oklab, var(--color-gold) 12%, transparent);
	}
	.sheet::before {
		/* guilloché sutil */
		content: '';
		position: absolute;
		inset: 0;
		opacity: 0.08;
		background: repeating-radial-gradient(circle at 110% -10%, var(--color-gold-3) 0 1px, transparent 1px 9px);
		pointer-events: none;
	}
	.head {
		display: flex;
		justify-content: space-between;
		align-items: flex-start;
		gap: 1rem;
	}
	.stamp {
		display: grid;
		place-items: center;
		width: 4.2rem;
		height: 4.2rem;
		border-radius: 50%;
		border: 1.5px dashed var(--color-gold-3);
		color: var(--color-gold-3);
		font-family: var(--font-mono);
		font-size: 0.55rem;
		letter-spacing: 0.18em;
		transform: rotate(-14deg);
	}
	.row {
		position: relative;
		display: grid;
		grid-template-columns: 6.2rem 1fr auto;
		gap: 0.6rem;
		align-items: center;
		padding: 0.62rem 0.75rem;
		border-radius: 0.7rem;
		background: rgb(5 13 26 / 0.035);
		font-size: 0.78rem;
		animation: hl 6s var(--ease-out-expo) infinite;
		animation-delay: calc(var(--i) * 0.55s + 0.4s);
	}
	.k {
		font-family: var(--font-mono);
		font-size: 0.6rem;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		color: rgb(5 13 26 / 0.5);
	}
	.v {
		color: rgb(5 13 26 / 0.82);
		line-height: 1.35;
	}
	.flag {
		display: grid;
		place-items: center;
		width: 1.45rem;
		height: 1.45rem;
		border-radius: 50%;
		color: #fff;
		opacity: 0;
		transform: scale(0.4);
		animation: pop 6s var(--ease-out-expo) infinite;
		animation-delay: calc(var(--i) * 0.55s + 0.4s);
	}
	.ok .flag {
		background: var(--color-safe);
	}
	.risk .flag {
		background: var(--color-risk);
	}
	.warn .flag {
		background: var(--color-amber);
	}
	@keyframes pop {
		0% {
			opacity: 0;
			transform: scale(0.4);
		}
		6%,
		88% {
			opacity: 1;
			transform: scale(1);
		}
		100% {
			opacity: 0;
			transform: scale(0.6);
		}
	}
	@keyframes hl {
		0% {
			background: rgb(5 13 26 / 0.035);
		}
		5% {
			background: color-mix(in oklab, var(--color-gold) 22%, transparent);
		}
		14%,
		100% {
			background: rgb(5 13 26 / 0.035);
		}
	}
	.risk {
		box-shadow: inset 3px 0 0 color-mix(in oklab, var(--color-risk) 70%, transparent);
	}
	.warn {
		box-shadow: inset 3px 0 0 color-mix(in oklab, var(--color-amber) 70%, transparent);
	}
	.verdict {
		margin-top: 1.1rem;
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		gap: 1rem;
		padding-top: 0.9rem;
		border-top: 1px dashed rgb(5 13 26 / 0.18);
		color: var(--color-risk);
	}
	.beam {
		position: absolute;
		left: 0;
		right: 0;
		top: 0;
		height: 4.5rem;
		background: linear-gradient(180deg, transparent, color-mix(in oklab, var(--color-gold) 28%, transparent) 85%, var(--color-gold) 100%);
		mix-blend-mode: multiply;
		animation: scan 6s cubic-bezier(0.65, 0, 0.35, 1) infinite;
		pointer-events: none;
	}
	@keyframes scan {
		0% {
			transform: translateY(-5rem);
			opacity: 0;
		}
		8% {
			opacity: 1;
		}
		55% {
			transform: translateY(22rem);
			opacity: 1;
		}
		62%,
		100% {
			transform: translateY(24rem);
			opacity: 0;
		}
	}
	.badge {
		position: absolute;
		display: inline-flex;
		align-items: center;
		gap: 0.45rem;
		padding: 0.55rem 0.9rem;
		border-radius: 999px;
		font-size: 0.75rem;
		font-weight: 600;
		white-space: nowrap;
		box-shadow: 0 18px 40px -16px rgb(0 0 0 / 0.7);
		animation: float 6s ease-in-out infinite;
	}
	.b1 {
		top: 18%;
		left: -1.5rem;
		background: var(--color-ink-2);
		color: var(--color-safe);
		border: 1px solid color-mix(in oklab, var(--color-safe) 40%, transparent);
	}
	.b2 {
		bottom: 22%;
		right: -1.5rem;
		background: var(--color-ink-2);
		color: #ff8b77;
		border: 1px solid color-mix(in oklab, var(--color-risk) 45%, transparent);
		animation-delay: -3s;
	}
	@keyframes float {
		50% {
			transform: translateY(-10px);
		}
	}
	@media (max-width: 520px) {
		.b1 {
			left: -0.4rem;
			top: -1rem;
		}
		.b2 {
			right: -0.4rem;
			bottom: 0.4rem;
		}
		.row {
			grid-template-columns: 5.2rem 1fr auto;
		}
	}
	/* Menos movimiento: alertas fijas y sin escáner */
	@media (prefers-reduced-motion: reduce) {
		.flag {
			animation: none;
			opacity: 1;
			transform: none;
		}
		.beam {
			display: none;
		}
	}
	:global(html.reduce-motion) .flag {
		animation: none;
		opacity: 1;
		transform: none;
	}
	:global(html.reduce-motion) .beam {
		display: none;
	}
	.caption {
		margin-top: 0.9rem;
		text-align: center;
		font-family: var(--font-mono);
		font-size: 0.6rem;
		letter-spacing: 0.18em;
		text-transform: uppercase;
		color: var(--color-mute);
	}
</style>
