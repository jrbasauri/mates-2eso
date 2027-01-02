/* UD6 Mt · Bloque 2 · Sistemas de ecuaciones. */
(function(){
'use strict';
const {C}=window.UDH;
const m=U6.m,PR=U6.preg,hid=U6.si_,S=U6.sis;
const C1='2.1.1 Sistema y solución';
const K1='2.1 La solución común';
const NOTA='Verificado: cuentas con código.';

/* Las cinco compras de 8 €. r: 0 a 3 */
const TARJ=r=>'<div class="b2-tarj">'+[[0,8],[1,6],[2,4],[3,2],[4,0]].map(p=>{const ok=p[0]+p[1]===5;
  return'<div class="card b2-compra'+(r>=2?(ok?' si':' fuera'):'')+'"><p><span class="u6-inc">zumos: <b>'+p[0]+'</b></span></p><p><span class="u6-y">magdalenas: <b>'+p[1]+'</b></span></p>'+
    '<p class="b2-tot">'+hid(r>=1,'cosas: <b>'+(p[0]+p[1])+'</b>')+'</p><p>'+hid(r>=2,ok?U6.si('queda'):U6.no('no'))+'</p></div>'}).join('')+'</div>';

const A=['x = 0, y = 6','x = 4, y = 0'],B=['x = 0, y = 1','x = 5, y = 6'],COM=['x = 2, y = 3'];
const CONJ=r=>F6.conjuntos({a:r>=1?A:[],b:r>=2?B:[],comun:r>=3?COM:[]});
const CUAD=C(C1,[['Sistema',['dos ecuaciones que se cumplen a la vez']],
  ['Solución',['la pareja que cumple las dos','compruebo siempre en las dos ecuaciones']]],
  S('3x + 2y = 12','x − y = −1')+'<div class="b2-mini">'+F6.conjuntos({a:[],b:[],comun:COM})+'</div><p>Solución: x = 2, y = 3.</p>');

/* Comprobar una pareja en las dos ecuaciones */
const DOS=(e1,e2,c1,ok1,c2,ok2,fr,v)=>'<div class="b2-arriba">'+S(e1,e2,{num:1})+'</div><div class="b2-cajas">'+
  [[c1,ok1,'①'],[c2,ok2,'②']].map(c=>'<div class="card"><p class="b2-n">'+c[2]+'</p><p class="xl">'+hid(v,m(c[0]))+'</p><p>'+hid(v,c[1]?U6.si('sí'):U6.no('no'))+'</p></div>').join('')+'</div>'+
  hid(v,'<p class="box u6-concl">'+fr+'</p>');
const ej=o=>({id:o.id,sub:'2.1',ep:'2.1',parte:1,solo:1,kick:K1,titulo:o.titulo,min:2,g:o.g,rev:[''],nota:NOTA,
  cuerpo:r=>PR(o.preg)+DOS(o.e[0],o.e[1],o.c[0],o.ok[0],o.c[1],o.ok[1],o.fr,r>=1)});

UDH.bloque({id:'b2',etq:'Bloque 2: Sistemas de ecuaciones',etqCopia:'Al cuaderno',fecha:'p. 122',titulo:'Sistemas de ecuaciones',
 resumen:'Dos ecuaciones que se cumplen a la vez, y la pareja que las cumple.',
 apartados:[['cuaderno','Cuaderno']],
 subs:{'2.1':'La solución común'},
 pantallas:[
  U6.portada({id:'b2-portada',ep:'2.1',bloque:'b2',copias:[C1],libro:'p. 122',titulo:'Bloque 2. Sistemas de ecuaciones',
    deberes:'p. 122, actividades 12 y 13.',
    g:['Volvemos al ticket de Nora, ahora con otra pista.'],
    nota:NOTA+' Reserva de deberes: p. 130, act. 47 (solo b y d; en a y c las dos ecuaciones son la misma).'}),

  {id:'b2-abre',sub:'2.1',ep:'2.1',parte:1,solo:1,kick:K1,titulo:'La segunda pista',min:3,
   g:['Todas valían con la primera pista.','¿Qué tarjeta suma 5?','Solo una cumple las dos pistas.',
      'La llave significa «a la vez». El libro la pone a la derecha; es lo mismo.'],
   cuerpo:r=>'<p class="b2-pista">① Nora ha pagado 8 €.</p>'+'<p class="b2-pista">'+hid(r>=1,'② Ha comprado 5 cosas.')+'</p>'+TARJ(r)+
     hid(r>=3,'<div class="b2-junta">'+S('2x + y = 8','x + y = 5')+' '+U6.clave('sistema: las dos a la vez')+'</div>'),
   rev:['','',''],
   nota:NOTA},

  {id:'b2-sistema',sub:'2.1',ep:'2.1',parte:1,marca:'2.1.1',solo:1,kick:K1,titulo:'La pareja que cumple las dos',min:3,
   g:['Cada óvalo guarda las soluciones de una ecuación.','Son infinitas: ponemos dos. Pide que comprueben una.',
      'Estas no cumplen la primera.','Es la única que está en los dos. Una pareja, una solución.',
      'Al cuaderno, tres minutos, con los óvalos.'],
   cuerpo:r=>'<div class="b2-dos"><div class="b2-lado">'+S('3x + 2y = 12','x − y = −1',{num:1})+
     hid(r>=1,'<p>① Cumplen la primera.</p>')+hid(r>=2,'<p>② Cumplen la segunda.</p>')+
     hid(r>=3,'<p>'+U6.clave('solución: cumple las dos')+'</p>')+'</div><div class="b2-conj">'+CONJ(r)+'</div></div>',
   rev:['','',''],cmin:3,cuad:CUAD,
   nota:NOTA},

  ej({id:'b2-ej1',titulo:'Comprueba en las dos',preg:'¿Es x = 4, y = −1 solución?',e:['2x + 3y = 5','x − 4y = 8'],
    c:['2 · 4 + 3 · (-1) = 8 - 3 = 5','4 - 4 · (-1) = 4 + 4 = 8'],ok:[true,true],fr:'Cumple las dos: es la solución.',
    g:['No hay que resolver nada: sustituir y mirar.','En la segunda, −4 · (−1) = +4.']}),

  ej({id:'b2-ej2',titulo:'¿Y esta?',preg:'¿Es x = 1, y = 5 solución?',e:['4x + y = 9','2x − y = 3'],
    c:['4 · 1 + 5 = 9','2 · 1 - 5 = -3'],ok:[true,false],fr:'Falla la segunda: no es solución.',
    g:['Comprobad siempre las dos.','Una sola no basta. Tiene que cumplir las dos.']}),

  U6.bisagra({id:'b2-bis',sub:'2.1',ep:'2.1',kick:K1,titulo:'¿Cuál es la solución?',preg:S('x + y = 2','2x − y = 7'),
   opc:[['A','x = 0, y = 2',false,'solo cumple la primera'],['B','x = 5, y = 3',false,'solo cumple la segunda'],
     ['C','x = 3, y = −1',true,'cumple las dos'],['D','x = −1, y = 3',false,'están cambiados: cumple la primera, pero la segunda da −5']],
   g:['Pizarrita. Avisa: hay que mirar las dos.','Si sale mucho A, han parado en la primera ecuación. Vuelve a los óvalos.'],
   nota:NOTA}),

  {id:'b2-casa',sub:'2.1',ep:'2.1',parte:1,solo:1,kick:K1,titulo:'Inventa un sistema',min:0,alu:1,
   g:['Para casa.','Para casa.'],
   cuerpo:r=>PR('Inventa un sistema con la solución x = 3, y = −2.')+
     '<p>Pista: escribe dos primeros miembros y calcula cuánto valen. El segundo no puede ser el doble ni el triple del primero: diría lo mismo.</p>'+
     hid(r>=1,'<div class="b2-dos"><div><p>Un ejemplo:</p><p class="xl">'+m('x + y')+' vale '+m('3 + (-2) = 1')+'</p><p class="xl">'+m('3x - y')+' vale '+m('9 + 2 = 11')+'</p></div>'+
       S('x + y = 1','3x − y = 11')+'</div><p class="box u6-concl">Hay infinitos: comprueba el tuyo.</p>'),
   rev:[''],
   nota:NOTA}
 ]});
})();
