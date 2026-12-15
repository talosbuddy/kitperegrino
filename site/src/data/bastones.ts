import type { Group } from './checklist';

export const bastonesChecklist: Group[] = [
  { title: 'Bastones de trekking', items: [
    { what: 'Bastones plegables de aluminio', name: 'Anykuu, aluminio 7075, plegables', asin: 'B08RYQLK92',
      why: 'alternas tramos en los que los usas con otros en los que quieres guardarlos dentro de la mochila.',
      drawback: 'Mide el largo plegado y prueba el bloqueo con guantes. Que entren en la mochila no implica que puedas subirlos a la cabina del avión.',
      alternative: 'Prueba un par prestado. Si vuelas, consulta las condiciones de facturación y el coste de alquilarlos en destino.' },
    { what: 'Bastones telescópicos de aluminio', name: 'Alpin Loacker Expedition Pro, aluminio', asin: 'B07Z92HJ49',
      why: 'quieres variar el largo sin desmontar los tramos según el terreno.',
      drawback: 'El largo recogido puede sobresalir de tu equipaje. Comprueba que las palancas se bloquean al apoyar peso.',
      alternative: 'Si ya tienes bastones regulables, revisa sus cierres y mide el largo plegado antes de cambiar de modelo.' },
    { what: 'Bastones telescópicos de fibra de carbono', name: 'Foxelli, 100 % carbono, cierres de palanca', asin: 'B01IC7XZ68',
      why: 'das prioridad al peso de lo que llevas en las manos y ya sabes qué empuñadura te resulta cómoda.',
      drawback: 'Que el tubo sea de carbono no garantiza un par más ligero. Compara el peso de los dos bastones con sus accesorios.',
      alternative: 'Prueba un modelo de aluminio con un agarre que te guste antes de pagar por una reducción de gramos.' },
  ]},
  { title: 'Tacos y transporte', items: [
    { what: 'Tacos de goma de repuesto', name: 'OTraki puntas de goma para bastones', asin: 'B08NSW7R43',
      why: 'usas bastones sobre tramos duros y las conteras actuales están gastadas.',
      drawback: 'El diámetro y la forma de la punta tienen que ser compatibles. Un taco mal ajustado puede soltarse.',
      alternative: 'Lleva tus bastones a una tienda y prueba una pareja de recambio antes de comprar un paquete entero.' },
    { what: 'Funda de transporte para bastones', name: 'Chris.W bolsa de transporte para bastones (76 cm)', asin: 'B07Z5YV9TM',
      why: 'necesitas agrupar los bastones y proteger las puntas durante el transporte.',
      drawback: 'Una funda no garantiza que la aerolínea admita bastones en cabina. Comprueba medidas, condiciones y coste antes de viajar.',
      alternative: 'Si caben protegidos dentro del equipaje facturado, pregunta si puedes llevarlos allí.' },
  ]},
];

export const bastonesFaqs = [
  { q: '¿Merece la pena llevar bastones al Camino de Santiago?', a: 'Para la mayoría, sí: reparten parte del esfuerzo entre brazos y piernas, alivian las rodillas en las bajadas largas (Alto del Perdón, O Cebreiro, la bajada a Molinaseca) y dan equilibrio en barro y piedra suelta. Si no te gustan, no son obligatorios: pruébalos en casa con la mochila cargada antes de decidir.' },
  { q: '¿Uno o dos bastones para el Camino?', a: 'Dos. Con un solo bastón el apoyo es asimétrico y no frenas igual en las bajadas. El bordón tradicional de madera es un recuerdo bonito, pero para caminar varias semanas funcionan mejor dos bastones de trekking ligeros y regulables.' },
  { q: '¿Se pueden llevar bastones de senderismo en el avión?', a: 'Depende del tipo y de la compañía. AENA indica que los bastones de senderismo plegables se pueden llevar en el equipaje de mano, dentro de la maleta, para pasarlos por el escáner. Vueling solo admite en cabina los plegables y pide facturar los telescópicos. Cada aerolínea fija sus normas y el personal de seguridad puede denegar un objeto que le suscite recelo, así que consulta a tu compañía antes de volar.' },
  { q: '¿A qué altura hay que poner los bastones?', a: 'Con la punta en el suelo junto al pie, el codo debe quedar en ángulo recto (90°). En subidas largas acórtalos unos centímetros y en bajadas alárgalos; en llano, vuelve a la medida base. Si dudas entre dos medidas, elige la más corta para no cargar los hombros.' },
  { q: '¿Bastones de trekking o de marcha nórdica para el Camino?', a: 'De trekking. Los de marcha nórdica están pensados para una técnica de empuje hacia atrás, con dragonera tipo guante y a menudo longitud fija. Los de trekking se regulan, admiten tacos y rosetas, y sirven para frenar en las bajadas, que es donde más ayudan en el Camino.' },
  { q: '¿Hay que poner tacos de goma a los bastones?', a: 'En asfalto, adoquín y piedra lisa, sí: agarran más, protegen la punta y hacen menos ruido. En barro, hierba o piedra suelta, la punta metálica clava mejor, así que quita el taco. Lleva un par de repuesto porque se pierden.' },
  { q: '¿Aluminio o carbono?', a: 'El carbono pesa menos y vibra menos; el aluminio aguanta mejor los golpes y, si se fuerza, suele doblarse en lugar de partirse. Para un primer Camino, un aluminio 7075 plegable es un buen equilibrio entre peso, resistencia y facilidad para volar.' },
];
