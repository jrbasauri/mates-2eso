# Diseño de la app de Matemáticas

Guía para pantallas nuevas. No obliga a rehacer las que ya existen. Los valores salen de `:root` en `ud4/motor.css`, que manda si hay diferencia. Mismos apartados en las apps de FyQ y Matemáticas; cambian los colores.

## Dónde se ve
Monitor de aula a 1905×1028, leído desde el fondo de la clase, y móvil a 393×852. Una pantalla cabe entera en el monitor sin desplazarse; si hay que encogerla por debajo del 80 %, sobra contenido.

## Color
Usa las variables, nunca un hexadecimal suelto: así funciona también el modo oscuro.

| Variable | Para qué | Claro | Oscuro |
|---|---|---|---|
| `--bg` | Fondo | #FFFFFF | #1C1A17 |
| `--surface` | Tarjetas | #F5EFE4 | #2A2622 |
| `--fg` | Texto | #141413 | #F2EDE4 |
| `--muted` | Texto secundario | #6B6A64 | #ABA69B |
| `--line` | Borde de tarjeta | #E1D2BA | #463E34 |
| `--rule` | Borde de botón y tabla | #B3A07E | #6F6352 |
| `--band` | Cabecera y botón principal | #7A2E12 | #7A2E12 |
| `--a` | Primer número | #6D4E83 | #C3A6DA |
| `--b` | Segundo número | #8A5C1E | #E0B062 |
| `--ok` | Correcto | #52612D | #B9CB7E |
| `--no` | Incorrecto | #A8432A | #EE9A80 |

- `--ok` y `--no` solo para correcto e incorrecto, y siempre con una palabra o un signo al lado.
- Colores de contenido, en `ud4/config.js`: base y coeficiente azul, exponente y parte literal naranja, `a` morado, `b` turquesa. El mismo color en fórmula, texto, tabla y dibujo, y para nada más.
- Fluorescentes de operaciones (`--hy`, `--hz`, `--hw`, vienen de la UD3): amarillo para multiplicar y dividir, azul para sumar y restar, naranja para potencias y raíces.

## Letra
Calibri (Carlito mide igual). Cinco tamaños, sin variable propia todavía:

| Uso | Tamaño |
|---|---|
| Apoyo | `.85rem` |
| Cuerpo | `1rem` |
| Destacado | `1.2rem` |
| Pregunta | `1.5rem` |
| Fórmula grande | `2.6rem` |

Siempre en `rem`, porque en clase la base crece con el monitor.

## Espacio y bordes
- Separación: `.35rem` dentro de un elemento, `.75rem` entre elementos, `1.4rem` entre bloques.
- Esquinas: `.3rem` etiqueta, `.45rem` botón, `.7rem` tarjeta. Sin sombras: borde de 1 px `--line`.

## Piezas que ya existen
Reutilízalas antes de crear otra: `.card` (tarjeta), `.btn` y `.btn.pri` (botón y botón principal, uno por pantalla), `.btn.ico` (icono), `.chip` (etiqueta), `.tabs` (pestañas), `.opc` (opción de respuesta), `.fb` (corrección), `table.t` (tabla), `.muted` (texto secundario).

## Fórmulas
Multiplicar con «·», divisiones en vertical, ninguna fórmula partida de línea. Las unidades compuestas llevan barra (N/m).

## Comprobar
- Contraste de 4,5 o más en texto normal, en claro y en oscuro.
- Botones de al menos 44×44 px en el móvil y foco visible con el teclado.
- Captura a 1905 y a 393 px, mirada a tamaño real.
- Las animaciones respetan `prefers-reduced-motion` y no hacen falta para entender la pantalla.
