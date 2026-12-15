import type { Group } from './checklist';

export const calcetinesChecklist: Group[] = [
  { title: 'Calcetines de merino (elige el grosor según la época)', items: [
    { what: 'Calcetines de merino ligeros', name: 'DANISH ENDURANCE, senderismo ligeros de lana merino, pack de 3', asin: 'B07D8WQRVW',
      why: 'te resulta cómoda la lana y prefieres poco grosor dentro de la zapatilla.',
      drawback: 'Comprueba el ajuste después del lavado. Incluso un tejido fino puede formar arrugas bajo el talón.',
      alternative: 'Prueba los calcetines sintéticos que ya utilizas en caminatas largas.' },
    { what: 'Calcetines de merino gruesos', name: 'Niorasen, lana merino térmicos sin costuras', asin: 'B0DMWC11BP',
      why: 'tienes espacio de sobra en el calzado y esperas días fríos.',
      drawback: 'Un calcetín grueso puede apretar los dedos o no secarse durante la noche. Pruébalo con el calzado de la ruta.',
      alternative: 'Lleva el grosor que ya te funciona y reserva un par seco para el final de la etapa.' },
  ]},
  { title: 'Calcetines de dedos y finos para doble capa', items: [
    { what: 'Calcetines con dedos separados', name: 'Injinji Trail Midweight Crew', asin: 'B07ZTY44WQ',
      why: 'notas roce entre los dedos y tienes espacio en la puntera para el tejido adicional.',
      drawback: 'Si la horma es estrecha pueden apretar más. Haz una salida de prueba antes de llevar varios pares.',
      alternative: 'Revisa la anchura de la zapatilla y prueba un calcetín liso sin costuras prominentes.' },
    { what: 'Calcetín interior fino', name: 'Fox River Wick Dry Alturas, ultraligero', asin: 'B001OPQ3DS',
      why: 'quieres probar dos capas y queda holgura suficiente en el calzado.',
      drawback: 'Una segunda capa puede dar calor o formar pliegues. Pruébala con el par exterior en una caminata real.',
      alternative: 'Empieza con un solo calcetín técnico bien ajustado. Añade la segunda capa solo si te funciona.' },
  ]},
  { title: 'Antirroces y colada', items: [
    { what: 'Barra antifricción', name: 'Compeed Stick Anti-fricción, 8 ml', asin: 'B07T2724KV',
      why: 'conoces tus zonas de roce y el producto te ha funcionado en piel sana durante los entrenamientos.',
      drawback: 'Puede irritar la piel y no corrige un calzado que aprieta. Evita estrenarla en plena etapa.',
      alternative: 'Para al notar el primer roce, revisa los pliegues del calcetín y ajusta el calzado.', link: { pre: 'Cómo curar una ampolla en ruta, en', href: '/botiquin-y-ampollas/', text: 'Botiquín y ampollas' } },
    { what: 'Tendedero de viaje con pinzas', name: 'Tendedero retráctil de viaje con 12 pinzas', asin: 'B0BJPNTXFJ',
      why: 'vas a lavar a mano y el alojamiento permite tender en un espacio habilitado.',
      drawback: 'No siempre hay dos puntos de anclaje. No cruces pasillos ni ocupes las literas con ropa mojada.',
      alternative: 'Pregunta por el tendedero común. Si lo hay, lleva solo dos o tres pinzas.' },
  ]},
];

export const calcetinesFaqs = [
  { q: '¿Qué calcetines son mejores para el Camino de Santiago?', a: 'Los mejores calcetines para el Camino son de lana merino o de fibra técnica sintética, sin costuras en la puntera, con algo de acolchado en talón y planta y de la talla exacta de tu pie. Evita el algodón. El grosor depende de la época: finos o medios en verano, medios en primavera y otoño y gruesos en invierno.' },
  { q: '¿Cuántos pares de calcetines hay que llevar al Camino de Santiago?', a: 'Tres pares bastan: uno puesto, otro secándose y otro de reserva. Lavas a mano cada tarde en el albergue. Si usas el sistema de doble calcetín, añade dos o tres pares de calcetín fino interior. En invierno, lleva un par seco solo para dormir.' },
  { q: '¿Calcetines de merino o sintéticos para el Camino?', a: 'Los dos funcionan. La merino retiene menos olor, regula mejor la temperatura y sigue abrigando húmeda, pero seca algo más despacio y se desgasta antes. Los sintéticos (poliamida, poliéster, Coolmax) secan muy rápido y son más resistentes. Muchos calcetines de trekking mezclan ambos.' },
  { q: '¿Se pueden usar calcetines de algodón en el Camino?', a: 'No es recomendable. El algodón absorbe el sudor, se queda húmedo pegado a la piel y tarda mucho en secar, y la piel húmeda y reblandecida es la que más se ampolla. Para caminar, usa merino o fibra técnica; el algodón, como mucho, para la tarde en el albergue.' },
  { q: '¿Los calcetines de dedos evitan las ampollas?', a: 'Ayudan con las ampollas entre los dedos, porque cada dedo va separado y no roza con el de al lado. No hacen milagros con las del talón o la planta, que dependen más del calzado y la talla. Pruébalos en tus entrenamientos antes del Camino: a algunas personas les resultan incómodos.' },
  { q: '¿Qué es el sistema de doble calcetín?', a: 'Consiste en llevar un calcetín fino interior (liner) de fibra sintética o merino debajo de un calcetín más grueso. El roce se produce entre los dos calcetines en lugar de entre el calcetín y la piel, y el fino saca el sudor hacia fuera. Es útil si tienes tendencia a las ampollas, pero obliga a probar el calzado con los dos puestos.' },
  { q: '¿Calcetines gruesos o finos para el Camino en verano?', a: 'En verano, finos o de grosor medio y transpirables: el pie se calienta e hincha más y un calcetín grueso aumenta el sudor y el roce. Busca merino ligero o fibra técnica y cámbiate de calcetín a media etapa si llegan húmedos. Los gruesos, para invierno.' },
  { q: '¿Cómo se lavan y secan los calcetines en el albergue?', a: 'Lávalos al llegar, con jabón en pastilla y agua templada, frotando bien la planta. Escúrrelos enrollándolos en la toalla de microfibra y tiéndelos al sol o al aire. Si por la mañana siguen húmedos, sujétalos con imperdibles por fuera de la mochila y ponte el par seco.' },
];
