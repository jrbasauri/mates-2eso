/* Voz para casa, Bloque 4b. Un texto por pulsación. */
(function(){
const COPIA='Compara esta copia con la de tu cuaderno. Si no la tienes, cópiala ahora con su dibujo.';
window.UDH.voz({
 'b4b-portada':{v:['A veces falta un término y la fórmula es dar un rodeo. En este bloque verás dos caminos más cortos.']},
 'b4b-b0':{v:['Trata x² como una sola pieza y déjala sola. Al quitar el cuadrado, recuerda los dos signos.',
   'Se despeja igual, pero mira el signo de lo que queda. Piensa si algún cuadrado puede dar eso.',COPIA]},
 'b4b-cero':{v:['Piensa en dos números que multiplicados den 0. ¿Puede ser ninguno de los dos 0?',
   'Con otro resultado habría muchas parejas posibles. El cero, en cambio, obliga a una de las cajas.',
   'Mira cada caja por separado y pregúntate cuándo vale 0. Obtendrás dos ecuaciones muy cortas.']},
 'b4b-c0':{v:['Los dos términos comparten algo. Sácalo factor común y tendrás un producto igual a cero.',
   'Comprueba las dos en la ecuación inicial. La del cero parece demasiado fácil, pero cuenta.',COPIA]},
 'b4b-error':{v:['Su solución cumple la ecuación, así que no es falsa. Pregúntate si hay algún otro número que valga.',
   'Dividir entre cero está prohibido, y la x podría valer justo eso. Al dividir, se pierde esa opción.',
   'Al llevar todo a un miembro y sacar factor común aparecen las dos. No se pierde ninguna.']},
 'b4b-arbol':{v:['Antes de operar, mira qué forma tiene. Esta ya viene como producto, y eso es una ventaja.',
   'Busca qué término falta. Aquí solo hay cuadrados y números, así que puedes despejar.',
   'Los dos términos llevan x. Eso te dice qué puedes sacar fuera.',
   'Están los tres términos. Cuando no falta nada, toca el camino largo, que sirve siempre.']},
 'b4b-ej1':{v:['Hay un producto, pero no es igual a cero. Quita el paréntesis y lleva todo a un miembro.',
   'Comprueba en la ecuación inicial, no en la ordenada. Así detectas también los fallos al ordenar.']},
 'b4b-bis':{v:['Lleva todo a un miembro y decide el camino. Después comprueba las soluciones de tu opción.',
   '¿Has fallado? Lee el motivo que hay junto a tu letra y vuelve a la página del ejemplo.']},
 'b4b-tu':{v:['Resuélvelas en tu cuaderno antes de pasar la página. Comprueba cada solución en la ecuación del principio.',
   '¿Alguna no coincide? Sustituye tu número línea a línea, empezando por la última. El fallo está justo donde deja de cumplirse.']},
 'b4b-juego':{v:['Antes de ver nada, elige camino y di cuántas soluciones habrá. Después compara cuántas líneas ocupa cada camino.']},
 'b4b-casa':{v:['El paréntesis entero está al cuadrado. Piensa qué números, al cuadrado, dan ese resultado.',
   'El paréntesis puede valer dos cosas, y cada una da una ecuación corta. Resuelve las dos.']}
});
})();
