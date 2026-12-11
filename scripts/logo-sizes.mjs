// Genera los tamaños web del logo a partir de los PNG sin fondo
import sharp from 'sharp';
const [dir, ...targets] = process.argv.slice(2);
for (const t of targets) {
  const out = `${t}/static/brand`;
  await import('node:fs').then((fs) => fs.mkdirSync(out, { recursive: true }));
  const mark = await sharp(`${dir}/mark-raw.png`).trim({ threshold: 1 }).toBuffer();
  const full = await sharp(`${dir}/full-raw.png`).trim({ threshold: 1 }).toBuffer();
  await sharp(mark).resize({ width: 160 }).webp({ quality: 90, alphaQuality: 100 }).toFile(`${out}/logo-mark-160.webp`);
  await sharp(mark).resize({ width: 640 }).webp({ quality: 88, alphaQuality: 100 }).toFile(`${out}/logo-mark-640.webp`);
  await sharp(full).resize({ width: 640 }).webp({ quality: 88, alphaQuality: 100 }).toFile(`${out}/logo-fundacion-640.webp`);
  await sharp(full).resize({ width: 1000 }).png({ compressionLevel: 9 }).toFile(`${out}/logo-fundacion.png`);
  await sharp(mark).resize({ width: 64, height: 64, fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toFile(`${t}/static/favicon.png`);
  await sharp(mark).resize({ width: 150, height: 150, fit: 'contain', background: '#0b0b0a' }).extend({ top: 15, bottom: 15, left: 15, right: 15, background: '#0b0b0a' }).png().toFile(`${t}/static/apple-touch-icon.png`);
}
console.log('ok');
