/* UD4 Mt · Bloque 5b · Factor común (libro pp. 84-85; antes, la división entre un monomio, 5.4) — 24/12/2026. Canon v2.2 y anexo v6.
   Copias: 5.4.1 (cmin 2) y 5.5.1 (cmin 3). Colores: coeficiente azul, parte literal naranja. */
(function(){
'use strict';
const {CP}=window.UDH;
const {X,idxU,opciones,area,tarjetas,hid,col,OK,NO,MU,BOX}=window.UDH.L;
const C_=t=>X(t,{col:1});
const LN=(h,s)=>'<p class="xl" style="margin:.35rem 0'+(s?';font-size:'+s:'')+'">'+h+'</p>';
const TX=h=>'<p style="font-size:1.45rem;margin:.35rem 0;max-width:36em">'+h+'</p>';
const COP=['5.4.1 Dividir entre un monomio','5.5.1 Sacar factor común'];
const K='5.5 Factor común',K54='5.4 División entre un monomio';

const CUAD0=CP(COP[0],[
  ['Divide <b>cada término</b> entre el monomio.'],
  ['En cada división: los coeficientes se <b>dividen</b> y los exponentes se <b>restan</b>.'],
  ['<b>Comprueba</b> multiplicando: tantos términos como al principio.']],
  '<p class="xl">('+C_('12x^4-8x^3+4x')+') : ('+C_('4x')+') = '+C_('3x^3-2x^2+1')+'</p>');

const CUAD=CP(COP[1],[
  ['<b>Número</b>: el mayor que divide a todos los coeficientes.'],
  ['<b>Letras</b>: las que están en todos, con el <b>menor</b> exponente.'],
  ['Escribe factor común · (cada término dividido entre él).'],
  ['<b>Comprueba</b> multiplicando: tantos términos dentro como al principio.']],
  '<p class="xl">'+C_('12x^4-18x^3+6x^2')+' = '+C_('6x^2*(2x^2-3x+1)')+'</p>');

const DIV=(a,b)=>'<span style="white-space:nowrap">('+X(a)+')</span> : <span style="white-space:nowrap">('+X(b)+')</span>';
const PR0=[
  {q:DIV('15x^3+10x^2-5x','5x'),fin:X('3x^2+2x-1'),pasos:[X('15x^3')+' : '+X('5x')+' = '+X('3x^2'),X('10x^2')+' : '+X('5x')+' = '+X('2x'),X('-5x')+' : '+X('5x')+' = −1','= '+X('3x^2+2x-1')+' '+OK('✓')]},
  {q:DIV('18x^5-12x^3','6x^2'),fin:X('3x^3-2x'),pasos:[X('18x^5')+' : '+X('6x^2')+' = '+X('3x^3'),X('-12x^3')+' : '+X('6x^2')+' = '+X('-2x'),'= '+X('3x^3-2x')+' '+OK('✓')]}];

const PR=[
  {q:X('20x^3-12x^2-4x'),fin:X('4x*(5x^2-3x-1)'),pasos:['Número: <b>4</b>; letra: '+C_('x'),X('4x*(5x^2-3x-1)'),'Compruebo: '+X('20x^3-12x^2-4x')+' '+OK('✓')]},
  {q:X('15a^3b-10ab^2'),fin:X('5ab*(3a^2-2b)'),pasos:['Número: <b>5</b>; letras: '+C_('a')+' y '+C_('b'),X('5ab*(3a^2-2b)'),'Compruebo: '+X('15a^3b-10ab^2')+' '+OK('✓')]},
  {q:X('5x^2+9y'),fin:'no hay',pasos:['Número: 5 y 9 solo comparten el <b>1</b>','Letras: no hay ninguna en los dos','No hay factor común: <b>se queda así</b>']}];

const OPT=[
  ['A',X('3*(2x^2+x)'),false,'Incompleto: dentro queda x en los dos.'],
  ['B',X('3x*(2x)'),false,'Falta el 1: había dos términos.'],
  ['C',X('3x*(2x+1)'),true,'Multiplicando sale 6x² + 3x.'],
  ['D',X('6x*(x+3)'),false,'Multiplicando sale 6x² + 18x.']];

/* el resultado, entero en su línea */
PR.concat(PR0).forEach(it=>{it.fin='<span style="white-space:nowrap">'+it.fin+'</span>'});

window.UDH.bloque({id:'b5b',etq:'Bloque 5b: Factor común',etqCopia:'Al cuaderno',fecha:'pp. 84-85',titulo:'Factor común',
 resumen:'Factor común: la distributiva al revés, mayor número y menor exponente, el 1 que queda dentro y comprobación multiplicando.',
 apartados:[['cuaderno','Cuaderno']],
 subs:{'5.4':'División entre un monomio','5.5':'Factor común'},
 pantallas:[
  {id:'b5b-portada',sub:'portada',ep:'5.5',parte:1,kick:'UD4: Expresiones algebraicas',titulo:'Bloque 5b. Factor común',min:1,
   g:['Página nueva en el cuaderno con el título del bloque. Los deberes, anotados ahora en la agenda. Primero una división entre un monomio: es el paso que usa el factor común.'],
   cuerpo:idxU('b5b',COP)+MU('En el libro: pp. 84-85.')+
     '<p class="box"><b>Deberes</b> (libro): pág. 85, 24 (a, c, g) y 25 (b, c); pág. 92, 79 d).</p>',
   nota:'Verificado: cuentas con código. De reserva: pág. 85, 26 (a, b). En la 92, 79 a) y b) no sirven: son semejantes y se suman.'},

  {id:'b5-div',sub:'5.4',ep:'5.4',parte:1,kick:K54,titulo:'Dividir entre un monomio',min:3,solo:1,
   g:['Se divide cada término entre el monomio. ¿Cuántos términos tendrá el resultado?',
      'Tres divisiones: en cada una, los coeficientes se dividen y los exponentes se restan. La última es 4x entre 4x.',
      'El último término da 1, no desaparece. Se puede comprobar multiplicando el resultado por 4x.',
      'Al cuaderno: los tres pasos y el ejemplo. Dos minutos.'],
   cuerpo:r=>LN(C_('(12x^4-8x^3+4x)')+' : ('+C_('4x')+')')+'<p class="preg">Divide <b>cada</b> término.</p>'+
     LN(hid(r>=1,C_('12x^4')+' : '+C_('4x')+' = '+C_('3x^3')+' &nbsp; '+C_('-8x^3')+' : '+C_('4x')+' = '+C_('-2x^2')+' &nbsp; '+C_('4x')+' : '+C_('4x')+' = '+C_('1')))+
     LN(hid(r>=2,'= '+OK(X('3x^3-2x^2+1')))),
   rev:['',''],cmin:2,cuad:CUAD0,
   nota:'Verificado: cuentas con código. Peso pequeño en la unidad: un ejemplo, la copia y dos ejercicios. Dónde es fácil equivocarse al explicar: el último término da 1. Error típico: dividir solo el primer término, o borrar el último. Formativa.'},

  {id:'b5-div-pr',sub:'5.4',ep:'5.4',parte:1,kick:K54,titulo:'Practica: dividir entre un monomio',min:3,solo:1,ej:PR0,ejHasta:0,
   g:['Dos apartados, uno a uno con «Paso ▶». Pizarrita antes de cada paso. En el primero, ¿cuánto da el último término?',
      'Mismo número de términos antes y después. Comprobar uno de los dos multiplicando.'],
   cuerpo:(r,st)=>'<p class="preg">Divide cada término:</p>'+tarjetas(PR0,r,st)+(r>=1?BOX('Mismo número de términos antes y después.'):''),
   rev:[''],
   nota:'Verificado: cuentas con código. Dónde es fácil equivocarse al explicar: en a), −5x entre 5x es −1, no 0. Error típico: perder ese término, o dividir los exponentes en lugar de restarlos. Formativa: no se registra.'},

  {id:'b5b-abre',sub:'5.5',ep:'5.5',parte:1,marca:'5.5',kick:K,titulo:'La distributiva al revés',min:3,solo:1,
   g:['Sin calculadora y sin hacer las dos multiplicaciones: ¿cuánto es? Pizarrita.',
      'Los dos sumandos repiten el 8: se suman antes 37 y 63 y se multiplica una sola vez.',
      'Ahora con letras: dos rectángulos de altura 3, pegados. ¿Qué área tiene cada uno?',
      'El área total se puede escribir como suma de dos piezas.',
      'O como un solo rectángulo: altura 3 y base 2x + 5. Es la distributiva leída de derecha a izquierda.'],
   cuerpo:r=>'<p class="preg">'+(r<2?'¿Cuánto es '+X('37*8+63*8')+'?':'¿Cuál es el <b>área total</b>?')+'</p>'+
     (r===1?LN(X('37*8+63*8')+' = '+X('100*8')+' = '+OK('800')):'')+
     (r>=2?'<div style="max-width:min(40rem,62vh)">'+area(['2x','5'],['3'],{vis:r>=3?2:0})+'</div>':'')+
     (r>=3?LN(X('6x+15')+hid(r>=4,' = '+OK(X('3*(2x+5)')))):''),
   rev:['','','',''],
   nota:'Verificado: cuentas con código. Sacar factor común es pasar de suma a producto. Sirve después para resolver ecuaciones como 4x² − 16x = 0 y para calcular más rápido: decirlo ya.'},

  {id:'b5b-regla',sub:'5.5',ep:'5.5',parte:1,marca:'5.5.1',kick:K,titulo:'Sacar factor común',min:6,solo:1,
   g:['¿Qué tienen en común los tres términos? Primero los números, después las letras.',
      'Número: el mayor que divide a 12, 18 y 6. Se prueba con los divisores del menor: el 6 vale.',
      'Letras: x está en los tres. Se coge con el menor exponente, x²; con x³ no se podría dividir el tercero.',
      'Dentro va cada término dividido entre 6x². El tercero dividido entre sí mismo es 1.',
      '«Había tres términos y tiene que seguir habiendo tres.» Comprobar: multiplicar y que salga lo de antes.',
      'Al cuaderno: los cuatro pasos y el ejemplo. Tres minutos.'],
   cuerpo:r=>LN(C_('12x^4-18x^3+6x^2'),'2.1rem')+
     '<p class="preg">¿Qué se puede sacar de los <b>tres</b>?</p>'+
     (r>=1?TX('<b>Número</b>: el mayor que divide a 12, 18 y 6 → '+col('coef','6')):'')+
     (r>=2?TX('<b>Letra</b>: la común, con el menor exponente → '+C_('x^2')):'')+
     (r>=3?LN(C_('12x^4-18x^3+6x^2')+' = '+C_('6x^2*(2x^2-3x+1)')):'')+
     (r>=4?BOX('Había <b>tres</b> términos y dentro sigue habiendo <b>tres</b>: queda un <b>1</b>.'):''),
   rev:['','','',''],cmin:3,cuad:CUAD,
   nota:'Verificado: cuentas con código. Dónde es fácil equivocarse al explicar: olvidar el 1. «Factor común» y «mayor factor común» no son lo mismo: aquí se pide el mayor. Error típico: 6x³ + 9x² + 3x = 3x · (2x² + 3x).'},

  {id:'b5b-pr',sub:'5.5',ep:'5.5',parte:1,kick:K,titulo:'Practica: saca factor común',min:7,solo:1,ej:PR,ejHasta:0,
   g:['Tres apartados, uno a uno con «Paso ▶». Pizarrita antes de cada paso. El último no tiene factor común: es una respuesta válida.',
      'Todos comprobados multiplicando. En el segundo, la a y la b están en los dos términos.'],
   cuerpo:(r,st)=>'<p class="preg">Saca factor común y comprueba multiplicando:</p>'+tarjetas(PR,r,st),
   rev:[''],
   nota:'Verificado: cuentas con código. En −8x³ + 12x valen 4x · (−2x² + 3) y −4x · (2x² − 3). Error típico: dejar 5xy o inventar un factor en 5x² + 9y. Formativa.'},

  {id:'b5b-incompleto',sub:'5.5',ep:'5.5',parte:1,kick:K,titulo:'¿Está terminado?',min:3,solo:1,
   g:['¿Está bien? Pizarrita: sí, no, o «falta algo».',
      'Es correcto: multiplicando sale lo de antes. Pero dentro queda 3x² en los dos términos.',
      'Sacando todo: 6x³ · (2x − 3). Pregunta que sirve siempre: «¿dentro queda algo común?»'],
   cuerpo:r=>LN(X('12x^4-18x^3')+' = '+X('2x*(6x^3-9x^2)'),'2rem')+
     '<p class="preg">¿Está <b>terminado</b>?</p>'+
     (r>=1?TX(OK('Es correcto')+', pero '+NO('incompleto')+': ¿dentro queda algo común?'):'')+
     (r>=2?LN(X('12x^4-18x^3')+' = '+OK(X('6x^3*(2x-3)'))):''),
   rev:['',''],
   nota:'Verificado: cuentas con código. Error típico: factor común incompleto. Remedio: preguntar siempre qué queda común dentro del paréntesis.'},

  {id:'b5b-bis',sub:'5.5',ep:'5.5',parte:1,kick:K,titulo:'Pregunta bisagra',min:2,solo:1,
   g:['Sin hablar. Cada uno elige una letra; mostrar a la vez. Contar cuántos hay de cada una antes de pulsar.',
      'La respuesta es C. A: factor incompleto. B: ha perdido el 1. D: no ha comprobado multiplicando. Si falla más de un tercio, repetir el paso de «qué queda dentro».'],
   cuerpo:r=>'<p class="preg">Saca factor común, <b>terminado</b>: '+X('6x^2+3x')+'</p>'+opciones(OPT,r),
   rev:[''],
   nota:'Verificado: cuentas con código. Cada distractor es un error: factor incompleto, olvidar el 1, no comprobar. Formativa, no se registra.'}
 ]});
})();
