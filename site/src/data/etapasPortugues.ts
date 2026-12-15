import type { Group } from './checklist';

/** Fuentes consultadas el 14 de diciembre de 2026. */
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
} as const;

export type Etapa = { de: string; a: string; km: number; dif?: string; dur?: string; src: string; tip: string };

/** Camino Portugués (central) en Galicia: etapas oficiales de la Xunta. Longitud publicada de la ruta: 118,8 km. */
export const XUNTA_CENTRAL_KM = 118.8;
export const etapasCentral: Etapa[] = [
  { de: 'Tui', a: 'O Porriño', km: 18.1, dif: 'Baja', dur: '3 h 35 min', src: SRC.xuntaCentral + '/etapa-tui-o-porrino', tip: 'Entras en Galicia por el puente internacional entre Valença y Tui, sobre el Miño. Sella la credencial en Tui: desde aquí ya cumples los 100 km. El primer tramo, hasta Ponte das Febres, es el único que la Xunta califica de dificultad media-alta en esta etapa.' },
  { de: 'O Porriño', a: 'Redondela', km: 16.4, dif: 'Baja', dur: '3 h 10 min', src: SRC.xuntaCentral + '/etapa-o-porrino-redondela', tip: 'Al salir de O Porriño se camina por el arcén de la N-550: la Xunta pide atención al tráfico y señala un ramal a la derecha para evitarlo. Después, pinares y eucaliptos hasta la ría de Vigo.' },
  { de: 'Redondela', a: 'Pontevedra', km: 18.2, dif: 'Media', dur: '4 h 35 min', src: SRC.xuntaCentral + '/etapa-redondela-pontevedra', tip: 'Desde Redondela ya caminas con los peregrinos de la Costa. Vistas a la ría de Vigo y a las islas de San Simón y paso por el puente medieval de Ponte Sampaio, sobre el río Verdugo.' },
  { de: 'Pontevedra', a: 'Caldas de Reis', km: 22.9, dif: 'Media', dur: '5 h 45 min', src: SRC.xuntaCentral + '/etapa-pontevedra-caldas-de-reis', tip: 'La Xunta avisa de que hay que estar atento a la señalización: el Camino cruza muchas veces la N-550 y la vía del tren de alta velocidad. En Caldas, villa termal, hay una fuente de aguas termales junto al puente del Umia.' },
  { de: 'Caldas de Reis', a: 'Padrón', km: 18.8, dif: 'Media', dur: '4 h 45 min', src: SRC.xuntaCentral + '/etapa-caldas-de-reis-padron', tip: 'Sales por la N-550, pero enseguida tomas un camino que sube hasta Santa Mariña de Carracedo. Luego, bosques del río Valga con antiguos molinos.' },
  { de: 'Padrón', a: 'Santiago de Compostela', km: 25.2, dif: 'Baja', dur: '5 h', src: SRC.xuntaCentral + '/etapa-padron-santiago-de-compostela', tip: 'Es la etapa más larga del tramo gallego. Pasas por Iria Flavia, el santuario de A Escravitude y el alto de O Milladoiro antes de entrar en Santiago. Sal temprano si quieres llegar a la Oficina del Peregrino con margen.' },
];

/** Camino Portugués de la Costa en Galicia (desde A Guarda). Longitud publicada: 163,1 km. Desde Redondela comparte etapas con el central. */
export const XUNTA_COSTA_KM = 163.1;
export const etapasCosta: Etapa[] = [
  { de: 'A Guarda', a: 'Oia', km: 16.7, dif: 'Baja', dur: '3 h 20 min', src: SRC.xuntaCosta + '/etapa-a-guarda-oia', tip: 'Siempre junto al océano. La Xunta la describe como llana y con apenas sombras: protector solar y gorra aunque no haga calor. El primer tramo, hasta Portecelo, lo califica de dificultad media-alta.' },
  { de: 'Oia', a: 'Baiona', km: 18.6, dif: 'Baja', dur: '3 h 45 min', src: SRC.xuntaCosta + '/etapa-oia-baiona', tip: 'Al pie de los acantilados, pasando cerca del faro de Cabo Silleiro, hasta la villa medieval de Baiona.' },
  { de: 'Baiona', a: 'Vigo', km: 26.8, dif: 'Baja', dur: '5 h 25 min', src: SRC.xuntaCosta + '/etapa-baiona-vigo', tip: 'La más larga de la Costa en Galicia: puentes románicos de Sabarís y A Ramallosa, pazos y cruceiros, y la entrada en Vigo, la mayor ciudad de Galicia. Si vas justo de fuerzas, planifica dónde cortarla.' },
  { de: 'Vigo', a: 'Redondela', km: 15.8, dif: 'Baja', dur: '3 h 10 min', src: SRC.xuntaCosta + '/etapa-vigo-redondela', tip: 'Cruzas Vigo por el paseo fluvial del río Lagares o por el barrio de Coia y sales por Teis. En Redondela la Costa se une al Camino central.' },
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
  { title: 'Pies: asfalto y adoquín', items: [
    { what: 'Apósitos hidrocoloides para ampollas', name: 'Compeed Ampollas Surtido, pack de 5', asin: 'B076C1QQCQ',
      why: 'una ampolla por roce necesita protección y en farmacia te confirman que el apósito es adecuado.',
      drawback: 'No los uses para aplazar una consulta si hay pus, fiebre, dolor intenso o enrojecimiento que se extiende.',
      alternative: 'Pregunta por un apósito acolchado que se adapte al tamaño y a la zona de roce.', link: { pre: 'Cómo curarlas, en', href: '/botiquin-y-ampollas/', text: 'la guía del botiquín y las ampollas' } },
    { what: 'Barra antifricción', name: 'Compeed Stick Anti-fricción, 8 ml', asin: 'B07T2724KV',
      why: 'conoces tus zonas de roce y el producto te ha funcionado en piel sana durante los entrenamientos.',
      drawback: 'Puede irritar la piel y no corrige un calzado que aprieta. Evita estrenarla en plena etapa.',
      alternative: 'Para al notar el primer roce, revisa los pliegues del calcetín y ajusta el calzado.' },
  ]},
  { title: 'Sol y lluvia atlántica', items: [
    { what: 'Fotoprotector de alta protección', name: 'Ecran Sunnique FPS 50, spray de 100 ml', asin: 'B0BYSRLWPD',
      why: 'vas a pasar horas al aire libre y necesitas proteger la piel descubierta de la radiación UVA y UVB.',
      drawback: 'Un envase de viaje puede quedarse corto al reaplicar. Revisa las indicaciones y no alargues la exposición por llevar crema.',
      alternative: 'Si tu producto habitual es adecuado y está en buen estado, calcula cuánto llevar. Compleméntalo con ropa y sombra.', link: { pre: 'Más sobre calor y sol, en', href: '/camino-en-verano/', text: 'el Camino en verano' } },
    { what: 'Bolsas estancas para ropa y saco', name: 'Shappy, set de 6 bolsas secas (3 a 20 L)', asin: 'B09C5FKFVD',
      why: 'quieres conservar una muda y el equipo de descanso secos aunque se moje la mochila.',
      drawback: 'Un cierre mal enrollado o una pequeña rotura dejan pasar agua. Prueba las bolsas con papel antes de confiarles el saco.',
      alternative: 'Reutiliza una bolsa interior resistente con cierre que hayas comprobado en casa.' },
  ]},
];

export const etapasFaqs = [
  { q: '¿Cuántas etapas tiene el Camino Portugués desde Tui?', a: 'La web oficial del Camino de la Xunta de Galicia lo divide en seis etapas: Tui-O Porriño (18,1 km), O Porriño-Redondela (16,4 km), Redondela-Pontevedra (18,2 km), Pontevedra-Caldas de Reis (22,9 km), Caldas de Reis-Padrón (18,8 km) y Padrón-Santiago (25,2 km). La Xunta publica una longitud de 118,8 km para la ruta.' },
  { q: '¿Cuántos kilómetros hay de Oporto a Santiago por el Camino Portugués?', a: 'Por el Camino central, unos 243 km: unos 124 km de Oporto a Valença según los tramos del mapa oficial de Turismo do Porto e Norte, más los 118,8 km de Tui a Santiago que publica la Xunta. Por la Costa, el tramo portugués de Oporto a Valença suma 149,5 km según la web intermunicipal (la certificación oficial da 137,9 km), y en Galicia la variante por A Guarda mide 163,1 km.' },
  { q: '¿Desde dónde empezar el Camino Portugués para tener la Compostela?', a: 'Desde Tui: son 118,8 km hasta Santiago y la Oficina del Peregrino pide 100 km continuos a pie por un mismo camino. Si empiezas en Portugal, la Oficina exige además que el tramo continuo en España no sea inferior a 70 km, algo que cumples tanto entrando por Tui como por A Guarda. En bicicleta hacen falta 200 km, así que tendrías que salir de Oporto o más al sur.' },
  { q: '¿Cuál es la etapa más dura del Camino Portugués?', a: 'En Portugal, la subida de la Serra da Labruja hasta Portela Grande, después de Ponte de Lima, que Turismo do Porto e Norte describe como uno de los mayores retos físicos del Camino central; el tramo de referencia Barcelos-Ponte de Lima, de 33,75 km, es además el más largo. En Galicia, la Xunta califica todas las etapas del central de dificultad baja o media; la más larga es Padrón-Santiago, con 25,2 km.' },
  { q: '¿Qué diferencia hay entre el Camino Portugués central y el de la Costa?', a: 'El central va por el interior (Barcelos, Ponte de Lima, Valença y Tui). La Costa sigue el litoral hasta Caminha; desde allí puedes seguir a Valença o cruzar el Miño hasta A Guarda y continuar por Oia, Baiona y Vigo. En Redondela las dos rutas se juntan y comparten las cuatro últimas etapas hasta Santiago. La Costa tiene más tramos expuestos al sol y al viento.' },
  { q: '¿Se puede cruzar en barco de Caminha a A Guarda?', a: 'Sí, existe el cruce del río Miño entre Caminha y A Guarda, pero Turismo do Porto e Norte advierte de que depende de las mareas y de las condiciones de navegación. Consulta horarios y confirma que el servicio funciona antes de planificar esa etapa.' },
  { q: '¿Cuántos días se tarda en hacer el Camino Portugués?', a: 'Desde Tui, seis etapas según la Xunta, aunque hay quien junta alguna jornada corta y lo hace en cinco. La Costa portuguesa de Oporto a Valença se hace en unos siete días según Turismo do Porto e Norte. Para calcular tus días y el presupuesto con tus propios kilómetros por etapa, usa la calculadora de presupuesto y etapas.' },
];
