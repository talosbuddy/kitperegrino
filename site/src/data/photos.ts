import type { ImageMetadata } from 'astro';
import home from '../assets/photos/home.jpg';
import mochila from '../assets/photos/mochila.jpg';
import invierno from '../assets/photos/invierno.jpg';
import poncho from '../assets/photos/poncho.jpg';
import calzado from '../assets/photos/calzado.jpg';
import francesPortugues from '../assets/photos/frances-portugues.jpg';
import verano from '../assets/photos/verano.jpg';
import botiquin from '../assets/photos/botiquin.jpg';
import bastones from '../assets/photos/bastones.jpg';
import sacoSabana from '../assets/photos/saco-sabana.jpg';
import ropa from '../assets/photos/ropa.jpg';
import calcetines from '../assets/photos/calcetines.jpg';
import ninos from '../assets/photos/ninos.jpg';
import albergue from '../assets/photos/albergue.jpg';
import bici from '../assets/photos/bici.jpg';
import ajustarMochila from '../assets/photos/ajustar-mochila.jpg';
import credencial from '../assets/photos/credencial.jpg';

export interface Credit { author: string; license: string; licenseUrl: string; source: string }
export interface Photo {
  src: ImageMetadata;
  /** Calidad AVIF/WebP ajustada a mano para cada foto (peso vs. artefactos). */
  q: number;
  alt: string;
  /** Punto focal del recorte (CSS object-position). */
  pos?: string;
  /** Foto real con licencia libre; si falta, es una imagen ilustrativa generada con IA. */
  credit?: Credit[];
  /** Descripción corta para la página de créditos. */
  what: string;
}

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replace(/ /g, '_'))}`;
const BY_SA = 'https://creativecommons.org/licenses/by-sa/4.0/';
const BY2 = 'https://creativecommons.org/licenses/by/2.0/';
const CC0 = 'https://creativecommons.org/publicdomain/zero/1.0/deed.es';

const burchellBuspol: Credit = { author: 'Simon Burchell', license: 'CC BY-SA 4.0', licenseUrl: BY_SA, source: commons('Amanecer en el Camino Primitivo, Buspol 04.jpg') };
const burchellMelide: Credit = { author: 'Simon Burchell', license: 'CC BY-SA 4.0', licenseUrl: BY_SA, source: commons('Camino Francés, Penas, Melide.jpg') };
const gili: Credit = { author: 'Jordi Gili', license: 'CC BY-SA 4.0', licenseUrl: BY_SA, source: commons('Poldra de Betate.jpg') };

export const PHOTOS: Record<string, Photo> = {
  '/': { q: 72, src: home, pos: '40% 60%', alt: 'Carretera rural al amanecer sobre un mar de niebla, en el Camino Primitivo de Santiago', credit: [burchellBuspol], what: 'Amanecer en el Camino Primitivo, Buspol (Asturias)' },
  '/mochila-del-camino/': { q: 72, src: mochila, pos: '50% 35%', alt: 'Peregrino de espaldas con mochila camina por un sendero de tierra en la meseta, entre Burgos y León', credit: [{ author: 'Rocco Rossi', license: 'CC BY 2.0', licenseUrl: BY2, source: commons('Camino de Santiago (5364961214).jpg') }], what: 'Peregrino en la meseta entre Burgos y León' },
  '/camino-en-invierno/': { q: 46, src: invierno, pos: '50% 55%', alt: 'Albergue de peregrinos de O Cebreiro con nieve en el camino y en la ladera', credit: [{ author: 'amaianos', license: 'CC BY 2.0', licenseUrl: BY2, source: commons('Albergue do Cebreiro, Pedrafita do Cebreiro.jpg') }], what: 'Albergue de O Cebreiro con nieve' },
  '/poncho-o-chubasquero-camino/': { q: 72, src: poncho, pos: '50% 62%', alt: 'Dos peregrinos con poncho caminan bajo la lluvia por un camino rural', credit: [{ author: 'Havang(nl)', license: 'CC0 1.0', licenseUrl: CC0, source: commons('Pilgrims on the Way of St.James near Saint-Martin-des-Champs.JPG') }], what: 'Peregrinos con poncho cerca de Saint-Martin-des-Champs (Francia)' },
  '/calzado/': { q: 44, src: calzado, pos: '50% 60%', alt: 'Sendero de tierra entre árboles en el Camino Portugués, con peregrinos a lo lejos', credit: [{ author: 'José Antonio Gil Martínez', license: 'CC BY 2.0', licenseUrl: BY2, source: commons('Camino de Santiago - Camino Portugués (2846565344).jpg') }], what: 'Sendero del Camino Portugués' },
  '/frances-vs-portugues/': { q: 38, src: francesPortugues, pos: '50% 55%', alt: 'A la izquierda, camino de tierra entre árboles del Camino Francés en Melide; a la derecha, senda de piedra junto a un muro con vegetación del Camino Portugués en O Porriño', credit: [burchellMelide, gili], what: 'Camino Francés en Melide (izquierda) y Camino Portugués en las Gándaras de Budiño (derecha)' },
  '/camino-en-verano/': { q: 45, src: verano, pos: '50% 62%', alt: 'Camino de tierra entre campos de trigo dorado bajo un sol fuerte, con un mojón, un sombrero de paja y una cantimplora', what: 'Meseta en verano (ilustración)' },
  '/botiquin-y-ampollas/': { q: 54, src: botiquin, pos: '50% 55%', alt: 'Botiquín de peregrino abierto sobre una piedra, con apósitos para ampollas, esparadrapo, tijeras y pomada', what: 'Botiquín de peregrino (ilustración)' },
  '/bastones-camino-de-santiago/': { q: 46, src: bastones, pos: '50% 40%', alt: 'Dos bastones de trekking apoyados en un muro de piedra junto a un mojón con la concha del Camino', what: 'Bastones junto a un mojón (ilustración)' },
  '/saco-sabana-camino-de-santiago/': { q: 60, src: sacoSabana, pos: '50% 60%', alt: 'Cama de albergue con un saco sábana de algodón doblado, una mochila y unas chanclas en el suelo', what: 'Cama de albergue con saco sábana (ilustración)' },
  '/ropa-del-camino/': { q: 54, src: ropa, pos: '50% 45%', alt: 'Camisetas técnicas y calcetines secándose en una cuerda en el patio de un albergue, con una mochila en un banco de piedra', what: 'Colada en el patio de un albergue (ilustración)' },
  '/calcetines-camino-de-santiago/': { q: 47, src: calcetines, pos: '50% 55%', alt: 'Dos pares de calcetines de senderismo doblados sobre una piedra, junto a unas botas de cuero gastadas', what: 'Calcetines y botas (ilustración)' },
  '/camino-en-bici-y-con-ninos/': { q: 45, src: ninos, pos: '50% 62%', alt: 'Una familia con dos niños camina de espaldas por un camino empedrado entre muros de piedra y prados verdes', what: 'Familia en un camino de Galicia (ilustración)' },
  '/kit-de-albergue/': { q: 58, src: albergue, pos: '50% 55%', alt: 'Dormitorio de un albergue de peregrinos con literas de madera, mochilas y botas ordenadas junto a la pared', what: 'Dormitorio de albergue (ilustración)' },
  '/bicicleta-camino-de-santiago/': { q: 64, src: bici, pos: '50% 55%', alt: 'Bicicleta de viaje con alforjas apoyada en el muro de piedra de un puente, con una concha de vieira en el portaequipajes', what: 'Bicicleta de peregrino (ilustración)' },
  '/ajustar-mochila-camino/': { q: 68, src: ajustarMochila, pos: '50% 45%', alt: 'Mochila de 35 litros con cinturón lumbar y tirantes sobre un banco de piedra junto a un camino', what: 'Mochila con cinturón lumbar (ilustración)' },
  '/credencial-del-peregrino/': { q: 70, src: credencial, pos: '30% 50%', alt: 'Credencial del peregrino del Camino Francés desplegada, con la portada amarilla y las casillas llenas de sellos de albergues y parroquias con su fecha', credit: [{ author: 'Liesel', license: 'Dominio público', licenseUrl: commons('Pilgerausweis1.jpg'), source: commons('Pilgerausweis1.jpg') }], what: 'Credencial del peregrino sellada en el Camino Francés' },
};
