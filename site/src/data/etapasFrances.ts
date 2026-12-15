/** Tramos de la Xunta de Galicia. Consultados el 15 de diciembre de 2026. */
export const fuenteFrances = 'https://www.caminodesantiago.gal/es/planifica/las-rutas/camino-frances';
const etapa = (slug: string) => fuenteFrances + '/etapa-' + slug;
export const porSamos = { km: 25.1, src: etapa('triacastela-sarria-por-samos') };
export const etapasFrances = [
  { de: 'O Cebreiro', a: 'Triacastela', km: 22.2, src: etapa('o-cebreiro-triacastela') },
  { de: 'Triacastela', a: 'Sarria (por San Xil)', km: 17.9, src: etapa('triacastela-sarria-por-san-xil') },
  { de: 'Sarria', a: 'Portomarín', km: 22.0, src: etapa('sarria-portomarin') },
  { de: 'Portomarín', a: 'Palas de Rei', km: 25.1, src: etapa('portomarin-palas-de-rei') },
  { de: 'Palas de Rei', a: 'Melide', km: 14.6, src: etapa('palas-de-rei-melide') },
  { de: 'Melide', a: 'Arzúa', km: 14.5, src: etapa('melide-arzua') },
  { de: 'Arzúa', a: 'Arca (O Pino)', km: 18.4, src: etapa('arzua-arca') },
  { de: 'Arca (O Pino)', a: 'Santiago de Compostela', km: 20.2, src: etapa('arca-santiago-de-compostela') },
];

export const desdeSarria = etapasFrances.slice(2);
export const sarriaKm = Math.round(desdeSarria.reduce((s, e) => s + e.km, 0) * 10) / 10;
export const cebreiroSanXil = Math.round(etapasFrances.reduce((s, e) => s + e.km, 0) * 10) / 10;
export const cebreiroSamos = Math.round((cebreiroSanXil - etapasFrances[1].km + porSamos.km) * 10) / 10;
