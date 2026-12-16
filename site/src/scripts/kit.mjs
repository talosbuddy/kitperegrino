import { price, readSelection, selection, weight } from '../lib/kit.mjs';

const section = document.getElementById('kit');
const node = id => document.getElementById('kit-' + id);
const parts = [...section.querySelectorAll('[data-piece]')];
const count = n => n === 1 ? '1 pieza' : n + ' piezas';

function current() {
  const values = Object.fromEntries(parts.map(part => [
    part.dataset.piece, {
      state: part.querySelector('select').value,
      key: part.querySelector('input:checked')?.value,
    },
  ]));
  return selection(values);
}

function show() {
  const plan = current();
  for (const item of plan.items) {
    const row = node(item.id);
    row.dataset.state = item.state;
    row.querySelector('[data-price]').textContent = price(item.cents);
    row.querySelector('[data-grams]').textContent = weight(item.grams);
    row.querySelector('[data-model]').textContent = item.model;
    row.querySelector('[data-view]').href = item.url;
    for (const note of row.querySelectorAll('[data-compare]')) note.hidden = item.key !== note.dataset.compare;
  }
  node('glance').textContent = ' · ' + price(plan.cents) + ' · ' + weight(plan.grams);
  node('weight').textContent = weight(plan.grams);
  node('cost').textContent = price(plan.cents);
  node('pending').textContent = count(plan.needed);
  node('carried').textContent = count(plan.count);
  node('explain').textContent = !plan.count
    ? 'Has quitado las cuatro piezas. Revisa antes de salir cómo vas a llevar tus cosas y a protegerte del frío y la lluvia.'
    : !plan.needed ? 'Ya tienes lo que has elegido. Cambia los pesos de referencia por los de tu equipo en «Mi mochila».'
    : 'Lo que ya tienes cuenta en el peso, pero se descuenta del precio.';
  node('pack').hash = plan.fragment;
  node('budget').hash = plan.fragment;
}

function restore() {
  const plan = readSelection(window.location.hash);
  if (!plan) return;
  for (const { id, key, state } of plan.items) {
    const row = node(id);
    row.querySelector('select').value = state;
    for (const input of row.querySelectorAll('input')) input.checked = input.value === key;
  }
  section.scrollIntoView({ behavior: 'instant', block: 'start' });
}

for (const el of section.querySelectorAll('fieldset, select')) el.hidden = false;
restore();
show();
section.addEventListener('change', show);
window.addEventListener('pageshow', event => { if (event.persisted) show(); });
window.addEventListener('hashchange', () => { restore(); show(); });
