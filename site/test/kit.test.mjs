import test from 'node:test';
import assert from 'node:assert/strict';
import { kit, checked } from '../src/data/kit.mjs';
import { selection, readSelection, applyKit, modelFor, pieceName, pricedNeeds, budgetFragment, budgetSelection } from '../src/lib/kit.mjs';
import { calculate, initial, encode, decode, checklist } from '../src/lib/pack.mjs';
import { budget, equipmentCost } from '../src/lib/budget.mjs';
import { ponchoOnly } from '../src/lib/kit.mjs';

test('La guía de invierno suma solo el poncho elegido al presupuesto y al peso del kit', () => {
  for (const option of kit.find(p => p.id === 'chubasquero').options) {
    const plan = ponchoOnly(option.key);
    const saved = budgetSelection(plan.fragment);
    assert.deepEqual(saved, { kit: plan, unpriced: false });
    assert.equal(plan.count, 1);
    assert.equal(plan.needed, 1);
    assert.equal(plan.cents, option.cents);
    assert.equal(plan.grams, option.grams);
    assert.equal(plan.items.find(item => item.state === 'need').key, option.key);
    assert.equal(pricedNeeds(applyKit(rows, plan)).fragment, plan.fragment);
  }
  assert.throws(() => ponchoOnly('otra'));
});

const rows = [
  ...['mochila', 'chubasquero', 'saco', 'toalla'].map(id => ({ id, name: id, g: '100', state: 'pack' })),
  { id: 'agua', name: 'Agua', stage: true, g: '1500', state: 'pack' },
];

test('La selección usa fichas identificables sin afiliación, redirecciones ni parámetros', () => {
  assert.match(checked, /^\d{4}-\d{2}-\d{2}$/);
  assert.deepEqual(kit.map(p => p.id), rows.slice(0, 4).map(p => p.id));
  const links = new Set();
  for (const { options } of kit) for (const o of options) {
    assert.match(o.url, /^https:\/\/www\.decathlon\.es\/es\/p\/[a-z\d-]+\/\d+\/[a-z\d]+$/);
    assert.ok(o.model && o.cents > 0 && o.grams > 0 && [o.cents, o.grams].every(Number.isSafeInteger));
    links.add(o.url);
  }
  assert.equal(links.size, 5);
});

test('Los ejemplos de las guías siguen siendo ciertos cuando se revisa el material', () => {
  const [backpack, rain, sheet] = kit;
  const [small, large] = rain.options, [cotton, silk] = sheet.options;
  assert.ok(backpack.options[0].grams < 1200, 'Revisar el ejemplo de ajuste de la mochila');
  assert.equal(backpack.options[0].grams, 960, 'Revisar la diferencia entre la ficha y la descripción');
  assert.deepEqual([small.key, large.key], ['sm', 'lxl']);
  assert.ok(small.grams < 250 + 100 && large.grams > 250 + 100, 'Revisar el ejemplo de poncho o chaqueta con funda');
  assert.deepEqual([cotton.key, silk.key], ['algodon', 'seda']);
  assert.ok(cotton.grams > silk.grams && cotton.cents < silk.cents, 'Revisar la comparación del saco sábana');
  for (const fabric of sheet.options) {
    const plan = selection({ mochila: { state: 'own' }, chubasquero: { state: 'own' }, saco: { key: fabric.key } });
    assert.equal(plan.needed, 2);
    assert.equal(plan.cents, fabric.cents + kit[3].options[0].cents);
    assert.equal(plan.grams, backpack.options[0].grams + small.grams + fabric.grams + kit[3].options[0].grams);
  }
});

test('Alternativas de saco y talla. Se paga solo lo pendiente y se pesa lo que se lleva', () => {
  const full = selection();
  assert.equal(full.cents, 8296);
  assert.equal(full.grams, 1892);
  assert.equal(full.count, 4);
  assert.equal(full.needed, 4);
  const silk = selection({ saco: { key: 'seda' } });
  assert.equal(silk.cents - full.cents, 2700);
  assert.equal(full.grams - silk.grams, 390);
  const own = selection({ mochila: { state: 'own' }, chubasquero: { key: 'lxl' }, toalla: { state: 'skip' } });
  assert.equal(own.cents, 2499 + 1799);
  assert.equal(own.grams, 960 + 380 + 500);
  assert.equal(own.count, 3);
  assert.equal(own.needed, 2);
  assert.equal(own.ownCents, 3499);
  assert.equal(full.ownCents, 0);
});

test('Las 324 combinaciones viajan sin campos libres y sustituyen las cuatro filas solo una vez', () => {
  const fragments = new Set();
  for (let i = 0; i < 81; i++) for (const size of ['sm', 'lxl']) for (const liner of ['algodon', 'seda']) {
    const choices = Object.fromEntries(kit.map(({ id }, index) => [id, {
      state: ['need', 'own', 'skip'][Math.floor(i / 3 ** index) % 3],
      key: [undefined, size, liner, undefined][index],
    }]));
    const plan = selection(choices);
    fragments.add(plan.fragment);
    assert.deepEqual(readSelection(plan.fragment), plan);
    const prices = plan.items.reduce((all, i) => all + (i.state === 'skip' ? 0 : i.cents), 0);
    assert.equal(plan.cents + plan.ownCents, prices);
    const list = applyKit(rows, plan);
    assert.deepEqual(list, applyKit(list, plan));
    assert.equal(list.length, rows.length);
    const result = calculate(initial, list);
    assert.equal(result.base, plan.grams);
    assert.equal(result.food, 1500);
    assert.equal(result.pending.length, plan.needed);
    const decoded = decode(encode(initial, list), rows);
    const copy = calculate(decoded.settings, decoded.pieces);
    assert.equal(checklist(initial, result), checklist(decoded.settings, copy));
    assert.equal(copy.pending.reduce((c, item) => c + modelFor(item).cents, 0), plan.cents);
    const buy = pricedNeeds(copy.rows);
    assert.equal(buy?.cents ?? 0, plan.cents);
    assert.equal(buy?.needed ?? 0, plan.needed);
    if (buy) {
      assert.deepEqual(readSelection(buy.fragment), plan);
      assert.deepEqual(budgetSelection(budgetFragment(buy, plan.needed)).kit, plan);
    } else assert.equal(plan.needed, 0);
  }
  assert.equal(fragments.size, 324);
  assert.equal(rows[0].g, '100');
});

test('No se interpreta equipo arbitrario, estados desconocidos ni enlaces de terceros', () => {
  for (const raw of [null, '', '#kit', '#calculadora', '#kit1-fffff-sm-seda', '#kit1-ztfx-sm-seda',
    '#kit1-tttt-sm-algodon?x=3', '#kit1-ffff-lg-seda', '#kit1-xxxx-lxl-algodon/extra',
    '#kit1-xxxx-sm-<script>', '#kit1-ffff-sm-' + 'a'.repeat(5000)]) assert.equal(readSelection(raw), null);
  assert.throws(() => selection({ mochila: { state: 'constructor' } }));
  assert.throws(() => selection({ saco: { key: 'sm' } }));
});

test('La ida y la vuelta por el presupuesto conservan el equipo propio, incluso al recuperar una lista', () => {
  const start = readSelection('#kit1-tffx-lxl-seda');
  const list = applyKit(rows, start);
  const recovered = decode(encode(initial, list), rows);
  for (const packed of [list, recovered.pieces]) {
    const quote = pricedNeeds(packed);
    assert.equal(quote.cents, 6998);
    assert.equal(quote.needed, 2);
    const returned = budgetSelection(budgetFragment(quote, 2)).kit;
    assert.equal(returned.grams, 1450);
    assert.equal(returned.fragment, start.fragment);
    assert.equal(modelFor(packed[0]), null);
    assert.deepEqual(budgetSelection(budgetFragment(quote, 3)), { kit: start, unpriced: true });
  }
});

test('Una pieza editada o propia no se anuncia como referencia de compra', () => {
  const item = applyKit(rows, selection())[0];
  assert.equal(pieceName(modelFor(item)), 'Quechua MH100');
  for (const changes of [{ g: '500' }, { custom: true }, { state: 'own' }, { variant: 'https://example.org' }]) {
    const edited = { ...item, ...changes };
    assert.equal(modelFor(edited), null);
    const stored = JSON.parse(encode(initial, [edited]));
    assert.equal(stored.items[0].variant, changes.state === 'own' ? item.variant : undefined);
  }
  const saved = JSON.parse(encode(initial, [item]));
  saved.items[0].variant = 'constructor';
  const restored = decode(JSON.stringify(saved), rows);
  assert.equal(modelFor(restored.pieces[0]), null);
});

test('Solo se suman los modelos que faltan. Las piezas propias se conservan sin añadirlas al gasto', () => {
  const parts = applyKit(rows, selection({ saco: { key: 'seda' }, toalla: { state: 'own' } }));
  parts[0].g = '975';
  parts[1].state = 'skip';
  parts.push({ name: 'Otro equipo', id: 'toalla', variant: 'm', custom: true, g: '92', state: 'need' });
  assert.equal(pricedNeeds(parts).fragment, '#kit1-xxft-sm-seda');
  assert.equal(pricedNeeds(parts).cents, 4499);
  parts[2].variant = 'sin-modelo';
  assert.equal(pricedNeeds(parts), null);
  assert.equal(pricedNeeds([]), null);
});

test('El presupuesto distingue los precios conocidos, pendientes y ausentes sin pasar datos personales', () => {
  const part = selection({ mochila: { state: 'skip' }, saco: { state: 'skip' }, toalla: { state: 'skip' } });
  assert.equal(budgetFragment(null, 0), '');
  assert.equal(budgetFragment(null, 3), '#falta-equipo');
  assert.equal(budgetFragment(part, 1), part.fragment);
  assert.equal(budgetFragment(part, 2), part.fragment + '-mas');
  assert.equal(budgetFragment(part, 51), part.fragment + '-mas');
  assert.deepEqual(budgetSelection(part.fragment), { kit: part, unpriced: false });
  assert.deepEqual(budgetSelection(part.fragment + '-mas'), { kit: part, unpriced: true });
  assert.deepEqual(budgetSelection('#falta-equipo'), { kit: null, unpriced: true });
  assert.equal(readSelection(part.fragment + '-mas'), null);
  for (const hash of ['', undefined, '#falta-equipo-mas', '#falta-equipo-4', '#kit1-xxxx-sm-seda-mas',
    '#kit1-tttt-sm-seda-mas', '#kit1-ffff-sm-otro-mas', part.fragment + '-mas-mas', part.fragment + '-mas=35']) {
    assert.deepEqual(budgetSelection(hash), { kit: null, unpriced: false });
  }
});

test('Equipo con precio y resto de compras se combinan en céntimos antes de comparar', () => {
  assert.equal(equipmentCost(null, null), null);
  assert.equal(equipmentCost(null, 0), 0);
  assert.equal(equipmentCost(24.99, null), 24.99);
  assert.equal(equipmentCost(24.99, 12.35), 37.34);
  assert.equal(equipmentCost(0.1, 0.2), 0.3);
  assert.equal(equipmentCost(0.01, 999999.98), 999999.99);
  for (const cost of [-1, NaN, Infinity, 999999.99]) {
    assert.ok(Number.isNaN(equipmentCost(24.99, cost)));
    assert.ok(Number.isNaN(equipmentCost(cost, 24.99)));
  }
});

test('Presupuesto. El equipo se cuenta una vez y conserva céntimos, importes parciales y errores', () => {
  const gear = selection().cents / 100;
  const total = budget(10, 20, 2, 6, 1, 25.11, 6, 5, gear);
  assert.equal(total.total, 312.07);
  assert.equal(budget(10, 20, 2, 6, 1, 25.11, 6, 5).total, 229.11);
  assert.equal(budget(10, null, 2, 6, 1, 25.11, 6, 5, gear).partial, true);
  assert.equal(budget(null, null, null, 2, null, null, 2, 1, gear).total, 82.96);
  for (const n of [Infinity, NaN, -1, 1e6]) assert.equal(budget(10, 20, 2, 6, 1, 25, 6, 5, n), null);
});
