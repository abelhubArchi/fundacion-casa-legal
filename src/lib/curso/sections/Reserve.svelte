<script lang="ts">
	/**
	 * Evento + reserva. La reserva abre WhatsApp con un mensaje listo para enviar
	 * a la Fundación (no hay servidor: nada se guarda en esta página).
	 */
	import { site, event, departments, audience, waLink } from '#lib/curso/site.ts';
	import { fx } from '#lib/curso/fx.ts';
	import { googleCalendarUrl, downloadIcs } from '#lib/curso/calendar.ts';
	import Icon from '#lib/curso/components/Icon.svelte';
	import Seal from '#lib/curso/components/Seal.svelte';
	import Countdown from '#lib/curso/components/Countdown.svelte';

	const concerns = ['Comprar un inmueble', 'Vender un inmueble', 'Una herencia', 'Un anticrético', 'Lotes o preventas', 'Sanear mis papeles', 'Aprender / uso profesional'];

	let name = $state('');
	let phone = $state('');
	let city = $state('');
	let concern = $state('');
	let sent = $state(false);
	let error = $state('');

	const first = $derived(name.trim().split(/\s+/)[0] ?? '');
	// número de pase decorativo, derivado del nombre (no es un registro oficial)
	const passNo = $derived(
		name.trim()
			? String([...name.trim().toLowerCase()].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7) % 100000).padStart(5, '0')
			: '00000'
	);

	// Invitación para reenviar (crece por recomendación): abre WhatsApp para elegir contacto o grupo
	const shareUrl = 'https://www.casalegalbolivia.com/fundacion/derecho-propietario/?utm_source=whatsapp&utm_medium=referido&utm_campaign=dp21';
	const shareText = `Te comparto esta sesión GRATUITA en vivo para toda Bolivia 🏠\n"${site.courseName}: protege lo que te costó toda una vida" con ${site.instructor} (${site.org}).\n📅 ${event.dateLabel}, 20:00 hrs\nReserva aquí: ${shareUrl}`;
	const shareWa = `https://wa.me/?text=${encodeURIComponent(shareText)}`;

	function submit(e: SubmitEvent) {
		e.preventDefault();
		error = '';
		if (name.trim().length < 3) return (error = 'Escribe tu nombre completo.');
		if (phone.replace(/\D/g, '').length < 7) return (error = 'Escribe un número de WhatsApp válido.');
		const msg = [
			`Hola ${site.org}, quiero reservar mi lugar GRATIS en la sesión en vivo "${site.courseName}" con ${site.instructor}.`,
			`📅 ${event.dateLabel} · 20:00 (hora de Bolivia)`,
			``,
			`Nombre: ${name.trim()}`,
			`WhatsApp: ${phone.trim()}`,
			city ? `Ciudad: ${city}` : null,
			concern ? `Me interesa sobre todo: ${concern}` : null,
			``,
			`Por favor envíenme el enlace de conexión.`
		]
			.filter((l) => l !== null)
			.join('\n');
		window.open(waLink(msg), '_blank', 'noopener');
		sent = true;
	}
</script>

<section id="reservar" use:fx class="relative overflow-hidden py-28 md:py-40">
	<div class="glow pointer-events-none absolute -top-40 left-1/2 h-[50rem] w-[70rem] -translate-x-1/2" aria-hidden="true"></div>

	<div class="wrap relative">
		<div class="mx-auto max-w-3xl text-center">
			<p class="eyebrow justify-center" data-reveal>Tu lugar en la sesión en vivo</p>
			<h2 class="display h-lg mt-6 text-balance" data-split>
				Una noche. <span class="italic text-gold">Todo el país conectado.</span>
			</h2>
			<p class="lead mx-auto mt-6" data-reveal>
				Reserva en 20 segundos. Te enviamos el enlace por WhatsApp y te recordamos antes de empezar. La entrada es gratuita.
			</p>
		</div>

		<div class="mt-16 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
			<!-- Pase personalizado -->
			<div data-reveal>
				<div class="ticket" data-tilt>
					<div class="main">
						<div class="flex items-start justify-between gap-4">
							<div>
								<p class="font-mono text-[0.6rem] tracking-[0.26em] text-gold uppercase">Pase de acceso · En vivo</p>
								<p class="mt-2 font-display text-[clamp(1.4rem,2.6vw,2rem)] leading-tight">{site.courseName}</p>
							</div>
							<Seal size={56} />
						</div>

						<div class="mt-8 flex items-end gap-6">
							<div class="date">
								<span class="d font-display">21</span>
								<span class="font-mono text-xs tracking-[0.3em] text-gold uppercase">Dic · Lunes</span>
							</div>
							<div class="pb-2 text-sm text-ivory/75">
								<p class="flex items-center gap-2"><Icon name="clock" size={16} class="text-gold" /> 20:00 hrs · hora de Bolivia</p>
								<p class="mt-1.5 flex items-center gap-2"><Icon name="live" size={16} class="text-gold" /> En línea · toda Bolivia</p>
								<p class="mt-1.5 flex items-center gap-2"><Icon name="user" size={16} class="text-gold" /> Con {site.instructor}</p>
							</div>
						</div>

						<div class="mt-8 border-t border-dashed border-ivory/15 pt-5">
							<p class="font-mono text-[0.58rem] tracking-[0.26em] text-mute uppercase">Pase a nombre de</p>
							<p class="mt-1 truncate font-display text-2xl italic" class:text-ivory={first} class:text-ivory-2={!first}>
								{name.trim() || 'Tu nombre aquí'}
							</p>
						</div>
					</div>
					<div class="stub">
						<p class="vertical font-mono text-[0.6rem] tracking-[0.3em] uppercase">Entrada gratuita</p>
						<div class="bars" aria-hidden="true">
							{#each Array(26) as _, k}<i style="height:{[60, 90, 40, 100, 70][k % 5]}%; width:{k % 3 === 0 ? 3 : 1.5}px"></i>{/each}
						</div>
						<p class="font-mono text-[0.6rem] text-ink/60">N.° {passNo}</p>
					</div>
				</div>
				<p class="mt-3 text-center font-mono text-[0.58rem] tracking-[0.2em] text-mute uppercase">Pase ilustrativo · la confirmación llega por WhatsApp</p>

				<div class="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:flex-wrap sm:justify-center">
					<a href={googleCalendarUrl()} target="_blank" rel="noopener" class="btn btn-ghost !py-3 text-sm"><Icon name="calendar" size={17} /> Google Calendar</a>
					<button type="button" onclick={downloadIcs} class="btn btn-ghost !py-3 text-sm"><Icon name="download" size={17} /> Apple / Outlook (.ics)</button>
					<a href={shareWa} target="_blank" rel="noopener" class="btn btn-ghost !py-3 text-sm"><Icon name="whatsapp" size={17} /> Invitar a alguien</a>
				</div>
			</div>

			<!-- Formulario -->
			<div class="glass p-7 md:p-10" data-reveal>
				{#if !sent}
					<form onsubmit={submit} novalidate>
						<p class="font-display text-2xl">Reserva tu lugar</p>
						<p class="mt-1 text-sm text-mute">Se abrirá WhatsApp con tu mensaje listo para enviar.</p>

						<div class="mt-7 grid gap-4">
							<label class="block">
								<span class="mb-2 block text-xs tracking-wide text-ivory/60">Nombre completo *</span>
								<input class="field" bind:value={name} autocomplete="name" placeholder="Ej. María Quispe Mamani" required />
							</label>
							<label class="block">
								<span class="mb-2 block text-xs tracking-wide text-ivory/60">WhatsApp *</span>
								<input class="field" bind:value={phone} type="tel" inputmode="tel" autocomplete="tel" placeholder="Ej. 7XXXXXXX" required />
							</label>
							<div class="grid gap-4 sm:grid-cols-2">
								<label class="block">
									<span class="mb-2 block text-xs tracking-wide text-ivory/60">Ciudad</span>
									<select class="field" bind:value={city}>
										<option value="">Elige…</option>
										{#each departments as d}<option>{d}</option>{/each}
										<option>Otra / exterior</option>
									</select>
								</label>
								<label class="block">
									<span class="mb-2 block text-xs tracking-wide text-ivory/60">Me interesa sobre todo</span>
									<select class="field" bind:value={concern}>
										<option value="">Elige…</option>
										{#each concerns as c}<option>{c}</option>{/each}
									</select>
								</label>
							</div>
						</div>

						{#if error}<p class="mt-4 text-sm text-risk" role="alert">{error}</p>{/if}

						<button type="submit" class="btn btn-gold mt-7 w-full !py-4 text-base" data-cursor="Reservar">
							<Icon name="whatsapp" size={20} /> Reservar Mi Lugar Gratis
						</button>
						<p class="mt-4 text-center text-xs text-mute">Tus datos solo se usan para enviarte el enlace de la sesión.</p>
					</form>
				{:else}
					<div class="py-6 text-center" role="status">
						<div class="mx-auto grid h-16 w-16 place-items-center rounded-full bg-safe/15 text-safe"><Icon name="check" size={30} stroke={2.2} /></div>
						<p class="mt-6 font-display text-3xl">¡Listo{first ? `, ${first}` : ''}!</p>
						<p class="mx-auto mt-3 max-w-sm text-ivory/70">
							Envía el mensaje que se abrió en WhatsApp para confirmar tu lugar. Si no se abrió,
							<a class="text-gold underline" href={waLink()} target="_blank" rel="noopener">toca aquí</a>.
						</p>
						<div class="mt-8">
							<p class="mb-3 font-mono text-[0.62rem] tracking-[0.24em] text-mute uppercase">Nos vemos en</p>
							<Countdown />
						</div>
						<div class="mt-8 rounded-2xl border border-gold/25 bg-gold/5 p-5">
							<p class="font-display text-xl">¿Quién más debería estar?</p>
							<p class="mt-1 text-sm text-ivory/65">Invita a tu familia o a quien esté por comprar, heredar o dar un anticrético.</p>
							<a href={shareWa} target="_blank" rel="noopener" class="btn btn-gold mt-4 w-full !py-3 text-sm"><Icon name="whatsapp" size={18} /> Invitar por WhatsApp</a>
						</div>
						<button type="button" class="mt-6 text-xs text-mute underline-offset-4 hover:underline" onclick={() => (sent = false)}>Editar mis datos</button>
					</div>
				{/if}
			</div>
		</div>

		<!-- Para quién es + cobertura -->
		<div class="mt-24 grid gap-12 lg:grid-cols-2">
			<div data-reveal>
				<p class="eyebrow">Esta sesión es para ti si…</p>
				<ul class="mt-6 grid gap-3">
					{#each audience as a}
						<li class="flex items-start gap-3 rounded-2xl border border-ivory/10 px-5 py-4">
							<span class="mt-0.5 text-gold"><Icon name="check" size={18} stroke={2} /></span>{a}
						</li>
					{/each}
				</ul>
			</div>
			<div data-reveal>
				<p class="eyebrow">Desde cualquier ciudad</p>
				<p class="mt-6 font-display text-3xl leading-tight">Te conectas desde tu celular, estés donde estés.</p>
				<ul class="mt-8 flex flex-wrap gap-2">
					{#each departments as d, i}
						<li class="city chip text-ivory/70" style="animation-delay:{i * 0.45}s"><Icon name="pin" size={13} />{d}</li>
					{/each}
				</ul>
				<dl class="mt-10 grid gap-4 text-sm sm:grid-cols-2">
					<div class="rounded-2xl bg-ink-2 p-5"><dt class="text-mute">Plataforma</dt><dd class="mt-1 text-ivory/90">{event.platform}</dd></div>
					<div class="rounded-2xl bg-ink-2 p-5"><dt class="text-mute">Costo</dt><dd class="mt-1 text-ivory/90">{event.price} · certificado opcional</dd></div>
				</dl>
			</div>
		</div>
	</div>
</section>

<style>
	.glow {
		background: radial-gradient(ellipse at center, color-mix(in oklab, var(--color-gold) 13%, transparent), transparent 65%);
	}
	.ticket {
		display: grid;
		grid-template-columns: 1fr 5.5rem;
		border-radius: 1.6rem;
		filter: drop-shadow(0 50px 60px rgb(0 0 0 / 0.55));
	}
	.main {
		padding: clamp(1.4rem, 3vw, 2.2rem);
		border-radius: 1.6rem 0 0 1.6rem;
		background:
			radial-gradient(120% 100% at 0% 0%, color-mix(in oklab, var(--color-blue) 45%, transparent), transparent 60%),
			linear-gradient(160deg, var(--color-ink-3), var(--color-ink-2));
		border: 1px solid color-mix(in oklab, var(--color-gold) 25%, transparent);
		border-right: 0;
		/* muescas del troquel */
		-webkit-mask: radial-gradient(circle at 100% 0, transparent 0.9rem, #000 0.95rem) top / 100% 51% no-repeat, radial-gradient(circle at 100% 100%, transparent 0.9rem, #000 0.95rem) bottom / 100% 51% no-repeat;
		mask: radial-gradient(circle at 100% 0, transparent 0.9rem, #000 0.95rem) top / 100% 51% no-repeat, radial-gradient(circle at 100% 100%, transparent 0.9rem, #000 0.95rem) bottom / 100% 51% no-repeat;
		min-width: 0;
	}
	.stub {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		padding: 1.4rem 0.5rem;
		border-radius: 0 1.6rem 1.6rem 0;
		background: linear-gradient(170deg, var(--color-gold-2), var(--color-gold) 60%, var(--color-amber));
		color: var(--color-ink);
		border-left: 2px dashed rgb(5 13 26 / 0.35);
		-webkit-mask: radial-gradient(circle at 0 0, transparent 0.9rem, #000 0.95rem) top / 100% 51% no-repeat, radial-gradient(circle at 0 100%, transparent 0.9rem, #000 0.95rem) bottom / 100% 51% no-repeat;
		mask: radial-gradient(circle at 0 0, transparent 0.9rem, #000 0.95rem) top / 100% 51% no-repeat, radial-gradient(circle at 0 100%, transparent 0.9rem, #000 0.95rem) bottom / 100% 51% no-repeat;
	}
	.vertical {
		writing-mode: vertical-rl;
		transform: rotate(180deg);
	}
	.bars {
		display: flex;
		align-items: center;
		gap: 2px;
		height: 3.2rem;
		writing-mode: horizontal-tb;
		transform: rotate(90deg);
	}
	.bars i {
		display: block;
		background: var(--color-ink);
	}
	.date {
		display: flex;
		flex-direction: column;
	}
	.date .d {
		font-size: clamp(4.5rem, 9vw, 6.5rem);
		line-height: 0.85;
		background: linear-gradient(170deg, var(--color-gold-2), var(--color-amber));
		-webkit-background-clip: text;
		background-clip: text;
		color: transparent;
	}
	.city {
		animation: lit 4.5s ease-in-out infinite;
	}
	@keyframes lit {
		0%,
		70%,
		100% {
			border-color: color-mix(in oklab, currentColor 20%, transparent);
			color: color-mix(in oklab, var(--color-ivory) 70%, transparent);
		}
		10%,
		25% {
			border-color: var(--color-gold);
			color: var(--color-gold-2);
			box-shadow: 0 0 24px -6px var(--color-gold);
		}
	}
	select.field option {
		color: #111;
	}
</style>
