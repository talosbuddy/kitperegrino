import type { Group } from './checklist';

export const botiquinChecklist: Group[] = [
  { title: 'Pies y ampollas', items: [
    { what: 'Apósitos hidrocoloides para ampollas', name: 'Compeed Ampollas Surtido', asin: 'B076C1QQCQ', why: 'el hidrocoloide crea un ambiente húmedo y protegido que amortigua la presión y alivia el dolor mientras la piel se regenera. El surtido trae varios tamaños, para el talón y para los dedos. Sigue las indicaciones del envase y consulta si hay signos de infección.' },
    { what: 'Barra antifricción', name: 'Compeed Stick Anti-fricción', asin: 'B07T2724KV', why: 'la ampolla aparece por fricción repetida: la barra reduce el roce donde la piel toca el calcetín. Pruébala con antelación y sigue las instrucciones de uso.', link: { pre: 'Más prevención en', href: '/calzado/', text: 'Calzado para el Camino' } },
    { what: 'Esparadrapo de tela', name: 'Salvelox Esparadrapo Textile', asin: 'B00TPLYV2S', why: 'protege de antemano una zona que empieza a calentarse (la «zona caliente» que anuncia la ampolla) y sujeta gasas o apósitos. Se corta con los dedos.' },
    { what: 'Suero fisiológico en monodosis', name: 'Senti2 Suero Fisiológico, 30 monodosis', asin: 'B00J9FNRWU', why: 'puede servir para la limpieza si el envase indica ese uso. Comprueba la caducidad y desecha cada monodosis abierta.' },
    { what: 'Tiritas surtidas resistentes al agua', name: 'Hansaplast Universal, 40 surtido', asin: 'B01LCU4AYI', why: 'cubren cortes y rozaduras pequeñas sin gastar un Compeed. Los 4 tamaños cubren las curas más habituales.' },
    { what: 'Tijeras de punta roma', name: 'Tijeras de enfermería, 15,5 cm', asin: 'B09VL8MN14', why: 'cortan esparadrapo, gasas y apósitos a medida, y con la punta redonda no te pinchas al recortar junto a una ampolla. Llévalas en el equipaje facturado si vuelas.' },
    { what: 'Pinzas de precisión', name: 'Beter pinzas punta cangrejo', asin: 'B00U8QYLTC', why: 'permiten manipular material pequeño. Evita usarlas para retirar piel de una ampolla.', drawback: 'La punta ancha puede ser poco precisa.', alternative: 'Para las garrapatas consulta las indicaciones de Sanidad.', link: { pre: 'Ver', href: '/camino-en-verano/#insectos-garrapatas', text: 'cómo actuar ante una picadura' } },
  ]},
  { title: 'Dolor y músculos', items: [
    { what: 'Venda cohesiva de 5 cm', name: 'Venda cohesiva (blanco)', asin: 'B09KS31HTX', why: 'permite sujetar un apósito sin adhesivo sobre la piel. Consulta cómo colocarla sin apretar.' },
    { what: 'Cinta de kinesiología', name: 'Kinesiotape, 3 rollos de 5 m × 5 cm', asin: 'B0CWNRVTF2', why: 'muchos peregrinos la usan como «segunda piel» sobre zonas de roce o para sentir sujeción en rodillas y tobillos. Solo merece la pena si sabes aplicarla o te la ha enseñado un fisio.' },
  ]},
  { title: 'Piel, sol e insectos', items: [
    { what: 'After sun en formato viaje', name: 'Babaria After Sun Aloe Vera 100 ml', asin: 'B0DW4H1RSC', why: 'puede aportar hidratación después de la exposición al sol. No protege frente a la radiación ni trata quemaduras.' },
    { what: 'Repelente de mosquitos', name: 'Relec Extra Fuerte 125 ml', asin: 'B09V35NLJG', why: 'en verano, en Galicia, junto a ríos y en las terrazas de los albergues, los mosquitos pican al atardecer. Mejor llegar a la etapa siguiente sin noches en vela.' },
  ]},
  { title: 'Lo personal', items: [
    { what: 'Botiquín base todo en uno', name: 'HONYAO Mini Botiquín 90 piezas', asin: 'B0B4GWF112', why: 'si prefieres una base ya hecha con gasas, vendas y manta térmica, añade encima lo específico para pies (Compeed, barra antifricción). Lo dejamos fuera del kit para no duplicar.' },
  ]},
];

export const botiquinFaqs = [
  { q: '¿Qué llevar en el botiquín del Camino de Santiago?', a: 'Prepara apósitos para rozaduras y ampollas, gasas, esparadrapo, medicación habitual y documentación sanitaria. Ajusta el resto con tu farmacia según la ruta y tus necesidades.' },
  { q: '¿Cómo se cuida una ampolla en el Camino?', a: 'Para, elimina el roce, lávate las manos, limpia la zona y protégela con un apósito. Conserva la piel y evita el calzado que causó la ampolla. Si duele mucho o parece infectada, busca atención sanitaria.' },
  { q: '¿Hay que pinchar las ampollas con aguja e hilo?', a: 'Evita hacerlo por tu cuenta. Abrir la ampolla puede favorecer una infección. Si es grande, está tensa o duele mucho, deja que la valore un profesional sanitario.' },
  { q: '¿Qué son los apósitos de un botiquín?', a: 'Son materiales que cubren y protegen una lesión. Una tirita, una gasa estéril y un hidrocoloide son tipos de apósito. Una farmacia puede orientarte sobre cuál usar.' },
  { q: '¿Qué hago si la ampolla se abre sola?', a: 'Lávate las manos y limpia la zona. Deja salir el líquido, conserva la piel que la recubre y cúbrela con un apósito limpio. Consulta si aparecen señales de infección.' },
  { q: '¿Puedo prevenir las rozaduras?', a: 'Prueba antes el calzado con los calcetines que vas a usar. Cámbialos si están mojados y revisa los pies al primer escozor. Si usas un producto antifricción, comprueba que lo toleras antes de salir.' },
  { q: '¿Cómo reduzco el peso del botiquín?', a: 'Pesa el conjunto y revisa qué material llevas por duplicado. Conserva tu medicación en su envase original y en cantidad suficiente para todo el viaje.' },
  { q: '¿Puedo contar con una farmacia al final de cada etapa?', a: 'Comprueba la ubicación y el horario antes de salir. No des por hecho que encontrarás una farmacia abierta cuando llegues.' },
  { q: '¿Cuándo ir al médico por una ampolla?', a: 'Pide atención si duele mucho, no mejora, aparece pus o calor local, se extiende el enrojecimiento o tienes fiebre. Si tienes diabetes o mala circulación, consulta pronto incluso si la lesión parece pequeña.' },
  { q: '¿Qué hago si necesito medicación durante el Camino?', a: 'Consulta antes del viaje con tu profesional sanitario. Lleva la medicación indicada, identificada y en su envase original, junto con la documentación necesaria. Si cruzas fronteras, comprueba las normas de los países de destino y tránsito.' },
];
