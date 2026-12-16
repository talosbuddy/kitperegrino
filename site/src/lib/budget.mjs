// Distances in hundredths of a kilometre and costs in cents keep integer
// boundaries stable. Blank, malformed and explicit zero have different meanings.
const hundredths = value => Math.round(value * 100);
const nonNegative = n => Number.isFinite(n) && n >= 0 && n < 1_000_000;
const dayCount = n => nonNegative(n) && Number.isInteger(n);

export function num(value) {
  const text = String(value ?? '').trim();
  if (!text) return null;
  if (!/^(?:\d{1,6}(?:[.,]\d{1,2})?|[.,]\d{1,2})$/.test(text)) return NaN;
  return Number(text.replace(',', '.'));
}

// Los modelos seleccionados y las demás compras se suman una sola vez, en céntimos.
export function equipmentCost(models, rest) {
  if (models == null && rest == null) return null;
  const values = [models ?? 0, rest ?? 0];
  if (!values.every(nonNegative)) return NaN;
  const sum = (hundredths(values[0]) + hundredths(values[1])) / 100;
  return nonNegative(sum) ? sum : NaN;
}

export function stages(km, mode, kmDay, days) {
  if (!nonNegative(km) || hundredths(km) === 0) return null;
  if (mode === 'dias') {
    if (!dayCount(days) || days === 0) return null;
    return { etapas: days, media: km / days, ultima: null };
  }
  if (mode !== 'km' || !nonNegative(kmDay) || hundredths(kmDay) === 0) return null;
  const distance = hundredths(km);
  const pace = hundredths(kmDay);
  const etapas = Math.ceil(distance / pace);
  if (!dayCount(etapas)) return null;
  const rest = distance % pace;
  return { etapas, media: km / etapas, ultima: etapas > 1 && rest ? rest / 100 : null };
}

export function budget(lodging, food, other, days, extra, once, stagesCount, nights = null, gear = null) {
  if (!dayCount(days) || days === 0 || !dayCount(extra ?? 0)) return null;
  if (stagesCount != null && (!dayCount(stagesCount) || stagesCount === 0)) return null;
  if (nights != null && !dayCount(nights)) return null;
  if ([lodging, food, other, once, gear].every(n => n == null)) return null;
  const costs = [lodging, food, other, once, gear].map(n => n ?? 0);
  if (!costs.every(nonNegative)) return null;
  const [bed, meals, rest, fixed, equipment] = costs.map(hundredths);
  const dailyCents = meals + rest;
  const totalDias = days + (extra ?? 0);
  const totalNoches = nights ?? totalDias;
  const totalCents = bed * totalNoches + dailyCents * totalDias + fixed + equipment;
  if (!Number.isSafeInteger(totalCents)) return null;
  return {
    porNoche: bed / 100,
    porDiaSinAlojamiento: dailyCents / 100,
    totalNoches,
    totalDias,
    total: totalCents / 100,
    porEtapa: stagesCount ? totalCents / 100 / stagesCount : null,
    partial: (lodging == null && totalNoches > 0) || food == null || other == null
  };
}

// La oferta y sus extras cubren el viaje entero, por persona. Los gastos
// diarios del cálculo por libre no se suman por segunda vez a la oferta.
export function compareQuote(base, quote, extras, gear = 0) {
  if (![quote, extras, gear].every(nonNegative) || quote === 0) return null;
  const cents = hundredths(quote) + hundredths(extras) + hundredths(gear);
  const known = base?.partial === false && Number.isFinite(base.total) &&
    base.total >= 0 && Number.isSafeInteger(hundredths(base.total));
  return { total: cents / 100, difference: known ? (cents - hundredths(base.total)) / 100 : null };
}

export function distanceNotice(km, bicycle, fromCoruna) {
  const min = bicycle ? 200 : 100;
  if (km >= min) return '';
  let text = ' Para la Compostela, esta distancia queda por debajo del mínimo general de ' + min + ' km continuos ' + (bicycle ? 'en bicicleta' : 'a pie') + '.';
  if (!bicycle && fromCoruna) text += ' Confirma con la Oficina del Peregrino si cumples las condiciones especiales de A Coruña.';
  return text;
}

export const eur = n => n.toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €';
export const kmf = n => n > 0 && n < 0.01 ? 'menos de 0,01 km'
  : n.toLocaleString('es-ES', { minimumFractionDigits: 1, maximumFractionDigits: 2 }) + ' km';
