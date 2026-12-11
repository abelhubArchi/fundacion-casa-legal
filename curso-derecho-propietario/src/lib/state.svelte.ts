import { event } from './site.ts';

/** Estado global de la interfaz */
export const ui = $state({
	ready: true,
	menuOpen: false
});

export const START = new Date(event.startISO).getTime();
export const END = START + event.durationMin * 60_000;

/** Reloj compartido: se actualiza cada segundo desde +layout.svelte */
export const clock = $state({ now: 0 });

export type Phase = 'before' | 'live' | 'after';

export function phaseAt(now: number): Phase {
	if (!now || now < START) return 'before';
	if (now < END) return 'live';
	return 'after';
}

/** Días / horas / minutos / segundos que faltan (nunca negativos) */
export function remaining(now: number) {
	const ms = Math.max(0, START - (now || START));
	const s = Math.floor(ms / 1000);
	return {
		d: Math.floor(s / 86400),
		h: Math.floor((s % 86400) / 3600),
		m: Math.floor((s % 3600) / 60),
		s: s % 60
	};
}

export const pad = (n: number) => String(n).padStart(2, '0');
