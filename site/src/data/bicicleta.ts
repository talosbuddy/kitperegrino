import type { Group } from './checklist';

export const biciChecklist: Group[] = [
  { title: 'Carga', items: [
    { what: 'Alforjas traseras', name: 'M-Wave Amsterdam Double', asin: 'B001J3NH2K',
      why: 'tu bici tiene portabultos compatible y quieres repartir el equipaje entre ambos lados.',
      drawback: 'Las alforjas pueden tocar el talón al pedalear y cambian el manejo. Comprueba anclajes y límites de carga antes de salir.',
      alternative: 'Si ya tienes bolsas de cuadro o de sillín, prueba primero si admiten el volumen imprescindible.' },
  ]},
  { title: 'Reparación', items: [
    { what: 'Parches para cámara y desmontables', name: 'KOAREL kit de parches vulcanizados', asin: 'B0DMFKWQGK',
      why: 'las ruedas llevan cámara y sabes reparar un pinchazo antes de salir.',
      drawback: 'Un parche para cámara no sirve para todos los fallos de una cubierta ni para todos los sistemas sin cámara.',
      alternative: 'Lleva una cámara compatible y confirma dónde podrás pedir ayuda si no puedes seguir pedaleando.' },
    { what: 'Minibomba para bicicleta', name: 'Lezyne Pocket Drive', asin: 'B082MQQXCX',
      why: 'puedes conectarla a las válvulas de tus ruedas y alcanzar con ella la presión que necesita tu cubierta.',
      drawback: 'Con una bomba pequeña puede costar más hinchar una rueda de mucho volumen. Prueba ambas válvulas en casa.',
      alternative: 'En un grupo que viaja junto, comprobad si una bomba de las que tenéis sirve para todas las bicicletas.' },
    { what: 'Multiherramienta para bicicleta', name: 'Crank Brothers M19', asin: 'B0768NKHZ9',
      why: 'quieres resolver ajustes sencillos que ya has practicado en tu propia bici.',
      drawback: 'Más funciones añaden peso y pueden faltar justo las medidas que usa tu bicicleta. Deja los ajustes delicados a un taller.',
      alternative: 'Haz una lista de las llaves que necesitas y lleva las que ya tengas si ocupan menos.' },
  ]},
  { title: 'Seguridad', items: [
    { what: 'Luces delantera y trasera', name: 'REHKITTZ luces delantera y trasera recargables', asin: 'B09MKGPTVJ',
      why: 'necesitas ver y que te vean al pedalear, especialmente si empeora la visibilidad.',
      drawback: 'Las bolsas pueden tapar la luz trasera. Comprueba que se ve con el equipaje cargado y revisa reflectantes y autonomía.',
      alternative: 'Revisa los faros, soportes y pilas que ya tienes antes de sustituir el conjunto.' },
    { what: 'Candado de cable para la bici', name: 'GRIFEMA GA1204-12 candado con llave', asin: 'B0CKP5J77T',
      why: 'quieres agrupar el casco y otros accesorios en una parada con la bicicleta a la vista.',
      drawback: 'Un cable ligero ofrece poca resistencia al corte. Evita confiarle la bici durante la noche.',
      alternative: 'Confirma dónde podrás guardarla bajo llave y valora un cierre más resistente según el lugar.' },
  ]},
];

export const biciFaqs = [
  { q: '¿Qué bicicleta es mejor para el Camino de Santiago?', a: 'La opción más versátil es una bicicleta de montaña rígida o una gravel con cubiertas anchas y anclajes para portabultos, porque el trazado mezcla pistas de tierra, piedra suelta, barro y asfalto. Una de trekking va bien en asfalto y pistas fáciles, como gran parte del Portugués. La de carretera obliga a ir casi siempre por variantes asfaltadas.' },
  { q: '¿Qué bicicleta gravel es recomendable para hacer el Camino con alforjas?', a: 'Una gravel con anclajes para portabultos en el cuadro (y en la horquilla si quieres alforjas delanteras), paso de rueda para cubiertas anchas y mixtas, desarrollos cortos para subir cargado y frenos de disco. Si no tiene anclajes, ve ligero con bolsas de bikepacking. Respeta siempre la carga máxima que indique el fabricante del portabultos.' },
  { q: '¿Qué anchura de cubierta llevar para hacer el Camino en bici?', a: 'Depende de la bici y de lo que admita el cuadro. En gravel, unas mixtas de 40 a 45 mm son un buen punto de partida, y algo más anchas si vas cargado y tu cuadro lo permite. En montaña rígida, desde unos 54 mm (2,1 pulgadas) con algo de taco. En trekking, la parte ancha de lo habitual en esas bicis (37 a 52 mm), mejor con protección antipinchazos. Monta las cubiertas unos días antes y pruébalas con la carga real.' },
  { q: '¿Qué desarrollos necesito para subir con alforjas?', a: 'Lo importante es la marcha más corta. Con alforjas, busca que en esa marcha el plato tenga los mismos dientes que el piñón más grande o menos (relación 1:1 o más corta). Las de montaña suelen cumplirlo; muchas gravel de carácter rápido y algunas trekking no. Si la tuya se queda larga, un taller puede valorar cambiar el plato o el cassette.' },
  { q: '¿Qué es un bicigrino o biciperegrino?', a: 'Es como se llama al peregrino que hace el Camino de Santiago en bicicleta: también se dice bici peregrino. Lleva la misma credencial y puede dormir en albergues, pero para la Compostela necesita 200 km en bici en lugar de 100 a pie, con al menos dos sellos al día, y en los albergues públicos suele tener preferencia quien va a pie.' },
  { q: '¿Bici de montaña, gravel o trekking para el Camino Francés?', a: 'En el Francés, si quieres seguir el trazado original con piedra y barro, una montaña rígida es la más segura; una gravel con cubiertas anchas es más rápida en pistas compactas y asfalto. Con una trekking también se hace, tomando las variantes por carretera en los tramos más rotos.' },
  { q: '¿Se puede hacer el Camino de Santiago en bicicleta eléctrica?', a: 'Una eléctrica de montaña o trekking ayuda en las subidas con alforjas, pero tienes que planificar dónde cargar la batería cada noche y preguntar en el alojamiento si lo permite. Pesa mucho si se agota la batería. La página de requisitos de la Oficina del Peregrino habla de peregrinación en bicicleta sin detallar el caso de las eléctricas: consúltalo allí antes de salir si quieres la Compostela.' },
  { q: '¿Cuántos kilómetros hay que hacer en bici para la Compostela?', a: 'Según la Oficina del Peregrino, 200 km en las mismas condiciones que a pie: kilómetros continuos, en dirección a Santiago y por un mismo camino reconocido, sin mezclar rutas. La Compostela se recoge en persona en Santiago y es gratuita.' },
  { q: '¿Cuántos sellos hay que poner en la credencial yendo en bici?', a: 'Las preguntas frecuentes de la Oficina del Peregrino piden al menos 2 sellos por día en los últimos 200 km en bicicleta. Si haces solo la distancia mínima por etapas, sella además al inicio y al final de cada etapa, con la fecha.' },
  { q: '¿Desde dónde empezar el Camino en bicicleta para tener la Compostela?', a: 'En el Camino Francés, la web oficial de Turismo de Galicia indica Ponferrada como punto de inicio para quien va en bicicleta (Sarria, el clásico a pie, se queda corto). En el Portugués, Tui tampoco llega a 200 km; un punto habitual es Oporto, que en nuestra comparativa de rutas queda en torno a 240 km hasta Santiago. En cualquier ruta, elige un inicio que sume al menos 200 km continuos por el mismo camino.' },
  { q: '¿Es mejor alquilar o llevar tu propia bicicleta?', a: 'Con la tuya ya conoces la talla, el ajuste y el mantenimiento: compensa si está revisada, admite portabultos y puedes llevarla hasta el inicio. Alquilar evita el traslado y suele incluir alforjas y, a veces, la recogida en Santiago; pide la talla correcta, confirma qué cubre el seguro y revisa frenos, cubiertas y desarrollos el día de la entrega.' },
  { q: '¿Se puede llevar la bici en el tren hasta el inicio del Camino?', a: 'Consulta el tren concreto. Para una bici completa, Cercanías y Regional sin reserva dependen del espacio disponible. En Avant y Regional con reserva necesitas una plaza de bicicleta. En los servicios comerciales se exige plegarla o desmontarla. Comprueba las dimensiones y los complementos antes de pagar, especialmente en Avlo.' },
  { q: '¿Qué alforjas llevar y qué herramientas meter en ellas?', a: 'Un par de alforjas traseras con funda de lluvia suele bastar si vas ligero: reparte el peso entre los dos lados y lo más pesado abajo. Como herramientas, kit de parches con desmontables, minibomba, multiherramienta, una cámara de recambio de tu medida y válvula, y lubricante de cadena. Si ruedas tubeless, añade un kit de mechas.' },
  { q: '¿Es obligatorio el casco para hacer el Camino en bici?', a: 'En España, en vías interurbanas es obligatorio para quien conduce y para los pasajeros de la bici. Los menores de 16 años deben llevarlo en todo tipo de vías. Elige un casco homologado o certificado de tu talla y llévalo abrochado.' },
  { q: '¿Pueden dormir en albergues los peregrinos en bicicleta?', a: 'Sí, pero en muchos albergues públicos tienen prioridad quienes van a pie y el ciclista puede recibir cama más tarde, si quedan plazas. Por eso mucha gente reserva en albergues privados o pensiones con garaje o trastero para la bici. Lleva la credencial: es la que da acceso a los albergues de peregrinos.' },
];
