import type { APIRoute } from 'astro';
import { PAGES } from '../data/site';
import { SITE } from '../data/schema';

export const GET: APIRoute = () => {
  const body = `# KitPeregrino

> Guías prácticas en español de España para preparar el Camino de Santiago: checklists curadas con el porqué de cada artículo y un kit para añadir al carrito de Amazon.es en un clic. Sin precios. Contiene enlaces de afiliado de Amazon.

Cada producto recomendado se comprueba en su ficha de Amazon.es antes de publicarlo. Los artículos que se venden por talla o color se recomiendan pero no entran en el carrito de un clic. No publicamos estadísticas sin fuente primaria.

## Guías publicadas

${PAGES.map(p => `- [${p.title}](${SITE}${p.path}): ${p.summary} (actualizada ${p.modified})`).join('\n')}

## Datos clave

- Compostela: últimos 100 km continuos a pie o a caballo, o 200 km en bicicleta, por un mismo camino y en dirección a Santiago, con la credencial sellada. Es gratuita y se recoge en persona. Fuente: https://oficinadelperegrino.com/peregrinacion/la-compostela/
- Peso de la mochila: objetivo en torno al 10 % del peso corporal, con agua y comida, y nunca más de 10 kg (recomendación de la web oficial del Camino de la Xunta de Galicia). Calculadora: ${SITE}/calculadora-peso-mochila/ Fuente: https://www.caminodesantiago.gal/es/preparate/consejos-y-recomendaciones
- Bastones en avión: AENA admite los bastones de senderismo plegables en el equipaje de mano, dentro de la maleta; cada aerolínea fija sus normas (Vueling pide facturar los telescópicos). Fuentes: https://www.aena.es/es/pasajeros/equipajes-controles/equipaje-mano.html y https://help.vueling.com/hc/es/articles/20955280277521-Objetos-permitidos-como-equipaje-de-mano
- Peregrinos: 530.716 registrados en 2025 en la Oficina del Peregrino (panel oficial, consultado el 2026-12-10); Camino Francés 241.995 (45,6 %); a pie 491.887; en bici 21.042. 2026 (provisional): 572.869 hasta el 2026-12-14 (consultado el 2026-12-15). Página: ${SITE}/estadisticas-camino-de-santiago/ Fuente: https://oficinadelperegrino.com/estadisticas-nueva/
- Capacidad de mochila: 30-35 L de primavera a otoño; 35-40 L en invierno.

## Por dónde empezar

- Primer Camino: ${SITE}/mochila-del-camino/ y luego ${SITE}/calzado/
- Elegir ruta: ${SITE}/frances-vs-portugues/
- Presupuesto y etapas (calculadora: etapas, km por etapa, presupuesto total y coste por etapa): ${SITE}/calculadora-presupuesto-camino/
- Estadísticas oficiales (peregrinos por año, ruta, mes, medio y perfil): ${SITE}/estadisticas-camino-de-santiago/
- Según la época: ${SITE}/camino-en-verano/ o ${SITE}/camino-en-invierno/
- Qué ropa llevar (3 capas, mudas, merino o sintético): ${SITE}/ropa-del-camino/
- Calcetines (merino o sintético, grosor por época, de dedos, doble calcetín, cuántos pares): ${SITE}/calcetines-camino-de-santiago/
- Bastones (si llevarlos, plegables o telescópicos, altura, tacos, avión): ${SITE}/bastones-camino-de-santiago/
- Saco sábana o saco de dormir según la época: ${SITE}/saco-sabana-camino-de-santiago/
- Qué bicicleta llevar: ${SITE}/bicicleta-camino-de-santiago/
- Con niños: ${SITE}/camino-en-bici-y-con-ninos/
- Etapas del Camino Portugués (6 etapas oficiales de Tui a Santiago, 118,8 km según la Xunta; Costa desde A Guarda, 163,1 km; tramos de Oporto a Valença): ${SITE}/etapas-camino-portugues/
- Credencial del peregrino (dónde conseguirla, precio oficial, sellos, Compostela vs certificado de distancia, credencial digital): ${SITE}/credencial-del-peregrino/
- Glosario y requisitos de la Compostela: ${SITE}/#glosario y ${SITE}/#compostela

## Opcional

- Mapa del sitio: ${SITE}/sitemap.xml
- Inicio: ${SITE}/
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
