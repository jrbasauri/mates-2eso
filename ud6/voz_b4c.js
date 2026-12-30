/* Voz para casa, Bloque 4c. Un texto por pulsación. */
(function(){
const COPIA='Compara esta copia con la de tu cuaderno. Si no la tienes, cópiala ahora con su dibujo.';
const MAL='¿Has fallado? Lee el motivo que hay junto a tu letra y vuelve a la página del ejemplo.';
window.UDH.voz({
 'b4c-portada':{v:["En los otros métodos empezabas despejando. En este las dos ecuaciones se suman o se restan enteras."]},
 'b4c-abre':{v:["Compara los dos tickets línea a línea. Hay algo repetido que no puede causar la diferencia de precio.","Los helados cuestan lo mismo en los dos. Toda la diferencia viene de los refrescos que hay de más.","Al restar una ecuación de la otra desaparece el término igual, dos equis. Queda una ecuación con una sola letra."]},
 'b4c-suma':{v:["Busca dos términos con el mismo número y distinto signo. Al sumar las ecuaciones, esos dos desaparecen juntos.","Suma también los números de la derecha. Después usa una de las ecuaciones del principio para la otra letra."]},
 'b4c-modelo':{v:["Ahora las equis no se van ni sumando ni restando. Piensa por qué número multiplicarías la primera ecuación.","Multiplica por dos los tres términos, también el que no lleva letra. Así la nueva ecuación equivale a la primera.","Restar es sumar la segunda ecuación con todos los signos cambiados. El menos cinco se convierte en cinco.","Vuelve a la primera ecuación, que tiene los números más pequeños, y calcula la equis con cuidado.",COPIA]},
 'b4c-bis':{v:["Escribe la segunda ecuación entera con los signos cambiados y después suma. Así no se pierde ninguno.",MAL]},
 'b4c-err':{v:["Revisa los tres términos de la ecuación, uno por uno, y mira si todos se han multiplicado.","Para que la igualdad siga siendo cierta hay que multiplicar los dos miembros enteros por el mismo número."]},
 'b4c-ej1':{v:["Ningún número es múltiplo del otro. Busca el mínimo común múltiplo de los que acompañan a la y.","Los números de la y han quedado opuestos, seis y menos seis. Por eso esta vez has sumado."]},
 'b4c-casa':{v:["Basta con multiplicar una de las dos ecuaciones. Mira los números de la y: sin contar el signo, uno es el doble.","Han quedado opuestos, así que se suman. Comprueba tu pareja en las dos ecuaciones del principio."]},
 'b4c-juego':{v:["Elige por qué número multiplicas cada ecuación y predice qué letra se irá, si se va alguna, antes de pulsar el botón."]}
});
})();
