import { outcome } from '../lib/activity.mjs';
import { kit } from '../data/kit.mjs';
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

function shopping(plan) {
  const links = node('links');
  if (links.dataset.selection === plan.fragment) return;
  links.dataset.selection = plan.fragment;
  links.replaceChildren();
  const box = node('shopping');
  box.hidden = !plan.needed;
  if (box.hidden) box.open = false;
  let pendingGrams = 0;
  for (const [i, item] of plan.items.entries()) {
    if (item.state !== 'need') continue;
    pendingGrams += item.grams;
    const li = document.createElement('li');
    const link = document.createElement('a');
    link.href = item.url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    const name = document.createElement('span');
    const cost = document.createElement('span');
    name.textContent = kit[i].title + (item.label ? ' · ' + item.label : '');
    cost.textContent = price(item.cents) + ' ↗';
    link.setAttribute('aria-label', name.textContent + ', ' + item.model + ', ' +
      price(item.cents) + ' en Decathlon (abre otra pestaña)');
    link.append(name, cost);
    li.append(link);
    links.append(li);
  }
  node('to-buy').textContent = !plan.needed ? ''
    : plan.needed === 1 ? 'La pieza que te falta pesa ' + weight(pendingGrams) + '.'
    : 'Las ' + plan.needed + ' piezas que te faltan pesan ' + weight(pendingGrams) + '.';
  node('url').hidden = true;
  node('url').value = '';
  node('message').textContent = '';
}

async function share() {
  const url = new URL('/', window.location.href);
  const fragment = current().fragment;
  url.hash = fragment;
  const text = node('url');
  text.hidden = true;
  try {
    await window.navigator.clipboard.writeText(url.href);
    if (current().fragment === fragment) {
      node('message').textContent = 'Enlace copiado con tus piezas, talla y tejido.';
      outcome(document, 'kit_copy');
    }
  } catch {
    if (current().fragment !== fragment) return;
    node('message').textContent = 'Copia este enlace para compartir tus piezas, talla y tejido.';
    text.value = url.href;
    text.hidden = false;
    text.focus();
    text.select();
    outcome(document, 'kit_manual');
  }
}

function show() {
  const plan = current();
  for (const item of plan.items) {
    const row = node(item.id);
    row.dataset.state = item.state;
    row.querySelector('[data-price]').textContent = item.state === 'need' ? price(item.cents)
      : item.state === 'own' ? 'Sin gasto' : 'No se suma';
    const grams = row.querySelector('[data-grams]');
    grams.hidden = item.state === 'skip';
    grams.textContent = weight(item.grams);
    row.querySelector('[data-model]').textContent = item.model;
    const buy = row.querySelector('[data-view]');
    buy.href = item.url;
    buy.hidden = item.state !== 'need';
    const status = row.querySelector('[data-resolved]');
    status.hidden = !buy.hidden;
    status.textContent = item.state === 'own' ? 'Cuenta en el peso' : 'Fuera del kit';
    const amount = row.querySelector('[data-subtotal]');
    amount.hidden = status.hidden && !row.hasAttribute('data-edited');
    amount.textContent = 'Ver total · ' + price(plan.cents) + ' · ' + weight(plan.grams) + ' ↓';
    for (const note of row.querySelectorAll('[data-compare]')) {
      note.hidden = buy.hidden || item.key !== note.dataset.compare;
    }
  }
  shopping(plan);
  node('glance').textContent = ' · ' + price(plan.cents) + ' · ' + weight(plan.grams);
  node('weight').textContent = weight(plan.grams);
  node('cost').textContent = price(plan.cents);
  node('pending').textContent = count(plan.needed);
  node('carried').textContent = count(plan.count);
  node('explain').textContent = !plan.count
    ? 'Has quitado las cuatro piezas. Revisa antes de salir cómo vas a llevar tus cosas y a protegerte del frío y la lluvia.'
    : !plan.needed ? 'Ya tienes lo que has elegido. Cambia los pesos de referencia por los de tu equipo en «Mi mochila».'
    : plan.ownCents ? 'Has descontado ' + price(plan.ownCents) + ' por usar tu equipo. Aún contamos su peso de referencia.'
    : 'Lo que ya tienes cuenta en el peso, pero se descuenta del precio.';
  node('pack').hash = plan.fragment;
  node('budget').hash = plan.fragment;
}

// Al volver de #mi-kit, el historial puede traer otra vez el enlace de entrada.
// Solo aplicamos una selección compartida si es distinta de la que ya abrimos.
let opened;
function restore() {
  const plan = readSelection(window.location.hash);
  if (!plan || plan.fragment === opened) return;
  opened = plan.fragment;
  for (const { id, key, state } of plan.items) {
    const row = node(id);
    row.removeAttribute('data-edited');
    row.querySelector('select').value = state;
    for (const input of row.querySelectorAll('input')) input.checked = input.value === key;
  }
  section.scrollIntoView({ behavior: 'instant', block: 'start' });
}

node('share').hidden = false;
node('copy').addEventListener('click', share);
for (const el of section.querySelectorAll('fieldset, select')) el.hidden = false;
restore();
show();
section.addEventListener('change', event => {
  event.target.closest('[data-piece]')?.setAttribute('data-edited', '');
  // Si se edita una lista recibida, no dejar una selección antigua en la barra.
  // El botón de compartir copia la selección actual.
  if (readSelection(window.location.hash)) {
    try {
      window.history.replaceState(window.history.state, '', '#kit');
      // Al salir el fragmento del historial, abrir de nuevo el enlace debe restaurarlo.
      opened = undefined;
    } catch { /* En un navegador restringido, el cambio sigue siendo local. */ }
  }
  show();
});
window.addEventListener('pageshow', event => { if (event.persisted) show(); });
window.addEventListener('hashchange', () => { restore(); show(); });
