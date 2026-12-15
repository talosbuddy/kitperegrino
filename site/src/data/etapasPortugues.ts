import type { Group } from './checklist';

/** Fichas y rutas consultadas el 15 de diciembre de 2026. */
const XUNTA = 'https://www.caminodesantiago.gal/es/planifica/las-rutas/';
export const SRC = {
  xuntaCentral: XUNTA + 'camino-portugues',
  xuntaCosta: XUNTA + 'camino-portugues-de-la-costa',
  albergues: 'https://www.caminodesantiago.gal/es/descubre/el-camino-en-la-actualidad/la-red-de-albergues-publicos',
  compostela: 'https://oficinadelperegrino.com/peregrinacion/la-compostela/',
  ptCentral: 'https://www.visitportoandnorth.travel/en/what-to-do/central-portuguese-way',
  ptCosta: 'https://www.visitportoandnorth.travel/en/what-to-do/portuguese-coastal-way',
  portaria: 'https://diariodarepublica.pt/dr/detalhe/portaria/445-2023-799214998',
  certCosta: 'https://business.turismodeportugal.pt/pt/Conhecer/programas-iniciativas/caminhos-da-fe/Paginas/certificado-caminho-portugues-santiago-caminho-costa.aspx',
  ferry: 'https://www.turismoaguarda.es/horarios-ferry/',
  cruce: 'https://www.turismoaguarda.es/como-llegar-en-barco/',
} as const;

export type Etapa = { de: string; a: string; km: number; dif?: string; dur?: string; src: string; tip: string };

/** Camino Portugués (central) en Galicia: etapas oficiales de la Xunta. Longitud publicada de la ruta: 118,8 km. */
export const XUNTA_CENTRAL_KM = 118.8;
export const etapasCentral: Etapa[] = [
  { de: 'Tui', a: 'O Porriño', km: 18.1, dif: 'Baja', dur: '3 h 35 min', src: SRC.xuntaCentral + '/etapa-tui-o-porrino', tip: 'Si vienes de Valença, cruzas el Miño por el puente internacional. Si empiezas aquí, sella en Tui antes de caminar. La Xunta clasifica el primer tramo hasta Ponte das Febres como más exigente que el conjunto de la etapa.' },
  { de: 'O Porriño', a: 'Redondela', km: 16.4, dif: 'Baja', dur: '3 h 10 min', src: SRC.xuntaCentral + '/etapa-o-porrino-redondela', tip: 'Es la jornada más corta de las seis. Sigue la señalización al salir de O Porriño y extrema la atención cerca de la N-550.' },
  { de: 'Redondela', a: 'Pontevedra', km: 18.2, dif: 'Media', dur: '4 h 35 min', src: SRC.xuntaCentral + '/etapa-redondela-pontevedra', tip: 'En Redondela se juntan la ruta central y la Costa. Si vas en grupo, acordad dónde reuniros antes de salir hacia Ponte Sampaio.' },
  { de: 'Pontevedra', a: 'Caldas de Reis', km: 22.9, dif: 'Media', dur: '5 h 45 min', src: SRC.xuntaCentral + '/etapa-pontevedra-caldas-de-reis', tip: 'La Xunta prevé más tiempo para esta etapa que para la de Padrón a Santiago, aunque es más corta. Cuenta con las paradas y sigue los pasos señalizados cerca de la N-550.' },
  { de: 'Caldas de Reis', a: 'Padrón', km: 18.8, dif: 'Media', dur: '4 h 45 min', src: SRC.xuntaCentral + '/etapa-caldas-de-reis-padron', tip: 'Calcula el horario de mañana antes de acostarte en Padrón. Te queda la jornada más larga del trayecto desde Tui.' },
  { de: 'Padrón', a: 'Santiago de Compostela', km: 25.2, dif: 'Baja', dur: '5 h', src: SRC.xuntaCentral + '/etapa-padron-santiago-de-compostela', tip: 'Pasarás por Iria Flavia y O Milladoiro. Si quieres recoger la Compostela ese día, reserva tiempo para las paradas, la entrada a la ciudad y la espera en la Oficina del Peregrino.' },
];

/** Camino Portugués de la Costa en Galicia (desde A Guarda). Longitud publicada: 163,1 km. Desde Redondela comparte etapas con el central. */
export const XUNTA_COSTA_KM = 163.1;
export const etapasCosta: Etapa[] = [
  { de: 'A Guarda', a: 'Oia', km: 16.7, dif: 'Baja', dur: '3 h 20 min', src: SRC.xuntaCosta + '/etapa-a-guarda-oia', tip: 'Hay poca sombra. Prepara la protección solar antes de salir y comprueba la previsión. El tramo hasta Portecelo tiene una dificultad mayor que el conjunto de la etapa.' },
  { de: 'Oia', a: 'Baiona', km: 18.6, dif: 'Baja', dur: '3 h 45 min', src: SRC.xuntaCosta + '/etapa-oia-baiona', tip: 'El camino pasa por la zona de Cabo Silleiro. Revisa el viento y la lluvia previstos antes de salir y guarda una muda seca dentro de la mochila.' },
  { de: 'Baiona', a: 'Vigo', km: 26.8, dif: 'Baja', dur: '5 h 25 min', src: SRC.xuntaCosta + '/etapa-baiona-vigo', tip: 'Es la etapa más larga de esta propuesta. Si te conviene dividirla, comprueba dónde puedes dormir antes de reducir la jornada sobre el mapa.' },
  { de: 'Vigo', a: 'Redondela', km: 16.3, dif: 'Baja', dur: '3 h 10 min', src: SRC.xuntaCosta + '/etapa-vigo-redondela', tip: 'Al salir de Vigo pasas por Teis. En Redondela te unes al Camino central. Desde allí, las cuatro etapas de la tabla son comunes.' },
];

/** Tramos portugueses: mapa oficial de Turismo do Porto e Norte (entidad gestora de ambos itinerarios certificados). */
export const tramosPtCentral: { de: string; a: string; km: number }[] = [
  { de: 'Porto', a: 'Matosinhos', km: 6.59 },
  { de: 'Matosinhos', a: 'Maia', km: 6.30 },
  { de: 'Maia', a: 'Vila do Conde', km: 12.42 },
  { de: 'Vila do Conde', a: 'Póvoa de Varzim', km: 13.47 },
  { de: 'Póvoa de Varzim', a: 'Barcelos', km: 16.36 },
  { de: 'Barcelos', a: 'Ponte de Lima', km: 33.75 },
  { de: 'Ponte de Lima', a: 'Paredes de Coura', km: 17.52 },
  { de: 'Paredes de Coura', a: 'Valença', km: 17.98 },
];
export const tramosPtCosta: { mun: string; km: number; time: string }[] = [
  { mun: 'Porto', km: 5.6, time: '2 h' },
  { mun: 'Matosinhos', km: 6, time: '2 h' },
  { mun: 'Maia', km: 4.9, time: '1 h 30 min' },
  { mun: 'Vila do Conde', km: 15.4, time: '4 h' },
  { mun: 'Póvoa de Varzim', km: 12.5, time: '3 h' },
  { mun: 'Esposende', km: 19.5, time: '4 h 30 min' },
  { mun: 'Viana do Castelo', km: 28, time: '8 h 40 min' },
  { mun: 'Caminha', km: 27, time: '6 h' },
  { mun: 'Vila Nova de Cerveira', km: 14.6, time: '4 h' },
  { mun: 'Valença', km: 16, time: '4 h' },
];

const r1 = (x: number) => Math.round(x * 10) / 10;
export const sum = (a: { km: number }[]) => r1(a.reduce((s, e) => s + e.km, 0));
/** Porto–Valença por el central: suma de los tramos oficiales (124,4 km). */
export const PT_CENTRAL_PORTO_VALENCA = sum(tramosPtCentral);
/** Porto–Valença por la Costa: suma de tramos = 149,5 km (la web intermunicipal da 149,5; la certificación, 137,9). */
export const PT_COSTA_PORTO_VALENCA = sum(tramosPtCosta);

export const etapasChecklist: Group[] = [
  { title: 'Cuidado de los pies en tramos de asfalto y adoquín', items: [
    { what: 'Apósitos hidrocoloides para ampollas', name: 'Compeed Ampollas Surtido, pack de 5', asin: 'B076C1QQCQ',
      why: 'una ampolla por roce necesita protección y en farmacia te confirman que el apósito es adecuado.',
      drawback: 'No los uses para aplazar una consulta si hay pus, fiebre, dolor intenso o enrojecimiento que se extiende.',
      alternative: 'Pregunta por un apósito acolchado que se adapte al tamaño y a la zona de roce.', link: { pre: 'Consulta', href: '/botiquin-y-ampollas/', text: 'cómo cuidar una ampolla' } },
    { what: 'Barra antifricción', name: 'Compeed Stick Anti-fricción, 8 ml', asin: 'B07T2724KV',
      why: 'conoces tus zonas de roce y el producto te ha funcionado en piel sana durante los entrenamientos.',
      drawback: 'Puede irritar la piel y no corrige un calzado que aprieta. Evita estrenarla en plena etapa.',
      alternative: 'Para al notar el primer roce, revisa los pliegues del calcetín y ajusta el calzado.' },
  ]},
  { title: 'Protección frente al sol y la lluvia', items: [
    { what: 'Fotoprotector de alta protección', name: 'Ecran Sunnique FPS 50, spray de 100 ml', asin: 'B0BYSRLWPD',
      why: 'vas a pasar horas al aire libre y necesitas proteger la piel descubierta de la radiación UVA y UVB.',
      drawback: 'Un envase de viaje puede quedarse corto al reaplicar. Revisa las indicaciones y no alargues la exposición por llevar crema.',
      alternative: 'Si tu producto habitual es adecuado y está en buen estado, calcula cuánto llevar. Compleméntalo con ropa y sombra.', link: { pre: 'Revisa', href: '/camino-en-verano/', text: 'cómo preparar una etapa de calor' } },
    { what: 'Bolsas estancas para ropa y saco', name: 'Shappy, set de 6 bolsas secas (3 a 20 L)', asin: 'B09C5FKFVD',
      why: 'quieres conservar una muda y el equipo de descanso secos aunque se moje la mochila.',
      drawback: 'Un cierre mal enrollado o una pequeña rotura dejan pasar agua. Prueba las bolsas con papel antes de confiarles el saco.',
      alternative: 'Reutiliza una bolsa interior resistente con cierre que hayas comprobado en casa.' },
  ]},
];

export const etapasFaqs = [
  { q: '¿Cuántas etapas hay de Tui a Santiago?', a: 'La Xunta propone seis. Las dos primeras terminan en O Porriño y Redondela. Después vienen Pontevedra, Caldas de Reis, Padrón y Santiago. Añade al calendario el viaje de ida y el de vuelta.' },
  { q: '¿Cuántos kilómetros hay de Oporto a Santiago por el interior?', a: 'Unos 243 km como referencia. Resultan de sumar los tramos portugueses de Oporto a Valença y la distancia que publica la Xunta desde Tui. Comprueba el recorrido exacto entre tus alojamientos, incluido el enlace fronterizo.' },
  { q: '¿Puedo pedir la Compostela si empiezo en Tui?', a: 'A pie o a caballo, el tramo desde Tui supera el mínimo de 100 km. También debes cumplir los requisitos de continuidad, motivación y sellado. En bicicleta necesitas al menos 200 km.' },
  { q: '¿Cuál es la etapa más larga?', a: 'De Tui a Santiago es la última, de Padrón a Santiago, con 25,2 km. Si vienes por A Guarda, la de Baiona a Vigo llega a 26,8 km. El desnivel y el tiempo también influyen en el esfuerzo.' },
  { q: '¿Dónde se juntan el Camino Portugués central y el de la Costa?', a: 'Si entras en Galicia por A Guarda, te unes al central en Redondela. Si desde Caminha remontas el Miño hasta Valença y cruzas a Tui, puedes seguir el central desde allí.' },
  { q: '¿Funciona el ferry de Caminha a A Guarda?', a: 'Turismo de A Guarda lo señalaba como suspendido el 15 de diciembre de 2026. Hay alternativas en embarcaciones pequeñas. Confirma la salida, el embarcadero y la hora local antes de organizar la etapa.' },
  { q: '¿Cómo calculo los días si empiezo en Oporto?', a: 'Marca los lugares donde puedes dormir y compara las distancias con las que has caminado con tu mochila. Por ejemplo, 243 km a una media de 20 km por día requieren 13 jornadas al redondear hacia arriba. Comprueba cómo repartirlas y añade los traslados y descansos.' },
];
