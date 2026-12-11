<script lang="ts">
	import { href } from '#lib/links.ts';
	import Icon from '#lib/components/Icon.svelte';
</script>

<section class="relative overflow-hidden bg-ink py-10" aria-labelledby="ori-t">
	<div class="relative mx-[var(--gutter)] overflow-hidden rounded-[2.5rem] bg-emerald" data-mask="circle">
		<div class="pointer-events-none absolute inset-0" aria-hidden="true">
			<div class="absolute -top-1/3 -right-1/4 h-[70vh] w-[70vh] rounded-full border border-gold/20"></div>
			<div class="absolute -top-1/4 -right-1/6 h-[50vh] w-[50vh] rounded-full border border-gold/30"></div>
			<div class="absolute -bottom-1/3 -left-1/5 h-[60vh] w-[60vh] rounded-full bg-gold/10 blur-3xl"></div>
		</div>
		<div class="relative grid gap-10 px-6 py-20 md:px-16 md:py-28 lg:grid-cols-[1.3fr_1fr] lg:items-center">
			<div class="min-w-0">
				<p class="eyebrow mb-6">Herramienta gratuita</p>
				<h2 id="ori-t" class="display h-lg">¿No sabes por dónde empezar? <em class="gold-text">Te orientamos en 1 minuto.</em></h2>
				<p class="lead mt-6">Responde 4 preguntas y el orientador te dice qué área corresponde, qué documentos preparar y te deja el mensaje listo para enviarnos.</p>
			</div>
			<div class="flex flex-col gap-4 lg:items-end">
				<a href={href('/orientador')} class="btn btn-gold !px-9 !py-5 text-base" data-magnetic data-cursor="Empezar">
					<Icon name="compass" size={20} /> Iniciar orientador
				</a>
				<p class="font-mono text-xs text-ivory/50">Sin registro · Nada se guarda</p>
			</div>
		</div>
	</div>
</section>
