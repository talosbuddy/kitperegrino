import test from 'node:test';
import assert from 'node:assert/strict';
import { applyBudgetLink, walkingRoute, travelPreset } from '../src/lib/budget-link.mjs';

test('el cálculo ciclista pide kilómetros propios y respeta las anclas de lectura y equipo', () => {
  assert.deepEqual(travelPreset('#calcular-en-bici'), { route: 'manual', mode: 'bici', pace: 'km' });
  assert.deepEqual(travelPreset('#seis-etapas-tui'), { route: 'pt-tui', mode: 'pie', pace: 'dias', days: '6' });
  for (const hash of ['#bici', '#calcular-en-bici-extra', '#kit1-fxxx-sm-algodon', '']) {
    assert.equal(travelPreset(hash), null);
  }
});

test('solo las dos salidas de la comparativa activan las seis etapas a pie', () => {
  assert.equal(walkingRoute('#seis-etapas-sarria'), 'fr-sarria');
  assert.equal(walkingRoute('#seis-etapas-tui'), 'pt-tui');
  for (const hash of ['', '#ahorrar', '#kit1-xfxx-sm-algodon', '#seis-etapas-tui-extra', '#seis-etapas']) {
    assert.equal(walkingRoute(hash), null);
  }
});

test('cambiar de kit actualiza la talla, el importe y el enlace de vuelta sin tocar el viaje', () => {
  const fields = {};
  const field = key => fields[key] ??= {};
  const apply = hash => applyBudgetLink(hash, field, (key, text) => field(key).textContent = text);
  field('dviaje').value = '6';
  const sm = '#kit1-xfxx-sm-algodon';
  const large = '#kit1-xfxx-lxl-algodon';
  apply(sm);
  assert.equal(field('edit-kit').hash, sm);
  field('equipo').value = '15';
  for (const hash of ['#pc-equipo', '#ahorrar', '#kit1-roto', '']) {
    assert.equal(apply(hash), null);
    assert.equal(field('equipo').value, '15');
  }
  apply(large);
  assert.equal(field('edit-kit').hash, large);
  assert.equal(field('equipo').value, '24,99');
  assert.equal(apply(sm + '-mas').splitGear, true);
  assert.equal(field('review').hash, '#pc-resto');
  field('resto').value = '50';
  apply('#falta-equipo');
  assert.equal(field('edit-wrap').hidden, true);
  assert.equal(field('equipo').value, '');
  apply('#kit1-fxxx-sm-algodon');
  assert.equal(field('equipo').value, '34,99');
  assert.equal(field('review').hash, '#pc-equipo');
  assert.equal(field('resto-wrap').hidden, true);
  assert.equal(field('resto').value, '');
  assert.equal(field('edit-wrap').hidden, false);
  assert.equal(field('dviaje').value, '6');
});
