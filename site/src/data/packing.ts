/** Datos de un ejemplo editable. No representan modelos concretos ni pesos medidos. */
type Piece = { id: string; name: string; g: number; guide?: string; skip?: boolean };
type Section = { title: string; hint: string; items: Piece[] };

export const equipment: Section[] = [
  { title: 'Ropa de recambio', hint: 'Pon los gramos de una sola prenda o de un par de calcetines. La colada ajusta la cantidad de las tres primeras filas.', items: [
    { id: 'camisetas', name: 'Camiseta', g: 150, guide: '/mochila-del-camino/#equipo-camiseta-de-secado-rapido' },
    { id: 'interior', name: 'Muda de ropa interior', g: 60, guide: '/ropa-del-camino/#equipo-ropa-interior-de-secado-rapido' },
    { id: 'calcetines', name: 'Par de calcetines', g: 60, guide: '/calcetines-camino-de-santiago/' },
    { id: 'pantalon', name: 'Pantalón de recambio', g: 300, guide: '/ropa-del-camino/#equipo-pantalon-convertible' },
    { id: 'abrigo', name: 'Capa de abrigo', g: 350, guide: '/ropa-del-camino/#equipo-forro-polar-ligero-con-cremallera' },
    { id: 'gorra', name: 'Gorra o sombrero', g: 60, guide: '/camino-en-verano/#equipo-sombrero-de-ala-ancha' },
    { id: 'zapatillas', name: 'Segundo par de zapatillas', g: 700, guide: '/calzado/', skip: true },
  ] },
  { title: 'Mochila y lluvia', hint: 'Pesa la mochila vacía. Comprueba qué cubre tu impermeable y si la mochila ya trae funda.', items: [
    { id: 'mochila', name: 'Mochila vacía', g: 1200, guide: '/mochila-del-camino/#equipo-mochila-con-cinturon-lumbar-de-unos-30-a-35-l' },
    { id: 'chubasquero', name: 'Chubasquero o poncho', g: 350, guide: '/poncho-o-chubasquero-camino/' },
    { id: 'funda', name: 'Funda para la lluvia', g: 150, guide: '/mochila-del-camino/#equipo-funda-de-lluvia-para-la-mochila' },
    { id: 'bolsas', name: 'Bolsas para mantener la ropa seca', g: 100, guide: '/mochila-del-camino/#equipo-bolsas-estancas-para-ropa-y-saco' },
  ] },
  { title: 'Para dormir', hint: 'Pregunta qué ropa de cama incluye cada alojamiento. Pesa el saco que necesites con su funda.', items: [
    { id: 'saco', name: 'Saco de dormir o saco sábana', g: 400, guide: '/saco-sabana-camino-de-santiago/' },
    { id: 'toalla', name: 'Toalla', g: 250, guide: '/kit-de-albergue/#equipo-toalla-de-microfibra' },
    { id: 'chanclas', name: 'Chanclas', g: 300, guide: '/kit-de-albergue/#equipo-chanclas-de-ducha' },
    { id: 'tapones', name: 'Tapones para los oídos', g: 10, guide: '/kit-de-albergue/#equipo-tapones-para-los-oidos' },
    { id: 'frontal', name: 'Frontal con batería o pilas', g: 100, guide: '/mochila-del-camino/#equipo-linterna-frontal-recargable' },
  ] },
  { title: 'Higiene y cuidado personal', hint: 'Incluye lo que necesites durante el viaje. Puedes sumar la medicación al peso del neceser sin anotar nombres.', items: [
    { id: 'neceser', name: 'Neceser completo', g: 400, guide: '/kit-de-albergue/#equipo-neceser-con-gancho' },
    { id: 'solar', name: 'Protector solar', g: 120, guide: '/camino-en-verano/#equipo-fotoprotector-de-alta-proteccion' },
    { id: 'botiquin', name: 'Botiquín personal', g: 250, guide: '/botiquin-y-ampollas/' },
  ] },
  { title: 'Documentos y electrónica', hint: 'Cuenta el móvil y los documentos solo si van en la mochila. Llévalos contigo al separarte de ella.', items: [
    { id: 'docs', name: 'Documentación y credencial', g: 100, guide: '/credencial-del-peregrino/' },
    { id: 'movil', name: 'Móvil, cargador y cable', g: 300 },
    { id: 'bateria', name: 'Batería externa', g: 200, skip: true, guide: '/camino-en-invierno/#equipo-bateria-externa-para-el-movil' },
    { id: 'libro', name: 'Libro o guía en papel', g: 300, skip: true },
  ] },
  { title: 'Agua y comida', hint: 'El agua y la comida son ejemplos de peso. Calcula lo que necesites según la etapa, el tiempo y los sitios donde puedas reponer.', items: [
    { id: 'botella', name: 'Botella o depósito vacío', g: 70, guide: '/mochila-del-camino/#equipo-botella-plegable' },
    { id: 'agua', name: 'Agua sin el envase', g: 1500 },
    { id: 'comida', name: 'Comida de la etapa', g: 400 },
  ] },
];
