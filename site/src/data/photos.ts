import type { ImageMetadata } from 'astro';
import gozo from '../assets/photos/monte-do-gozo.jpg';
import campos from '../assets/photos/entre-vinedos.jpg';
import cirauqui from '../assets/photos/cirauqui.jpg';
import norte from '../assets/photos/camino-del-norte.jpg';
import invierno from '../assets/photos/invierno.jpg';
import poncho from '../assets/photos/poncho.jpg';
import calzado from '../assets/photos/calzado.jpg';
import francesPortugues from '../assets/photos/frances-portugues.jpg';
import verano from '../assets/photos/verano-campos.jpg';
import concha from '../assets/photos/concha-calzada.jpg';
import bici from '../assets/photos/bici-senal.jpg';
import credencial from '../assets/photos/credencial.jpg';

export interface Credit { title?: string; author: string; license: string; licenseUrl: string; source: string }
export interface Photo {
  src: ImageMetadata;
  q: number;
  alt: string;
  pos?: string;
  credit: Credit[];
  what: string;
}

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replace(/ /g, '_'))}`;
const BY_SA = 'https://creativecommons.org/licenses/by-sa/4.0/';
const BY2 = 'https://creativecommons.org/licenses/by/2.0/';
const CC0 = 'https://creativecommons.org/publicdomain/zero/1.0/deed.es';

const burchellMelide: Credit = { title: 'Camino Francés en Melide', author: 'Simon Burchell', license: 'CC BY-SA 4.0', licenseUrl: BY_SA, source: commons('Camino Francés, Penas, Melide.jpg') };
const gili: Credit = { title: 'Camino Portugués en O Porriño', author: 'Jordi Gili', license: 'CC BY-SA 4.0', licenseUrl: BY_SA, source: commons('Poldra de Betate.jpg') };

const unsplash = (author: string, slug: string): Credit => ({
  author, license: 'Unsplash', licenseUrl: 'https://unsplash.com/license',
  source: `https://unsplash.com/photos/${slug}`,
});

// Solo las fotos que permiten su distribución sin pie pueden viajar en una tarjeta social.
export const canShare = (photo: Photo) => photo.credit.every(c =>
  ['Unsplash', 'CC0 1.0', 'Dominio público'].includes(c.license));

export const PHOTOS: Record<string, Photo> = {
  '/': {
    src: gozo, q: 76, pos: '52% 28%',
    alt: 'Un peregrino con mochila roja y bastón sube por el Monte do Gozo a contraluz.',
    what: 'Monte do Gozo, Santiago de Compostela',
    credit: [unsplash('Jorge Luis Ojeda Flota', 'person-walking-on-road-during-daytime-FqtgyYgBLyQ')],
  },
  '/#empieza': {
    src: campos, q: 62, pos: '84% 60%',
    alt: 'Varios peregrinos recorren un sendero que serpentea entre viñedos y campos de cultivo.',
    what: 'Entre viñedos en el Camino de Santiago',
    credit: [unsplash('Burkard Meyendriesch', 'a-group-of-people-riding-bikes-down-a-dirt-road-lsBisyiGqLw')],
  },
  '/mochila-del-camino/': {
    src: cirauqui, q: 62, pos: '52% 47%',
    alt: 'Dos peregrinos con mochila se acercan a las casas de Cirauqui.',
    what: 'Camino de Cirauqui, Navarra',
    credit: [unsplash('Burkard Meyendriesch', 'a-couple-of-people-walking-down-a-dirt-road-5RZS0v9pv74')],
  },
  '/camino-en-verano/': {
    src: verano, q: 70, pos: '27% 62%',
    alt: 'Una señal con la concha de vieira indica el camino entre campos sin sombra.',
    what: 'Campos de cereal junto al Camino',
    credit: [unsplash('Damien Dufour', 'no-smoking-sign-on-brown-grass-field-under-blue-sky-during-daytime-2mMrxyI13QU')],
  },
  '/camino-en-bici-y-con-ninos/': {
    src: norte, q: 61, pos: '63% 55%',
    alt: 'Camino empedrado entre huertos y muros de piedra en el País Vasco.',
    what: 'Camino del Norte en el País Vasco',
    credit: [unsplash('Jarl Panzeri', 'a-stone-path-leading-to-a-lush-green-hillside-b2VEOw4uNaw')],
  },
  '/bicicleta-camino-de-santiago/': {
    src: bici, q: 70, pos: '87% 50%',
    alt: 'Poste con la concha de vieira y una señal amarilla de ruta cicloturista.',
    what: 'Señalización ciclista del Camino',
    credit: [unsplash('Liana S', 'camino-de-santiago-signs-on-a-wooden-post-0U_B1Hk9TP8')],
  },
  '/calcetines-camino-de-santiago/': {
    src: concha, q: 63, pos: '45% 60%',
    alt: 'La punta de una zapatilla junto a una concha de metal incrustada en el pavimento.',
    what: 'Concha de vieira en Tudela, Navarra',
    credit: [unsplash('Jim Petkiewicz', 'scallop-shell-marker-on-cobblestone-path-with-shoe-uCzqW1zXBac')],
  },
  '/camino-en-invierno/': { q: 60, src: invierno, pos: '50% 55%', alt: 'Albergue de peregrinos de O Cebreiro con nieve en el camino y en la ladera', credit: [{ author: 'amaianos', license: 'CC BY 2.0', licenseUrl: BY2, source: commons('Albergue do Cebreiro, Pedrafita do Cebreiro.jpg') }], what: 'Albergue de O Cebreiro con nieve' },
  '/poncho-o-chubasquero-camino/': { q: 68, src: poncho, pos: '50% 62%', alt: 'Dos peregrinos con poncho caminan bajo la lluvia por un camino rural', credit: [{ author: 'Havang(nl)', license: 'CC0 1.0', licenseUrl: CC0, source: commons('Pilgrims on the Way of St.James near Saint-Martin-des-Champs.JPG') }], what: 'Peregrinos con poncho cerca de Saint-Martin-des-Champs (Francia)' },
  '/calzado/': { q: 59, src: calzado, pos: '50% 60%', alt: 'Sendero de tierra entre árboles en el Camino Portugués, con peregrinos a lo lejos', credit: [{ author: 'José Antonio Gil Martínez', license: 'CC BY 2.0', licenseUrl: BY2, source: commons('Camino de Santiago - Camino Portugués (2846565344).jpg') }], what: 'Sendero del Camino Portugués' },
  '/frances-vs-portugues/': { q: 58, src: francesPortugues, pos: '50% 55%', alt: 'A la izquierda, camino de tierra entre árboles del Camino Francés en Melide. A la derecha, senda de piedra junto a un muro con vegetación del Camino Portugués en O Porriño', credit: [burchellMelide, gili], what: 'Camino Francés en Melide (izquierda) y Camino Portugués en las Gándaras de Budiño (derecha)' },
  '/credencial-del-peregrino/': { q: 69, src: credencial, pos: '30% 50%', alt: 'Credencial del peregrino del Camino Francés desplegada, con la portada amarilla y las casillas llenas de sellos de albergues y parroquias con su fecha', credit: [{ author: 'Liesel', license: 'Dominio público', licenseUrl: commons('Pilgerausweis1.jpg'), source: commons('Pilgerausweis1.jpg') }], what: 'Credencial del peregrino sellada en el Camino Francés' },
};
