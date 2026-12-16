# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Personas que preparan el Camino de Santiago en español. Quien va a pie necesita decidir qué meter en la mochila, dónde dormir y cuánto gastar. Hay guías específicas para la bici y los viajes con niños.

## Product Purpose

Al acabar, el peregrino debe poder preparar una lista propia, conocer el peso de salida y revisar qué le falta. Puede ajustar el presupuesto a los días, las noches y el tramo elegido.

## Positioning

Una decisión práctica une la guía con el cálculo. La frecuencia de lavado y el tiempo de secado determinan las mudas. La carga suma el equipo, el agua y la comida. «Me falta» cuenta para el peso y lleva al criterio de elección de la pieza.

En la portada, «Ya lo tengo» mantiene el peso y descuenta el coste. «No lo llevo» descuenta ambos. El precio orientativo se calcula solo con las piezas pendientes. Revisar la fecha y cada variante de `src/data/kit.mjs` en la ficha española antes de cambiar las cifras. Las ilustraciones de las categorías son originales. La compra se hace en la tienda. Estas referencias editoriales no llevan afiliación.

## Operating Context

El usuario puede entrar por una duda concreta en una guía. Debe encontrar la respuesta, una prueba que hacer en casa y la herramienta asociada sin volver a la portada. Las listas se pueden descargar en texto e imprimir.

## Capabilities and Constraints

Astro genera HTML estático. Las guías se leen sin JavaScript. Los cálculos son locales. El fragmento del enlace del kit conserva solo opciones de la lista. Una combinación desconocida deja los ejemplos intactos. El guardado de la mochila se solicita expresamente y excluye el peso corporal. Mantener las rutas de las guías y sus anclas de equipo al editar títulos.

## Brand Commitments

KitPeregrino. Español directo, de tú. Concha de vieira, verde oscuro y amarillo de las señales del Camino. Las referencias deben quedar cerca de los datos. Mantener visibles los avisos que cambian una decisión de ruta o de seguridad.

## Evidence on Hand

Las rutas y fechas viven en `src/data` y en las guías. El origen y las licencias de fotografía están en `src/data/photos.ts`. Las fichas explican criterios, limitaciones y alternativas. No atribuir pruebas físicas, experiencias personales, reseñas o avales sin evidencia.

## Product Principles

- Empezar por lo que la persona tiene y puede comprobar.
- Separar distancias oficiales, sumas de etapas, estimaciones e importes introducidos.
- Explicar un ejemplo una vez. Si el usuario puede sustituir las cifras, indicar dónde.
- Mostrar la relación comercial junto al enlace cuando exista.

## Accessibility & Inclusion

El texto esencial debe ser legible en pantallas pequeñas. Las herramientas admiten teclado y conservan sus etiquetas. No depender del color para indicar el estado o un error. Mantener alternativas en texto para la imagen, el peso y las comparaciones.
