/* Voz para casa, Bloque 4. Un texto por pulsación. */
(function(){
const COPIA='Compara esta copia con la de tu cuaderno. Si no la tienes, cópiala ahora con su dibujo.';
const MAL='¿Has fallado? Lee el motivo que hay junto a tu letra y vuelve a la página del ejemplo.';
window.UDH.voz({
 'b4-portada':{v:['Con tablas puede que la solución no aparezca, si es grande o decimal. Este método la encuentra siempre que exista.']},
 'b4-abre':{v:['Intenta resolverlo sin letras. Piensa qué puedes poner en lugar de la mochila sin cambiar el precio.',
   'Al cambiar la mochila por estuches, el total sigue igual y todo queda en una sola clase.',
   'Lo mismo ocurre con las letras: la x deja su sitio a algo que vale lo mismo.']},
 'b4-anim':{v:['Tres equis es lo mismo que equis más equis más equis. Hay que sustituir cada una de ellas.',
   'Cada equis se cambia por el paquete completo, con sus dos términos. Cuenta cuántos paquetes hay ahora.',
   'Al abrirlos hay tres cincos y también tres veces menos y. El tres multiplica a los dos términos.',
   'Ya solo queda una letra. Es una ecuación como las de la unidad anterior y sabes resolverla.']},
 'b4-modelo':{v:['Busca una letra sin número delante. Así puedes despejarla con un solo paso y sin fracciones.',
   'La expresión entra en la otra ecuación, entre paréntesis. En la misma de antes no averiguarías nada nuevo.',
   'Ahora solo hay una letra. Quita el paréntesis, junta términos y divide, como en la unidad anterior.',
   'Con un solo número no has terminado. Sustitúyelo en la ecuación despejada y tendrás la otra letra.',
   'Comprueba con los dos números en las dos ecuaciones del principio. Si alguna falla, revisa los signos.',COPIA]},
 'b4-ej1':{v:['La y va casi sola: solo lleva un menos. Al despejarla cambian los signos de todos los términos.',
   'Fíjate en la comprobación de la primera: restar menos tres es sumar tres. Ahí se falla mucho.']},
 'b4-err':{v:['Compara lo que ha escrito con lo que debería haber entrado. Cuenta a cuántos términos multiplica el dos.',
   'Con el paréntesis, el dos llega a los dos términos. Además, equis e y pueden valer lo mismo.']},
 'b4-bis':{v:['Escribe el paréntesis antes de quitarlo. El menos que hay delante afecta a todo lo que entra.',MAL]},
 'b4-tu':{v:['Resuélvelos en tu cuaderno antes de pasar la página. Comprueba cada pareja en las dos ecuaciones del principio.',
   '¿Alguna no coincide? Sustituye tus dos números línea a línea, empezando por la última. El fallo está donde deja de cumplirse.']},
 'b4-casa':{v:['Despeja la letra que va sola y no olvides el paréntesis. Después destapa los pasos uno a uno.',
   'Si te ha salido otro número, compara línea a línea. Al dividir menos trece entre menos trece queda uno.']}
});
})();
