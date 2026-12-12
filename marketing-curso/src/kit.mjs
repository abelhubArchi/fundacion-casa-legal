/**
 * Piezas comunes del kit de marketing (SVG → PNG con sharp).
 * Fuentes del sistema macOS: Bodoni 72 (titulares), Avenir Next (texto), Menlo (etiquetas).
 */
import sharp from 'sharp';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
export const root = resolve(here, '../..');

export const C = {
	ink: '#050d1a',
	ink2: '#0a1830',
	ink3: '#10264a',
	blue: '#1f4f94',
	blue2: '#4f86d9',
	blue3: '#9cc0f5',
	ivory: '#f7f3ea',
	paper: '#fbf6ea',
	gold: '#d4a64a',
	gold2: '#f2d48e',
	gold3: '#9a7326',
	amber: '#eda43a',
	mute: '#8c99b0',
	risk: '#e0644f',
	safe: '#46b383'
};
export const F = {
	display: "'Bodoni 72', Didot, Georgia, serif",
	sans: "'Avenir Next', Avenir, Helvetica, sans-serif",
	mono: 'Menlo, monospace',
	script: "'Snell Roundhand', cursive"
};

export const EVENT = {
	date: 'LUNES 21 DE DICIEMBRE',
	time: '20:00 HRS',
	short: 'Lun 21 dic · 20:00',
	url: 'casalegalbolivia.com/fundacion/derecho-propietario',
	fullUrl: 'https://www.casalegalbolivia.com/fundacion/derecho-propietario/',
	wa: '+591 796 07574'
};

let logoData = null;
/** Logo oficial (sin fondo) como data URI PNG */
export async function loadLogo() {
	if (logoData) return logoData;
	const buf = await sharp(readFileSync(resolve(root, 'static/brand/logo-mark-640.webp'))).png().toBuffer();
	logoData = `data:image/png;base64,${buf.toString('base64')}`;
	return logoData;
}
export const logo = (x, y, w, op = 1) => `<image href="${logoData}" x="${x}" y="${y}" width="${w}" height="${w * 0.86}" opacity="${op}" preserveAspectRatio="xMidYMid meet"/>`;

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/**
 * Texto multilínea. Cada línea puede ser string o lista de segmentos:
 *   [{ s: 'texto' }, { s: 'dorado', gold: true, italic: true }]
 */
export function text(x, y, lines, o = {}) {
	const { size = 40, lh = 1.15, font = F.sans, fill = C.ivory, weight = 400, anchor = 'start', ls = 0, italic = false, upper = false, op = 1 } = o;
	const arr = Array.isArray(lines) ? lines : [lines];
	const body = arr
		.map((ln, i) => {
			const segs = Array.isArray(ln) ? ln : [{ s: ln }];
			const inner = segs
				.map((sg) => {
					const attrs = [];
					if (sg.gold) attrs.push('fill="url(#gold)"');
					if (sg.color) attrs.push(`fill="${sg.color}"`);
					if (sg.italic) attrs.push('font-style="italic"');
					if (sg.weight) attrs.push(`font-weight="${sg.weight}"`);
					return `<tspan ${attrs.join(' ')}>${esc(upper ? sg.s.toUpperCase() : sg.s)}</tspan>`;
				})
				.join('');
			return `<tspan x="${x}" dy="${i === 0 ? 0 : size * lh}">${inner}</tspan>`;
		})
		.join('');
	return `<text xml:space="preserve" x="${x}" y="${y}" font-family="${font}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}" letter-spacing="${ls}" ${italic ? 'font-style="italic"' : ''} opacity="${op}">${body}</text>`;
}

/** Fondo: degradado azul noche + cuadrícula de plano + resplandores */
export function bg(w, h, { glow = true, grid = true, light = false } = {}) {
	if (light)
		return `<rect width="${w}" height="${h}" fill="${C.ivory}"/>
		<rect width="${w}" height="${h}" fill="url(#lines)" opacity=".6"/>
		<circle cx="${w * 0.9}" cy="${h * 0.05}" r="${Math.max(w, h) * 0.6}" fill="url(#glowGold)" opacity=".5"/>`;
	return `<rect width="${w}" height="${h}" fill="${C.ink}"/>
	${glow ? `<circle cx="${w * 0.92}" cy="${h * 0.04}" r="${Math.max(w, h) * 0.62}" fill="url(#glowGold)"/>
	<circle cx="${w * 0.02}" cy="${h * 1.02}" r="${Math.max(w, h) * 0.75}" fill="url(#glowBlue)"/>` : ''}
	${grid ? `<rect width="${w}" height="${h}" fill="url(#grid)"/>` : ''}
	<rect width="${w}" height="${h}" filter="url(#grain)" opacity=".07"/>`;
}

export function defs() {
	return `<defs>
	<linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
		<stop offset="0" stop-color="${C.gold2}"/><stop offset=".5" stop-color="${C.gold}"/><stop offset="1" stop-color="${C.amber}"/>
	</linearGradient>
	<linearGradient id="goldH" x1="0" y1="0" x2="1" y2="0">
		<stop offset="0" stop-color="${C.gold3}"/><stop offset=".35" stop-color="${C.gold2}"/><stop offset=".7" stop-color="${C.gold}"/><stop offset="1" stop-color="${C.amber}"/>
	</linearGradient>
	<radialGradient id="glowGold"><stop offset="0" stop-color="${C.amber}" stop-opacity=".28"/><stop offset="1" stop-color="${C.amber}" stop-opacity="0"/></radialGradient>
	<radialGradient id="glowBlue"><stop offset="0" stop-color="${C.blue}" stop-opacity=".6"/><stop offset="1" stop-color="${C.blue}" stop-opacity="0"/></radialGradient>
	<pattern id="grid" width="96" height="96" patternUnits="userSpaceOnUse">
		<path d="M96 0H0V96" fill="none" stroke="${C.blue2}" stroke-opacity=".13"/>
		<path d="M24 0V96M48 0V96M72 0V96M0 24H96M0 48H96M0 72H96" fill="none" stroke="${C.blue2}" stroke-opacity=".05"/>
	</pattern>
	<pattern id="lines" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M0 31.5H32" stroke="${C.ink}" stroke-opacity=".05"/></pattern>
	<filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter>
	<filter id="shadow" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="24" stdDeviation="28" flood-color="#000" flood-opacity=".55"/></filter>
	</defs>`;
}

/** Cinta dorada superior con el dato del evento */
export function ribbon(w, y = 0, h = 64, label = `EN VIVO PARA TODA BOLIVIA  •  ${EVENT.date}  •  ${EVENT.time}`) {
	return `<rect x="0" y="${y}" width="${w}" height="${h}" fill="url(#goldH)"/>
	${text(w / 2, y + h / 2 + h * 0.15, label, { size: h * 0.32, font: F.mono, fill: C.ink, anchor: 'middle', ls: h * 0.06, weight: 700 })}`;
}

/** Píldora con borde dorado (etiqueta) */
export function pill(x, y, label, { size = 24, dot = true, anchor = 'start', fill = 'rgba(5,13,26,.55)', color = C.gold2 } = {}) {
	const w = label.length * size * 0.66 + (dot ? size * 2.4 : size * 1.6);
	const h = size * 2.2;
	const x0 = anchor === 'middle' ? x - w / 2 : x;
	return `<rect x="${x0}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="${fill}" stroke="${C.gold}" stroke-opacity=".5"/>
	${dot ? `<circle cx="${x0 + size * 1.1}" cy="${y + h / 2}" r="${size * 0.28}" fill="${C.risk}"/><circle cx="${x0 + size * 1.1}" cy="${y + h / 2}" r="${size * 0.5}" fill="none" stroke="${C.risk}" stroke-opacity=".5"/>` : ''}
	${text(x0 + (dot ? size * 1.9 : size * 0.8), y + h / 2 + size * 0.36, label, { size, font: F.mono, fill: color, ls: size * 0.12 })}`;
}

/** Botón dorado */
export function button(x, y, w, h, label, { size, anchor = 'start' } = {}) {
	const fs = size ?? h * 0.36;
	const x0 = anchor === 'middle' ? x - w / 2 : x;
	return `<g filter="url(#shadow)"><rect x="${x0}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="url(#gold)"/></g>
	<rect x="${x0}" y="${y}" width="${w}" height="${h / 2}" rx="${h / 4}" fill="#fff" opacity=".12"/>
	${text(x0 + w / 2, y + h / 2 + fs * 0.36, label, { size: fs, font: F.sans, fill: C.ink, anchor: 'middle', weight: 700 })}`;
}

/** Bloque de fecha grande "21 DIC" */
export function dateBlock(x, y, s = 1) {
	return `${text(x, y + 150 * s, '21', { size: 190 * s, font: F.display, fill: 'url(#gold)' })}
	${text(x + 230 * s, y + 70 * s, 'DICIEMBRE · LUNES', { size: 22 * s, font: F.mono, fill: C.gold, ls: 4 * s })}
	${text(x + 230 * s, y + 118 * s, '20:00 hrs', { size: 46 * s, font: F.display, fill: C.ivory })}
	${text(x + 230 * s, y + 152 * s, 'hora de Bolivia', { size: 22 * s, font: F.sans, fill: C.mute })}`;
}

/** Pie de marca: logo + nombre + web */
export function brandFooter(w, y, { url = true, size = 1, light = false } = {}) {
	const s = size;
	const col = light ? C.ink : C.ivory;
	return `<line x1="${60 * s}" y1="${y - 26 * s}" x2="${w - 60 * s}" y2="${y - 26 * s}" stroke="${C.gold}" stroke-opacity=".35"/>
	${logo(60 * s, y - 6 * s, 74 * s)}
	${text(150 * s, y + 30 * s, 'Fundación Casa Legal', { size: 30 * s, font: F.display, fill: col })}
	${text(150 * s, y + 58 * s, 'CON HUGO SANTOS QUELCA', { size: 16 * s, font: F.mono, fill: light ? C.gold3 : C.gold, ls: 3 * s })}
	${url ? text(w - 60 * s, y + 46 * s, EVENT.url, { size: 19 * s, font: F.mono, fill: light ? C.gold3 : C.mute, anchor: 'end' }) : ''}`;
}

/** Casa en línea dorada (ilustración) */
export function house(x, y, s = 1, op = 1) {
	return `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="url(#gold)" stroke-width="${2 / s}" stroke-linejoin="round" stroke-linecap="round" opacity="${op}">
		<path d="M20 120 150 20l130 100"/><path d="M45 102v138h210V102"/><path d="M125 240v-70h50v70"/>
		<rect x="70" y="130" width="40" height="34"/><rect x="190" y="130" width="40" height="34"/>
		<path d="M0 248h300" /><path d="M150 20v-12M144 8h12"/>
	</g>`;
}

/** Tarjeta "Folio Real" ilustrativa con alertas */
export function folio(x, y, s = 1) {
	const rows = [
		['TITULARIDAD', 'Titular inscrito (ejemplo)', C.safe, '✓'],
		['SUPERFICIE', 'Coincide con el plano', C.safe, '✓'],
		['GRAVÁMENES', 'Hipoteca vigente', C.risk, '!'],
		['ANOTACIONES', 'Anotación preventiva', C.risk, '!'],
		['IMPUESTOS', 'Gestiones pendientes', C.amber, '!']
	];
	return `<g transform="translate(${x} ${y}) scale(${s})">
		<g filter="url(#shadow)"><rect width="440" height="520" rx="28" fill="${C.paper}"/></g>
		<rect x="-8" y="-8" width="456" height="536" rx="34" fill="none" stroke="${C.gold}" stroke-opacity=".25" stroke-width="8"/>
		${text(32, 52, 'REGISTRO · DERECHOS REALES', { size: 13, font: F.mono, fill: C.gold3, ls: 3 })}
		${text(32, 92, 'Folio Real', { size: 36, font: F.display, fill: C.ink })}
		<circle cx="385" cy="70" r="36" fill="none" stroke="${C.gold3}" stroke-dasharray="4 4" stroke-width="1.5"/>
		${text(385, 74, 'EJEMPLO', { size: 10, font: F.mono, fill: C.gold3, anchor: 'middle', ls: 2 })}
		${rows
			.map(
				([k, v, col, sym], i) => `<rect x="24" y="${130 + i * 66}" width="392" height="54" rx="12" fill="${C.ink}" fill-opacity=".04"/>
			<rect x="24" y="${130 + i * 66}" width="4" height="54" fill="${col}" opacity="${col === C.safe ? 0 : 0.8}"/>
			${text(42, 162 + i * 66, k, { size: 11, font: F.mono, fill: '#5b6577', ls: 1.5 })}
			${text(160, 162 + i * 66, v, { size: 17, font: F.sans, fill: C.ink })}
			<circle cx="392" cy="${157 + i * 66}" r="13" fill="${col}"/>
			${text(392, 163 + i * 66, sym, { size: 17, font: F.sans, fill: '#fff', anchor: 'middle', weight: 700 })}`
			)
			.join('')}
		<line x1="24" y1="472" x2="416" y2="472" stroke="${C.ink}" stroke-opacity=".2" stroke-dasharray="4 4"/>
		${text(32, 502, 'DIAGNÓSTICO', { size: 12, font: F.mono, fill: C.risk, ls: 2 })}
		${text(416, 504, '3 alertas antes de firmar', { size: 22, font: F.display, fill: C.risk, anchor: 'end' })}
	</g>`;
}

/** Partículas doradas deterministas */
export function motes(w, h, n = 24, seed = 1) {
	let out = '';
	for (let i = 0; i < n; i++) {
		const x = ((i * 137 + seed * 61) % 1000) / 1000;
		const y = ((i * 251 + seed * 97) % 1000) / 1000;
		const r = 1.5 + (i % 4);
		out += `<circle cx="${x * w}" cy="${y * h}" r="${r}" fill="${C.gold2}" opacity="${0.25 + (i % 5) * 0.12}"/>`;
	}
	return out;
}

/** Contorno de texto gigante de fondo */
export function ghost(x, y, str, size, { anchor = 'start', color = C.gold, op = 0.18, italic = false } = {}) {
	return `<text xml:space="preserve" x="${x}" y="${y}" font-family="${F.display}" font-size="${size}" text-anchor="${anchor}" fill="none" stroke="${color}" stroke-opacity="${op}" stroke-width="1.5" ${italic ? 'font-style="italic"' : ''}>${esc(str)}</text>`;
}

export function svg(w, h, body) {
	return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${defs()}${body}</svg>`;
}

export async function render(file, w, h, body, { transparent = false } = {}) {
	const out = resolve(root, 'marketing-curso', file);
	await sharp(Buffer.from(svg(w, h, body)), { density: 72 })
		.png({ compressionLevel: 9 })
		.toFile(out);
	return out;
}
