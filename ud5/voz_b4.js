/* Voz para casa, Bloque 4. Un texto por pulsación. */
(function(){
const COPIA='Compara esta copia con la de tu cuaderno. Si no la tienes, cópiala ahora con su dibujo.';
const TU=['Resuélvelas en tu cuaderno antes de pasar la página. Comprueba cada solución en la ecuación del principio.',
  '¿Alguna no coincide? Sustituye tu número línea a línea, empezando por la última. El fallo está justo donde deja de cumplirse.'];
window.UDH.voz({
 'b4-portada':{v:['Ahora la x va al cuadrado y pueden aparecer dos soluciones. En este bloque aprenderás a encontrarlas todas.']},
 'b4-abre':{v:['Busca todos los números que la cumplen, no solo el primero que se te ocurra.',
   'El lado de un cuadrado es una longitud. Piensa si la ecuación habla solo de longitudes.',
   'Un número negativo al cuadrado sale positivo. Por eso hay otro que también vale.',
   'En la unidad 3 el ± iba con la raíz. Ahora la raíz es solo 7, y el ± lo pone la ecuación.']},
 'b4-abc':{v:['Está desordenada. Lleva todo a un miembro antes de decir qué número es cada letra.',
   'El orden es siempre el mismo: primero el cuadrado, después la x y al final el número.',
   'Lee cada número con el signo que lleva delante. Ese signo entra después en la fórmula.']},
 'b4-modelo':{v:['Escribe a, b y c en tu cuaderno y calcula aparte lo que va dentro de la raíz.',
   'Las dos soluciones deben dar cero en la ecuación inicial. Compruébalas por separado y con paréntesis.',COPIA]},
 'b4-ej1':{v:['El denominador es el doble de a. Con a distinto de 1 ya no es 2.',
   'Que una solución sea fracción no significa que esté mal. Sustitúyela y compruébalo.']},
 'b4-error':{v:['Escribe tú los valores de b y de c con su signo y compáralos con los que ha usado.',
   'Un número al cuadrado no puede dar negativo. El otro fallo está en el signo del último número.',
   'Con los paréntesis bien puestos, el resultado cambia por completo. Tecléalos también en la calculadora.']},
 'b4-tu1':{v:TU},
 'b4-anim':{v:['Escribe tu apuesta antes de pulsar: ¿se acercan, se alejan o no se mueven?',
   'Los dos puntos se mueven a la vez, siempre a la misma distancia del centro.',
   'No se ha perdido ninguna solución: las dos han llegado al mismo número.',
   'Si c sigue creciendo, ya no hay ningún número que cumpla la ecuación.']},
 'b4-delta':{v:['Dentro de la raíz está la pista. Calcula ese número para cada una de las tres ecuaciones.',
   'Con un número positivo dentro, sumar y restar la raíz lleva a dos sitios distintos.',
   'Con cero dentro, sumar o restar no cambia nada. Los dos caminos acaban en el mismo número.',
   'Ningún número al cuadrado da negativo, así que esa raíz no existe y ahí se termina.',COPIA]},
 'b4-ej2':{v:['Calcula primero lo de dentro de la raíz y di cuántas soluciones habrá antes de buscarlas.',
   'La raíz de cero es cero, así que la fórmula se queda muy corta. Simplifica la fracción.']},
 'b4-ej3':{v:['El número de la x no se ve, pero está. Escríbelo con su signo antes de empezar.',
   'En cuanto lo de dentro sale negativo, has terminado. Escribe la conclusión con palabras.']},
 'b4-ej4':{v:['Un menos delante del cuadrado molesta. Puedes multiplicar los dos miembros por −1 antes de empezar.',
   'Hay que cambiar el signo de los tres términos, no solo del primero. El cero no cambia.']},
 'b4-reto':{v:['Prueba números en el hueco y mira qué le pasa a lo de dentro de la raíz.',
   'Para que haya una sola, lo de dentro debe valer cero. Eso es otra ecuación, ahora con c.',
   'Compara con los puntos que se juntaban. Prueba con un número menor y con otro mayor.']},
 'b4-bis':{v:['Escribe a, b y c con su signo y pon paréntesis al sustituir. Después elige.',
   '¿Has fallado? Lee el motivo que hay junto a tu letra y vuelve a la página del ejemplo.']},
 'b4-tu2':{v:TU}
});
})();
