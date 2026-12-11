<script lang="ts">
	import { onMount, tick } from 'svelte';
	import { site, waLink } from '#lib/site.ts';
	import { href } from '#lib/links.ts';
	import { gsap, ScrollTrigger, MQ, prefersReduced } from '#lib/motion.ts';
	import Logo from '#lib/components/Logo.svelte';
	import Icon from '#lib/components/Icon.svelte';

	let active = $state(0);
	let list: HTMLOListElement;
	let chatEl: HTMLDivElement;
	const current = $derived(site.consultas[active]);

	async function select(i: number) {
		if (i === active) return;
		active = i;
		await tick();
		if (prefersReduced() || !chatEl) return;
		gsap.from(chatEl.querySelectorAll('.bubble'), {
			y: 18,
			scale: 0.94,
			autoAlpha: 0,
			duration: 0.6,
			stagger: 0.35,
			ease: 'back.out(1.6)',
			transformOrigin: (_i: number, el: HTMLElement) => (el.dataset.me ? '100% 100%' : '0% 100%')
		});
	}

	onMount(() => {
		const mm = gsap.matchMedia();
		mm.add(MQ.desktop, () => {
			list.querySelectorAll<HTMLElement>('li').forEach((li, i) => {
				ScrollTrigger.create({
					trigger: li,
					start: 'top 55%',
					end: 'bottom 55%',
					onToggle: (s) => s.isActive && select(i)
				});
			});
		});
		return () => mm.revert();
	});
</script>

<section class="relative bg-ink py-28 md:py-40" aria-labelledby="consultas-t">
	<div class="wrap">
		<div class="mb-16 grid gap-8 md:mb-24 lg:grid-cols-2 lg:items-end">
			<div class="min-w-0">
				<p class="eyebrow mb-6">Así se ve pedir ayuda</p>
				<h2 id="consultas-t" class="display h-lg" data-split>Tu pregunta, <em class="gold-text">respondida en tu idioma.</em></h2>
			</div>
			<p class="lead min-w-0" data-reveal>
				La mayoría de consultas empiezan con un mensaje. Desliza para ver cómo respondemos algunas de las dudas más comunes.
			</p>
		</div>

		<!-- Chips móviles -->
		<div class="mb-8 flex flex-wrap gap-2 lg:hidden" role="tablist" aria-label="Consultas de ejemplo">
			{#each site.consultas as c, i}
				<button
					type="button"
					role="tab"
					aria-selected={active === i}
					class="rounded-full border px-4 py-2 text-sm transition-colors {active === i ? 'border-gold bg-gold text-ink' : 'border-ivory/20 text-ivory/70'}"
					onclick={() => select(i)}>{c.tag}</button
				>
			{/each}
		</div>

		<div class="grid gap-12 lg:grid-cols-[1fr_minmax(0,26rem)] lg:gap-24">
			<ol bind:this={list} class="hidden min-w-0 lg:block">
				{#each site.consultas as c, i}
					<li class="flex min-h-[62vh] flex-col justify-center transition-opacity duration-500 {active === i ? 'opacity-100' : 'opacity-30 hover:opacity-60'}">
						<button type="button" onclick={() => select(i)} class="w-full text-left">
							<span class="mb-4 block font-mono text-xs tracking-[0.25em] text-gold uppercase">0{i + 1} · {c.tag}</span>
							<span class="display block text-[clamp(2.2rem,3.6vw,3.8rem)] leading-[1.02]">“{c.q}”</span>
						</button>
						<a href={href(`/areas/${c.area}`)} class="mt-6 inline-flex w-fit items-center gap-2 text-sm text-ivory/70 hover:text-gold">
							Ver el área <Icon name="arrow" size={16} />
						</a>
					</li>
				{/each}
			</ol>

			<!-- Maqueta fija -->
			<div class="min-w-0">
				<div class="lg:sticky lg:top-[12vh]">
					<div class="phone mx-auto" data-tilt>
						<div class="flex items-center gap-3 border-b border-ivory/10 bg-emerald px-5 pt-9 pb-4">
							<span class="grid h-10 w-10 place-items-center rounded-full bg-ink"><Logo size={24} wordmark={false} id="phone" /></span>
							<span class="flex-1 leading-tight">
								<span class="block text-sm font-semibold">Fundación Casa Legal</span>
								<span class="block text-xs text-emerald-3">en línea</span>
							</span>
							<Icon name="phone" size={18} class="text-ivory/60" />
						</div>
						<div bind:this={chatEl} class="chat flex flex-col gap-3 p-4" aria-live="polite">
							<p class="mx-auto mb-2 rounded-full bg-ink/60 px-3 py-1 font-mono text-[10px] tracking-wider text-ivory/60 uppercase">{current.tag}</p>
							{#each current.chat as m, j (active + '-' + j)}
								<p class="bubble {m.me ? 'me' : 'them'}" data-me={m.me ? '1' : undefined}>{m.t}</p>
							{/each}
						</div>
						<div class="flex items-center gap-2 border-t border-ivory/10 p-3">
							<span class="flex-1 rounded-full bg-ink-3 px-4 py-2.5 text-xs text-ivory/40">Escribe tu consulta…</span>
							<span class="grid h-9 w-9 place-items-center rounded-full bg-emerald-3"><Icon name="arrow" size={16} /></span>
						</div>
					</div>
					<p class="mt-5 text-center font-mono text-[10px] tracking-wider text-ivory/40 uppercase">{site.consultasNote}</p>
					<div class="mt-6 flex justify-center">
						<a href={waLink(`Hola, tengo una consulta sobre ${current.tag.toLowerCase()}.`)} target="_blank" rel="noopener" class="btn btn-gold" data-magnetic>
							Hacer mi consulta real
						</a>
					</div>
				</div>
			</div>
		</div>
	</div>
</section>

<style>
	.phone {
		width: min(100%, 23rem);
		border-radius: 2.6rem;
		border: 1px solid color-mix(in oklab, var(--color-gold) 40%, transparent);
		background: #0f1512;
		overflow: hidden;
		box-shadow:
			0 0 0 8px #050505,
			0 0 0 9px color-mix(in oklab, var(--color-gold) 30%, transparent),
			0 50px 120px -30px color-mix(in oklab, var(--color-emerald-3) 45%, transparent);
	}
	.chat {
		min-height: 24rem;
		background:
			radial-gradient(circle at 20% 10%, color-mix(in oklab, var(--color-emerald-2) 25%, transparent), transparent 50%),
			#0c120f;
	}
	.bubble {
		max-width: 84%;
		padding: 0.65rem 0.9rem;
		border-radius: 1.1rem;
		font-size: 0.86rem;
		line-height: 1.45;
	}
	.bubble.me {
		align-self: flex-end;
		background: var(--color-emerald-2);
		border-bottom-right-radius: 0.3rem;
	}
	.bubble.them {
		align-self: flex-start;
		background: var(--color-ink-3);
		border-bottom-left-radius: 0.3rem;
	}
</style>
