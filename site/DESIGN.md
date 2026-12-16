# KitPeregrino · Guía visual

La portada abre el viaje con una fotografía del Camino. Las guías ayudan a elegir y las calculadoras dan prioridad a los campos y al resultado. Las tres vistas comparten tipografía, navegación y enlaces.

## Color y tipo

| Uso | Referencia en `src/layouts/Base.astro` |
| --- | --- |
| Fondo de lectura | `--surface` #FCFAF5 y `--surface-low` #F5F3EA |
| Título y enlaces | `--primary` #103828 |
| Texto y texto secundario | #182B21 y #3E4C43 |
| Referencias y pies | `--muted-ink` #556259 sobre fondo claro |
| Acción sobre la foto | `--sun` #F7CA56 con texto #172F21 |
| Separación | `--outline-variant` #CFD4C9. Para controles, `--outline` #68776A |
| Tipos locales | Fraunces 600 en titulares. Proza Libre 400 y 600 en lectura y controles. DM Mono 500 en datos que lo requieren |

El cuerpo mide 17 px en escritorio y 16,5 px en móvil. Limitar la lectura larga al ancho de `.narrow`. Los pies de foto y las referencias ocupan un segundo plano con enlaces y contraste suficiente.

## Composición

- Portada. Una sola escena, con el título en el cielo, el caminante visible y «Preparar mi kit» en primer lugar. Comprobar el recorte real en vertical, horizontal y panorámico. Mantener una alternativa de fondo si falla la imagen.
- Selección. Las cuatro ilustraciones de `public/equipo/` explican categorías de equipo. Los selectores y la comparación de importes funcionan con teclado. En móvil se puede saltar al total y volver al kit desde las calculadoras.
- Guías. Combinar el título, la respuesta y una fotografía solo cuando explique el lugar o el equipo. Las alertas estacionales tienen prioridad. Los apartados se distinguen con blancos, líneas y títulos.
- Comparativas. Alinear equipo y uso, qué comprobar y alternativa. En móvil mantener los rótulos al pasar a una columna. Reservar las tablas desplazables para datos que requieran columnas.
- Calculadoras. Mostrar la unidad y la etiqueta fuera del campo. Mantener juntos el total, el desglose y la acción para resolver errores. Un campo inválido impide dar un total completo.
- Interacción. Foco visible, enlaces de texto reconocibles y acciones principales con área táctil de al menos 44 px de alto. Respetar la preferencia de movimiento reducido.

## Fotografía y prueba

Usar originales documentados en `src/data/photos.ts`, con pie y enlace a `/creditos-fotos/`. El componente `Photo.astro` genera variantes locales AVIF, WebP y JPEG. Solo la primera foto de la vista recibe prioridad de carga. Para redes, usar imágenes cuya licencia admita compartirlas sin el pie.

Desde este directorio, ejecutar `npm run build`, `npm run check:dist` y `npm test`. Revisar desde 320 px hasta escritorio, la navegación con teclado, las anclas bajo la cabecera, los enlaces, el contraste sobre cada recorte y la lectura sin fotografías.
