# KitPeregrino

Web de checklists para el Camino de Santiago (kitperegrino.com). Astro en `site/`, despliegue automático de `main` en Cloudflare Pages.

```bash
cd site
npm install
npm run dev      # desarrollo
npm run build    # compila a site/dist
```

## Iconos

`site/public/favicon.svg` es la fuente. `node scripts/make-icons.mjs` (desde `site/`) regenera el .ico (16/32/48), los PNG de 48, 96, 192, 512 y el apple-touch-icon.

## IndexNow (avisar a los buscadores tras publicar)

IndexNow avisa a Bing y otros buscadores de que una URL es nueva o ha cambiado. Google no lo usa: para Google se sigue pidiendo la indexación en Search Console.

- Clave: `eb41c535e1bd5154d7120d3d5205722f`, servida en https://kitperegrino.com/eb41c535e1bd5154d7120d3d5205722f.txt (el archivo está en `site/public/`).
- Script: `site/scripts/indexnow.mjs`, sin dependencias, Node 18+.

**Después de cada publicación**, cuando el despliegue de Cloudflare ya esté en producción:

```bash
cd site
node scripts/indexnow.mjs                                   # todas las URLs del sitemap
node scripts/indexnow.mjs /mochila-del-camino/ /calzado/    # solo las que has tocado
node scripts/indexnow.mjs --dry                             # ver el envío sin hacerlo
```

Un código HTTP **200 o 202** significa que se ha aceptado. El script comprueba antes que la clave responde en producción, así que hay que lanzarlo cuando el cambio ya esté desplegado.
