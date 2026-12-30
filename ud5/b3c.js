/* UD5 Mt · Bloque 3c · Ecuaciones con denominadores y número de soluciones. */
(function(){
'use strict';
const {C,CP}=window.UDH;
const m=U5.m,PR=U5.preg,hid=U5.si_;
const COP1='3.4.1 Quitar denominadores',COP2='3.5.1 Cuando la x desaparece';
const K='3.4 Con denominadores',K2='3.5 ¿Siempre hay una solución?';
const V='Verificado: cuentas con código.';

/* La barra «todo el camino»: cuarta y sexta parte, después partida en 12 trozos */
const BARRA=r=>{const x0=20,W=720,u=W/12,y=70,H=56,t=(x,yy,s,c)=>'<text x="'+x+'" y="'+yy+'" text-anchor="middle"'+(c?' class="'+c+'"':'')+'>'+s+'</text>';
  let h='<rect class="b3c-barra" x="'+x0+'" y="'+y+'" width="'+W+'" height="'+H+'"/>'+
    '<rect class="b3c-cuarto" x="'+x0+'" y="'+y+'" width="'+3*u+'" height="'+H+'"/><rect class="b3c-sexto" x="'+(x0+3*u)+'" y="'+y+'" width="'+2*u+'" height="'+H+'"/>';
  if(r>=1)for(let k=1;k<12;k++)h+='<path class="b3c-corte" d="M'+(x0+k*u)+' '+y+'v'+H+'"/>';
  if(r>=3)for(let k=0;k<12;k++)h+=t(x0+(k+.5)*u,y+36,'2');
  else h+=r>=1?t(x0+1.5*u,y+36,'3')+t(x0+4*u,y+36,'2'):t(x0+1.5*u,y+36,'cuarta')+t(x0+4*u,y+36,'sexta');
  h+='<path class="b3c-llave" d="M'+x0+' '+(y-6)+'q0 -14 14 -14H'+(x0+2.5*u-14)+'q14 0 14 -14q0 14 14 14H'+(x0+5*u-14)+'q14 0 14 14"/>'+
    t(x0+2.5*u,28,r>=2?'5 trozos son 10 km':'10 km')+
    t(x0+W/2,y+H+36,r>=3?'todo el camino: 12 trozos de 2 km':'todo el camino, <tspan class="b3c-v">x</tspan>');
  return'<svg class="b3c-svg" viewBox="0 0 760 170" role="img" aria-label="Barra de todo el camino con la cuarta y la sexta parte marcadas">'+h+'</svg>'};

/* Balanza con un rótulo en cada plato; baja: 'der' o null */
const BAL=(izq,der,baja)=>{const d=baja==='der'?22:0,a=40+(-d),b=40+d,plato=(x,y,s)=>'<path class="b3c-hilo" d="M'+x+' '+y+'l-52 62M'+x+' '+y+'l52 62"/><path class="b3c-plato" d="M'+(x-62)+' '+(y+62)+'h124l-12 14h-100z"/><text x="'+x+'" y="'+(y+52)+'" text-anchor="middle">'+s+'</text>';
  return'<svg class="b3c-bal" viewBox="0 0 360 178" role="img" aria-label="Balanza '+(baja?'siempre inclinada':'siempre en equilibrio')+'">'+
    '<path class="b3c-pie" d="M180 40V166M130 168H230"/><path class="b3c-viga" d="M75 '+a+'L285 '+b+'"/><circle cx="180" cy="40" r="7"/>'+plato(75,a,izq)+plato(285,b,der)+'</svg>'};
const EXP=s=>s.replace(/x/g,'<tspan class="b3c-v">x</tspan>');

/* La ecuación del modelo con paréntesis en los numeradores y «· 6» bajo cada término */
const SEIS=()=>{const t=h=>'<span class="b3c-t"><span>'+h+'</span><b>· 6</b></span>';
  return'<div class="b3c-seis">'+t(U5.fr('('+m('x+5')+')','2'))+'<span>−</span>'+t(U5.fr('('+m('x-1')+')','3'))+'<span>=</span>'+t('4')+'</div>'};

const CUAD1=CP(COP1,[['Pongo paréntesis en cada numerador'],['Multiplico todos los términos por el m.c.m.'],['Quito paréntesis y resuelvo'],['Compruebo con las fracciones']],
  SEIS()+'<p>'+m('3(x+5)-2(x-1) = 24')+'</p><p>'+m('x+17 = 24')+', luego '+m('x = 7')+'</p>');
const CUAD2=C(COP2,[[m('0x = 4'),['sin solución']],[m('0x = 0'),['se cumple siempre']]],
  '<div class="b3c-par"><div>'+BAL(EXP('3x + 6'),EXP('3x + 10'),'der')+'<p>'+m('3(x+2) = 3x+10')+'</p></div><div>'+BAL(EXP('8x − 2'),EXP('8x − 2'),null)+'<p>'+m('2(4x-1) = 8x-2')+'</p></div></div>');

/* Escalera de métodos: se usa F5.escalera (de abajo arriba); si no está, lista de peldaños */
const PELD=['denominadores','paréntesis','las x a un lado','despejo'];
const ESC=act=>F5.escalera?F5.escalera(PELD.slice().reverse(),PELD.length-1-act):
  '<ol class="b3c-esc">'+PELD.map((p,k)=>'<li class="'+(k===act?'act':'')+'" style="margin-left:'+k*2+'rem">'+p+'</li>').join('')+'</ol>';
const MAPA=['(x-2)/3 = 5','4(x+1) = 2x','9x-1 = 5x+7'];

const XSE=r=>'<div class="b3c-par">'+
  '<div>'+F5.lineas([['3(x+2) = 3x+10'],['3x+6 = 3x+10','quito el paréntesis'],['0x = 4','− 3x y − 6 en los dos']],{col:true})+
    PR('¿Qué número por 0 da 4?')+hid(r>=1,'<p class="box">Ninguno: <b>sin solución</b>.</p>'+BAL(EXP('3x + 6'),EXP('3x + 10'),'der'))+'</div>'+
  '<div>'+hid(r>=2,F5.lineas([['2(4x-1) = 8x-2'],['8x-2 = 8x-2','quito el paréntesis'],['0x = 0','− 8x y + 2 en los dos']],{col:true})+PR('¿Y qué número por 0 da 0?'))+
    hid(r>=3,'<p class="box">Todos: <b>se cumple siempre</b>, es una identidad.</p>'+BAL(EXP('8x − 2'),EXP('8x − 2'),null))+'</div></div>';

UDH.bloque({id:'b3c',etq:'Bloque 3c: Ecuaciones con denominadores',etqCopia:'Al cuaderno',fecha:'pp. 103 y 111',titulo:'Ecuaciones con denominadores',
 resumen:'Quitar denominadores y decidir si una ecuación tiene una solución, ninguna o todas.',
 apartados:[['cuaderno','Cuaderno']],
 subs:{'3.4':'Con denominadores','3.5':'¿Siempre hay una solución?'},
 pantallas:[
  U5.portada({id:'b3c-portada',ep:'3.4',bloque:'b3c',copias:[COP1,COP2],libro:'pp. 103 y 111',titulo:'Ecuaciones con denominadores',
    deberes:'p. 103, actividad 23 b y d; actividad 26 a. Más adelante, p. 111, actividad 73 a y c; actividad 76 a.',
    g:['Objetivo: que desaparezcan los denominadores en el primer paso.'],
    nota:V+' Reserva de deberes: p. 112, act. 78 a.'}),

  {id:'b3c-abre',sub:'3.4',ep:'3.4',parte:1,kick:K,titulo:'¿Cuánto mide el camino?',min:4,solo:1,
   g:['¿En cuántos trozos iguales partirías la barra?','En 12: vale para cuartos y para sextos. Es el m.c.m.',
      'Multiplicar todo por 12 es medir en doceavos. El 10 también se multiplica.','Cinco trozos son 10 km; cada uno, 2 km.'],
   cuerpo:r=>PR('La cuarta parte del camino y la sexta parte suman 10 km.')+BARRA(r)+
     '<div class="b3c-fila"><p class="xl">'+m('x/4+x/6 = 10')+'</p>'+hid(r>=2,'<p class="xl">'+m('3x+2x = 120')+'</p>')+hid(r>=3,'<p class="xl box">'+m('x = 24')+' km</p>')+'</div>',
   rev:['','',''],
   nota:V+' Comprobación: 24/4 + 24/6 = 6 + 4 = 10.'},

  U5.cadena({id:'b3c-ej1',sub:'3.4',ep:'3.4',kick:K,titulo:'Un solo denominador',min:3,enun:'Resuelve.',
   pasos:[['(3x+1)/4 = x-2'],['3x+1 = 4(x-2)','· 4 en los dos'],['3x+1 = 4x-8','quito el paréntesis'],['1+8 = 4x-3x','− 3x y + 8 en los dos'],['x = 9','reduzco']],
   concl:'Comprobación: '+m('(3·9+1)/4 = 7')+' y '+m('9-2 = 7')+' '+U5.si(''),
   g:['El 4 multiplica a todo el otro miembro: paréntesis.','28 entre 4 son 7.'],
   nota:V}),

  U5.cadena({id:'b3c-ej2',sub:'3.4',ep:'3.4',kick:K,titulo:'Antes, deja sola la fracción',min:3,enun:'Resuelve.',
   pasos:[['(x-4)/5+6 = 9'],['(x-4)/5 = 3','− 6 en los dos'],['x-4 = 15','· 5 en los dos'],['x = 19','+ 4 en los dos']],
   concl:'Comprobación: '+m('(19-4)/5+6 = 9')+' '+U5.si(''),
   g:['También vale multiplicar todo por 5, incluidos el 6 y el 9.','Pregunta quién lo ha hecho de la otra manera.'],
   nota:V}),

  U5.cadena({id:'b3c-modelo',sub:'3.4',ep:'3.4',marca:'3.4.1',kick:K,titulo:'Fuera denominadores',min:6,cmin:3,cuad:CUAD1,
   antes:SEIS,
   pasos:[['(x+5)/2-(x-1)/3 = 4'],['3(x+5)-2(x-1) = 24','· 6 en los dos'],['3x+15-2x+2 = 24','quito paréntesis'],['x+17 = 24','reduzco'],['x = 7','− 17 en los dos']],
   concl:'Comprobación: '+m('(7+5)/2-(7-1)/3 = 4')+' '+U5.si(''),
   g:['Tres avisos: paréntesis en los numeradores, el 4 también se multiplica y el menos cambia los dos signos.','12 entre 2 son 6; 6 entre 3 son 2.','Al cuaderno, tres minutos.'],
   nota:V}),

  {id:'b3c-error',sub:'3.4',ep:'3.4',parte:1,kick:K,titulo:'Alma se ha equivocado',min:3,solo:1,
   g:['El m.c.m. está bien y el 2 está multiplicado. ¿Entonces?','Es el fallo más frecuente de la unidad con fracciones.','Con 3: 4 entre 2 menos 0 entre 4. Da 2.'],
   cuerpo:r=>PR('¿Qué le falta?')+'<div class="u5-cadenas"><div><p><b>Alma</b></p>'+
     F5.lineas([['(x+1)/2-(x-3)/4 = 2'],['2(x+1)-x-3 = 8'],['x-1 = 8'],['x = 9']],{mal:r>=1?1:null,col:true})+
     hid(r>=1,'<p class="xl u5-ln">Faltaba el paréntesis: '+m('-(x-3)')+'</p>')+'</div><div>'+
     hid(r>=2,'<p><b>Bien hecho</b> '+U5.si('')+'</p>'+F5.lineas([['(x+1)/2-(x-3)/4 = 2'],['2(x+1)-(x-3) = 8','· 4 en los dos'],['2x+2-x+3 = 8','quito paréntesis'],['x+5 = 8','reduzco'],['x = 3','− 5 en los dos']],{col:true}))+'</div></div>',
   rev:['',''],
   nota:V},

  U5.bisagra({id:'b3c-bis1',sub:'3.4',ep:'3.4',kick:K,titulo:'¿Cuál es el paso siguiente?',preg:'Multiplica por 6: '+m('x/2-(x-1)/3 = 2'),
   opc:[['A',m('3x-2x-2 = 12'),false,'no cambia el segundo signo'],['B',m('3x-2x+2 = 12'),true,'los tres términos por 6 y los dos signos'],
     ['C',m('3x-2x+2 = 2'),false,'no multiplica el 2'],['D',m('2x-3x+3 = 12'),false,'cruza los números']],
   g:['Pizarrita. No hay que resolverla.','A es el error de Alma. C: recuerda la barra, también se multiplicaba el 10.'],
   nota:V+' Formativa, no se registra.'}),

  U5.tu({id:'b3c-tu1',sub:'3.4',ep:'3.4',kick:K,min:10,
   ejercicios:['x/3+x/2 = 15','(x+2)/3 = 4','(x-1)/2-(x-5)/6 = 3','(2x+3)/5 = x-3'],
   sols:[m('x = 18'),m('x = 10'),m('x = 8'),m('x = 6')],
   g:['Diez minutos. En la c), mira si han escrito el paréntesis.','Quien no llegue a la d), en casa.'],
   nota:V}),

  U5.cadena({id:'b3c-ej3',sub:'3.4',ep:'3.4',kick:K,titulo:'Otra vez el menos',min:4,enun:'Resuelve.',
   pasos:[['(x+1)/4-(x-5)/6 = 1'],['3(x+1)-2(x-5) = 12','· 12 en los dos'],['3x+3-2x+10 = 12','quito paréntesis'],['x+13 = 12','reduzco'],['x = -1','− 13 en los dos']],
   concl:'Comprobación: '+m('(-1+1)/4-(-1-5)/6 = 1')+' '+U5.si(''),
   g:['El m.c.m. es 12, no 24. Con 24 también sale.','Un numerador 0 no es un problema; un denominador 0 sí lo sería.'],
   nota:V}),

  {id:'b3c-xse',sub:'3.5',ep:'3.5',parte:1,marca:'3.5.1',kick:K2,titulo:'La x se ha ido',min:5,cmin:2,cuad:CUAD2,solo:1,
   g:['No divido entre 0. Me pregunto si lo que queda puede ser verdad.','Ni x = 0 ni x = 4: que lo comprueben.','Ahora la misma pregunta con 0.','Es la identidad del primer día.','Al cuaderno, dos minutos.'],
   cuerpo:XSE,rev:['','',''],
   nota:V},

  U5.cadena({id:'b3c-ej4',sub:'3.5',ep:'3.5',kick:K2,titulo:'¿Cuántas soluciones tiene?',min:3,enun:'Resuelve y decide.',
   pasos:[['4(x-1)+2 = 4x-7'],['4x-4+2 = 4x-7','quito el paréntesis'],['4x-2 = 4x-7','reduzco'],['0x = -5','− 4x y + 2 en los dos']],
   concl:'<b>Sin solución</b>.',
   g:['Votación antes: una, ninguna o todas.','Que escriban la frase «no tiene solución».'],
   nota:V}),

  U5.bisagra({id:'b3c-bis2',sub:'3.5',ep:'3.5',kick:K2,titulo:'¿Qué soluciones tiene?',preg:m('2(x+3) = 2x+8'),
   opc:[['A',m('x = 0'),false,'queda 0x = 2, que no dice x = 0'],['B',m('x = 2'),false,'con 2 salen 10 y 12'],
     ['C','Todos los números',false,'eso pasaría con 0x = 0'],['D','Ninguna',true,'queda 0x = 2: ningún número lo cumple']],
   g:['Pizarrita.','Si hay muchas A o B, que sustituyan ese número en los dos lados.'],
   nota:V+' Formativa, no se registra.'}),

  {id:'b3c-mapa',sub:'3.5',ep:'3.5',parte:1,kick:K2,titulo:'¿Por dónde empiezo?',min:4,solo:1,
   g:['¿Qué estorba primero?','No hay denominadores: se salta el peldaño.','Todas acaban igual. No hay que aprenderse cuatro métodos.'],
   cuerpo:r=>'<div class="b3c-mapa"><div>'+ESC(r)+'</div><div>'+MAPA.map((e,k)=>hid(r>=k,'<div class="card'+(r===k?' act':'')+'"><p class="xl">'+m(e)+'</p><p>Entra por «'+PELD[k]+'»</p></div>')).join('')+'</div></div>'+
     hid(r>=2,'<p class="box u5-concl">Entra por donde toque y baja.</p>'),
   rev:['',''],
   nota:V},

  U5.tu({id:'b3c-tu2',sub:'3.5',ep:'3.5',kick:K2,titulo:'Mezcladas',min:14,
   ejercicios:['7x-9 = 3x+11','3(2x-1) = 4x+9','(x+4)/3+(x-1)/2 = 10','5-2(x+1) = x-9','2(3x+5) = 6x+1','(x+6)/4-(x+2)/8 = 2'],
   sols:[m('x = 5'),m('x = 6'),m('x = 11'),m('x = 4'),'ninguna',m('x = 6')],
   g:['Catorce minutos. Que escriban en cada una por qué peldaño entran.','La e) tenía trampa.'],
   nota:V})
 ]});
})();
