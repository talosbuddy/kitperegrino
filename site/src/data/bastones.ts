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
  { q: '¿Merece la pena llevar bastones al Camino de Santiago?', a: 'Prueba una cuesta con la mochila llena, con bastones y sin ellos. Si caminas con más equilibrio y puedes guardarlos sin que estorben, pueden compensarte. Si casi nunca los usas, cuenta el peso y el espacio que ocuparán.' },
  { q: '¿Uno o dos bastones para el Camino?', a: 'Si buscas apoyo con la mochila cargada, prueba dos. La Comisión Médica de la UIAA señala una ventaja de equilibrio con dos bastones al llevar carga. La utilidad depende del terreno, la práctica y lo que lleves encima.' },
  { q: '¿Se pueden llevar bastones de senderismo en el avión?', a: 'Depende del tipo y de la compañía. Aena incluye los de senderismo plegables en su listado orientativo. Vueling admite en cabina los plegables de trekking y exige facturar los telescópicos. Verifica la norma vigente en los aeropuertos de ida y vuelta y con tu aerolínea.' },
  { q: '¿A qué altura hay que poner los bastones?', a: 'En llano apoya la punta junto al pie, relaja el hombro y busca un ángulo cercano a 90° en el codo. Prueba a acortarlos en las subidas y alargarlos algo en los descensos dentro del rango del modelo.' },
  { q: '¿Bastones de trekking o de marcha nórdica para el Camino?', a: 'Para añadir apoyo con la mochila, prueba unos de senderismo regulables. Si ya haces marcha nórdica y quieres mantener la técnica, ensaya con la carga, los guanteletes y el terreno que encontrarás en ruta.' },
  { q: '¿Hay que poner tacos de goma a los bastones?', a: 'Prueba tacos compatibles en superficies duras para reducir el ruido. Comprueba el desgaste y el agarre antes de cargar peso, especialmente si el suelo está mojado. Respeta las normas locales.' },
  { q: '¿Aluminio o carbono?', a: 'Compara el peso del par completo, el precio y los repuestos de modelos de tu talla. Si la diferencia al caminar es pequeña, da prioridad a la comodidad del mango, la fiabilidad de los cierres y el largo recogido.' },
];
