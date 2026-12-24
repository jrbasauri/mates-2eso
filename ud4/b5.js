/* UD4 Mt · Bloque 5 · Operaciones con polinomios (libro pp. 83-84; epígrafes 5.1 a 5.4) — 24/12/2026.
   Parte 1: suma y resta (copia 5.1.1, cmin 3). Parte 2: monomio por polinomio (5.2.1, cmin 2), producto (5.3.1, cmin 3), programa y división.
   Colores: coeficiente azul, parte literal naranja. */
(function(){
'use strict';
const {C,CP}=window.UDH;
const {X,idxU,opciones,tarjetas,caja,area,prog,hid,OK,MU,BOX}=window.UDH.L;
const K={col:1},XC=t=>X(t,K);
const EQ=(...t)=>t.map(x=>XC(x)).join(' = ');
const LN=h=>'<p class="xl" style="margin:.4rem 0">'+h+'</p>';
const FACT=(a,b)=>'<span style="display:inline-block">'+XC(a)+' ·</span> <span style="display:inline-block">'+XC(b)+'</span>';
const PR=h=>'<p class="preg">'+h+'</p>';
const TX=h=>'<p style="font-size:1.45rem;margin:.35rem 0;max-width:36em">'+h+'</p>';
const COP=['5.1.1 Restar polinomios','5.2.1 Monomio por polinomio','5.3.1 Producto de polinomios'];
const K51='5.1 · Suma y resta',K52='5.2 · Monomio por polinomio',K53='5.3 · Producto de polinomios',K54='5.4 · División entre un monomio';

const CUAD1=CP(COP[0],[
    ['Escribe el segundo polinomio <b>entre paréntesis</b>'],
    ['Quita el paréntesis cambiando <b>todos</b> sus signos'],
    ['Reduce los términos semejantes']],
  '<p class="xl">'+XC('4x^3-x+6')+' − ('+XC('3x^2-5x+2')+')</p><p class="xl">= '+XC('4x^3-x+6-3x^2+5x-2')+'</p><p class="xl">= '+XC('4x^3-3x^2+4x+4')+'</p>');
const CUAD2=C(COP[1],[['Regla',[
    'el monomio multiplica a <b>todos</b> los términos',
    'el número de términos <b>no cambia</b>']]],
  '<p class="xl">'+XC('3x*(2x^2-x+5)')+'</p><p class="xl">= '+XC('6x^3-3x^2+15x')+'</p>');
const CUAD3=CP(COP[2],[
    ['<b>Cada</b> término del primero por <b>todos</b> los del segundo'],
    ['Junta los semejantes']],
  '<p class="xl">'+XC('(3x-2)*(x^2-4x+5)')+'</p><p class="xl">= '+XC('3x^3-12x^2+15x-2x^2+8x-10')+'</p><p class="xl">= '+XC('3x^3-14x^2+23x-10')+'</p>');

const P_='4x^3-x+6',Q_='3x^2-5x+2';

UDH.bloque({id:'b5',etq:'Bloque 5 · Operaciones con polinomios',etqCopia:'Al cuaderno',fecha:'pp. 83-84',titulo:'Operaciones con polinomios',
 resumen:'Suma y resta de polinomios, monomio por polinomio, producto de polinomios, cierre del programa de cálculo y división de un polinomio entre un monomio.',
 apartados:[['cuaderno','Cuaderno']],
 subs:{'5.1':'Suma y resta','5.2':'Monomio por polinomio','5.3':'Producto de polinomios','5.4':'División entre un monomio'},
 pantallas:[

  {id:'b5-portada',sub:'portada',ep:'5.1',parte:1,kick:'UD4 · Expresiones algebraicas',titulo:'Bloque 5. Operaciones con polinomios',min:1,
   g:['Página nueva en el cuaderno con el título del bloque. Los deberes van en dos tandas: la primera al acabar la resta y la segunda al acabar el producto. De reserva: pág. 92, act. 74 a) y c), tras la primera; pág. 84, act. 21 d), tras la segunda.'],
   cuerpo:idxU('b5',COP)+MU('En el libro: pp. 83-84.')+'<p class="box"><b>Deberes</b> (libro)<br>Tras la suma y la resta: pág. 83: act. 18 a) y b).<br>Tras el producto: pág. 92: act. 75 a) · pág. 84: act. 21 a) · pág. 83: act. 18 c).</p>',
   nota:'Verificado: cuentas con código. Todo sale de la distributiva: restar, multiplicar y lo que viene después. Libro: pp. 83-84.'},

  {id:'b5-resta-abre',sub:'5.1',ep:'5.1',parte:1,kick:K51,titulo:'Un menos delante de un paréntesis',min:2,solo:1,
   g:['Calculad de dos maneras: primero lo de dentro; después, quitando el paréntesis. Pizarrita.',
      'Primera manera: lo de dentro da menos 3, y 7 menos menos 3 es 10.',
      'Segunda manera: al quitar el paréntesis cambian los tres signos, no solo el primero. También 10.'],
   cuerpo:r=>LN(X('7-(4-9+2)'))+PR('Calcúlalo de <b>dos</b> maneras.')+
     LN(hid(r>=1,'① Dentro primero: '+X('7-(-3)')+' = '+OK('10')))+
     LN(hid(r>=2,'② Quito el paréntesis: '+X('7-4+9-2')+' = '+OK('10'))),
   rev:['',''],
   nota:'Verificado: cuentas con código. Es la misma regla que se usará con polinomios. Error típico: 7 − 4 − 9 + 2, cambiar solo el primer signo; no coincide con el primer camino. Formativa.'},

  {id:'b5-resta',sub:'5.1',ep:'5.1',parte:1,kick:K51,titulo:'Restar polinomios',min:5,solo:1,
   g:['Restamos P menos Q. Lo primero: escribir Q entre paréntesis. ¿Qué pasa al quitarlo? Pizarrita.',
      'El paréntesis se escribe siempre. El menos multiplica a todo lo que hay dentro.',
      'Al quitar el paréntesis cambian todos los signos del segundo: los tres.',
      'Junto los semejantes y ordeno.',
      'Comprobamos con x = 3: P vale 111 y Q vale 14, así que el resultado tiene que valer 97. Si no coincide, hay un error seguro; si coincide, es buena señal, no una demostración.',
      'Al cuaderno: los tres pasos y el ejemplo. Tres minutos.'],
   cuerpo:r=>LN('P = '+XC(P_)+' · Q = '+XC(Q_))+PR('Calcula <b>P − Q</b>')+
     LN(hid(r>=1,XC(P_)+' − ('+XC(Q_)+')'))+
     LN(hid(r>=2,'= '+XC('4x^3-x+6-3x^2+5x-2')))+
     LN(hid(r>=3,'= '+XC('4x^3-3x^2+4x+4')))+
     hid(r>=4,BOX('Con x = 3: P − Q = '+X('111-14')+' = <b>97</b> y el resultado vale '+X('4*3^3-3*3^2+4*3+4')+' = <b>97</b> ✓')),
   rev:['','','',''],cmin:3,cuad:CUAD1,
   nota:'Verificado: cuentas con código. Dónde es fácil equivocarse al explicar: cambian todos los signos del segundo, no solo el primero. No comprobar nunca con x = 1: no detecta errores de exponentes. Error típico: cambiar solo el primer signo. Formativa.'},

  (()=>{const L=[
     {q:'P + Q',pasos:[
       'Sin cambiar signos: '+XC('2x^3+5x^2-2x+5+4x^2-2x+4'),
       'Junto semejantes: '+XC('2x^3+9x^2-4x+9')]},
     {q:'P − Q',pasos:[
       'Con paréntesis: '+XC('2x^3+5x^2-2x+5')+' − ('+XC('4x^2-2x+4')+')',
       'Cambian los tres signos: '+XC('2x^3+5x^2-2x+5-4x^2+2x-4'),
       'Junto semejantes: '+XC('2x^3+x^2+1')]}];
   L[0].fin=XC('2x^3+9x^2-4x+9');L[1].fin=XC('2x^3+x^2+1');
   return{id:'b5-resta-pr',sub:'5.1',ep:'5.1',parte:1,kick:K51,titulo:'Practica: sumar y restar',min:5,solo:1,ej:L,ejHasta:0,
    g:['Primero la suma y después la resta, paso a paso. Pizarrita antes de cada «Paso ▶». En la resta, pedir que escriban el paréntesis.',
       'En la resta las x desaparecen: menos 2x más 2x es cero. No hay que poner 0x.'],
    cuerpo:(r,st)=>PR('P = '+XC('2x^3+5x^2-2x+5')+' · Q = '+XC('4x^2-2x+4'))+tarjetas(L,r,st)+(r>=1?BOX('Al <b>restar</b>, cambian <b>todos</b> los signos del segundo.'):''),
    rev:[''],
    nota:'Verificado: cuentas con código. Dónde es fácil equivocarse al explicar: en la resta los términos en x se anulan. Error típico: cambiar solo el signo de 4x² y dejar −2x y +4. Formativa: no se registra.'}})(),

  (()=>{const OPT=[['A',X('3x-3'),false,'cambia solo el primer signo'],['B',X('3x+3'),true,X('5x-2x+3')],['C',X('7x-3'),false,'quita el paréntesis sin cambiar el 2x'],['D',X('6x'),false,'junta 2x − 3 como si fuera −x']];
   return{id:'b5-bis1',sub:'5.1',ep:'5.1',parte:1,kick:K51,titulo:'Pregunta bisagra',min:2,solo:1,
    g:['Sin hablar: cada uno elige una letra. Si más de un tercio elige A, no se pasa al producto: se repite la resta con el paréntesis escrito.',
       'La respuesta es B. Comprobarlo con x = 3: dentro vale 3, y 15 menos 3 es 12, lo mismo que 3x + 3.'],
    cuerpo:r=>PR('¿Cuánto es '+XC('5x-(2x-3)')+'?')+opciones(OPT,r),
    rev:[''],
    nota:'Verificado: cuentas con código. A es el error más persistente del bloque. Formativa, no se registra.'}})(),

  {id:'b5-area',sub:'5.2',ep:'5.2',parte:2,kick:K52,titulo:'Un rectángulo partido',min:3,solo:1,
   g:['Un rectángulo de altura 3 y base 2x + 5. ¿Cuál es su área? Pizarrita.',
      'El primer trozo mide 3 de alto y 2x de ancho: 6x.',
      'El segundo, 3 por 5: 15. El área entera es la suma. El 3 ha multiplicado a los dos.'],
   cuerpo:r=>PR('Área de un rectángulo de altura <b>3</b> y base '+XC('2x+5'))+
     '<div style="max-width:34rem">'+area(['2x','5'],['3'],{vis:r>=2?2:r})+'</div>'+
     LN(hid(r>=2,XC('3*(2x+5)')+' = '+XC('6x+15'))),
   rev:['',''],
   nota:'Verificado: cuentas con código. El dibujo da sentido a la distributiva. Error típico: 3 · (2x + 5) = 6x + 5, multiplicar solo el primero. Formativa.'},

  {id:'b5-mono',sub:'5.2',ep:'5.2',parte:2,kick:K52,titulo:'Monomio por polinomio',min:4,solo:1,
   g:['¿Cuántos términos tendrá el resultado? Pizarrita antes de multiplicar.',
      'El 3x multiplica a cada término, uno a uno. Coeficientes por coeficientes y exponentes sumados.',
      'Tres términos dentro, tres en el resultado.',
      'Al cuaderno: la regla y el ejemplo. Dos minutos.'],
   cuerpo:r=>LN(XC('3x*(2x^2-x+5)'))+PR('Multiplica.')+
     LN(hid(r>=1,XC('3x*2x^2')+' = '+XC('6x^3')+' &nbsp; '+XC('3x*(-x)')+' = '+XC('-3x^2')+' &nbsp; '+XC('3x*5')+' = '+XC('15x')))+
     LN(hid(r>=2,'= '+OK(X('6x^3-3x^2+15x')))),
   rev:['',''],cmin:2,cuad:CUAD2,
   nota:'Verificado: cuentas con código. Dónde es fácil equivocarse al explicar: el signo de cada término va con él; contar los términos antes y después. Error típico: multiplicar solo el primero. Formativa.'},

  (()=>{const L=[
     {q:XC('4*(3x-2)'),fin:XC('12x-8'),pasos:[XC('4*3x')+' = '+XC('12x'),XC('4*(-2)')+' = '+XC('-8')]},
     {q:XC('-x*(x^2-6)'),fin:XC('-x^3+6x'),pasos:[XC('-x*x^2')+' = '+XC('-x^3'),XC('-x*(-6)')+' = '+XC('6x')]},
     {q:XC('-2a*(a^2-4ab+1)'),fin:XC('-2a^3+8a^2b-2a'),pasos:[XC('-2a*a^2')+' = '+XC('-2a^3'),XC('-2a*(-4ab)')+' = '+XC('8a^2b'),XC('-2a*1')+' = '+XC('-2a')]}];
   return{id:'b5-mono-pr',sub:'5.2',ep:'5.2',parte:2,kick:K52,titulo:'Practica: monomio por polinomio',min:4,solo:1,ej:L,ejHasta:0,
    g:['Tres apartados, paso a paso. Antes de cada uno: ¿cuántos términos saldrán? Con el monomio negativo, cuidado con los signos.',
       'El signo del monomio multiplica a todos.'],
    cuerpo:(r,st)=>PR('Multiplica:')+tarjetas(L,r,st)+(r>=1?BOX('Mismo número de términos antes y después.'):''),
    rev:[''],
    nota:'Verificado: cuentas con código. Dónde es fácil equivocarse al explicar: menos por menos en el segundo término de b) y c); en c), a por ab es a²b. Error típico: perder el término que sale de multiplicar por 1. Formativa: no se registra.'}})(),

  {id:'b5-prod',sub:'5.3',ep:'5.3',parte:2,kick:K53,titulo:'Producto de polinomios',min:5,solo:1,
   g:['Cada término del primero multiplica a todos los del segundo. ¿Cuántos productos habrá? Pizarrita. Con términos negativos esto ya no es un área de verdad: es una tabla para ordenar.',
      'Primera fila: el 3x por los tres.',
      'Segunda fila: el menos 2 por los tres. Seis productos, dos por tres.',
      'Los semejantes caen en diagonal.',
      'Sumo las diagonales. El grado del resultado es la suma de los grados: 1 más 2.',
      'Al cuaderno: los dos pasos y el ejemplo. Tres minutos.'],
   cuerpo:r=>PR(XC('(3x-2)*(x^2-4x+5)'))+
     caja(['3x','-2'],['x^2','-4x','5'],{vis:r<1?0:r<2?3:6,diag:r>=3?1:0,col:r<3?1:0})+
     LN(hid(r>=4,'= '+XC('3x^3-14x^2+23x-10')))+
     MU('Con términos negativos ya no es un área: es una tabla que ordena.'),
   rev:['','','',''],cmin:3,cuad:CUAD3,
   nota:'Verificado: cuentas con código. Control: antes de reducir hay (términos del primero) × (términos del segundo) productos. Dónde es fácil equivocarse al explicar: el signo de −2 y de −4x viaja con el término. Error típico: multiplicar solo primero con primero y último con último. Formativa.'},

  (()=>{const L=[
     {q:FACT('(x+2)','(x+6)'),fin:XC('x^2+8x+12'),pasos:['La x por todos: '+XC('x^2+6x'),'El 2 por todos: '+XC('2x+12'),'Junto semejantes: '+XC('x^2+8x+12')]},
     {q:FACT('(2x-5)','(x^2+3x+6)'),fin:XC('2x^3+x^2-3x-30'),pasos:['El 2x por todos: '+XC('2x^3+6x^2+12x'),'El −5 por todos: '+XC('-5x^2-15x-30'),'Junto semejantes: '+XC('2x^3+x^2-3x-30')]}];
   return{id:'b5-prod-pr',sub:'5.3',ep:'5.3',parte:2,kick:K53,titulo:'Practica: producto',min:7,solo:1,ej:L,ejHasta:0,
    g:['Dos apartados. Cada fila de productos en una línea, semejantes debajo de semejantes. Pizarrita o cuaderno antes de cada «Paso ▶».',
       'Comprobar el b) con x = 3: 1 por 24 es 24, y el resultado vale lo mismo.'],
    cuerpo:(r,st)=>PR('Multiplica y reduce:')+tarjetas(L,r,st)+(r>=1?BOX('Antes de reducir: 2 × 2 = 4 productos en a) y 2 × 3 = 6 en b).'):''),
    rev:[''],
    nota:'Verificado: cuentas con código. Dónde es fácil equivocarse al explicar: en b), los tres productos del −5 salen negativos. Error típico: olvidar productos; contar cuántos tiene que haber. Formativa: no se registra.'}})(),

  (()=>{const OPT=[['A',X('x^2+12'),false,'solo primero con primero y último con último'],['B',X('x^2+7x+12'),true,'cuatro productos y se juntan las x'],['C',X('2x+7'),false,'suma en lugar de multiplicar'],['D',X('x^2+7x+7'),false,'al final suma 3 + 4 en vez de 3 · 4']];
   return{id:'b5-bis2',sub:'5.3',ep:'5.3',parte:2,kick:K53,titulo:'Pregunta bisagra',min:2,solo:1,
    g:['Sin hablar: cada uno elige una letra. Contar cuántos hay de cada una antes de pulsar.',
       'La respuesta es B. Con x = 3: 6 por 7 es 42. Probad la A: da 21.'],
    cuerpo:r=>PR('¿Cuánto es '+XC('(x+3)*(x+4)')+'?')+opciones(OPT,r),
    rev:[''],
    nota:'Verificado: cuentas con código. A anticipa el error de las igualdades notables. Formativa, no se registra.'}})(),

  {id:'b5-prog',sub:'5.3',ep:'5.3',parte:2,kick:K53,titulo:'¿Da siempre el triple?',min:4,solo:1,
   g:['Volvemos al programa del principio de la unidad: piensa un número, súmale 4, multiplica por 3 y réstale 12. Con 5 salió 15. Quedó una pregunta abierta: ¿da siempre el triple? Ahora ya podéis contestarla.',
      'Multiplicamos el 3 por los dos términos del paréntesis.',
      'El 12 y el menos 12 se anulan.',
      'Queda 3x: el triple del número pensado, sea cual sea. Probar con un número solo da pistas; simplificar lo demuestra.'],
   cuerpo:r=>prog([['Piensa un número','5','x'],['Súmale 4','9','x+4'],['Multiplica por 3','27','3*(x+4)'],['Réstale 12','15','3*(x+4)-12']],['Con 5','Con x'],{col:1})+
     LN(hid(r>=1,XC('3*(x+4)-12')+' = '+XC('3x+12-12')))+
     LN(hid(r>=2,'= '+OK(X('3x'))))+
     hid(r>=3,BOX('Siempre sale el <b>triple</b> del número pensado.')),
   rev:['','',''],
   nota:'Verificado: cuentas con código. Cierra la pregunta del epígrafe 1.3. Dónde es fácil equivocarse al explicar: probar con muchos números no demuestra nada; la simplificación vale para todos. Error típico: 3 · (x + 4) = 3x + 4. Formativa.'},

  {id:'b5-div',sub:'5.4',ep:'5.4',parte:2,kick:K54,titulo:'Dividir entre un monomio',min:3,solo:1,
   g:['Se divide cada término entre el monomio. ¿Cuántos términos tendrá el resultado?',
      'Tres divisiones: en cada una, los coeficientes se dividen y los exponentes se restan. La última es 4x entre 4x.',
      'El último término da 1, no desaparece. Se puede comprobar multiplicando el resultado por 4x.'],
   cuerpo:r=>LN(XC('(12x^4-8x^3+4x)')+' : ('+XC('4x')+')')+PR('Divide <b>cada</b> término.')+
     LN(hid(r>=1,XC('12x^4')+' : '+XC('4x')+' = '+XC('3x^3')+' &nbsp; '+XC('-8x^3')+' : '+XC('4x')+' = '+XC('-2x^2')+' &nbsp; '+XC('4x')+' : '+XC('4x')+' = '+XC('1')))+
     LN(hid(r>=2,'= '+OK(X('3x^3-2x^2+1')))),
   rev:['',''],
   nota:'Verificado: cuentas con código. Peso mínimo en la unidad: un solo ejemplo. Dónde es fácil equivocarse al explicar: el último término da 1. Error típico: dividir solo el primer término, o borrar el último. Formativa.'}
 ]});
})();
