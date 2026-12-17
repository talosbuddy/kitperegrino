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
  { q: '¿Me sirve mi bici para hacer el Camino de Santiago?', a: 'Si puedes hacer una salida con tus alforjas, subir una cuesta, frenar y girar con control en un terreno parecido al del viaje, tienes un buen punto de partida. Antes de decidir, revisa frenos, cubiertas, transmisión y fijaciones con tiempo para probar cualquier cambio.' },
  { q: '¿Puedo montar alforjas en una gravel sin ojales?', a: 'Depende del cuadro y de los sistemas que autorice el fabricante. Pide la referencia exacta para tu modelo y talla. Si no encuentras un montaje compatible, comprueba si puedes repartir el equipaje entre el cuadro, el manillar y el sillín sin interferir con la dirección, los cables o las ruedas.' },
  { q: '¿Qué anchura de cubierta elijo?', a: 'Mira qué medidas admiten el cuadro, la horquilla y las llantas. Si llevas guardabarros, comprueba también el espacio que queda con ellos montados. La anchura que marca el lateral puede variar al montar la cubierta en otra llanta.' },
  { q: '¿Cómo sé si la marcha más corta me servirá con alforjas?', a: 'Prueba la bici con el peso del viaje en una cuesta que conozcas. Si necesitas parar a los pocos metros, valora aligerar el equipaje, empujar en los tramos duros o consultar en el taller si tu transmisión admite un desarrollo más corto.' },
  { q: '¿Qué es un bicigrino?', a: 'Es el nombre que a veces recibe quien hace el Camino en bici, el bici peregrino. También verás «biciperegrino». Al consultar una guía, comprueba si los pasos, el firme y los desvíos se han descrito para ciclistas o para caminantes.' },
  { q: '¿Gravel o MTB para el Camino Francés?', a: 'Una gravel puede encajar si vas por asfalto y pistas compactas. Para caminos irregulares con piedra suelta, prueba una bici de montaña con suspensión delantera. Elige pensando en lo que puedes controlar en bajada con la bici cargada.' },
  { q: '¿Puedo hacer el Camino con una bicicleta eléctrica?', a: 'Comprueba que cada tramo admita tu tipo de bici y pregunta a los alojamientos si puedes cargarla. Si buscas la Compostela, consulta antes con la Oficina del Peregrino cómo se aplica el requisito a tu bicicleta y recorrido.' },
  { q: '¿Sirven los kilómetros de dos Caminos distintos para sumar 200 en bicicleta?', a: 'La Oficina del Peregrino exige continuidad por una misma ruta reconocida hacia Santiago. Puedes hacerla en distintos viajes si retomas el recorrido donde lo dejaste y lo acreditas con los sellos fechados.' },
  { q: '¿Cuántos sellos necesito si en bici cubro varias etapas de una guía a pie?', a: 'Si pedaleas en un día lo que una guía divide en varias jornadas a pie, cuenta los días en que viajas. En los últimos 200 km en bici necesitas al menos dos sellos fechados cada día. Si haces la distancia mínima, sella la salida y la llegada de cada etapa.' },
  { q: '¿Llegan los kilómetros desde Sarria o Tui para la Compostela en bici?', a: 'Esos dos tramos quedan por debajo de 200 km. Para el Francés, la Xunta cita Ponferrada. Para el Portugués Central, estudia una salida desde Oporto y confirma la distancia del trazado reconocido que vayas a seguir.' },
  { q: '¿Qué pregunto antes de alquilar una bicicleta?', a: 'Pide el modelo y la talla que te entregarán, qué accesorios incluye el precio, cómo funciona la asistencia, cuánto cuesta devolverla en Santiago y cuándo se recupera la fianza. Deja tiempo para ajustar la bici antes de empezar.' },
  { q: '¿Puedo subir la bicicleta entera al AVE?', a: 'Renfe exige que vaya plegada o desmontada. Si la desmontas, quita como mínimo una rueda, coloca el manillar paralelo al cuadro y usa una funda de hasta 140 × 90 × 40 cm. Añade el complemento gratuito de bicicleta al billete de AVE.' },
  { q: '¿Puedo usar una mochila en vez de alforjas?', a: 'Para una carga pequeña, prueba una mochila que te permita mirar hacia atrás sin que choque con el casco. Si te carga los hombros, comprueba si puedes llevar parte del equipo en bolsas compatibles con la bici.' },
  { q: '¿Tengo que llevar casco en el Camino en bici?', a: 'En España, desde el 1 de octubre de 2026, es obligatorio en vías interurbanas para ciclistas y pasajeros. Los menores de 16 años deben llevarlo en todas las vías. Comprueba que sea homologado o certificado, que quede ajustado y que se abroche bien.' },
  { q: '¿Puedo reservar un albergue público de la Xunta si voy en bicicleta?', a: 'La red pública de Galicia asigna las plazas al llegar. Quienes van en bici tienen por delante a las personas con limitaciones físicas y a quienes llegan a pie o a caballo. Averigua si hay sitio para guardar la bici y localiza una segunda opción.' },
];
