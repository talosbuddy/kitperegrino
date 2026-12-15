import test from 'node:test';
import assert from 'node:assert/strict';
import { activeStore, productLink } from '../src/lib/affiliate.mjs';

// Muestras sintéticas. No se hacen peticiones al comercio.
const asin = 'FICTICIO01';
const today = '2026-12-15';
const reviewed = { [asin]: { name: 'Referencia de prueba', reviewedOn: '2026-12-14' } };
const example = { approved: true, tag: 'ejemplo-21', reviewed };
const link = (store, id = asin) => productLink(store, id, today);

test('la tienda requiere aprobación expresa y un identificador español válido', () => {
  assert.equal(activeStore(), false);
  for (const tag of [undefined, '', 'XXXX-21', 'XxXx-21', 'xxxx-21', 'ejemplo-20', 'a?tag=b-21', 'a b-21']) {
    assert.equal(link({ ...example, tag }), null);
  }
  for (const approved of [undefined, 'true', 1, false]) assert.equal(link({ ...example, approved }), null);
});

test('ninguna referencia llega a la web sin selección y fecha de revisión válidas', () => {
  for (const id of ['OTROASIN00', 'FICTICIO0/', 'FICTICIO01#', '', null]) assert.equal(link(example, id), null);
  for (const reviewedOn of ['2025-02-29', '2026-11-31', '2026-12-16', '2026-13-01', '2026-1-2', undefined]) {
    assert.equal(link({ ...example, reviewed: { [asin]: { name: 'Ejemplo', reviewedOn } } }), null);
  }
  assert.equal(link({ ...example, reviewed: {} }), null);
  assert.equal(link({ ...example, reviewed: { [asin]: { name: ' ', reviewedOn: today } } }), null);
});

test('el ejemplo aprobado apunta directamente a la ficha revisada', () => {
  assert.deepEqual(link(example), {
    ...reviewed[asin], href: 'https://www.amazon.es/dp/FICTICIO01?tag=ejemplo-21',
  });
});
