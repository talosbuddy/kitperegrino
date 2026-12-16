import { outcome } from '../lib/activity.mjs';
import {
  calculate, changes, checklist, comparison, decode, encode, grams, inG, inKg,
  initial, label, maxExtras, reference, states,
} from '../lib/pack.mjs';
import { kit } from '../data/kit.mjs';
import { applyKit, budgetFragment, modelFor, pieceName, price, pricedNeeds, readSelection, weight } from '../lib/kit.mjs';

const key = 'kp-peso-mochila-v2';
const legacyKey = 'kp-peso-mochila-v1';
const field = id => document.getElementById('kp-' + id);
const form = field('calc');
const pieces = () => [...form.querySelectorAll('.piece')];
const custom = field('custom');
const invalidGrams = 'Escribe de 0,1 a 20 000 g, con un decimal como máximo y sin separar los miles.';
let nextId = 0;
let snapshot = null;
let dirty = false;
let result, settings;

function write(element, value) {
  if (element.textContent !== value) element.textContent = value;
}

function mark(input, error) {
  if (error) input.setAttribute('aria-invalid', 'true');
  else input.removeAttribute('aria-invalid');
}

function readRow(row) {
  return {
    id: row.dataset.id, variant: row.dataset.variant,
    name: row.querySelector('.item-name').textContent,
    stage: row.dataset.stage === '1', custom: row.parentElement === custom,
    state: row.querySelector('select').value, g: row.querySelector('input').value,
  };
}

const original = pieces().map(readRow);

function showRow(row, item) {
  const count = row.querySelector('.count');
  let detail = item.custom ? (item.stage ? 'Agua y comida' : 'Equipo') : '';
  if (changes.includes(item.id)) {
    if (!result.counts) detail = 'Revisa los días a pie';
    else if (!item.qty) detail = 'Sin recambios para un día';
    else if (!item.active) detail = 'Fuera de la suma';
    else detail = item.qty + ' × ' + (grams(item.g) === null ? '—' : inG(grams(item.g)) + ' = ' + inG(item.weight));
  }
  const model = modelFor(item);
  write(count, model ? pieceName(model) : detail);
  const input = row.querySelector('input');
  const error = row.querySelector('.error');
  const broken = result.errors.includes(item.id);
  if (!error.id) {
    error.id = input.id + '-error';
    input.setAttribute('aria-describedby', error.id);
  }
  write(error, broken ? invalidGrams : '');
  error.hidden = !broken;
  mark(input, broken);
  row.querySelector('select').disabled = !!result.counts && !item.qty;
  input.disabled = !item.active && !!result.counts;
  const guide = row.querySelector('.advice');
  if (guide) guide.hidden = !item.active || item.state !== 'need';
}

function showLaundry() {
  const c = result.counts;
  field('days-error').hidden = !!c;
  mark(field('days'), !c);
  const single = Number(settings.days) === 1;
  field('wash').disabled = single;
  field('dry').disabled = single || settings.wash === 'never';
  const n = (value, one, many) => value + ' ' + (value === 1 ? one : many);
  const message = !c ? 'Indica cuántos días vas a caminar.' : single
    ? 'El ejemplo de un día solo cuenta el juego que llevas puesto.'
    : n(c.camisetas, 'camiseta', 'camisetas') + ', ' + n(c.interior, 'muda de ropa interior', 'mudas de ropa interior') +
      ' y ' + n(c.calcetines, 'par de calcetines', 'pares de calcetines') + '.';
  write(field('laundry'), message);
  const excluded = result.rows.some(item => changes.includes(item.id) && item.state === 'skip');
  const note = single ? 'Añade aparte el recambio que quieras llevar.' :
    'Ya llevas un juego puesto.' + (excluded ? ' Alguna de estas prendas está fuera de la suma por tu elección.' : '');
  write(field('laundry-note'), c ? note : '');
}

function showReference() {
  const ref = reference(field('bw').value);
  mark(field('bw'), Number.isNaN(ref));
  field('bw-error').hidden = !Number.isNaN(ref);
  write(field('ref'), ref ? 'Referencia orientativa de ' + inKg(ref) +
    (result.valid ? ' para una carga de ' + inKg(result.total) : '') +
    '. No reduzcas el agua ni el equipo necesario para alcanzarla.' : '');
}

function listEntry(container, value) {
  const li = document.createElement('li');
  li.append(value);
  container.append(li);
  return li;
}

function showComparison() {
  const before = snapshot?.example
    ? calculate({ ...settings, dry: 'night' }, result.rows)
    : snapshot;
  const diff = comparison(before, result);
  field('diff').hidden = !diff;
  field('unpin').hidden = !snapshot;
  write(field('pin'), snapshot?.example ? 'Fijar esta carga' : snapshot ? 'Usar la carga actual' : 'Comparar con esta carga');
  if (!diff) return;
  const gap = diff.delta === 0 ? 'Mismo peso' : inG(Math.abs(diff.delta)) + (diff.delta > 0 ? ' más' : ' menos');
  const note = snapshot.example
    ? (diff.delta ? gap + ' que si todo se secara en una noche (' + inKg(before.total) + '). Comparamos con las mismas prendas y pesos.'
      : 'Con esta lista llevas el mismo peso que si todo se secara en una noche.')
    : diff.differences.length ? gap + ' frente a ' + inKg(before.total) + '.'
    : 'Has fijado ' + inKg(before.total) + '. Cambia la colada, los gramos o el equipo para ver la diferencia.';
  write(field('gap'), note);
  const list = field('changes');
  list.replaceChildren();
  for (const change of diff.differences.slice(0, 3)) {
    listEntry(list, change.name + ' · ' + (change.delta > 0 ? '+' : '−') + inG(Math.abs(change.delta)));
  }
  const others = diff.differences.length - 3;
  if (others > 0) listEntry(list, others === 1 ? 'Y un cambio más.' : 'Y ' + others + ' cambios más.');
}

function showNeeds() {
  const pending = result.pending;
  const list = field('needs');
  list.hidden = !pending.length;
  list.replaceChildren();
  write(field('remaining'), pending.length ? 'Lo que te falta ya cuenta en el peso. Antes de comprar, mira si te lo pueden prestar.'
    : 'Si te falta algo, marca «Me falta» en la lista. Revisa primero si te lo pueden prestar.');
  const shopping = pricedNeeds(result.rows);
  field('store').hidden = !shopping;
  field('basket').hidden = !pending.length || !result.valid;
  const link = field('budget');
  link.hash = budgetFragment(shopping, pending.length);
  if (pending.length && result.valid) {
    const action = shopping ? 'Pasar ' + price(shopping.cents) + ' al presupuesto'
      : 'Añadir el coste al presupuesto';
    write(link, action + ' ↗');
    link.setAttribute('aria-label', action + ' (abre otra pestaña)');
    const n = shopping?.needed ?? 0;
    const priced = n === 1 ? 'Incluye un modelo con precio.' : 'Incluye ' + n + ' modelos con precio.';
    write(field('priced'), n
      ? priced + (n < pending.length ? ' Añade a mano lo que falta en «Resto del equipo».' : '')
      : 'Calcula lo que vas a gastar en estas piezas. Podrás escribir el importe en la otra pestaña.');
  }
  for (const item of pending) {
    const link = document.getElementById('c-' + item.id).closest('.piece').querySelector('.advice');
    const model = modelFor(item);
    const piece = kit.find(part => part.id === item.id);
    const line = document.createElement('span');
    line.className = 'need-line';
    line.textContent = model ? piece.title : (item.qty > 1 ? item.qty + ' × ' : '') + item.name;
    const entry = listEntry(list, line);
    if (model) {
      const amount = document.createElement('strong');
      amount.textContent = price(model.cents);
      line.append(amount);
      const option = document.createElement('span');
      option.className = 'option';
      option.textContent = pieceName(model) + ' · ' + weight(model.grams);
      entry.append(option);
    }
    const actions = document.createElement('span');
    actions.className = 'need-links';
    if (link) {
      const advice = link.cloneNode(true);
      advice.hidden = false;
      actions.append(advice);
    }
    if (piece) {
      const choice = document.createElement('a');
      choice.target = '_blank';
      choice.rel = 'noopener noreferrer';
      choice.href = model ? model.url : '/#kit-' + item.id;
      const name = model ? 'Ver en Decathlon' : 'Comparar en el kit';
      const detail = model ? piece.title + ', ' + pieceName(model) + ', ' + price(model.cents) : item.name;
      choice.setAttribute('aria-label', name + ' · ' + detail + ' (abre otra pestaña)');
      const arrow = document.createElement('span');
      arrow.setAttribute('aria-hidden', 'true');
      arrow.textContent = '↗';
      choice.append(name, arrow);
      actions.append(choice);
    }
    if (actions.children.length) entry.append(actions);
  }
}

function render() {
  const rows = pieces();
  settings = { days: field('days').value.trim(), wash: field('wash').value, dry: field('dry').value };
  result = calculate(settings, rows.map(readRow));
  showLaundry();
  rows.forEach((row, i) => showRow(row, result.rows[i]));
  for (const group of form.querySelectorAll('.pieces')) {
    const items = result.rows.filter(item => group.contains(document.getElementById('c-' + item.id)));
    const invalid = items.some(item => result.errors.includes(item.id) || !result.counts && changes.includes(item.id));
    write(group.querySelector('.subtotal-link'), result.valid ? 'Ver carga total · ' + inKg(result.total) + ' ↑' : 'Revisar el total ↑');
    write(group.querySelector('.subtotal'), invalid ? 'Revisar' : inG(items.reduce((sum, item) => sum + item.weight, 0)));
  }
  const { valid, total, base, food } = result;
  const draft = field('new-g').value.trim() || field('new-name').value.trim();
  const ready = valid && result.selected.length > 0;
  write(field('total'), valid ? inKg(total) : 'Sin total');
  write(field('base'), valid ? inKg(base) : '—');
  write(field('stage'), valid ? inKg(food) : '—');
  field('bar').parentElement.hidden = !total;
  field('bar').style.width = total ? (100 * base / total) + '%' : '0';
  const noWater = !result.selected.some(item => item.id === 'agua');
  const caution = !valid ? 'Revisa los campos marcados antes de usar el total.' :
    !ready ? 'La lista está vacía.' : noWater ? 'Has quitado el agua del ejemplo. Comprueba que has contado toda la que necesitas.' :
    'Sustituye los pesos de ejemplo por los de tu equipo.';
  write(field('caution'), caution);
  field('problems').hidden = valid;
  const cover = result.selected.find(item => item.id === 'funda');
  const poncho = result.pending.find(item => item.id === 'chubasquero' && modelFor(item));
  const rain = field('rain');
  rain.hidden = !valid || !cover || !poncho || !result.selected.some(item => item.id === 'mochila');
  if (!rain.hidden) {
    write(field('rain-check'), 'La funda suma ' + inG(cover.weight) + '. Prueba si el poncho cubre la mochila llena antes de decidir si necesitas las dos piezas.');
  }
  write(field('overview'), ready ? inKg(total) + ' al salir' : caution);
  showReference();
  showComparison();
  showNeeds();
  field('pin').disabled = !ready || !!draft;
  for (const id of ['save', 'file', 'print']) field(id).disabled = !ready || !!draft;
  write(field('export'), draft ? 'Añade el artículo que empezaste a escribir o vacía sus dos campos para continuar.' :
    !ready ? 'Revisa la lista antes de guardarla, descargarla o imprimirla.' : '');
  write(field('sheet'), ready && !draft ? checklist(settings, result) : '');
}

function addRow({ name, state, stage, g }) {
  // La plantilla ya tiene las opciones y etiquetas accesibles. Nunca insertamos HTML del visitante.
  const row = form.querySelector('.pieces .piece').cloneNode(true);
  row.querySelector('.advice')?.remove();
  row.dataset.id = 'extra-' + (++nextId);
  row.dataset.stage = stage ? '1' : '0';
  write(row.querySelector('.item-name'), name);
  const select = row.querySelector('select');
  select.id = 'c-' + row.dataset.id;
  select.setAttribute('aria-label', 'Estado de ' + name);
  select.value = state;
  const input = row.querySelector('input');
  input.id = 'g-' + row.dataset.id;
  input.value = g;
  row.querySelector('.error').removeAttribute('id');
  write(row.querySelector('.sr'), 'Gramos de ' + name);
  const remove = document.createElement('button');
  remove.type = 'button';
  remove.className = 'delete plain';
  remove.setAttribute('aria-label', 'Quitar ' + name);
  remove.textContent = 'Quitar';
  row.append(remove);
  custom.append(row);
}

function clearAdd() {
  field('new-name').value = field('new-g').value = '';
  field('new-stage').checked = false;
  field('item-error').hidden = true;
  mark(field('new-name'), false);
  mark(field('new-g'), false);
}

function addItem() {
  const name = label(field('new-name').value);
  const g = grams(field('new-g').value);
  const full = custom.children.length >= maxExtras;
  const message = full ? 'Ya hay ' + maxExtras + ' artículos propios. Quita uno antes de añadir otro.' :
    !name ? 'Escribe qué quieres añadir.' : !g ? invalidGrams : '';
  mark(field('new-name'), !name);
  mark(field('new-g'), !g);
  field('item-error').hidden = !message;
  write(field('item-error'), message);
  if (!message) {
    addRow({ name, state: 'pack', stage: field('new-stage').checked, g: String(g).replace('.', ',') });
    clearAdd();
    changed();
    outcome(document, 'pack_add');
    write(field('added'), 'Has añadido ' + name + ' · ' + inG(g) + '.');
  }
  field(!name || message === '' || full ? 'new-name' : 'new-g').focus();
}

function replaceList({ pieces: items, settings: plan }) {
  custom.replaceChildren();
  clearAdd();
  field('from-kit').hidden = true;
  snapshot = null;
  field('bw').value = '';
  for (const id of ['days', 'wash', 'dry']) field(id).value = plan[id];
  for (const item of items) {
    if (item.custom) addRow(item);
    else {
      const control = document.getElementById('c-' + item.id);
      control.value = item.state;
      const row = control.closest('.piece');
      if (item.variant) row.dataset.variant = item.variant;
      else delete row.dataset.variant;
      document.getElementById('g-' + item.id).value = String(item.g).replace('.', ',');
    }
  }
  write(field('added'), '');
  dirty = false;
  render();
}

let pending = null;
function confirmAction(id, message, action) {
  pending = { id, action };
  write(field('confirm-msg'), message);
  field('confirm').hidden = false;
  field('no').focus();
}

function closeConfirm(focus) {
  if (!pending) return;
  const id = pending.id;
  pending = null;
  field('confirm').hidden = true;
  if (focus) field(id).focus();
}

function changed() {
  closeConfirm(false);
  dirty = true;
  write(field('message'), '');
  write(field('added'), '');
  render();
}

function message(text) {
  write(field('message'), text);
}

function save() {
  try {
    localStorage.setItem(key, encode(settings, result.rows));
    dirty = false;
    outcome(document, 'pack_save');
    message('Lista guardada en este navegador. El peso corporal no se guarda.');
  } catch {
    message('El navegador no ha podido guardar la lista. Puedes descargarla en un archivo de texto.');
  }
}

function load() {
  try {
    const current = localStorage.getItem(key);
    const raw = current ?? localStorage.getItem(legacyKey);
    if (raw === null) return message('No hay ninguna lista guardada en este navegador.');
    const saved = decode(raw, original);
    if (!saved) return message('No se puede leer esta copia. Tu lista en pantalla sigue igual.');
    replaceList(saved);
    outcome(document, 'pack_load');
    message(saved.legacy
      ? 'Lista antigua recuperada. Se mantiene el peso conjunto de los dos recambios. Revisa la colada, los envases y los días. La copia antigua puede contener tu peso corporal hasta que la borres.'
      : 'Lista recuperada. Ya puedes revisar el equipo y los pesos.');
  } catch {
    message('El navegador no permite recuperar la lista. Puedes seguir haciendo las cuentas aquí.');
  }
}

function forget() {
  try {
    localStorage.removeItem(key);
    localStorage.removeItem(legacyKey);
    message('Se han borrado las copias de este navegador. La lista en pantalla sigue igual.');
  } catch {
    message('No se han podido borrar todas las copias. Revisa los permisos de almacenamiento del navegador.');
  }
}

function file() {
  const content = field('sheet').textContent;
  if (!content) return;
  try {
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'mi-mochila-kitperegrino.txt';
    document.body.append(a);
    a.click();
    a.remove();
    outcome(document, 'pack_file');
    window.setTimeout(() => URL.revokeObjectURL(url), 30000);
    write(field('export'), 'Si el archivo no aparece en tus descargas, prueba a imprimir la lista.');
  } catch {
    write(field('export'), 'No se ha podido crear el archivo. Prueba a imprimir la lista.');
  }
}

form.addEventListener('submit', event => event.preventDefault());
form.addEventListener('keydown', event => {
  if (event.key === 'Enter' && event.target.matches('#kp-new-name, #kp-new-g') && !event.isComposing) {
    event.preventDefault();
    addItem();
  }
  if (event.key === 'Escape' && pending) closeConfirm(true);
});

form.addEventListener('input', event => {
  if (event.target === field('bw')) return showReference();
  const part = event.target.closest('.piece');
  // El precio sigue disponible al deshacer un cambio de estado en esta visita.
  // Un peso propio sí desvincula el modelo, aunque coincida después con el de la ficha.
  if (part?.dataset.variant && event.target.matches('.grams input')) delete part.dataset.variant;
  if (event.target.id.startsWith('kp-new-')) {
    field('item-error').hidden = true;
    mark(field('new-name'), false);
    mark(field('new-g'), false);
  }
  changed();
});
form.addEventListener('click', event => {
  const action = event.target.closest('button');
  if (!action) return;
  if (action.classList.contains('delete')) {
    const row = action.closest('.piece');
    const name = row.querySelector('.item-name').textContent;
    row.remove();
    changed();
    field('new-name').focus();
    write(field('added'), 'Has quitado ' + name + ' de la lista.');
    return;
  }
  if (action === field('yes') || action === field('no')) {
    const fn = pending?.action;
    closeConfirm(true);
    if (action === field('yes') && fn) fn();
    return;
  }
  closeConfirm(false);
  switch (action.id) {
    case 'kp-add-btn': addItem(); break;
    case 'kp-find-cover': {
      const control = document.getElementById('c-funda');
      control.closest('details').open = true;
      control.focus();
      break;
    }
    case 'kp-pin':
      snapshot = result;
      showComparison();
      outcome(document, 'pack_compare');
      break;
    case 'kp-unpin': snapshot = null; showComparison(); field('pin').focus(); break;
    case 'kp-file': file(); break;
    case 'kp-print': window.print(); outcome(document, 'pack_print'); break;
    case 'kp-save':
      try {
        if (localStorage.getItem(key) !== null) confirmAction('save', '¿Sustituir la lista que guardaste en este navegador?', save);
        else save();
      } catch {
        message('Este navegador no permite guardar la lista. Puedes descargarla.');
      }
      break;
    case 'kp-load':
      if (dirty) confirmAction('load', 'Al recuperar la copia perderás los cambios que no hayas guardado. ¿Continuar?', load);
      else load();
      break;
    case 'kp-forget':
      confirmAction('forget', '¿Borrar la lista guardada y cualquier copia anterior de la calculadora en este navegador? Mantendrás la lista que ves ahora.', forget);
      break;
    case 'kp-reset':
      confirmAction('reset', '¿Volver al ejemplo de siete días? Perderás los cambios sin guardar. La copia guardada se conserva.', () => {
        replaceList({ pieces: original, settings: initial });
        message('Vuelves al ejemplo de una semana con lavado diario.');
      });
  }
});
field('problems').addEventListener('click', event => {
  event.preventDefault();
  const invalid = form.querySelector('.trip [aria-invalid=true], .piece [aria-invalid=true]');
  if (invalid) {
    const group = invalid.closest('details');
    if (group) group.open = true;
    invalid.focus();
  }
});

for (const el of form.querySelectorAll('[disabled]')) el.disabled = false;
const plan = readSelection(window.location.hash);
if (plan) {
  replaceList({ pieces: applyKit(original, plan), settings: initial });
  field('from-kit').hidden = false;
  write(field('kit-note'), plan.count
    ? 'Has empezado con ' + weight(plan.grams) + ' del kit. Cada pieza sustituye a la del ejemplo. Ajusta los gramos de lo que ya tienes.'
    : 'Has dejado fuera del ejemplo las cuatro piezas del kit. Revisa si necesitas sustituirlas.');
  field('edit-kit').hash = plan.fragment;
  document.getElementById('calculadora').scrollIntoView({ behavior: 'instant', block: 'start' });
} else {
  // Cada guía abre una comparación en una lista nueva y deja intacta la copia guardada.
  const hash = window.location.hash;
  if (hash === '#secado-lento' || hash === '#calcetines-humedos') {
    snapshot = { example: true };
    field('dry').value = hash === '#secado-lento' ? 'two' : 'socks';
  }
  render();
}
