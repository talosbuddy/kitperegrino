// Verifica la salida HTML del sitio estático. No usa red ni sigue enlaces comerciales.
import { readFileSync, readdirSync } from 'node:fs';
import { join, sep } from 'node:path';
import assert from 'node:assert/strict';
import { kit, checked } from '../src/data/kit.mjs';
import { readSelection } from '../src/lib/kit.mjs';
import { travelPreset } from '../src/lib/budget-link.mjs';

const root = 'dist';
const stats = readFileSync(join(root, 'estadisticas-camino-de-santiago', 'index.html'), 'utf8');
const answer = stats.split('id="cuantos-peregrinos"')[1]?.split('</ul>')[0] ?? '';
assert.match(answer, /href="https:\/\/oficinadelperegrino\.com\/"[^>]*>Ver las llegadas de hoy/);
assert.match(answer, /datetime="2026-12-26"[^>]*>26 de diciembre de 2026<\/time> se registraron <strong[^>]*>131 llegadas/);
assert.match(stats, /2026 hasta el 26 de diciembre<\/th>(?:(?!<\/tr>)[\s\S])*?573\.777<\/td>/);
assert.ok(stats.includes('Desgloses por mes, ruta y perfil hasta el 14 de diciembre de 2026'));
const base = 'https://kitperegrino.com';
const manifest = JSON.parse(readFileSync(join(root, 'site.webmanifest'), 'utf8'));
const icon = readFileSync(join(root, 'favicon.svg'), 'utf8');
const home = readFileSync(join(root, 'index.html'), 'utf8');
const shell = [...icon.matchAll(/<path\b[^>]* d="([^"]+)"/g)];
assert.equal(shell.length, 2, 'Revisar el símbolo de KitPeregrino');
for (const [, path] of shell) assert.ok(home.includes('d="' + path + '"'), 'El icono y la marca de la portada no coinciden');
assert.ok(manifest.icons.some(i => i.src === '/icon-512.png'), 'Falta el logo de la organización');
for (const {src, sizes} of [...manifest.icons, {src: '/apple-touch-icon.png', sizes: '180x180'}]) {
  const size = sizes.split('x').map(Number);
  const bytes = readFileSync(join(root, src.slice(1)));
  assert.equal(bytes.subarray(0, 8).toString('hex'), '89504e470d0a1a0a', src);
  assert.deepEqual([bytes.readUInt32BE(16), bytes.readUInt32BE(20)], size, src);
}
const inventory = new Set(readdirSync(root, { recursive: true }));
const files = [...inventory].filter(f => /\.(html|txt|xml|js|json|css)$/.test(f));
const docs = new Map();
const ids = new Map();
const seen = { title: new Set(), description: new Set(), h1: new Set() };
const sitemap = readFileSync(join(root, 'sitemap.xml'), 'utf8');
const locations = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
const indexed = new Set(locations);
assert.ok(indexed.has(base + '/'), 'Falta la portada en el sitemap');
assert.equal(indexed.size, locations.length, 'URL duplicada en el sitemap');

function attr(tag, name) {
  return new RegExp('\\s' + name + '="([^"]*)"').exec(tag)?.[1] ?? '';
}

function unique(field, pattern, html, path) {
  const values = [...html.matchAll(pattern)].map(m => m[1].replace(/<[^>]+>/g, '').trim());
  assert.equal(values.length, 1, path + ' · ' + field);
  assert.ok(values[0] && !seen[field].has(values[0]), path + ' · ' + field + ' ausente o repetido');
  seen[field].add(values[0]);
}

for (const file of files) {
  const html = readFileSync(join(root, file), 'utf8');
  assert.doesNotMatch(html, /xxxx-21|amazon\.es\/gp\/aws\/cart|productos comprobados en Amazon|kit en un clic/i, file);
  // El observador de pruebas no debe llegar a la web ni activar estadísticas.
  assert.doesNotMatch(html, /page_view|shop_click|affiliate_click|kit_change|budget_start|chart_request|sheet_request/, file + ' · medición inesperada');
  // En un bloque is:global, Astro deja :global() intacto y el navegador ignora la regla.
  if (/\.(css|html)$/.test(file)) {
    assert.ok(!/:global\(/.test(html), file + ' · selector :global() sin compilar');
  }
  if (!file.endsWith('.html')) continue;
  const unfinished = /<[^>]*\sclass="[^"]*\b(?:todo-banner|placeholder)\b[^"]*"|\[(?:NOMBRE TITULAR|NIF|DOMICILIO|EMAIL DE CONTACTO)\]/i;
  assert.ok(!unfinished.test(html), file + ' · hay contenido legal pendiente');
  const path = '/' + file.split(sep).join('/').replace(/index\.html$/, '');
  docs.set(path, html);
  if (path === '/calculadora-peso-mochila/') {
    const form = html.match(/<form\b[^>]*id="kp-calc".*?<\/form>/s)?.[0] ?? '';
    assert.match(form, /autocomplete="off"/);
    const bw = form.match(/<input\b[^>]*id="kp-bw"[^>]*>/)?.[0] ?? '';
    assert.equal(attr(bw, 'autocomplete'), 'off', 'No sugerir automáticamente el peso corporal');
    assert.doesNotMatch(bw, /\sname=/, 'No enviar el peso en un formulario');
    assert.ok(form.includes('/sobre-kitperegrino/#tus-datos'), 'Falta ayuda sobre los datos de las listas');
  }
  const localIds = [...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]);
  ids.set(path, new Set(localIds));
  assert.equal(ids.get(path).size, localIds.length, path + ' · id duplicado');
  unique('title', /<title>(.*?)<\/title>/gs, html, path);
  unique('description', /<meta name="description" content="([^"]+)"/g, html, path);
  unique('h1', /<h1(?:\s[^>]*)?>(.*?)<\/h1>/gs, html, path);
  const noindex = /<meta name="robots" content="[^"]*noindex/.test(html);
  assert.equal(indexed.has(base + path), !noindex, path + ' · robots y sitemap');
  if (!noindex) {
    const canon = [...html.matchAll(/<link rel="canonical" href="([^"]+)"/g)].map(m => m[1]);
    assert.deepEqual(canon, [base + path], path + ' · URL canónica');
  }
  const social = new Map([...html.matchAll(/<meta (?:property|name)="((?:og|twitter):[^"]+)" content="([^"]*)"/g)]
    .map(([, key, value]) => [key, value]));
  const image = new URL(social.get('og:image'));
  assert.equal(image.origin, base, path + ' · la imagen de vista previa ha de ser propia');
  assert.ok(inventory.has(image.pathname.slice(1).split('/').join(sep)), path + ' · imagen de vista previa ausente');
  assert.equal(social.get('twitter:image'), image.href, path + ' · imagen social distinta');
  assert.ok(social.get('og:image:alt') && social.get('twitter:image:alt') === social.get('og:image:alt'), path + ' · texto de imagen');
  assert.equal(social.get('og:image:type'), 'image/jpeg', path + ' · tipo de imagen social');
  assert.match(image.pathname, /\.jpe?g$/i, path + ' · extensión de la imagen social');
  const bytes = readFileSync(join(root, image.pathname.slice(1)));
  assert.equal(bytes.subarray(0, 3).toString('hex'), 'ffd8ff', path + ' · formato real de imagen social');
  assert.deepEqual([social.get('og:image:width'), social.get('og:image:height')], ['1200', '675'], path + ' · dimensiones');
  const schemas = [];
  for (const [, json] of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) {
    schemas.push(JSON.parse(json));
    assert.doesNotMatch(json, /amazon\.es/i, path + ' · comercio oculto en JSON-LD');
  }
  for (const [img] of html.matchAll(/<img\b[^>]*>/g)) {
    assert.ok(attr(img, 'alt').trim(), path + ' · la foto necesita un texto alternativo');
    assert.ok(+attr(img, 'width') && +attr(img, 'height'), path + ' · dimensiones de la foto');
    const src = attr(img, 'src');
    assert.ok(src.startsWith('/') && inventory.has(src.slice(1).split('/').join(sep)), path + ' · foto local ausente');
  }
  for (const [, set] of html.matchAll(/\ssrcset="([^"]+)"/g)) {
    for (const option of set.split(',')) {
      const [src, width] = option.trim().split(/\s+/);
      assert.match(width, /^\d+w$/, path + ' · anchura del recurso');
      assert.ok(src.startsWith('/') && inventory.has(src.slice(1).split('/').join(sep)), path + ' · variante ausente ' + src);
    }
  }
  if (path === '/') {
    const photos = [...html.matchAll(/<img\b[^>]*>/g)].map(m => m[0]);
    assert.ok(photos[0] && attr(photos[0], 'sizes') && attr(photos[0], 'srcset'), 'La portada necesita una foto adaptable');
    assert.equal(attr(photos[0], 'loading'), 'eager');
    assert.equal(attr(photos[0], 'fetchpriority'), 'high');
    const cover = html.match(/<picture\b[^>]*>(.*?)<\/picture>/s)?.[1] ?? '';
    const variants = [...cover.matchAll(/<source\b[^>]*>/g)].map(m => m[0]);
    const portraits = variants.filter(tag => attr(tag, 'media'));
    assert.deepEqual(new Set(portraits.map(tag => attr(tag, 'type'))),
      new Set(['image/avif', 'image/webp', 'image/jpeg']), 'Formatos para la portada vertical');
    assert.deepEqual(variants.slice(0, portraits.length), portraits, 'Las imágenes verticales deben preceder a las generales');
    for (const tag of portraits) {
      assert.match(attr(tag, 'media'), /max-aspect-ratio/);
      assert.equal(+attr(tag, 'width') * 4, +attr(tag, 'height') * 3);
      assert.ok(attr(tag, 'sizes') && attr(tag, 'srcset').includes('1200w'), 'La portada vertical debe adaptarse a pantallas de alta densidad');
    }
    assert.ok(photos.slice(1).every(img => attr(img, 'loading') === 'lazy'), 'Limitar la carga inicial a la foto de portada');
    const section = html.match(/<section\b[^>]* id="guias"[^>]*>(.*?)<\/section>/s)?.[1];
    assert.ok(section, 'Falta la sección de guías');
    const links = [...section.matchAll(/<a\b[^>]* href="([^"]+)"/g)].map(m => new URL(m[1], base).href);
    const list = schemas.find(s => s['@type'] === 'ItemList');
    assert.deepEqual(list?.itemListElement.map(item => item.url), links, 'Orden de las guías en portada y en JSON-LD');
  }
  const hasArticle = schemas.some(s => s['@type'] === 'Article');
  assert.equal(social.get('og:type'), hasArticle ? 'article' : 'website', path + ' · tipo de contenido');
  if (schemas.some(s => s['@type'] === 'WebApplication')) {
    assert.ok(!hasArticle, path + ' · una calculadora se describe como aplicación');
  }
  const equipment = [...html.matchAll(/<li class="card" id="equipo-/g)].length;
  if (equipment) {
    const list = schemas.find(s => s['@type'] === 'ItemList');
    assert.equal(list?.itemListElement?.length, equipment, path + ' · lista visible y datos estructurados');
  }
}
const directory = readFileSync(join(root, 'llms.txt'), 'utf8');
for (const url of indexed) {
  assert.ok(url.startsWith(base + '/') && docs.has(url.slice(base.length)), url);
  assert.ok(directory.includes('](' + url + ')'), url + ' · falta en el directorio de recursos');
}

let cards = 0;
let internal = 0;
let commercial = 0;
const charts = new Map([
  ['/recursos/llegadas-y-noches-2026-11-horizontal.png', [1600, 900]],
  ['/recursos/llegadas-y-noches-2026-11-vertical.png', [1080, 1350]],
]);
const downloads = new Set();
const references = new Set(kit.flatMap(piece => piece.options.map(option => option.url)));
const found = new Set();
for (const [path, html] of docs) {
  for (const [, card] of html.matchAll(/<li class="card" id="equipo-[^"]+"[^>]*>(.*?)<\/li>/gs)) {
    cards++;
    for (const field of ['why', 'drawback', 'alt']) {
      assert.ok(card.includes('class="' + field + '"'), path + ' · criterio ausente ' + field);
    }
  }
  for (const [tag, body] of html.matchAll(/<a\s[^>]*>(.*?)<\/a>/gs)) {
    const href = attr(tag.split('>')[0], 'href').replaceAll('&amp;', '&');
    assert.ok(href && href !== '#', path + ' · enlace sin destino');
    const url = new URL(href, base + path);
    if (url.origin === base && url.pathname.endsWith('.png')) {
      const file = url.pathname.slice(1);
      assert.ok(inventory.has(file.split('/').join(sep)), path + ' · PNG ausente ' + href);
      const bytes = readFileSync(join(root, file));
      assert.equal(bytes.subarray(0, 8).toString('hex'), '89504e470d0a1a0a', path + ' · PNG incorrecto');
      if (charts.has(url.pathname)) {
        assert.match(tag, /\sdownload(?:\s|=|>)/, path + ' · falta indicar la descarga');
        assert.deepEqual([bytes.readUInt32BE(16), bytes.readUInt32BE(20)], charts.get(url.pathname), 'Tamaño del gráfico');
        downloads.add(url.pathname);
      }
    }
    if (url.origin === base && url.pathname.endsWith('.pdf')) {
      const file = url.pathname.slice(1);
      assert.ok(inventory.has(file.split('/').join(sep)), path + ' · PDF ausente ' + href);
      assert.equal(readFileSync(join(root, file)).subarray(0, 5).toString(), '%PDF-', path + ' · PDF incorrecto');
    }
    if (url.origin === base && url.pathname.endsWith('/')) {
      internal++;
      const target = ids.get(url.pathname);
      assert.ok(target, path + ' · destino inexistente ' + href);
      if (url.pathname === '/calculadora-presupuesto-camino/' && url.hash.startsWith('#kit1-')) {
        assert.ok(readSelection(url.hash) && target.has('pc-equipo'), path + ' · selección inválida ' + href);
      } else if (url.pathname === '/calculadora-presupuesto-camino/' && travelPreset(url.hash)) {
        assert.ok(target.has('pc-dias') && target.has('pc-ruta') && target.has('pc-km') && target.has('pc-bike-cost'));
        assert.ok(readFileSync(join(root, 'calculadora-presupuesto-camino/index.html'), 'utf8')
          .includes('<option value="' + travelPreset(url.hash).route + '"'), 'Salida ausente ' + href);
      } else if (url.hash) assert.ok(target.has(decodeURIComponent(url.hash.slice(1))), path + ' · ancla inexistente ' + href);
    }
    if (/(^|\.)decathlon\.es$/.test(url.hostname)) {
      assert.ok(references.has(href), path + ' · enlace de tienda sin revisar');
      assert.equal(url.search + url.hash, '', path + ' · referencia con parámetros');
      const rel = attr(tag, 'rel').split(/\s+/);
      assert.ok(rel.includes('noopener') && rel.includes('noreferrer') && !rel.includes('sponsored'),
        path + ' · revisar condiciones de la referencia');
      assert.ok(html.includes('datetime="' + checked + '"') && /(?:sin comisión|no generan comisión)/.test(html),
        path + ' · faltan la fecha o las condiciones de la selección');
      found.add(href);
    }
    if (/(^|\.)amazon\.es$/.test(url.hostname)) {
      commercial++;
      assert.match(href, /^https:\/\/www\.amazon\.es\/dp\/[A-Z0-9]{10}\?tag=[\w-]+-21$/);
      assert.match(attr(tag, 'rel'), /\bsponsored\b/);
      assert.match(body, /enlace de afiliado/i);
      assert.match(html, /En calidad de Afiliado de Amazon/);
    }
  }
}
assert.deepEqual(downloads, new Set(charts.keys()), 'Revisar las dos descargas del gráfico de albergues');
assert.deepEqual(found, references, 'Hay referencias sin ficha enlazada en HTML');
assert.ok(cards > 0 && internal > 0, 'No se detectan fichas o navegación');
console.log(docs.size, 'páginas ·', indexed.size, 'en sitemap ·', internal, 'enlaces internos de navegación ·', cards, 'fichas ·', found.size, 'referencias sin comisión ·', commercial, 'enlaces de afiliado');
