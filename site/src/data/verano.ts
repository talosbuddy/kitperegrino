import type { Group } from './checklist';

export const veranoChecklist: Group[] = [
  { title: 'Sol', items: [
    { what: 'Protector solar FPS 50 en formato viaje', name: 'Ecran Sunnique leche solar spray FPS 50, 100 ml', asin: 'B0BYSRLWPD', why: 'puedes llevarlo a mano para reaplicarlo siguiendo las indicaciones del envase.', drawback: 'El formato pequeño se agota antes.', alternative: 'Si ya tienes protector adecuado, comprueba la caducidad y la cantidad que te queda.' },
    { what: 'Bálsamo labial con FPS 50', name: 'Liposan Sun Protect FPS 50', asin: 'B0D42B5957', why: 'los labios se queman y se agrietan con sol y viento en la Meseta. Cabe en el bolsillo del pantalón para aplicarlo sin parar.' },
    { what: 'Cubrenuca para la gorra', name: 'CoolNES patente cubre cuello', asin: 'B071HLFHX8', why: 'convierte tu gorra en una tipo legionario: protege nuca y orejas, que es donde más se quema el peregrino. Se pone y se quita en segundos.' },
    { what: 'Sombrero de ala ancha', name: 'Columbia Bora Bora Booney', asin: 'B0CLPZ53XB', why: 'da sombra a cara, orejas y nuca a la vez y se ventila bien. Se vende por talla, por eso no está en el carrito.' },
    { what: 'Gafas de sol polarizadas', name: 'HAWKERS ONE Polarized', asin: 'B0BQ3QMK8C', why: 'reducen el deslumbramiento de pistas blancas y asfalto a mediodía y protegen del polvo. Se eligen por color, así que quedan fuera del kit.' },
  ]},
  { title: 'Agua y calor', items: [
    { what: 'Depósito de hidratación de 2 L', name: 'deuter Streamer 2.0', asin: 'B08JR1PPQH', why: 'puedes acceder al agua sin quitarte la mochila.', drawback: 'Cuesta ver cuánta agua queda y hay que limpiar el tubo.', alternative: 'Botellas accesibles en los bolsillos laterales.', link: { pre: 'Comprueba tu mochila en', href: '/mochila-del-camino/', text: 'Mochila del Camino' } },
    { what: 'Toallas refrescantes', name: 'Sukeen toallas refrescantes (4 uds.)', asin: 'B096MCG795', why: 'una tela húmeda puede refrescar la piel en una pausa a la sombra.', drawback: 'El juego ocupa espacio y no sustituye la prevención del golpe de calor.', alternative: 'Usa una toalla pequeña que ya lleves.' },
  ]},
];

export const veranoFaqs = [
  { q: '¿Es buena idea hacer el Camino de Santiago en verano?', a: 'Depende de tu ruta y del pronóstico. Comprueba los avisos de AEMET, evita el esfuerzo en las horas centrales y lleva un plan alternativo si el calor o la falta de agua hacen insegura la etapa.' },
  { q: '¿A qué hora empezar a caminar en verano?', a: 'En verano conviene empezar a caminar al amanecer, con luz suficiente, para terminar la etapa antes de las horas de más calor. A partir del mediodía el sol castiga, sobre todo en tramos sin sombra como la Meseta. Planifica llegar al albergue a primera hora de la tarde.' },
  { q: '¿Cuánta agua llevar en el Camino en verano?', a: 'No hay una cantidad universal. Valora la duración, el calor y el esfuerzo hasta el siguiente punto de agua potable confirmado, con margen para imprevistos. Si tienes dudas sobre hidratación o medicación, consulta a un profesional sanitario.' },
  { q: '¿Qué ropa llevar al Camino en verano?', a: 'En verano lleva ropa técnica ligera y transpirable que seque rápido: dos o tres camisetas, un pantalón corto y uno largo o convertible, calcetines técnicos y una prenda de abrigo ligera para las mañanas. Añade gorra o sombrero y un chubasquero ligero, sobre todo si terminas en Galicia.' },
  { q: '¿Cómo evitar un golpe de calor en el Camino?', a: 'Evita las horas de calor intenso y ajusta la etapa a los avisos. Ante un posible golpe de calor llama al 112 de inmediato, inicia el enfriamiento, no des nada de beber y sigue las instrucciones de emergencias. Puede haber confusión o pérdida de conocimiento incluso si la persona sigue sudando.' },
  { q: '¿Qué tramo del Camino es más duro en verano?', a: 'La Meseta, entre Burgos y León, es el tramo más duro en verano por el calor y los largos tramos sin sombra ni pueblos. Empieza aún más temprano en esas etapas, lleva más agua y protege cabeza y nuca. En Galicia el calor suele ser más suave, pero llueve más.' },
  { q: '¿Hay que reservar albergue en verano?', a: 'En verano conviene reservar en los albergues privados de las etapas más concurridas, sobre todo desde Sarria, porque muchos se llenan. Los albergues públicos no suelen admitir reserva y funcionan por orden de llegada. Llegar a primera hora de la tarde aumenta tus opciones de cama.' },
  { q: '¿Qué calzado usar en el Camino en verano?', a: 'En verano usa zapatillas de trekking transpirables ya probadas, mejor que botas pesadas e impermeables, porque el pie suda menos y se forman menos ampollas. Lleva calcetines técnicos de recambio y chanclas o sandalias para la tarde. Si notas una zona caliente en el pie, para y protégela.' },
  { q: '¿Es mejor el Francés o el Portugués en verano?', a: 'El Portugués por la costa suele ser más fresco que la Meseta del Francés; compáralos en nuestra guía Francés vs Portugués.' },
  { q: '¿Hay fuentes de agua en el Camino?', a: 'Comprueba que funcionen y que el agua esté señalizada como potable. Pregunta en el albergue por alternativas antes de salir.' },
  { q: '¿Cuál es el mejor mes para hacer el Camino de Santiago?', a: 'Turismo de España señala la primavera y el tramo de septiembre a octubre como las épocas más agradables, con temperaturas más suaves y menos lluvia. Julio y agosto también valen si evitas las horas centrales, sobre todo en la Meseta, pero hay más calor y más peregrinos.' },
  { q: '¿Hace mucho calor en Galicia en verano?', a: 'Menos que en la Meseta. En el aeropuerto de Santiago, AEMET da en agosto una máxima media de 24,7 °C; en Burgos, en el mismo mes, la máxima media es de 27,5 °C, y en las olas de calor el interior sube bastante más. En Galicia el calor es más suave, pero puede llover también en verano.' },
];
