// Genera los iconos a partir de public/favicon.svg. Uso: node scripts/make-icons.mjs
// Sin dependencias propias: usa sharp, que Astro ya incluye.
import sharp from 'sharp';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const pub = fileURLToPath(new URL('../public/', import.meta.url));
const svg = readFileSync(pub + 'favicon.svg');
const png = (size) => sharp(svg, { density: size * 8 }).resize(size, size).png({ compressionLevel: 9 }).toBuffer();

for (const [file, size] of [['favicon-48x48.png', 48], ['favicon-96x96.png', 96], ['icon-192.png', 192], ['icon-512.png', 512], ['apple-touch-icon.png', 180]]) {
  writeFileSync(pub + file, await png(size));
}
// iOS aplica su propia máscara: apple-touch-icon va a sangre, sin esquinas transparentes
const square = Buffer.from(svg.toString().replace('rx="14"', 'rx="0"'));
writeFileSync(pub + 'apple-touch-icon.png', await sharp(square, { density: 180 * 8 }).resize(180, 180).png({ compressionLevel: 9 }).toBuffer());

// favicon.ico con 16, 32 y 48 px (cada imagen en PNG dentro del contenedor ICO)
const sizes = [16, 32, 48];
const imgs = await Promise.all(sizes.map(png));
const head = Buffer.alloc(6); head.writeUInt16LE(1, 2); head.writeUInt16LE(sizes.length, 4);
let offset = 6 + 16 * sizes.length;
const dir = sizes.map((s, i) => {
  const e = Buffer.alloc(16);
  e.writeUInt8(s, 0); e.writeUInt8(s, 1); e.writeUInt16LE(1, 4); e.writeUInt16LE(32, 6);
  e.writeUInt32LE(imgs[i].length, 8); e.writeUInt32LE(offset, 12); offset += imgs[i].length; return e;
});
writeFileSync(pub + 'favicon.ico', Buffer.concat([head, ...dir, ...imgs]));
console.log('Iconos generados en public/');
