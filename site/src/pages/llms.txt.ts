import type { APIRoute } from 'astro';
import { PAGES } from '../data/site';
import { SITE } from '../data/schema';

export const GET: APIRoute = () => {
  const listing = (kind: 'tool' | 'method' | 'guide') => PAGES
    .filter(p => ('kind' in p && (p.kind === 'tool' || p.kind === 'method') ? p.kind : 'guide') === kind)
    .map(p => `- [${p.name}](${SITE}${p.path}) — ${p.summary} Revisión del ${p.modified}.`)
    .join('\n');
  const body = `# KitPeregrino

> [KitPeregrino](${SITE}/) ayuda a preparar el Camino de Santiago en español. Permite comparar el equipo que ya tienes, sumar el peso de la mochila y calcular el coste del viaje.

Confirma los avisos, las condiciones de viaje y los servicios con las fuentes enlazadas para tu fecha y tu recorrido.

## Preparar el equipo

- [Kit del peregrino](${SITE}/#kit) — Compara el peso y el precio de cuatro piezas para caminar de albergue en albergue. El peso incluye las piezas que ya tienes y el presupuesto solo las pendientes. Precios de referencia para España.

## Calculadoras

${listing('tool')}

## Equipo, rutas y preparación

${listing('guide')}

## Criterios editoriales

${listing('method')}

## Fuentes de consulta

- [Oficina del Peregrino](https://oficinadelperegrino.com/) — Contador de llegadas de hoy.
- [Panel de la Oficina del Peregrino](https://oficinadelperegrino.com/estadisticas-nueva/) — Acumulados y último día registrado. Comprueba la fecha de corte.
- [La Compostela](https://oficinadelperegrino.com/peregrinacion/la-compostela/) — Condiciones de distancia, recorrido y acreditación.
- [Mapa del sitio](${SITE}/sitemap.xml)
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
