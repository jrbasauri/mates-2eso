/* Voz para casa, Bloque 1. Un texto por pulsación. */
(function(){
const COPIA='Compara esta copia con la de tu cuaderno. Si no la tienes, cópiala ahora con su dibujo.';
const MAL='¿Has fallado? Lee el motivo que hay junto a tu letra y vuelve a la página del ejemplo.';
window.UDH.voz({
 'b1-portada':{v:['Hasta ahora buscabas un número escondido. En esta unidad se esconden dos, y necesitarás dos pistas para encontrarlos.']},
 'b1-abre':{v:['Prueba en tu cuaderno con varias compras distintas y apunta las que cuesten ocho euros justos.',
   'Esta compra cuesta lo que marca el ticket. Antes de seguir, busca otra que también valga.',
   'Hay varias compras posibles y el ticket no distingue entre ellas. Con un solo dato no basta.',
   'Cada letra guarda una cantidad distinta. El dos multiplica al número de zumos porque cada uno cuesta dos euros.']},
 'b1-par':{v:['Aquí hay dos letras y una sola ecuación. Para obtener números, primero tienes que elegir el valor de una letra.',
   'Al elegir un valor para la x queda una ecuación con una sola letra, como las de la unidad anterior.',
   'Si te ha salido uno positivo, revisa el último paso: al final queda «−y = 2», con el menos.',
   'Los dos números juntos forman una sola solución. Con cada valor de x que elijas obtendrás otra.',COPIA]},
 'b1-ej1':{v:['Sustituye las dos letras a la vez y pon paréntesis en los números negativos antes de calcular.',
   'Son los mismos números, pero en otro orden. Fíjate siempre en qué letra acompaña a cada uno.']},
 'b1-bis':{v:['Sustituye en las cuatro opciones. Solo una de ellas hace que el primer miembro valga cinco.',MAL]},
 'b1-casa1':{v:['Lineal quiere decir de primer grado. Mira si hay letras multiplicadas entre sí o algún exponente.',
   'Que haya dos letras no basta: tienen que ir en términos separados y sin ningún exponente a la vista.']},
 'b1-tabla':{v:['Despeja la letra sin número delante. Después calcula tú los cinco valores, con paréntesis en los negativos.',
   'Compara con tu tabla. Si falla la primera columna, revisa el signo: menos dos por menos uno es dos positivo.',
   'Cada columna de la tabla es un punto. Primero te mueves en horizontal y después en vertical.',
   'Si algún punto no queda alineado con los demás, revisa su cuenta. La recta sirve para comprobar.',COPIA]},
 'b1-ej2':{v:['El punto te da los dos números. Decide cuál es la x y cuál la y antes de sustituir.',
   'Un punto está en la recta si cumple la ecuación. Con una cuenta corta lo sabes sin dibujar.']},
 'b1-casa2':{v:['Rellena la tabla en tu cuaderno y dibuja los puntos. Usa una cuadrícula con números a pasos iguales.',
   'Comprueba que tus puntos quedan alineados. Si uno se sale, repite la cuenta de su columna.']}
});
})();
