/* UD5 Mt · Bloque 4 · Segundo grado: completas. */
(function(){
'use strict';
const {C,CP}=window.UDH;
const m=U5.m,PR=U5.preg,hid=U5.si_;
const COP1='4.1.1 La fórmula general',COP2='4.1.2 ¿Cuántas soluciones?';
const K='4.1 Ecuaciones completas';
const V='Verificado: cuentas con código.';
const Y=(a,b)=>'<span class="b4-sol">'+m(a)+' y '+m(b)+'</span>';

const LA='<b class="b4-a">a</b>',LB='<b class="b4-b">b</b>',LC='<b class="b4-c">c</b>';
const ABC=(a,b,c)=>LA+' = '+m(a)+', '+LB+' = '+m(b)+', '+LC+' = '+m(c);
const DISC=()=>LB+'<sup>2</sup> − 4'+LA+LC;

/* Cuadrado de área 49 */
const CUADR=r=>'<svg class="b4-cuadr'+(r>=2?' tenue':'')+'" viewBox="0 0 260 260" role="img" aria-label="Cuadrado de área 49'+(r>=1?' y lado 7':'')+'">'+
  '<rect x="46" y="14" width="200" height="200" rx="4"/><text x="146" y="125">área 49</text>'+
  '<text x="146" y="246">'+(r>=1?'7':'?')+'</text><text x="24" y="125">'+(r>=1?'7':'?')+'</text></svg>';
const ABRE=r=>{const pts=r>=2?[[-7,'−7'],[7,'7']]:r>=1?[[7,'7']]:[];
  return PR('¿Qué números la cumplen?')+'<p class="xl b4-centro">'+m('x^2 = 49')+'</p>'+
    '<div class="b4-abre"><div>'+CUADR(r)+'</div><div>'+F5.recta(-8,8,pts)+
      '<p class="xl b4-centro">'+hid(r>=1,m('7^2 = 49'))+'</p><p class="xl b4-centro">'+hid(r>=2,m('(-7)^2 = 49'))+'</p></div></div>'+
    hid(r>=3,'<div class="b4-pm">'+m('x =')+'<span class="b4-nota"><b>±</b><small>↑<br>lo pone la ecuación</small></span><span class="b4-nota">'+m('√49')+'<small>↑<br>es 7</small></span><span>= ±7</span></div>')};

/* a, b y c */
const HUECO=(l,c,v,ver)=>'<span class="b4-hueco b4-'+c+'">'+l+' = <span>'+(ver?v:'&nbsp;')+'</span></span>';
const ABCF=r=>'<p class="xl b4-centro"><b class="b4-a">a</b><i class="u5-v">x</i><sup>2</sup> + <b class="b4-b">b</b><i class="u5-v">x</i> + <b class="b4-c">c</b> = 0</p>'+
  '<p class="xl b4-centro">'+m('5x = 3-2x^2')+'</p><p class="xl b4-centro">'+hid(r>=1,m('2x^2+5x-3 = 0'))+'</p>'+
  '<div class="b4-huecos">'+HUECO('a','a','2',r>=2)+HUECO('b','b','5',r>=2)+HUECO('c','c','−3',r>=2)+'</div>'+
  hid(r>=2,'<p class="box u5-concl b4-centro">Cada uno con su signo.</p>');

/* La fórmula paso a paso: letras, lo de dentro, huecos llenos y los dos caminos («Paso ▶»); P2 = concl */
const FORMULA=o=>{const n=5,p=Object.assign({solo:1,parte:1,ej:[{q:m(o.eq),pasos:Array(n).fill('')}],ejHasta:0,rev:[''],
    cuerpo:(r,st)=>{const v=r>=1?n:(st?st.n[0]:0),P=(k,h,cls)=>'<div class="'+(cls||'')+(v<=k?' b4-oc':r<1&&v===k+1?' b4-act':r<1?' b4-ya':'')+'">'+h+'</div>';
      return'<div data-ek="0"><p class="xl b4-centro">'+m(o.eq,{col:true})+'</p><div class="b4-form"><div>'+
        P(0,ABC(o.a,o.b,o.c))+P(1,DISC()+' = '+m(o.disc))+'</div>'+
        '<div>'+F5.formula({a:o.a,b:o.b,c:o.c,vis:v>=3})+'</div></div>'+
        '<div class="b4-caminos">'+P(3,m(o.mas),'card')+P(4,m(o.menos),'card')+'</div></div>'+
        hid(r>=1,'<div class="box u5-concl b4-centro">'+o.concl+'</div>')}},o);
  ['eq','a','b','c','disc','mas','menos','concl'].forEach(k=>delete p[k]);return p};

const CUAD1=CP(COP1,[['Ordeno y escribo a, b y c con su signo'],['Calculo b² − 4ac'],['Sustituyo'],['Separo las dos cuentas']],
  '<p>'+m('x^2+3x-10 = 0')+'</p><p>'+ABC('1','3','-10')+'</p>'+F5.formula({a:1,b:3,c:-10})+
  '<div class="b4-caminos"><div class="card">con +: '+m('x = 2')+'</div><div class="card">con −: '+m('x = -5')+'</div></div>');

/* Error de Nora */
const MAL=(s,ver)=>ver?'<span class="b4-mal">'+s+' ✗</span>':s;
const ERR=r=>PR('¿Dónde están los dos fallos?')+'<p class="b4-quien"><b>Nora</b></p><p class="xl b4-centro">'+m('x^2-3x-4 = 0')+'</p>'+
  '<p class="xl b4-centro">'+m('b^2-4ac')+' = '+MAL(m('-3^2'),r>=1)+' − 4 · 1 · '+MAL('4',r>=1)+' = −25</p>'+
  hid(r>=2,'<div class="card b4-bien"><p><b>Bien hecho</b> '+U5.si('')+'</p><p class="xl">'+m('b^2-4ac = (-3)^2-4·1·(-4) = 9+16 = 25')+'</p><p class="xl">'+m('x = 4')+' o '+m('x = -1')+'</p></div>');

/* Las tres rectas de x² − 4x + c = 0 */
const TRES=[[3,[1,3],'4','Positivo: <b>dos</b>.'],[4,[2],'0','Cero: <b>una</b>.'],[5,[],'-4','Negativo: <b>ninguna</b>.']];
const DELTA=r=>'<p class="xl b4-centro">Δ = '+DISC()+' <span class="b4-peq">lo de dentro de la raíz</span> '+U5.clave('discriminante')+'</p>'+
  '<div class="b4-tres">'+TRES.map((t,k)=>'<div class="card"><p class="xl">'+m('x^2-4x+'+t[0]+' = 0')+'</p>'+F5.recta(-1,5,t[1])+
    hid(r>=k+1,'<p class="xl">Δ = '+m(t[2])+'</p><p class="xl">'+t[3]+'</p>')+'</div>').join('')+'</div>';

const CUAD2=C(COP2,[['Δ positivo',['dos soluciones']],['Δ cero',['una solución']],['Δ negativo',['ninguna solución']]],
  '<div class="b4-mini">'+[['positivo',[1,3]],['cero',[2]],['negativo',[]]].map(t=>'<div><small>Δ '+t[0]+'</small>'+F5.recta(-1,5,t[1])+'</div>').join('')+'</div>'+
  '<p>'+m('x^2-4x+5 = 0')+'</p><p>Δ = −4: no tiene solución.</p>');

/* Elige c */
const UNA=(c,pts,pie)=>'<div class="card"><p>'+m('c = '+c)+'</p>'+F5.recta(-6,0,pts)+'<p><b>'+pie+'</b></p></div>';
const RETO=r=>PR('Pon un número en el hueco para que haya <b>una sola</b> solución.')+'<p class="xl b4-centro">'+m('x^2+6x+□ = 0')+'</p>'+
  '<div class="b4-una">'+F5.recta(-6,0,r>=1?[-3]:[])+'</div>'+
  hid(r>=1,'<p class="xl b4-centro">'+m('36-4c = 0')+', luego '+m('c = 9')+'</p>')+
  hid(r>=2,'<p class="box u5-concl b4-centro">Con uno menor, dos. Con uno mayor, ninguna.</p><div class="b4-dos">'+UNA('8',[-4,-2],'dos')+UNA('10',[],'ninguna')+'</div>');

UDH.bloque({id:'b4',etq:'Bloque 4: Segundo grado, ecuaciones completas',etqCopia:'Al cuaderno',fecha:'pp. 104-105',titulo:'Ecuaciones de segundo grado',
 resumen:'La fórmula general y cómo saber cuántas soluciones hay antes de buscarlas.',
 apartados:[['cuaderno','Cuaderno']],
 subs:{'4.1':'Ecuaciones completas'},
 pantallas:[
  U5.portada({id:'b4-portada',ep:'4.1',bloque:'b4',copias:[COP1,COP2],libro:'pp. 104-105',titulo:'Ecuaciones de segundo grado',
    deberes:'p. 104, actividad 29 a y c. Más adelante, p. 105, actividad 33 b y c; p. 112, actividad 84 a, b y g.',
    g:['Aparece x². Puede haber dos soluciones, una o ninguna.'],
    nota:V+' Reserva de deberes: p. 105, act. 32. No mandar p. 105, act. 37: pide algo imposible.'}),

  {id:'b4-abre',sub:'4.1',ep:'4.1',parte:1,kick:K,titulo:'¿Qué número al cuadrado da 49?',min:4,solo:1,
   g:['Casi todos dirán 7 y pararán.','El lado del cuadrado solo puede ser 7.','Pero la ecuación pregunta por números, no por lados. Y −7 también la cumple.',
      'En la unidad 3 escribíamos √49 = ±7 para decir que 49 tiene dos raíces. Sigue siendo verdad. Ahora lo escribimos más preciso: √49 es la positiva y el ± lo pone la ecuación.'],
   cuerpo:ABRE,rev:['','',''],
   nota:V},

  {id:'b4-abc',sub:'4.1',ep:'4.1',parte:1,kick:K,titulo:'¿Cuánto valen a, b y c?',min:3,solo:1,
   g:['Si contestan 5, 3 y −2, no han ordenado.','Todo a un miembro: x², x, número, igual a 0.','El signo es parte del número. c es −3.'],
   cuerpo:ABCF,rev:['',''],
   nota:V},

  FORMULA({id:'b4-modelo',sub:'4.1',ep:'4.1',marca:'4.1.1',kick:K,titulo:'La fórmula',min:6,cmin:3,cuad:CUAD1,
   eq:'x^2+3x-10 = 0',a:'1',b:'3',c:'-10',disc:'3^2-4·1·(-10) = 49',mas:'x = (-3+7)/2 = 2',menos:'x = (-3-7)/2 = -5',
   concl:'Comprobación: '+m('4+6-10 = 0')+' '+U5.si('')+' y '+m('25-15-10 = 0')+' '+U5.si(''),
   g:['Lo de dentro de la raíz, siempre aparte. Menos cuatro por menos diez es más cuarenta. La raya abarca todo lo de arriba: primero se suma, luego se divide.',
      'Dos soluciones, dos comprobaciones.','Al cuaderno, tres minutos, con colores.'],
   nota:V}),

  FORMULA({id:'b4-ej1',sub:'4.1',ep:'4.1',kick:K,titulo:'Con a distinto de 1',min:5,
   eq:'2x^2+5x-3 = 0',a:'2',b:'5',c:'-3',disc:'5^2-4·2·(-3) = 49',mas:'x = (-5+7)/(2·2) = 1/2',menos:'x = (-5-7)/(2·2) = -3',
   concl:'Una entera y otra fraccionaria: las dos valen.',
   g:['Abajo va 2a: aquí, 4. Es donde se falla.','1/2 se deja como fracción.'],
   nota:V}),

  {id:'b4-error',sub:'4.1',ep:'4.1',parte:1,kick:K,titulo:'Nora se ha equivocado',min:3,solo:1,
   g:['b es −3 y c es −4.','b al cuadrado nunca es negativo. Y c llevaba su signo.','Con la calculadora, los paréntesis también se teclean.'],
   cuerpo:ERR,rev:['',''],
   nota:V},

  U5.tu({id:'b4-tu1',sub:'4.1',ep:'4.1',kick:K,min:10,enun:'Resuelve en tu cuaderno.',
   ejercicios:['x^2-7x+10 = 0','x^2+2x-15 = 0','3x^2+7x+2 = 0','x^2 = 5x-4'],
   sols:[Y('5','2'),Y('3','-5'),Y('-1/3','-2'),Y('4','1')],
   g:['Diez minutos. Que escriban a, b y c en las cuatro antes de empezar.','La d) hay que ordenarla.'],
   nota:V}),

  U5.hueco({id:'b4-anim',sub:'4.1',ep:'4.1',kick:K,titulo:'Dos, una o ninguna',min:4,
   g:['Que lo escriban antes de pulsar: se alejan, se acercan o se quedan quietos.','Se mueven a la vez y a la misma distancia del 2.',
      'No ha desaparecido una: se han juntado.','Un paso más y no hay solución.'],
   rev:['','',''],
   nota:V}),

  {id:'b4-delta',sub:'4.1',ep:'4.1',parte:1,marca:'4.1.2',kick:K,titulo:'El número que avisa',min:4,cmin:3,cuad:CUAD2,solo:1,
   g:['Se calcula antes que nada: te ahorra trabajo. En la p. 105 del libro falta el cuadrado de la b: es una errata.','Sumar 2 y restar 2 da dos resultados.',
      'Sumar 0 o restar 0 da lo mismo: una, no ninguna.','No hay raíz de −4 con los números que manejamos.','Al cuaderno, tres minutos.'],
   cuerpo:DELTA,rev:['','',''],
   nota:V},

  U5.cadena({id:'b4-ej2',sub:'4.1',ep:'4.1',kick:K,titulo:'¿Cuántas tiene esta?',min:3,enun:'¿Cuántas soluciones? ¿Cuál?',col:false,
   pasos:[['25x^2-20x+4 = 0'],['b^2-4ac = (-20)^2-4·25·4','lo de dentro'],['b^2-4ac = 0','una solución'],['x = 20/50','−b entre 2a'],['x = 2/5','simplifico']],
   concl:'Una solución: '+m('2/5')+'.',
   g:['Primero, solo cuántas. Después, cuál.','Con Δ = 0 queda −b entre 2a.'],
   nota:V}),

  U5.cadena({id:'b4-ej3',sub:'4.1',ep:'4.1',kick:K,titulo:'¿Y esta?',min:2,enun:'¿Cuántas soluciones?',col:false,
   pasos:[['2x^2-x+3 = 0'],['b^2-4ac = (-1)^2-4·2·3','lo de dentro'],['b^2-4ac = -23','negativo']],
   concl:'Sin solución. No hay que seguir.',
   g:['b es −1: el coeficiente no se ve, pero está.','Escribir «no tiene solución» es la respuesta completa.'],
   nota:V}),

  U5.cadena({id:'b4-ej4',sub:'4.1',ep:'4.1',kick:K,titulo:'Cuando a es negativo',min:3,enun:'Resuelve.',col:false,
   pasos:[['-x^2+x+12 = 0'],['x^2-x-12 = 0','· (−1) en los dos'],['x = (1±√49)/2','fórmula'],['x = 4','con +'],['x = -3','con −']],
   concl:'Cambiar todos los signos da una ecuación equivalente.',
   g:['Multiplico los dos miembros por −1. El 0 sigue siendo 0.','Sin cambiarla también sale, con más signos que vigilar.'],
   nota:V}),

  {id:'b4-reto',sub:'4.1',ep:'4.1',parte:1,kick:K,titulo:'Elige c',min:4,solo:1,
   g:['Dos minutos por parejas. Vale probar.','Es una ecuación de primer grado con c.','Relaciónalo con los puntos que se juntaban.'],
   cuerpo:RETO,rev:['',''],
   nota:V},

  U5.bisagra({id:'b4-bis',sub:'4.1',ep:'4.1',kick:K,titulo:'¿Cuánto vale el discriminante?',preg:m('x^2-5x-6 = 0'),
   opc:[['A',m('1'),false,'ha perdido el signo de c'],['B',m('-49'),false,'ha puesto −5² sin paréntesis y ha perdido el signo de c'],
     ['C',m('49'),true,'25 + 24'],['D',m('11'),false,'ha sumado 5 y 6']],
   g:['Un minuto, con calculadora si quieren.','A y B vienen del signo. Vuelve a la pantalla de Nora.'],
   nota:V+' Formativa, no se registra.'}),

  U5.tu({id:'b4-tu2',sub:'4.1',ep:'4.1',kick:K,min:10,enun:'En tu cuaderno: primero cuántas soluciones y después cuáles.',
   ejercicios:['x^2+x-20 = 0','x^2-12x+36 = 0','x^2+3x+7 = 0','2x^2-3x-5 = 0'],
   sols:[Y('4','-5'),m('6'),'ninguna',Y('5/2','-1')],
   g:['Diez minutos.','En la c), 9 − 28 es negativo: se acabó.'],
   nota:V})
 ]});
})();
