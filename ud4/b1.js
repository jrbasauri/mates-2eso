/* UD4 Mt · Bloque 1 · Expresiones algebraicas (libro pp. 77-78) — 24/12/2026. Canon v2.2 y anexo v6.
   Copias: 1.1.1 Expresión algebraica (cmin 2) + 1.2.1 Valor numérico (cmin 3) = 5 min. Colores: coeficiente azul, parte literal naranja. */
(function(){
'use strict';
const {C,CP}=window.UDH;
const {X,idxU,opciones,tarjetas,ES,hid,OK,MU,BOX}=window.UDH.L;
const M=t=>X(t,{col:1});                                   // expresión con coeficiente y parte literal en su color
const LN=h=>'<p class="xl" style="margin:.35rem 0">'+h+'</p>';
const PREG=h=>'<p class="preg">'+h+'</p>';
const COP=['1.1.1 Expresión algebraica','1.2.1 Valor numérico'];
const K11='1.1 Lenguaje algebraico',K12='1.2 Valor numérico',K13='1.3 Programas de cálculo';

const CUAD1=C(COP[0],[['Expresión algebraica',['números y letras unidos por operaciones','la letra es un <b>número</b>']],
  ['Escritura',[M('3x')+' = 3 · x',M('x')+' = 1 · x',M('x^2')+' = x · x (no es '+M('2x')+')']]],
  '<p class="xl">x = número de cajas de 6 botellas → '+M('6x')+' botellas</p>');
const CUAD2=CP(COP[1],[['Cambia cada letra por su valor, <b>entre paréntesis</b>'],['Haz primero las potencias'],['Después los productos; al final, sumas y restas']],
  '<p class="xl">'+M('3x^2-2x+4')+' con x = −5</p><p class="xl">3 · (−5)² − 2 · (−5) + 4 = 75 + 10 + 4 = <b>89</b></p>');

/* Tabla del programa de cálculo: cada fila se completa en dos pasos (con 5 y con x) */
const PROG=[['Piensa un número','5','x'],['Súmale 4','9','x+4'],['Multiplica por 3','27','3*(x+4)'],['Réstale 12','15','3*(x+4)-12']]
  .map(f=>({et:f[0],v:[f[1],M(f[2])],pasos:['con 5','con x']}));
const tablaProg=(r,st)=>'<div class="scroll"><table class="t wrap ud4-prog"><tr><th class="l">Paso</th><th>Con 5</th><th>Con x</th></tr>'+
  PROG.map((it,k)=>{const e=ES(PROG,k,r,st);
    return'<tr data-ek="'+k+'"'+(e.act||e.foc?' class="ud-hl"':'')+'><td class="l">'+it.et+'</td>'+it.v.map((v,j)=>'<td>'+hid(e.n>j,v)+'</td>').join('')+'</tr>'}).join('')+'</table></div>';

UDH.bloque({id:'b1',etq:'Bloque 1: Expresiones algebraicas',etqCopia:'Al cuaderno',fecha:'pp. 77-78',titulo:'Expresiones algebraicas',
 resumen:'Lenguaje algebraico, traducción de frases, valor numérico y primeros programas de cálculo.',
 apartados:[['cuaderno','Cuaderno']],
 subs:{'1.1':'Lenguaje algebraico','1.2':'Valor numérico','1.3':'Programas de cálculo'},
 pantallas:[
  {id:'b1-portada',sub:'portada',ep:'1.1',parte:1,kick:'UD4: Expresiones algebraicas',titulo:'Bloque 1. Expresiones algebraicas',min:1,
   g:['Página nueva en el cuaderno con el título del bloque. Antes de empezar, diagnóstico oral de cinco minutos (está en la nota).'],
   cuerpo:idxU('b1',COP)+MU('En el libro: pp. 77-78.')+
     '<p class="box"><b>Deberes</b> (libro): p. 78, actividades 1 y 2; p. 90, actividad 46.</p>',
   nota:'Verificado: cuentas con código. Diagnóstico oral, 5 min: −(4 − 7) = 3; (−3)² = 9 y −3² = −9; x² · x³ = x⁵; el doble de la suma de 6 y 4 es 20. Si no da tiempo, el programa de cálculo tiene prioridad sobre la práctica de valor numérico. Reserva de deberes: p. 78, act. 3; p. 90, act. 49.'},

  {id:'b1-abre',sub:'1.1',ep:'1.1',parte:1,marca:'1.1',kick:K11,titulo:'La máquina de números',min:4,solo:1,
   g:['Mirad la máquina: entra un número y sale otro. ¿Qué hace por dentro? Pensadlo en la pizarrita sin decirlo en voz alta.',
      'Multiplica por 2 y suma 3. Comprobadlo con las tres filas, no solo con la primera. ¿Y si entra x, un número cualquiera?',
      'Sale 2x + 3. Con una sola expresión decimos lo que hace la máquina con todos los números.'],
   cuerpo:r=>'<div class="scroll"><table class="t"><tr><th>Entra</th><th>Sale</th></tr>'+[['4','11'],['5','13'],['10','23']].map(f=>'<tr><td>'+f[0]+'</td><td>'+f[1]+'</td></tr>').join('')+
       '<tr><td>'+hid(r>=1,M('x'))+'</td><td>'+hid(r>=2,OK(X('2x+3')))+'</td></tr></table></div>'+
     PREG('¿Qué hace la máquina?')+
     (r>=1?LN('Multiplica por 2 y suma 3.')+PREG('¿Y si entra '+M('x')+'?'):''),
   rev:['',''],
   nota:'Verificado: cuentas con código. Sirve comprobar la regla con las tres filas: con una sola hay muchas reglas posibles (con 4 → 11 también vale «suma 7»). Error típico: decir «suma 7» mirando solo la primera fila.'},

  {id:'b1-letra',sub:'1.1',ep:'1.1',parte:1,marca:'1.1.1',kick:K11,titulo:'La letra es un número',min:4,solo:1,
   g:['x es el número de cajas, no «las cajas». Cada caja lleva 6 botellas. ¿Cuántas botellas hay? Pizarrita.',
      'Son 6x botellas. Fijaos: entre el 6 y la x no se escribe el punto.',
      'Cómo se lee lo que escribimos. En x hay un 1 que no se ve. Ojo con −x: es el opuesto de x, puede ser positivo.',
      'x al cuadrado es x por x, no el doble de x: probad con x = 3, sale 9 y no 6.',
      'Al cuaderno: qué es, cómo se escribe y el ejemplo. Dos minutos.'],
   cuerpo:r=>PREG(M('x')+' = número de cajas de 6 botellas. ¿Cuántas botellas hay?')+
     (r>=1?LN(OK(X('6x'))+' botellas'):'')+
     '<div class="scroll"><table class="t wrap"><tr><th>Se escribe</th><th class="l">Significa</th></tr>'+
       [['3x','3 · x',2],['x','1 · x',2],['-x','−1 · x: el opuesto de x',2],['xy','x · y',3],['x^2','x · x (no es 2 · x)',3],['x/2','x : 2, la mitad de x',3]]
       .map(f=>'<tr><td>'+M(f[0])+'</td><td class="l">'+hid(r>=f[2],f[1])+'</td></tr>').join('')+'</table></div>',
   rev:['','',''],cmin:2,cuad:CUAD1,
   nota:'Verificado: cuentas con código. Dónde es fácil equivocarse al explicar: la letra es una cantidad («el número de cajas»), nunca el objeto ni su inicial. −x no significa «número negativo»: si x = −5, −x = 5. Error persistente: x² = 2x (con x = 2 coinciden; probar con x = 3).'},

  {id:'b1-traduce',sub:'1.1',ep:'1.1',parte:1,kick:K11,titulo:'La última operación manda',min:4,solo:1,
   g:['Dos frases casi iguales. Buscad en cada una lo último que se hace.',
      'En la primera, lo último es sumar 7: primero el doble y después se suma.',
      'En la segunda, lo último es el doble, y se dobla toda la suma: hace falta paréntesis.',
      'Comprobamos con x = 3: una da 13 y la otra 20. No son la misma expresión.'],
   cuerpo:r=>'<div class="ud-cards" style="grid-template-columns:repeat(auto-fit,minmax(min(18rem,100%),1fr))">'+
     [['El doble de un número, más siete','2x+7','13','2 · 3 + 7',1],['El doble de la suma de un número y siete','2*(x+7)','20','2 · (3 + 7)',2]]
     .map(c=>'<div class="ud-card"><p class="preg">'+c[0]+'</p><p class="xl">'+hid(r>=c[4],M(c[1]))+'</p><p class="xl">'+hid(r>=3,'Con x = 3: '+c[3]+' = <b>'+c[2]+'</b>')+'</p></div>').join('')+'</div>',
   rev:['','',''],
   nota:'Verificado: cuentas con código. Error persistente: «el doble de la suma» escrito como 2 · x + 7. Remedio: buscar la última operación y comparar las dos frases con un número.'},

  (()=>{const L=[
     {q:'La tercera parte de un número, menos uno',pasos:['Tercera parte: '+M('x/3'),'Menos uno: '+M('x/3-1')],fin:M('x/3-1')},
     {q:M('x')+' entradas de 6 € con 5 € de descuento en total',pasos:['Las entradas: '+M('6x')+' euros','Un solo descuento al final: '+M('6x-5')],fin:M('6x-5')},
     {q:'El cuadrado de la suma de un número y 2',pasos:['La suma: '+M('x+2'),'Lo último, el cuadrado: '+M('(x+2)^2')],fin:M('(x+2)^2')}];
   return{id:'b1-traduce-pr',sub:'1.1',ep:'1.1',parte:1,kick:K11,titulo:'Practica: traduce',min:4,solo:1,ej:L,ejHasta:0,
    g:['Tres frases, una a una. Primero en la pizarrita y luego «Paso ▶».',
       'La regla común: la última operación de la frase es la que manda en la expresión.'],
    cuerpo:(r,st)=>PREG('Escribe la expresión algebraica:')+tarjetas(L,r,st)+(r>=1?BOX('La <b>última</b> operación es la que manda.'):''),
    rev:[''],
    nota:'Verificado: cuentas con código. En b) el descuento es uno solo para todo, por eso no va multiplicado por x. En c) sin paréntesis, x + 2², sale otra cosa. Formativa.'}})(),

  (()=>{const OPT=[['A',M('x/2+8'),false,'divide solo la x'],['B',M('(x+8)/2'),true,'primero la suma, después la mitad'],['C',M('x+4'),false,'divide solo el 8'],['D',M('2*(x+8)'),false,'es el doble, no la mitad']];
   return{id:'b1-bis1',sub:'1.1',ep:'1.1',parte:1,kick:K11,titulo:'Pregunta bisagra',min:2,solo:1,
    g:['Sin hablar. Mostrad la letra con los dedos a la vez. Cuento cuántos hay de cada una antes de pulsar.',
       'Es la B: lo último es la mitad, y es la mitad de toda la suma. Si falla más de un tercio, hacemos otra frase con un número.'],
    cuerpo:r=>PREG('«La mitad de la suma de '+M('x')+' y 8» es…')+opciones(OPT,r),
    rev:[''],
    nota:'Verificado: cuentas con código. A y C reparten la mitad a un solo sumando; D confunde doble con mitad. Formativa: no se registra.'}})(),

  {id:'b1-valor',sub:'1.2',ep:'1.2',parte:1,marca:'1.2.1',kick:K12,titulo:'Valor numérico',min:5,solo:1,
   g:['Valor numérico: cambiar la letra por un número y hacer la cuenta. Primero con x = 5. Intentadlo en la pizarrita.',
      'Sale 69. Ahora el mismo polinomio con x = −5. ¿Qué cambia al sustituir? Pizarrita.',
      'Primero sustituimos, y el número negativo va entre paréntesis las dos veces.',
      'Primero la potencia: (−5) al cuadrado es 25. Después los productos: 75 y, por −2, más 10.',
      'Sale 89.',
      'Al cuaderno: los tres pasos y el ejemplo. Tres minutos.'],
   cuerpo:r=>PREG('¿Cuánto vale '+M('3x^2-2x+4')+' si '+M('x')+' = 5?')+
     (r>=1?LN('Con x = 5: 3 · 5² − 2 · 5 + 4 = 75 − 10 + 4 = <b>69</b>')+PREG('¿Y si '+M('x')+' = −5?'):'')+
     (r>=2?LN('3 · (−5)² − 2 · (−5) + 4'):'')+(r>=3?LN('= 3 · 25 + 10 + 4'):'')+(r>=4?LN('= 75 + 10 + 4 = '+OK('89')):''),
   rev:['','','',''],cmin:3,cuad:CUAD2,
   nota:'Verificado: cuentas con código. Dónde es fácil equivocarse al explicar: sin paréntesis, −5² sería −25; y −2 · (−5) es +10, mejor decirlo con la regla de signos entera. El mismo valor va en todas las x.'},

  (()=>{const L=[
     {q:M('5a-2b')+' con '+M('a')+' = 3, '+M('b')+' = −4',pasos:['5 · 3 − 2 · (−4)','15 + 8'],fin:'23'},
     {q:M('x^2-4x')+' con '+M('x')+' = −3',pasos:['(−3)² − 4 · (−3)','9 + 12'],fin:'21'},
     {q:M('-x^2+5')+' con '+M('x')+' = −2',pasos:['−(−2)² + 5','−4 + 5'],fin:'1'}];
   return{id:'b1-valor-pr',sub:'1.2',ep:'1.2',parte:1,kick:K12,titulo:'Practica: valor numérico',min:4,solo:1,ej:L,ejHasta:0,
    g:['Tres apartados. En cada uno, primero sustituir con paréntesis y después la cuenta.',
       'En el c) el menos de delante no está dentro del cuadrado: primero se eleva y después se cambia el signo.'],
    cuerpo:(r,st)=>PREG('Calcula el valor numérico:')+tarjetas(L,r,st)+(r>=1?BOX('Sustituye siempre <b>con paréntesis</b>.'):''),
    rev:[''],
    nota:'Verificado: cuentas con código. Errores típicos: sustituir sin paréntesis; poner a y b cambiadas; en c), tomar −x² como (−x)². Formativa.'}})(),

  (()=>{const OPT=[['A','16',false,'mete el signo dentro del cuadrado'],['B','−16',true,'primero (−4)² = 16 y delante queda el −'],['C','−8',false,'toma el cuadrado como el doble'],['D','8',false,'hace el doble y cambia el signo']];
   return{id:'b1-bis2',sub:'1.2',ep:'1.2',parte:1,kick:K12,titulo:'Pregunta bisagra',min:2,solo:1,
    g:['Sin hablar. Escribid la letra en la pizarrita y levantadla a la vez.',
       'Es la B: el exponente solo afecta a la x, igual que −3² era −9 en potencias.'],
    cuerpo:r=>PREG('¿Cuánto vale '+M('-x^2')+' si '+M('x')+' = −4?')+opciones(OPT,r),
    rev:[''],
    nota:'Verificado: cuentas con código. Si sale mucho la A, volver a −3² y (−3)² con los dos escritos a la vez. Formativa: no se registra.'}})(),

  {id:'b1-prog',sub:'1.3',ep:'1.3',parte:1,marca:'1.3',kick:K13,titulo:'Un programa de cálculo',min:5,solo:1,ej:PROG,ejHasta:0,
   g:['Un programa de cálculo es una lista de pasos para cualquier número. Primero con 5 y después con x, fila a fila con «Paso ▶». Con x no simplificamos todavía.',
      'Con 5 sale 15, que es el triple. Os dejo la pregunta abierta: ¿pasa con todos los números? Lo resolveremos más adelante.'],
   cuerpo:(r,st)=>PREG('Sigue los pasos:')+tablaProg(r,st)+(r>=1?BOX('¿Da siempre el <b>triple</b>?'):''),
   rev:[''],
   nota:'Verificado: cuentas con código. El punto delicado es «multiplica por 3»: multiplica todo lo anterior, por eso hace falta el paréntesis. 3 · x + 4 sería otro programa. La pregunta queda abierta: se cierra en el epígrafe 5.3. Probar más números no la demuestra.'}
 ]});
})();
