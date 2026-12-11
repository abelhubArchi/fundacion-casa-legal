<script lang="ts">
	import { areas } from '#lib/areas.ts';
	import { waLink } from '#lib/site.ts';
	import Icon from './Icon.svelte';

	let { preset = '', context = 'consulta' }: { preset?: string; context?: 'consulta' | 'voluntario' | 'aliado' } = $props();

	let name = $state('');
	let city = $state('');
	let area = $state('');
	let msg = $state('');
	let sent = $state(false);

	$effect(() => {
		if (preset) area = preset;
	});

	const intro = {
		consulta: 'Hola, quisiera asesoría legal gratuita.',
		voluntario: 'Hola, quiero ser voluntario/a de la Fundación Casa Legal.',
		aliado: 'Hola, represento a una organización y queremos aliarnos con la Fundación Casa Legal.'
	};

	const message = $derived(
		[
			intro[context],
			name && `Mi nombre es ${name}.`,
			city && `Ciudad: ${city}.`,
			area && (context === 'consulta' ? `Tema: ${areas.find((a) => a.slug === area)?.name ?? area}.` : `Perfil: ${area}.`),
			msg && `\n${msg}`
		]
			.filter(Boolean)
			.join(' ')
	);

	function submit(e: SubmitEvent) {
		e.preventDefault();
		window.open(waLink(message), '_blank', 'noopener');
		sent = true;
	}
</script>

<form class="grid gap-8" onsubmit={submit}>
	<div class="grid gap-8 sm:grid-cols-2">
		<label class="block min-w-0">
			<span class="font-mono text-xs tracking-[0.2em] uppercase opacity-60">Tu nombre</span>
			<input class="field" bind:value={name} autocomplete="given-name" placeholder="¿Cómo te llamamos?" required />
		</label>
		<label class="block min-w-0">
			<span class="font-mono text-xs tracking-[0.2em] uppercase opacity-60">Ciudad</span>
			<input class="field" bind:value={city} autocomplete="address-level2" placeholder="La Paz, El Alto…" />
		</label>
	</div>
	<label class="block min-w-0">
		<span class="font-mono text-xs tracking-[0.2em] uppercase opacity-60">{context === 'consulta' ? 'Tema' : 'Perfil'}</span>
		<select class="field" bind:value={area}>
			{#if context === 'consulta'}
				<option value="">No estoy seguro/a</option>
				{#each areas as a}<option value={a.slug}>{a.name}</option>{/each}
			{:else if context === 'voluntario'}
				<option value="">Elige una opción</option>
				<option>Abogado/a</option>
				<option>Estudiante de Derecho</option>
				<option>Psicólogo/a o trabajador/a social</option>
				<option>Comunicación, diseño o tecnología</option>
				<option>Otro</option>
			{:else}
				<option value="">Tipo de organización</option>
				<option>Universidad</option>
				<option>Empresa</option>
				<option>Organización social</option>
				<option>Institución pública</option>
				<option>Medio de comunicación</option>
			{/if}
		</select>
	</label>
	<label class="block min-w-0">
		<span class="font-mono text-xs tracking-[0.2em] uppercase opacity-60">Cuéntanos brevemente</span>
		<textarea class="field min-h-28 resize-y" bind:value={msg} placeholder="No incluyas datos sensibles; los conversaremos en privado."></textarea>
	</label>

	<div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
		<p class="max-w-sm text-xs opacity-60">Al enviar se abrirá WhatsApp con tu mensaje armado. Este sitio no guarda tus datos.</p>
		<button type="submit" class="btn btn-gold" data-magnetic data-cursor="Enviar">
			<Icon name="whatsapp" size={18} /> Enviar por WhatsApp
		</button>
	</div>
	{#if sent}<p class="text-sm text-emerald-3" role="status">¡Listo! Si WhatsApp no se abrió, escríbenos al número indicado.</p>{/if}
</form>
