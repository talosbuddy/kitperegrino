// Recorta y ajusta las fotos originales (carpeta externa) a src/assets/photos/*.jpg.
// Uso: node scripts/prep-photos.mjs <carpeta-origen>
// Astro (astro:assets + sharp) genera después las variantes AVIF/WebP en el build.
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';
const [,, SRC = '/workspace/kitperegrino-photos'] = process.argv;
const OUT = new URL('../src/assets/photos/', import.meta.url).pathname;
mkdirSync(OUT, { recursive: true });
// [salida, archivo, aspecto, focoX, focoY, ancho, ajustes]
const jobs = [
  ['home', `${SRC}/src/2009facd.jpg`, 4/3, 0.40, 0.58, 1800, { brightness: 1.15, saturation: 1.08, gamma: 1.2 }],
  ['mochila', `${SRC}/src/5459a6cd.jpg`, 16/9, 0.5, 0.32, 1920, { saturation: 0.95 }],
  ['invierno', `${SRC}/src/f563a8e8.jpg`, 16/9, 0.5, 0.55, 1920, { saturation: 0.95 }],
  ['poncho', `${SRC}/src/6b691970.jpg`, 16/9, 0.5, 0.62, 1920, { saturation: 0.95 }],
  ['verano', `${SRC}/gen/verano.jpg`, 16/9, 0.5, 0.5, 1600, { up: true }],
  ['calzado', `${SRC}/src/8a508de0.jpg`, 16/9, 0.5, 0.6, 1920, { saturation: 0.95, brightness: 1.04 }],
  ['botiquin', `${SRC}/gen/botiquin.jpg`, 16/9, 0.5, 0.5, 1600, { up: true }],
  ['bastones', `${SRC}/gen/bastones.jpg`, 16/9, 0.5, 0.5, 1600, { up: true }],
  ['saco-sabana', `${SRC}/gen/saco.jpg`, 16/9, 0.5, 0.5, 1600, { up: true }],
  ['ropa', `${SRC}/gen/ropa.jpg`, 16/9, 0.5, 0.5, 1600, { up: true }],
  ['calcetines', `${SRC}/gen/calcetines.jpg`, 16/9, 0.5, 0.5, 1600, { up: true }],
  ['ninos', `${SRC}/gen/ninos.jpg`, 16/9, 0.5, 0.5, 1600, { up: true }],
  ['albergue', `${SRC}/gen/albergue.jpg`, 16/9, 0.5, 0.5, 1600, { up: true }],
  ['bici', `${SRC}/gen/bici.jpg`, 16/9, 0.5, 0.5, 1600, { up: true }],
  ['ajustar-mochila', `${SRC}/gen/ajustar.jpg`, 16/9, 0.5, 0.5, 1600, { up: true }],
  ['credencial', `${SRC}/src/pilgerausweis1.jpg`, 16/9, 0.25, 0.5, 1491, {}],
];
async function crop(file, aspect, fx, fy, width, adj = {}) {
  const img = sharp(file).rotate();
  const { width: W, height: H } = await img.metadata();
  let cw = W, ch = Math.round(W / aspect);
  if (ch > H) { ch = H; cw = Math.round(H * aspect); }
  const left = Math.max(0, Math.min(W - cw, Math.round(fx * W - cw / 2)));
  const top = Math.max(0, Math.min(H - ch, Math.round(fy * H - ch / 2)));
  let p = img.extract({ left, top, width: cw, height: ch }).resize({ width, height: Math.round(width / aspect), kernel: 'lanczos3' });
  if (adj.gamma) p = p.gamma(adj.gamma);
  p = p.modulate({ brightness: adj.brightness ?? 1, saturation: adj.saturation ?? 1 });
  if (adj.up) p = p.sharpen({ sigma: 0.8, m1: 0.6, m2: 0.8 });
  return p;
}
for (const [name, file, aspect, fx, fy, width, adj] of jobs) {
  const p = await crop(file, aspect, fx, fy, width, adj);
  await p.jpeg({ quality: 88, mozjpeg: true }).toFile(`${OUT}${name}.jpg`);
  console.log(name);
}
// Díptico Francés | Portugués
{
  const w = 960, h = 1080, gap = 8;
  const a = await (await crop(`${SRC}/src/ba5ccfe6.jpg`, w / h, 0.5, 0.5, w, { saturation: 1.02 })).jpeg({ quality: 92 }).toBuffer();
  const b = await (await crop(`${SRC}/src/2e9ca551.jpg`, w / h, 0.5, 0.5, w, { saturation: 1.0 })).jpeg({ quality: 92 }).toBuffer();
  await sharp({ create: { width: w * 2 + gap, height: h, channels: 3, background: '#FBF9F4' } })
    .composite([{ input: a, left: 0, top: 0 }, { input: b, left: w + gap, top: 0 }])
    .jpeg({ quality: 88, mozjpeg: true }).toFile(`${OUT}frances-portugues.jpg`);
  console.log('frances-portugues');
}
