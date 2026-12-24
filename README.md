# Matemáticas 2.º ESO

Sitio estático (sin build). `index.html` es el portal; cada unidad vive en su carpeta (`ud3/`, …) con su propio motor y contenido.

Para añadir una unidad: copiar `ud3/` como `udN/`, sustituir `config.js` y los bloques, y añadir una entrada en `index.html`.
Al cambiar archivos de una unidad, subir el parámetro `?v=` de sus `<script>` y `<link>` para evitar la caché.

Prueba local: `python3 -m http.server` en esta carpeta.

## Qué hemos dado y calendario (`tempo/`)

`tempo/index.html` no contiene datos. Lee `tempo/data/indice.json` y un `tempo/data/udN.json` por unidad, con una lista cerrada de campos.
Los archivos de `tempo/data/` se generan fuera de este repositorio y pasan un control de datos personales antes de subirse: no se editan a mano.
