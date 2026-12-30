/* UD5 Mt · Bloque 4b · Segundo grado: incompletas y elegir método. */
(function(){
'use strict';
const {CP}=window.UDH;
const m=U5.m,PR=U5.preg,hid=U5.si_;
const COP1='4.2.1 Falta la x: despejo x²',COP2='4.2.2 Falta el número: factor común';
const K='4.2 Incompletas y elegir método';
const V='Verificado: cuentas con código.';
const o_=' &nbsp;o&nbsp; ';

const CUAD1=CP(COP1,[['Despejo x²'],['Si es positivo, x = ± su raíz'],['Si es negativo, no tiene solución']],
  '<div class="b4b-rec">'+F5.recta(-8,8,[-7,7])+'</div><p>'+m('2x^2-98 = 0')+'</p><p>'+m('x^2 = 49')+'</p><p>'+m('x = ±7')+'</p>');
const CUAD2=CP(COP2,[['Todo a un miembro'],['Saco factor común la x'],['Igualo a 0 cada factor']],
  F5.cajas('3x','x + 4',2)+'<p>'+m('3x^2+12x = 0')+'</p><p>'+m('3x(x+4) = 0')+'</p><p>'+m('x = 0')+' o '+m('x = -4')+'</p>');

/* Árbol: cuatro preguntas; k = rama por la que va la ecuación que acaba de salir */
const RAMAS=[['¿Es ya un producto igual a 0?','cada factor igual a 0','(x-6)(2x+3) = 0'],
  ['¿Falta la x?','despejo x²','4x^2 = 36'],
  ['¿Falta el número?','factor común','x^2+9x = 0'],
  ['No falta nada','fórmula','x^2-2x-8 = 0']];
const ARBOL=r=>'<div class="b4b-arbol">'+RAMAS.map((a,k)=>(k?'<span class="b4b-baja">'+'no ↓'+'</span><span></span><span></span>':'')+
  '<span class="b4b-q'+(r===k?' act':'')+'">'+a[0]+'</span><span class="b4b-r'+(r===k?' act':'')+'">'+(k<3?'sí ':'')+'→ <b>'+a[1]+'</b></span>'+
  '<span class="b4b-e'+(r===k?' act':'')+'">'+hid(r>=k,m(a[2]))+'</span>').join('')+'</div>';

/* c0: las dos cajas salen al sacar factor común (primer paso) */
const C0=U5.cadena({id:'b4b-c0',sub:'4.2',ep:'4.2',marca:'4.2.2',kick:K,titulo:'Falta el número',min:3,cmin:3,cuad:CUAD2,
  pasos:[['3x^2+12x = 0'],['3x(x+4) = 0','factor común'],['3x = 0','primera caja'],['x = 0',': 3 en los dos'],['x+4 = 0','segunda caja'],['x = -4','− 4 en los dos']],
  concl:'Comprobación:<br>'+m('3·0^2+12·0 = 0')+' '+U5.si('')+'<br>'+m('3·(-4)^2+12·(-4) = 48-48 = 0')+' '+U5.si(''),
  g:['Es el factor común de la unidad 4. Una solución siempre es 0.','48 menos 48.','Al cuaderno, tres minutos.'],
  nota:V});
const C0c=C0.cuerpo;
C0.cuerpo=(r,st)=>'<div class="b4b-c0">'+'<div>'+C0c(r,st)+'</div><div>'+hid(r>=1||!!(st&&st.n[0]>=1),F5.cajas('3x','x + 4',2))+'</div></div>';

UDH.bloque({id:'b4b',etq:'Bloque 4b: Segundo grado incompletas',etqCopia:'Al cuaderno',fecha:'pp. 106-107',titulo:'Cuando falta un término',
 resumen:'Resolver ecuaciones de segundo grado incompletas y elegir el camino más corto.',
 apartados:[['cuaderno','Cuaderno']],
 subs:{'4.2':'Incompletas y elegir método'},
 pantallas:[
  U5.portada({id:'b4b-portada',ep:'4.2',bloque:'b4b',copias:[COP1,COP2],libro:'pp. 106-107',titulo:'Cuando falta un término',
    deberes:'p. 106, actividad 39; p. 107, actividad 44 a y d.',
    g:['La fórmula siempre sirve, pero hay atajos.'],
    nota:V+' Reserva de deberes: p. 113, act. 94 a y c.'}),

  U5.cadena({id:'b4b-b0',sub:'4.2',ep:'4.2',marca:'4.2.1',kick:K,titulo:'Falta la x',min:4,cmin:3,cuad:CUAD1,
   pasos:[['2x^2-98 = 0'],['2x^2 = 98','+ 98 en los dos'],['x^2 = 49',': 2 en los dos'],['x = ±7','raíz, con ±']],
   despues:r=>hid(r>=1,'<div class="b4b-otra">'+F5.lineas([['5x^2+45 = 0'],['5x^2 = -45','− 45 en los dos'],['x^2 = -9',': 5 en los dos']])+
     '<p class="box u5-concl"><b>Sin solución</b>: un cuadrado no puede ser negativo.</p></div>'),
   g:['Se despeja x² como si fuera una x normal. Y al final, el ±.','Que lo digan ellos: ¿qué número al cuadrado da −9? Y si queda x² = 0, solo hay una: 0.','Al cuaderno, tres minutos.'],
   nota:V}),

  {id:'b4b-cero',sub:'4.2',ep:'4.2',parte:1,kick:K,titulo:'Dos cajas y un cero',min:3,solo:1,
   g:['Deja que propongan. ¿Y si el producto fuera 6? Podría ser cualquier cosa.','Solo el 0 da tanta información.','Cada caja da una solución.'],
   cuerpo:r=>PR('El producto de las dos cajas es 0. ¿Qué hay dentro?')+F5.cajas(r>=2?'x':'?',r>=2?'x + 4':'?',r>=2?2:0)+
     hid(r>=1,'<p class="xl u5-ln">Al menos en una de las dos hay un 0.</p>')+
     hid(r>=2,'<p class="xl u5-ln">'+m('x(x+4) = 0')+'</p><p class="xl u5-ln box">'+m('x = 0')+o_+m('x+4 = 0')+'</p>'),
   rev:['',''],
   nota:V},

  C0,

  {id:'b4b-error',sub:'4.2',ep:'4.2',parte:1,kick:K,titulo:'El atajo de Bruno',min:3,solo:1,
   g:['Que comprueben el 8: funciona. ¿Entonces?','No se puede dividir entre algo que quizá sea 0.','Nunca se tacha la x: se lleva todo a un lado.'],
   cuerpo:r=>PR('El 8 está bien. ¿Qué falla?')+'<div class="u5-cadenas"><div><p><b>Bruno</b></p>'+
     F5.lineas([['x^2 = 8x'],['x = 8','divido entre x']],{mal:null})+
     hid(r>=1,'<p class="xl u5-ln">'+U5.no('x podría ser 0')+'</p>')+'</div><div>'+
     hid(r>=2,'<p><b>Sin perder ninguna</b> '+U5.si('')+'</p>'+F5.lineas([['x^2 = 8x'],['x^2-8x = 0','− 8x en los dos'],['x(x-8) = 0','factor común'],['x = 0','primera caja'],['x = 8','x − 8 = 0']]))+'</div></div>',
   rev:['',''],
   nota:V},

  {id:'b4b-arbol',sub:'4.2',ep:'4.2',parte:1,kick:K,titulo:'¿Qué camino es más corto?',min:4,solo:1,
   g:['No multipliques los paréntesis: ya está casi resuelta.','No hay término con x.','No hay término sin x.','No falta nada: fórmula.'],
   cuerpo:ARBOL,rev:['','',''],
   nota:V+' Soluciones: 6 y −3/2; 3 y −3; 0 y −9; 4 y −2.'},

  U5.cadena({id:'b4b-ej1',sub:'4.2',ep:'4.2',kick:K,titulo:'Antes hay que ordenar',min:4,enun:'Resuelve.',
   pasos:[['x(x+5) = 3x+8'],['x^2+5x = 3x+8','quito el paréntesis'],['x^2+2x-8 = 0','− 3x y − 8 en los dos'],['x = (-2±√36)/2','fórmula'],['x = 2','con +'],['x = -4','con −']],
   concl:'Comprobación:<br>'+m('2·(2+5) = 14')+' y '+m('3·2+8 = 14')+' '+U5.si('')+'<br>'+m('-4·(-4+5) = -4')+' y '+m('3·(-4)+8 = -4')+' '+U5.si(''),
   g:['Es un producto, pero no está igualado a 0: no vale lo de las cajas.','Las dos se comprueban en la primera línea.'],
   nota:V+' Discriminante: 4 + 32 = 36.'}),

  U5.bisagra({id:'b4b-bis',sub:'4.2',ep:'4.2',kick:K,titulo:'¿Qué soluciones tiene?',preg:m('x^2 = 9x'),
   opc:[['A',m('9'),false,'ha dividido entre x'],['B',m('3')+' y '+m('-3'),false,'ha leído x² = 9'],
     ['C',m('0')+' y '+m('9'),true,'x(x − 9) = 0'],['D',m('0')+' y '+m('-9'),false,'ha cambiado el signo']],
   g:['Pizarrita.','A es el error de Bruno.'],
   nota:V+' Formativa, no se registra.'}),

  U5.tu({id:'b4b-tu',sub:'4.2',ep:'4.2',kick:K,min:7,enun:'En tu cuaderno. La e), solo si sobra tiempo; si no, en casa.',
   ejercicios:['x^2-64 = 0','2x^2-14x = 0','3x^2+12 = 0','(x+1)(x-7) = 0','x^2+4x = 21'],
   sols:['8 y −8','0 y 7','ninguna','−1 y 7','3 y −7'],
   g:['Siete minutos. Primero, que escriban el camino junto a cada una.','La e) es la única que pide la fórmula.'],
   nota:V}),

  U5.hueco({id:'b4b-juego',rev:0,sub:'4.2',ep:'4.2',kick:K,titulo:'El camino más corto',min:0,alu:1,
   g:['Para casa.'],nota:V}),

  U5.cadena({id:'b4b-casa',sub:'4.2',ep:'4.2',kick:K,titulo:'Un cuadrado que ya está hecho',min:0,alu:1,enun:'No hace falta desarrollar.',
   pasos:[['(x-1)^2 = 25'],['x-1 = 5','un camino'],['x = 6','+ 1 en los dos'],['x-1 = -5','el otro camino'],['x = -4','+ 1 en los dos']],
   concl:'Dos caminos: '+m('x-1 = 5')+' y '+m('x-1 = -5')+'.',
   g:['Para casa.','Para casa.'],
   nota:V})
 ]});
})();
