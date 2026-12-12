<script lang="ts">
	/**
	 * "Del terreno al título" — escena fija (sticky) que se arma por capas con el scroll:
	 * terreno → plano → muros → techo → título inscrito. Cada capa tiene su propio parallax.
	 * Usa position: sticky (sin pin-spacer) para funcionar igual en celular y escritorio.
	 */
	import { onMount } from 'svelte';
	import { asset } from '$app/paths';
	import { gsap, prefersReduced } from '#lib/curso/motion.ts';

	const steps = [
		{ k: 'El terreno', t: '¿Existe en el registro?', d: 'Antes que nada: que el lote exista en Derechos Reales y en catastro, con colindancias que coincidan en el papel y en el suelo.' },
		{ k: 'El plano', t: '¿Coincide con la realidad?', d: 'Planos aprobados, superficie real y documentación municipal en orden. Aquí se traban la mayoría de los trámites.' },
		{ k: 'Los muros', t: '¿Está al día?', d: 'Impuestos pagados y sin observaciones ni anotaciones que frenen una venta, un anticrético o una herencia.' },
		{ k: 'El techo legal', t: '¿Hay cargas ocultas?', d: 'Hipotecas, embargos, restricciones: lo que nadie te cuenta y que el Folio Real sí muestra.' },
		{ k: 'El título', t: 'Ahora sí, es tuyo.', d: 'Derecho propietario inscrito y consolidado. Un patrimonio que puedes heredar, vender o proteger con tranquilidad.' }
	];

	let root: HTMLElement;
	let active = $state(0);
	let reduced = $state(false);

	onMount(() => {
		reduced = prefersReduced();
		if (reduced) {
			active = steps.length - 1;
			return;
		}
		const q = (s: string) => root.querySelectorAll(s);
		const tl = gsap.timeline({
			defaults: { ease: 'none' },
			scrollTrigger: {
				trigger: root,
				start: 'top top',
				end: 'bottom bottom',
				scrub: 1,
				onUpdate: (st) => (active = Math.min(steps.length - 1, Math.floor(st.progress * steps.length * 0.999)))
			}
		});

		// Fondo: montañas y estrellas con parallax lento durante todo el recorrido
		tl.fromTo(q('.j-mount'), { yPercent: 12 }, { yPercent: -6, duration: 5 }, 0)
			.fromTo(q('.j-stars'), { yPercent: 0 }, { yPercent: -18, duration: 5 }, 0)
			.fromTo(q('.j-sun'), { y: 80, scale: 0.8 }, { y: -30, scale: 1.1, duration: 5 }, 0)
			// 1 · terreno
			.from(q('.j-ground'), { scaleX: 0, transformOrigin: '50% 50%', duration: 0.6 }, 0)
			.from(q('.j-lot path, .j-lot line'), { autoAlpha: 0, scaleX: 0.6, transformOrigin: '50% 50%', duration: 0.8, stagger: 0.05 }, 0.1)
			.from(q('.j-stake'), { y: -40, autoAlpha: 0, stagger: 0.08, duration: 0.4 }, 0.4)
			// 2 · plano
			.from(q('.j-plan line, .j-plan path, .j-plan rect'), { autoAlpha: 0, y: -14, duration: 0.6, stagger: 0.06 }, 1)
			.from(q('.j-dim'), { autoAlpha: 0, duration: 0.4 }, 1.5)
			// 3 · muros
			.fromTo(q('.j-walls'), { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 0.9 }, 2)
			.to(q('.j-plan'), { autoAlpha: 0.15, duration: 0.6 }, 2.2)
			.from(q('.j-window'), { scale: 0, transformOrigin: '50% 50%', stagger: 0.08, duration: 0.4 }, 2.5)
			// 4 · techo
			.from(q('.j-roof'), { y: -260, autoAlpha: 0, duration: 0.9, ease: 'power2.out' }, 3)
			.from(q('.j-alert'), { scale: 0, autoAlpha: 0, transformOrigin: '50% 50%', stagger: 0.12, duration: 0.3 }, 3.2)
			.to(q('.j-alert'), { scale: 0, autoAlpha: 0, transformOrigin: '50% 50%', stagger: 0.1, duration: 0.3 }, 3.7)
			// 5 · título
			.from(q('.j-title'), { x: 160, y: 60, rotate: 12, autoAlpha: 0, duration: 0.8, ease: 'power3.out' }, 4)
			.from(q('.j-stamp'), { scale: 2.4, autoAlpha: 0, transformOrigin: '50% 50%', duration: 0.4, ease: 'back.out(2)' }, 4.5)
			.to(q('.j-glow'), { autoAlpha: 1, scale: 1.2, transformOrigin: '50% 50%', duration: 0.6 }, 4.4)
			.to({}, { duration: 0.3 });

		return () => {
			tl.scrollTrigger?.kill();
			tl.kill();
		};
	});

	// Edificios y estrellas deterministas
	const stars = Array.from({ length: 40 }, (_, i) => ({ x: (i * 157) % 600, y: (i * 89) % 200, r: i % 5 === 0 ? 1.4 : 0.8 }));
</script>

<section id="ruta" bind:this={root} class="journey relative" class:reduced aria-label="Del terreno al título">
	<div class="stage sticky top-0 flex h-[100svh] flex-col overflow-hidden">
		<div class="sky absolute inset-0" aria-hidden="true"></div>

		<div class="wrap relative grid h-full min-h-0 grid-rows-[auto_1fr] items-center gap-4 pt-28 pb-8 lg:grid-cols-[0.9fr_1.1fr] lg:grid-rows-1 lg:gap-12 lg:pt-24">
			<!-- Texto -->
			<div class="relative z-10 lg:order-1">
				<p class="eyebrow">Del terreno al título</p>
				<h2 class="display mt-4 text-[clamp(1.9rem,4.2vw,3.6rem)] leading-[1.02] text-balance">
					Así se construye un <span class="italic text-gold">patrimonio seguro.</span>
				</h2>

				<div class="steps relative mt-6 min-h-[8.5rem] md:mt-10 md:min-h-[11rem]">
					{#each steps as s, i}
						<div class="step" class:on={active === i} aria-hidden={active !== i && !reduced}>
							<p class="font-mono text-xs tracking-[0.24em] text-gold uppercase">0{i + 1} · {s.k}</p>
							<p class="mt-2 font-display text-[clamp(1.4rem,2.4vw,2.1rem)] leading-tight">{s.t}</p>
							<p class="mt-2 max-w-md text-sm text-ivory/70 md:text-base">{s.d}</p>
						</div>
					{/each}
				</div>

				<ol class="mt-4 flex gap-2 md:mt-8" aria-hidden="true">
					{#each steps as _, i}
						<li class="rail h-1 flex-1 rounded-full" class:lit={i <= active}></li>
					{/each}
				</ol>
			</div>

			<!-- Escena -->
			<div class="relative order-first h-full min-h-0 lg:order-2">
				<svg class="scene h-full w-full" viewBox="0 0 600 520" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
					<defs>
						<linearGradient id="j-gold" x1="0" y1="0" x2="1" y2="1">
							<stop offset="0" stop-color="#f2d48e" />
							<stop offset=".55" stop-color="#d4a64a" />
							<stop offset="1" stop-color="#9a7326" />
						</linearGradient>
						<linearGradient id="j-wall" x1="0" y1="0" x2="0" y2="1">
							<stop offset="0" stop-color="#1c3a66" />
							<stop offset="1" stop-color="#0c2242" />
						</linearGradient>
						<linearGradient id="j-mount" x1="0" y1="0" x2="0" y2="1">
							<stop offset="0" stop-color="#2a4f86" stop-opacity=".9" />
							<stop offset="1" stop-color="#0a1830" stop-opacity="0" />
						</linearGradient>
						<radialGradient id="j-glow-g">
							<stop offset="0" stop-color="#eda43a" stop-opacity=".55" />
							<stop offset="1" stop-color="#eda43a" stop-opacity="0" />
						</radialGradient>
					</defs>

					<g class="j-stars">
						{#each stars as s}<circle cx={s.x} cy={s.y} r={s.r} fill="#9cc0f5" opacity=".5" />{/each}
					</g>
					<g class="j-sun">
						<circle cx="470" cy="150" r="46" fill="none" stroke="url(#j-gold)" stroke-width="1.2" opacity=".7" />
						<circle cx="470" cy="150" r="64" fill="none" stroke="url(#j-gold)" stroke-width=".6" opacity=".4" />
					</g>
					<!-- Illimani estilizado -->
					<g class="j-mount">
						<path d="M0 330 L90 260 L150 290 L230 200 L270 225 L310 180 L360 230 L420 210 L520 280 L600 250 V420 H0Z" fill="url(#j-mount)" />
						<path d="M230 200 L250 214 L262 206 L270 225 M310 180 L326 200 L340 196 L360 230" fill="none" stroke="#f7f3ea" stroke-opacity=".55" stroke-width="1.2" />
					</g>

					<circle class="j-glow" cx="300" cy="300" r="230" fill="url(#j-glow-g)" opacity="0" />

					<!-- 1 · terreno -->
					<rect class="j-ground" x="40" y="420" width="520" height="2" fill="url(#j-gold)" />
					<g class="j-lot" fill="none" stroke="#9cc0f5" stroke-width="1.2">
						<path d="M110 470 L150 420 M490 470 L450 420" stroke-dasharray="5 5" />
						<line x1="110" y1="470" x2="490" y2="470" stroke-dasharray="5 5" />
					</g>
					{#each [110, 490, 150, 450] as x, i}
						<g class="j-stake"><line x1={x} y1={i < 2 ? 470 : 420} x2={x} y2={i < 2 ? 452 : 402} stroke="url(#j-gold)" stroke-width="3" /><circle cx={x} cy={i < 2 ? 450 : 400} r="3.5" fill="#eda43a" /></g>
					{/each}

					<!-- 2 · plano -->
					<g class="j-plan" fill="none" stroke="#4f86d9" stroke-width="1">
						<rect x="170" y="250" width="260" height="170" stroke-dasharray="3 3" />
						<line x1="300" y1="250" x2="300" y2="420" stroke-dasharray="3 3" />
						<line x1="170" y1="330" x2="300" y2="330" stroke-dasharray="3 3" />
						<path d="M150 150 L300 100 L450 150" stroke-dasharray="3 3" />
						<line x1="170" y1="490" x2="430" y2="490" />
						<line x1="170" y1="483" x2="170" y2="497" />
						<line x1="430" y1="483" x2="430" y2="497" />
					</g>
					<text class="j-dim" x="300" y="508" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" fill="#9cc0f5" letter-spacing="2">12,00 m · SUP. 250 m²</text>

					<!-- 3 · muros -->
					<g class="j-walls">
						<rect x="170" y="250" width="260" height="170" fill="url(#j-wall)" stroke="url(#j-gold)" stroke-width="1.5" />
						<rect x="280" y="335" width="40" height="85" fill="#050d1a" stroke="url(#j-gold)" stroke-width="1.2" />
						<circle cx="312" cy="380" r="2" fill="#eda43a" />
						{#each [[195, 280], [355, 280], [195, 350], [355, 350]] as [x, y]}
							<g class="j-window">
								<rect {x} {y} width="50" height="40" fill="#eda43a" fill-opacity=".85" stroke="url(#j-gold)" />
								<line x1={x + 25} y1={y} x2={x + 25} y2={y + 40} stroke="#0c2242" stroke-width="1.5" />
								<line x1={x} y1={y + 20} x2={x + 50} y2={y + 20} stroke="#0c2242" stroke-width="1.5" />
							</g>
						{/each}
					</g>

					<!-- 4 · techo -->
					<g class="j-roof">
						<path d="M150 252 L300 150 L450 252 Z" fill="#0a1830" stroke="url(#j-gold)" stroke-width="2.5" stroke-linejoin="round" />
						<path d="M175 252 L300 168 L425 252" fill="none" stroke="url(#j-gold)" stroke-width="1" opacity=".5" />
						<image href={asset('brand/logo-mark-160.webp')} x="276" y="188" width="48" height="44" />
					</g>
					{#each [[130, 200], [470, 230], [300, 120]] as [x, y]}
						<g class="j-alert">
							<circle cx={x} cy={y} r="15" fill="#e0644f" />
							<path d="M{x} {y - 7} v8 M{x} {y + 5} v.5" stroke="#fff" stroke-width="2.6" stroke-linecap="round" />
						</g>
					{/each}

					<!-- 5 · título -->
					<g class="j-title">
						<g transform="translate(420 300) rotate(-6)">
							<rect x="0" y="0" width="150" height="190" rx="8" fill="#fbf6ea" stroke="url(#j-gold)" stroke-width="2" />
							<text x="75" y="26" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" letter-spacing="2" fill="#9a7326">DERECHOS REALES</text>
							<text x="75" y="48" text-anchor="middle" font-family="Fraunces, Georgia, serif" font-size="17" fill="#0c2242">Título</text>
							{#each [70, 84, 98, 112, 126] as y, k}<rect x="18" {y} width={k % 2 ? 90 : 114} height="4" rx="2" fill="#0c2242" opacity=".18" />{/each}
							<g class="j-stamp">
								<circle cx="108" cy="155" r="25" fill="none" stroke="#46b383" stroke-width="2.4" />
								<text x="108" y="158" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" font-weight="700" letter-spacing="1" fill="#46b383">INSCRITO</text>
							</g>
						</g>
					</g>
				</svg>
			</div>
		</div>
	</div>
</section>

<style>
	.journey {
		height: 520svh;
	}
	.journey.reduced {
		height: auto;
	}
	.journey.reduced .stage {
		position: relative;
		height: auto;
		min-height: 100svh;
	}
	.sky {
		background:
			radial-gradient(70% 60% at 75% 20%, color-mix(in oklab, var(--color-blue) 40%, transparent), transparent 70%),
			linear-gradient(180deg, var(--color-ink), var(--color-ink-2) 60%, var(--color-ink));
	}
	.step {
		position: absolute;
		inset: 0 auto auto 0;
		opacity: 0;
		transform: translateY(18px);
		filter: blur(6px);
		transition:
			opacity 0.7s var(--ease-out-expo),
			transform 0.7s var(--ease-out-expo),
			filter 0.7s;
		pointer-events: none;
	}
	.step.on {
		opacity: 1;
		transform: none;
		filter: none;
	}
	.reduced .step {
		position: relative;
		opacity: 1;
		transform: none;
		filter: none;
		margin-bottom: 1.5rem;
	}
	.rail {
		background: color-mix(in oklab, var(--color-ivory) 12%, transparent);
		transition: background-color 0.6s;
	}
	.rail.lit {
		background: linear-gradient(90deg, var(--color-gold-3), var(--color-amber));
	}
	.scene {
		max-height: 100%;
		filter: drop-shadow(0 40px 60px rgb(0 0 0 / 0.5));
	}
	@media (max-width: 1023.98px) {
		.scene {
			max-height: 46svh;
		}
	}
</style>
