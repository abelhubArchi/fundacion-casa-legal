/**
 * Genera todo el kit de marketing del curso en marketing/<carpeta>/*.png
 *   node marketing/src/build.mjs          → todo
 *   node marketing/src/build.mjs feed     → solo las piezas cuyo nombre contenga "feed"
 */
import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import QRCode from 'qrcode';
import { C, F, EVENT, root, loadLogo, logo, text, bg, ribbon, pill, button, dateBlock, brandFooter, house, folio, motes, ghost, render, esc } from './kit.mjs';

await loadLogo();
const only = process.argv[2];
const jobs = [];
const job = (file, w, h, body) => jobs.push({ file, w, h, body });

const risks = [
	['El adelanto que se esfuma', 'Entregas arras o un adelanto “para separar” sin verificar quién es el verdadero titular.', 'Qué revisar —y en qué orden— antes de entregar un solo boliviano.'],
	['La doble venta', 'El mismo inmueble se ofrece a más de una persona. Gana quien inscribe primero.', 'Por qué la inscripción en Derechos Reales es tu escudo.'],
	['El gravamen escondido', 'Hipotecas, embargos o anotaciones que nadie te mencionó y aparecen al transferir.', 'A leer el Folio Real y detectar lo que frena una operación.'],
	['El lote que no existe en papel', 'Preventas sin aprobación municipal, sin planimetría o con colindancias en conflicto.', 'Las señales de una urbanización sin respaldo.'],
	['El anticrético sin respaldo', 'Entregas tus ahorros con un papel privado, sobre un inmueble ya comprometido.', 'Los pasos para que tu anticrético sea oponible.'],
	['La cláusula trampa', 'Penalidades desproporcionadas, plazos ambiguos o renuncias escondidas en la letra chica.', 'A reconocer las cláusulas abusivas antes de firmar.']
];
const modules = [
	['Comprar o vender sin caer en estafas', 'Qué revisar antes de dar adelantos o firmar.'],
	['Lectura práctica del Folio Real', 'Gravámenes, restricciones y anotaciones.'],
	['Saneamiento, planos y catastro', 'Lo que suele trancar los trámites.'],
	['Lotes, preventas y anticréticos', 'Promesas engañosas y cláusulas abusivas.'],
	['Ruta segura al título', 'Pasos ordenados hasta consolidar tu derecho.']
];

/* ═══════════════ FEED 4:5 (1080×1350) ═══════════════ */
const W = 1080, H = 1350;

// 01 · Lanzamiento
job('01-feed-4x5/01-lanzamiento.png', W, H, `
	${bg(W, H)}${motes(W, H, 26, 1)}
	${house(560, 120, 1.9, 0.12)}
	${ribbon(W, 0, 62)}
	${pill(70, 130, 'SESIÓN EN VIVO · GRATIS', { size: 22 })}
	${text(70, 330, ['Protege lo que', 'te costó', [{ s: 'toda una vida.', gold: true, italic: true }]], { size: 118, lh: 1.02, font: F.display })}
	${text(70, 700, ['Domina el derecho propietario en Bolivia', 'y no caigas en estafas al comprar, heredar', 'o dar un anticrético.'], { size: 34, lh: 1.4, fill: '#c9d3e6' })}
	${dateBlock(70, 830, 0.95)}
	${button(70, 1060, 560, 92, 'Reserva gratis · link en bio')}
	${brandFooter(W, 1240)}
`);

// 02 · Instructor
job('01-feed-4x5/02-instructor.png', W, H, `
	${bg(W, H)}
	${ghost(W + 40, 560, 'Autoridad', 300, { anchor: 'end', op: 0.1, italic: true })}
	${ribbon(W, 0, 62)}
	<g transform="translate(70 150)">
		<rect width="400" height="500" rx="36" fill="${C.ink3}" stroke="${C.gold}" stroke-opacity=".4"/>
		<circle cx="200" cy="200" r="190" fill="url(#glowBlue)"/>
		${logo(70, 110, 260)}
		${text(200, 470, 'REEMPLAZAR CON FOTO', { size: 14, font: F.mono, fill: C.mute, anchor: 'middle', ls: 3 })}
	</g>
	${text(510, 210, 'QUIÉN TE GUÍA', { size: 22, font: F.mono, fill: C.gold, ls: 5 })}
	${text(510, 300, ['Hugo', 'Santos Quelca'], { size: 78, lh: 1.02, font: F.display })}
	${text(510, 460, ['Abogado · Fundador y CEO', 'de Casa Legal Inmobiliaria'], { size: 28, lh: 1.35, fill: '#c9d3e6' })}
	${[
		['DOCTORADO', 'Derecho Constitucional · UMSA'],
		['MAGÍSTER', 'Derecho Civil y Corporativo · UASB'],
		['AUTOR', 'Tratado de Derecho Urbano y Saneamiento']
	]
		.map(
			([k, v], i) => `<rect x="70" y="${730 + i * 112}" width="${W - 140}" height="96" rx="20" fill="${C.ink2}" stroke="${C.gold}" stroke-opacity=".2"/>
		${text(110, 770 + i * 112, k, { size: 18, font: F.mono, fill: C.gold, ls: 4 })}
		${text(110, 808 + i * 112, v, { size: 30, fill: C.ivory })}`
		)
		.join('')}
	${text(70, 1120, [[{ s: '“La verdadera innovación nace en la intersección' }], [{ s: 'de la audacia y la precisión legal.”' }]], { size: 30, lh: 1.35, font: F.display, italic: true, fill: C.gold2 })}
	${brandFooter(W, 1240)}
`);

// 03 · Temario
job('01-feed-4x5/03-temario.png', W, H, `
	${bg(W, H)}
	${ribbon(W, 0, 62)}
	${text(70, 170, '¿QUÉ VAS A APRENDER?', { size: 22, font: F.mono, fill: C.gold, ls: 5 })}
	${text(70, 270, ['Cinco ejes prácticos.', [{ s: 'Cero tecnicismos.', gold: true, italic: true }]], { size: 76, lh: 1.08, font: F.display })}
	${modules
		.map(
			([t, d], i) => `<g transform="translate(70 ${440 + i * 148})">
		<rect width="${W - 140}" height="128" rx="24" fill="${C.ink2}" stroke="${C.gold}" stroke-opacity="${i === 1 ? 0.6 : 0.18}"/>
		${text(36, 86, `0${i + 1}`, { size: 64, font: F.display, fill: 'url(#gold)' })}
		${text(150, 58, t, { size: 34, font: F.display, fill: C.ivory })}
		${text(150, 98, d, { size: 24, fill: C.mute })}
	</g>`
		)
		.join('')}
	${brandFooter(W, 1240)}
`);

// 04 · Quiz de interacción
job('01-feed-4x5/04-quiz.png', W, H, `
	${bg(W, H)}
	${ghost(W / 2, 520, '?', 900, { anchor: 'middle', op: 0.08 })}
	${ribbon(W, 0, 62)}
	${pill(70, 130, 'PONTE A PRUEBA', { size: 22, dot: false })}
	${text(70, 300, ['Vas a dar un adelanto', 'por una casa.', [{ s: '¿Qué revisas primero?', gold: true, italic: true }]], { size: 70, lh: 1.1, font: F.display })}
	${[
		'Que el vendedor tenga las llaves',
		'Quién es el titular inscrito y si hay gravámenes',
		'Lo que dicen los vecinos',
		'Que el precio sea una oportunidad'
	]
		.map(
			(o, i) => `<rect x="70" y="${570 + i * 120}" width="${W - 140}" height="100" rx="22" fill="${C.ink2}" stroke="${C.ivory}" stroke-opacity=".15"/>
		<rect x="96" y="${592 + i * 120}" width="56" height="56" rx="14" fill="${C.ivory}" fill-opacity=".08"/>
		${text(124, 630 + i * 120, 'ABCD'[i], { size: 28, font: F.mono, fill: C.gold2, anchor: 'middle' })}
		${text(178, 632 + i * 120, o, { size: 30, fill: C.ivory })}`
		)
		.join('')}
	${text(W / 2, 1100, 'Responde en comentarios: A, B, C o D.', { size: 30, fill: C.ivory, anchor: 'middle', weight: 600 })}
	${text(W / 2, 1150, 'La respuesta, explicada en vivo el lunes 21 a las 20:00.', { size: 26, fill: C.mute, anchor: 'middle' })}
	${brandFooter(W, 1240)}
`);

// 05 · Mitos vs realidad
const myths = [
	['“Con un contrato privado ya soy dueño frente a todos.”', 'Para oponer tu derecho a terceros, debe estar inscrito en Derechos Reales.'],
	['“El anticrético no necesita registro.”', 'Inscribirlo es lo que te protege si el inmueble tiene otras cargas o cambia de manos.'],
	['“Si el lote tiene plano, ya está saneado.”', 'Un plano no reemplaza la aprobación municipal ni la inscripción del lote.']
];
job('01-feed-4x5/05-mitos-realidad.png', W, H, `
	${bg(W, H)}
	${ribbon(W, 0, 62)}
	${text(70, 170, 'MITO VS. REALIDAD', { size: 22, font: F.mono, fill: C.gold, ls: 5 })}
	${text(70, 260, ['Lo que “todos dicen”', [{ s: 'y te puede costar caro.', gold: true, italic: true }]], { size: 64, lh: 1.1, font: F.display })}
	${myths
		.map(
			([m, r], i) => `<g transform="translate(70 ${400 + i * 255})">
		<rect width="${W - 140}" height="232" rx="26" fill="${C.ink2}" stroke="${C.gold}" stroke-opacity=".18"/>
		<rect x="0" y="0" width="${W - 140}" height="92" rx="26" fill="${C.risk}" fill-opacity=".1"/>
		${text(32, 56, 'MITO', { size: 18, font: F.mono, fill: C.risk, ls: 4 })}
		${text(130, 58, m, { size: 27, font: F.display, italic: true, fill: '#f1b3a8' })}
		${text(32, 136, 'REALIDAD', { size: 18, font: F.mono, fill: C.safe, ls: 4 })}
		${text(32, 176, wrap(r, 62), { size: 24, lh: 1.3, fill: C.ivory })}
	</g>`
		)
		.join('')}
	${text(70, 1192, 'Todo esto y más, en vivo el lunes 21 · 20:00 · gratis', { size: 26, fill: C.gold2, weight: 600 })}
	${brandFooter(W, 1262, { size: 0.9 })}
`);

// 06 · Folio Real (curiosidad)
job('01-feed-4x5/06-folio-real.png', W, H, `
	${bg(W, H)}${motes(W, H, 18, 4)}
	${ribbon(W, 0, 62)}
	${text(70, 175, ['¿Sabrías encontrar', [{ s: 'las 3 alertas?', gold: true, italic: true }]], { size: 82, lh: 1.05, font: F.display })}
	${folio(300, 360, 1.08)}
	${text(70, 1080, ['Un solo papel mal revisado puede costarte años de esfuerzo.', 'Aprende a leer el Folio Real el lunes 21 · 20:00.'], { size: 27, lh: 1.45, fill: '#c9d3e6' })}
	${text(70, 1170, 'ILUSTRACIÓN CON DATOS FICTICIOS', { size: 15, font: F.mono, fill: C.mute, ls: 3 })}
	${brandFooter(W, 1240)}
`);

// 07 · Certificado de Valor
job('01-feed-4x5/07-certificado.png', W, H, `
	${bg(W, H)}
	${ribbon(W, 0, 62)}
	${text(70, 170, 'OPCIONAL · AL TERMINAR LA SESIÓN', { size: 22, font: F.mono, fill: C.gold, ls: 4 })}
	${text(70, 270, ['Demuestra lo que', 'aprendiste.', [{ s: 'Llévatelo certificado.', gold: true, italic: true }]], { size: 72, lh: 1.06, font: F.display })}
	<g transform="translate(140 520) rotate(-3)">
		<g filter="url(#shadow)"><rect width="800" height="566" fill="${C.paper}"/></g>
		<rect x="18" y="18" width="764" height="530" fill="none" stroke="${C.gold3}" stroke-width="4"/>
		<rect x="30" y="30" width="740" height="506" fill="none" stroke="${C.gold3}" stroke-width="1"/>
		${logo(355, 52, 90)}
		${text(400, 172, 'FUNDACIÓN CASA LEGAL', { size: 18, font: F.display, fill: C.ink3, anchor: 'middle', ls: 6 })}
		${text(400, 250, 'Certificado de Valor', { size: 62, font: F.script, fill: C.gold3, anchor: 'middle' })}
		${text(400, 292, 'SE OTORGA EL PRESENTE A', { size: 13, font: F.sans, fill: '#666', anchor: 'middle', ls: 3 })}
		${text(400, 350, 'Tu nombre aquí', { size: 42, font: F.display, italic: true, fill: C.ink3, anchor: 'middle' })}
		<line x1="230" y1="372" x2="570" y2="372" stroke="${C.gold3}"/>
		${text(400, 410, 'Derecho Propietario en Bolivia · 21 de diciembre de 2026', { size: 16, fill: '#444', anchor: 'middle' })}
		<circle cx="400" cy="470" r="40" fill="url(#gold)"/>
		${logo(372, 446, 56, 0.6)}
		${text(660, 500, 'Hugo Santos Quelca', { size: 18, font: F.display, fill: C.ink3, anchor: 'middle' })}
		<line x1="560" y1="476" x2="760" y2="476" stroke="#444"/>
	</g>
	${text(70, 1170, '1 · Asiste gratis   2 · Rinde el examen   3 · Solicita tu certificado', { size: 25, fill: C.ivory, weight: 600 })}
	${brandFooter(W, 1250, { size: 0.9 })}
`);

// 08–10 · Cuenta regresiva (feed)
const countdown = [
	['08-faltan-7-dias', '7', 'DÍAS', 'Faltan', 'para proteger tu patrimonio.'],
	['09-es-manana', 'Mañana', '', 'Es', '20:00 hrs · en vivo y gratis.'],
	['10-es-hoy', 'Hoy', '', 'Es', 'a las 20:00 · conéctate puntual.']
];
for (const [f, big, unit, pre, sub] of countdown) {
	const isNum = /^\d+$/.test(big);
	job(`01-feed-4x5/${f}.png`, W, H, `
		${bg(W, H)}${motes(W, H, 30, big.length)}
		${ribbon(W, 0, 62)}
		${ghost(W / 2, 980, big, isNum ? 900 : 360, { anchor: 'middle', op: 0.12, italic: !isNum })}
		${text(W / 2, 260, pre, { size: 60, font: F.display, anchor: 'middle', italic: true, fill: C.gold2 })}
		${text(W / 2, isNum ? 700 : 600, big, { size: isNum ? 460 : 190, font: F.display, anchor: 'middle', fill: 'url(#gold)' })}
		${unit ? text(W / 2, 790, unit, { size: 40, font: F.mono, anchor: 'middle', fill: C.ivory, ls: 16 }) : ''}
		${text(W / 2, 900, sub, { size: 38, font: F.display, anchor: 'middle', fill: C.ivory })}
		${text(W / 2, 960, 'Derecho Propietario en Bolivia · con Hugo Santos Quelca', { size: 26, anchor: 'middle', fill: C.mute })}
		${button(W / 2, 1040, 560, 92, 'Reserva gratis · link en bio', { anchor: 'middle' })}
		${brandFooter(W, 1240)}
	`);
}

/* ═══════════════ CARRUSEL "6 trampas" (1080×1350) ═══════════════ */
job('02-carrusel-trampas/01-portada.png', W, H, `
	${bg(W, H)}${motes(W, H, 20, 7)}
	${ghost(-30, 1060, '6', 1100, { op: 0.1 })}
	${ribbon(W, 0, 62)}
	${pill(70, 130, 'GUARDA ESTE POST', { size: 22, dot: false })}
	${text(70, 420, ['6 trampas que', 'te pueden costar', [{ s: 'tu casa', gold: true, italic: true }, { s: ' (o tus ahorros)' }]], { size: 96, lh: 1.05, font: F.display })}
	${text(70, 800, 'Desliza  →', { size: 40, font: F.display, italic: true, fill: C.gold2 })}
	${brandFooter(W, 1240)}
`);
risks.forEach(([t, how, fix], i) => {
	job(`02-carrusel-trampas/0${i + 2}-trampa-${i + 1}.png`, W, H, `
		${bg(W, H)}
		${ghost(W - 40, 560, `0${i + 1}`, 520, { anchor: 'end', op: 0.1 })}
		${text(70, 140, `TRAMPA 0${i + 1} DE 06`, { size: 22, font: F.mono, fill: C.risk, ls: 5 })}
		<rect x="70" y="170" width="${((i + 1) / 6) * (W - 140)}" height="4" fill="url(#goldH)"/>
		<rect x="70" y="170" width="${W - 140}" height="4" fill="${C.ivory}" opacity=".08"/>
		<circle cx="130" cy="330" r="60" fill="${C.risk}" fill-opacity=".14"/>
		${text(130, 352, '!', { size: 70, font: F.display, fill: '#ff8b77', anchor: 'middle' })}
		${text(70, 520, wrap(t, 18), { size: 84, lh: 1.05, font: F.display })}
		${text(70, i === 3 ? 800 : 740, wrap(how, 42), { size: 34, lh: 1.42, fill: '#c9d3e6' })}
		<g transform="translate(70 990)">
			<rect width="${W - 140}" height="170" rx="26" fill="url(#gold)"/>
			${text(36, 54, 'EN LA SESIÓN APRENDERÁS', { size: 18, font: F.mono, fill: C.ink, ls: 3 })}
			${text(36, 104, wrap(fix, 46), { size: 30, lh: 1.3, font: F.display, fill: C.ink })}
		</g>
		${text(W - 70, 1290, i < 5 ? 'Desliza  →' : '', { size: 28, font: F.display, italic: true, fill: C.gold2, anchor: 'end' })}
		${logo(70, 1236, 70)}
	`);
});
job('02-carrusel-trampas/08-cierre.png', W, H, `
	${bg(W, H)}${motes(W, H, 26, 9)}
	${house(250, 130, 1.95, 0.25)}
	${ribbon(W, 0, 62)}
	${text(W / 2, 700, ['Aprende a evitarlas', [{ s: 'en una sola noche.', gold: true, italic: true }]], { size: 84, lh: 1.08, font: F.display, anchor: 'middle' })}
	${text(W / 2, 900, 'Sesión en vivo y gratuita · Lunes 21 de diciembre · 20:00', { size: 30, anchor: 'middle', fill: '#c9d3e6' })}
	${button(W / 2, 980, 600, 96, 'Reserva tu lugar · link en bio', { anchor: 'middle' })}
	${text(W / 2, 1140, 'Comparte con quien esté por comprar o heredar', { size: 26, anchor: 'middle', fill: C.mute })}
	${brandFooter(W, 1240)}
`);

/* ═══════════════ HISTORIAS / ESTADOS 9:16 (1080×1920) ═══════════════ */
const SH = 1920;
const storyFrame = (inner, { cta = 'Toca el enlace para reservar', seed = 2 } = {}) => `
	${bg(W, SH)}${motes(W, SH, 30, seed)}
	${ribbon(W, 0, 70)}
	${inner}
	${cta ? `${text(W / 2, 1640, '↑', { size: 50, anchor: 'middle', fill: C.gold2 })}${text(W / 2, 1700, cta, { size: 32, anchor: 'middle', fill: C.ivory, weight: 600 })}` : ''}
	${logo(W / 2 - 50, 1760, 100)}
`;
job('03-historias-9x16/01-lanzamiento.png', W, SH, storyFrame(`
	${house(170, 260, 2.5, 0.2)}
	${pill(W / 2, 230, 'EN VIVO · GRATIS', { size: 24, anchor: 'middle' })}
	${text(W / 2, 620, ['Protege lo que', 'te costó', [{ s: 'toda una vida.', gold: true, italic: true }]], { size: 116, lh: 1.03, font: F.display, anchor: 'middle' })}
	${text(W / 2, 1010, ['Derecho Propietario en Bolivia', 'con Hugo Santos Quelca'], { size: 38, lh: 1.35, anchor: 'middle', fill: '#c9d3e6' })}
	${text(W / 2, 1260, '21', { size: 230, font: F.display, anchor: 'middle', fill: 'url(#gold)' })}
	${text(W / 2, 1330, 'DICIEMBRE · LUNES · 20:00', { size: 30, font: F.mono, anchor: 'middle', fill: C.gold2, ls: 6 })}
	${text(W / 2, 1390, 'hora de Bolivia', { size: 28, anchor: 'middle', fill: C.mute })}
`));
job('03-historias-9x16/02-encuesta.png', W, SH, storyFrame(`
	${text(W / 2, 260, 'ENCUESTA', { size: 26, font: F.mono, anchor: 'middle', fill: C.gold, ls: 8 })}
	${text(W / 2, 470, ['¿Alguna vez diste', 'un adelanto sin', [{ s: 'revisar los papeles?', gold: true, italic: true }]], { size: 96, lh: 1.08, font: F.display, anchor: 'middle' })}
	<rect x="140" y="900" width="800" height="260" rx="40" fill="none" stroke="${C.ivory}" stroke-opacity=".35" stroke-dasharray="14 12" stroke-width="3"/>
	${text(W / 2, 1045, 'Pon aquí el sticker de encuesta', { size: 30, anchor: 'middle', fill: C.mute })}
	${text(W / 2, 1320, ['El lunes 21 a las 20:00 te enseñamos', 'qué revisar antes de dar un centavo.'], { size: 34, lh: 1.4, anchor: 'middle', fill: '#c9d3e6' })}
`, { seed: 3 }));
job('03-historias-9x16/03-caja-preguntas.png', W, SH, storyFrame(`
	${text(W / 2, 260, 'PREGUNTA PARA EL EN VIVO', { size: 26, font: F.mono, anchor: 'middle', fill: C.gold, ls: 6 })}
	${text(W / 2, 470, ['¿Qué duda tienes', 'sobre tu casa,', [{ s: 'lote o anticrético?', gold: true, italic: true }]], { size: 96, lh: 1.08, font: F.display, anchor: 'middle' })}
	<rect x="140" y="880" width="800" height="300" rx="40" fill="none" stroke="${C.ivory}" stroke-opacity=".35" stroke-dasharray="14 12" stroke-width="3"/>
	${text(W / 2, 1040, 'Pon aquí el sticker de preguntas', { size: 30, anchor: 'middle', fill: C.mute })}
	${text(W / 2, 1320, ['Hugo Santos Quelca responderá', 'las más votadas en vivo.'], { size: 36, lh: 1.4, anchor: 'middle', fill: '#c9d3e6' })}
`, { seed: 4 }));
for (const [f, big, unit, sub, seed] of [
	['04-faltan-7-dias', '7', 'DÍAS', 'para proteger tu patrimonio', 5],
	['05-faltan-3-dias', '3', 'DÍAS', '¿Ya reservaste tu lugar?', 6],
	['06-es-manana', 'Mañana', '', 'lunes 21 · 20:00 hrs', 7],
	['07-hoy-20h', 'Hoy', '', 'a las 20:00 · ten tu cuaderno listo', 8]
]) {
	const isNum = /^\d+$/.test(big);
	job(`03-historias-9x16/${f}.png`, W, SH, storyFrame(`
		${ghost(W / 2, 1250, big, isNum ? 1300 : 440, { anchor: 'middle', op: 0.1, italic: !isNum })}
		${text(W / 2, 360, isNum ? 'Faltan' : 'Es', { size: 80, font: F.display, italic: true, anchor: 'middle', fill: C.gold2 })}
		${text(W / 2, isNum ? 940 : 820, big, { size: isNum ? 640 : 250, font: F.display, anchor: 'middle', fill: 'url(#gold)' })}
		${unit ? text(W / 2, 1060, unit, { size: 56, font: F.mono, anchor: 'middle', fill: C.ivory, ls: 22 }) : ''}
		${text(W / 2, 1200, sub, { size: 48, font: F.display, anchor: 'middle', fill: C.ivory })}
		${text(W / 2, 1270, 'Derecho Propietario en Bolivia · en vivo y gratis', { size: 30, anchor: 'middle', fill: C.mute })}
	`, { seed }));
}
job('03-historias-9x16/08-en-vivo-ahora.png', W, SH, storyFrame(`
	<circle cx="${W / 2}" cy="560" r="150" fill="${C.risk}" fill-opacity=".12"/>
	<circle cx="${W / 2}" cy="560" r="90" fill="${C.risk}" fill-opacity=".25"/>
	<circle cx="${W / 2}" cy="560" r="40" fill="${C.risk}"/>
	${text(W / 2, 900, 'EN VIVO', { size: 170, font: F.display, anchor: 'middle', fill: C.ivory })}
	${text(W / 2, 1030, 'AHORA', { size: 80, font: F.mono, anchor: 'middle', fill: 'url(#gold)', ls: 30 })}
	${text(W / 2, 1220, ['Derecho Propietario en Bolivia', 'con Hugo Santos Quelca'], { size: 40, lh: 1.35, anchor: 'middle', fill: '#c9d3e6' })}
`, { cta: 'Toca el enlace y conéctate', seed: 9 }));
job('03-historias-9x16/09-certificado-abierto.png', W, SH, storyFrame(`
	${text(W / 2, 280, '¿TE PERDISTE ALGO? NO.', { size: 26, font: F.mono, anchor: 'middle', fill: C.gold, ls: 6 })}
	${text(W / 2, 480, ['Ya puedes rendir', 'tu examen y pedir tu', [{ s: 'Certificado de Valor.', gold: true, italic: true }]], { size: 90, lh: 1.08, font: F.display, anchor: 'middle' })}
	<g transform="translate(190 860) rotate(-3)">
		<g filter="url(#shadow)"><rect width="700" height="495" fill="${C.paper}"/></g>
		<rect x="16" y="16" width="668" height="463" fill="none" stroke="${C.gold3}" stroke-width="4"/>
		${logo(305, 50, 90)}
		${text(350, 210, 'Certificado de Valor', { size: 56, font: F.script, fill: C.gold3, anchor: 'middle' })}
		${text(350, 300, 'Tu nombre aquí', { size: 40, font: F.display, italic: true, fill: C.ink3, anchor: 'middle' })}
		<line x1="200" y1="322" x2="500" y2="322" stroke="${C.gold3}"/>
		${text(350, 370, 'Fundación Casa Legal · Hugo Santos Quelca', { size: 18, fill: '#444', anchor: 'middle' })}
	</g>
`, { cta: 'Toca el enlace para rendir el examen', seed: 10 }));

/* ═══════════════ WHATSAPP ═══════════════ */
job('04-whatsapp/01-invitacion-cuadrada.png', 1080, 1080, `
	${bg(1080, 1080)}${motes(1080, 1080, 22, 11)}
	${ribbon(1080, 0, 60)}
	${house(600, 360, 1.45, 0.16)}
	${text(70, 200, 'TE INVITO · SESIÓN GRATUITA', { size: 22, font: F.mono, fill: C.gold, ls: 4 })}
	${text(70, 320, ['Protege lo que te', 'costó', [{ s: 'toda una vida.', gold: true, italic: true }]], { size: 92, lh: 1.04, font: F.display })}
	${text(70, 560, ['Derecho Propietario en Bolivia', 'con Hugo Santos Quelca'], { size: 34, lh: 1.35, fill: '#c9d3e6' })}
	${dateBlock(70, 650, 0.85)}
	${text(70, 935, 'Reserva por WhatsApp: ' + EVENT.wa, { size: 28, fill: C.ivory, weight: 600 })}
	${text(70, 985, EVENT.url, { size: 22, font: F.mono, fill: C.mute })}
	${logo(900, 900, 120)}
`);

/* ═══════════════ BANNERS ═══════════════ */
const _unused = (w, h, { title = true, s = 1 } = {}) => `
	${bg(w, h)}${motes(w, h, 30, 12)}
	${ribbon(w, 0, 56 * s)}
	${house(w * 0.6, h * 0.17, 1.5 * s, 0.12)}
	${folio(w - 520 * s, h * 0.2, 0.78 * s)}
	${text(80 * s, h * 0.33, 'SESIÓN EN VIVO · GRATIS · TODA BOLIVIA', { size: 22 * s, font: F.mono, fill: C.gold, ls: 4 * s })}
	${title ? text(80 * s, h * 0.33 + 110 * s, ['Protege lo que te costó', [{ s: 'toda una vida.', gold: true, italic: true }]], { size: 92 * s, lh: 1.04, font: F.display }) : ''}
	${text(80 * s, h * 0.33 + 330 * s, 'Derecho Propietario en Bolivia · con Hugo Santos Quelca', { size: 30 * s, fill: '#c9d3e6' })}
	${text(80 * s, h * 0.33 + 400 * s, 'Lunes 21 de diciembre · 20:00 hrs (Bolivia)', { size: 34 * s, font: F.display, fill: C.gold2 })}
	${logo(80 * s, h - 130 * s, 90 * s)}
	${text(190 * s, h - 72 * s, 'Fundación Casa Legal', { size: 30 * s, font: F.display, fill: C.ivory })}
`;
job('05-banners/01-portada-evento-facebook-1920x1005.png', 1920, 1005, `
	${bg(1920, 1005)}${motes(1920, 1005, 34, 12)}
	${ribbon(1920, 0, 64)}
	${house(1020, 200, 2.3, 0.1)}
	${folio(1340, 200, 1.12)}
	${text(110, 250, 'SESIÓN EN VIVO · GRATIS · TODA BOLIVIA', { size: 30, font: F.mono, fill: C.gold, ls: 6 })}
	${text(110, 400, ['Protege lo que te costó', [{ s: 'toda una vida.', gold: true, italic: true }]], { size: 128, lh: 1.04, font: F.display })}
	${text(110, 680, 'Derecho Propietario en Bolivia · con Hugo Santos Quelca', { size: 40, fill: '#c9d3e6' })}
	${text(110, 760, 'Lunes 21 de diciembre · 20:00 hrs (Bolivia)', { size: 48, font: F.display, fill: C.gold2 })}
	${logo(110, 830, 120)}
	${text(250, 905, 'Fundación Casa Legal', { size: 42, font: F.display, fill: C.ivory })}
`);
job('05-banners/02-link-compartido-1200x630.png', 1200, 630, `
	${bg(1200, 630)}${motes(1200, 630, 16, 13)}
	${ribbon(1200, 0, 46)}
	${folio(820, 110, 0.72)}
	${text(60, 150, 'SESIÓN EN VIVO · GRATIS', { size: 18, font: F.mono, fill: C.gold, ls: 4 })}
	${text(60, 240, ['Protege lo que te', 'costó', [{ s: 'toda una vida.', gold: true, italic: true }]], { size: 70, lh: 1.04, font: F.display })}
	${text(60, 440, 'Derecho Propietario en Bolivia · Hugo Santos Quelca', { size: 24, fill: '#c9d3e6' })}
	${text(60, 490, 'Lunes 21 de diciembre · 20:00 hrs', { size: 30, font: F.display, fill: C.gold2 })}
	${logo(60, 525, 70)}
	${text(150, 575, 'Fundación Casa Legal', { size: 24, font: F.display, fill: C.ivory })}
`);
job('05-banners/03-miniatura-youtube-1280x720.png', 1280, 720, `
	${bg(1280, 720)}
	${ribbon(1280, 0, 50)}
	${folio(800, 120, 0.82)}
	${text(60, 230, ['¿Tu casa', 'es realmente', [{ s: 'tuya?', gold: true, italic: true }]], { size: 128, lh: 0.98, font: F.display })}
	${pill(60, 560, 'EN VIVO · 21 DIC · 20:00', { size: 26 })}
	${logo(60, 640, 60)}
	${text(135, 680, 'Hugo Santos Quelca · Fundación Casa Legal', { size: 24, fill: C.ivory })}
`);
job('05-banners/04-portada-facebook-perfil-1640x624.png', 1640, 624, `
	${bg(1640, 624)}${motes(1640, 624, 20, 14)}
	${house(1150, 120, 1.6, 0.18)}
	${text(560, 200, 'PRÓXIMA SESIÓN EN VIVO · GRATIS', { size: 20, font: F.mono, fill: C.gold, ls: 4 })}
	${text(560, 300, ['Derecho Propietario', [{ s: 'en Bolivia', gold: true, italic: true }]], { size: 86, lh: 1.04, font: F.display })}
	${text(560, 480, 'Lunes 21 de diciembre · 20:00 hrs · con Hugo Santos Quelca', { size: 28, fill: '#c9d3e6' })}
`);

/* ═══════════════ PARA LA TRANSMISIÓN (1920×1080) ═══════════════ */
const LW = 1920, LH = 1080;
job('06-en-vivo/01-empezamos-en-breve.png', LW, LH, `
	${bg(LW, LH)}${motes(LW, LH, 40, 15)}
	${house(LW / 2 - 330, 160, 2.2, 0.14)}
	${logo(LW / 2 - 90, 130, 180)}
	${text(LW / 2, 470, 'EMPEZAMOS EN BREVE', { size: 34, font: F.mono, fill: C.gold, anchor: 'middle', ls: 14 })}
	${text(LW / 2, 620, ['Derecho Propietario', [{ s: 'en Bolivia', gold: true, italic: true }]], { size: 120, lh: 1.04, font: F.display, anchor: 'middle' })}
	${text(LW / 2, 880, 'con Hugo Santos Quelca · Fundación Casa Legal', { size: 36, anchor: 'middle', fill: '#c9d3e6' })}
	${text(LW / 2, 960, 'Escribe en el chat desde qué ciudad nos acompañas', { size: 28, anchor: 'middle', fill: C.mute })}
`);
job('06-en-vivo/02-fondo-virtual-zoom.png', LW, LH, `
	${bg(LW, LH)}
	${house(1250, 220, 2, 0.1)}
	${logo(1560, 60, 300, 0.95)}
	${text(1860, 470, 'Fundación Casa Legal', { size: 40, font: F.display, fill: C.ivory, anchor: 'end' })}
	${text(1860, 515, 'DERECHO PROPIETARIO EN BOLIVIA', { size: 20, font: F.mono, fill: C.gold, anchor: 'end', ls: 4 })}
`);
job('06-en-vivo/03-gracias-y-examen.png', LW, LH, `
	${bg(LW, LH)}${motes(LW, LH, 40, 16)}
	${text(LW / 2, 230, 'GRACIAS POR ACOMPAÑARNOS', { size: 30, font: F.mono, fill: C.gold, anchor: 'middle', ls: 10 })}
	${text(LW / 2, 400, ['Ahora rinde tu examen y obtén', [{ s: 'tu ' }, { s: 'Certificado de Valor.', gold: true, italic: true }]], { size: 92, lh: 1.08, font: F.display, anchor: 'middle' })}
	${text(LW / 2, 660, EVENT.url, { size: 40, font: F.mono, fill: C.ivory, anchor: 'middle' })}
	${text(LW / 2, 740, 'Sección “Examen y Certificación” · 8 preguntas · apruebas con 6', { size: 30, anchor: 'middle', fill: '#c9d3e6' })}
	${logo(LW / 2 - 70, 830, 140)}
`);
// Tercio inferior con fondo transparente (para OBS / StreamYard)
job('06-en-vivo/04-tercio-inferior-transparente.png', LW, LH, `
	<g transform="translate(80 840)">
		<g filter="url(#shadow)"><rect width="900" height="150" rx="22" fill="${C.ink}" fill-opacity=".92"/></g>
		<rect width="10" height="150" rx="5" fill="url(#gold)"/>
		${logo(40, 30, 104)}
		${text(170, 72, 'Hugo Santos Quelca', { size: 48, font: F.display, fill: C.ivory })}
		${text(170, 118, 'ABOGADO · FUNDACIÓN CASA LEGAL', { size: 22, font: F.mono, fill: C.gold, ls: 4 })}
	</g>
`);

/* ═══════════════ IMPRESOS ═══════════════ */
const qr = await QRCode.toString(`${EVENT.fullUrl}?utm_source=flyer&utm_medium=impreso&utm_campaign=derecho-propietario`, {
	type: 'svg',
	margin: 0,
	color: { dark: C.ink, light: '#ffffff00' }
});
const qrInner = qr.replace(/^.*?<svg[^>]*viewBox="([^"]+)"[^>]*>/s, (_, vb) => `<svg viewBox="${vb}" x="QX" y="QY" width="QS" height="QS">`);
const qrAt = (x, y, s) => qrInner.replace('QX', x).replace('QY', y).replace(/QS/g, s);
// A5 vertical a 150 ppp (874×1240) — se escala bien para imprimir A5/A4
const AW = 1240, AH = 1754; // A4 a 150 ppp
job('07-impresos/01-afiche-A4.png', AW, AH, `
	${bg(AW, AH)}${motes(AW, AH, 30, 17)}
	${ribbon(AW, 0, 80)}
	${house(620, 240, 2, 0.12)}
	${logo(80, 150, 150)}
	${text(80, 400, 'SESIÓN EN VIVO · GRATUITA · PARA TODA BOLIVIA', { size: 24, font: F.mono, fill: C.gold, ls: 4 })}
	${text(80, 540, ['Protege lo que', 'te costó', [{ s: 'toda una vida.', gold: true, italic: true }]], { size: 128, lh: 1.02, font: F.display })}
	${text(80, 920, ['Aprende a comprar, vender, heredar o dar un anticrético', 'sin caer en estafas, doble venta ni gravámenes ocultos.'], { size: 34, lh: 1.4, fill: '#c9d3e6' })}
	${dateBlock(80, 1040, 1.05)}
	<rect x="${AW - 440}" y="1080" width="360" height="360" rx="28" fill="#fff"/>
	${qrAt(AW - 410, 1110, 300)}
	${text(AW - 260, 1480, 'ESCANEA Y RESERVA', { size: 20, font: F.mono, fill: C.gold2, anchor: 'middle', ls: 4 })}
	${text(80, 1360, 'Con Hugo Santos Quelca', { size: 40, font: F.display, fill: C.ivory })}
	${text(80, 1410, 'Abogado · autor del Tratado de Derecho Urbano y Saneamiento', { size: 24, fill: C.mute })}
	<line x1="80" y1="1560" x2="${AW - 80}" y2="1560" stroke="${C.gold}" stroke-opacity=".35"/>
	${text(80, 1625, 'Fundación Casa Legal', { size: 40, font: F.display, fill: C.ivory })}
	${text(80, 1675, `WhatsApp ${EVENT.wa} · ${EVENT.url}`, { size: 22, font: F.mono, fill: C.mute })}
`);

/* ─────────────── utilidades ─────────────── */
function wrap(str, max) {
	const words = str.split(' ');
	const lines = [];
	let cur = '';
	for (const w of words) {
		if ((cur + ' ' + w).trim().length > max) {
			lines.push(cur.trim());
			cur = w;
		} else cur += ' ' + w;
	}
	if (cur.trim()) lines.push(cur.trim());
	return lines;
}

/* ─────────────── render ─────────────── */
let n = 0;
for (const j of jobs) {
	if (only && !j.file.includes(only)) continue;
	mkdirSync(resolve(root, 'marketing', j.file.split('/')[0]), { recursive: true });
	await render(j.file, j.w, j.h, j.body);
	n++;
}
console.log(`${n} piezas generadas en marketing/`);
