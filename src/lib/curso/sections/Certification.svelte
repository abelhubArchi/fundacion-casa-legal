<script lang="ts">
	/**
	 * Flujo de certificación en 4 pasos:
	 *  1. Datos → 2. Examen → 3. Pago → 4. Certificado
	 * El progreso se guarda en este navegador (localStorage) para no perderlo al recargar.
	 * Sin servidor: el pago real se integra cambiando `certification.paymentMode` (ver README).
	 */
	import { onMount, tick } from 'svelte';
	import { site, certification as C, exam, waLink } from '#lib/curso/site.ts';
	import { fx } from '#lib/curso/fx.ts';
	import { gsap, prefersReduced, scrollToTarget } from '#lib/curso/motion.ts';
	import { clock, phaseAt } from '#lib/curso/state.svelte.ts';
	import Icon from '#lib/curso/components/Icon.svelte';
	import Certificate from '#lib/curso/components/Certificate.svelte';

	type Stage = 'datos' | 'examen' | 'resultado' | 'pago' | 'certificado';
	const KEY = 'fcl-dp-cert';
	const total = exam.length;
	const passScore = Math.ceil((C.passPct / 100) * total);

	let stage = $state<Stage>('datos');
	let name = $state('');
	let contact = $state('');
	let formError = $state('');

	let order = $state<number[]>(exam.map((_, i) => i));
	let idx = $state(0);
	let picked = $state<number | null>(null);
	let checked = $state(false);
	let answers = $state<number[]>([]);
	let score = $state(0);
	let attempts = $state(0);

	let method = $state<'qr' | 'transfer' | 'card'>('qr');
	let paying = $state(false);
	let paidStatus = $state<'demo' | 'pending' | 'valid'>('demo');

	let panel: HTMLDivElement;
	const phase = $derived(phaseAt(clock.now));
	const q = $derived(exam[order[idx]]);
	const passed = $derived(score >= passScore);
	const code = $derived(makeCode(name, contact));
	const steps: { id: Stage[]; label: string }[] = [
		{ id: ['datos'], label: 'Tus datos' },
		{ id: ['examen', 'resultado'], label: 'Examen' },
		{ id: ['pago'], label: 'Pago' },
		{ id: ['certificado'], label: 'Certificado' }
	];
	const stepIdx = $derived(steps.findIndex((s) => s.id.includes(stage)));

	function makeCode(n: string, c: string) {
		let h = 2166136261;
		for (const ch of `${n.trim().toLowerCase()}|${c.trim()}`) h = Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0;
		return `${C.codePrefix}-261221-${h.toString(36).toUpperCase().padStart(7, '0').slice(-7)}`;
	}

	function save() {
		try {
			localStorage.setItem(KEY, JSON.stringify({ stage, name, contact, score, attempts, paidStatus }));
		} catch {}
	}

	onMount(() => {
		try {
			const s = JSON.parse(localStorage.getItem(KEY) || 'null');
			if (s?.name) {
				name = s.name;
				contact = s.contact ?? '';
				score = s.score ?? 0;
				attempts = s.attempts ?? 0;
				paidStatus = s.paidStatus ?? 'demo';
				// si se recargó a mitad del examen, se vuelve a empezar el examen
				stage = s.stage === 'examen' ? 'datos' : (s.stage ?? 'datos');
			}
		} catch {}
	});

	async function goStage(s: Stage) {
		stage = s;
		save();
		await tick();
		if (!prefersReduced() && panel) gsap.fromTo(panel, { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.8, clearProps: 'transform' });
		const top = document.getElementById('cert-flow');
		if (top && top.getBoundingClientRect().top < 0) scrollToTarget(top);
	}

	function startExam(e: SubmitEvent) {
		e.preventDefault();
		formError = '';
		if (name.trim().split(/\s+/).length < 2) return (formError = 'Escribe tu nombre y apellido tal como quieres que aparezca en el certificado.');
		const isMail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.trim());
		const isPhone = contact.replace(/\D/g, '').length >= 7;
		if (!isMail && !isPhone) return (formError = 'Escribe un correo válido o tu número de WhatsApp.');
		resetExam();
		goStage('examen');
	}

	function resetExam() {
		// en los reintentos se cambia el orden de las preguntas
		order = attempts > 0 ? [...order].sort(() => Math.random() - 0.5) : exam.map((_, i) => i);
		idx = 0;
		picked = null;
		checked = false;
		answers = [];
	}

	function check() {
		if (picked === null) return;
		checked = true;
		answers[idx] = picked;
	}

	function next() {
		if (idx < total - 1) {
			idx++;
			picked = null;
			checked = false;
			return;
		}
		score = answers.reduce((s, a, i) => s + (a === exam[order[i]].answer ? 1 : 0), 0);
		attempts++;
		goStage('resultado');
		if (score >= passScore) celebrate();
	}

	function retry() {
		resetExam();
		goStage('examen');
	}

	function celebrate() {
		if (prefersReduced()) return;
		tick().then(() => {
			const host = document.querySelector('.confetti');
			if (!host) return;
			for (let i = 0; i < 40; i++) {
				const s = document.createElement('i');
				host.appendChild(s);
				gsap.fromTo(
					s,
					{ x: 0, y: 0, rotate: 0, autoAlpha: 1 },
					{
						x: gsap.utils.random(-260, 260),
						y: gsap.utils.random(-220, 60),
						rotate: gsap.utils.random(-360, 360),
						autoAlpha: 0,
						duration: gsap.utils.random(1.2, 2.2),
						ease: 'power3.out',
						onComplete: () => s.remove()
					}
				);
			}
		});
	}

	function pay() {
		if (C.paymentMode === 'whatsapp') {
			const msg = [
				`Hola ${site.org}, adjunto mi comprobante de pago para el Certificado de Valor "${site.courseName}".`,
				``,
				`Nombre: ${name.trim()}`,
				`Contacto: ${contact.trim()}`,
				`Calificación: ${score}/${total}`,
				`Código: ${code}`,
				`Monto: ${C.currency} ${C.amount}`
			].join('\n');
			window.open(waLink(msg), '_blank', 'noopener');
			paidStatus = 'pending';
			goStage('certificado');
			return;
		}
		// modo demostración: simula la confirmación
		paying = true;
		setTimeout(() => {
			paying = false;
			paidStatus = 'demo';
			goStage('certificado');
		}, 1800);
	}

	function restart() {
		try {
			localStorage.removeItem(KEY);
		} catch {}
		name = '';
		contact = '';
		score = 0;
		attempts = 0;
		goStage('datos');
	}
</script>

<section id="certificacion" use:fx class="on-light relative overflow-hidden py-28 md:py-40">
	<div class="paper-bg absolute inset-0" aria-hidden="true"></div>
	<div class="wrap relative">
		<div class="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-end">
			<div>
				<p class="eyebrow" data-reveal>Examen de evaluación y Certificado de Valor</p>
				<h2 class="display h-lg mt-6 text-balance" data-split>
					Demuestra lo que aprendiste. <span class="italic text-gold-3">Llévatelo certificado.</span>
				</h2>
			</div>
			<div class="lead text-ink/75" data-reveal>
				<p>
					El conocimiento se comparte gratis en la sesión en vivo. Al final, si quieres, puedes rendir un <strong class="text-ink">examen de evaluación</strong> y, al
					aprobar, solicitar tu <strong class="text-ink">Certificado de Valor</strong> respaldado por {site.org} y {site.instructor}.
				</p>
			</div>
		</div>

		<!-- Resumen del proceso -->
		<ol class="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" data-reveal="stagger">
			{#each [['user', 'Registra tus datos', 'Nombre completo y correo o WhatsApp.'], ['document', 'Rinde el examen', `${total} casos prácticos · apruebas con ${passScore}/${total}.`], ['qr', 'Paga la emisión', `${C.currency} ${C.amount} por QR o transferencia.`], ['award', 'Recibe tu certificado', 'Con código de verificación y firma del instructor.']] as [ic, t, d], i}
				<li class="paper-card relative p-6">
					<span class="absolute top-5 right-6 font-display text-4xl text-gold/30">{i + 1}</span>
					<span class="grid h-11 w-11 place-items-center rounded-xl bg-ink text-gold"><Icon name={ic} size={20} /></span>
					<p class="mt-5 font-display text-xl">{t}</p>
					<p class="mt-1 text-sm text-ink/60">{d}</p>
				</li>
			{/each}
		</ol>

		<!-- Flujo interactivo -->
		<div id="cert-flow" class="flow mt-16 overflow-hidden rounded-[2rem] bg-ink text-ivory shadow-[0_60px_120px_-60px_rgba(5,13,26,0.8)]" style="color-scheme: dark">
			<!-- Barra de pasos -->
			<div class="border-b border-ivory/10 px-5 py-5 md:px-10">
				<ol class="flex items-center gap-2 md:gap-4" aria-label="Pasos de la certificación">
					{#each steps as s, i}
						<li class="flex min-w-0 flex-1 items-center gap-2 md:gap-3" aria-current={i === stepIdx ? 'step' : undefined}>
							<span class="dot" class:done={i < stepIdx} class:now={i === stepIdx}>
								{#if i < stepIdx}<Icon name="check" size={14} stroke={2.6} />{:else}{i + 1}{/if}
							</span>
							<span class="hidden truncate text-sm sm:inline" class:text-ivory={i <= stepIdx} class:text-ivory-2={i > stepIdx} class:opacity-50={i > stepIdx}>{s.label}</span>
							{#if i < steps.length - 1}<span class="h-px flex-1 bg-ivory/15"><span class="block h-full bg-gold transition-[width] duration-700" style="width:{i < stepIdx ? 100 : 0}%"></span></span>{/if}
						</li>
					{/each}
				</ol>
			</div>

			<div bind:this={panel} class="p-6 md:p-12">
				{#if stage === 'datos'}
					<div class="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
						<div>
							<p class="eyebrow">Paso 1 · Tus datos</p>
							<p class="mt-5 font-display text-3xl leading-tight md:text-4xl">Así aparecerá tu nombre en el certificado.</p>
							<p class="mt-4 text-ivory/65">
								Escríbelo completo y con cuidado: es el nombre que se imprimirá. El examen tiene {total} preguntas de casos prácticos; necesitas {passScore} respuestas correctas
								para aprobar. Puedes reintentarlo.
							</p>
							{#if phase === 'before'}
								<p class="mt-5 flex gap-3 rounded-2xl border border-gold/25 bg-gold/5 p-4 text-sm text-gold-2">
									<Icon name="clock" size={18} class="mt-0.5 shrink-0" /> Recomendado: rinde el examen después de la sesión en vivo del lunes 21 a las 20:00.
								</p>
							{/if}
						</div>
						<form class="glass p-6 md:p-8" onsubmit={startExam} novalidate>
							<label class="block">
								<span class="mb-2 block text-xs tracking-wide text-ivory/60">Nombre completo *</span>
								<input class="field" bind:value={name} autocomplete="name" placeholder="Nombres y apellidos" maxlength="70" />
							</label>
							<label class="mt-4 block">
								<span class="mb-2 block text-xs tracking-wide text-ivory/60">Correo o WhatsApp *</span>
								<input class="field" bind:value={contact} autocomplete="email" placeholder="tu@correo.com o 7XXXXXXX" />
							</label>
							{#if formError}<p class="mt-4 text-sm text-risk" role="alert">{formError}</p>{/if}
							<button type="submit" class="btn btn-gold mt-6 w-full !py-4">Empezar el examen <Icon name="arrow" size={18} /></button>
							<p class="mt-3 text-center text-xs text-mute">Tus datos se guardan solo en este navegador.</p>
						</form>
					</div>
				{:else if stage === 'examen'}
					<div class="mx-auto max-w-3xl">
						<div class="flex items-center justify-between gap-4 text-sm">
							<p class="font-mono text-xs tracking-[0.2em] text-gold uppercase">Pregunta {idx + 1} de {total}</p>
							<p class="text-mute">{name.split(' ')[0]}</p>
						</div>
						<div class="mt-3 h-1 overflow-hidden rounded-full bg-ivory/10">
							<div class="h-full rounded-full bg-gradient-to-r from-gold-3 to-amber transition-[width] duration-700" style="width:{((idx + (checked ? 1 : 0)) / total) * 100}%"></div>
						</div>

						{#key idx}
							<fieldset class="qin mt-8">
								<legend class="font-display text-2xl leading-snug md:text-3xl">{q.q}</legend>
								<div class="mt-7 grid gap-3">
									{#each q.options as o, i}
										{@const isRight = checked && i === q.answer}
										{@const isWrong = checked && i === picked && i !== q.answer}
										<label class="opt" class:sel={picked === i} class:right={isRight} class:wrong={isWrong} class:locked={checked}>
											<input type="radio" name="q{idx}" value={i} bind:group={picked} disabled={checked} class="sr-only" />
											<span class="letter">{isRight ? '✓' : isWrong ? '✕' : 'ABCD'[i]}</span>
											<span>{o}</span>
										</label>
									{/each}
								</div>
							</fieldset>
						{/key}

						{#if checked}
							<div class="why mt-6 rounded-2xl p-5" class:ok={picked === q.answer} role="status">
								<p class="font-semibold">{picked === q.answer ? '¡Correcto!' : 'No exactamente.'}</p>
								<p class="mt-1 text-sm text-ivory/75">{q.why}</p>
							</div>
						{/if}

						<div class="mt-8 flex justify-end">
							{#if !checked}
								<button type="button" class="btn btn-gold" disabled={picked === null} onclick={check}>Confirmar respuesta</button>
							{:else}
								<button type="button" class="btn btn-gold" onclick={next}>{idx < total - 1 ? 'Siguiente pregunta' : 'Ver mi resultado'} <Icon name="arrow" size={18} /></button>
							{/if}
						</div>
					</div>
				{:else if stage === 'resultado'}
					<div class="relative mx-auto max-w-2xl text-center">
						<div class="confetti pointer-events-none absolute top-24 left-1/2" aria-hidden="true"></div>
						<div class="score mx-auto grid h-40 w-40 place-items-center rounded-full" class:pass={passed} style="--pct:{(score / total) * 100}%">
							<div class="grid h-[8.6rem] w-[8.6rem] place-items-center rounded-full bg-ink">
								<p class="font-display text-5xl tabular-nums">{score}<span class="text-2xl text-mute">/{total}</span></p>
							</div>
						</div>
						{#if passed}
							<p class="eyebrow mt-8 justify-center">Examen aprobado</p>
							<p class="mt-4 font-display text-4xl">¡Felicidades, {name.split(' ')[0]}!</p>
							<p class="mt-4 text-ivory/70">Aprobaste con {score} de {total}. Ya puedes solicitar la emisión de tu Certificado de Valor.</p>
							<button type="button" class="btn btn-gold mt-8 !px-8 !py-4" onclick={() => goStage('pago')}>
								<Icon name="award" size={20} /> Habilitar mi certificado
							</button>
						{:else}
							<p class="eyebrow mt-8 justify-center text-amber">Aún no alcanzas el mínimo</p>
							<p class="mt-4 font-display text-4xl">Estás cerca.</p>
							<p class="mt-4 text-ivory/70">Necesitas {passScore} de {total}. Repasa las explicaciones y vuelve a intentarlo: las preguntas cambian de orden.</p>
							<button type="button" class="btn btn-gold mt-8" onclick={retry}>Intentar de nuevo</button>
						{/if}
					</div>
				{:else if stage === 'pago'}
					<div class="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
						<div>
							<p class="eyebrow">Paso 3 · Emisión del certificado</p>
							<p class="mt-5 font-display text-3xl leading-tight md:text-4xl">Un último paso para tu Certificado de Valor.</p>
							<div class="mt-8 rounded-3xl border border-gold/30 bg-gradient-to-br from-gold/10 to-transparent p-6">
								<div class="flex items-baseline justify-between gap-4">
									<span class="text-sm text-ivory/70">Certificado de Valor · {site.courseName}</span>
									<span class="font-display text-4xl text-gold-2">{C.currency} {C.amount}</span>
								</div>
								<div class="hairline my-5"></div>
								<dl class="grid gap-2 text-sm">
									<div class="flex justify-between gap-4"><dt class="text-mute">Participante</dt><dd class="text-right">{name}</dd></div>
									<div class="flex justify-between gap-4"><dt class="text-mute">Calificación</dt><dd>{score}/{total}</dd></div>
									<div class="flex justify-between gap-4"><dt class="text-mute">Código</dt><dd class="font-mono text-xs">{code}</dd></div>
								</dl>
							</div>
							{#if C.paymentMode === 'demo'}
								<p class="mt-5 flex gap-3 rounded-2xl border border-blue-2/30 bg-blue/15 p-4 text-sm text-blue-3">
									<Icon name="eye" size={18} class="mt-0.5 shrink-0" /> Modo demostración: no se realiza ningún cobro real. El certificado se muestra como vista previa.
								</p>
							{/if}
						</div>

						<div class="glass p-6 md:p-8">
							<div class="grid grid-cols-3 gap-2 rounded-2xl bg-ink/60 p-1" role="tablist" aria-label="Método de pago">
								{#each [['qr', 'qr', 'QR'], ['transfer', 'bank', 'Transferencia'], ['card', 'card', 'Tarjeta']] as [k, ic, l]}
									<button type="button" role="tab" aria-selected={method === k} class="tab" class:on={method === k} onclick={() => (method = k as typeof method)}>
										<Icon name={ic} size={18} /><span class="text-xs sm:text-sm">{l}</span>
									</button>
								{/each}
							</div>

							<div class="mt-6 min-h-[16rem]">
								{#if method === 'qr'}
									<div class="flex flex-col items-center gap-5 sm:flex-row sm:items-start">
										<div class="qr grid h-44 w-44 shrink-0 place-items-center rounded-2xl bg-ivory p-3">
											{#if C.qrImage}
												<img src={C.qrImage} alt="Código QR de pago" class="h-full w-full object-contain" />
											{:else}
												<div class="qr-ph grid h-full w-full place-items-center rounded-lg text-center">
													<span class="rounded bg-ivory px-2 py-1 font-mono text-[0.6rem] tracking-[0.16em] text-ink">QR · REEMPLAZAR</span>
												</div>
											{/if}
										</div>
										<div class="text-sm text-ivory/75">
											<p class="font-semibold text-ivory">Paga con QR desde tu app bancaria</p>
											<ol class="mt-3 list-decimal space-y-1.5 pl-5">
												<li>Abre tu banca móvil y elige “Pagar con QR”.</li>
												<li>Escanea el código y paga {C.currency} {C.amount}.</li>
												<li>En la glosa escribe tu código: <span class="font-mono text-xs text-gold-2">{code}</span></li>
											</ol>
										</div>
									</div>
								{:else if method === 'transfer'}
									<dl class="grid gap-3 text-sm">
										{#each [['Banco', C.bank.name], ['Titular', C.bank.holder], ['Cuenta', C.bank.account], ['NIT / CI', C.bank.nit], ['Monto', `${C.currency} ${C.amount}`], ['Glosa', code]] as [k, v]}
											<div class="flex justify-between gap-4 rounded-xl bg-ink/50 px-4 py-3"><dt class="text-mute">{k}</dt><dd class="text-right font-mono text-xs leading-5">{v}</dd></div>
										{/each}
									</dl>
								{:else}
									<div class="grid h-full place-items-center rounded-2xl border border-dashed border-ivory/15 p-6 text-center text-sm text-ivory/70">
										<div>
											<Icon name="card" size={30} class="mx-auto text-gold" />
											<p class="mt-4 font-semibold text-ivory">Pago con tarjeta</p>
											<p class="mt-2">Disponible cuando se integre una pasarela de pago segura (REEMPLAZAR). Mientras tanto, usa QR o transferencia.</p>
										</div>
									</div>
								{/if}
							</div>

							<button type="button" class="btn btn-gold mt-6 w-full !py-4" disabled={paying || method === 'card'} onclick={pay}>
								{#if paying}
									<span class="spinner" aria-hidden="true"></span> Confirmando pago…
								{:else if C.paymentMode === 'whatsapp'}
									<Icon name="whatsapp" size={20} /> Ya pagué · enviar comprobante
								{:else}
									<Icon name="check" size={20} /> Simular pago confirmado
								{/if}
							</button>
							<button type="button" class="mt-3 w-full text-xs text-mute hover:text-ivory" onclick={() => goStage('resultado')}>← Volver a mi resultado</button>
						</div>
					</div>
				{:else if stage === 'certificado'}
					<div>
						<div class="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
							<div>
								<p class="eyebrow">Paso 4 · Tu certificado</p>
								{#if paidStatus === 'pending'}
									<p class="mt-5 font-display text-3xl md:text-4xl">Recibimos tu solicitud.</p>
									<p class="mt-3 max-w-xl text-ivory/70">La Fundación verificará tu comprobante y te enviará el certificado oficial. Esta es una vista previa.</p>
								{:else}
									<p class="mt-5 font-display text-3xl md:text-4xl">Pago confirmado <span class="text-sm text-blue-3">(simulación)</span></p>
									<p class="mt-3 max-w-xl text-ivory/70">Así se verá tu Certificado de Valor. Puedes imprimirlo o guardarlo como PDF.</p>
								{/if}
							</div>
							<div class="flex flex-wrap gap-3">
								<button type="button" class="btn btn-gold" onclick={() => window.print()}><Icon name="print" size={18} /> Imprimir / guardar PDF</button>
								<button type="button" class="btn btn-ghost" onclick={restart}>Nuevo participante</button>
							</div>
						</div>
						<div class="cert-stage mt-10">
							<Certificate {name} {score} {total} {code} status={paidStatus} />
						</div>
						<p class="mt-4 text-center text-xs text-mute">Al imprimir, elige orientación horizontal y “Guardar como PDF”.</p>
					</div>
				{/if}
			</div>
		</div>
	</div>
</section>

<style>
	.paper-bg {
		background:
			radial-gradient(60% 50% at 80% 0%, color-mix(in oklab, var(--color-gold) 14%, transparent), transparent 70%),
			repeating-linear-gradient(0deg, transparent 0 31px, rgb(5 13 26 / 0.035) 31px 32px);
	}
	.dot {
		display: grid;
		place-items: center;
		width: 2rem;
		height: 2rem;
		flex-shrink: 0;
		border-radius: 50%;
		font-family: var(--font-mono);
		font-size: 0.75rem;
		border: 1px solid color-mix(in oklab, var(--color-ivory) 25%, transparent);
		color: color-mix(in oklab, var(--color-ivory) 60%, transparent);
		transition: all 0.5s var(--ease-out-expo);
	}
	.dot.now {
		border-color: var(--color-gold);
		color: var(--color-gold);
		box-shadow: 0 0 0 5px color-mix(in oklab, var(--color-gold) 15%, transparent);
	}
	.dot.done {
		background: var(--color-gold);
		border-color: var(--color-gold);
		color: var(--color-ink);
	}
	.qin {
		animation: qin 0.7s var(--ease-out-expo);
	}
	@keyframes qin {
		from {
			opacity: 0;
			transform: translateX(30px);
		}
	}
	.opt {
		display: flex;
		align-items: center;
		gap: 1rem;
		padding: 1rem 1.1rem;
		border-radius: 1rem;
		border: 1px solid color-mix(in oklab, var(--color-ivory) 14%, transparent);
		background: color-mix(in oklab, var(--color-ivory) 3%, transparent);
		cursor: pointer;
		line-height: 1.4;
		transition:
			border-color 0.3s,
			background-color 0.3s,
			transform 0.4s var(--ease-out-expo);
	}
	.opt:hover:not(.locked) {
		border-color: color-mix(in oklab, var(--color-gold) 60%, transparent);
		transform: translateX(4px);
	}
	.opt:has(input:focus-visible) {
		outline: 2px solid var(--color-gold);
		outline-offset: 2px;
	}
	.opt.locked {
		cursor: default;
	}
	.opt.sel {
		border-color: var(--color-gold);
		background: color-mix(in oklab, var(--color-gold) 10%, transparent);
	}
	.opt.right {
		border-color: var(--color-safe);
		background: color-mix(in oklab, var(--color-safe) 14%, transparent);
	}
	.opt.wrong {
		border-color: var(--color-risk);
		background: color-mix(in oklab, var(--color-risk) 12%, transparent);
	}
	.letter {
		display: grid;
		place-items: center;
		width: 2rem;
		height: 2rem;
		flex-shrink: 0;
		border-radius: 0.6rem;
		font-family: var(--font-mono);
		font-size: 0.8rem;
		background: color-mix(in oklab, var(--color-ivory) 8%, transparent);
	}
	.sel .letter {
		background: var(--color-gold);
		color: var(--color-ink);
	}
	.right .letter {
		background: var(--color-safe);
		color: var(--color-ink);
	}
	.wrong .letter {
		background: var(--color-risk);
		color: #fff;
	}
	.why {
		border: 1px solid color-mix(in oklab, var(--color-amber) 40%, transparent);
		background: color-mix(in oklab, var(--color-amber) 8%, transparent);
		animation: qin 0.6s var(--ease-out-expo);
	}
	.why.ok {
		border-color: color-mix(in oklab, var(--color-safe) 45%, transparent);
		background: color-mix(in oklab, var(--color-safe) 10%, transparent);
	}
	.score {
		background: conic-gradient(var(--color-amber) var(--pct), color-mix(in oklab, var(--color-ivory) 10%, transparent) 0);
	}
	.score.pass {
		background: conic-gradient(var(--color-gold-2), var(--color-gold) var(--pct), color-mix(in oklab, var(--color-ivory) 10%, transparent) 0);
		box-shadow: 0 0 80px -10px color-mix(in oklab, var(--color-gold) 60%, transparent);
	}
	.confetti :global(i) {
		position: absolute;
		width: 8px;
		height: 14px;
		border-radius: 2px;
		background: linear-gradient(var(--color-gold-2), var(--color-amber));
	}
	.confetti :global(i:nth-child(3n)) {
		background: var(--color-blue-2);
		width: 6px;
		height: 6px;
		border-radius: 50%;
	}
	.tab {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.3rem;
		padding: 0.7rem 0.4rem;
		border-radius: 0.8rem;
		color: color-mix(in oklab, var(--color-ivory) 60%, transparent);
		transition:
			background-color 0.3s,
			color 0.3s;
	}
	.tab.on {
		background: var(--color-ink-3);
		color: var(--color-gold-2);
		box-shadow: inset 0 0 0 1px color-mix(in oklab, var(--color-gold) 35%, transparent);
	}
	.qr-ph {
		background:
			conic-gradient(from 90deg at 2px 2px, transparent 25%, #0c2242 0) 0 0 / 14px 14px,
			#fff;
		opacity: 0.85;
	}
	.spinner {
		width: 1.1rem;
		height: 1.1rem;
		border-radius: 50%;
		border: 2px solid rgb(5 13 26 / 0.25);
		border-top-color: var(--color-ink);
		animation: spin 0.8s linear infinite;
	}
	@keyframes spin {
		to {
			transform: rotate(360deg);
		}
	}
	.cert-stage {
		perspective: 1600px;
	}
	.cert-stage :global(.cert) {
		animation: certin 1.4s var(--ease-out-expo);
	}
	@keyframes certin {
		from {
			opacity: 0;
			transform: rotateX(18deg) translateY(40px) scale(0.96);
		}
	}
</style>
