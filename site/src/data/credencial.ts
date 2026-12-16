import type { Group } from './checklist';

/** Fuentes oficiales consultadas el 15 y el 16 de diciembre de 2026. */
export const SRC = {
  credencial: 'https://oficinadelperegrino.com/peregrinacion/la-credencial/',
  faqCredencial: 'https://oficinadelperegrino.com/ufaqs/donde-consigo-la-credencial-del-peregrino/',
  distribuidores: 'https://oficinadelperegrino.com/preparacion/asociaciones-espanolas/',
  planificacion: 'https://oficinadelperegrino.com/preparacion/planificacion/',
  compostela: 'https://oficinadelperegrino.com/peregrinacion/la-compostela/',
  distancia: 'https://oficinadelperegrino.com/peregrinacion/certificado-de-distancia/',
  oficina: 'https://oficinadelperegrino.com/oficina-peregrino/',
  liturgia: 'https://catedraldesantiago.es/liturgia/',
  contacto: 'https://oficinadelperegrino.com/contacto/',
  notaPrecio: 'https://catedraldesantiago.es/nota-del-cabildo-de-la-catedral-de-santiago-a-las-asociaciones-y-otras-instituciones-que-emiten-credenciales-para-los-peregrinos-que-realizan-el-camino-de-santiago/',
  digital: 'https://catedraldesantiago.es/15907/',
} as const;

export const credencialChecklist: Group[] = [
  { title: 'Protegerla de la lluvia', items: [
    { what: 'Funda estanca para la credencial', name: 'YUMQUA, set de 5 bolsas estancas (13 × 15,5, 18 × 25 y 25 × 32 cm)', asin: 'B0BRCWYLPC',
      why: 'sacas la credencial varias veces al día y quieres mantenerla legible cuando llueve.',
      drawback: 'Si doblas la cartulina para cerrar la funda, puedes estropear los sellos. Comprueba las medidas interiores.',
      alternative: 'Prueba en casa una bolsa con cierre reutilizable y una cartulina del mismo tamaño.' },
    { what: 'Bolsa plana con cremallera', name: 'Tatonka, bolsa plana transparente de 20 × 15 cm', asin: 'B09J5754H7',
      why: 'necesitas separar la credencial de la ropa húmeda para sacarla sin vaciar la mochila.',
      drawback: 'Una cremallera normal no garantiza estanqueidad. Guarda el conjunto dentro de una zona protegida del agua.',
      alternative: 'Aprovecha un bolsillo interior seco y una bolsa que ya cierre bien.' },
  ]},
  { title: 'Llevarla a mano', items: [
    { what: 'Riñonera para el móvil y la credencial', name: 'Fitgriff, riñonera de running', asin: 'B07WH7JH6W',
      why: 'quieres tener los objetos de valor contigo al separarte de la mochila.',
      drawback: 'Puede chocar con el cinturón lumbar. Pruébala con la ropa y la carga que usarás en ruta.',
      alternative: 'Utiliza un bolsillo interior con cremallera y guarda los documentos en una funda contra la lluvia.' },
  ]},
];

export const credencialFaqs = [
  { q: '¿Puedo conseguir la credencial antes de viajar?', a: 'Sí. Busca una asociación jacobea autorizada en tu provincia y confirma cuándo puedes recogerla. Si prefieres pedirla en el albergue de salida, comprueba antes que la distribuye y que abre a tiempo.' },
  { q: '¿Cuánto cuesta la credencial ahora?', a: 'Consulta el importe con la entidad que te la entrega. El límite de 2 € procede de una nota de 2015. Si la recibes en casa, pregunta también por el envío.' },
  { q: '¿Necesito sellar dos veces aunque camine pocos kilómetros ese día?', a: 'Sí. El mínimo diario se aplica incluso a las etapas cortas de los últimos 100 km a pie o a caballo y de los últimos 200 km en bici. Pide un sello al salir y otro al llegar, ambos con fecha.' },
  { q: '¿Puedo sellar si duermo en una pensión?', a: 'Pregunta en tu alojamiento. También puedes buscar una parroquia o un establecimiento en el recorrido. Antes de irte, comprueba que junto al sello figura la fecha.' },
  { q: '¿Me sirve la credencial del año pasado?', a: 'Sí, la credencial oficial no caduca. Si continúas una peregrinación, vuelve al punto en el que paraste y pide un nuevo sello fechado antes de seguir.' },
  { q: '¿Puedo recoger la Compostela otro día?', a: 'Sí. Conserva la credencial con todos los sellos. Si al terminar no pudiste recoger la Compostela, puedes volver en persona a la Oficina del Peregrino para solicitarla. Cada peregrino debe hacer su propia gestión.' },
  { q: '¿El registro por QR de Santiago sustituye a la credencial?', a: 'El registro sirve para pedir turno. Para acreditar el trayecto necesitas la credencial y sus sellos. Lleva la de papel si no tienes confirmada la opción digital en todas las etapas.' },
];
