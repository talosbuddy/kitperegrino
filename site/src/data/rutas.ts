import type { Group } from './checklist';

export const rutasChecklist: Group[] = [
  { title: 'Para el asfalto, el adoquín y la lluvia', items: [
    { what: 'Apósitos hidrocoloides para ampollas', name: 'Compeed Ampollas Surtido', asin: 'B076C1QQCQ',
      why: 'una ampolla por roce necesita protección y en farmacia te confirman que el apósito es adecuado.',
      drawback: 'No los uses para aplazar una consulta si hay pus, fiebre, dolor intenso o enrojecimiento que se extiende.',
      alternative: 'Pregunta por un apósito acolchado que se adapte al tamaño y a la zona de roce.', link: { pre: 'Revisa', href: '/botiquin-y-ampollas/', text: 'qué llevar para los pies' } },
    { what: 'Barra antifricción', name: 'Compeed Stick Anti-fricción', asin: 'B07T2724KV',
      why: 'conoces tus zonas de roce y el producto te ha funcionado en piel sana durante los entrenamientos.',
      drawback: 'Puede irritar la piel y no corrige un calzado que aprieta. Evita estrenarla en plena etapa.',
      alternative: 'Para al notar el primer roce, revisa los pliegues del calcetín y ajusta el calzado.' },
    { what: 'Bolsas estancas para ropa y saco', name: 'Shappy set de 6 bolsas secas', asin: 'B09C5FKFVD',
      why: 'quieres conservar una muda y el equipo de descanso secos aunque se moje la mochila.',
      drawback: 'Un cierre mal enrollado o una pequeña rotura dejan pasar agua. Prueba las bolsas con papel antes de confiarles el saco.',
      alternative: 'Reutiliza una bolsa interior resistente con cierre que hayas comprobado en casa.' },
  ]},
  { title: 'Para etapas con pocas zonas de sombra', items: [
    { what: 'Fotoprotector de alta protección', name: 'Ecran Sunnique FPS 50, 100 ml', asin: 'B0BYSRLWPD',
      why: 'vas a pasar horas al aire libre y necesitas proteger la piel descubierta de la radiación UVA y UVB.',
      drawback: 'Un envase de viaje puede quedarse corto al reaplicar. Revisa las indicaciones y no alargues la exposición por llevar crema.',
      alternative: 'Si tu producto habitual es adecuado y está en buen estado, calcula cuánto llevar. Compleméntalo con ropa y sombra.', link: { pre: 'Comprueba', href: '/camino-en-verano/', text: 'la protección frente al calor' } },
    { what: 'Cubrenuca para la gorra', name: 'CoolNES patente cubre cuello', asin: 'B071HLFHX8',
      why: 'tu gorra deja el cuello al descubierto en tramos sin sombra.',
      drawback: 'Al girar la cabeza puede limitar la visión lateral o desprenderse con el viento. Prueba el ajuste antes del viaje.',
      alternative: 'Un sombrero de ala ancha o una prenda ligera que cubra el cuello pueden cumplir esa función.' },
  ]},
];

export const rutasFaqs = [
  { q: '¿Cuál elijo si viajo por primera vez y voy a pie?', a: 'Si quieres empezar con menos de 19 km por día durante tres jornadas, fíjate en Tui. Si necesitas acortar la última jornada y estás acostumbrado a hacer más de 20 km, mira Sarria. Comprueba también cuál te deja llegar a tiempo el primer día.' },
  { q: '¿Cuántos kilómetros tiene el Camino Portugués?', a: 'Desde Lisboa, unos 600 km según Correos. Desde Oporto por el interior, unos 243 km como referencia. La Xunta publica 118,8 km para el tramo desde Tui y 163,1 km para la Costa desde A Guarda.' },
  { q: '¿Cuántos kilómetros tiene el Francés desde Saint-Jean-Pied-de-Port?', a: 'La propuesta de Correos suma 773 km y reparte la ruta en 31 jornadas. Las alternativas y los desvíos hasta el alojamiento cambian el recorrido.' },
  { q: '¿Qué Camino tiene menos etapas de más de 20 km desde Galicia?', a: 'En esta comparación, el Portugués desde Tui tiene dos etapas de más de 20 km. El Francés desde Sarria tiene tres. En ambos hay una jornada de unos 25 km.' },
  { q: '¿Puedo reservar una cama en un albergue público de la Xunta?', a: 'Esa red asigna las plazas al llegar según sus prioridades. Si necesitas garantizar la noche, busca un alojamiento que confirme la reserva y comprueba la hora límite de entrada.' },
  { q: '¿Qué ruta permite caminar junto al mar?', a: 'Si quieres caminar junto al Atlántico antes de llegar a Santiago, mira el Portugués de la Costa desde A Guarda. Si quieres llegar al mar después de Santiago, puedes organizar la continuación hacia Fisterra o Muxía.' },
  { q: '¿Necesito cambiar el equipo si cambio de ruta?', a: 'Revisa primero el terreno, el tiempo previsto y dónde vas a dormir. Puedes aprovechar el calzado y la mochila que ya te funcionan si los has probado con una carga y una distancia parecidas.' },
  { q: '¿Sirven Sarria y Tui para hacer los últimos 100 km a pie?', a: 'Sí. En las dos opciones hay distancia suficiente. Si vas a pedir la Compostela, asegúrate también de completar el trayecto exigido por una misma ruta, llevar los sellos y cumplir las demás condiciones de la Oficina del Peregrino.' },
  { q: '¿Puedo caminar de Sarria a Santiago en cinco días?', a: 'Sí, si adaptas las jornadas a tu capacidad y tienes dónde dormir. Al juntar las dos etapas más cortas de la tabla, por ejemplo, caminarías 29 km entre Palas de Rei y Arzúa en un día.' },
  { q: '¿Puedo obtener la Compostela en bici si salgo desde Sarria o Tui?', a: 'Con esas salidas no llegas al mínimo de 200 km en bicicleta. Elige un punto anterior en la misma ruta y comprueba las condiciones con la Oficina del Peregrino.' },
  { q: '¿Hay menos gente si salgo de Tui en agosto?', a: 'Las cifras anuales por ruta no permiten saber cuántas personas saldrán de Tui en tu fecha. Comprueba las plazas donde quieras dormir y prepara una segunda opción.' },
];
