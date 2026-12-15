/* UD3 Mt · Bloque 7 (app) · Operaciones combinadas y problemas (libro: pp. 67 y 71-73) — 05/12/2026
   Generado con la skill app-ud-bloque a partir de claude/MT_UD3_B7_Plan_contenido.md (vinculante), canon v2.2 y anexo de idiomas v5. b5.js, modelo.
   PARTE A (sesión B7a): pantallas 1-8 (7.1 operaciones combinadas), parte:1. PARTE B (sesión B7b): pantallas 9-14 (7.2 problemas y práctica final), parte:2.
   Se carga detrás de b5.js. Copias: sesión a 7.1.1 (cmin 3) · sesión b 7.2.1 (cmin 3). Suma por sesión: 3 min (techo 10).
   Raíz en las combinadas: solo el resultado positivo (libro p. 67). Ningún ± en este bloque.
   Colores: base azul y exponente naranja, como en toda la unidad. Resaltado amarillo = lo que se acaba de calcular.
   Marcas ACS (5.º EP), APLICADAS el 05/12/2026 por indicación del docente (por analogía, lectura v2): b7-orden (marca 7.1.1; en su versión ACS solo números naturales, sin negativos y con raíces exactas pequeñas) y b7-prob (marca 7.2.1). El círculo sale en la pulsación de la copia.
   */
(function(){
'use strict';
const {C,CP,T}=window.UDH;
const {hid,tb,col,potC:PC,tarjetas,debT}=UDH.L;
const OK=h=>'<span style="color:var(--ok);font-weight:700">'+h+'</span>',NO=h=>'<span style="color:var(--no);font-weight:700">'+h+'</span>';
const RZ=x=>'<span style="white-space:nowrap">√<span style="border-top:.08em solid currentColor;padding:0 .08em">'+x+'</span></span>';
const RZB=x=>'<span style="display:inline-flex;align-items:center;white-space:nowrap;vertical-align:middle"><span style="display:inline-block;font-size:1.25em;line-height:1;transform:scaleY(1.75);transform-origin:50% 55%;margin-right:-.06em">√</span><span style="display:inline-flex;align-items:center;border-top:.07em solid currentColor;padding:.06em .1em 0">'+x+'</span></span>';
const FR=(n,d)=>'<span style="display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;margin:0 .3em"><span style="padding:0 .35em .06em;border-bottom:3px solid currentColor">'+n+'</span><span style="padding:.14em .35em 0">'+d+'</span></span>';
const HL=h=>'<span style="background:#fff4c2;border-radius:.2em;padding:0 .12em">'+h+'</span>';
const MU=h=>'<p class="muted">'+h+'</p>';
const LN=(h,s)=>'<p class="xl" style="margin:.35rem 0'+(s?';font-size:'+s:'')+'">'+h+'</p>';
const TX=h=>'<p style="font-size:1.45rem;margin:.35rem 0;max-width:36em">'+h+'</p>';
const BOX=h=>'<p class="box" style="font-size:1.5rem">'+h+'</p>';
/* Etiqueta pequeña tras una expresión (qué operación se ha hecho) */
const LB=h=>' <span class="muted" style="font-size:.75em;font-weight:400;white-space:nowrap">‹ '+h+' ›</span>';
const L_PAR=('paréntesis'),L_POT=('potencias y raíces'),L_MD=('· y :'),L_SR=('+ y −');
/* Fila de una derivación: etiqueta del paso a la izquierda y expresión a la derecha; reserva el hueco si aún no toca */
const ROW=(v,lab,h,sz)=>'<div style="display:flex;flex-wrap:wrap;align-items:center;gap:.3rem 1.5rem;font-size:'+(sz||'1.9rem')+';margin:.4rem 0'+(v?'':';visibility:hidden')+'"><span class="muted" style="flex:none;width:min(22rem,100%);font-size:.68em">'+lab+'</span><span>'+h+'</span></div>';
/* Estilo de rejilla de 2 columnas para tarjetas con enunciado largo (1 columna en pantallas estrechas) */
/* Estilo de rejilla de 2 columnas para tarjetas con enunciado largo (1 columna en pantallas estrechas); fs = tamaño de letra de la tarjeta en pantallas anchas */
const G2=(h,fs,cols)=>'<style>.ud-cards.b7g{grid-template-columns:'+(cols||'repeat(2,minmax(0,1fr))')+'}'+(fs?'@media (min-width:1001px){.ud-cards.b7g .ud-card{font-size:'+fs+'}.ud-cards.b7g .ud-q{font-size:1.25em}}':'')+'@media (max-width:700px){.ud-cards.b7g{grid-template-columns:1fr}}</style>'+h.replace('class="ud-cards"','class="ud-cards b7g"');

const COP=[('7.1.1 Orden de las operaciones'),('7.2.1 Resolver un problema')];
/* Índice del bloque: 1, 2, 3, 3b, 4 y 5 encendidos · 7 en curso con sus copias (no hay bloque 6: el punto 6 está en el bloque 5) */
const idx7=()=>{const R=[['1',('Potencias de números enteros'),'on'],['2',('Notación científica'),'on'],['3',('Operaciones con potencias'),'on'],['3b',('Exponente negativo y números muy pequeños'),'on'],['4',('Potencias de fracciones'),'on'],['5',('Raíz cuadrada'),'on'],['7',('Operaciones combinadas y problemas'),'act']];
  return'<ul class="bloqs w">'+R.map(b=>'<li class="'+(b[2]==='on'?'':b[2])+'"><span class="rn">'+b[0]+'</span><span>'+b[1]+(b[2]==='act'?'<ul>'+COP.map(x=>'<li>'+x+'</li>').join('')+'</ul>':'')+'</span></li>').join('')+'</ul>'};
const fac3=(b,n)=>Array(n).fill(b).join(' · ');
const K71=('7.1 · Operaciones combinadas'),K72=('7.2 · Problemas');

/* Copias 7.1.1 (algoritmo) y 7.2.1 (algoritmo) */
const CUAD1=CP(COP[0],[
    [('<b>Paréntesis</b> y <b>corchetes</b> (dentro, el mismo orden)')],
    [('<b>Potencias y raíces</b> (raíz: solo el resultado positivo)')],
    [('<b>Multiplicaciones y divisiones</b>, de izquierda a derecha')],
    [('<b>Sumas y restas</b>, de izquierda a derecha')]],
  '<p class="xl" style="font-size:1.6rem">10 − 2 · <span style="border:2px solid var(--band);border-radius:.3em;padding:0 .15em">'+RZ(16)+'</span> + <span style="border:2px solid var(--band);border-radius:.3em;padding:0 .15em">'+PC('(−3)',2)+'</span></p><p class="xl" style="font-size:1.6rem">= 10 − <span style="border:2px solid var(--band);border-radius:.3em;padding:0 .15em">'+'2 · 4'+'</span> + 9</p><p class="xl" style="font-size:1.6rem">= <span style="border:2px solid var(--band);border-radius:.3em;padding:0 .15em">'+'10 − 8 + 9'+'</span> = <b>11</b></p>');
const CUAD2=CP(COP[1],[
    [('<b>Datos</b>: ¿qué se repite y cuántas veces? (o ¿qué área?)')],
    [('<b>Operación</b>: escribo la potencia o la raíz')],
    [('<b>Calculo</b>')],
    [('<b>Solución</b>: frase con unidades. ¿Tiene sentido?')]],
  '<p class="xl" style="font-size:1.6rem">'+('6 pasillos, 6 estanterías, 6 cajas')+'</p><p class="xl" style="font-size:1.6rem">'+PC(6,3)+' = 216 → '+('hay <b>216 cajas</b>')+'</p>');

const DEBES=debT([[89,'(pág. 71) Resuelve con el resultado positivo de la raíz.',['(−3)³ : (−9) + √64 : (−2) · 5² − (−8)','(−2) · (−3)² : √9 − (−8)⁴ : 2³ − √100']],
  [97,'(pág. 72) Las bacterias duplican su población cada 20 min. Hay 10 millones al empezar. Haz solo el apartado a): ¿cuántas habrá al cabo de una hora?',[]],
  [93,'(pág. 72) ¿Cuál es el cuadrado más grande que podemos formar con 48 monedas? ¿Y con 169 monedas?',[]],
  [94,'(pág. 72) Cinco equipos de cinco personas, y cada persona tiene cinco flechas. ¿Cuántas flechas se necesitan?',[]],
  [37,'(pág. 67) Resuelve solo a) y c).<br><b>a)</b> √(16/25) − 7/2 + [(3/2)² + 1 − 2/5] &nbsp; <b>c)</b> (−3)³ · 1/9 + 5/3 − (−4 : √(1/64) + 3³)',[]]]);
UDH.bloque({id:'b7',etq:('Bloque 7 · Operaciones combinadas y problemas'),etqCopia:'Al cuaderno',fecha:('Punto 7'),titulo:('Operaciones combinadas y problemas'),
 resumen:('Orden de las operaciones con potencias y raíces (raíz positiva), operaciones combinadas con fracciones y problemas con potencias y raíces en cuatro pasos.'),
 apartados:[['cuaderno','Cuaderno']],
 subs:{'7.1':('Operaciones combinadas'),'7.2':('Problemas con potencias y raíces')},
 pantallas:[

  {id:'b7-portada',sub:'portada',ep:'7',parte:1,kick:('UD3 · Potencias y raíz cuadrada'),titulo:('Bloque 7. Operaciones combinadas y problemas'),min:1,
   g:['Página nueva en el cuaderno con el título «Bloque 7. Operaciones combinadas y problemas». Hoy: el orden en que se hacen las operaciones cuando hay potencias y raíces. Mañana: problemas con potencias y raíces. Bolígrafo en la mesa hasta «Al cuaderno».'],
   cuerpo:idx7()+MU(('En el libro: págs. 67 y 71-73.'))+'<p class="box">'+('<b>Deberes</b> (libro): ejercicios 89 y 97 a) · 93 · 94 · 37 a) y c)')+'</p>'+(DEBES),
   nota:'Verificado: sin cuentas (portada). Bloque 7 de la app (archivo b7.js; libro pp. 67 y 71-73, epígrafes 7.1 y 7.2). Índice: 1, 2, 3, 3b, 4 y 5 encendidos y 7 en curso con sus 2 copias (7.1.1 hoy; 7.2.1 en la sesión b); no hay bloque 6 en la app (el punto 6 está dentro del bloque 5). Páginas absolutas de la app (medidas el 05/12/2026 con b1-b5 publicados): B7a 190-211, B7b 212-228 (total de la unidad: 228; si cambia un bloque anterior, se desplazan). Sesión B7a: 28 min de pantallas + 3 de copia. Cuaderno: página nueva con el título del bloque. Calendario [PLAN 05/12/2026]: 2.ºA B7a lun 14/12 y B7b mar 15/12; 2.ºB B7a mar 15/12 y B7b mié 16/12; examen vie 18/12. ⚠ Parte del alumnado se examina el 14/12 y no verá B7b (ni B7a en 2.ºB): decisión del docente y la coordinación.'},

  {id:'b7-abre',sub:'7.1',ep:'7.1',parte:1,kick:K71,titulo:('¿Quién tiene razón?'),min:3,solo:1,
   g:['Calcular antes de ver: 2 + 3 · 2². Pizarrita, sin calculadora y sin decirlo en voz alta. Que anoten también cómo lo han hecho, paso a paso.',
      'Cuatro respuestas distintas, las cuatro posibles en una clase: 14, 20, 38 y 64. ¿Quién tiene razón? Pizarrita con la letra antes de pulsar. Pedid que adivinen qué hizo cada uno.',
      'La A, 14: potencia, luego multiplicación, luego suma (2 + 3 · 4). Es el orden que ya conocéis de la jerarquía de UD2, ahora con una potencia. B, 20, suma primero: (2 + 3) · 2². C, 38, multiplica antes de elevar: 2 + (3 · 2)². D, 64, eleva todo: (2 + 3 · 2)². Hoy vamos a fijar el orden completo con potencias, raíces y paréntesis.'],
   cuerpo:r=>{const O=[['A','14',true,'2 + 3 · '+PC(2,2)+' = 2 + 3 · 4 = <b>14</b>'],['B','20',false,'('+'2 + 3'+') · '+PC(2,2)+' = 5 · 4'],['C','38',false,'2 + '+PC('(3 · 2)',2)+' = 2 + 36'],['D','64',false,PC('(2 + 3 · 2)',2)+' = '+PC(8,2)]];
     const WHY=[('potencia, luego ·, luego +'),('suma primero'),('multiplica antes de elevar'),('eleva todo a la vez')];
     return'<p class="preg" style="font-size:2.2rem">'+('Calcula: ')+'<b>2 + 3 · '+PC(2,2)+'</b></p>'+
     (r>=1?'<p class="preg">'+('Cuatro respuestas. ¿Quién tiene razón y qué ha hecho cada uno?')+'</p>'+
     '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(15rem,1fr));gap:.9rem;max-width:62rem">'+O.map((o,j)=>{const v=r>=2,s=v?(o[2]?'background:var(--ok-bg);border-color:var(--ok-line)':'background:var(--no-bg);border-color:var(--no)'):'border-color:var(--line)';
       return'<div style="border:2px solid;border-radius:.8rem;padding:.7rem 1rem;'+s+'"><p style="margin:0;font-size:2.2rem"><b>'+o[0]+')</b> '+o[1]+(v?' &nbsp;'+(o[2]?OK('✓'):NO('✗')):'')+'</p><p class="muted" style="margin:.2rem 0 0;font-size:1.25rem">'+hid(v,o[3])+'</p><p class="muted" style="margin:.1rem 0 0;font-size:1.1rem">'+hid(v,WHY[j])+'</p></div>'}).join('')+'</div>':'')},
   rev:['',''],
   nota:'Verificado: 2 + 3 · 2² = 2 + 3 · 4 = 2 + 12 = 14; (2 + 3) · 2² = 20; 2 + (3 · 2)² = 38; (2 + 3 · 2)² = 64. Criterio 1.2. Puente con la jerarquía de operaciones de UD2. Dónde es fácil equivocarse al explicar: (1) no decir «primero se multiplica»: la potencia va antes que el producto; (2) cada respuesta equivocada corresponde a un paréntesis imaginario: así se le puede pedir al alumno que «ponga los paréntesis de lo que ha hecho». Formativa: no se registra.'},

  (()=>{
   /* Derivación del ejemplo: filas [etiqueta, expresión] y pulsación en la que aparecen */
   const E0=PC('(−2)',3)+' + '+RZ(25)+' · '+PC('(7 − 4)',2)+' : 3 − 1';
   const D=[[0,'',E0],
     [1,'① '+('Paréntesis'),PC('(−2)',3)+' + '+RZ(25)+' · '+PC(HL('3'),2)+' : 3 − 1'],
     [2,'② '+('Potencias y raíces'),HL('−8')+' + '+HL('5')+' · '+HL('9')+' : 3 − 1'],
     [3,'③ '+('· y : de izquierda a derecha'),'−8 + '+HL('45')+' : 3 − 1'],
     [3,'',' −8 + '+HL('15')+' − 1'],
     [4,'④ '+('+ y −'),'= '+HL('<b>6</b>')]];
   return{id:'b7-orden',sub:'7.1',ep:'7.1',parte:1,marca:'7.1.1',kick:K71,titulo:('El orden de las operaciones'),min:6,solo:1,
   g:['El libro lo dice en el recuadro amarillo de la página 67: cuando hay una raíz dentro de una cuenta, se toma solo el resultado positivo. Raíz de 9, 3. Hoy no escribimos más menos. Ejemplo en pantalla: leedlo. ¿Qué operación haríais primero? Pizarrita. Costumbre a exigir: antes de calcular, enmarcad con el bolígrafo la operación que vais a hacer.',
      'Paso uno: paréntesis y corchetes. Solo hay uno, 7 − 4 = 3. Fijaos: reescribimos la expresión ENTERA en cada línea; así se ve dónde se pierde un signo. El paréntesis de (−2)³ no es una operación: solo encierra un número negativo, aquí no hay nada que hacer.',
      'Paso dos: potencias y raíces, todas de golpe: (−2)³ = −8, raíz de 25 = 5, 3² = 9. Pregunta: ¿por qué −8 y no 8? Exponente impar, signo negativo (punto 1).',
      'Paso tres: multiplicaciones y divisiones, de izquierda a derecha. NO «primero multiplicar y luego dividir»: 5 · 9 : 3 es 45 : 3 = 15. Si alguien divide primero 9 : 3, el resultado es el mismo aquí, pero no siempre. Preguntad: ¿y si fuera 5 : 9 · 3?',
      'Paso cuatro: sumas y restas, también de izquierda a derecha: −8 + 15 = 7 y 7 − 1 = 6. Respuesta: 6.',
      'Al cuaderno: los cuatro pasos y el ejemplo. Tres minutos. Que copien el ejemplo completo, con la raíz positiva.'],
   cuerpo:r=>BOX(('Con raíces, se toma solo el <b>resultado positivo</b>: '+RZ(9)+' = 3.'))+
     D.map(d=>ROW(r>=d[0],d[1],d[2])).join(''),
   rev:['','','',''],cmin:3,cuad:CUAD1,
   nota:'Verificado: (7 − 4) = 3; (−2)³ = −8; √25 = 5; 3² = 9; −8 + 5 · 9 : 3 − 1 = −8 + 45 : 3 − 1 = −8 + 15 − 1 = 6. Copia: 10 − 2 · √16 + (−3)² = 10 − 8 + 9 = 11. Ejercicios del alumno con traducción durante la copia: 5 + 2 · 3² = 23; (5 + 2) · 3 − √16 = 17; 18 : 3² · 2 = 4; −2² + √25 = 1. Criterio 1.2. Copia 7.1.1, cmin 3 (algoritmo de 4 pasos). [ACS APLICADA: marca 7.1.1 (ACS); en el dossier, versión paralela con naturales (sin −3², (−2)³), raíces exactas pequeñas y ≤3 pasos; por analogía con el saber de 3.er ciclo «operaciones combinadas con paréntesis y potencias».] Dónde es fácil equivocarse al explicar: (1) · y : están al mismo nivel, de izquierda a derecha: 48 : 2² · 3 = 12 · 3 = 36, no 48 : 12; no decir «primero multiplicar y luego dividir»; lo mismo con + y −; (2) −3² = −9 y (−3)² = 9: el exponente afecta a lo que tiene justo a su izquierda; es el error más persistente de la unidad; (3) el paréntesis de (−3)² no es una operación, solo encierra un número negativo: en el paso ① no hay nada que hacer con él; (4) dentro de un corchete se vuelve a aplicar todo el orden; (5) raíz positiva: en B5 era ±7 (notación del libro); si alguien pregunta: «49 tiene dos raíces, 7 y −7; dentro de una operación usamos la positiva»; (6) √(9 + 16) ≠ √9 + √16 (5 ≠ 7): preparado por si sale, no en pantalla; (7) reescribir la expresión entera en cada paso (formato p. 67) y enmarcar la operación antes de calcularla: exigirlo también en la práctica final. Cuaderno: aquí no se evalúa.'}})(),

  (()=>{const P=(l,h)=>h+LB(l);
   const L=[
    {q:'20 − 4 · '+PC(3,2)+' : 6',pasos:[P(L_POT,'20 − 4 · 9 : 6'),P(L_MD,'20 − 36 : 6'),P(L_MD,'20 − 6'),P(L_SR,'<b>14</b>')],fin:'14'},
    {q:'48 : '+PC(2,2)+' · 3 − '+RZ(81),pasos:[P(L_POT,'48 : 4 · 3 − 9'),P(L_MD,'12 · 3 − 9'),P(L_MD,'36 − 9'),P(L_SR,'<b>27</b>')],fin:'27'},
    {q:'−'+PC(3,2)+' + '+PC('(5 − 7)',3)+' : '+RZ(4),pasos:[P(L_PAR,'−'+PC(3,2)+' + '+PC('(−2)',3)+' : '+RZ(4)),P(L_POT,'−9 + (−8) : 2'),P(L_MD,'−9 + (−4)'),P(L_SR,'<b>−13</b>')],fin:'−13'},
    {q:PC('['+PC(2,3)+' − '+PC('(1 + 2)',2)+']',2)+' · '+RZ(36),pasos:[P(L_PAR,PC('['+PC(2,3)+' − '+PC(3,2)+']',2)+' · '+RZ(36)),P(L_POT,PC('[8 − 9]',2)+' · 6'),P(('dentro: 8 − 9'),PC('(−1)',2)+' · 6'),P(('potencia y ·'),'<b>6</b>')],fin:'6'}];
   return{id:'b7-orden-pr',sub:'7.1',ep:'7.1',parte:1,kick:K71,titulo:('Practica: el orden paso a paso'),min:6,solo:1,ej:L,ejHasta:0,
   g:['Cuatro apartados, uno a uno con «Paso ▶». Pizarrita antes de cada paso: ¿qué operación toca ahora? Enmarcadla antes de calcularla. En b), cuidado con la división y la multiplicación seguidas. En c), ¿es −3² lo mismo que (−3)²? En d), dentro del corchete se vuelve a aplicar el orden.',
      'Repaso rápido. Dos trampas: en b), 48 : 4 · 3 se hace de izquierda a derecha (12 · 3 = 36); si se hace 4 · 3 primero sale −5, que es otra cuenta. En c), −3² es −9; con (−3)² saldría 5 y el resultado cambiaría.'],
   cuerpo:(r,st)=>G2('<p class="preg">'+('Resuelve uno a uno:')+'</p>'+tarjetas(L,r,st))+
     (r>=1?BOX(('Ojo: <b>48 : 4 · 3 = 12 · 3 = 36</b> (de izquierda a derecha) y <b>−3² = −9</b>, no 9.')):''),
   rev:[''],
   nota:'Verificado: a) 20 − 4 · 9 : 6 = 20 − 36 : 6 = 20 − 6 = 14; b) 48 : 4 · 3 − 9 = 12 · 3 − 9 = 36 − 9 = 27 (error típico: 48 : (4 · 3) − 9 = −5); c) −3² + (5 − 7)³ : √4 = −9 + (−2)³ : 2 = −9 + (−8) : 2 = −9 + (−4) = −13 (error típico: (−3)² = 9 da 5); d) [2³ − (1 + 2)²]² · √36 = [2³ − 3²]² · 6 = [8 − 9]² · 6 = (−1)² · 6 = 1 · 6 = 6. Criterio 1.2. Dónde es fácil equivocarse al explicar: (1) el paso ② incluye todas las potencias y raíces a la vez; en d), √36 puede hacerse en el mismo paso que las potencias del corchete; (2) −9 + (−4) se lee −9 − 4; (3) el corchete de d) acaba en (−1)²: el signo menos queda dentro del paréntesis y el cuadrado lo hace positivo. Las etiquetas ‹…› indican qué nivel del orden se ha aplicado en cada línea. Formativa: no se registra. Si falta tiempo, d) se hace en voz alta.'}})(),

  (()=>{const E0=PC('['+PC('(−2)',3)+' · '+FR(1,2)+']',2)+' : '+RZ(16)+' − ('+PC(6,5)+' : '+PC(6,4)+') · '+RZB(FR(81,36))+' + 1';
   const D=[[1,'① '+('Paréntesis y corchetes'),PC('['+HL('−8')+' · '+FR(1,2)+']',2)+' : '+RZ(16)+' − '+HL('6')+' · '+RZB(FR(81,36))+' + 1'],
     [1,'',PC('['+HL('−4')+']',2)+' : '+RZ(16)+' − 6 · '+RZB(FR(81,36))+' + 1'],
     [2,'② '+('Potencias y raíces'),HL('16')+' : '+HL('4')+' − 6 · '+HL(FR(9,6))+' + 1'],
     [3,'③ '+('· y : de izquierda a derecha'),HL('4')+' − '+HL('9')+' + 1'],
     [4,'④ '+('+ y −'),'= '+HL('<b>−4</b>')]];
   return{id:'b7-libro',sub:'7.1',ep:'7.1',parte:1,kick:K71,titulo:('El ejemplo del libro (p. 67)'),min:4,solo:1,
   g:['El ejemplo resuelto de la página 67. Es largo, pero usa lo que ya sabemos: reglas de potencias, raíces y fracciones. No hay que copiarlo. Pizarrita: ¿por dónde empezamos?',
      'Paso uno, paréntesis y corchetes. Dentro del paréntesis, 6⁵ : 6⁴ es 6 elevado a 5 − 4, o sea 6: regla del punto 3, cociente de potencias de la misma base. (−2)³ es −8. Dentro del corchete, −8 · 1/2 = −4.',
      'Paso dos, potencias y raíces: (−4)² = 16, raíz de 16 = 4 y raíz de 81/36 = raíz de 81 entre raíz de 36 = 9/6 (regla del punto 6, solo la positiva).',
      'Paso tres, multiplicaciones y divisiones de izquierda a derecha: 16 : 4 = 4 y 6 · 9/6 = 9.',
      'Paso cuatro: 4 − 9 + 1 = −4. Fijaos: dentro del cálculo hemos usado reglas de otros puntos del tema; el orden de las operaciones es lo que las une.'],
   cuerpo:r=>'<p class="preg" style="font-size:1.4rem">'+('Resuelve respetando el orden y la raíz positiva:')+'</p>'+
     ROW(true,'',E0,'1.7rem')+D.map(d=>ROW(r>=d[0],d[1],d[2],'1.7rem')).join('')+
     (r>=4?BOX(('Reglas de otros puntos: <b>'+PC(6,5)+' : '+PC(6,4)+' = 6</b> (punto 3) y <b>'+RZB(FR(81,36))+' = '+FR(9,6)+'</b> (punto 6).')):''),
   rev:['','','',''],
   nota:'Verificado (b7_verif_plan.py): [(−2)³ · 1/2]² : √16 − (6⁵ : 6⁴) · √(81/36) + 1 = [−8 · 1/2]² : 4 − 6 · 9/6 + 1 = [−4]² : 4 − 9 + 1 = 16 : 4 − 9 + 1 = 4 − 9 + 1 = −4; √(81/36) = 9/6 = 3/2. Ejemplo resuelto de la p. 67, proyectado tal cual (no se copia). Criterios 1.2 y 5.1 (usa reglas de otros puntos dentro del cálculo). Dónde es fácil equivocarse al explicar: (1) el libro agrupa en el paso ① −8 · 1/2 y −8/2; aquí se hace en el mismo paso, dentro del corchete; (2) el libro coloca (−4)² antes de calcularlo; aquí se calcula en el paso ②, con las otras potencias y raíces; (3) 6 · 9/6 = 9 porque 6 · 9 = 54 y 54 : 6 = 9; (4) √(81/36) = 9/6 y no 9/6 simplificado hasta el final: se puede simplificar a 3/2, el resultado es el mismo. Si el tiempo aprieta, esta pantalla se hace en la mitad de tiempo (solo ① y ④).'}})(),

  (()=>{const P=(l,h)=>h+LB(l);
   const L=[
    {q:PC(2,5)+' : '+PC(2,3)+' + '+PC('(−1)',7)+' · '+RZ(100),pasos:[P(('2⁵ : 2³ = 2²'),PC(2,2)+' + '+PC('(−1)',7)+' · '+RZ(100)),P(L_POT,'4 + (−1) · 10'),P(L_MD,'4 − 10'),P(L_SR,'<b>−6</b>')],fin:'−6'},
    {q:RZB(FR(9,4))+' · '+FR(2,3)+' − '+FR(1,2),pasos:[P(L_POT,FR(3,2)+' · '+FR(2,3)+' − '+FR(1,2)),P(L_MD,'1 − '+FR(1,2)),P(L_SR,'<b>'+FR(1,2)+'</b>')],fin:FR(1,2)},
    {q:PC('('+FR(1,2)+')',3)+' + '+RZB(FR(25,16))+' : 5',pasos:[P(L_POT,FR(1,8)+' + '+FR(5,4)+' : 5'),P(L_MD,FR(1,8)+' + '+FR(1,4)),P(L_SR,'<b>'+FR(3,8)+'</b>')],fin:FR(3,8)},
    {q:PC(2,'−2')+' · '+RZ(64)+' − 3',pasos:[P(L_POT,FR(1,4)+' · 8 − 3'),P(L_MD,'2 − 3'),P(L_SR,'<b>−1</b>')],fin:'−1'}];
   return{id:'b7-mix-pr',sub:'7.1',ep:'7.1',parte:1,kick:K71,titulo:('Practica: con reglas y fracciones'),min:5,solo:1,ej:L,ejHasta:0,
   g:['Cuatro apartados, uno a uno con «Paso ▶». Ahora se mezcla todo: reglas de potencias, raíces, fracciones y un exponente negativo. Pizarrita antes de cada paso. Válvula de tiempo: si vamos justos, c) y d) se hacen en voz alta o pasan a la RP del próximo día.',
      'Repaso rápido. Mismo orden en todos: primero paréntesis, luego potencias y raíces (aquí se aprovechan las reglas), después · y :, al final + y −. En a), 2⁵ : 2³ es 2²: regla del punto 3. En d), 2⁻² es 1/4 (punto 3b).'],
   cuerpo:(r,st)=>G2('<p class="preg">'+('Resuelve uno a uno:')+'</p>'+tarjetas(L,r,st),'1.2rem')+
     '',
   rev:[''],
   nota:'Verificado: a) 2⁵ : 2³ + (−1)⁷ · √100 = 2² + (−1) · 10 = 4 − 10 = −6; b) √(9/4) · 2/3 − 1/2 = 3/2 · 2/3 − 1/2 = 1 − 1/2 = 1/2; c) (1/2)³ + √(25/16) : 5 = 1/8 + 5/4 : 5 = 1/8 + 1/4 = 3/8; d) 2⁻² · √64 − 3 = 1/4 · 8 − 3 = 2 − 3 = −1. Criterios 1.2 y 5.1. En la pantalla los apartados se rotulan a) b) c) d) (el plan los llamaba e) a h); válvula: c) y d). Raíz de fracciones solo exactas [SUPUESTO, PENDIENTE con la coordinación]. Dónde es fácil equivocarse al explicar: (1) (−1)⁷ = −1 (exponente impar), y «+ (−1) · 10» equivale a «− 10»; (2) 3/2 · 2/3 = 1: se simplifica en cruz; (3) 5/4 : 5 = 5/4 · 1/5 = 1/4; (4) 2⁻² = 1/2² = 1/4, no −4 ni −1/4. Formativa: no se registra.'}})(),

  (()=>{const OPT=[['A','90',false,('resta primero: (12 − 2) · 9')],['B','−6',true,'12 − 2 · 9 = 12 − 18'],['C','−24',false,('multiplica antes de elevar: 12 − (2 · 3)²')],['D','0',false,('3² = 6: base por exponente')]];
   return{id:'b7-bisagra',sub:'7.1',ep:'7.1',parte:1,kick:K71,titulo:('Pregunta bisagra'),min:2,solo:1,
   g:['Pregunta bisagra, sin hablar y sin calculadora: 12 − 2 · 3². Cada uno elige A, B, C o D en la pizarrita y la levanta a la vez. Cuenta cuántos hay de cada letra antes de pulsar.',
      'La respuesta es B: 3² = 9, 2 · 9 = 18, 12 − 18 = −6. A resta primero 12 − 2; C multiplica antes de elevar; D calcula 3² como 3 · 2. Si falla más de un tercio de la clase, volved a la pantalla del orden de las operaciones antes de seguir.'],
   cuerpo:r=>'<p class="preg" style="font-size:2.2rem">'+('¿Cuánto es ')+'<b>12 − 2 · '+PC(3,2)+'</b>?</p>'+
     '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(15rem,1fr));gap:.9rem;max-width:62rem">'+OPT.map(o=>{const v=r>=1,s=v?(o[2]?'background:var(--ok-bg);border-color:var(--ok-line)':'background:var(--no-bg);border-color:var(--no)'):'border-color:var(--line)';
       return'<div style="border:2px solid;border-radius:.8rem;padding:.7rem 1rem;'+s+'"><p style="margin:0;font-size:2.2rem"><b>'+o[0]+')</b> '+o[1]+(v?' &nbsp;'+(o[2]?OK('✓'):NO('✗')):'')+'</p><p class="muted" style="margin:.2rem 0 0;font-size:1.1rem">'+hid(v,o[3])+'</p></div>'}).join('')+'</div>',
   rev:[''],
   nota:'Verificado: 12 − 2 · 3² = 12 − 2 · 9 = 12 − 18 = −6; A: (12 − 2) · 3² = 90; C: 12 − (2 · 3)² = −24; D: 12 − 2 · 3 · 2 = 0 (3² leído como 3 · 2 = 6). Solo B es correcta. Criterio 1.2. Formativa, no se registra. Dónde es fácil equivocarse al explicar: no corregir antes de contar las letras; si domina A, el fallo es el orden (resta antes que el producto); si domina C, es potencia y producto (volver a la pantalla 7.1).'}})(),

  {id:'b7-puente',sub:'7.1',ep:'7.1',parte:1,kick:K71,titulo:('Para el próximo repaso'),min:1,solo:1,
   g:['Fin de la sesión. En el cuaderno tenéis una cosa: 7.1.1, el orden de las operaciones con el ejemplo. La RP del próximo día sale de ahí. Mañana: problemas con potencias y raíces.'],
   cuerpo:(()=>{const q=(a,b)=>'<tr><td style="text-align:left"><b>'+a+'</b></td><td style="text-align:left;font-size:1.5rem">'+b+'</td></tr>';
     return TX(('Hoy has copiado:'))+'<div class="ud-tab"><div class="scroll"><table class="t">'+
       q(COP[0],'10 − 2 · '+RZ(16)+' + '+PC('(−3)',2)+'<br>= 10 − 2 · 4 + 9 = 10 − 8 + 9 = 11')+
       '</table></div></div>'+BOX(('El próximo repaso de inicio sale de esta copia.'))})(),
   nota:'Verificado: 10 − 2 · √16 + (−3)² = 10 − 8 + 9 = 11. Fin de la sesión B7a. RP de inicio (rp_banco.js): preguntan exactamente lo copiado, el orden de 7.1.1.'},

  /* ======================= PARTE B · sesión B7b · 7.2 y práctica final ======================= */

  {id:'b7-prob-abre',sub:'7.2',ep:'7.2',parte:2,kick:K72,titulo:('Un mensaje que se reenvía'),min:3,solo:1,
   g:['Antes de explicar ningún método: un problema. Ana envía un mensaje a 3 personas, y esa es la 1.ª ronda. En cada ronda siguiente, cada persona que lo recibió lo reenvía a 3 personas nuevas. ¿Cuántas personas lo reciben en la 4.ª ronda? Pizarrita, con la cuenta. Pedid que expliquen cómo lo han pensado.',
      'Pregunta guía: ¿qué se repite? Multiplicar por 3. ¿Cuántas veces? Cuatro rondas. Ronda 1: 3. Ronda 2: 9. Ronda 3: 27. Ronda 4: 81.',
      'Es 3 · 3 · 3 · 3 = 3⁴ = 81 personas. Si alguien ha sumado todas las rondas, 3 + 9 + 27 + 81 = 120: eso responde a otra pregunta, cuántas personas lo han recibido EN TOTAL. Hay que releer el enunciado: «en la 4.ª ronda».'],
   cuerpo:r=>'<p class="preg" style="font-size:1.7rem;max-width:34em">'+('Ana envía un mensaje a <b>3</b> personas (1.ª ronda). En cada ronda siguiente, cada persona que lo recibió lo reenvía a <b>3 personas nuevas</b>. ¿Cuántas personas lo reciben en la <b>4.ª ronda</b>?')+'</p>'+
     (r>=1?LN(('¿Qué se repite? <b>× 3</b> &nbsp;·&nbsp; ¿Cuántas veces? <b>4</b>'),'1.6rem')+
       LN(('Ronda 1: 3 &nbsp;·&nbsp; 2: 9 &nbsp;·&nbsp; 3: 27 &nbsp;·&nbsp; 4: ')+'<b>?</b>','1.6rem'):'')+
     (r>=2?LN(fac3(3,4)+' = '+PC(3,4)+' = '+OK('81')+(' personas')):''),
   rev:['',''],
   nota:'Verificado: 3 · 3 · 3 · 3 = 3⁴ = 81; rondas 3, 9, 27, 81; suma 3 + 9 + 27 + 81 = 120 (otra pregunta). Enunciado reescrito respecto al plan: «Cada una lo reenvía… en el 4.º reenvío» admitía dos lecturas (si el primer envío de Ana no cuenta como reenvío, el 4.º sería 3⁵ = 243); con «rondas» (la 1.ª es la de Ana) solo hay una: 3⁴ = 81. Criterio 1.1. Dónde es fácil equivocarse al explicar: (1) 3⁴ = 81 y no 3 · 4 = 12 ni 4³ = 64 (base y exponente cambiados); (2) la suma 120 es otra pregunta: releer el enunciado. Formativa: no se registra.'},

  {id:'b7-prob',sub:'7.2',ep:'7.2',parte:2,marca:'7.2.1',kick:K72,titulo:('Resolver un problema en 4 pasos'),min:6,solo:1,
   g:['Un método, siempre el mismo. Leed el ejemplo: un almacén tiene 6 pasillos; cada pasillo, 6 estanterías; cada estantería, 6 cajas. ¿Cuántas cajas hay? Pizarrita: ¿qué se repite y cuántas veces?',
      'Paso uno, datos: se repite × 6, tres veces (pasillos, estanterías, cajas). Plantear empieza aquí.',
      'Paso dos, operación: 6 · 6 · 6, que escribimos como potencia, 6³. Con los pasos uno y dos hemos planteado el problema: se corrige por separado de lo que viene después.',
      'Paso tres, calculo: 6³ = 216. La calculadora, si se usa, solo aquí; nunca para plantear.',
      'Paso cuatro, solución: «Hay 216 cajas», una frase con unidades. ¿Tiene sentido? Sin la frase final, el problema no está acabado.',
      'Al cuaderno: los cuatro pasos y el ejemplo. Tres minutos.'],
   cuerpo:r=>'<p class="preg" style="font-size:1.55rem;max-width:36em">'+('Un almacén tiene <b>6 pasillos</b>; cada pasillo, <b>6 estanterías</b>; cada estantería, <b>6 cajas</b>. ¿Cuántas cajas hay?')+'</p>'+
     ROW(r>=1,'① '+('Datos'),('Se repite <b>× 6</b>, <b>3</b> veces'),'1.7rem')+
     ROW(r>=2,'② '+('Operación'),'6 · 6 · 6 = '+PC(6,3),'1.7rem')+
     ROW(r>=3,'③ '+('Calculo'),PC(6,3)+' = '+OK('216'),'1.7rem')+
     ROW(r>=4,'④ '+('Solución'),'«'+('Hay <b>216 cajas</b>.')+'» '+('¿Tiene sentido?'),'1.7rem')+
     (r>=2?'<p class="muted" style="font-size:1.25rem;margin:.4rem 0">'+('① y ② = <b>plantear</b> · ④ = <b>responder con frase y unidades</b>')+'</p>':''),
   rev:['','','',''],cmin:3,cuad:CUAD2,
   nota:'Verificado: 6 · 6 · 6 = 6³ = 216. Ejercicios del alumno con traducción durante la copia: 4 cajas de 4 bolsas de 4 caramelos: 4³ = 64; huerto de 81 m²: lado √81 = 9 m; 2 · 2 · 2 · 2 · 2 = 2⁵ = 32; cubo de 3 cubitos de arista: 3³ = 27. Criterios 1.1 (pasos ① y ②, planteamiento) y 1.3 (paso ④, solución con unidades); se corrigen por separado: el planteamiento (operación escrita) vale para 1.1 aunque el cálculo falle, y la frase con unidades para 1.3. Copia 7.2.1, cmin 3 (algoritmo de 4 pasos). [ACS APLICADA: marca 7.2.1 (ACS); en el dossier, versión paralela con números naturales pequeños (4 pasos con ayuda de la plantilla).] Calculadora [SUPUESTO, PENDIENTE con la coordinación]: solo para el paso ③, nunca para plantear. Dónde es fácil equivocarse al explicar: (1) 6³ = 216 y no 6 · 3 = 18; (2) releer la pregunta antes del paso ④: lo que se pide («cuántas cajas») decide la frase; (3) sin la frase final con unidades, 1.3 no tiene parte señalable. Cuaderno: aquí no se evalúa.'},

  (()=>{const P=(h)=>h;
   const L=[
    {q:('Un huerto cuadrado tiene <b>196&nbsp;m²</b>. ¿Cuánto mide el lado? ¿Cuántos metros de valla hacen falta?'),
     pasos:[('<b>Datos</b>: cuadrado de área 196&nbsp;m²; lado = √área'),
            ('<b>Operación</b>: lado = '+RZ(196)+' · valla = 4 · lado'),
            ('<b>Calculo</b>: lado = 14 · valla = 4 · 14 = 56'),
            ('<b>Solución</b>: «El lado mide <b>14&nbsp;m</b> y la valla, <b>56&nbsp;m</b>.»')]},
    {q:('Con <b>90</b> baldosas cuadradas, ¿cuál es el cuadrado más grande que se puede formar? ¿Cuántas sobran?'),
     pasos:[('<b>Datos</b>: 90 baldosas; busco la raíz entera de 90'),
            ('<b>Operación</b>: '+PC(9,2)+' ≤ 90 &lt; '+PC(10,2)),
            ('<b>Calculo</b>: '+PC(9,2)+' = 81 · 90 − 81 = 9'),
            ('<b>Solución</b>: «Un cuadrado de <b>9 × 9</b> baldosas; sobran <b>9</b>.»')]},
    {q:('Unas bacterias se duplican cada <b>30&nbsp;min</b>. Empezamos con <b>1&nbsp;000</b>. ¿Cuántas habrá a las <b>3&nbsp;horas</b>? Da el resultado en notación científica.'),
     pasos:[('<b>Datos</b>: × 2 cada 30&nbsp;min; 3&nbsp;h = <b>6</b> periodos'),
            ('<b>Operación</b>: 1&nbsp;000 · '+PC(2,6)),
            ('<b>Calculo</b>: '+PC(2,6)+' = 64 → 64&nbsp;000 = 6,4 · '+PC(10,4)),
            ('<b>Solución</b>: «Habrá <b>6,4 · 10<sup>4</sup></b> bacterias.»')]},
    {q:('Un medicamento se reduce a la <b>mitad</b> cada <b>6&nbsp;h</b>. Se toman <b>80&nbsp;mg</b>. ¿Cuánto queda a las <b>24&nbsp;h</b>?'),
     pasos:[('<b>Datos</b>: × 1/2 cada 6&nbsp;h; 24&nbsp;h = <b>4</b> periodos'),
            ('<b>Operación</b>: 80 · '+PC('('+FR(1,2)+')',4)),
            ('<b>Calculo</b>: '+PC('('+FR(1,2)+')',4)+' = '+FR(1,16)+' → 80 : 16 = 5'),
            ('<b>Solución</b>: «Quedan <b>5&nbsp;mg</b>.»')]}];
   return{id:'b7-prob-pr',sub:'7.2',ep:'7.2',parte:2,kick:K72,titulo:('Practica: problemas en 4 pasos'),min:8,solo:1,ej:L,ejHasta:0,
   g:['Cuatro problemas, uno a uno con «Paso ▶»: datos, operación, calculo, solución. Pizarrita antes de cada paso. En a), el lado de un cuadrado no puede ser negativo: se dice en voz alta, no se escribe ±. En c), contad periodos, no horas. En b), ¿raíz entera de qué?',
      'Repaso rápido. Cada solución es una frase con unidades. Trampa de c): 3 horas no son 3 periodos, son 6; con 3 saldría 8 000. Válvula de tiempo: d) pasa a deberes o a la RP del próximo día.'],
   cuerpo:(r,st)=>G2('<p class="preg">'+('Resuelve uno a uno, con los 4 pasos:')+'</p>'+tarjetas(L,r,st),'1.3rem')+
     '',
   rev:[''],
   nota:'Verificado: a) √196 = 14; 4 · 14 = 56 m (el lado no puede ser negativo); b) 9² = 81 ≤ 90 < 100 = 10²; 90 − 81 = 9 → 9 × 9, sobran 9 (raíz entera y resto, punto 5.2); c) 3 h = 6 periodos de 30 min; 1 000 · 2⁶ = 64 000 = 6,4 · 10⁴ (error típico: contar 3 periodos → 8 000); d) 24 : 6 = 4; 80 · (1/2)⁴ = 80/16 = 5 mg. Criterios 1.1 (pasos ① y ②), 1.3 (paso ④) y, en a), 5.1 (área del cuadrado). Los apartados de la pantalla se rotulan a) b) c) d) como en el plan. Dónde es fácil equivocarse al explicar: (1) en a) no escribir ±: el lado es positivo; (2) en b) se pide la raíz ENTERA, no un decimal: 9 y resto 9; (3) en c) y d) el número de periodos es tiempo total : duración de cada periodo; (4) 80 · (1/2)⁴ = 80 · 1/16 = 80 : 16 = 5. Formativa: no se registra.'}})(),

  (()=>{const OPT=[['A','200 · '+PC(4,3),false,('base y exponente cambiados')],['B','200 · '+PC(3,4),true,'200 · 81 = 16 200'],['C',PC('(200 · 3)',4),false,('eleva también el 200')],['D','200 · 3 · 4',false,('multiplica por los días')]];
   return{id:'b7-bisagra2',sub:'7.2',ep:'7.2',parte:2,kick:K72,titulo:('Pregunta bisagra'),min:2,solo:1,
   g:['Pregunta bisagra, sin calculadora: solo hay que plantear, no calcular. Una población de algas se triplica cada día. Hoy hay 200. ¿Qué operación da las algas dentro de 4 días? A, B, C o D en la pizarrita, todos a la vez. Contad las letras antes de pulsar.',
      'La respuesta es B: 200 · 3⁴ = 16 200. A cambia base y exponente; C eleva también el 200; D multiplica por los días en lugar de elevar. Si falla más de un tercio de la clase, volved al paso «Datos»: ¿qué se repite y cuántas veces?'],
   cuerpo:r=>'<p class="preg">'+('Una población de algas se <b>triplica</b> cada día. Hoy hay <b>200</b>. ¿Qué operación da las algas dentro de <b>4&nbsp;días</b>?')+'</p>'+
     '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(15rem,1fr));gap:.9rem;max-width:62rem">'+OPT.map(o=>{const v=r>=1,s=v?(o[2]?'background:var(--ok-bg);border-color:var(--ok-line)':'background:var(--no-bg);border-color:var(--no)'):'border-color:var(--line)';
       return'<div style="border:2px solid;border-radius:.8rem;padding:.7rem 1rem;'+s+'"><p style="margin:0;font-size:2.2rem"><b>'+o[0]+')</b> '+o[1]+(v?' &nbsp;'+(o[2]?OK('✓'):NO('✗')):'')+'</p><p class="muted" style="margin:.2rem 0 0;font-size:1.1rem">'+hid(v,o[3])+'</p></div>'}).join('')+'</div>',
   rev:[''],
   nota:'Verificado: 200 · 3⁴ = 200 · 81 = 16 200 (B); A: 200 · 4³ = 12 800; C: (200 · 3)⁴ = 600⁴ = 129 600 000 000 = 1,296 · 10¹¹; D: 200 · 3 · 4 = 2 400. Solo B es correcta. Criterio 1.1 (planteamiento). Formativa, no se registra. Dónde es fácil equivocarse al explicar: no corregir antes de contar las letras; D es el error de «multiplicar en vez de elevar»; si piden calcular C, es un número enorme: no hace falta, se descarta por el planteamiento.'}})(),

  (()=>{const L=[
    {q:PC('(−2)',3)+' − 3 · '+RZ(49)+' + '+PC(6,2)+' : '+PC(3,2),pasos:['−8 − 3 · 7 + 36 : 9'+LB(L_POT),'−8 − 21 + 4'+LB(L_MD),'<b>−25</b>'+LB(L_SR)],fin:'−25'},
    {q:PC('('+FR(2,3)+')',2)+' · '+RZB(FR(81,16))+' − '+PC(3,'−1'),pasos:[FR(4,9)+' · '+FR(9,4)+' − '+FR(1,3)+LB(L_POT),'1 − '+FR(1,3)+LB(L_MD),'<b>'+FR(2,3)+'</b>'+LB(L_SR)],fin:FR(2,3)},
    {q:('Un parque cuadrado mide <b>400&nbsp;m²</b>. Se planta un árbol cada <b>5&nbsp;m</b> en todo el borde, empezando en una esquina. ¿Cuántos árboles se plantan?'),
     pasos:[('<b>Datos</b>: cuadrado de área 400&nbsp;m²; árbol cada 5&nbsp;m'),
            ('<b>Operación</b>: lado = '+RZ(400)+' · perímetro = 4 · lado · árboles = perímetro : 5'),
            ('<b>Calculo</b>: lado = 20 · perímetro = 80 · 80 : 5 = 16'),
            ('<b>Solución</b>: «Se plantan <b>16 árboles</b>.»')]}];
   return{id:'b7-practica',sub:'practica',ep:'7.2',parte:2,kick:('7 · Práctica final'),titulo:('Práctica final, como en el examen'),min:10,solo:1,ej:L,ejHasta:0,
   g:['Práctica final con formato de examen: individual, en el cuaderno, 7 minutos, sin hablar. Reescribid la expresión entera en cada paso y, en el problema, los cuatro pasos con la frase final y sus unidades. Mientras, pasad por las mesas: quien acabe antes, que repase el signo de cada paso. Pasados los 7 minutos, soluciones una a una con «Paso ▶».',
      'Repaso rápido. M1 es la combinada con enteros; M2, con fracciones y raíz exacta; M3, el problema de dos partes: lado y perímetro (plantear) y 16 árboles (solución con unidades). En M3 el borde es cerrado: el último hueco acaba en el primer árbol, así que 80 : 5 = 16 y no 17.'],
   cuerpo:(r,st)=>'<p class="preg">'+('Individual, en el cuaderno, <b>7&nbsp;min</b>. Después, las soluciones una a una:')+'</p>'+
     G2(tarjetas(L,r,st),'1.2rem','1fr 1fr 1.4fr'),
   rev:[''],
   nota:'Verificado: M1) (−2)³ − 3 · √49 + 6² : 3² = −8 − 3 · 7 + 36 : 9 = −8 − 21 + 4 = −25; M2) (2/3)² · √(81/16) − 3⁻¹ = 4/9 · 9/4 − 1/3 = 1 − 1/3 = 2/3; M3) √400 = 20 m; 4 · 20 = 80 m; 80 : 5 = 16 árboles (borde cerrado). Criterios 1.2 (M1 y M2, con M2 también 5.1) y 1.1 + 1.3 (M3: planteamiento y solución con unidades, por separado). Formato de examen, no se registra: práctica del 7 min con la plantilla de la solución. Encaje con el examen común [PROPUESTA para la coordinación con la coordinación, no decisión]: combinadas → 1.2 con al menos dos ítems (una con enteros tipo M1 y otra con fracciones y raíz exacta tipo M2); un problema con dos partes señalables → 1.1 = operación escrita, 1.3 = solución con unidades. Coste de corrección [INFERENCIA, sin cronometrar]: combinada con enteros ~20-30 s por alumno; con fracciones ~40-60 s; problema de dos partes ~30 s; con 25 alumnos [VERIFICAR ratio], 2 combinadas y 1 problema ≈ 40-50 min por grupo sin el resto del examen. Dónde es fácil equivocarse al explicar: (1) 3⁻¹ = 1/3, no −3 ni −1/3; (2) el borde es cerrado: 80 : 5 = 16, no 17; (3) exigir la frase final con unidades en M3.'}})(),

]});
})();
