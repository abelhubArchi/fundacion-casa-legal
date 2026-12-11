import sharp from 'sharp';
const [src, outDir] = process.argv.slice(2);
const { data, info } = await sharp(src).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const { width: W, height: H } = info;
const out = Buffer.alloc(W * H * 4);
const ss = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
for (let i = 0; i < W * H; i++) {
  const r = data[i * 3], g = data[i * 3 + 1], b = data[i * 3 + 2];
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
  const a = Math.max(ss(16, 42, mx - mn), ss(150, 90, mx)); // color cobrizo o muy oscuro
  const un = (c) => (a > 0.02 ? Math.min(255, Math.max(0, Math.round((c - (1 - a) * 255) / a))) : 0);
  out[i * 4] = un(r); out[i * 4 + 1] = un(g); out[i * 4 + 2] = un(b); out[i * 4 + 3] = Math.round(a * 255);
}
const base = sharp(out, { raw: { width: W, height: H, channels: 4 } });
await base.clone().png().toFile(`${outDir}/full-raw.png`);
// marca sin texto (antes del texto "FUNDACIÓN")
await sharp(out, { raw: { width: W, height: H, channels: 4 } }).extract({ left: 0, top: 0, width: W, height: 860 }).png().toFile(`${outDir}/mark-raw.png`);
for (const n of ['full', 'mark']) {
  const t = await sharp(`${outDir}/${n}-raw.png`).trim({ threshold: 1 }).toBuffer();
  await sharp(t).resize({ width: 640, withoutEnlargement: true }).png({ compressionLevel: 9, palette: false }).toFile(`${outDir}/logo-${n}.png`);
  await sharp(t).resize({ width: 640, withoutEnlargement: true }).webp({ quality: 88, alphaQuality: 95 }).toFile(`${outDir}/logo-${n}.webp`);
  // vista previa sobre fondo oscuro
  const small = await sharp(t).resize({ width: 420 }).png().toBuffer();
  const m = await sharp(small).metadata();
  await sharp({ create: { width: m.width + 80, height: m.height + 80, channels: 4, background: '#050d1a' } }).composite([{ input: small, top: 40, left: 40 }]).png().toFile(`${outDir}/preview-${n}.png`);
}
console.log(W, H);
