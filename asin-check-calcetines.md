# Verificación ASIN — Calcetines para el Camino de Santiago
Comprobado con curl a https://www.amazon.es/dp/ASIN el 30/11/2026 (09:54-09:55 hora de Madrid, CET). Todos HTTP 200 con ficha propia en Amazon.es (sin redirección a otro ASIN). Nota (acrPopover) y nº de valoraciones (acrCustomerReviewText) leídos de la ficha; vendedor y remitente, de la caja de compra de la variante que abre la ficha. Las variantes (talla/color) se leyeron del bloque dimensionValuesDisplayData de la propia ficha. Los candidatos salieron de búsquedas en amazon.es («calcetines merino trekking», «calcetines liner senderismo», «tendedero viaje elastico»), también con curl.

| ASIN | Producto (título en Amazon.es) | Valoración | Reseñas | Vendido / enviado por | Datos de la ficha usados en la guía | Carrito |
|---|---|---|---|---|---|---|
| B07T2724KV | Compeed Stick Anti-fricción, Tratamiento Pies, Barra 8 ml | 4,4 | 1.612 | Amazon | Barra 8 ml, previene ampollas y rozaduras, sin manchas, no aplicar sobre heridas abiertas. Variante única («Single»). «En stock» | Sí |
| B0BJPNTXFJ | Cuerda Tender Ropa Exterior, tendedero retráctil para Viajes, Tendedero portátil con 12 Pinzas para la Ropa… (Colorido) — marca PAIDASHU | 4,4 | 1.172 | PUTAO1688 / Amazon | Cuerda elástica hasta 3,6 m, 2 ganchos, 12 pinzas. Variante única («colorful»). «En stock». Ya en el kit de albergue | Sí |
| B07D8WQRVW | DANISH ENDURANCE Calcetines Senderismo Ligeros, Lana Merino, 3 Pack | 4,3 | 20.924 | DANISH ENDURANCE ES / Amazon | 38 % merino, 30 % poliamida, 30 % acrílico, 2 % elastano; amortiguación ligera, soporte de arco; lavar a 40 °C máx., sin secadora | No (talla) |
| B0DMWC11BP | Niorasen Calcetines de Lana Merino para Hombre y Mujer, Térmicos Gruesos y Cálidos sin Costuras… 3/5 Pares | 4,6 | 1.389 | Niorasen Direct - EU / Amazon | Gruesos, sin costuras, acolchados; tallas 35-38 a 47-50; packs de 3 o 5. Ya en la guía de calzado y en la mochila | No (talla) |
| B07ZTY44WQ | Injinji - Performance 2.0 - Trail Midweight Crew Granite - Calcetines - Unisex | 4,7 | 2.722 | outdoorstoreitalia / Amazon | 5 dedos, peso medio, caña crew; tallas S-XL. Ya en la guía de calzado | No (talla) |
| B001OPQ3DS | Fox River Wick Dry Alturas Calcetines Interiores ultraligeros para Exteriores | 4,4 | 4.336 | Amazon | Calcetín interior (liner) ultraligero de polipropileno, para prevenir ampollas; tallas M-XL | No (talla) |

Carrito (cart-url-calcetines.txt / CART_URL_CALCETINES): add.html con B07T2724KV + B0BJPNTXFJ (los dos de variante única) y tag=XXXX-21 (la web aún no tiene tag real). Con curl, Amazon responde HTTP 200 tras 2 redirecciones a /ax/claim (pantalla de verificación/inicio de sesión), igual que los carritos ya publicados; no se ha podido ver la cesta final sin sesión de Amazon.

Por qué el kit no lleva calcetines: todos los calcetines candidatos se venden por talla (y a veces color); siguiendo la norma del sitio, lo que tiene talla se recomienda pero no entra en el carrito de un clic. El kit son los dos complementos de talla única que acompañan a los calcetines (barra antifricción y tendedero de viaje).

Descartados:
- Injinji Run Lightweight No-show (B0BRL7TLK6, 4,6/2.929): válido, pero es tobillero de running; para el Camino se prefiere el Trail Midweight Crew.
- «Calcetín Trekking montaña antiampollas… para el Camino de Santiago» (B07DL3G4VY, 4,5/92 en la búsqueda): pocas valoraciones.
- Camino Four (B0D4YW32XY, 47) y Tierra Three (B0CWPKJMCZ, 22): pocas valoraciones.
- Liner Coolmax (B07DWQDRFK, 4,6/219 en la búsqueda; B0F3FRMY22, 3): menos valoraciones que el Fox River.
- Calcetines de algodón (p. ej. Circorld B0DBT84H61): la guía desaconseja el algodón para caminar.
- Tendederos con pocas valoraciones (B0FWM89T1J 4, B0GR98GYLN 2, etc.) o nota < 4,2.
