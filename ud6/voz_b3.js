/* Voz para casa, Bloque 3. Un texto por pulsación. */
(function(){
const COPIA='Compara esta copia con la de tu cuaderno. Si no la tienes, cópiala ahora con su dibujo.';
const MAL='¿Has fallado? Lee el motivo que hay junto a tu letra y vuelve a la página del ejemplo.';
window.UDH.voz({
 'b3-portada':{v:['Ya sabes comprobar si una pareja es la solución. Ahora aprenderás a encontrarla tú, con dos tablas.']},
 'b3-anim':{v:['Cada ecuación dibujará sus soluciones. Antes de empezar, imagina si las dos filas se tocarán en algún punto.',
   'Mira la distancia entre los dos puntos de cada columna. Baja siempre lo mismo: adivina la siguiente.',
   'Los dos puntos han caído en el mismo sitio. Esa pareja cumple las dos ecuaciones a la vez.',
   'Después del cruce se separan y ya no vuelven a encontrarse. Por eso este sistema tiene una sola solución.']},
 'b3-tablas':{v:['Despeja la misma letra en las dos. En la segunda, pasa todo lo demás y revisa cada signo.',
   'Calcula la primera fila en tu cuaderno. Restar un número negativo es sumar, así que empieza en tres.',
   'Usa los mismos valores de x que en la fila de arriba. Así podrás comparar columna por columna.',
   'Busca la columna donde las dos filas dan lo mismo. En el dibujo es el punto donde se cruzan.',COPIA]},
 'b3-ej1':{v:['Despeja la y en las dos ecuaciones y rellena las dos filas en tu cuaderno antes de seguir.',
   'Compara tus filas con estas. El menos uno sale en las dos, pero en columnas diferentes: no vale.',
   'En esta columna coinciden las dos filas. Sustituye los dos números en cada ecuación para asegurarte.']},
 'b3-bis':{v:['La x está en la fila de arriba y la y, en las otras dos. Busca una columna.',MAL]},
 'b3-tres':{v:['Casi siempre ocurre esto: las dos rectas se cruzan en un solo punto y hay una única solución.',
   'Compara los dos primeros miembros: son iguales, pero deberían valer cantidades distintas. Eso no puede cumplirse nunca.',
   'Multiplica la primera por dos y obtendrás la segunda. Todo lo que cumple una cumple también la otra.']},
 'b3-casa':{v:['Multiplica la primera ecuación entera por un número hasta que su primer miembro sea igual al de la segunda.',
   'Si los primeros miembros son iguales, mira los números solos. Distintos, ninguna solución; iguales, infinitas soluciones.']},
 'b3-juego':{v:['Predice antes de ver el dibujo si las dos rectas se cruzan, son paralelas o son la misma.']}
});
})();
