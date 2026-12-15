import type { APIRoute } from 'astro';
import { PAGES } from '../data/site';
import { SITE } from '../data/schema';

export const GET: APIRoute = () => {
  const body = `# KitPeregrino

> Guías en español para preparar el Camino de Santiago. Listas de equipamiento por época y ruta, criterios de elección, alternativas y calculadoras de peso y presupuesto.

Las cifras de ejemplo son orientativas. Antes de viajar, confirma los avisos, requisitos y servicios con las fuentes oficiales enlazadas en cada guía.

## Guías publicadas

${PAGES.map(p => `- [${p.title}](${SITE}${p.path}): ${p.summary} (actualizada ${p.modified})`).join('\n')}

## Fuentes y alcance

- Requisitos para la Compostela: https://oficinadelperegrino.com/peregrinacion/la-compostela/ y ${SITE}/credencial-del-peregrino/
- Peso de la mochila y ejemplos: ${SITE}/calculadora-peso-mochila/
- Transporte de bastones: ${SITE}/bastones-camino-de-santiago/#avion
- Estadísticas y fecha de corte: ${SITE}/estadisticas-camino-de-santiago/ Fuente: https://oficinadelperegrino.com/estadisticas-nueva/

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
