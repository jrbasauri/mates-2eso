/* UD6 Mt · Bloque 5 · Problemas con sistemas. */
(function(){
'use strict';
const {CP,C}=window.UDH;
const {MU}=window.UDH.L;
const m=U6.m,PR=U6.preg,hid=U6.si_,S=U6.sis;
const NOTA='Verificado: cuentas con código.';
const C1='5.1.1 Problemas',K='5.1 Problemas con sistemas';

const DATOS=(a,b,c,d,v1,v2)=>F6.datos([[v1?a:'',v2?c:''],[v1?b:'',v2?d:'']]);
const CUAD=CP(C1,[['Escribo qué es x y qué es y, con su unidad.'],['Una ecuación por cada dato.'],['Resuelvo.'],['Compruebo en el enunciado.'],['Contesto con una frase.']],
  '<p>x, precio de una pizza; y, precio de una ensalada, en euros.</p><div class="b5-cop">'+DATOS('x, una pizza','y, una ensalada',m('2x + y = 24'),m('3x + 2y = 39'),true,true)+'</div><p>x = 9, y = 6. La pizza cuesta 9 € y la ensalada, 6 €.</p>');

const MOD=[['y = 24 − 2x','despejo y'],['3x + 2(24 − 2x) = 39','sustituyo'],['3x + 48 − 4x = 39','multiplico'],['−x = −9','reduzco'],['x = 9',': −1'],['y = 24 − 2 · 9','la otra letra'],['x = 9, y = 6','solución']];
const HUERTO='<svg class="b5-huerto" viewBox="0 0 320 210" role="img" aria-label="Rectángulo con x en el lado largo e y en el corto" fill="none" stroke="currentColor" stroke-width="4"><rect x="20" y="20" width="240" height="140" rx="4"/>'+
  '<text x="140" y="200" text-anchor="middle" font-size="30" font-style="italic" fill="var(--inc)" stroke="none">x</text><text x="290" y="100" text-anchor="middle" font-size="30" font-style="italic" fill="var(--cb)" stroke="none">y</text></svg>';

/* Edades: la segunda columna se llena con el planteo */
const EDAD=v=>'<div class="b5-edad">'+F6.tabla({cab:{rot:'',vals:['ahora','dentro de 5 años']},filas:[{rot:'ella',vals:['x',v>=1?'x + 5':'']},{rot:'él',vals:['y',v>=1?'y + 5':'']}]})+'</div>';

/* ¿Puede ser? tres casos */
const CASO=(n,texto,letras,a,b,sol,veredicto,v)=>'<div class="b5-caso"><p><b>'+n+'.</b> '+texto+'</p><p class="muted">'+letras+'</p>'+S(a,b)+'<p class="xl">'+sol+'</p><p>'+hid(v,veredicto)+'</p></div>';

UDH.bloque({id:'b5',etq:'Bloque 5: Problemas con sistemas',etqCopia:'Al cuaderno',fecha:'pp. 128, 129, 132 y 133',titulo:'Problemas con sistemas',
 resumen:'Del enunciado a dos ecuaciones, y vuelta al enunciado.',
 apartados:[['cuaderno','Cuaderno']],
 subs:{'5.1':'Problemas con sistemas'},
 pantallas:[
  U6.portada({id:'b5-portada',ep:'5.1',bloque:'b5',copias:[C1],libro:'pp. 128, 129, 132 y 133',titulo:'Bloque 5. Problemas con sistemas',
    deberes:'p. 128, actividad 34; p. 132, actividades 66 y 70.',
    g:['Lo nuevo no es resolver: es escribir las dos ecuaciones.'],
    nota:NOTA+' Reserva: p. 132, act. 74. No mandar: p. 128, ejemplo 10 (un saco sale con −55 kg); p. 133, act. 80 a 82.'}),

  {id:'b5-abre',sub:'5.1',ep:'5.1',parte:1,solo:1,kick:K,titulo:'¿Cuántas barcas de cada clase?',min:3,
   g:['Dejad que lo intenten con dibujos.','Sale sin letras. Con números grandes, el sistema es más cómodo.','Una ecuación cuenta barcas y la otra, personas. No se mezclan.'],
   cuerpo:r=>'<p>Ocho barcas, unas de 2 plazas y otras de 3. Van llenas y llevan a 19 personas. <b>¿Cuántas hay de cada clase?</b></p>'+
     '<div class="b5-barcas">'+F6.barcas(r>=1?2:0)+'</div>'+
     hid(r>=1,'<p class="b5-c">Todas de 2 plazas: '+m('2 · 8 = 16')+'. Faltan '+m('19 - 16 = 3')+' plazas: 3 barcas de 3 plazas y 5 de 2.</p>')+
     hid(r>=2,'<div class="b5-fila">'+S('x + y = 8','2x + 3y = 19')+'<span>① barcas<br>② personas</span></div><p class="b5-c">x, número de barcas de 2 plazas; y, número de barcas de 3.</p>'),
   rev:['',''],
   nota:NOTA},

  {id:'b5-modelo',sub:'5.1',ep:'5.1',parte:1,marca:'5.1.1',solo:1,kick:K,titulo:'Del enunciado al sistema',min:5,
   g:['Que alguien lo cuente con sus palabras.','«x es el PRECIO de una pizza», no «x son las pizzas».','Cada dato da una ecuación, aunque los dos vengan en una sola frase. Aquí todo son euros.',
      'La y va sola: sustitución.','En el enunciado, no solo en las ecuaciones: si las hemos escrito mal, también se cumplen.','Al cuaderno, cinco minutos.'],
   cuerpo:r=>'<p>Dos pizzas y una ensalada cuestan 24 €. Tres pizzas y dos ensaladas cuestan 39 €. <b>¿Cuánto cuesta cada cosa?</b></p>'+
     '<div class="b5-dos"><div class="b5-datos">'+hid(r>=1,DATOS('x, precio de una pizza, en euros','y, precio de una ensalada, en euros',m('2x + y = 24'),m('3x + 2y = 39'),r>=1,r>=2))+'</div>'+
     hid(r>=3,U6.cad(MOD,7))+'</div>'+
     hid(r>=4,'<p class="b5-c">En el enunciado: '+m('18 + 6 = 24')+' y '+m('27 + 12 = 39')+'.</p><p class="box u6-concl">La pizza cuesta 9 € y la ensalada, 6 €.</p>'),
   rev:['','','',''],cmin:5,cuad:CUAD,
   nota:NOTA},

  U6.res({id:'b5-ej1',sub:'5.1',ep:'5.1',kick:K,titulo:'Pasan los años para los dos',min:4,
    preg:'Una entrenadora tiene cuatro veces la edad de un jugador. Dentro de 5 años, la edad de ella será el triple de la de él. ¿Cuántos años tiene cada uno?<br><span class="muted">x, edad de ella ahora; y, edad de él ahora, en años.</span>',
    plantea:1,fig:EDAD,sist:'[x = 4y; x + 5 = 3(y + 5)]',
    pasos:[['4y + 5 = 3(y + 5)','sustituyo'],['4y + 5 = 3y + 15','multiplico'],['y = 10','reduzco'],['x = 4 · 10','la otra letra'],['x = 40, y = 10','solución']],
    comp:['40 = 4 · 10','40 + 5 = 3 · (10 + 5)'],concl:'Ella tiene 40 años y él, 10.',
    g:['La tabla, primero. ¿Quién cumple años? Los dos.','El triple es de la edad que él tendrá, no de la que tiene.'],
    nota:NOTA}),

  U6.res({id:'b5-ej2',sub:'5.1',ep:'5.1',kick:K,titulo:'Un huerto rectangular',min:4,
    preg:'Un huerto rectangular mide 3 m más de largo que de ancho y su perímetro es de 26 m. ¿Cuánto mide cada lado?<br><span class="muted">x, largo; y, ancho, en metros.</span>',fig:HUERTO,
    plantea:1,sist:'[x − y = 3; 2x + 2y = 26]',
    pasos:[['[2x − 2y = 6; 2x + 2y = 26]','la primera · 2'],['4x = 32','sumo'],['x = 8',': 4'],['8 − y = 3','en la primera'],['x = 8, y = 5','solución']],
    comp:['8 - 5 = 3','2 · 8 + 2 · 5 = 26'],concl:'Mide 8 m de largo y 5 m de ancho.',
    g:['Prueba con un número: si el ancho fuera 10, ¿cuánto mediría el largo?','El perímetro son los cuatro lados. Quien haya sustituido llega igual.'],
    nota:NOTA}),

  {id:'b5-sentido',sub:'5.1',ep:'5.1',parte:1,solo:1,kick:K,titulo:'¿Puede ser?',min:4,
   g:['El sistema está bien resuelto. ¿Entonces?','Mano arriba quien se lo crea.','¿Y este negativo? Mano arriba quien crea que puede ser.','Vale. Se decide leyendo el enunciado, no por el signo.'],
   cuerpo:r=>PR('La cuenta está bien. ¿Vale la solución?')+'<div class="b5-tres">'+
     CASO(1,'Seis equipos, unos de 3 y otros de 5, con 23 personas.','x, número de equipos de 3; y, de equipos de 5.','x + y = 6','3x + 5y = 23','x = 3,5, y = 2,5',U6.no('no hay medio equipo'),r>=1)+
     hid(r>=1,CASO(2,'Dos llaveros y tres postales, 5 €; un llavero y una postal, 4 €.','x, precio de un llavero; y, de una postal, en euros.','2x + 3y = 5','x + y = 4','x = 7, y = −3',U6.no('un precio no es negativo: algún dato está mal'),r>=2))+
     hid(r>=2,CASO(3,'Los números de dos plantas de un edificio suman 1, y la diferencia es 5.','x, la planta más alta; y, la más baja.','x + y = 1','x − y = 5','x = 3, y = −2',U6.si('la planta −2 es un sótano'),r>=3))+
     '</div><p class="b5-c">'+hid(r>=3,U6.clave('mira qué mide cada letra'))+'</p>',
   rev:['','',''],
   nota:NOTA},

  U6.bisagra({id:'b5-bis',sub:'5.1',ep:'5.1',kick:K,titulo:'¿Qué sistema es?',
    preg:'Nora tiene 12 sellos, unos de 1 € y otros de 2 €. En total valen 17 €.<br><span class="muted">x, número de sellos de 1 €; y, número de sellos de 2 €.</span>',
    opc:[['A',S('x + y = 12','x + 2y = 17'),true,'una cuenta sellos y la otra, euros'],['B',S('x + y = 17','x + 2y = 12'),false,'ha cambiado sellos por euros'],
      ['C',S('x + y = 12','2x + y = 17'),false,'el 2 va con los sellos de 2 €, cuyo número es y'],['D',S('x + y = 12','x + y = 17'),false,'en la segunda cuenta sellos, no euros']],
    g:['Pizarrita. Antes, que lean qué es x y qué es y.','¿Qué cuenta cada ecuación? Una, sellos; la otra, euros.'],
    nota:NOTA}),

  {id:'b5-tu',sub:'5.1',ep:'5.1',parte:1,solo:1,kick:K,titulo:'Ahora tú',min:8,
   g:['Solos. Quien termine a) pasa a b).','En b), la respuesta es con palabras: aciertos y fallos.'],
   cuerpo:r=>'<ol class="b5-tu" type="a"><li>Dos números suman 19. El doble del primero menos el segundo es 8. ¿Qué números son?'+
       hid(r>=1,'<div class="b5-fila">'+S('x + y = 19','2x − y = 8')+U6.cad([['3x = 27','sumo'],['x = 9',': 3'],['9 + y = 19','en la primera'],['x = 9, y = 10','solución']],4)+'</div>'+U6.comps(['9 + 10 = 19','2 · 9 - 10 = 8'],true))+'</li>'+
     '<li>En un concurso, cada acierto suma 3 puntos y cada fallo resta 1. Bruno ha contestado 15 preguntas y tiene 33 puntos. ¿Cuántos aciertos y cuántos fallos lleva?'+
       hid(r>=1,'<div class="b5-fila">'+S('x + y = 15','3x − y = 33')+U6.cad([['4x = 48','sumo'],['x = 12',': 4'],['12 + y = 15','en la primera'],['x = 12, y = 3','solución']],4)+'</div>'+U6.comps(['12 + 3 = 15','3 · 12 - 3 = 33'],true)+'<p>12 aciertos y 3 fallos.</p>')+'</li></ol>',
   rev:[''],
   nota:NOTA},

  U6.res({id:'b5-casa',sub:'5.1',ep:'5.1',kick:K,titulo:'¿Dice la verdad el cartel?',min:0,alu:1,
    preg:'Un cartel: «Los melocotones y los kiwis cuestan lo mismo». Dos compras: 2 kg de melocotones y 1 kg de kiwis, 9 €; 1 kg de melocotones y 3 kg de kiwis, 12 €. ¿Es verdad?<br><span class="muted">x, precio de 1 kg de melocotones; y, precio de 1 kg de kiwis, en euros.</span>',
    plantea:1,sist:'[2x + y = 9; x + 3y = 12]',
    pasos:[['y = 9 − 2x','despejo y'],['x + 3(9 − 2x) = 12','sustituyo'],['x + 27 − 6x = 12','multiplico'],['−5x = −15','reduzco'],['x = 3',': −5'],['y = 9 − 2 · 3','la otra letra'],['x = 3, y = 3','solución']],
    comp:['2 · 3 + 3 = 9','3 + 3 · 3 = 12'],concl:'Sí: los dos cuestan 3 € el kilo.',
    g:['Para casa.','Para casa.'],
    nota:NOTA})
 ]});
})();
