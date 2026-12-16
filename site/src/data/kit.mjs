// Muestra editorial española. Revisar la ficha y la variante antes de actualizar la fecha.
// Cada enlace es directo y sin comisión. Los importes de referencia van en céntimos.
export const checked = '2026-12-16';
export const checkedLabel = new Date(checked + 'T12:00Z').toLocaleDateString('es-ES', {
  dateStyle: 'medium', timeZone: 'UTC',
});
export const kit = [
  {
    id: 'mochila', title: 'Mochila de 35 L', guide: '/ajustar-mochila-camino/',
    advice: 'Pruébala con carga. Si el cinturón se te sube al andar, prueba otro largo de espalda.',
    options: [
      { key: 'mh100', model: 'Quechua MH100', grams: 960, cents: 3499,
        url: 'https://www.decathlon.es/es/p/mochila-de-montana-y-trekking-35-l-quechua-mh100/331005/c382m8786727' },
    ],
  },
  {
    id: 'chubasquero', title: 'Poncho de lluvia', guide: '/poncho-o-chubasquero-camino/',
    advice: 'Cubre mochilas de hasta 60 L. Si el viento levanta los bajos, compara con una chaqueta y una funda.',
    options: [
      { key: 'sm', label: 'S/M', height: '157–173 cm', model: 'MT500 de 60 L', grams: 340, cents: 2499,
        url: 'https://www.decathlon.es/es/p/poncho-impermeable-de-montana-y-trekking-60l-forclaz-mt500/324443/c382m8586260' },
      { key: 'lxl', label: 'L/XL', height: '174–190 cm', model: 'MT500 de 60 L', grams: 380, cents: 2499,
        url: 'https://www.decathlon.es/es/p/poncho-impermeable-de-montana-y-trekking-60l-forclaz-mt500/324443/c382m8586260' },
    ],
  },
  {
    id: 'saco', title: 'Saco sábana', guide: '/saco-sabana-camino-de-santiago/',
    advice: 'El algodón deja más espacio en los pies. Si la habitación es fría y no hay mantas, valora un saco de dormir.',
    options: [
      { key: 'algodon', label: 'Algodón', model: 'Quechua Comfort', grams: 500, cents: 1799,
        url: 'https://www.decathlon.es/es/p/sabana-para-saco-de-dormir-algodon-quechua-comfort/324944/c335m8584370' },
      { key: 'seda', label: 'Seda', model: 'MT500 de seda', grams: 110, cents: 4499,
        url: 'https://www.decathlon.es/es/p/sabana-saco-dormir-trekking-seda-mt500/323651/c227m8578334' },
    ],
  },
  {
    id: 'toalla', title: 'Toalla de microfibra', guide: '/kit-de-albergue/#equipo-toalla-de-microfibra',
    advice: 'Ocupa poco en la mochila. Extiende una de 60 × 80 cm en casa para ver si te basta al salir de la ducha.',
    options: [
      { key: 'm', model: 'Decathlon M · 60 × 80 cm', grams: 92, cents: 499,
        url: 'https://www.decathlon.es/es/p/toalla-microfibra-talla-m-60-x-80-cm-negro/158324/c1c108m8926371' },
    ],
  },
];
