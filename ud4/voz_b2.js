/* Voz para casa, Bloque 2. Un texto por página, dirigido al alumno (tú). Clave = id de pantalla.
   v: un texto por pulsación. ej: {'k.n': texto} al destapar el paso n del ejercicio k (solo donde hay una trampa). */
window.UDH.voz({
 'b2-portada':{v:['En este bloque aprenderás qué es un monomio y cuándo dos monomios son semejantes. Lo necesitas para poder sumarlos en el bloque 3.']},
 'b2-abre':{v:['Las letras son medidas que no conocemos. Escribe en un papel el volumen de la caja antes de pasar la página.',
   'El volumen es ancho por fondo por alto. Como la x sale dos veces, x · x se escribe x².',
   'Se cuentan tres letras, no dos: x² son dos x multiplicadas. Una expresión así, en la que solo se multiplica, es un monomio.']},
 'b2-partes':{v:['Separa con la mirada el número de las letras. Decide también con quién va el signo menos.',
   'El signo va con el número: por eso es −7 y no 7. Las letras se quedan con sus exponentes.',
   'El 1 sale de la y: cuando una letra no lleva exponente, es como si llevara un 1. Por eso el grado es 4 y no 3.',
   'Son los tres casos que más confunden. Que no veas un número delante no quiere decir que sea 0: es 1, o −1 si hay un menos.',
   'Compara esta copia con la de tu cuaderno. Si no la tienes, cópiala ahora.']},
 'b2-partes-pr':{v:['Haz la tabla en tu cuaderno. Después, destapa cada casilla con «Paso ▶» y compara.',
   'Si has fallado alguna, mira cuál de estas dos cosas se te olvidó: el signo del número o el exponente 1 que no se escribe.'],
   ej:{'1.1':'No hay número escrito, pero hay un menos: el coeficiente es −1.','2.1':'2x entre 3 es lo mismo que dos tercios por x. Por eso el coeficiente es la fracción entera.','3.3':'Sin letras no hay exponentes que sumar: el grado es 0.','4.3':'La x y la z llevan un 1 que no se ve: 1 + 2 + 1.'}},
 'b2-no':{v:['Antes de cada «Paso ▶», di sí o no y piensa por qué. Fíjate en qué operación hay entre los números y las letras.',
   'Compara x entre 3 con 3 entre x. En el primer caso divide un número, y eso es multiplicar por un tercio. En el segundo divide la letra, y eso ya no es un monomio.']},
 'b2-bis1':{v:['Elige una respuesta antes de pasar la página. No vale mirar primero.',
   '¿Has fallado? Lee el motivo que hay junto a la letra que elegiste: ese es tu error. Después vuelve a la tabla de la práctica.']},
 'b2-semej':{v:['Tapa con el dedo solo los números de delante. Los exponentes no se tapan.',
   'ab y ba son iguales porque al multiplicar da igual el orden, como 2 · 3 y 3 · 2.',
   'Aquí el 5 engaña. Hay que mirar las letras: en una pareja el cuadrado lo lleva la x, y en la otra, la y.',
   'Los opuestos son un caso especial de semejantes: mismas letras y números opuestos. Al sumarlos se anulan.',
   'Compara esta copia con la de tu cuaderno. Si no la tienes, cópiala ahora.']},
 'b2-semej-pr':{v:['Agrúpalos primero en tu cuaderno. Te tienen que salir tres familias.',
   'Si 4yx² te quedó suelto, ordena sus letras: yx² es lo mismo que x²y.']},
 'b2-bis2':{v:['Elige antes de pasar la página. Pista: no mires el 3.',
   'El −1 de delante no importa y el orden de las letras tampoco. Si elegiste A o D, vuelve a mirar qué exponente lleva cada letra.']}
});
