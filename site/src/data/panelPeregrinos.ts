// Datos públicos del panel de la Oficina del Peregrino. Vista «Tabla», un año a la vez.
// Conservar la consulta histórica de estadisticas.ts para la serie anterior a 2025.
// Columnas de los desgloses: etiqueta, 2025 completo, 2026 hasta el corte (incluido).
export const fuente = 'https://oficinadelperegrino.com/estadisticas-nueva/';
export const consulta = '2026-12-15';
export const corte = '2026-12-14';
export const totales = [530715, 572869] as const;

export const meses = [
  ["Enero", 2907, 2485],
  ["Febrero", 3537, 3523],
  ["Marzo", 14068, 17823],
  ["Abril", 54642, 56217],
  ["Mayo", 78648, 80044],
  ["Junio", 74043, 79399],
  ["Julio", 67013, 71541],
  ["Agosto", 77095, 84793],
  ["Septiembre", 81531, 91127],
  ["Octubre", 62856, 72122],
  ["Noviembre", 11072, 11653],
  ["Diciembre", 3303, 2142],
] as const;

export const caminos = [
  ["Camino Francés", 241994, 246494],
  ["Camino Portugués", 100803, 114867],
  ["Camino Portugués por la Costa", 89503, 111483],
  ["Camino Inglés", 30200, 31831],
  ["Camino Primitivo", 27866, 25772],
  ["Camino del Norte", 21481, 21184],
  ["Vía de la Plata", 8833, 9391],
  ["Camino de Invierno", 2758, 3044],
  ["Muxía - Finisterre", 2381, 2684],
] as const;
// La tabla de caminos no incluye todos los registros del contador general.
export const subtotalCaminos = [530711, 572839] as const;

export const salidas = [
  ["Sarria", 161920, 168146],
  ["Tui", 41643, 46617],
  ["Ferrol", 28882, 30823],
  ["S. Jean P. Port", 30336, 30278],
  ["Oporto", 26483, 30183],
  ["Oporto Costa", 25087, 29131],
] as const;
export const subtotalSalidas = [530711, 572835] as const;

export const medios = [
  ["A Pie", 491886, 524997],
  ["Bicicleta", 21042, 20558],
  ["Desconocido", 16497, 25933],
  ["A Caballo", 723, 826],
  ["Vela", 310, 368],
  ["Silla de Ruedas", 257, 187],
] as const;

export const nacionalidad = [
  ["Español", 228109, 220024],
  ["Extranjero", 302606, 352845],
] as const;

// Principales países del último año completo, excluida España.
export const paises2025 = [
  ["Estados Unidos", 43937],
  ["Italia", 26624],
  ["Alemania", 24332],
  ["Portugal", 22813],
  ["Reino Unido", 14637],
  ["México", 12086],
  ["Irlanda", 10790],
  ["Francia", 9999],
  ["Australia", 9407],
  ["Canadá", 8841],
] as const;

export const paises2026 = [
  ["Estados Unidos", 51847],
  ["Italia", 44391],
  ["Portugal", 24648],
  ["Alemania", 24545],
  ["Reino Unido", 15451],
  ["México", 14237],
  ["Polonia", 10651],
  ["Irlanda", 10650],
  ["Francia", 10516],
  ["Canadá", 9704],
] as const;
export const paisSinDato2026 = 13118;

export const sexo = [
  ["Mujer", 284839, 310741],
  ["Hombre", 245876, 262128],
] as const;

export const edades = [
  ["Menor de 18", 49398, 57620],
  ["Entre 18 y 45", 215235, 233747],
  ["Entre 46 y 65", 205695, 215883],
  ["Mayor a 65", 60387, 65619],
] as const;

export const motivos = [
  ["Religioso", 233002, 253351],
  ["Otros", 169051, 175280],
  ["No Religioso", 97787, 103082],
  ["Desconocido", 30875, 41156],
] as const;
