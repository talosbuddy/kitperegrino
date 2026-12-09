# Verificación de ASIN – Mochila del Camino
Comprobado el 28/10/2026 hacia las 21:30 (hora de Madrid, UTC+1) con curl a https://www.amazon.es/dp/ASIN (HTTP 200). La nota y el nº de valoraciones salen de la propia ficha.

| # | ASIN | Producto | Nota | Valoraciones | Disponibilidad / envío | ¿En carrito? | Estado |
|---|---|---|---|---|---|---|---|
| 1 | B08JQX9VZR | Deuter Futura 32 | 4,7 | 619 | En stock, envío gratis | Sí | ✅ Verificado |
| 2 | B09Z2JLVRZ | HYCOPROT funda impermeable mochila | 4,5 | 759 | Con variantes de color; vendedor Hycoprot, envío de Amazon | No (color) | ✅ Verificado |
| 3 | B09C5FKFVD | Shappy 6 bolsas estancas | 4,5 | 730 | En stock | Sí | ✅ Verificado |
| 4 | B07MQG63JB | Ferrino Trekker Poncho | 4,5 | 104 | Sin texto de stock en la ficha (variantes) | No | ⚠️ Dudoso: comprobar talla y stock |
| 5 | B08RYQLK92 | Anykuu bastones aluminio 7075 | 4,4 | 4.588 | En stock | Sí | ✅ Verificado |
| 6 | B0DMWC11BP | Niorasen calcetines merino | 4,5 | 1.165 | Con tallas (sin stock por defecto) | No (talla) | ✅ Verificado (elegir talla) |
| 7 | B09RVQ5SXG | Compeed Ampollas Medianas 2×12 | 4,6 | 7.882 | En stock | Sí | ✅ Verificado |
| 8 | B0B6P6CQ3K | Joma camiseta manga corta | 4,5 | 27.291 | Con tallas | No (talla) | ✅ Verificado (elegir talla) |
| 9 | B00ID51M5Q | ISDIN Fusion Gel Sport 100 ml | 4,6 | 3.238 | En stock | Sí | ✅ Verificado |
| 10 | B0CHSB1Y7N | Soft Flask botella plegable ×2 | 4,4 | 1.529 | En stock | Sí | ✅ Verificado |
| 11 | B07WH7JH6W | Fitgriff riñonera | 4,6 | 16.452 | Con colores; vendedor Fitgriff, envío de Amazon | No (color) | ✅ Verificado |
| 12 | B0DCRXDTQS | JAICOM saco sábana 220×90 | 4,4 | 1.263 | En stock | Sí | ✅ Verificado |
| 13 | B082XJHQPC | NirvanaShape toalla microfibra | 4,3 | 8.554 | En stock | Sí | ✅ Verificado |
| 14 | B09HZB2BC3 | adidas Adilette Shower | 4,1 | 19.702 | Con tallas | No (talla) | ✅ Verificado (elegir talla) |
| 15 | B0B82PFNRP | UNBON frontal USB-C | 4,4 | 2.723 | En stock | Sí | ✅ Verificado |
| 16 | B0D3V6TR98 | Loop Quiet 2 | 4,0 | 34.331 | En stock | Sí | ✅ Verificado (nota algo justa) |
| – | B0H98PPRWV | Gorra con protector de nuca UV50+ | 4,3? | no aparecía en la ficha | – | No | ❌ Pendiente: sin nº de valoraciones, excluido de la página |

Notas: en la ficha de la Deuter, el primer "de 5 estrellas" del HTML ponía 1,0 (era una reseña); la nota global (acrPopover) es 4,7. Los ASIN padre con talla o color se han dejado fuera del carrito, porque add.html puede fallar con ASIN padre.

## Recomprobación 09/12/2026 (~10:10, hora de Madrid, UTC+1)
Los 10 productos del carrito (cart-url.txt) responden HTTP 200 en https://www.amazon.es/dp/… con su título correcto (Deuter Futura 32, Anykuu bastones, JAICOM saco sábana, NirvanaShape toalla, UNBON frontal, Compeed, ISDIN Fusion Gel Sport, Loop Quiet 2, Shappy bolsas estancas, Soft Flask). Pesos de ficha usados en /calculadora-peso-mochila/: Deuter Futura 32 1440 g (Peso del artículo), JAICOM 540 g (descripción), UNBON 80 g (Peso del producto).
