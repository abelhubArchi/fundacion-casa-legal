// Hoja de contacto de una carpeta del kit (para revisión rápida)
import sharp from 'sharp';
import { readdirSync } from 'node:fs';
import { resolve } from 'node:path';
const [dir, out, cols = 4, tw = 360] = process.argv.slice(2);
const files = readdirSync(dir).filter((f) => f.endsWith('.png')).sort();
const thumbs = await Promise.all(files.map((f) => sharp(resolve(dir, f)).resize({ width: +tw }).flatten({ background: '#333' }).png().toBuffer({ resolveWithObject: true })));
const rowH = Math.max(...thumbs.map((t) => t.info.height));
const rows = Math.ceil(thumbs.length / cols);
const comp = thumbs.map((t, i) => ({ input: t.data, left: (i % cols) * (+tw + 10), top: Math.floor(i / cols) * (rowH + 10) }));
await sharp({ create: { width: cols * (+tw + 10), height: rows * (rowH + 10), channels: 3, background: '#222' } }).composite(comp).png().toFile(out);
