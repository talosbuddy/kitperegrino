import { kitOption, modelFor, pieceName } from './kit.mjs';

// Se mantiene la aritmética fuera del DOM para probar el cálculo y la recuperación.
export const changes = ['camisetas', 'interior', 'calcetines'];
export const states = {
  pack: 'En la lista', own: 'Ya lo tengo', need: 'Me falta', skip: 'No lo llevo',
};
export const initial = { days: '7', wash: '1', dry: 'night' };
export const maxExtras = 50;
const number = new Intl.NumberFormat('es-ES', { maximumFractionDigits: 4 });

export function grams(value) {
  const text = String(value).trim();
  if (!/^\d{1,5}(?:[.,]\d)?$/.test(text)) return null;
  const g = Number(text.replace(',', '.'));
  return g > 0 && g <= 20000 ? g : null;
}

export function reference(value) {
  const text = String(value).trim();
  if (!text) return null;
  if (!/^\d{1,3}(?:[.,]\d{1,2})?$/.test(text)) return NaN;
  const kg = Number(text.replace(',', '.'));
  return kg >= 25 && kg <= 250 ? Math.min(10000, Math.round(kg * 100)) : NaN;
}

export const inKg = g => number.format(g / 1000) + ' kg';
export const inG = g => number.format(g) + ' g';
export const label = text => typeof text === 'string'
  ? text.replace(/[\u0000-\u001f\u007f-\u009f\u2028-\u202e\u2066-\u2069]/g, ' ').trim().slice(0, 60)
  : '';

// Una muda puesta. Incluimos un recambio al lavar y otro si tarda una noche más.
// El último día no hace falta lavar para la mañana siguiente.
export function laundry({ days, wash, dry }) {
  if (!/^\d{1,2}$/.test(days) || +days < 1 || +days > 90 ||
      !['1', '2', '3', 'never'].includes(wash) || !['night', 'socks', 'two'].includes(dry)) return null;
  const limit = +days - 1;
  const batch = wash === 'never' ? limit : +wash;
  const shirts = Math.min(limit, batch + Number(dry === 'two'));
  const socks = Math.min(limit, batch + Number(dry !== 'night'));
  return { camisetas: shirts, interior: shirts, calcetines: socks };
}

export function calculate(settings, pieces) {
  const counts = laundry(settings);
  const errors = [];
  let base = 0, food = 0;
  const rows = pieces.map(piece => {
    const qty = changes.includes(piece.id) ? counts?.[piece.id] ?? 0 : 1;
    const active = qty > 0 && piece.state !== 'skip';
    const unit = grams(piece.g);
    if (active && unit === null) errors.push(piece.id);
    // Décimas de gramo enteras para evitar residuos al comparar listas.
    const dg = active ? Math.round(unit * 10) * qty : 0;
    if (piece.stage) food += dg;
    else base += dg;
    return { ...piece, qty, active, weight: dg / 10 };
  });
  const selected = rows.filter(row => row.active);
  const valid = counts !== null && !errors.length;
  return {
    counts, rows, selected, errors, valid, pending: selected.filter(row => row.state === 'need'),
    base: valid ? base / 10 : null, food: valid ? food / 10 : null,
    total: valid ? (base + food) / 10 : null,
  };
}

export function comparison(previous, current) {
  if (!previous?.valid || !current.valid) return null;
  const before = new Map(previous.selected.map(item => [item.id, item]));
  const after = new Map(current.selected.map(item => [item.id, item]));
  const differences = [];
  for (const id of new Set([...before.keys(), ...after.keys()])) {
    const a = before.get(id), b = after.get(id);
    const delta = Math.round(((b?.weight || 0) - (a?.weight || 0)) * 10) / 10;
    if (delta) differences.push({ name: (b || a).name, delta });
  }
  return {
    delta: Math.round((current.total - previous.total) * 10) / 10,
    differences: differences.sort((a, b) => Math.abs(b.delta) - Math.abs(a.delta)),
  };
}

function laundryPlan({ days, wash, dry }) {
  if (+days === 1) return '1 día a pie';
  const trip = +days + ' días a pie · ';
  if (wash === 'never') return trip + 'Sin colada';
  const schedule = { 1: 'cada tarde', 2: 'cada dos días', 3: 'cada tres días' };
  const time = {
    night: 'Secado en una noche',
    socks: 'Los calcetines tardan dos noches en secarse',
    two: 'Secado en dos noches',
  };
  return trip + 'Colada ' + schedule[wash] + ' · ' + time[dry];
}

export function checklist(settings, result) {
  if (!result.valid || !result.selected.length) return '';
  const name = item => {
    const model = modelFor(item);
    return item.name + (model ? ' · ' + pieceName(model) : '');
  };
  const row = item => {
    const units = item.qty > 1 ? item.qty + ' × ' + inG(grams(item.g)) + ' = ' : '';
    const status = item.state === 'need' ? ' · Me falta' : item.state === 'own' ? ' · Ya lo tengo' : '';
    return '[ ] ' + name(item) + ' · ' + units + inG(item.weight) + status;
  };
  const lines = [
    'Mi mochila · KitPeregrino',
    laundryPlan(settings),
    'Al salir · ' + inKg(result.total) + ' (equipo ' + inKg(result.base) + ', agua y comida ' + inKg(result.food) + ')',
    'No se suma la muda que llevas puesta. Revisa los pesos de ejemplo y pesa la mochila cargada.',
    '',
  ];
  for (const stage of [false, true]) {
    const section = result.selected.filter(item => Boolean(item.stage) === stage);
    if (section.length) lines.push(stage ? 'Agua y comida' : 'Equipo', ...section.map(row), '');
  }
  if (result.pending.length) lines.push('Pendiente de conseguir · ya incluido en el peso',
    ...result.pending.map(item => '– ' + name(item) + (item.qty > 1 ? ' × ' + item.qty : '')), '');
  lines.push('Comprueba la documentación, el agua, la comida, la protección y tu medicación si la necesitas.',
    'https://kitperegrino.com/calculadora-peso-mochila/');
  return lines.join('\n');
}

// El formato de guardado admite solo campos de la lista. Ninguna referencia corporal.
export function encode({ days, wash, dry }, pieces) {
  return JSON.stringify({
    version: 2, days, wash, dry,
    items: pieces.map(item => ({
      ...(item.custom ? { custom: true, name: label(item.name), stage: !!item.stage } : { id: item.id }),
      ...(kitOption(item) ? { variant: item.variant } : {}),
      // Algunas filas están desactivadas por los días de viaje o porque no se llevan.
      // Si no se conoce su peso, al reactivarlas habrá que pesarlas.
      g: String(grams(item.g) ?? ''), state: item.state,
    })),
  });
}

// V1 guardaba el peso conjunto de dos recambios. Se conserva ese total, también si era impar.
export function decode(text, template) {
  let saved;
  try { saved = JSON.parse(text); } catch { return null; }
  if (!Array.isArray(saved?.items) || !saved.items.length) return null;
  const legacy = saved.version === undefined;
  if (!legacy && saved.version !== 2) return null;
  const settings = legacy ? { ...initial, dry: 'two' } :
    { days: saved.days, wash: saved.wash, dry: saved.dry };
  const counts = laundry(settings);
  if (!counts || typeof settings.days !== 'string') return null;
  const pieces = template.map(item => ({ ...item, state: 'skip' }));
  const known = new Map(pieces.map(item => [item.id, item]));
  const seen = new Set();
  for (const old of saved.items) {
    if (!old || (legacy && typeof old.on !== 'boolean')) return null;
    const state = legacy ? (old.on ? 'pack' : 'skip') : old.state;
    if (typeof state !== 'string' || !Object.hasOwn(states, state)) return null;
    const total = grams(old.g);
    const g = total !== null && legacy && !old.custom && changes.includes(old.id) ? total / 2 : total;
    // Las filas excluidas pueden conservar sus pesos de ejemplo.
    if (grams(g) === null && state !== 'skip' && (old.custom || counts[old.id] !== 0)) return null;
    if (old.custom === true) {
      const name = label(old.name);
      if (!name || pieces.length - template.length >= maxExtras) return null;
      pieces.push({ custom: true, name, stage: old.stage === true, state, g: String(g ?? '') });
    } else {
      const row = known.get(old.id);
      if (!row || seen.has(old.id)) return null;
      seen.add(old.id);
      row.state = state;
      row.g = String(grams(g) ?? '');
      if (!legacy && kitOption({ ...row, variant: old.variant })) row.variant = old.variant;
    }
  }
  return { legacy, settings, pieces };
}
