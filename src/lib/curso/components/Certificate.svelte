<script lang="ts">
	/**
	 * Certificado de Valor (vista previa imprimible, A4 apaisado).
	 * Todo se dimensiona en unidades cqw para que escale igual en pantalla y al imprimir.
	 */
	import { site, certification } from '#lib/curso/site.ts';
	import { asset } from '$app/paths';
	import Seal from './Seal.svelte';

	let {
		name,
		score,
		total,
		code,
		status
	}: { name: string; score: number; total: number; code: string; status: 'demo' | 'pending' | 'valid' } = $props();

	const watermark = $derived(status === 'demo' ? 'VISTA PREVIA · SIN VALIDEZ' : status === 'pending' ? 'PENDIENTE DE VERIFICACIÓN' : '');
</script>

<div id="certificado-imprimible" class="cert-wrap">
	<article class="cert" aria-label="Certificado de Valor a nombre de {name}">
		<div class="frame-outer"></div>
		<div class="frame-inner"></div>
		<svg class="guilloche" viewBox="0 0 400 280" preserveAspectRatio="none" aria-hidden="true">
			{#each Array(14) as _, i}
				<ellipse cx="0" cy="0" rx={60 + i * 9} ry={40 + i * 7} fill="none" stroke="#d4a64a" stroke-width=".35" opacity=".5" />
				<ellipse cx="400" cy="280" rx={60 + i * 9} ry={40 + i * 7} fill="none" stroke="#d4a64a" stroke-width=".35" opacity=".5" />
			{/each}
		</svg>

		<header class="top">
			<img class="logo-top" src={asset('brand/logo-mark-640.webp')} alt="" />
			<p class="org">{site.org}</p>
			<p class="sub">Programa de formación ciudadana · {site.courseName}</p>
		</header>

		<p class="title">Certificado de Valor</p>
		<p class="grant">Se otorga el presente certificado a</p>
		<p class="name">{name}</p>
		<div class="rule"></div>
		<p class="body">
			por haber participado en la sesión en vivo <em>“{site.courseName}: protege tu patrimonio antes de firmar”</em>, dictada por
			{site.instructorFull} el <strong>21 de diciembre de 2026</strong>, y haber aprobado el examen de evaluación con una calificación de
			<strong>{score}/{total}</strong>.
		</p>

		<footer class="foot">
			<div class="code">
				<span>Código de verificación</span>
				<strong>{code}</strong>
				<span>La Paz, Bolivia</span>
			</div>

			<div class="medal" aria-hidden="true">
				<div class="ribbon r1"></div>
				<div class="ribbon r2"></div>
				<div class="disc"><Seal size={96} text="CERTIFICADO DE VALOR · 2026 · " /></div>
			</div>

			<div class="sign">
				{#if certification.signatureImage}
					<img src={certification.signatureImage} alt="Firma de {site.instructorFull}" />
				{:else}
					<span class="sign-space"></span>
				{/if}
				<span class="line"></span>
				<strong>Dr. {site.instructorFull}</strong>
				<span>Instructor · por {site.org}</span>
			</div>
		</footer>

		{#if watermark}
			<div class="wm" aria-hidden="true"><span>{watermark}</span></div>
		{/if}
	</article>
</div>

<style>
	.cert-wrap {
		container-type: inline-size;
		width: 100%;
	}
	.cert {
		position: relative;
		aspect-ratio: 297 / 210;
		overflow: hidden;
		color: #1a1a1a;
		background:
			radial-gradient(70% 60% at 50% 45%, #fffdf8, transparent 75%),
			linear-gradient(160deg, #fbf6ea, #f3ead6);
		font-family: var(--font-sans);
		display: flex;
		flex-direction: column;
		align-items: center;
		padding: 5.2cqw 8cqw 4cqw;
		text-align: center;
		box-shadow: 0 50px 100px -50px rgb(0 0 0 / 0.6);
	}
	.frame-outer,
	.frame-inner {
		position: absolute;
		pointer-events: none;
	}
	.frame-outer {
		inset: 1.6cqw;
		border: 0.35cqw solid #c79a3e;
	}
	.frame-inner {
		inset: 2.4cqw;
		border: 0.1cqw solid #c79a3e;
		outline: 0.1cqw solid rgb(12 34 66 / 0.35);
		outline-offset: -0.7cqw;
	}
	.guilloche {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		pointer-events: none;
	}
	.top {
		position: relative;
		display: flex;
		flex-direction: column;
		align-items: center;
	}
	.logo-top {
		width: 8.5cqw;
		height: auto;
		filter: drop-shadow(0 0.3cqw 0.5cqw rgb(0 0 0 / 0.25));
	}
	.org {
		margin-top: 0.8cqw;
		font-family: var(--font-display);
		font-size: 1.9cqw;
		letter-spacing: 0.3em;
		text-transform: uppercase;
		color: #0c2242;
	}
	.sub {
		font-family: var(--font-mono);
		font-size: 0.9cqw;
		letter-spacing: 0.25em;
		text-transform: uppercase;
		color: #9a7326;
		margin-top: 0.3cqw;
	}
	.title {
		position: relative;
		margin-top: 1.4cqw;
		font-family: var(--font-script);
		font-size: 6.2cqw;
		line-height: 1.1;
		color: #9a7326;
	}
	.grant {
		font-size: 1.15cqw;
		letter-spacing: 0.2em;
		text-transform: uppercase;
		color: #555;
	}
	.name {
		position: relative;
		margin-top: 1.2cqw;
		max-width: 100%;
		font-family: var(--font-display);
		font-style: italic;
		font-size: 4.4cqw;
		line-height: 1.1;
		color: #0c2242;
		overflow-wrap: anywhere;
	}
	.rule {
		width: 40cqw;
		height: 0.12cqw;
		margin-top: 1cqw;
		background: linear-gradient(90deg, transparent, #c79a3e, transparent);
	}
	.body {
		position: relative;
		max-width: 66cqw;
		margin-top: 1.5cqw;
		font-size: 1.32cqw;
		line-height: 1.6;
		color: #333;
	}
	.foot {
		position: relative;
		margin-top: auto;
		width: 100%;
		display: grid;
		grid-template-columns: 1fr auto 1fr;
		align-items: end;
		gap: 2cqw;
	}
	.code {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 0.2cqw;
		font-size: 0.85cqw;
		color: #666;
		text-align: left;
	}
	.code strong {
		font-family: var(--font-mono);
		font-size: 1.15cqw;
		letter-spacing: 0.08em;
		color: #0c2242;
	}
	.medal {
		position: relative;
		width: 10cqw;
		height: 11cqw;
	}
	.disc {
		position: absolute;
		top: 0;
		left: 0;
		width: 10cqw;
		height: 10cqw;
		border-radius: 50%;
		display: grid;
		place-items: center;
		background: radial-gradient(circle at 35% 30%, #fff3c9, #e8bf5f 45%, #a9792a);
		box-shadow:
			0 0.6cqw 1.4cqw -0.4cqw rgb(0 0 0 / 0.35),
			inset 0 0 0 0.3cqw rgb(255 255 255 / 0.35);
	}
	.disc :global(svg) {
		width: 8.6cqw;
		height: 8.6cqw;
		filter: sepia(0.4) brightness(0.55) contrast(1.2);
	}
	.ribbon {
		position: absolute;
		top: 6cqw;
		width: 3cqw;
		height: 5cqw;
		background: #0c2242;
	}
	.r1 {
		left: 2.2cqw;
		transform: rotate(14deg);
		clip-path: polygon(0 0, 100% 0, 100% 100%, 50% 82%, 0 100%);
	}
	.r2 {
		right: 2.2cqw;
		transform: rotate(-14deg);
		clip-path: polygon(0 0, 100% 0, 100% 100%, 50% 82%, 0 100%);
		background: #1f4f94;
	}
	.sign {
		display: flex;
		flex-direction: column;
		align-items: flex-end;
		gap: 0.2cqw;
		font-size: 0.9cqw;
		color: #666;
		text-align: right;
	}
	.sign img {
		height: 5cqw;
		object-fit: contain;
	}
	.sign-space {
		height: 4cqw;
	}
	.sign .line {
		width: 24cqw;
		height: 0.1cqw;
		background: #333;
		margin-bottom: 0.4cqw;
	}
	.sign strong {
		font-family: var(--font-display);
		font-size: 1.35cqw;
		color: #0c2242;
		font-weight: 500;
	}
	.wm {
		position: absolute;
		inset: 0;
		display: grid;
		place-items: center;
		pointer-events: none;
	}
	.wm span {
		transform: rotate(-18deg);
		font-family: var(--font-mono);
		font-size: 4.2cqw;
		font-weight: 500;
		letter-spacing: 0.12em;
		color: rgb(224 100 79 / 0.22);
		border: 0.4cqw solid rgb(224 100 79 / 0.22);
		padding: 1cqw 3cqw;
		white-space: nowrap;
	}
</style>
