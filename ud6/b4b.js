/* UD6 Mt · Bloque 4b · Método de igualación. */
(function(){
'use strict';
const {CP,C}=window.UDH;
const {MU}=window.UDH.L;
const m=U6.m,PR=U6.preg,hid=U6.si_,S=U6.sis;
const NOTA='Verificado: cuentas con código.';
const C1='4.2.1 Igualación',K='4.2 Igualación';

const CUAD=CP(C1,[['Despejo la misma letra en las dos.'],['Igualo las expresiones.'],['Resuelvo.'],['Calculo la otra letra.'],['Compruebo.']],
  '<div class="b4b-cop">'+S('x = 4 − 2y','x = 7 + y')+'<div><p>'+m('4 - 2y = 7 + y')+'</p><p>y = −1, x = 6</p></div></div>');

const CARTEL=(n,a,b)=>'<div class="card b4b-cartel"><p><b>Pista '+n+'</b></p><p class="xl">'+a+' € de entrada</p><p class="xl">y '+b+' € por hora</p></div>';
const MOD=[['[x = 4 − 2y; x = 7 + y]','despejo x en las dos'],['4 − 2y = 7 + y','igualo'],['−3y = 3','reduzco'],['y = −1',': −3'],['x = 7 + (−1)','la otra letra'],['x = 6, y = −1','solución']];
const VEN=[1,2,4,6];

UDH.bloque({id:'b4b',etq:'Bloque 4b: Método de igualación',etqCopia:'Al cuaderno',fecha:'p. 125',titulo:'Método de igualación',
 resumen:'Despejar la misma letra en las dos ecuaciones e igualar lo que queda.',
 apartados:[['cuaderno','Cuaderno']],
 subs:{'4.2':'Igualación'},
 pantallas:[
  U6.portada({id:'b4b-portada',ep:'4.2',bloque:'b4b',copias:[C1],libro:'p. 125',titulo:'Bloque 4b. Método de igualación',
    deberes:'p. 130, actividad 53 b.',
    g:['Es lo de las tablas, pero sin buscar la columna.'],
    nota:NOTA+' Reserva: p. 125, act. 22 (los mismos sistemas que en sustitución, para comparar) y act. 24 (tiene cuatro errores que se compensan: la solución sale bien).'}),

  {id:'b4b-abre',sub:'4.2',ep:'4.2',parte:1,solo:1,kick:K,titulo:'¿Cuándo cuestan lo mismo?',min:3,
   g:['¿Cuál elegirías para una hora? ¿Y para seis?','Con la tabla se ve. ¿Y si costaran lo mismo a las 17 horas?','Si las dos expresiones valen y, son iguales entre sí.'],
   cuerpo:r=>'<div class="b4b-carteles">'+CARTEL('A',4,2)+CARTEL('B',1,3)+'</div>'+PR('Alquiler de patines: ¿cuándo cuestan lo mismo?')+
     F6.tabla({cab:{rot:'horas',vals:[1,2,3,4]},filas:[{rot:'A (€)',vals:r>=1?[6,8,10,12]:['','','','']},{rot:'B (€)',vals:r>=1?[4,7,10,13]:['','','','']}],col:r>=1?2:null})+
     hid(r>=1,'<p class="xl b4b-c">A las 3 horas, 10 €.</p>')+
     hid(r>=2,'<div class="b4b-cop">'+S('y = 2x + 4','y = 3x + 1')+'<div><p class="xl">'+m('2x + 4 = 3x + 1')+'</p><p class="xl">x = 3, y = 10</p></div></div><p class="b4b-c">x, número de horas; y, precio en euros. Los dos precios son y: los igualo.</p>'),
   rev:['',''],
   nota:NOTA},

  {id:'b4b-modelo',sub:'4.2',ep:'4.2',parte:1,marca:'4.2.1',solo:1,kick:K,titulo:'Los pasos de la igualación',min:4,
   g:['La MISMA letra en las dos. Si no, no se pueden igualar.','Se igualan las expresiones, no las ecuaciones.','Una sola letra: unidad 5.',
      'En cualquiera de las dos sale lo mismo: 4 − 2 · (−1) también es 6.','Al cuaderno, tres minutos.'],
   cuerpo:r=>'<div class="u6-res"><div>'+S('x + 2y = 4','x − y = 7')+'</div>'+U6.cad(MOD,VEN[Math.min(r,3)])+'</div>'+
     U6.comps(['6 + 2 · (-1) = 4','6 - (-1) = 7'],r>=3),
   rev:['','',''],cmin:3,cuad:CUAD,
   nota:NOTA},

  U6.res({id:'b4b-ej1',sub:'4.2',ep:'4.2',kick:K,titulo:'Con la y',min:4,preg:'¿Qué letra despejo en las dos?',sist:'[4x + y = 3; y − 2x = 9]',
    pasos:[['[y = 3 − 4x; y = 9 + 2x]','despejo y en las dos'],['3 − 4x = 9 + 2x','igualo'],['−6x = 6','reduzco'],['x = −1',': −6'],['y = 9 + 2 · (−1)','la otra letra'],['x = −1, y = 7','solución']],
    comp:['4 · (-1) + 7 = 3','7 - 2 · (-1) = 9'],
    g:['En la segunda, la y va delante: que no confundan el orden.','6 entre −6 es −1. Que alguien compruebe con la otra expresión.'],
    nota:NOTA}),

  U6.bisagra({id:'b4b-bis',sub:'4.2',ep:'4.2',kick:K,titulo:'¿Qué escribo ahora?',preg:S('x = 3y − 4','x = 8 − y'),
    opc:[['A',m('3y - 4 + 8 - y = 0'),false,'las suma en vez de igualarlas'],['B',m('3y - 4 = 8 - y'),true,'iguala las dos expresiones'],
      ['C',m('3y - 4 = y - 8'),false,'ha cambiado los signos de la segunda'],['D',m('x = y'),false,'iguala las letras, no las expresiones']],
    g:['Pizarrita. Solo el paso 2.','Quien elige D iguala las letras: nadie ha dicho que x e y valgan lo mismo.'],
    nota:NOTA}),

  U6.res({id:'b4b-ej2',sub:'4.2',ep:'4.2',kick:K,titulo:'Con denominador',min:4,preg:'Esta vez, la x a propósito, para practicar la fracción.',sist:'[2x − y = 5; x + y = 7]',
    pasos:[['[x = (5 + y)/2; x = 7 − y]','despejo x en las dos'],['(5 + y)/2 = 7 − y','igualo'],['5 + y = 14 − 2y','· 2 en los dos'],['3y = 9','reduzco'],['y = 3',': 3'],['x = 7 − 3','la otra letra'],['x = 4, y = 3','solución']],
    comp:['2 · 4 - 3 = 5','4 + 3 = 7'],concl:'Con la y no había fracción: elegir bien ahorra trabajo.',
    g:['El 2 divide a todo: al 5 y a la y. La raya hace de paréntesis.','Al quitar el 2 se multiplica el otro miembro entero: 14 − 2y.'],
    nota:NOTA})
 ]});
})();
