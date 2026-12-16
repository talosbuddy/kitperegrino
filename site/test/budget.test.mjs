import test from 'node:test';
import assert from 'node:assert/strict';
import { budget, compareQuote, stages, distanceNotice, num, eur, kmf } from '../src/lib/budget.mjs';

test('admite coma y punto, distingue cero, ausencia y entradas erróneas', () => {
  for (const raw of ['22,50','22.5',' 22,5 ']) assert.equal(num(raw), 22.5);
  assert.equal(num(',75'), 0.75);
  assert.equal(num('0'), 0);
  for (const blank of ['  ', undefined, null]) assert.equal(num(blank), null);
  for (const raw of ['22,5.2','1 2','2e4','0x1','-4','20,','1.000','1.000,00','9'.repeat(500),'∞','hola']) {
    assert.ok(Number.isNaN(num(raw)), raw);
  }
});

test('la ruta de A Coruña da 4 etapas exactas sin una quinta por redondeo', () => {
  assert.deepEqual(stages(72.8, 'km', 18.2, null), { etapas: 4, media: 18.2, ultima: null });
  assert.equal(stages(114.8, 'km', 22, null).ultima, 4.8);
  assert.deepEqual(stages(9, 'km', 18, null), { etapas: 1, media: 9, ultima: null });
  assert.equal(stages(0.3, 'km', 0.1, null).etapas, 3);
  assert.equal(stages(0.31, 'km', 0.1, null).ultima, 0.01);
});

test('solo valida el modo elegido y rechaza ritmos y días imposibles', () => {
  assert.equal(stages(118.8, 'dias', NaN, 6).media, 19.8);
  assert.equal(stages(118.8, 'km', 20, NaN).etapas, 6);
  for (const n of [null, 0, -1, 0.5, NaN, Infinity, 1_000_000]) {
    assert.equal(stages(110, 'dias', null, n), null);
  }
  for (const n of [null, 0, -1, NaN, Infinity, 1_000_000]) {
    assert.equal(stages(110, 'km', n, null), null);
    assert.equal(stages(n, 'km', 22, null), null);
  }
  assert.equal(stages(118.8, 'otro', 20, 6), null);
});

test('avisa de los casos de A Coruña solo a pie y distingue el umbral en bici', () => {
  assert.match(distanceNotice(72.8, false, true), /especiales de A Coruña/);
  assert.doesNotMatch(distanceNotice(72.8, true, true), /especiales/);
  assert.match(distanceNotice(100, true, false), /200 km/);
  assert.equal(distanceNotice(200, true, false), '');
  assert.equal(distanceNotice(100, false, false), '');
  assert.doesNotMatch(distanceNotice(55, false, false), /A Coruña/);
});

test('un presupuesto parcial nunca se muestra como un total confirmado', () => {
  assert.equal(budget(10, null, null, 4, null, null, 4).partial, true);
  assert.equal(budget(null, null, null, 4, 0, null, 4), null);
  assert.equal(budget(0, 0, 0, 4, null, null, 4).partial, false);
  assert.equal(budget(0, 0, 0, 4, null, 60, 4).total, 60);
  assert.equal(budget(null, null, null, 4, 0, 20, null).porEtapa, null);
});

test('suma días extra y gastos puntuales y opera en céntimos', () => {
  assert.deepEqual(budget(10, 15.1, 0.2, 4, 1, 9.91, 4), {
    porNoche: 10, porDiaSinAlojamiento: 15.3, totalNoches: 5, totalDias: 5,
    total: 136.41, porEtapa: 34.1025, partial: false
  });
  assert.equal(budget(0.1, 0.2, 0, 3, 0, 0.1, 2).total, 1);
  assert.match(eur(2.5), /2,50 €/);
  assert.match(kmf(18.2), /18,2 km/);
  assert.match(kmf(0.001), /menos de/);
});

test('separa noches de pago de días de viaje y conserva el cálculo automático', () => {
  const camino = n => budget(10, 20, 5, 6, 0, 40, 6, n);
  assert.equal(camino(null).total, 250);
  assert.equal(camino(5).total, 240);
  assert.equal(camino(5).porEtapa, 40);
  assert.equal(camino(7).total, 260);
  assert.equal(camino(0).total, 190);
  assert.equal(budget(10, 20, 5, 6, 1, 40, 6, 5).total, 265);
  assert.equal(budget(null, 20, 5, 6, 0, 0, 6, 0).partial, false);
  assert.equal(budget(null, 20, 5, 6, 0, 0, 6, 5).partial, true);
  assert.equal(budget(12.45, 0.1, 0.2, 3, 0, 0.1, 2, 2).total, 25.9);
  for (const n of [NaN, Infinity, -1, 1.1, 1_000_000]) assert.equal(camino(n), null);
});

test('evita presupuestos con cifras inválidas y días fraccionarios o vacíos', () => {
  for (const d of [0, -1, null, NaN, Infinity, 2.5]) assert.equal(budget(10, 0, 0, d, 0, 0, 2), null);
  for (const d of [-1, NaN, Infinity, 0.3]) assert.equal(budget(10, 0, 0, 2, d, 0, 2), null);
  for (const n of [NaN, -1, Infinity]) assert.equal(budget(10, n, 0, 2, 0, 0, 2), null);
});

test('Una oferta se compara por persona y por viaje, con el equipo contado una vez', () => {
  const self = gear => budget(10,20,5,6,0,40,6,5,gear);
  assert.deepEqual(compareQuote(self(0),180,130), { total:310, difference:70 });
  assert.deepEqual(compareQuote(self(35),180,130,35), { total:345, difference:70 });
  assert.deepEqual(compareQuote(self(35),180,130), { total:310, difference:35 });
  assert.deepEqual(compareQuote(self(0),240,0), { total:240, difference:0 });
  assert.deepEqual(compareQuote(self(0),100,12.5), { total:112.5, difference:-127.5 });
  assert.deepEqual(compareQuote(self(82.96),160.51,79.48,82.96), { total:322.95, difference:-0.01 });
});

test('No se calcula una diferencia con subtotales, cantidades inválidas o datos sin confirmar', () => {
  const self = budget(10, null, 0, 6, 0, 40, 6, 5);
  for (const base of [self, null, undefined, {total:NaN,partial:false}]) {
    assert.deepEqual(compareQuote(base,180,0), {total:180, difference:null});
  }
  for (const n of [null,NaN,Infinity,-5,1_000_000,'31',false]) {
    assert.equal(compareQuote(self,n,2),null);
    assert.equal(compareQuote(self,35,n),null);
    assert.equal(compareQuote(self,35,0,n),null);
  }
  assert.equal(compareQuote(self,0,15),null);
  assert.equal(compareQuote(self,180),null);
});
