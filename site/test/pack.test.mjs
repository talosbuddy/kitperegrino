import test from 'node:test';
import assert from 'node:assert/strict';
import {
  grams, reference, initial, laundry, calculate, comparison, label, encode, decode, checklist, maxExtras, inKg,
} from '../src/lib/pack.mjs';

const piece = (id, g, extras = {}) => ({ id, name: id, g, state: 'pack', ...extras });
const clothes = [piece('camisetas', 150), piece('interior', 60), piece('calcetines', 60)];
const gear = [
  ...clothes, piece('mochila', 1200, { state: 'need' }),
  piece('agua', 1500, { stage: true }), piece('comida', 400, { stage: true }),
  piece('libro', 300, { state: 'skip' }),
];
const example = calculate(initial, gear);

test('Una muda puesta, recambios según la colada, nunca más de uno por día restante', () => {
  for (const [wash, dry, shirts, socks] of [
    ['1', 'night', 1, 1], ['1', 'two', 2, 2], ['2', 'night', 2, 2], ['2', 'two', 3, 3],
    ['2', 'socks', 2, 3], ['3', 'two', 4, 4], ['never', 'two', 6, 6],
  ]) {
    const plan = { days: '7', wash, dry };
    assert.deepEqual(laundry(plan), { camisetas: shirts, interior: shirts, calcetines: socks });
    assert.deepEqual(Object.values(laundry({ ...plan, days: '1' })), [0, 0, 0]);
    assert.deepEqual(Object.values(laundry({ ...plan, days: '2' })), [1, 1, 1]);
  }
  assert.equal(laundry({ ...initial, wash: 'never', days: '90' }).calcetines, 89);
  for (const days of ['-2', '', 0, '1.5', '009', '91', '7e1', '2 3', '1d']) {
    assert.equal(calculate({ ...initial, days }, gear).total, null);
  }
  assert.equal(laundry({ ...initial, wash: '0' }), null);
  assert.equal(laundry({ ...initial, dry: 'invalid' }), null);
});

test('El equipo pendiente cuenta junto al disponible y se distingue del agua y comida', () => {
  assert.equal(example.base, 1470);
  assert.equal(example.food, 1900);
  assert.equal(example.total, 3370);
  assert.deepEqual(example.pending.map(row => row.name), ['mochila']);
  assert.equal(example.selected.length, 6);
  assert.equal(calculate(initial, [piece('taza', '54,5', { state: 'own' })]).total, 54.5);
  assert.equal(inKg(3370), '3,37 kg');
  const extra = piece('fruta', 84, { custom: true, stage: true, state: 'need' });
  assert.equal(calculate(initial, [...gear, extra]).food, 1984);
});

test('La diferencia se calcula con los pesos propios, incluso al retirar o añadir piezas', () => {
  const damp = calculate({ ...initial, dry: 'socks' }, gear);
  const wet = calculate({ ...initial, dry: 'two' }, gear);
  assert.deepEqual(comparison(example, damp), { delta: 60, differences: [{ name: 'calcetines', delta: 60 }] });
  assert.equal(comparison(example, wet).delta, 270);
  assert.equal(comparison(wet, damp).delta, -210);
  const mine = [piece('calcetines', '43,2')];
  const newList = calculate({ ...initial, dry: 'socks' }, [...mine, piece('libro', '135,3')]);
  const diff = comparison(calculate(initial, mine), newList);
  assert.equal(diff.delta, 178.5);
  assert.deepEqual(diff.differences.map(row => row.delta), [135.3, 43.2]);
  assert.equal(comparison(newList, calculate(initial, [])).delta, -221.7);
  assert.equal(comparison(null, example), null);
});

test('Gramos positivos y acotados, sin totales engañosos si queda algo sin pesar', () => {
  for (const input of ['0', '0,0', '0.01', '20000,1', '-10', '2e3', '1 500', '', '  ', '1.500', 'NaN', 'Infinity', null]) {
    assert.equal(grams(input), null);
    const broken = calculate(initial, [...gear, piece('error', input)]);
    assert.equal(broken.total, null);
    assert.deepEqual(broken.errors, ['error']);
    assert.equal(comparison(example, broken), null);
    assert.equal(checklist(initial, broken), '');
  }
  for (const [raw, expected] of [[' 20000 ', 20000], ['0,1', 0.1], ['23.5', 23.5]]) assert.equal(grams(raw), expected);
  assert.equal(calculate(initial, [piece('otro', '', { state: 'skip' })]).total, 0);
  assert.equal(checklist(initial, calculate(initial, [])), '');
});

test('Referencia opcional con coma o punto, sin sobrepasar diez kilos', () => {
  assert.equal(reference(''), null);
  assert.equal(reference('25'), 2500);
  assert.equal(reference('55,68'), 5568);
  assert.equal(reference('66.4'), 6640);
  assert.equal(reference('100'), 10000);
  assert.equal(reference('250'), 10000);
  for (const input of ['-70', '1e2', '251', '24,99', '6 0', '80.031', 'NaN']) assert.ok(Number.isNaN(reference(input)));
});

test('Se guarda solo la lista y los ajustes de colada. La copia de texto omite datos privados y excluidos', () => {
  const settings = { ...initial, bw: '72,85', secret: 'fuera', dry: 'socks' };
  const book = { ...piece('otro', '95,5'), name: 'Guía', custom: true, stage: false, state: 'own' };
  const all = [...gear, book];
  const raw = encode(settings, all);
  const copy = decode(raw, gear);
  assert.equal(copy.legacy, false);
  assert.equal(calculate(copy.settings, copy.pieces).total, 3525.5);
  const file = checklist(settings, calculate(settings, all));
  assert.match(file, /calcetines · 2 × 60 g = 120 g/);
  assert.match(file, /mochila · 1200 g · Me falta/);
  assert.match(file, /Guía · 95,5 g · Ya lo tengo/);
  assert.doesNotMatch(file, /libro|72,85|fuera|amazon/i);
  assert.doesNotMatch(raw, /bw|72,85|fuera|https:/);
  assert.equal(label('  estreno\nprueba   '), 'estreno prueba');
  assert.equal(label('x'.repeat(65)).length, 60);
});

test('Recupera el formato anterior con dos recambios sin copiar peso corporal ni duplicar gramos', () => {
  const old = {
    bw: '74.5',
    items: [{ id: 'camisetas', g: '301', on: true }, { id: 'mochila', g: '700', on: true },
      { id: 'agua', g: '1200', on: true }, { id: 'otro', g: '175', name: 'Cuaderno', on: true, custom: true }],
  };
  const copy = decode(JSON.stringify(old), gear);
  assert.equal(copy.legacy, true);
  assert.equal(copy.pieces[0].g, '150.5');
  assert.equal(calculate(copy.settings, copy.pieces).total, 2376);
  assert.doesNotMatch(encode(copy.settings, copy.pieces), /74\.5/);
  const short = { ...initial, days: '1' };
  const skipped = encode(short, [piece('camisetas', '')]);
  assert.equal(calculate(short, decode(skipped, clothes).pieces).total, 0);
});

test('Al recuperar un peso pendiente nunca aparece un gramo nuevo ni el peso del ejemplo', () => {
  const day = { ...initial, days: '1' };
  const rows = [
    piece('mochila', '', { state: 'skip' }),
    piece('camisetas', ''),
    piece('agua', '750,5', { stage: true }),
    piece('extra', 'por pesar', { custom: true, name: 'Esterilla', state: 'skip' }),
  ];
  const raw = encode(day, rows);
  assert.doesNotMatch(raw, /por pesar/);
  const copy = decode(raw, gear);
  const bag = copy.pieces.find(item => item.id === 'mochila');
  const top = copy.pieces.find(item => item.id === 'camisetas');
  const mat = copy.pieces.find(item => item.custom);
  assert.deepEqual([bag.g, top.g, mat.g], ['', '', '']);
  assert.equal(calculate(copy.settings, copy.pieces).total, 750.5);
  mat.state = 'need';
  assert.equal(calculate(day, copy.pieces).valid, false);
  mat.g = '320';
  assert.equal(calculate(day, copy.pieces).total, 1070.5);
  assert.equal(calculate(initial, copy.pieces).valid, false);
  bag.state = 'own';
  assert.equal(calculate(day, copy.pieces).valid, false);
  const old = decode(JSON.stringify({ items: [{ id: 'mochila', g: '', on: false }] }), gear);
  assert.equal(old.pieces.find(item => item.id === 'mochila').g, '');
});

test('La lista de viaje distingue el peso unitario, los recambios y las noches de secado', () => {
  const file = (days, wash, dry) => {
    const plan = { days, wash, dry };
    return checklist(plan, calculate(plan, gear));
  };
  const mixed = file('7', '2', 'socks');
  assert.match(mixed, /7 días a pie · Colada cada dos días/);
  assert.match(mixed, /Los calcetines tardan dos noches/);
  assert.match(mixed, /muda que llevas puesta/);
  assert.match(mixed, /camisetas · 2 × 150 g = 300 g/);
  assert.match(mixed, /calcetines · 3 × 60 g = 180 g/);
  assert.match(file('6', '1', 'night'), /Colada cada tarde · Secado en una noche/);
  assert.match(file('5', '3', 'two'), /Colada cada tres días · Secado en dos noches/);
  assert.match(file('8', 'never', 'two'), /Sin colada/);
  assert.doesNotMatch(file('8', 'never', 'two'), /noche|secado/i);
  assert.doesNotMatch(file('1', '2', 'socks'), /noche|colada|calcetines|camisetas/i);
  assert.match(file('1', '2', 'socks'), /1 día a pie/);
});

test('Una copia incompleta, excesiva o dañada nunca sustituye la plantilla', () => {
  const original = JSON.stringify(gear);
  for (const raw of ['{}', '{', null, '[]', '{"version":33,"items":[{}]}']) assert.equal(decode(raw, gear), null);
  const items = [piece('mochila', 500), piece('mochila', 500)];
  const tooMany = Array.from({ length: maxExtras + 1 }, () => piece('extra', 1, { custom: true }));
  for (const bad of [items, [piece('unknown', 567)], [piece('agua', 0)], tooMany,
    [piece('mochila', '2', { state: 'toString' })], [piece('extra', 2, { custom: true, name: '   ' })]]) {
    assert.equal(decode(encode(initial, bad), gear), null);
  }
  assert.equal(JSON.stringify(gear), original);
});
