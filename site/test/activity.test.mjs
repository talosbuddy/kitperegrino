import test from 'node:test';
import assert from 'node:assert/strict';
import { observe, outcome } from '../src/lib/activity.mjs';
import { kit } from '../src/data/kit.mjs';

const origin = 'https://kitperegrino.com';
const pages = ['/', '/ropa-del-camino/', '/calculadora-peso-mochila/', '/calculadora-presupuesto-camino/'];

function fixture(path = '/') {
  const doc = new EventTarget();
  doc.querySelector = s => s === 'link[rel="canonical"]' ? { href: origin + path } : null;
  doc.location = { origin };
  const events = [];
  const config = { pages, products: kit, receive: e => events.push(e) };
  return { doc, events, config };
}

test('Sin registro explícito, sin página reconocida o en prerender no hay medición', () => {
  for (const [path, prerendering] of [['/error/', false], ['/', true]]) {
    const { doc, events, config } = fixture(path);
    outcome(doc, 'pack_save');
    doc.prerendering = prerendering;
    assert.equal(observe(doc, config), undefined);
    outcome(doc, 'pack_save');
    assert.deepEqual(events, []);
  }
});

test('Un receptor por documento, solo acciones de la lista y una finalización por presupuesto', () => {
  const { doc, events, config } = fixture('/calculadora-presupuesto-camino/');
  const stop = observe(doc, config);
  assert.equal(observe(doc, config), undefined);
  for (const action of ['precio libre', 'budget_complete', 'budget_complete', 'purchase', 'page_view']) {
    outcome(doc, action);
  }
  assert.deepEqual(events.map(e => e.action), ['page_view', 'budget_complete']);
  for (const e of events) {
    assert(Object.isFrozen(e));
    assert.deepEqual(Object.keys(e), ['page','action','placement','category']);
    assert.equal(e.page, pages[3]);
  }
  stop();
  outcome(doc, 'pack_file');
  assert.equal(events.length, 2);
  const close = observe(doc, config);
  stop(); // un cierre antiguo no puede desactivar otra suscripción
  outcome(doc, 'budget_complete');
  close();
  assert.deepEqual(events.map(e => e.action), ['page_view', 'budget_complete', 'page_view', 'budget_complete']);
});

test('Un fallo del receptor no impide usar las herramientas', () => {
  const { doc, config } = fixture();
  for (const receive of [() => { throw Error('sin servicio'); }, () => Promise.reject(Error('sin red'))]) {
    const stop = observe(doc, { ...config, receive });
    outcome(doc, 'kit_copy');
    outcome(doc, 'pack_save');
    stop();
  }
});
