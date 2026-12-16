import clothes from '../assets/illustrations/colada.svg';
import card from '../assets/illustrations/colada.png';

export const laundry = {
  // Astro 5 conserva el formato del SVG. Para las vistas sociales se usa su copia rasterizada.
  src: card,
  vector: clothes.src,
  alt: 'Una camiseta y dos calcetines se secan en el tendedero al sol.',
};
