import { activeStore, productLink } from '../lib/affiliate.mjs';

export const AFFILIATE_TAG = 'XXXX-21';
// Activar solo con la tienda autorizada y revisar cada ficha antes de enlazarla.
// La lista de candidatos de las guías no acredita disponibilidad ni valida un producto.
const store = {
  approved: false,
  tag: AFFILIATE_TAG,
  reviewed: {} as Record<string, { name: string; reviewedOn: string }>,
};
export const hasAffiliateProgram = activeStore(store);
export const reviewedProduct = (asin: string) => productLink(store, asin);

export const guides = [
  { slug: 'calzado', title: 'Calzado para el Camino', desc: 'Prueba botas o zapatillas con la mochila cargada y comprueba la talla al bajar una cuesta.' },
  { slug: 'calcetines-camino-de-santiago', title: 'Calcetines de senderismo', desc: 'Compara el grosor, las costuras y el tiempo de secado para decidir cuántos pares llevar.' },
  { slug: 'ropa-del-camino', title: 'Ropa y colada', desc: 'Calcula cuántas mudas necesitas entre lavados y combina las capas para el frío o la lluvia.' },
  { slug: 'bastones-camino-de-santiago', title: 'Bastones para caminar', desc: 'Compara plegables y telescópicos, ajusta la altura y revisa cómo llevarlos en avión.' },
  { slug: 'saco-sabana-camino-de-santiago', title: 'Saco sábana o saco de dormir', desc: 'Elige según la temperatura del dormitorio y la ropa de cama que te ofrezcan.' },
  { slug: 'botiquin-y-ampollas', title: 'Botiquín y ampollas', desc: 'Prepara el material de cura y aprende cuándo conviene parar y pedir ayuda.' },
  { slug: 'kit-de-albergue', title: 'Dormir en albergues', desc: 'Qué preguntar antes de llegar y qué llevar para la ducha, la colada y el descanso.' },
  { slug: 'camino-en-verano', title: 'El Camino en verano', desc: 'Organiza los horarios y las paradas para reponer agua. Reconoce las señales de alarma por calor.' },
  { slug: 'camino-en-invierno', title: 'El Camino en invierno', desc: 'Calcula las horas de luz, comprueba los tramos abiertos y elige las capas de abrigo.' },
  { slug: 'frances-vs-portugues', title: 'Camino Francés o Portugués', desc: 'Compara los tramos desde Sarria y Tui y cómo cambia el equipo según la ruta.' },
  { slug: 'bicicleta-camino-de-santiago', title: 'El Camino en bicicleta', desc: 'Compara gravel, bicicleta de montaña y trekking. Revisa las alforjas y el transporte.' },
  { slug: 'camino-en-bici-y-con-ninos', title: 'El Camino con niños', desc: 'Adapta las etapas al ritmo de los niños y prepara el equipo para ir a pie o en bici.' },
  { slug: 'credencial-del-peregrino', title: 'Credencial del peregrino', desc: 'Dónde conseguirla, cuándo sellarla y cómo protegerla de la lluvia.' },
  { slug: 'etapas-camino-portugues', title: 'Etapas del Camino Portugués', desc: 'Compara las distancias desde Tui, A Guarda y Oporto y elige dónde empezar.' },
] as const;
export const PUBLISHED = new Set<string>(['calzado', 'botiquin-y-ampollas', 'camino-en-invierno', 'kit-de-albergue', 'camino-en-verano', 'frances-vs-portugues', 'bicicleta-camino-de-santiago', 'camino-en-bici-y-con-ninos', 'ropa-del-camino', 'bastones-camino-de-santiago', 'saco-sabana-camino-de-santiago', 'calcetines-camino-de-santiago', 'credencial-del-peregrino', 'etapas-camino-portugues']);
export const PAGES = [
  { path: '/mochila-del-camino/', name: 'Mochila del Camino', title: 'Mochila del Camino de Santiago: qué llevar, litros y peso', summary: 'Lista para preparar la mochila del Camino de Santiago. Elige los litros, calcula el peso con agua y comida y ajusta la ropa a los días entre coladas.', published: '2026-10-28', modified: '2026-12-15' },
  { path: '/calzado/', name: 'Calzado', title: 'Calzado del Camino de Santiago: botas, zapatillas y talla', summary: '¿Botas o zapatillas para el Camino de Santiago? Compara el terreno, comprueba la talla en bajada y prueba los calcetines antes de salir.', published: '2026-10-30', modified: '2026-12-15' },
  { path: '/botiquin-y-ampollas/', name: 'Botiquín y ampollas', title: 'Botiquín para el Camino de Santiago y cuidado de las ampollas', summary: 'Qué llevar en el botiquín del Camino de Santiago, cómo proteger una ampolla abierta o cerrada y cuándo pedir atención sanitaria.', published: '2026-10-30', modified: '2026-12-15' },
  { path: '/camino-en-invierno/', name: 'Camino en invierno', title: 'Camino de Santiago en invierno: qué llevar y qué ruta', summary: 'Cómo elegir ruta, calcular las horas de marcha y confirmar albergue en invierno. Ropa por capas, lluvia y cierre de la ruta de Napoleón.', published: '2026-10-30', modified: '2026-12-15' },
  { path: '/kit-de-albergue/', name: 'Kit de albergue', title: 'Qué llevar al albergue del Camino para dormir mejor', summary: 'Qué llevar a un albergue del Camino, cómo elegir saco y qué hacer ante las chinches. Consulta precios, horarios y normas de la red de la Xunta.', published: '2026-10-30', modified: '2026-12-15' },
  { path: '/camino-en-verano/', name: 'Camino en verano', title: 'Camino de Santiago en verano: horarios, agua y calor', summary: 'Cómo organizar las etapas del Camino en verano, verificar los puntos de agua y pedir ayuda ante un posible golpe de calor.', published: '2026-10-30', modified: '2026-12-15' },
  { path: '/frances-vs-portugues/', name: 'Francés o Portugués', title: 'Camino Francés o Portugués: cuál elegir (comparativa)', summary: '¿Sarria o Tui? Compara las seis etapas de cada Camino, cuándo toca caminar más y qué cambia si sales de Oporto o de Saint-Jean-Pied-de-Port.', published: '2026-10-30', modified: '2026-12-15' },
  { path: '/bicicleta-camino-de-santiago/', name: 'Bicicleta para el Camino', title: 'Bicicleta para el Camino de Santiago: ¿gravel, MTB o trekking?', summary: '¿Gravel, MTB o trekking para el Camino de Santiago? Compara el terreno, calcula el peso de las alforjas y consulta cómo llevar tu bici en tren.', published: '2026-11-11', modified: '2026-12-15' },
  { path: '/camino-en-bici-y-con-ninos/', name: 'Camino con niños', title: 'Camino de Santiago con niños: etapas a pie o en bici', summary: 'Elige etapas que podáis acortar, confirma dónde dormir y reparte la carga. Qué comprobar si vais con niños a pie, en bici o con asiento infantil.', published: '2026-10-30', modified: '2026-12-15' },
  { path: '/ropa-del-camino/', name: 'Ropa del Camino', title: 'Ropa para el Camino de Santiago', summary: 'Qué ropa llevar al Camino de Santiago y cuántas mudas necesitas según la colada, el frío y la lluvia. Compara merino, tejidos sintéticos y pantalones.', published: '2026-11-09', modified: '2026-12-15' },
  { path: '/bastones-camino-de-santiago/', name: 'Bastones para el Camino', title: 'Bastones para el Camino de Santiago: cuáles llevar', summary: 'Decide si llevar bastones al Camino. Compara plegables y telescópicos, ajusta la altura y consulta los requisitos para llevarlos en avión.', published: '2026-11-16', modified: '2026-12-15' },
  { path: '/saco-sabana-camino-de-santiago/', name: 'Saco sábana para el Camino', title: 'Saco sábana para el Camino de Santiago: cuál llevar', summary: 'Elige saco sábana o saco de dormir para el Camino según la cama y el frío. Compara los tejidos, la temperatura de confort y el peso de cada opción.', published: '2026-11-23', modified: '2026-12-15' },
  { path: '/calcetines-camino-de-santiago/', name: 'Calcetines para el Camino', title: 'Calcetines para el Camino de Santiago: cuáles llevar', summary: 'Calcetines de merino o sintéticos para el Camino. Decide el grosor, cuántos pares llevar y cómo probarlos con el calzado y secarlos en el albergue.', published: '2026-11-30', modified: '2026-12-15' },
  { path: '/credencial-del-peregrino/', name: 'Credencial del peregrino', title: 'Credencial del peregrino: dónde conseguirla y cómo sellarla', summary: 'Dónde pedir la credencial oficial, cuántos sellos necesitas a pie o en bici y cómo retomar las etapas si haces el Camino en varios viajes.', published: '2026-12-13', modified: '2026-12-15' },
  { path: '/etapas-camino-portugues/', name: 'Etapas del Camino Portugués', title: 'Etapas del Camino Portugués: desde Tui, Oporto y por la Costa', summary: 'Seis etapas desde Tui y ocho desde A Guarda. Compara los kilómetros y tiempos de cada una, los tramos desde Oporto y cómo cruzar el Miño.', published: '2026-12-14', modified: '2026-12-15' },
  { path: '/calculadora-peso-mochila/', name: 'Calculadora del peso de la mochila', title: 'Calculadora del peso de la mochila del Camino de Santiago', summary: 'Calculadora del peso de la mochila del Camino de Santiago: mete tu peso corporal, marca lo que llevas con gramos editables y comprueba en vivo si pasas del 10 % recomendado (tope de 10 kg), con agua y comida incluidas y consejos para quitar peso.', published: '2026-12-09', modified: '2026-12-15', kind: 'tool' },
  { path: '/calculadora-presupuesto-camino/', name: 'Calculadora de presupuesto y etapas', title: 'Calculadora de presupuesto y etapas del Camino de Santiago', summary: 'Calcula los días y el coste por persona del Camino de Santiago. Elige tu ruta, indica el ritmo, ajusta las noches de alojamiento y suma ida y vuelta.', published: '2026-12-11', modified: '2026-12-15', kind: 'tool' },
  { path: '/estadisticas-camino-de-santiago/', name: 'Estadísticas del Camino de Santiago', title: 'Estadísticas Oficina del Peregrino: número de peregrinos 2026', summary: 'Consulta las llegadas a Santiago por año, ruta, mes y punto de partida. Incluye la fecha de corte de 2026 y el enlace al contador de la Oficina.', published: '2026-12-10', modified: '2026-12-15', kind: 'article' },
  { path: '/ajustar-mochila-camino/', name: 'Ajustar la mochila', title: 'Cómo ajustar la mochila para el Camino de Santiago', summary: 'Aprende a colocar el cinturón, los tirantes y el peso de la mochila. Prueba qué cambiar si te roza la cadera, rebota al bajar o te tira de los hombros.', published: '2026-11-09', modified: '2026-12-15', kind: 'article' },
  { path: '/poncho-o-chubasquero-camino/', name: 'Poncho o chubasquero', title: 'Poncho o chubasquero para el Camino: cómo elegir', summary: 'Compara cómo cubren el poncho y el chubasquero con lluvia, viento y mochila. Haz cinco pruebas en casa antes de elegir el impermeable del Camino.', published: '2026-11-09', modified: '2026-12-15', kind: 'article' },
  { path: '/como-seleccionamos/', name: 'Cómo seleccionamos', title: 'Cómo seleccionamos el equipo en KitPeregrino', summary: 'Cómo decidir si una prenda o un accesorio merece sitio en la mochila. Criterios de selección, limitaciones, alternativas y política de enlaces.', published: '2026-11-09', modified: '2026-12-15', kind: 'method' },
  { path: '/sobre-kitperegrino/', name: 'Sobre KitPeregrino', title: 'Sobre KitPeregrino', summary: 'Qué ofrece KitPeregrino, cómo se preparan las guías de equipo y dónde consultar las fuentes y los criterios editoriales.', published: '2026-11-09', modified: '2026-12-15', kind: 'method' },
] as const;
export const pageMeta = (path: string) => PAGES.find(p => p.path === path)!;
