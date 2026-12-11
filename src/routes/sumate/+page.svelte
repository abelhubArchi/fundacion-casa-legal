<script lang="ts">
	import { fx } from '#lib/fx.ts';
	import { waLink } from '#lib/site.ts';
	import Seo from '#lib/components/Seo.svelte';
	import PageHero from '#lib/components/PageHero.svelte';
	import Icon from '#lib/components/Icon.svelte';
	import ContactForm from '#lib/components/ContactForm.svelte';

	const ways = [
		{
			id: 'voluntario' as const,
			icon: 'hands',
			title: 'Voluntariado',
			text: 'Abogados/as, estudiantes de Derecho, psicólogos/as, trabajadores sociales y perfiles de comunicación o tecnología.',
			items: ['Horarios flexibles', 'Casos reales con supervisión', 'Certificado de horas (REEMPLAZAR si aplica)']
		},
		{
			id: 'aliado' as const,
			icon: 'red',
			title: 'Alianzas',
			text: 'Universidades, empresas y organizaciones que quieran multiplicar el acceso a la justicia.',
			items: ['Convenios de práctica', 'Jornadas de asesoría en comunidades', 'Talleres de derechos']
		},
		{
			id: 'dona' as const,
			icon: 'heart',
			title: 'Donaciones',
			text: 'Cada aporte sostiene consultas gratuitas, materiales educativos y jornadas en barrios y provincias.',
			items: ['Cuenta bancaria: REEMPLAZAR', 'Donación QR: REEMPLAZAR', 'Aportes en especie: REEMPLAZAR']
		}
	];
	let tab = $state<'voluntario' | 'aliado' | 'dona'>('voluntario');
</script>

<Seo title="Súmate" description="Sé voluntario, aliado o donante de la Fundación Casa Legal y ayuda a que más personas en Bolivia accedan a asesoría legal gratuita." path="/sumate/" />

<div use:fx>
	<PageHero eyebrow="Súmate" title={'La justicia se construye <em class="gold-text">entre muchos.</em>'} lead="Hay tres formas de ayudarnos a abrir más puertas. Elige la tuya." />

	<section class="on-light py-24 md:py-32">
		<div class="wrap">
			<div class="grid gap-5 md:grid-cols-3" data-reveal="stagger">
				{#each ways as w}
					<button
						type="button"
						class="card group flex min-w-0 flex-col p-8 text-left transition-all {tab === w.id ? '!border-ink !bg-ink ![background-image:none] text-ivory' : ''}"
						aria-pressed={tab === w.id}
						onclick={() => (tab = w.id)}
						data-tilt
					>
						<span class="grid h-14 w-14 place-items-center rounded-2xl {tab === w.id ? 'bg-gold text-ink' : 'bg-emerald text-gold'}"><Icon name={w.icon} size={26} /></span>
						<span class="display mt-10 block text-4xl">{w.title}</span>
						<span class="mt-3 block {tab === w.id ? 'text-ivory/70' : 'text-ink/65'}">{w.text}</span>
						<span class="mt-6 block space-y-2 text-sm">
							{#each w.items as it}<span class="flex gap-2"><span class="text-gold">✦</span>{it}</span>{/each}
						</span>
					</button>
				{/each}
			</div>

			<div class="mt-12 grid gap-10 rounded-[2rem] bg-paper p-8 ring-1 ring-ink/10 md:p-14 lg:grid-cols-[1fr_1.4fr]">
				{#if tab === 'dona'}
					<div class="min-w-0">
						<p class="eyebrow mb-4">Donaciones</p>
						<p class="display text-4xl">Gracias por sostener la justicia gratuita.</p>
					</div>
					<div class="min-w-0 space-y-4 text-ink/75">
						<p>Los datos de donación aún no están publicados. <strong>REEMPLAZAR</strong> con: banco, número de cuenta, titular (razón social de la fundación), NIT y código QR.</p>
						<p>Mientras tanto, escríbenos y te contamos cómo apoyar.</p>
						<a href={waLink('Hola, quiero hacer una donación a la Fundación Casa Legal.')} target="_blank" rel="noopener" class="btn btn-dark" data-magnetic><Icon name="whatsapp" size={18} /> Quiero donar</a>
					</div>
				{:else}
					<div class="min-w-0">
						<p class="eyebrow mb-4">{tab === 'voluntario' ? 'Voluntariado' : 'Alianzas'}</p>
						<p class="display text-4xl">{tab === 'voluntario' ? 'Pon tu talento al servicio de quien más lo necesita.' : 'Hagamos juntos que la ley llegue más lejos.'}</p>
					</div>
					<div class="min-w-0">
						{#key tab}<ContactForm context={tab} />{/key}
					</div>
				{/if}
			</div>
		</div>
	</section>
</div>
