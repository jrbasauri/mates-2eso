/* Voz para casa, Bloque 2. Un texto por pulsación. */
(function(){
const COPIA='Compara esta copia con la de tu cuaderno. Si no la tienes, cópiala ahora con su dibujo.';
const MAL='¿Has fallado? Lee el motivo que hay junto a tu letra y vuelve a la página del ejemplo.';
window.UDH.voz({
 'b2-portada':{v:['Con una pista había muchas parejas posibles. Vas a ver qué ocurre cuando añades una segunda pista.']},
 'b2-abre':{v:['Estas son las compras que cumplían la primera pista. Todavía no puedes saber cuál hizo Nora.',
   'Cada tarjeta enseña ahora cuántas cosas hay en total. Busca la que coincide con la nueva pista.',
   'La segunda pista descarta todas menos una. Dos datos distintos han bastado para saber la compra.',
   'Cada pista es una ecuación. La llave las une para decir que deben cumplirse las dos juntas.']},
 'b2-sistema':{v:['Cada ecuación tiene infinitas soluciones. Imagina que las guardas en dos bolsas, una para cada ecuación.',
   'Sustituye estas parejas en la primera y verás que se cumple. Prueba ahora con la segunda.',
   'Con estas pasa al revés: cumplen la segunda, pero fallan en la primera. No son la solución.',
   'Esta pareja está en las dos bolsas. Es una sola solución, aunque esté hecha de dos números.',COPIA]},
 'b2-ej1':{v:['Sustituye las dos letras en la primera ecuación. Si falla, ya puedes decir que no es solución.',
   'Con el número negativo, escribe el paréntesis: menos cuatro por menos uno es cuatro positivo.']},
 'b2-ej2':{v:['No te pares si la primera se cumple. Todavía no sabes nada de la segunda ecuación.',
   'Cumple una y falla la otra, así que no es solución del sistema, solo de la primera.']},
 'b2-bis':{v:['Prueba cada pareja en las dos ecuaciones. No pares en la primera: cumplir una sola no basta.',MAL]},
 'b2-casa':{v:['Empieza por la solución. Escribe cualquier suma con las dos letras y calcula cuánto vale con esos números.',
   'Tu sistema puede ser distinto y estar bien. Comprueba que la pareja cumple tus dos ecuaciones.']}
});
})();
