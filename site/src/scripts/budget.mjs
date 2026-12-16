import { outcome } from '../lib/activity.mjs';
import { budget, stages, distanceNotice, num, eur, kmf } from '../lib/budget.mjs';
import { price, readSelection } from '../lib/kit.mjs';

const field = key => document.getElementById('pc-' + key);
const form = document.getElementById('kp-pc');
const radio = name => form.querySelector('input[name=pc-' + name + ']:checked')?.value;
const show = (key, text) => {
  const element = field(key);
  if (element.textContent !== text) element.textContent = text;
};

function mark(input, error) {
  const id = input.id + '-error';
  let message = document.getElementById(id);
  if (error && !message) {
    message = document.createElement('p');
    message.className = 'pc-error';
    message.id = id;
    input.insertAdjacentElement('afterend', message);
    const previous = input.getAttribute('aria-describedby');
    input.setAttribute('aria-describedby', previous ? previous + ' ' + id : id);
  }
  if (message) {
    message.textContent = error;
    message.hidden = !error;
  }
  if (error) input.setAttribute('aria-invalid', 'true');
  else input.removeAttribute('aria-invalid');
}

function read(key, type = 'money') {
  const input = field(key);
  const number = num(input.value);
  const day = type === 'days' || type === 'extra' || type === 'nights';
  let error = '';
  if (number !== null) {
    if (day && (!/^\d{1,6}$/.test(input.value.trim()) || (type === 'days' && !number))) {
      error = type === 'days' ? 'Escribe al menos 1 día, sin decimales y con un máximo de 6 cifras.'
        : type === 'nights' ? 'Escribe las noches completas, sin decimales, o 0 si no pagas alojamiento. Usa hasta 6 cifras.'
        : 'Usa días completos, hasta 6 cifras, o 0 si no necesitas días extra.';
    } else if (!Number.isFinite(number)) {
      error = type === 'distance' ? 'Escribe la distancia en km, por ejemplo 18,5. Usa hasta 6 cifras y 2 decimales.'
        : 'Escribe el importe en euros, por ejemplo 12,50. Usa hasta 6 cifras y 2 decimales, sin signo ni separador de miles.';
    } else if (type === 'distance' && number === 0) {
      error = 'Escribe una distancia mayor que 0 km.';
    }
  }
  mark(input, error);
  return error ? NaN : number;
}

function routeNote(route) {
  const note = field('ruta-note');
  note.hidden = !route.dataset.note;
  if (note.hidden) return;
  const link = document.createElement('a');
  link.href = route.dataset.source;
  link.rel = 'noopener';
  link.target = '_blank';
  link.textContent = 'Ver la ruta en la web de la Xunta';
  note.replaceChildren(route.dataset.note + ' ', link, '.');
}

function setup() {
  const kit = readSelection(window.location.hash);
  if (kit) {
    field('equipo').value = (kit.cents / 100).toFixed(2).replace('.', ',');
    field('from-kit').hidden = false;
    field('edit-kit').hash = kit.fragment;
    document.getElementById('calculadora').scrollIntoView({ behavior: 'instant', block: 'start' });
  }
  let manualDays = false;
  let complete = false;
  const route = field('ruta');
  const tripDays = field('dviaje');
  const resetDays = field('auto-days');

  function update(event) {
    const manual = route.value === 'manual';
    const bicycle = radio('modo') === 'bici';
    const pace = radio('ritmo');
    const chosen = route.selectedOptions[0];
    if (!event || event.target === route) routeNote(chosen);
    field('km-wrap').hidden = !manual;
    field('kmdia-wrap').hidden = pace !== 'km';
    field('dias-wrap').hidden = pace !== 'dias';
    const km = manual ? read('km', 'distance') : num(chosen.dataset.km);
    const perDay = pace === 'km' ? read('kmdia', 'distance') : null;
    const days = pace === 'dias' ? read('dias', 'days') : null;
    const st = stages(km, pace, perDay, days);
    const invalidStage = [km, perDay, days].some(Number.isNaN) || (!st && !!km && !!(perDay || days));
    show('r-etapas', st ? String(st.etapas) : '—');
    show('r-media', st ? kmf(st.media) : '—');
    let routeText;
    if (st) {
      routeText = (bicycle ? 'En bici, ' : 'A pie, ') + kmf(km) + ' en ' + st.etapas +
        (st.etapas === 1 ? ' etapa' : ' etapas') + ', ' + kmf(st.media) + ' de media.';
      if (st.ultima !== null) routeText += ' A ' + kmf(perDay) + ' al día, quedarían ' + kmf(st.ultima) + ' para la última etapa.';
      routeText += distanceNotice(km, bicycle, route.value === 'in-coruna');
    } else if ([km, perDay, days].some(Number.isNaN)) routeText = 'Corrige los campos marcados en el paso 1.';
    else if (!km) routeText = 'Escribe los kilómetros de tu recorrido.';
    else if (perDay || days) routeText = 'Este reparto supera las 999.999 etapas. Revisa las distancias.';
    else routeText = pace === 'dias' ? 'Indica cuántos días vas a ' + (bicycle ? 'pedalear.' : 'caminar.') : 'Escribe cuántos kilómetros harás por etapa.';
    show('stage-status', routeText);

    if (event?.target === tripDays) manualDays = true;
    if (!manualDays) tripDays.value = st ? String(st.etapas) : '';
    resetDays.hidden = !manualDays;
    const charges = ['aloj', 'comida', 'otros'].map(key => read(key));
    const journey = read('dviaje', 'days');
    const extra = read('dextra', 'extra');
    const once = read('puntual');
    const gear = read('equipo');
    if (kit) {
      const current = Number.isFinite(gear) && Math.round(gear * 100) === kit.cents;
      show('kit-note', current
        ? 'El presupuesto incluye ' + price(kit.cents) + ' del kit en «Equipo que te falta».'
        : 'Has cambiado el importe de equipo. La selección inicial sumaba ' + price(kit.cents) + '.');
    }
    const nights = read('noches', 'nights');
    const estimate = invalidStage ? null : budget(...charges, journey, extra, once, st?.etapas, nights, gear);
    field('noches').placeholder = journey && !Number.isNaN(extra) ? String(journey + (extra ?? 0)) : 'Como los días';
    complete = Boolean(estimate && !estimate.partial);
    const missing = ['alojamiento', 'comida', 'otros gastos'].filter((_, i) => charges[i] === null && (i !== 0 || nights !== 0));
    show('budget-label', estimate?.partial ? 'Subtotal' : 'Presupuesto total');
    show('r-total', estimate ? eur(estimate.total) : '—');
    show('r-etapa', estimate?.porEtapa != null && !estimate.partial ? eur(estimate.porEtapa) : '—');
    let summary;
    if (estimate) {
      summary = eur(estimate.porNoche) + ' × ' + estimate.totalNoches + (estimate.totalNoches === 1 ? ' noche' : ' noches') +
        ' + ' + eur(estimate.porDiaSinAlojamiento) + ' × ' + estimate.totalDias + (estimate.totalDias === 1 ? ' día' : ' días');
      if (gear) summary += ' + ' + eur(gear) + ' de equipo';
      if (once) summary += ' + ' + eur(once) + ' de gastos puntuales';
      summary += ' = ' + eur(estimate.total) + '.';
      if (manualDays && st && journey !== st.etapas) summary += ' El presupuesto usa los días que has escrito a mano. Puedes volver a usar las etapas calculadas.';
      if (nights !== null) summary += ' Has fijado el número de noches. Borra esa cifra si quieres que cambie con los días.';
      if (missing.length) {
        const list = missing.length === 1 ? missing[0] : missing.slice(0, -1).join(', ') + ' y ' + missing.at(-1);
        summary += ' Falta completar ' + list + '. Escribe 0 si no tendrás ese gasto.';
      }
    } else if (invalidStage) summary = 'Revisa el paso 1 antes de calcular el presupuesto.';
    else if ([...charges, journey, extra, once, nights, gear].some(Number.isNaN)) summary = 'Corrige los campos marcados en el paso 2.';
    else if (!journey) summary = manualDays ? 'Escribe los días de viaje o vuelve a usar las etapas calculadas.' : 'Rellena el paso 1 o escribe los días de viaje en el paso 2.';
    else summary = 'Escribe al menos un importe para calcular el presupuesto.';
    show('status', summary);
  }

  resetDays.addEventListener('click', () => {
    manualDays = false;
    update();
    tripDays.focus();
  });
  form.addEventListener('input', update);
  // Solo tras confirmar una edición. Un subtotal no es un presupuesto completo.
  form.addEventListener('change', () => {
    if (complete) outcome(document, 'budget_complete');
  });
  form.addEventListener('submit', event => event.preventDefault());
  update();
}
if (form) setup();
