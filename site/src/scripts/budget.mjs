import { budget, stages, distanceNotice, num, eur, kmf } from '../lib/budget.mjs';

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
  const day = type === 'days' || type === 'extra';
  let error = '';
  if (number !== null) {
    if (day && (!Number.isInteger(number) || (type === 'days' && !number))) {
      error = type === 'days' ? 'Indica al menos un día completo, sin decimales.' : 'Usa días completos o 0 si no añades ninguno.';
    } else if (!Number.isFinite(number)) {
      error = 'Revisa el importe o la distancia. Usa hasta seis cifras y dos decimales, sin signo ni separador de miles.';
    } else if (type === 'distance' && number === 0) {
      error = 'La distancia debe ser mayor que cero.';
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
  link.textContent = 'Fuente de la Xunta de Galicia';
  note.replaceChildren(route.dataset.note + ' ', link, '.');
}

function setup() {
  let manualDays = false;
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
    show('r-etapas', st ? String(st.etapas) : '—');
    show('r-media', st ? kmf(st.media) : '—');
    let routeText;
    if (st) {
      routeText = (bicycle ? 'En bici, ' : 'A pie, ') + kmf(km) + ' en ' + st.etapas +
        (st.etapas === 1 ? ' etapa' : ' etapas') + ', ' + kmf(st.media) + ' de media.';
      if (st.ultima !== null) routeText += ' A ' + kmf(perDay) + ' al día, quedarían ' + kmf(st.ultima) + ' para la última etapa.';
      routeText += distanceNotice(km, bicycle, route.value === 'in-coruna');
    } else if ([km, perDay, days].some(Number.isNaN)) routeText = 'Corrige los campos marcados en Etapas.';
    else if (!km) routeText = 'Indica la distancia del recorrido.';
    else if (perDay || days) routeText = 'Revisa la distancia y el ritmo. El número de etapas es demasiado alto.';
    else routeText = pace === 'dias' ? 'Indica los días de marcha.' : 'Indica los kilómetros por etapa.';
    show('stage-status', routeText);

    if (event?.target === tripDays) manualDays = true;
    if (!manualDays) tripDays.value = st ? String(st.etapas) : '';
    resetDays.hidden = !manualDays;
    const charges = ['aloj', 'comida', 'otros'].map(key => read(key));
    const journey = read('dviaje', 'days');
    const extra = read('dextra', 'extra');
    const once = read('puntual');
    const estimate = budget(...charges, journey, extra, once, st?.etapas);
    const missing = ['alojamiento', 'comida', 'otros gastos'].filter((_, i) => charges[i] === null);
    show('budget-label', estimate?.partial ? 'Subtotal' : 'Presupuesto total');
    show('r-total', estimate ? eur(estimate.total) : '—');
    show('r-etapa', estimate?.porEtapa != null ? eur(estimate.porEtapa) : '—');
    let summary;
    if (estimate) {
      summary = eur(estimate.diario) + ' al día × ' + estimate.totalDias + (estimate.totalDias === 1 ? ' día' : ' días');
      if (once) summary += ' + ' + eur(once) + ' de gastos puntuales';
      summary += ' = ' + eur(estimate.total) + '.';
      if (manualDays && st && journey !== st.etapas) summary += ' Has indicado días de gasto distintos de las etapas.';
      if (missing.length) {
        const list = missing.length === 1 ? missing[0] : missing.slice(0, -1).join(', ') + ' y ' + missing.at(-1);
        summary += ' Queda por indicar ' + list + '. Usa 0 si no tendrás ese gasto.';
      }
    } else if ([...charges, journey, extra, once].some(Number.isNaN)) summary = 'Corrige los campos marcados en Presupuesto.';
    else if (!journey) summary = 'Indica el ritmo o los días de viaje para calcular el presupuesto.';
    else summary = 'Introduce algún gasto para obtener un presupuesto.';
    show('status', summary);
  }

  resetDays.addEventListener('click', () => {
    manualDays = false;
    update();
    tripDays.focus();
  });
  form.addEventListener('input', update);
  form.addEventListener('submit', event => event.preventDefault());
  update();
}
if (form) setup();
