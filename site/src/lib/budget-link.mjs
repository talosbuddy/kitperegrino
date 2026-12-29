import { budgetSelection } from './kit.mjs';

export function walkingRoute(hash) {
  if (hash === '#seis-etapas-sarria') return 'fr-sarria';
  if (hash === '#seis-etapas-tui') return 'pt-tui';
  return null;
}

export function travelPreset(hash) {
  if (hash === '#calcular-en-bici') return { route: 'manual', mode: 'bici', pace: 'km' };
  const route = walkingRoute(hash);
  return route ? { route, mode: 'pie', pace: 'dias', days: '6' } : null;
}

// Los enlaces internos del formulario también cambian el fragmento.
// Solo otra selección válida debe sustituir los importes de equipo.
export function applyBudgetLink(hash, field, show) {
  const { kit, unpriced } = budgetSelection(hash);
  if (!kit && !unpriced) return null;
  const splitGear = Boolean(kit && unpriced);
  field('equipo').value = kit ? (kit.cents / 100).toFixed(2).replace('.', ',') : '';
  field('equipo').placeholder = unpriced ? '' : '0';
  field('resto').value = '';
  field('resto-wrap').hidden = !splitGear;
  field('edit-wrap').hidden = !kit;
  field('edit-kit').hash = kit?.fragment ?? '#kit';
  field('review').hash = splitGear ? '#pc-resto' : '#pc-equipo';
  show('review', splitGear ? 'Completar el resto del equipo' : kit ? 'Revisar el importe' : 'Anotar el importe');
  show('edit-kit', splitGear ? 'Volver al kit de referencia' : 'Volver al kit');
  show('equipo-label', splitGear ? 'Modelos del kit (€)' : 'Equipo que te falta (€)');
  show('equipo-help', splitGear ? 'Revisa el importe de los modelos que elegiste en «Mi mochila».'
    : unpriced ? 'Suma las piezas que te faltan y el envío. Si te las prestan o ya las tienes, escribe 0.'
    : 'Suma una vez las compras pendientes y los gastos de envío. En blanco cuenta como 0 €.');
  if (!kit) show('kit-note', 'Tienes piezas pendientes en «Mi mochila».');
  field('from-kit').hidden = false;
  return { kit, unpriced, splitGear };
}
