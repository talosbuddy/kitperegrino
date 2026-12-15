// Verifica la salida HTML del sitio estático. No usa red ni sigue enlaces comerciales.
import { readFileSync, readdirSync } from 'node:fs';
import { join, sep } from 'node:path';
import assert from 'node:assert/strict';

const root = 'dist';
const base = 'https://kitperegrino.com';
const files = readdirSync(root, { recursive: true }).filter(f => /\.(html|txt|xml|js|json)$/.test(f));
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
  if (!file.endsWith('.html')) continue;
  const path = '/' + file.split(sep).join('/').replace(/index\.html$/, '');
  docs.set(path, html);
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
  for (const [, json] of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) {
    JSON.parse(json);
    assert.doesNotMatch(json, /amazon\.es/i, path + ' · comercio oculto en JSON-LD');
  }
}
for (const url of indexed) assert.ok(url.startsWith(base + '/') && docs.has(url.slice(base.length)), url);

let cards = 0;
let internal = 0;
let commercial = 0;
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
    if (url.origin === base && url.pathname.endsWith('/')) {
      internal++;
      const target = ids.get(url.pathname);
      assert.ok(target, path + ' · destino inexistente ' + href);
      if (url.hash) assert.ok(target.has(decodeURIComponent(url.hash.slice(1))), path + ' · ancla inexistente ' + href);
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
assert.ok(cards > 0 && internal > 0, 'No se detectan fichas o navegación');
console.log(docs.size, 'páginas ·', indexed.size, 'en sitemap ·', internal, 'enlaces internos de navegación ·', cards, 'fichas ·', commercial, 'enlaces de afiliado');
