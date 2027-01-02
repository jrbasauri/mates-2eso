/* UD6 Mt · Bloque 1 · Ecuaciones con dos incógnitas. */
(function(){
'use strict';
const {C,CP}=window.UDH;
const {MU,BOX}=window.UDH.L;
const m=U6.m,PR=U6.preg,hid=U6.si_;
const C1='1.1.1 Una pareja de números',C2='1.2.1 Tabla y dibujo';
const K1='1.1 Una pareja de números',K2='1.2 Tabla y dibujo';
const NOTA='Verificado: cuentas con código.';

const TIQUE=()=>F6.ticket([{n:'?',nom:'zumo',precio:'2 €'},{n:'?',nom:'magdalena',precio:'1 €'}],'8 €');

/* Dos cajas unidas: una con x y otra con y */
const CAJAS=(a,b)=>'<div class="b1-par2"><span class="b1-cx">x = '+a+'</span><span class="b1-cy">y = '+b+'</span></div>';

const CUAD1=C(C1,[['Ecuación lineal',[m('ax + by = c')+', con a y b distintos de 0']],
  ['Solución',['una pareja','hay infinitas']],['Para hallar una',['1. Elijo x.','2. Despejo y.']]],
  '<p>'+m('3x - y = 8')+'. Con x = 2: '+m('6 - y = 8')+', y = −2.</p>'+CAJAS('2','−2'));

const PTS=[[-1,6],[0,4],[1,2],[2,0],[3,-2]];
const XS=[-1,0,1,2,3],YS=[6,4,2,0,-2];
const CUAD2=CP(C2,[['Despejo una letra.'],['Doy valores a la otra.'],['Dibujo cada pareja: (x, y).']],
  '<p>'+m('2x + y = 4')+', '+m('y = 4 - 2x')+'</p>'+'<div class="b1-cop">'+F6.tabla({cab:{rot:'x',vals:[0,1,2]},filas:[{rot:'y',vals:[4,2,0]}]})+
  '<div class="b1-mini">'+F6.plano({x:[-1,3],y:[-1,5],series:[{puntos:[[0,4],[1,2],[2,0]],recta:true}]})+'</div></div>',
  'Los puntos quedan en línea recta: todos son soluciones.');

/* ¿Cumple la ecuación? dos casos */
const CASO=(rot,cuenta,si,v)=>'<div class="card b1-caso"><p class="muted">'+rot+'</p><p class="xl">'+hid(v,cuenta)+'</p><p>'+hid(v,si?U6.si('sí'):U6.no('no'))+'</p></div>';

UDH.bloque({id:'b1',etq:'Bloque 1: Ecuaciones con dos incógnitas',etqCopia:'Al cuaderno',fecha:'pp. 120 y 121',titulo:'Ecuaciones con dos incógnitas',
 resumen:'Una ecuación con dos letras tiene como solución una pareja de números, y hay muchas.',
 apartados:[['cuaderno','Cuaderno']],
 subs:{'1.1':'Una pareja de números','1.2':'Tabla y dibujo'},
 pantallas:[
  U6.portada({id:'b1-portada',ep:'1.1',bloque:'b1',copias:[C1,C2],libro:'pp. 120 y 121',titulo:'Bloque 1. Ecuaciones con dos incógnitas',
    deberes:'p. 120, actividad 3; p. 121, actividad 5 a, b y d.',
    g:['Unidad nueva. Hasta ahora buscábamos un número. Desde ahora, dos a la vez.'],
    nota:NOTA+' Reserva de deberes: p. 121, act. 9 (dibujar) y 10.'}),

  {id:'b1-abre',sub:'1.1',ep:'1.1',parte:1,solo:1,kick:K1,titulo:'¿Qué ha comprado Nora?',min:3,
   g:['Que propongan. Apunta en la pizarra todo lo que digan.','Esta vale. ¿Es la única?',
      'Con un solo dato no se puede saber. Falta otra pista: la usaremos en el bloque 2.',
      'Señala los colores: morado, lo que lleva x; naranja, lo que lleva y. Serán siempre así.'],
   cuerpo:r=>PR('¿Cuántos zumos y cuántas magdalenas?')+'<div class="b1-dos"><div>'+TIQUE()+'</div><div class="b1-lado">'+
     hid(r>=1,'<p class="xl">3 zumos y 2 magdalenas: 6 + 2 = 8</p>')+
     hid(r>=2,'<p class="b1-otras">Otras (zumos y magdalenas): 1 y 6, 2 y 4, 4 y 0, 0 y 8. <b>Todas valen.</b></p>')+
     hid(r>=3,'<p class="box b1-ec">'+m('2x + y = 8')+'</p><p>x, número de zumos; y, número de magdalenas</p>')+'</div></div>',
   rev:['','',''],
   nota:NOTA},

  {id:'b1-par',sub:'1.1',ep:'1.1',parte:1,marca:'1.1.1',kick:K1,titulo:'La solución es una pareja',min:3,solo:1,
   g:['¿Puedo saber ya cuánto vale x? Aún no: depende de y.','La x la elijo yo. Al elegirla, la y ya no se elige.',
      'Ojo al final: −y = 2, luego y = −2.','Podría seguir toda la mañana. Pero no vale cualquiera: x = 1, y = 3 no la cumple.',
      'Al cuaderno, tres minutos, con las dos cajas.'],
   cuerpo:r=>U6.linea(m('3x - y = 8'))+PR('¿Con qué números se cumple?')+
     '<table class="t b1-elijo">'+[['x = 3','9 - y = 8','y = 1'],['x = 2','6 - y = 8','y = −2'],['x = 0','-y = 8','y = −8']].map((f,k)=>
       '<tr><th scope="row">'+hid(r>k,'Elijo '+f[0])+'</th><td>'+hid(r>k,m(f[1]))+'</td><td><b>'+hid(r>k,m(f[2]))+'</b></td></tr>').join('')+'</table>'+
     hid(r>=3,'<p class="b1-claves">'+U6.clave('solución: una pareja')+' '+U6.clave('hay infinitas')+'</p>'+
       MU('Lineal: letras sin exponentes y sin multiplicarse entre sí.')),
   rev:['','',''],cmin:3,cuad:CUAD1,
   nota:NOTA},

  {id:'b1-ej1',sub:'1.1',ep:'1.1',parte:1,solo:1,kick:K1,titulo:'¿Es solución?',min:2,
   g:['Mitad de la clase, la primera; mitad, la segunda.','Los mismos números, cambiados de sitio, ya no valen.'],
   cuerpo:r=>U6.linea(m('5x + 2y = 3'))+PR('¿Es x = −1, y = 4? ¿Y x = 4, y = −1?')+'<div class="b1-casos">'+
     CASO('x = −1, y = 4',m('5 · (-1) + 2 · 4 = -5 + 8 = 3'),true,r>=1)+
     CASO('x = 4, y = −1',m('5 · 4 + 2 · (-1) = 20 - 2 = 18'),false,r>=1)+'</div>'+
     hid(r>=1,'<p class="box u6-concl">Cada número va con su letra.</p>'),
   rev:[''],
   nota:NOTA},

  U6.bisagra({id:'b1-bis',sub:'1.1',ep:'1.1',kick:K1,titulo:'¿Qué pareja la cumple?',preg:m('3x + y = 5'),
   opc:[['A','x = 1, y = 2',true,'3 · 1 + 2 = 5'],['B','x = 2, y = 1',false,'están cambiados: da 7'],
     ['C','x = −1, y = 2',false,'3 · (−1) es −3: da −1'],['D','x = 5, y = 0',false,'el 5 es el resultado: da 15']],
   g:['Letra en la pizarrita, sin hablar.','Si sale mucho B, vuelve a las dos cajas: primero x, después y.'],
   nota:NOTA}),

  {id:'b1-casa1',sub:'1.1',ep:'1.1',parte:1,solo:1,kick:K1,titulo:'¿Es lineal?',min:0,alu:1,
   g:['Para casa.','Para casa.'],
   cuerpo:r=>PR('¿Cuáles son lineales con dos incógnitas?')+'<div class="b1-casos">'+
     ['4x - y = 3','xy = 10','x^2 + y = 5'].map((e,k)=>'<div class="card xl b1-caso">'+m(e)+'<br>'+hid(r>=1,k?U6.no('no'):U6.si('sí'))+'</div>').join('')+'</div>'+
     hid(r>=1,'<p class="box u6-concl">Solo la primera. En la segunda las letras se multiplican y en la tercera hay un cuadrado: las dos son de grado 2.</p>'),
   rev:[''],
   nota:NOTA},

  {id:'b1-tabla',sub:'1.2',ep:'1.2',parte:1,marca:'1.2.1',kick:K2,titulo:'Las soluciones, en un dibujo',min:4,solo:1,
   g:['Despejo la que va sola, sin número delante: así no salen fracciones. Que rellenen la tabla.','Con x = −1: 4 − 2 · (−1) = 6. Ahí se falla.',
      'El primero dice cuánto a la derecha; el segundo, cuánto hacia arriba.','Cada vez que x sube 1, y baja 2: por eso van en línea.',
      'Al cuaderno, tres minutos, con el dibujo.'],
   cuerpo:r=>'<div class="b1-dos"><div class="b1-lado">'+U6.linea(m('2x + y = 4')+' <span class="b1-flecha">→</span> '+m('y = 4 - 2x'))+
     F6.tabla({cab:{rot:'x',vals:XS},filas:[{rot:'y',vals:YS}],vis:r>=1?5:0})+
     hid(r>=2,'<p>'+U6.clave('(1, 2): primero x, después y')+'</p>')+hid(r>=3,'<p>'+U6.clave('cada punto, una solución')+'</p>')+'</div>'+
     '<div class="b1-plano">'+F6.plano({x:[-2,4],y:[-3,7],series:r>=2?[{puntos:PTS,recta:r>=3}]:[],marca:r===2?[1,2]:null})+'</div></div>',
   rev:['','',''],cmin:4,cuad:CUAD2,
   nota:NOTA},

  {id:'b1-ej2',sub:'1.2',ep:'1.2',parte:1,solo:1,kick:K2,titulo:'¿Está en la recta?',min:2,
   g:['¿Hace falta hacer el dibujo?','Estar en la recta y cumplir la ecuación es lo mismo.'],
   cuerpo:r=>U6.linea(m('x + 3y = 11'))+PR('¿Pasa su recta por el punto (2, 3)? ¿Y por el (4, 1)?')+'<div class="b1-casos">'+
     CASO('(2, 3)',m('2 + 3 · 3 = 11'),true,r>=1)+CASO('(4, 1)',m('4 + 3 · 1 = 7'),false,r>=1)+'</div>'+
     hid(r>=1,'<p class="box u6-concl">No hace falta dibujar: basta sustituir.</p>'),
   rev:[''],
   nota:NOTA},

  {id:'b1-casa2',sub:'1.2',ep:'1.2',parte:1,solo:1,kick:K2,titulo:'Haz una tabla',min:0,alu:1,
   g:['Para casa.','Para casa.'],
   cuerpo:r=>'<div class="b1-dos"><div class="b1-lado">'+U6.linea(m('y = 3x - 4'))+
     F6.tabla({cab:{rot:'x',vals:[-1,0,1,2]},filas:[{rot:'y',vals:[-7,-4,-1,2]}],vis:r>=1?4:0})+
     hid(r>=1,'<p>Cada vez que x sube 1, y sube 3.</p>')+'</div><div class="b1-plano">'+
     F6.plano({x:[-2,3],y:[-8,3],series:r>=1?[{puntos:[[-1,-7],[0,-4],[1,-1],[2,2]]}]:[]})+'</div></div>',
   rev:[''],
   nota:NOTA}
 ]});
})();
