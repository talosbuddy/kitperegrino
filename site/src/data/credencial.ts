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
    { what: 'Funda estanca transparente para la credencial y el DNI', name: 'YUMQUA, set de 5 bolsas estancas (13 × 15,5, 18 × 25 y 25 × 32 cm)', asin: 'B0BRCWYLPC', why: 'la credencial oficial es de cartulina y un día de lluvia en Galicia la deja blanda y con los sellos corridos. Según la ficha, estas bolsas cierran con cremallera más solapa plegada y velcro, y la cara de PVC transparente deja ver la credencial sin abrirla. La mediana sirve para la credencial y el DNI; la pequeña, para el móvil o el dinero, y la grande, para papeles de viaje.', drawback: 'son de PVC algo rígido: pesan más que una bolsa de congelación y no se pliegan tan pequeñas.' },
    { what: 'Bolsa plana con cremallera para el día a día', name: 'Tatonka, bolsa plana transparente de 20 × 15 cm', asin: 'B09J5754H7', why: 'es fina (unos 40 g según la ficha), de poliuretano transparente y con cremallera: cabe en la riñonera o en el bolsillo del cinturón de la mochila, protege la credencial del sudor y de un chaparrón y la sacas en un segundo cuando toca sellar.', drawback: 'la ficha no da un grado de estanqueidad: para lluvia de todo el día, métela además dentro de la funda estanca o en la mochila.' },
  ]},
  { title: 'Llevarla a mano', items: [
    { what: 'Riñonera fina para la credencial, el móvil y el DNI', name: 'Fitgriff, riñonera de running', asin: 'B07WH7JH6W', why: 'te deja sellar en el bar o en la iglesia sin quitarte la mochila, que es cuando se olvida la credencial encima de una mesa. Es plana, se lleva por dentro o por fuera de la camiseta y tiene tiras reflectantes. Es la misma que recomendamos en la checklist de la mochila.', drawback: 'el fabricante avisa de que no es 100 % impermeable: con lluvia fuerte, la credencial dentro de la bolsa plana o de la funda estanca.' },
  ]},
];

export const credencialFaqs = [
  { q: '¿Dónde se consigue la credencial del peregrino?', a: 'En persona en la Oficina de Acogida al Peregrino de Santiago (Rúa Carretas, 33) o en las entidades autorizadas por la Catedral: parroquias, obispados, cofradías, asociaciones de amigos del Camino y albergues. La Oficina del Peregrino publica la lista de distribuidores en España y un mapa. Solo se aceptan la credencial oficial de la Catedral o las autorizadas por ella.' },
  { q: '¿Cuánto cuesta la credencial del peregrino?', a: 'En su nota de diciembre de 2015, el Cabildo de la Catedral fijó que el precio de su credencial oficial para el peregrino no podrá sobrepasar los 2 euros. Pregunta el precio a la entidad que te la entregue. La Compostela, en cambio, es gratuita.' },
  { q: '¿Cuántos sellos necesito para la Compostela?', a: 'Al menos dos sellos por día en los últimos 100 km si vas a pie o a caballo, y en los últimos 200 km si vas en bicicleta. Si solo haces la distancia mínima o vas por etapas, sella al inicio y al final de cada etapa, con la fecha.' },
  { q: '¿Dónde se sella la credencial?', a: 'Sobre todo en los albergues donde duermes, pero también en parroquias, monasterios, catedrales, hostales, ayuntamientos y otros lugares del Camino. La Oficina del Peregrino recuerda que se puede sellar en muchos lugares de la ruta, sobre todo en los últimos 100 km.' },
  { q: '¿La credencial tiene fecha de caducidad?', a: 'No. La Oficina del Peregrino indica que la credencial no caduca: si terminas el Camino y no pudiste recoger la Compostela, puedes recibirla más tarde, siempre en persona y de forma individual, en el Centro Internacional de Acogida al Peregrino.' },
  { q: '¿Existe una credencial digital del peregrino?', a: 'La Catedral de Santiago presentó en 2021 una app de credencial digital con sellos por código QR, pero dejó claro que no sustituye a la credencial tradicional, sino que la complementa. Lleva siempre la de papel: la credencial es obligatoria para dormir en los albergues de peregrinos y es en ella donde la Oficina del Peregrino pone el sello final de la Catedral.' },
];
