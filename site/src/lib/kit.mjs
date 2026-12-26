import { kit } from '../data/kit.mjs';

const codes = { need: 'f', own: 't', skip: 'x' };
const money = new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' });
const grams = new Intl.NumberFormat('es-ES', { useGrouping: 'always' });
export const price = cents => money.format(cents / 100);
export const weight = g => grams.format(g) + ' g';
export const pieceName = item => item.model + (item.id === 'chubasquero' ? ' · ' + item.label : '');

export function selection(choices = {}) {
  const items = kit.map(({ id, options }) => {
    const { state = 'need', key = options[0].key } = choices[id] ?? {};
    const option = options.find(o => o.key === key);
    if (!option || !Object.hasOwn(codes, state)) throw new Error('Elección de equipo desconocida');
    return { id, ...option, state };
  });
  const carried = items.filter(o => o.state !== 'skip');
  const pending = carried.filter(o => o.state === 'need');
  const states = items.map(o => codes[o.state]).join('');
  return {
    items, count: carried.length, needed: pending.length,
    grams: carried.reduce((g, i) => g + i.grams, 0),
    ownCents: carried.reduce((c, i) => c + (i.state === 'own' ? i.cents : 0), 0),
    cents: pending.reduce((c, i) => c + i.cents, 0),
    fragment: '#kit1-' + states + '-' + items[1].key + '-' + items[2].key,
  };
}

export function ponchoOnly(key) {
  return selection({
    mochila: { state: 'skip' },
    chubasquero: { state: 'need', key },
    saco: { state: 'skip' },
    toalla: { state: 'skip' },
  });
}

// Las tres vistas solo intercambian opciones cerradas. Ni campos libres, ni pesos propios,
// ni precios en la URL. Un fragmento desconocido deja el ejemplo inicial intacto.
export function readSelection(hash) {
  if (typeof hash !== 'string' || hash.length > 28) return null;
  const match = /^#kit1-([ftx]{4})-(sm|lxl)-(algodon|seda)$/.exec(hash);
  if (!match) return null;
  const keys = [undefined, match[2], match[3], undefined];
  const choices = Object.fromEntries(kit.map(({ id }, index) => [id, {
    state: Object.keys(codes).find(s => codes[s] === match[1][index]), key: keys[index],
  }]));
  return selection(choices);
}

export function applyKit(rows, plan) {
  return rows.map(row => {
    const item = plan.items.find(i => i.id === row.id);
    return item ? { ...row, g: String(item.grams), state: item.state, variant: item.key } : row;
  });
}

// La talla y el tejido pertenecen a la selección aunque la pieza ya sea tuya.
// Al introducir un peso propio deja de ser un modelo concreto del kit.
export function kitOption(row) {
  if (!row.variant || row.custom || !Object.hasOwn(codes, row.state)) return null;
  const option = kit.find(item => item.id === row.id)?.options.find(i => i.key === row.variant);
  if (!option || option.grams !== Number(String(row.g).replace(',', '.'))) return null;
  return { id: row.id, ...option };
}

export function modelFor(row) {
  return row.state === 'need' ? kitOption(row) : null;
}

// Conserva las opciones cerradas para poder volver al kit desde el presupuesto.
// Solo se cobran las piezas pendientes. Los pesos propios nunca van en la URL.
export function pricedNeeds(rows) {
  const choices = new Map();
  for (const row of rows) {
    const option = kitOption(row);
    if (option) choices.set(option.id, { state: row.state, key: option.key });
  }
  if (![...choices.values()].some(choice => choice.state === 'need')) return null;
  return selection(Object.fromEntries(kit.map(({ id }) => [
    id, choices.get(id) ?? { state: 'skip' },
  ])));
}

// Si faltan precios, el enlace lo indica sin incluir cantidades, artículos
// personalizados ni importes. La portada sigue aceptando solo selecciones.
export function budgetFragment(priced, count) {
  if (!count) return '';
  if (!priced) return '#falta-equipo';
  return priced.fragment + (priced.needed < count ? '-mas' : '');
}

export function budgetSelection(hash) {
  const extra = typeof hash === 'string' && hash.endsWith('-mas');
  const kit = readSelection(extra ? hash.slice(0, -4) : hash);
  if (extra && !kit?.needed) return { kit: null, unpriced: false };
  return { kit, unpriced: extra || hash === '#falta-equipo' };
}
