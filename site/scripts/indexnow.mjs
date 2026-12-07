#!/usr/bin/env node
// Avisa a IndexNow (Bing, Yandex, Seznam, Naver…) de que unas URLs han cambiado.
// Sin dependencias (Node 18+).
//
//   node scripts/indexnow.mjs                      # todas las URLs del sitemap de producción
//   node scripts/indexnow.mjs /mochila-del-camino/ https://kitperegrino.com/calzado/   # solo esas
//   node scripts/indexnow.mjs --dry                # muestra el envío sin hacerlo
//
// Código HTTP 200 o 202 = aceptado.
const HOST = 'kitperegrino.com';
const SITE = 'https://' + HOST;
const KEY = 'eb41c535e1bd5154d7120d3d5205722f';
const KEY_LOCATION = `${SITE}/${KEY}.txt`;
const ENDPOINT = 'https://api.indexnow.org/indexnow';

const args = process.argv.slice(2);
const dry = args.includes('--dry');
const given = args.filter((a) => !a.startsWith('--'));

async function sitemapUrls() {
  const res = await fetch(SITE + '/sitemap.xml');
  if (!res.ok) throw new Error(`No se pudo leer el sitemap: HTTP ${res.status}`);
  return [...(await res.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
}

const urlList = given.length
  ? given.map((u) => (u.startsWith('http') ? u : SITE + (u.startsWith('/') ? u : '/' + u)))
  : await sitemapUrls();

const bad = urlList.filter((u) => new URL(u).host !== HOST);
if (bad.length) throw new Error('URLs de otro host: ' + bad.join(', '));

const body = { host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList };
console.log(`${urlList.length} URLs`);
if (dry) { console.log(JSON.stringify(body, null, 2)); process.exit(0); }

const keyCheck = await fetch(KEY_LOCATION);
if (!keyCheck.ok || (await keyCheck.text()).trim() !== KEY) throw new Error('El archivo de clave no responde bien en ' + KEY_LOCATION);

const res = await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' }, body: JSON.stringify(body) });
console.log('HTTP', res.status, res.statusText, res.ok ? '(OK)' : '(error)');
const text = await res.text();
if (text) console.log(text);
process.exit(res.ok ? 0 : 1);
