// Genera static/derecho-propietario/og.png (1200x630) a partir de static/derecho-propietario/og.svg
import sharp from 'sharp';
await sharp('static/derecho-propietario/og.svg').png().toFile('static/derecho-propietario/og.png');
console.log('static/derecho-propietario/og.png generado');
