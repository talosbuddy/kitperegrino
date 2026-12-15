import type { Group } from './checklist';

/** Fuentes oficiales consultadas el 13 de diciembre de 2026. */
export const SRC = {
  credencial: 'https://oficinadelperegrino.com/peregrinacion/la-credencial/',
  faqCredencial: 'https://oficinadelperegrino.com/ufaqs/donde-consigo-la-credencial-del-peregrino/',
  distribuidores: 'https://oficinadelperegrino.com/preparacion/asociaciones-espanolas/',
  planificacion: 'https://oficinadelperegrino.com/preparacion/planificacion/',
  compostela: 'https://oficinadelperegrino.com/peregrinacion/la-compostela/',
  distancia: 'https://oficinadelperegrino.com/peregrinacion/certificado-de-distancia/',
  xunta: 'https://www.caminodesantiago.gal/es/durante-el-camino/informacion-practica/la-credencial-del-peregrino',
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
  { q: '¿Dónde se consigue la credencial del peregrino?', a: 'En persona en la Oficina de Acogida al Peregrino de Santiago (Rúa Carretas, 33) o en las entidades autorizadas por la Catedral: parroquias, obispados, cofradías, asociaciones de amigos del Camino y albergues. La Oficina del Peregrino publica la lista de distribuidores en España y un mapa. Solo se aceptan la credencial oficial de la Catedral o las autorizadas por ella.' },
  { q: '¿Cuánto cuesta la credencial del peregrino?', a: 'El Cabildo fijó en 2015 un máximo de 2 € para su credencial. Confirma el importe actual con la entidad autorizada. La Compostela, en cambio, es gratuita.' },
  { q: '¿Cuántos sellos necesito para la Compostela?', a: 'Al menos dos sellos por día en los últimos 100 km si vas a pie o a caballo, y en los últimos 200 km si vas en bicicleta. Si solo haces la distancia mínima o vas por etapas, sella al inicio y al final de cada etapa, con la fecha.' },
  { q: '¿Dónde se sella la credencial?', a: 'Sobre todo en los albergues donde duermes, pero también en parroquias, monasterios, catedrales, hostales, ayuntamientos y otros lugares del Camino. La Oficina del Peregrino recuerda que se puede sellar en muchos lugares de la ruta, sobre todo en los últimos 100 km.' },
  { q: '¿La credencial tiene fecha de caducidad?', a: 'No. La Oficina del Peregrino indica que la credencial no caduca: si terminas el Camino y no pudiste recoger la Compostela, puedes recibirla más tarde, siempre en persona y de forma individual, en el Centro Internacional de Acogida al Peregrino.' },
  { q: '¿Existe una credencial digital del peregrino?', a: 'La Catedral de Santiago presentó en 2021 una app de credencial digital con sellos por código QR, pero dejó claro que no sustituye a la credencial tradicional, sino que la complementa. Lleva la de papel y consulta la disponibilidad actual de la app con la Oficina del Peregrino.' },
];
