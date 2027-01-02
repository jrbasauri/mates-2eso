/* Voz para casa, Bloque 4b. Un texto por pulsación. */
(function(){
const COPIA='Compara esta copia con la de tu cuaderno. Si no la tienes, cópiala ahora con su dibujo.';
const MAL='¿Has fallado? Lee el motivo que hay junto a tu letra y vuelve a la página del ejemplo.';
window.UDH.voz({
 'b4b-portada':{v:["Con tablas buscabas la columna donde las dos filas coincidían. Ahora la encontrarás con una sola ecuación."]},
 'b4b-abre':{v:["Calcula en tu cuaderno cuánto cuesta cada pista con una, dos, tres y cuatro horas, y compara.","A las tres horas cuestan igual. Antes convenía la pista B y, después, conviene la pista A.","Las dos expresiones dan el mismo precio, la y. Por eso puedes escribir un igual entre ellas."]},
 'b4b-modelo':{v:["Despeja la misma letra en las dos ecuaciones. Si despejas letras distintas, no podrás igualar nada después.","Las dos expresiones valen lo mismo que la equis, así que son iguales. Ya solo queda una letra.","Junta las letras en un miembro y los números en el otro. Divide al final con su signo.","Usa la expresión más cómoda para la otra letra. Con la otra debe salirte el mismo número.",COPIA]},
 'b4b-ej1':{v:["Busca la letra que va sola en las dos ecuaciones. En la segunda está escrita en primer lugar.","Al comprobar la segunda, menos dos por menos uno es dos positivo. Siete más dos son nueve."]},
 'b4b-bis':{v:["Las dos expresiones valen lo mismo que la equis. Copia las dos sin tocar ningún signo.",MAL]},
 'b4b-ej2':{v:["Al despejar, el dos pasa a dividir a los dos términos. Escribe la raya larga debajo de todo.","Para quitar el denominador, multiplica por dos los dos miembros enteros, también el siete y la y."]}
});
})();
