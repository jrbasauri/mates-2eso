/* UD6 Mt · Bloque 3 · Resolver con tablas. */
(function(){
'use strict';
const {CP}=window.UDH;
const {MU}=window.UDH.L;
const m=U6.m,PR=U6.preg,hid=U6.si_,S=U6.sis;
const C1='3.1.1 Resolver con tablas';
const K1='3.1 Dos tablas, una pareja',K2='3.2 ¿Siempre hay una solución?';
const NOTA='Verificado: cuentas con código.';
const plano=(x,y,series,marca)=>F6.plano({x,y,series,marca});

/* Las dos filas de puntos de x + y = 6 y x − y = 2. r: 0 a 3 (dibujo quieto; la animación lo sustituye) */
const ANIM=r=>{const n=r===0?0:r===1?3:r===2?5:7,xs=[0,1,2,3,4,5,6];
  const a=xs.slice(0,n).map(x=>[x,6-x]),b=xs.slice(0,n).map(x=>[x,x-2]);
  return'<div class="b3-dos"><div>'+S('x + y = 6','x − y = 2',{num:1})+PR('¿Se encontrarán?')+
    hid(r>=1,'<p>Distancia: 8, 6, 4'+(r>=2?', 2, <b>0</b>':'')+(r>=3?', 2, 4':'')+'</p>')+hid(r>=2,'<p>'+U6.clave('misma x y misma y')+'</p>')+
    '</div><div class="b3-plano">'+plano([-1,7],[-3,7],[{puntos:a,recta:r>=3,rot:r>=3?'①':''},{puntos:b,forma:'rombo',recta:r>=3,rot:r>=3?'②':''}],r>=2?[4,2]:null)+'</div></div>'};

const XS=[-2,-1,0,1,2],F1=[3,2,1,0,-1],F2=[0,2,4,6,8];
const V=['','','','',''];
const CUAD=CP(C1,[['Despejo la misma letra en las dos.'],['Una tabla de cada una, con las mismas x.'],['Busco la columna que coincide.'],['Compruebo.']],
  '<div class="b3-cop"><p>'+m('y = 1 - x')+', '+m('y = 2x + 4')+':<br><b>x = −1, y = 2</b></p><div class="b3-mini">'+
  plano([-3,2],[-1,4],[{puntos:[[0,1],[1,0]],recta:true},{puntos:[[-1,2],[0,4]],recta:true}],[-1,2])+'</div></div>');

const TRES=(k,a,b,rot,deb,serie,marca)=>'<div class="b3-caso">'+S(a,b)+'<div class="b3-peq">'+plano([-1,5],[-1,5],serie,marca)+'</div><p>'+U6.clave(rot)+'</p>'+(deb?'<p>'+deb+'</p>':'')+'</div>';
const R1=[[0,4],[4,0]];

/* Sistema, el mismo con una ecuación multiplicada, y el veredicto */
const CASA=(a,b,c,d,que,v)=>'<div class="b3-caso">'+S(a,b)+'<p>'+hid(v,'↓')+'</p>'+hid(v,S(c,d))+'<p>'+hid(v,U6.clave(que))+'</p></div>';

UDH.bloque({id:'b3',etq:'Bloque 3: Resolver con tablas',etqCopia:'Al cuaderno',fecha:'p. 123',titulo:'Resolver con tablas',
 resumen:'Dos tablas con las mismas x, y la columna que coincide. A veces no hay ninguna solución, o hay infinitas.',
 apartados:[['cuaderno','Cuaderno']],
 subs:{'3.1':'Dos tablas, una pareja','3.2':'¿Siempre hay una solución?'},
 pantallas:[
  U6.portada({id:'b3-portada',ep:'3.1',bloque:'b3',copias:[C1],libro:'p. 123',titulo:'Bloque 3. Resolver con tablas',
    deberes:'p. 123, actividad 15.',
    g:['Ya sabemos comprobar una solución. Ahora hay que encontrarla.'],
    nota:NOTA+' Reserva de deberes: p. 123, act. 17 (b y c).'}),

  U6.hueco({id:'b3-anim',sub:'3.1',ep:'3.1',kick:K1,titulo:'Dos filas de puntos',min:3,rev:['','',''],
    g:['Votación rápida: ¿sí o no? ¿Dónde?','Que canten la distancia: 8, 6, 4… ¿Qué toca ahora?',
       'Coinciden: esa pareja cumple las dos ecuaciones.','Después se vuelven a separar. Por eso solo hay una.'],
    cuerpo:ANIM,nota:NOTA}),

  {id:'b3-tablas',sub:'3.1',ep:'3.1',parte:1,marca:'3.1.1',solo:1,kick:K1,titulo:'Resolver con dos tablas',min:4,
   g:['Despejo la y en las dos. En la segunda, cuidado: cambian todos los signos.','Media clase, esta tabla; la otra media, la siguiente.',
      'Las mismas x que antes, para poder comparar.','No basta con que un número salga en las dos filas: tiene que ser en la misma columna.',
      'Al cuaderno, cuatro minutos, con las dos rectas.'],
   cuerpo:r=>'<div class="b3-dos"><div class="b3-lado">'+S('x + y = 1','2x − y = −4',{num:1})+
     '<p class="xl">'+m('y = 1 - x')+'&emsp;&emsp;'+m('y = 2x + 4')+'</p>'+
     F6.tabla({cab:{rot:'x',vals:XS},filas:[{rot:'① y',vals:r>=1?F1:V},{rot:'② y',vals:r>=2?F2:V}],col:r>=3?1:null})+
     hid(r>=3,'<p>'+U6.clave('misma x, misma y')+'</p>')+'</div><div class="b3-plano">'+
     plano([-3,3],[-2,9],r>=3?[{puntos:[[0,1],[1,0]],recta:true,rot:'①'},{puntos:[[-2,0],[0,4]],forma:'rombo',recta:true,rot:'②'}]:[],r>=3?[-1,2]:null)+'</div></div>',
   rev:['','',''],cmin:4,cuad:CUAD,
   nota:NOTA},

  {id:'b3-ej1',sub:'3.1',ep:'3.1',parte:1,solo:1,kick:K1,titulo:'Encuentra la columna',min:3,
   g:['Dos minutos en el cuaderno, por parejas: una fila cada uno.','El −1 sale en las dos filas, pero en columnas distintas. No vale.',
      'Comprobar en las dos, siempre.'],
   cuerpo:r=>'<div class="b3-lado">'+S('2x + y = 7','x − y = 2',{num:1})+
     '<p class="xl">'+hid(r>=1,m('y = 7 - 2x')+'&emsp;&emsp;'+m('y = x - 2'))+'</p>'+
     F6.tabla({cab:{rot:'x',vals:[0,1,2,3,4]},filas:[{rot:'① y',vals:r>=1?[7,5,3,1,-1]:V},{rot:'② y',vals:r>=1?[-2,-1,0,1,2]:V}],col:r>=2?3:null})+
     hid(r>=2,'<p class="xl"><b>x = 3, y = 1</b></p>')+U6.comps(['2 · 3 + 1 = 7','3 - 1 = 2'],r>=2)+'</div>',
   rev:['',''],
   nota:NOTA},

  U6.bisagra({id:'b3-bis',sub:'3.1',ep:'3.1',kick:K1,titulo:'¿Cuál es la solución?',
    preg:F6.tabla({cab:{rot:'x',vals:[0,1,2,3]},filas:[{rot:'① y',vals:[8,6,4,2]},{rot:'② y',vals:[2,3,4,5]}]}),
    opc:[['A','x = 4, y = 2',false,'están cambiados'],['B','x = 2, y = 4',true,'en esa columna coinciden'],
      ['C','x = 0, y = 2',false,'el 2 sale en las dos filas, pero con x distinta'],['D','x = 3, y = 2',false,'con x = 3 la segunda da 5, no 2']],
    g:['Pizarrita. No hay que calcular nada: solo leer la tabla.','Si sale A, recuerda: la x está en la cabecera; la y, dentro.'],
    nota:NOTA}),

  {id:'b3-tres',sub:'3.2',ep:'3.2',parte:1,solo:1,kick:K2,titulo:'¿Siempre se cruzan?',min:3,
   g:['Lo normal: dos rectas se cruzan en un punto.','¿Puede una suma valer 4 y 2 a la vez?',
      'La segunda pista no dice nada nuevo. El libro hace la pregunta en la página 123 y no la contesta.'],
   cuerpo:r=>'<div class="b3-tres">'+
     TRES(0,'x + y = 4','x − y = 2','una solución','',[{puntos:R1,recta:true},{puntos:[[2,0],[4,2]],forma:'rombo',recta:true}],[3,1])+
     hid(r>=1,TRES(1,'x + y = 4','x + y = 2','ninguna','Lo mismo no puede sumar 4 y 2.',[{puntos:R1,recta:true},{puntos:[[0,2],[2,0]],forma:'rombo',recta:true}]))+
     hid(r>=2,TRES(2,'x + y = 4','2x + 2y = 8','infinitas','La segunda es el doble de la primera.',[{puntos:R1,recta:true},{puntos:[[1,3],[3,1]],forma:'rombo',recta:true}]))+'</div>',
   rev:['',''],
   nota:NOTA},

  {id:'b3-casa',sub:'3.2',ep:'3.2',parte:1,solo:1,kick:K2,titulo:'¿Cuántas soluciones tiene?',min:0,alu:1,
   g:['Para casa.','Para casa.'],
   cuerpo:r=>PR('¿Cuántas soluciones tiene cada sistema?')+'<div class="b3-tres">'+
     CASA('2x − y = 3','4x − 2y = 10','4x − 2y = 6','4x − 2y = 10','ninguna',r>=1)+
     CASA('x − 3y = 2','3x − 9y = 6','3x − 9y = 6','3x − 9y = 6','infinitas',r>=1)+'</div>'+
     hid(r>=1,'<p class="box u6-concl">La primera, ninguna: la primera ecuación por 2 da 6, no 10. La segunda, infinitas: la primera por 3 es la segunda.</p>'),
   rev:[''],
   nota:NOTA},

  U6.hueco({id:'b3-juego',sub:'3.2',ep:'3.2',kick:K2,titulo:'¿Se cruzan?',min:0,alu:1,
    g:['Para casa.'],
    cuerpo:()=>PR('¿Se cruzan, son paralelas o son la misma?')+MU('Predice antes de dibujar.'),nota:NOTA})
 ]});
})();
