/* UD3 Mt · Bloque 4 (app) · Potencias de fracciones (libro: epígrafe 3, p. 61 y pp. 62-63, ejemplos 6, 7 y 11) — 18/11/2026
   Generado con la skill app-ud-bloque a partir de claude/MT_UD3_B3_Plan_contenido.md (vinculante) y canon v2.1. b1.js, b4.js y b4x.js, modelo.
   Numeración de la app (opción D, docente 18/11/2026): este contenido es el punto 4 de la app; copias 4.1.1-4.3.1; ep:'4' en todas las pantallas. Archivo e id internos: b3.
   Se carga detrás de b4x.js. Sesión: vie 27/11 (B3a en tempo-ud3), ~45 min reales.
   Copias: 4.1.1 (cmin 3) + 4.2.1 (cmin 3) + 4.3.1 (cmin 3, F4 23/11) = 9 min (techo 10). (a/b)⁻ⁿ = (b/a)ⁿ: pantalla válvula final, sin copia.
   29/11/2026: pantallas b3-fracfrac (copia 4.3.2, cmin 3) y b3-fracfrac-pr antes de b3-valvula; en b3-valvula a), 1/(8/27) = (1·27)/(1·8).
   Alcance: tres subpuntos (4.1 potencia de una fracción, 4.2 signo, 4.3 operaciones con base fraccionaria). Fuera: 4.6 (bases distintas con el mismo exponente), 4.7 (factorizar bases) y sacar factores de la raíz.
   Deberes: los decide el docente; el cierre deja el hueco vacío. Sin dossieres ni marca.
   Colores: base azul y exponente naranja; en las fracciones, numerador, denominador y barra dentro de la base, también en azul.
   7/12/2026: eliminada la capa en ucraniano (decisión del docente). Guion (g) y notas, solo en español. */
(function(){
'use strict';
const {C}=window.UDH;
const {L1,hid,tb,col,pot:P,potC:PC,ES,tarjetas}=UDH.L;
const cB=h=>col('base',h),cE=h=>col('exp',h);
const OK=h=>'<span style="color:var(--ok);font-weight:700">'+h+'</span>',NO=h=>'<span style="color:var(--no);font-weight:700">'+h+'</span>';
const FR=(n,d)=>'<span style="display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;margin:0 .35em"><span style="padding:0 .4em;border-bottom:3px solid currentColor">'+n+'</span><span style="padding:0 .4em">'+d+'</span></span>';
const MU=h=>'<p class="muted">'+h+'</p>';
/* Base fraccionaria: paréntesis, signo opcional, numerador, barra y denominador en azul; exponente en naranja */
const BF=(n,d,sg)=>cB('('+(sg||'')+FR(n,d)+')');
const PF=(n,d,x,sg)=>BF(n,d,sg)+'<sup>'+cE(x)+'</sup>';

const COP=['4.1.1 Potencia de una fracción','4.2.1 Signo de la potencia de una fracción','4.3.1 Operaciones con base fraccionaria'];
const COP3B='4.3.2 Una fracción entre otra fracción';
/* Índice del bloque: 1, 2, 3 y 3b encendidos · 4 en curso con sus 3 copias · 5-6 y 7 apagados */
const idx4=()=>{const R=[['1','Potencias de números enteros','on'],['2','Notación científica','on'],['3','Operaciones con potencias','on'],['3b','Exponente negativo y números muy pequeños','on'],['4','Potencias de fracciones','act'],['5-6','Raíz cuadrada','off'],['7','Operaciones combinadas y problemas','off']];
  return'<ul class="bloqs w">'+R.map(b=>'<li class="'+(b[2]==='on'?'':b[2])+'"><span class="rn">'+b[0]+'</span><span>'+b[1]+(b[2]==='act'?'<ul>'+COP.map(x=>'<li>'+x+'</li>').join('')+'</ul>':'')+'</span></li>').join('')+'</ul>'};
const K41='4.1 · Potencia de una fracción',K42='4.2 · Signo',K43='4.3 · Operaciones con base fraccionaria';
const RES='Resuelve uno a uno:';
const SI='Sí',NOT=NO('No');
const MB='¿Misma base? ';

/* Tabla vertical de (−1/2)ⁿ: el valor de cada fila se descubre con «Paso ▶» */
const TAB=(L,r,st)=>{const H=['Potencia','Valor'];
  const rows=L.map((it,k)=>{const x=ES(L,k,r,st);return'<tr><td data-ek="'+k+'" class="l'+(x.act?' ud-hl':'')+'"><b style="font-size:1.9rem">'+it.q+'</b></td><td class="'+(x.act?'ud-hl':'')+'" style="font-size:1.9rem">'+hid(x.n>=1,it.pasos[0])+'</td></tr>'});
  return'<div class="scroll"><table class="t"><tr><th>'+H[0]+'</th><th>'+H[1]+'</th></tr>'+rows.join('')+'</table></div>'};
const WRAP=(t,d)=>'<div style="display:flex;gap:2.2rem;align-items:flex-start;flex-wrap:wrap">'+t+'<div style="flex:1;min-width:19rem;align-self:flex-end">'+d+'</div></div>'; /* F4 23/11/2026: la conclusión baja junto a las últimas filas de la tabla, a las que se refiere (atención dividida) */

UDH.bloque({id:'b3',etq:'Bloque 4 · Potencias de fracciones',etqCopia:'Al cuaderno',fecha:'Punto 4',titulo:'Potencias de fracciones',
 resumen:'Potencia de una fracción (se elevan numerador y denominador), signo de la potencia de una fracción y operaciones con base fraccionaria, con el exponente negativo de una fracción como cierre.',
 apartados:[['cuaderno','Cuaderno']],
 subs:{'4.1':'Potencia de una fracción','4.2':'Signo','4.3':'Operaciones con base fraccionaria'},
 pantallas:[

  {id:'b3-portada',sub:'portada',ep:'4',parte:1,kick:'UD3 · Potencias y raíz cuadrada',titulo:'Bloque 4. Potencias de fracciones',min:1,
   g:['Página nueva en el cuaderno con el título «Bloque 4. Potencias de fracciones». Hoy: qué es una fracción elevada a un exponente, qué signo sale y cómo valen las reglas del punto 3 cuando la base es una fracción. Bolígrafo en la mesa hasta «Al cuaderno».'],
   cuerpo:idx4()+MU('En el libro: epígrafe 3 (p. 61 y págs. 62-63).'),
   nota:'Verificado: sin cuentas (portada). Portada del bloque 4 de la app (archivo b3.js, ep. 3 del libro, p. 61 y pp. 62-63). Índice con la numeración de la app (opción D, docente 18/11/2026): 1, 2, 3 y 3b encendidos, 4 «Potencias de fracciones» en curso con sus 3 copias, «5-6» Raíz cuadrada y «7» Combinadas apagados. Sesión del vie 27/11 (B3a en tempo-ud3), ~45 min reales. Cuaderno: página nueva con el título del bloque.'},

  {id:'b3-abre',sub:'4.1',ep:'4',parte:1,marca:'4.1',kick:K41,titulo:'Una fracción al cuadrado',min:3,solo:1,
   g:['Pregunta en la pizarra: 2/3 elevado al cuadrado. ¿Es 4/3 o 4/9? Votación a mano alzada, A o B, sin corregir; apunta cuántos votan cada opción.',
      'Lo resolvemos sin regla: elevar al cuadrado es multiplicar la fracción por sí misma. 2/3 por 2/3: arriba 2 · 2, abajo 3 · 3. Que lo calculen desde sus sitios. Sale 4/9: la B.',
      'Segunda pregunta, antes de ver nada: ¿elevar siempre hace más grande? Con los números enteros sí (2² = 4). Pizarrita: sí o no, y que lo prueben con 1/2.',
      '(1/2)² = 1/4, y 1/4 es menor que 1/2. Aquí elevar hace más pequeño. La clave: depende de si la fracción es mayor o menor que 1. Esto sale otra vez en la práctica.'],
   cuerpo:r=>(r>=2?'':'<p class="preg">'+'¿Cuánto es <b>'+PF(2,3,2)+'</b>? Vota: &nbsp;A) '+FR(4,3)+' &nbsp;·&nbsp; B) '+FR(4,9)+'</p>'+
     (r>=1?L1(PF(2,3,2)+' = '+BF(2,3)+' · '+BF(2,3)+' = '+FR('2 · 2','3 · 3')+' = '+OK(FR(4,9)))+'<p class="xl">'+NO(FR(4,3))+' &nbsp;<span style="font-size:1.3rem">'+'no: se ha elevado solo el numerador'+'</span></p>':''))+
     (r>=2?'<p class="preg">'+'¿Elevar al cuadrado <b>siempre</b> hace el número más grande? Prueba con '+FR(1,2)+'.'+'</p>':'')+
     (r>=3?L1(PF(1,2,2)+' = '+FR(1,4)+' &nbsp;<b>&lt;</b>&nbsp; '+FR(1,2)):''),
   rev:['','',''],
   nota:'Verificado: (2/3)² = 2/3 · 2/3 = (2 · 2)/(3 · 3) = 4/9 y no 4/3; (1/2)² = 1/4 < 1/2. Criterios 1.2 y 8.1 (el porqué). Apertura con votación antes de la regla, sin copia; la segunda pregunta («¿elevar siempre hace más grande?») va en dos pulsaciones: pregunta y después respuesta. Cambio F4 (23/11/2026): al llegar la segunda pregunta desaparece la votación (una pregunta por pantalla). Dónde es fácil equivocarse al explicar: (1) (2/3)² = 4/3 es el error de elevar solo el numerador: desarrollar 2/3 · 2/3 y no corregirlo antes de contar los votos; (2) «elevar hace más grande» solo si la fracción es mayor que 1: (5/2)² > 5/2, pero (1/3)² < 1/3 y (1/2)² < 1/2; no decir «elevar siempre agranda». Errores típicos: elevar solo el numerador; multiplicar la fracción por el exponente (2/3 · 2).'},

  {id:'b3-pot',sub:'4.1',ep:'4',parte:1,marca:'4.1.1',kick:K41,titulo:'Potencia de una fracción',min:4,solo:1,
   g:['La regla: una fracción elevada a n es el producto de n fracciones iguales; arriba queda el numerador elevado a n y abajo el denominador elevado a n. Se elevan los dos, numerador y denominador. Decidlo en voz alta: «arriba y abajo».',
      'Ejemplo 6 a) del libro: 2/3 elevado a 4. Por la regla: 2 a la cuarta entre 3 a la cuarta. ¿Cuánto es 2⁴? ¿Y 3⁴? Que lo calculen antes de ver el resultado.',
      'Sale 16/81. Fijaos en el error que sale en las pizarritas: 16/3, que es elevar solo el numerador. Si eso fuera cierto, (2/3)⁴ valdría más que 2/3 · 2/3 · 2/3 · 2/3 y no es así: el denominador también se multiplica cuatro veces.',
      'Al cuaderno: la regla y el ejemplo (2/3)⁴ = 16/81, no 16/3. Tres minutos.'],
   cuerpo:r=>'<p class="box" style="font-size:1.5rem">'+'Se elevan el <b>numerador</b> y el <b>denominador</b>.'+'</p>'+
     L1(PF('a','b','n')+' = '+BF('a','b')+' · '+BF('a','b')+' · … · '+BF('a','b')+' = '+FR(PC('a','n'),PC('b','n')))+
     (r>=1?L1(PF(2,3,4)+' = '+BF(2,3)+' · '+BF(2,3)+' · '+BF(2,3)+' · '+BF(2,3)+' = '+FR(PC(2,4),PC(3,4))):'')+
     (r>=2?L1(PF(2,3,4)+' = '+OK(FR(16,81)))+'<p class="xl">'+NO(FR(16,3))+' &nbsp;<span style="font-size:1.3rem">'+'no: el denominador también se eleva'+'</span></p>':''),
   rev:['',''],cmin:3,
   cuad:C(COP[0],[['Regla',['se elevan el <b>numerador</b> y el <b>denominador</b>',PF('a','b','n')+' = '+FR(PC('a','n'),PC('b','n'))]]],
     '<p class="xl">'+PF(2,3,4)+' = '+FR(16,81)+' &nbsp;<span class="muted" style="font-size:1rem">'+'(no '+FR(16,3)+')'+'</span></p>'),
   nota:'Verificado: (2/3)⁴ = 2⁴/3⁴ = 16/81 (2⁴ = 16; 3⁴ = 81); (2/3)⁴ ≠ 16/3. Criterio 1.2. Ejemplo 6 a) del libro (p. 61). Copia 4.1.1, cmin 3: se elevan el numerador y el denominador, (a/b)ⁿ = aⁿ/bⁿ, y el ejemplo (2/3)⁴ = 16/81 (no 16/3). Dónde es fácil equivocarse al explicar: (1) sin paréntesis el exponente solo afecta al denominador: 2/3² = 2/9; escribir siempre el paréntesis en la pizarra; (2) (2/3)² = 4/3 es el error de elevar solo el numerador: desarrollar 2/3 · 2/3; (3) resultado en fracción irreducible, como en UD2: simplificar antes es más cómodo ((4/6)² = 16/36 = 4/9). Error típico: multiplicar la fracción por el exponente. Cuaderno: aquí no se evalúa.'},

  (()=>{const E='Elevo numerador y denominador: ';
   const L=[
     {q:PF(3,5,2),pasos:[E+FR(PC(3,2),PC(5,2)),'= '+FR(9,25)],fin:FR(9,25)},
     {q:PF(1,2,5),pasos:[E+FR(PC(1,5),PC(2,5)),'= '+FR(1,32)],fin:FR(1,32)},
     {q:PF(5,2,3),pasos:[E+FR(PC(5,3),PC(2,3)),'= '+FR(125,8)],fin:FR(125,8)},
     {q:PF(4,3,0),pasos:['Exponente <b>0</b>: vale 1','= <b>1</b>'],fin:'1'},
     {q:PF(7,10,1),pasos:['Exponente <b>1</b>: la misma fracción','= '+FR(7,10)],fin:FR(7,10)},
     {q:'¿Es '+PF(1,3,2)+' mayor o menor que '+FR(1,3)+'?',pasos:[PF(1,3,2)+' = '+FR(1,9),FR(1,9)+' &lt; '+FR(1,3)+': <b>'+'menor'+'</b>']}];
   return{id:'b3-pot-pr',sub:'4.1',ep:'4',parte:1,kick:K41,titulo:'Practica: potencia de una fracción',min:4,solo:1,ej:L,ejHasta:0,
   g:['Seis apartados, uno a uno con «Paso ▶»: se elevan el numerador y el denominador y se escribe el resultado. Pizarrita antes de cada paso. Los apartados d) y e) son los exponentes 0 y 1. El último es la pregunta: ¿(1/3)² es mayor o menor que 1/3?',
      'Repaso rápido. En el último, 1/9 es menor que 1/3: elevar una fracción menor que 1 la hace más pequeña. Con (5/2)² pasaría lo contrario, porque 5/2 es mayor que 1.'],
   cuerpo:(r,st)=>'<p class="preg">'+RES+'</p>'+tarjetas(L,r,st),
   rev:[''],
   nota:'Verificado: (3/5)² = 9/25; (1/2)⁵ = 1/32; (5/2)³ = 125/8; (4/3)⁰ = 1; (7/10)¹ = 7/10; (1/3)² = 1/9 < 1/3. Criterio 1.2. Dónde es fácil equivocarse al explicar: (1) «elevar hace más grande» solo si la fracción es mayor que 1: (5/2)² = 25/4 > 5/2, pero (1/3)² = 1/9 < 1/3; (2) (4/3)⁰ = 1, no 0 ni 4/3: el numerador y el denominador valen 1 los dos; (3) (7/10)¹ = 7/10; (4) 125/8 ya es irreducible (125 = 5³, 8 = 2³). Sin actividades del libro (se reservan para deberes). Formativa: no se registra.'}})(),

  (()=>{const L=[1,2,3,4].map(n=>({q:PF(1,2,n,'−'),pasos:[[ '−'+FR(1,2),FR(1,4),'−'+FR(1,8),FR(1,16)][n-1]]}));
   const pC=(c,h)=>'<p class="xl" style="font-size:'+c+'">'+h+'</p>';
   return{id:'b3-signo',sub:'4.2',ep:'4',parte:1,kick:K42,titulo:'Signo de la potencia de una fracción',min:5,solo:1,ej:L,ejHasta:0,
   g:['Tabla de las potencias de menos un medio. Uno a uno con «Paso ▶»: (−1/2)¹, (−1/2)², (−1/2)³, (−1/2)⁴. Pizarrita antes de cada fila: ¿qué signo sale? ¿y qué fracción?',
      'Mirad los signos: −, +, −, +. ¿De qué depende? Del exponente: par da +, impar da −. Es la regla del punto 1, igual que con los enteros; la fracción no la cambia.',
      'Contraste, tres líneas. (−2/3)³ = −8/27: dentro del paréntesis el − es parte de la base y cuenta en la paridad; exponente impar, negativo. (−2/3)⁴ = 16/81: exponente par, positivo. Y −(2/3)⁴ = −16/81: el − está fuera, el exponente no lo toca. En voz alta: «menos dos tercios, entre paréntesis, a la cuarta» frente a «el opuesto de dos tercios a la cuarta».',
      'Recordad dónde puede estar el signo de una fracción: (−3)/4 = 3/(−4) = −3/4, las tres son la misma fracción negativa; y (−3)/(−4) = 3/4, dos signos se compensan.',
      'Al cuaderno: la regla del signo con los dos ejemplos del contraste. Tres minutos.'],
   cuerpo:(r,st)=>'<p class="preg">'+'¿Qué <b>signo</b> y qué fracción sale en cada fila?'+'</p>'+WRAP(TAB(L,r,st),
     (r>=1?'<p class="box" style="font-size:1.5rem">'+'Exponente <b>par</b> → <b>+</b> &nbsp;·&nbsp; exponente <b>impar</b> → <b>−</b> (como en el punto 1)'+'</p>':'')+
     (r>=2?pC('1.8rem',PF(2,3,3,'−')+' = −'+FR(8,27))+pC('1.8rem',PF(2,3,4,'−')+' = '+FR(16,81))+pC('1.8rem','−'+PF(2,3,4)+' = −'+FR(16,81)):'')+
     (r>=3?'<p class="muted" style="margin-bottom:0">'+'Recuerda:'+'</p>'+pC('1.6rem',FR('−3',4)+' = '+FR(3,'−4')+' = −'+FR(3,4))+pC('1.6rem',FR('−3','−4')+' = '+FR(3,4)):'')),
   rev:['','',''],cmin:3,
   cuad:C(COP[1],[['Signo',['fracción negativa <b>entre paréntesis</b>: exponente <b>par</b> da +, <b>impar</b> da −','signo <b>fuera</b> del paréntesis: el resultado es siempre −']]],
     '<p class="xl">'+PF(2,3,3,'−')+' = −'+FR(8,27)+'</p><p class="xl">−'+PF(2,3,4)+' = −'+FR(16,81)+'</p>'),
   nota:'Verificado: (−1/2)¹ = −1/2; (−1/2)² = 1/4; (−1/2)³ = −1/8; (−1/2)⁴ = 1/16; (−2/3)³ = −8/27; (−2/3)⁴ = 16/81; −(2/3)⁴ = −16/81; (−3)/4 = 3/(−4) = −3/4; (−3)/(−4) = 3/4. Criterios 1.2 y 5.1 (el signo y la forma de la fracción, indicadores distintos). Copia 4.2.1, cmin 3: fracción negativa entre paréntesis → exponente par da +, impar da −; signo fuera del paréntesis → el resultado es siempre −; ejemplo (−2/3)³ = −8/27 y −(2/3)⁴ = −16/81. Dónde es fácil equivocarse al explicar: (1) (−2/3)³ frente a −(2/3)⁴: dentro del paréntesis el − es parte de la base y cuenta en la paridad; fuera, el exponente no lo toca, aunque sea par; (2) sin paréntesis el exponente solo afecta al denominador: 2/3² = 2/9, escribir siempre el paréntesis; (3) signo de la base según dónde esté el −: (−3)/4 = 3/(−4) = −3/4 y (−3)/(−4) = 3/4. Los resultados quedan en fracción irreducible.'}})(),

  {id:'b3-signo-pr',sub:'4.2',ep:'4',parte:1,kick:K42,titulo:'Practica: ¿qué signo sale?',min:4,solo:1,
   ...(()=>{const L=[
     {q:PF(3,4,2,'−'),pasos:['Base negativa, exponente <b>par</b> → <b>+</b>','= '+FR(9,16)],fin:FR(9,16)},
     {q:PF(1,3,3,'−'),pasos:['Base negativa, exponente <b>impar</b> → <b>−</b>','= −'+FR(1,27)],fin:'−'+FR(1,27)},
     {q:'−'+PF(1,3,2),pasos:['El − está <b>fuera</b> del paréntesis: el resultado es −','= −'+FR(1,9)],fin:'−'+FR(1,9)},
     {q:cB('('+FR('(−2)',5)+')')+'<sup>'+cE(3)+'</sup>',pasos:['El − del numerador hace negativa la fracción; exponente <b>impar</b> → <b>−</b>','= −'+FR(8,125)],fin:'−'+FR(8,125)},
     {q:cB('('+FR(3,'(−2)')+')')+'<sup>'+cE(2)+'</sup>',pasos:['El − del denominador hace negativa la fracción; exponente <b>par</b> → <b>+</b>','= '+FR(9,4)],fin:FR(9,4)},
     {q:'−'+PF(1,2,3,'−'),pasos:[PF(1,2,3,'−')+' = −'+FR(1,8),'El − de fuera: '+'−(−'+FR(1,8)+') = '+FR(1,8)],fin:FR(1,8)}];
   return{ej:L,ejHasta:0,
   g:['Seis apartados, uno a uno con «Paso ▶»: primero el signo, con la regla de par e impar y dónde está el −; después el valor. Pizarrita antes de cada paso. En el d) y el e) el − está en el numerador o en el denominador: la fracción es negativa.',
      'Repaso rápido de los seis. El último es el más fino: −(−1/2)³. Dentro, (−1/2)³ = −1/8; el − de fuera lo cambia a +1/8. VÁLVULA: si falta tiempo, el f) pasa a la RP2 del lunes 30/11.'],
   cuerpo:(r,st)=>'<p class="preg">'+RES+'</p>'+tarjetas(L,r,st),
   rev:[''],
   nota:'Verificado: (−3/4)² = 9/16; (−1/3)³ = −1/27; −(1/3)² = −1/9; ((−2)/5)³ = −8/125; (3/(−2))² = 9/4 (3/(−2) = −3/2; 9/4 ya irreducible); −(−1/2)³ = −(−1/8) = 1/8. Criterio 1.2. VÁLVULA: el último apartado, −(−1/2)³, pasa a RP2 (lun 30/11) si falta tiempo. Dónde es fácil equivocarse al explicar: (1) el − del numerador y el del denominador dan la misma fracción negativa: ((−2)/5) = (2/(−5)) = −2/5; (2) −(1/3)² = −1/9, no +1/9 (el − está fuera); (3) en −(−1/2)³ dos signos: el de dentro con paridad impar da −, el de fuera lo invierte: +1/8; (4) escribir siempre el paréntesis en la pizarra. Sin actividades del libro (se reservan para deberes). Formativa: no se registra.'}})()},

  (()=>{const OPT=[['A',FR(4,9),false,'ignora el − de fuera'],['B','−'+FR(4,9),true,''],['C','−'+FR(4,3),false,'eleva solo el numerador'],['D',FR(4,6),false,'multiplica por 2 (en lugar de elevar)']];
   return{id:'b3-bisagra',sub:'4.2',ep:'4',parte:1,kick:K42,titulo:'Pregunta bisagra',min:2,solo:1,
   g:['Pregunta bisagra, sin hablar: menos 2/3 al cuadrado, con el menos fuera del paréntesis. Cada uno elige A, B, C o D en la pizarrita y la levanta a la vez. Cuenta cuántos hay de cada letra antes de pulsar.',
      'La respuesta es B: el − está fuera, así que el resultado es −4/9. A ignora el − de fuera, C eleva solo el numerador y D multiplica por 2 en lugar de elevar. Si falla más de un tercio de la clase, volvemos a la tabla de (−1/2)ⁿ y al contraste de las tres líneas; si no, seguimos.'],
   cuerpo:r=>'<p class="preg">'+'¿Cuánto es <b>−'+PF(2,3,2)+'</b>?'+'</p>'+
     '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(15rem,1fr));gap:.9rem;max-width:62rem">'+OPT.map(o=>{const v=r>=1,st=v?(o[2]?'background:var(--ok-bg);border-color:var(--ok-line)':'background:var(--no-bg);border-color:var(--no)'):'border-color:var(--line)';
       return'<div style="border:2px solid;border-radius:.8rem;padding:.7rem 1rem;'+st+'"><p style="margin:0;font-size:2.2rem"><b>'+o[0]+')</b> '+o[1]+(v?' &nbsp;'+(o[2]?OK('✓'):NO('✗')):'')+'</p><p class="muted" style="margin:.2rem 0 0;font-size:1.1rem">'+hid(v,o[2]?'el − está fuera: resultado −':o[3])+'</p></div>'}).join('')+'</div>',
   rev:[''],
   nota:'Verificado: −(2/3)² = −(4/9) = −4/9; A 4/9 (ignora el − de fuera); C −4/3 (eleva solo el numerador); D 4/6 (multiplica por 2; no se simplifica a propósito, es un distractor); solo B vale −4/9. Criterio 1.2. Formativa, no se registra. Decisión del plan: si falla más de 1/3, volver a la tabla de (−1/2)ⁿ y al contraste. Dónde es fácil equivocarse al explicar: no corregir antes de contar las letras; cada distractor es un error típico identificable.'}})(),

  (()=>{const L=[
     {q:PF(2,3,2)+' · '+PF(2,3,3),pasos:[MB+SI+': '+BF(2,3)+'. '+'Sumo: '+'2 + 3 = '+cE(5),'= '+PF(2,3,5)+' = '+FR(32,243)],fin:PF(2,3,5)+' = '+FR(32,243)},
     {q:PF(5,2,4)+' : '+PF(5,2,3),pasos:[MB+SI+': '+BF(5,2)+'. '+'Resto: '+'4 − 3 = '+cE(1),'= '+PF(5,2,1)+' = '+FR(5,2)],fin:FR(5,2)},
     {q:'('+PF(3,4,2)+')<sup>'+cE(3)+'</sup>',pasos:['Potencia de una potencia: multiplico, 2 · 3 = '+cE(6),'= '+PF(3,4,6)],fin:PF(3,4,6)},
     {q:'('+BF(1,2)+' · '+BF(2,3)+')<sup>'+cE(2)+'</sup>',pasos:['Potencia de un producto: elevo cada factor','= '+PF(1,2,2)+' · '+PF(2,3,2)+' = '+FR(1,9)],fin:FR(1,9)}];
   return{id:'b3-ops',sub:'4.3',ep:'4',parte:1,marca:'4.3.1',kick:K43,titulo:'Las reglas con base fraccionaria',min:4,solo:1,ej:L,ejHasta:0,
   g:['Las reglas del punto 3, ahora con una fracción como base. Cuatro apartados, uno a uno con «Paso ▶». Antes de cada uno, la rutina de siempre: ¿misma base? Pizarrita antes de cada paso.',
      'Repaso rápido. En los tres primeros la base es la misma fracción; el cuarto es el ejemplo 11 del libro: un producto elevado, y se eleva cada factor. Las reglas son las mismas de los enteros: lo único que cambia es que la base es una fracción.',
      'Al cuaderno: la idea y el ejemplo. Tres minutos.'],
   cuerpo:(r,st)=>'<p class="preg">'+RES+'</p>'+tarjetas(L,r,st),
   rev:[''],cmin:3,
   cuad:C(COP[2],[['Reglas',['las <b>4 reglas</b> del punto 3 valen igual si la base es una <b>fracción</b>']]],
     '<p class="xl">'+PF(2,3,2)+' · '+PF(2,3,3)+' = '+PF(2,3,5)+'</p>'),
   nota:'Verificado: (2/3)² · (2/3)³ = (2/3)⁵ = 32/243; (5/2)⁴ : (5/2)³ = (5/2)¹ = 5/2; ((3/4)²)³ = (3/4)⁶; (1/2 · 2/3)² = (1/2)² · (2/3)² = 1/9 (1/2 · 2/3 = 1/3; (1/3)² = 1/9). Criterios 1.2 y 5.1. Ejemplo 11 del libro (pp. 62-63). Copia 4.3.1, cmin 3 (F4, 23/11/2026): las 4 reglas del punto 3 valen igual si la base es una fracción; ejemplo (2/3)² · (2/3)³ = (2/3)⁵. Dónde es fácil equivocarse al explicar: (1) la rutina «¿misma base?» va primero: en (1/2 · 2/3)² los factores son distintos pero el exponente es el mismo (regla de la potencia de un producto); (2) el resultado de (5/2)⁴ : (5/2)³ es 5/2 (exponente 1), no 1; (3) no hace falta calcular (3/4)⁶: la base queda elevada al exponente 6; (4) resultado en fracción irreducible. Sin actividades del libro más allá del ejemplo 11. Cuaderno: aquí no se evalúa.'}})(),

  (()=>{const L=[
     {q:PF(1,2,3,'−')+' · '+PF(1,2,2,'−'),pasos:[MB+SI+': '+BF(1,2,'−')+'. '+'Sumo: '+'3 + 2 = '+cE(5),'= '+PF(1,2,5,'−')+' = −'+FR(1,32)],fin:'−'+FR(1,32)},
     {q:PF(3,5,6)+' : '+PF(3,5,4),pasos:[MB+SI+': '+BF(3,5)+'. '+'Resto: '+'6 − 4 = '+cE(2),'= '+PF(3,5,2)+' = '+FR(9,25)],fin:FR(9,25)},
     {q:'('+PF(2,3,2,'−')+')<sup>'+cE(2)+'</sup>',pasos:['Potencia de una potencia: multiplico, 2 · 2 = '+cE(4),'= '+PF(2,3,4,'−')+' = '+FR(16,81)],fin:FR(16,81)},
     {q:PF(4,7,5)+' : '+PF(4,7,5),pasos:[MB+SI+': '+BF(4,7)+'. '+'Resto: '+'5 − 5 = '+cE(0),'= '+PF(4,7,0)+' = <b>1</b>'],fin:'1'},
     {q:PF(2,3,2)+' · '+PF(2,5,3),pasos:[MB+NOT+': '+BF(2,3)+' '+'y'+' '+BF(2,5)+'. '+'¿Mismo exponente? '+NOT+': '+cE(2)+' '+'y'+' '+cE(3),'<b>No se puede</b> simplificar']},
     {q:PF(2,3,4)+' : '+PF(2,3,3),pasos:[MB+SI+': '+BF(2,3)+'. '+'Resto: '+'4 − 3 = '+cE(1),'= '+PF(2,3,1)+' = '+FR(2,3)],fin:FR(2,3)}];
   return{id:'b3-ops-pr',sub:'4.3',ep:'4',parte:1,kick:K43,titulo:'Practica: ¿misma base?',min:5,solo:1,ej:L,ejHasta:0,
   g:['Seis apartados, uno a uno con «Paso ▶»: ¿misma base?, se opera con los exponentes y se escribe el resultado. Pizarrita antes de cada paso. El quinto es la trampa: dos bases distintas y dos exponentes distintos. El sexto: exponente 1, queda la propia fracción.',
      'Repaso rápido. En el cuarto, la misma potencia entre sí: 5 − 5 = 0, y (4/7)⁰ = 1. En el quinto, 2/3 y 2/5 no son la misma base ni los exponentes son iguales: no se puede. En el sexto queda (2/3)¹ = 2/3: el exponente 1 no se escribe, y no es 1. VÁLVULA: si falta tiempo, esta práctica baja a cuatro apartados y la pantalla siguiente pasa a la RP2 del lunes 30/11 o a deberes.'],
   cuerpo:(r,st)=>'<p class="preg">'+RES+'</p>'+tarjetas(L,r,st),
   rev:[''],
   nota:'Verificado: (−1/2)³ · (−1/2)² = (−1/2)⁵ = −1/32; (3/5)⁶ : (3/5)⁴ = (3/5)² = 9/25; ((−2/3)²)² = (−2/3)⁴ = 16/81; (4/7)⁵ : (4/7)⁵ = (4/7)⁰ = 1; (2/3)² · (2/5)³ no es una potencia de 2/3 ni de 2/5; (2/3)⁴ : (2/3)³ = (2/3)¹ = 2/3. Criterio 1.2. Dónde es fácil equivocarse al explicar: (1) (−1/2)⁵ = −1/32: la base sigue siendo (−1/2) y el signo sale de base y paridad (exponente 5, impar); (2) 4/7 elevado a 0 es 1, no 0; (3) la trampa: bases distintas y exponentes distintos, no hay regla (con el mismo exponente sí la habría, hoja 4.6, fuera de alcance); (4) exponente 1: (2/3)¹ = 2/3, no 1. Cambio F4 (23/11/2026): el sexto apartado era (2/3)² : (2/3)⁵ = (2/3)⁻³ y remitía a la pantalla siguiente; se cambia para no pedir lo que aún no se ha visto en esa pantalla. Sin actividades del libro (se reservan para deberes). Formativa: no se registra.'}})(),

  (()=>{
   /* 29/11/2026 · Una fracción entre otra fracción. FF: raya principal más larga y gruesa, a la altura del «=» (filas 1fr iguales).
      Extremos en magenta (EX) y medios en verde azulado (ME), siempre además con su nombre. */
   const FF=(n,d)=>'<span style="display:inline-grid;grid-template-rows:1fr auto 1fr;justify-items:center;vertical-align:middle;margin:0 .2em"><span style="align-self:end;padding:0 .8em .12em">'+n+'</span><span style="justify-self:stretch;height:4px;background:currentColor"></span><span style="align-self:start;padding:.12em .8em 0">'+d+'</span></span>';
   const EX=h=>'<span style="color:#a21caf;font-weight:700">'+h+'</span>',ME=h=>'<span style="color:#0f766e;font-weight:700">'+h+'</span>';
   const TX=h=>'<p style="font-size:1.3rem;margin:.15rem 0">'+h+'</p>';
   const LN=h=>'<p class="xl" style="margin:.2rem 0">'+h+'</p>';
   const CAJA=(v,h)=>'<div style="border:1px solid var(--line);border-radius:.7rem;padding:.2rem .8rem;margin-bottom:.4rem'+(v?'':';visibility:hidden')+'">'+h+'</div>';
   const EXn='<b>Extremos</b>',MEn='<b>Medios</b>';
   const ARR='arriba',ABA='abajo';
   const PUENTE=PF(2,3,'−3')+' = '+FF(1,PF(2,3,3))+' = '+FF(1,FR(8,27))+' = '+FR(27,8)+' = '+PF(3,2,3);
   return{id:'b3-fracfrac',sub:'4.3',ep:'4',parte:1,kick:K43,titulo:'Una fracción entre otra fracción',min:6,solo:1,
   g:['Pregunta: ¿qué significa 6/2? Que contesten en voz alta antes de pulsar. Se busca «6 entre 2», no solo «seis medios».',
      'La raya de fracción es una división: 6 entre 2. Es la idea de toda la pantalla.',
      'Ahora arriba y abajo hay fracciones. Señalar la raya principal, la larga: separa lo que se divide (3/4) de entre qué se divide (1/2). Es lo mismo que 3/4 : 1/2. Pizarrita: escribidlo con los dos puntos antes de pulsar.',
      'Ya sabemos dividirlo (UD2): se multiplica por la inversa. 3/4 · 2/1 = 6/4, y simplificado 3/2. Que lo calculen antes de ver el resultado.',
      'El atajo. Extremos, los de fuera: 3 y 2; se multiplican y van arriba: 6. Medios, los de dentro: 4 y 1; se multiplican y van abajo: 4. Sale 6/4 = 3/2, lo mismo que por la inversa. Señalar con el dedo cada pareja y nombrarla.',
      'Con un entero: 1 entre 8/27. Antes de nada, el 1 se escribe como 1/1; así hay dos extremos y dos medios. Extremos 1 · 27 = 27; medios 1 · 8 = 8. Resultado 27/8. Pizarrita antes de pulsar.',
      'Al cuaderno: qué significa la raya larga, la fórmula, extremos arriba, medios abajo y el 1 como denominador del entero. Tres minutos.',
      'Puente: (2/3) elevado a −3 es 1 entre (2/3)³, es decir, 1 entre 8/27, que acabamos de calcular: 27/8. Y 27/8 es (3/2)³. Por eso, con exponente negativo, se da la vuelta a la fracción.'],
   cuerpo:r=>'<div style="line-height:1.12"><p class="preg" style="margin:0 0 .4rem">'+'¿Qué significa <b>'+FR(6,2)+'</b>?'+'</p>'+
     '<div style="display:flex;gap:1.2rem;flex-wrap:wrap;align-items:flex-start"><div style="flex:1 1 17rem;min-width:0">'+
     CAJA(r>=1,TX('<b>6 entre 2.</b> La raya de fracción es una <b>división</b>.'))+
     CAJA(r>=2,LN(FF(FR(3,4),FR(1,2)))+TX('Es lo mismo que '+FR(3,4)+' : '+FR(1,2)))+
     CAJA(r>=3,TX('Por la inversa (UD2):')+LN(FR(3,4)+' · '+FR(2,1)+' = '+FR(6,4)+' = '+FR(3,2)))+
     '</div><div style="flex:1.3 1 19rem;min-width:0">'+
     CAJA(r>=4,TX('<b>'+'Atajo'+'</b>')+
       LN(FF(FR(EX(3),ME(4)),FR(ME(1),EX(2)))+' = '+FR(EX('3 · 2'),ME('4 · 1'))+' = '+FR(6,4)+' = '+FR(3,2))+
       TX(EX(EXn+' (los de fuera): 3 · 2 = 6, '+ARR))+
       TX(ME(MEn+' (los de dentro): 4 · 1 = 4, '+ABA))+
       TX('El mismo resultado.'))+
     CAJA(r>=5,TX('Con un entero, primero el 1 se escribe como '+FR(1,1)+'.')+
       LN(FF(1,FR(8,27))+' = '+FF(FR(EX(1),ME(1)),FR(ME(8),EX(27)))+' = '+FR(27,8))+
       TX(EX(EXn+': 1 · 27 = 27')+' &nbsp;·&nbsp; '+ME(MEn+': 1 · 8 = 8')))+
     '</div></div></div>',
   rev:['','','','',''],cmin:3,
   cuad:C(COP3B,[['',[
       'Una fracción con fracciones dentro es una <b>división</b>: la raya larga significa «entre».',
       FF(FR(EX('a'),ME('b')),FR(ME('c'),EX('d')))+' = '+FR(EX('a · d'),ME('b · c')),
       EX('<b>Extremos</b> (los de fuera) → se multiplican y van <b>arriba</b>.'),
       ME('<b>Medios</b> (los de dentro) → se multiplican y van <b>abajo</b>.'),
       'Si hay un número entero, primero se le pone <b>denominador 1</b>.']]],''),
   tras:'<p class="preg">'+'Volvemos a las potencias:'+'</p><p class="xl">'+PUENTE+'</p><p class="box" style="font-size:1.5rem">'+'Por eso, con exponente negativo, <b>se da la vuelta a la fracción</b>.'+'</p>',
   nota:'Verificado: 3/4 : 1/2 = 3/4 · 2/1 = 6/4 = 3/2; extremos 3 · 2 = 6 y medios 4 · 1 = 4; 1/(8/27) = (1 · 27)/(1 · 8) = 27/8; (2/3)⁻³ = 1/(2/3)³ = 1/(8/27) = 27/8 = (3/2)³. Criterio 1.2. Formativa: no se registra. Copia 4.3.2, cmin 3. Guion docente: raya principal más larga que las otras; decir siempre «extremos y medios» (no usar la expresión de UD2 de la comprobación de equivalencia); en los ejemplos, escribir el 1 como 1/1. Dónde es fácil equivocarse al explicar: (1) los extremos se leen respecto a la raya principal: el de arriba del todo y el de abajo del todo; (2) si no se distingue la raya principal, la cuenta cambia: 3/(1/2) = 6 y (1/2)/3 = 1/6; (3) el atajo solo vale para una división, no para un producto. Sin actividades del libro.'}})(),

  (()=>{
   const FF=(n,d)=>'<span style="display:inline-grid;grid-template-rows:1fr auto 1fr;justify-items:center;vertical-align:middle;margin:0 .2em"><span style="align-self:end;padding:0 .6em .12em">'+n+'</span><span style="justify-self:stretch;height:4px;background:currentColor"></span><span style="align-self:start;padding:.12em .6em 0">'+d+'</span></span>';
   const EX=h=>'<span style="color:#a21caf;font-weight:700">'+h+'</span>',ME=h=>'<span style="color:#0f766e;font-weight:700">'+h+'</span>';
   const EM=EX('Extremos')+' arriba, '+ME('medios')+' abajo: ';
   const UNO='El entero lleva denominador 1: ';
   const Y=' y ';
   const L=[
     {q:FF(FR(2,5),FR(3,4)),pasos:[EM+FR(EX('2 · 4'),ME('5 · 3')),'= '+FR(8,15)],fin:FR(8,15),estrellas:1,sol:'8/15',expr:'Fraction(8,15)'},
     {q:FF(1,FR(4,9)),pasos:[UNO+FF(FR(1,1),FR(4,9)),'= '+FR(EX('1 · 9'),ME('1 · 4'))+' = '+FR(9,4)],fin:FR(9,4),estrellas:2,sol:'9/4',expr:'Fraction(9,4)'},
     {q:FF(FR(5,6),FR(10,3)),pasos:[EM+FR(EX('5 · 3'),ME('6 · 10')),'= '+FR(15,60)+' = '+FR(1,4)],fin:FR(1,4),estrellas:2,sol:'15/60 = 1/4',expr:'Fraction(1,4)'},
     {q:'<span style="white-space:nowrap">I) '+FF(3,FR(1,2))+'</span> &nbsp;&nbsp; <span style="white-space:nowrap">II) '+FF(FR(1,2),3)+'</span>',pasos:['I) '+FF(FR(3,1),FR(1,2))+' = '+FR(EX('3 · 2'),ME('1 · 1'))+' = <b>6</b>','II) '+FF(FR(1,2),FR(3,1))+' = '+FR(EX('1 · 1'),ME('2 · 3'))+' = <b>'+FR(1,6)+'</b>'],fin:'6'+Y+FR(1,6),estrellas:3,sol:'I) 6; II) 1/6',expr:'(6, Fraction(1,6))'},
     {q:FR(1,2)+' · '+FR(4,3),pasos:['Es un <b>producto</b>: no se usan extremos y medios. '+FR('1 · 4','2 · 3'),'= '+FR(4,6)+' = '+FR(2,3)],fin:FR(2,3),estrellas:3,sol:'4/6 = 2/3',expr:'Fraction(2,3)'}];
   return{id:'b3-fracfrac-pr',sub:'4.3',ep:'4',parte:1,kick:K43,titulo:'Practica: una fracción entre otra fracción',min:4,solo:1,ej:L,ejHasta:0,
   g:['Cinco apartados, uno a uno con «Paso ▶». Pizarrita antes de cada paso. VÁLVULA: si falta tiempo, el c) y el e) pasan a deberes. En el d) la raya larga cambia el resultado. El e) sirve para detectar a quien aplica extremos y medios a un producto.',
      'Repaso rápido. En el d), los mismos números y dos resultados distintos, 6 y 1/6: manda dónde está la raya larga. El e) era un producto: numerador por numerador y denominador por denominador.'],
   cuerpo:(r,st)=>'<style>.b3ff{line-height:1.12}.b3ff .ud-card{min-width:0}@media (min-width:1400px){.b3ff .ud-cards{grid-template-columns:repeat(5,minmax(0,1fr));gap:.6rem}.b3ff .ud-st{flex-wrap:wrap}}</style><div class="b3ff"><p class="preg">'+RES+'</p>'+tarjetas(L,r,st)+'</div>',
   rev:[''],
   nota:'Verificado: (2/5)/(3/4) = 8/15; 1/(4/9) = 9/4; (5/6)/(10/3) = 15/60 = 1/4; 3/(1/2) = 6 y (1/2)/3 = 1/6; (1/2) · (4/3) = 4/6 = 2/3. Criterio 1.2. VIGILAR: si falta tiempo, el c) y el e) pasan a deberes (válvula). En el d), la raya larga cambia el resultado. El e) sirve para detectar a quien aplica extremos y medios a un producto (le sale (1 · 3)/(2 · 4) = 3/8). Sin actividades del libro. Formativa: no se registra.'}})(),

  (()=>{const L=[
     {q:PF(2,3,'−3'),pasos:['<b>1 entre</b> la potencia con exponente positivo: '+FR(1,PF(2,3,3)),'= '+FR(1,FR(8,27))+' = '+FR('1 · 27','1 · 8'),'= '+FR(27,8)+' = '+PF(3,2,3)],fin:FR(27,8)},
     {q:PF(2,3,'−2'),pasos:['Doy la vuelta a la fracción: '+PF(3,2,2),'= '+FR(9,4)],fin:FR(9,4)},
     {q:PF(1,2,'−2'),pasos:['Doy la vuelta a la fracción: '+PC(2,2),'= 4'],fin:'4'},
     {q:PF(3,4,'−2','−'),pasos:['Doy la vuelta a la fracción: '+PF(4,3,2,'−'),'= '+FR(16,9)],fin:FR(16,9)}];
   return{id:'b3-valvula',sub:'4.3',ep:'4',parte:1,kick:K43,titulo:'¿Qué es (2/3)⁻³?',min:4,solo:1,ej:L,ejHasta:0,
   g:['VÁLVULA: si falta tiempo, esta pantalla pasa a la RP2 del lunes 30/11 o a deberes. ¿Qué es (2/3) elevado a −3? Recordad el punto 3b: exponente negativo, 1 entre la potencia con el exponente positivo. Tres pasos, uno a uno con «Paso ▶»: 1 entre (2/3)³, que es 1 entre 8/27; y 1 entre 8/27 es una división de fracciones: 1 por 27/8. Sale 27/8, que es (3/2)³. Pizarrita antes de cada paso.',
      'La regla que se ve: (a/b) elevado a −n es (b/a) elevado a n. Se da la vuelta a la fracción y el exponente pasa a positivo. Los otros tres apartados, con la regla: (2/3)⁻² = (3/2)² = 9/4; (1/2)⁻² = 2² = 4, el contraejemplo que anunciamos en el punto 3b: un exponente negativo que NO hace el número más pequeño; y (−3/4)⁻² = (−4/3)² = 16/9, con el signo de la base.'],
   cuerpo:(r,st)=>{const K=k=>{const x=ES(L,k,r,st);return'<div class="ud-card'+(x.act?' ud-hl':'')+'" data-ek="'+k+'"><div class="ud-q"><b>'+'abcd'[k]+')</b> '+L[k].q+(x.ok&&L[k].fin!=null?' = <b>'+L[k].fin+'</b>':'')+'</div>'+(k===0?'<div style="display:flex;gap:1.6rem;flex-wrap:wrap;align-items:flex-start">':'')+L[k].pasos.map((h,j)=>'<div class="ud-st'+(x.n>j?'':' ud-oc')+(x.act&&x.n===j+1?' ud-new':'')+'"><span class="ud-n">'+(j+1)+'</span><span class="ud-sx">'+h+'</span></div>').join('')+(k===0?'</div>':'')+'</div>'},
       regla=r>=1||ES(L,0,r,st).ok;
     return'<p class="preg">'+'Exponente negativo con una <b>fracción</b> como base.'+'</p>'+
     '<div style="display:flex;gap:1rem;align-items:flex-start;flex-wrap:wrap;margin-bottom:1rem"><div style="flex:2 1 44rem;min-width:0">'+K(0)+'</div>'+
       '<div style="flex:1 1 16rem;min-width:0'+(regla?'':';visibility:hidden')+'"><p class="box" style="font-size:1.5rem;margin:0">'+'Se da la vuelta a la fracción y el exponente pasa a positivo: &nbsp;'+PF('a','b','−n')+' = '+PF('b','a','n')+'</p></div></div>'+
     '<div class="ud-cards">'+K(1)+K(2)+K(3)+'</div>'},
   rev:[''],
   nota:'Verificado: (2/3)⁻³ = 1/(2/3)³ = 1/(8/27) = 27/8 = (3/2)³; (2/3)⁻² = (3/2)² = 9/4; (1/2)⁻² = 2² = 4; (−3/4)⁻² = (−4/3)² = 16/9; regla (a/b)⁻ⁿ = (b/a)ⁿ. Criterios 1.2 y 5.1. Pantalla válvula del bloque, sin copia: techo de 3 copias; si no da tiempo, pasa a RP2 (lun 30/11) o a deberes. Dónde es fácil equivocarse al explicar: (1) 1/(8/27) es una división de fracciones (UD2): 1 · 27/8; no decir «el negativo pasa abajo» (ambiguo): decir «se da la vuelta a la fracción»; (2) (1/2)⁻² = 4 contradice «el exponente negativo hace más pequeño»: es el contraejemplo anunciado en b4x; (3) (−3/4)⁻² = (−4/3)²: el signo no cambia al dar la vuelta; (4) resultado en fracción irreducible. Fuera de alcance: bases distintas con el mismo exponente (4.6). Formativa: no se registra.'}})(),

]});
})();
