import clothes from '../assets/illustrations/colada.svg';
import card from '../assets/illustrations/colada.png';
import cutaway from '../assets/illustrations/reparto-mochila.svg';
import cutawayCard from '../assets/illustrations/reparto-mochila.png';

export const laundry = {
  // Astro 5 conserva el formato del SVG. Para las vistas sociales se usa su copia rasterizada.
  src: card,
  vector: clothes.src,
  alt: 'Una camiseta y dos calcetines se secan en el tendedero al sol.',
};

export const packing = {
  src: cutawayCard,
  vector: cutaway.src,
  alt: 'Mochila vista de perfil con el impermeable arriba, la comida junto al respaldo y el saco ligero en el fondo.',
};

export const drawings: Record<string, typeof laundry> = {
  '/ropa-del-camino/': laundry,
  '/ajustar-mochila-camino/': packing,
};
