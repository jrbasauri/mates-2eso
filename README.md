# Matemáticas 2.º ESO

Sitio estático (sin build). `index.html` es el portal; cada unidad vive en su carpeta (`ud3/`, …) con su propio motor y contenido.

Para añadir una unidad: copiar `ud3/` como `udN/`, sustituir `config.js` y los bloques, y añadir una entrada en `index.html`.
El `index.html` de la unidad nueva tiene que cargar `../actual.js`, que avisa si todavía no se ha empezado.
Al empezar una unidad en clase, cambiar el número de `actual.json`: mueve a la vez la marca de la portada, la de la temporización y el aviso.
Al cambiar archivos de una unidad, subir el parámetro `?v=` de sus `<script>` y `<link>` para evitar la caché.

Prueba local: `python3 -m http.server` en esta carpeta.
Prueba automática de la UD4 en modo Clase (necesita Playwright): `python3 pruebas/ud4.py b1` (varios bloques: `b1,b2`).

## Temporización (`tempo/`)

`tempo/index.html` no contiene datos. Lee `tempo/data/indice.json` y un `tempo/data/udN.json` por unidad, con una lista cerrada de campos.
Los archivos de `tempo/data/` se generan fuera de este repositorio y pasan un control de datos personales antes de subirse: no se editan a mano.

## Protección de datos

- No escribir en el código, comentarios ni mensajes de commit nombres de alumnado ni datos contextuales (sanciones, idioma materno, adaptaciones, ausencias). Para ejercicios usar nombres ficticios que no coincidan con alumnado real.
- Las páginas nuevas llevan `<meta name="robots" content="noindex,nofollow">`.
- Si una pantalla nueva recoge o envía datos, actualizar `privacidad/index.html` y su fecha.
- No poner enlaces a conversaciones de Claude ni nombres reales en commits, propuestas ni archivos.
