/**
 * Genera marketing-curso/index.html: galería local del kit (abrir con doble clic).
 *   npm run marketing
 */
import { readdirSync, writeFileSync, statSync } from 'node:fs';
import { resolve } from 'node:path';
import sharp from 'sharp';
import { root } from './kit.mjs';

const base = resolve(root, 'marketing-curso');
const names = {
	'01-feed-4x5': ['Publicaciones del feed', 'Instagram y Facebook · 1080×1350'],
	'02-carrusel-trampas': ['Carrusel “6 trampas”', 'Subir las 8 imágenes juntas, en orden'],
	'03-historias-9x16': ['Historias y estados', 'Instagram, Facebook y WhatsApp · 1080×1920'],
	'04-whatsapp': ['WhatsApp', 'Invitación para grupos · 1080×1080'],
	'05-banners': ['Banners y portadas', 'Evento de Facebook, enlace compartido, YouTube, portada'],
	'06-en-vivo': ['Para la transmisión', 'Zoom, StreamYard u OBS · 1920×1080'],
	'07-impresos': ['Impresos', 'Afiche A4 con QR']
};
const dirs = readdirSync(base).filter((d) => /^\d\d-/.test(d) && statSync(resolve(base, d)).isDirectory()).sort();
let sections = '';
for (const d of dirs) {
	const files = readdirSync(resolve(base, d)).filter((f) => f.endsWith('.png')).sort();
	const cards = await Promise.all(
		files.map(async (f) => {
			const m = await sharp(resolve(base, d, f)).metadata();
			const label = f.replace(/^\d\d-/, '').replace('.png', '').replace(/-/g, ' ');
			const dark = d === '06-en-vivo' && f.includes('transparente');
			return `<figure><a href="${d}/${f}" target="_blank"><img loading="lazy" src="${d}/${f}" alt="${label}" style="aspect-ratio:${m.width}/${m.height}"${dark ? ' class="checker"' : ''}></a>
<figcaption><span>${label}</span><a href="${d}/${f}" download>Descargar</a></figcaption><small>${m.width}×${m.height}</small></figure>`;
		})
	);
	const [t, sub] = names[d] ?? [d, ''];
	sections += `<section><header><h2>${t}</h2><p>${sub} · ${files.length} piezas</p></header><div class="grid ${d.includes('historias') ? 'tall' : d.includes('banners') || d.includes('en-vivo') ? 'wide' : ''}">${cards.join('')}</div></section>`;
}
const html = `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Kit de marketing · Derecho Propietario en Bolivia</title><meta name="robots" content="noindex">
<style>
:root{--ink:#050d1a;--ink2:#0a1830;--gold:#d4a64a;--gold2:#f2d48e;--ivory:#f7f3ea;--mute:#8c99b0}
*{box-sizing:border-box}body{margin:0;background:var(--ink);color:var(--ivory);font:16px/1.5 'Avenir Next',system-ui,sans-serif}
.top{padding:56px 6vw 32px;border-bottom:1px solid #d4a64a33;background:radial-gradient(60% 120% at 90% 0,#eda43a22,transparent),var(--ink)}
.top small{font:12px Menlo,monospace;letter-spacing:.3em;color:var(--gold)}
h1{font:400 clamp(34px,5vw,64px)/1.05 'Bodoni 72',Didot,serif;margin:.3em 0}h1 em{color:var(--gold2)}
.top p{color:#c9d3e6;max-width:60ch}.top a{color:var(--gold2)}
section{padding:40px 6vw}header h2{font:400 32px 'Bodoni 72',serif;margin:0}header p{margin:.2em 0 20px;color:var(--mute)}
.grid{display:grid;gap:22px;grid-template-columns:repeat(auto-fill,minmax(220px,1fr))}.grid.tall{grid-template-columns:repeat(auto-fill,minmax(170px,1fr))}.grid.wide{grid-template-columns:repeat(auto-fill,minmax(380px,1fr))}
figure{margin:0}img{width:100%;height:auto;display:block;border-radius:12px;border:1px solid #ffffff14;transition:transform .3s}a:hover img{transform:translateY(-4px)}
.checker{background:repeating-conic-gradient(#222 0 25%,#333 0 50%) 0 0/24px 24px}
figcaption{display:flex;justify-content:space-between;gap:8px;margin-top:8px;font-size:14px;text-transform:capitalize}
figcaption a{color:var(--gold2);text-transform:none;white-space:nowrap}small{color:var(--mute);font:11px Menlo,monospace}
</style></head><body>
<div class="top"><small>FUNDACIÓN CASA LEGAL · USO INTERNO</small><h1>Kit de marketing<br><em>Derecho Propietario en Bolivia</em></h1>
<p>Sesión en vivo y gratuita · Lunes 21 de diciembre · 20:00. Haz clic en una imagen para verla grande o en “Descargar”. Calendario, textos para copiar, guiones y mensajes de WhatsApp: <a href="GUIA-DE-MARKETING.md">GUIA-DE-MARKETING.md</a>.</p></div>
${sections}</body></html>`;
writeFileSync(resolve(base, 'index.html'), html);
console.log('marketing-curso/index.html listo');
