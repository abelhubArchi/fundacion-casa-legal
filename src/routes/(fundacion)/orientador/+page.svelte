<script lang="ts">
	import { tick } from 'svelte';
	import { areas } from '#lib/areas.ts';
	import { waLink } from '#lib/site.ts';
	import { href } from '#lib/links.ts';
	import { fx } from '#lib/fx.ts';
	import { gsap, prefersReduced } from '#lib/motion.ts';
	import Seo from '#lib/components/Seo.svelte';
	import Icon from '#lib/components/Icon.svelte';

	type Opt = { v: string; label: string; hint?: string };

	const steps: { key: 'area' | 'when' | 'docs' | 'risk'; q: string; opts: Opt[] }[] = [
		{
			key: 'area',
			q: '¿Con qué tiene que ver tu situación?',
			opts: [...areas.map((a) => ({ v: a.slug, label: a.name, hint: a.short })), { v: 'otro', label: 'No estoy seguro/a', hint: 'Te ayudamos a identificarlo.' }]
		},
		{
			key: 'when',
			q: '¿Cuándo empezó o cuándo pasó?',
			opts: [
				{ v: 'hoy', label: 'Hoy o esta semana' },
				{ v: 'mes', label: 'Este mes' },
				{ v: 'meses', label: 'Hace varios meses' },
				{ v: 'anios', label: 'Hace más de un año' }
			]
		},
		{
			key: 'docs',
			q: '¿Recibiste alguna notificación o tienes un plazo?',
			opts: [
				{ v: 'plazo', label: 'Sí, tengo una citación o plazo', hint: 'Los plazos legales corren: prioridad alta.' },
				{ v: 'docs', label: 'Tengo documentos, sin plazo' },
				{ v: 'nada', label: 'No tengo documentos todavía' }
			]
		},
		{
			key: 'risk',
			q: '¿Tú o alguien de tu familia está en peligro?',
			opts: [
				{ v: 'si', label: 'Sí, hay riesgo' },
				{ v: 'no', label: 'No' }
			]
		}
	];

	let step = $state(0);
	let answers = $state<Record<string, string>>({});
	let stage: HTMLDivElement;
	let checks = $state<Record<string, boolean>>({});

	const done = $derived(step >= steps.length);
	const area = $derived(areas.find((a) => a.slug === answers.area));
	const urgency = $derived(
		answers.risk === 'si' ? 3 : answers.docs === 'plazo' ? 2 : answers.when === 'hoy' ? 2 : 1
	);
	const urgencyLabel = $derived(['', 'Orientación regular', 'Prioridad alta', 'Urgente'][urgency]);
	const label = (k: string) => steps.find((s) => s.key === k)?.opts.find((o) => o.v === answers[k])?.label ?? '';
	const message = $derived(
		[
			'Hola, usé el orientador de la web.',
			`Tema: ${area?.name ?? 'No estoy seguro/a'}.`,
			`Cuándo: ${label('when')}.`,
			`Documentos/plazos: ${label('docs')}.`,
			answers.risk === 'si' ? 'Hay una situación de riesgo.' : '',
			'¿Me pueden orientar?'
		]
			.filter(Boolean)
			.join(' ')
	);

	async function go(to: number) {
		const dir = to > step ? 1 : -1;
		const reduce = prefersReduced();
		if (!reduce && stage) await gsap.to(stage, { x: -40 * dir, autoAlpha: 0, duration: 0.3, ease: 'power2.in' });
		step = to;
		await tick();
		if (!reduce && stage) {
			gsap.fromTo(stage, { x: 40 * dir, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 0.6, ease: 'expo.out' });
			gsap.from(stage.querySelectorAll('.opt'), { y: 20, autoAlpha: 0, stagger: 0.04, duration: 0.6, delay: 0.1 });
		}
		stage?.querySelector<HTMLElement>('h2')?.focus();
	}

	function pick(k: string, v: string) {
		answers[k] = v;
		go(step + 1);
	}

	function reset() {
		answers = {};
		checks = {};
		go(0);
	}
</script>

<Seo title="Orientador legal en 1 minuto" description="Responde 4 preguntas y descubre qué área legal corresponde a tu caso, qué documentos preparar y envíanos tu consulta gratuita por WhatsApp." path="/orientador/" />

<div use:fx>
	<section class="grain relative min-h-[100svh] overflow-hidden bg-ink pt-36 pb-24 md:pt-44">
		<div class="pointer-events-none absolute inset-0" aria-hidden="true">
			<div class="absolute top-0 left-1/2 h-[80vh] w-[80vh] -translate-x-1/2 rounded-full bg-emerald-2/25 blur-[140px]"></div>
		</div>

		<div class="wrap relative max-w-5xl">
			<div class="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
				<div class="min-w-0">
					<p class="eyebrow mb-6" data-scramble>Orientador legal</p>
					<h1 class="display h-lg" data-split>Encuentra tu camino <em class="gold-text">en 1 minuto.</em></h1>
				</div>
				<p class="max-w-xs text-sm text-ivory/55" data-reveal>Herramienta orientativa. No guarda tus respuestas ni reemplaza una asesoría.</p>
			</div>

			<!-- Progreso -->
			<div class="mb-10 flex gap-2" aria-hidden="true">
				{#each steps as _, i}
					<span class="h-1 flex-1 overflow-hidden rounded-full bg-ivory/10">
						<span class="block h-full bg-gold transition-[width] duration-700 ease-[var(--ease-out-expo)]" style="width: {i < step ? 100 : 0}%"></span>
					</span>
				{/each}
			</div>

			<div bind:this={stage} class="min-h-[28rem]" aria-live="polite">
				{#if !done}
					{@const s = steps[step]}
					<p class="mb-3 font-mono text-xs tracking-[0.25em] text-gold">PREGUNTA {step + 1} DE {steps.length}</p>
					<h2 tabindex="-1" class="display mb-10 text-4xl outline-none md:text-6xl">{s.q}</h2>
					<div class="grid gap-3 {s.key === 'area' ? 'sm:grid-cols-2 lg:grid-cols-3' : 'sm:grid-cols-2'}">
						{#each s.opts as o}
							{@const ar = areas.find((x) => x.slug === o.v)}
							<button
								type="button"
								class="opt group flex min-w-0 items-start gap-4 rounded-2xl border p-5 text-left transition-colors {answers[s.key] === o.v ? 'border-gold bg-gold/10' : 'border-ivory/15 hover:border-gold/60 hover:bg-ivory/[0.03]'}"
								onclick={() => pick(s.key, o.v)}
							>
								{#if ar}
									<span class="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-emerald text-gold"><Icon name={ar.icon} size={20} /></span>
								{/if}
								<span class="min-w-0">
									<span class="block font-semibold">{o.label}</span>
									{#if o.hint}<span class="mt-1 block text-sm text-ivory/55">{o.hint}</span>{/if}
								</span>
							</button>
						{/each}
					</div>
					{#if step > 0}
						<button type="button" class="mt-8 inline-flex items-center gap-2 text-sm text-ivory/60 hover:text-gold" onclick={() => go(step - 1)}>
							<Icon name="arrow" size={16} class="rotate-180" /> Volver
						</button>
					{/if}
				{:else}
					<!-- Resultado -->
					<p class="mb-3 font-mono text-xs tracking-[0.25em] text-gold">TU ORIENTACIÓN</p>
					<h2 tabindex="-1" class="display mb-10 text-4xl outline-none md:text-6xl">
						{area ? area.name : 'Te ayudamos a identificar tu tema'}
					</h2>

					{#if answers.risk === 'si'}
						<div class="mb-8 rounded-2xl border border-gold bg-gold/10 p-6" role="alert">
							<p class="display text-2xl text-gold">Tu seguridad primero</p>
							<p class="mt-2 text-ivory/80">Si el peligro es inmediato, llama a la Policía al <a href="tel:110" class="font-bold underline">110</a>. Luego escríbenos y te orientamos sobre medidas de protección.</p>
						</div>
					{/if}

					<div class="grid gap-5 lg:grid-cols-[1fr_1.1fr]">
						<div class="card min-w-0 p-7">
							<p class="font-mono text-xs tracking-widest text-ivory/50 uppercase">Nivel de atención</p>
							<div class="mt-4 flex items-center gap-3">
								{#each [1, 2, 3] as l}
									<span class="h-2 flex-1 rounded-full {l <= urgency ? (urgency === 3 ? 'bg-gold' : 'bg-emerald-3') : 'bg-ivory/10'}"></span>
								{/each}
							</div>
							<p class="display mt-4 text-3xl">{urgencyLabel}</p>
							{#if area}
								<p class="mt-4 text-ivory/70">{area.intro}</p>
								<a href={href(`/areas/${area.slug}`)} class="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-gold">Ver el área completa <Icon name="arrow" size={16} /></a>
							{:else}
								<p class="mt-4 text-ivory/70">No pasa nada si no sabes cómo se llama tu problema legal. Cuéntanos con tus palabras y lo identificamos juntos.</p>
							{/if}
						</div>

						<div class="card min-w-0 p-7">
							<p class="font-mono text-xs tracking-widest text-ivory/50 uppercase">Checklist para tu consulta</p>
							<ul class="mt-4 space-y-2">
								{#each area?.docs ?? ['Carnet de identidad', 'Cualquier documento relacionado', 'Fechas importantes anotadas'] as d}
									<li>
										<label class="flex cursor-pointer items-center gap-3 rounded-xl px-2 py-2 hover:bg-ivory/[0.04]">
											<input type="checkbox" bind:checked={checks[d]} class="h-5 w-5 accent-[var(--color-gold)]" />
											<span class:line-through={checks[d]} class:opacity-50={checks[d]}>{d}</span>
										</label>
									</li>
								{/each}
							</ul>
							<div class="mt-6 rounded-xl bg-ink-3 p-4 text-sm text-ivory/70">
								<p class="mb-2 font-mono text-[10px] tracking-widest text-gold uppercase">Mensaje listo</p>
								{message}
							</div>
							<div class="mt-6 flex flex-wrap gap-3">
								<a href={waLink(message)} target="_blank" rel="noopener" class="btn btn-gold" data-magnetic><Icon name="whatsapp" size={18} /> Enviar por WhatsApp</a>
								<button type="button" class="btn btn-ghost" onclick={() => window.print()}>Imprimir checklist</button>
							</div>
						</div>
					</div>
					<button type="button" class="mt-8 inline-flex items-center gap-2 text-sm text-ivory/60 hover:text-gold" onclick={reset}>Empezar de nuevo</button>
				{/if}
			</div>
		</div>
	</section>
</div>
