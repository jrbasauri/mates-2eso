/* UD4 Mt · Bloque 6b · Reconocer el patrón (libro pp. 87 y 89) — 24/12/2026. Canon v2.2 y anexo v6.
   Copias: 6.4.1 (cmin 3) + 6.4.2 (cmin 2) = 5 min. Colores: a morado, b cian. */
(function(){
'use strict';
const {C,CP}=window.UDH;
const {X,idxU,opciones,tarjetas,hid,col,OK,NO,MU,BOX}=window.UDH.L;
const A=h=>col('a',h),B=h=>col('b',h);
const LN=(h,s)=>'<p class="xl" style="margin:.3rem 0'+(s?';font-size:'+s:'')+'">'+h+'</p>';
const TX=h=>'<p style="font-size:1.45rem;margin:.3rem 0;max-width:36em">'+h+'</p>';
const COP=['6.4.1 ¿Es un cuadrado perfecto?','6.4.2 ¿Es suma por diferencia?'];
const K='6.4 Reconocer el patrón';

const CUAD1=CP(COP[0],[
  ['Busca <b>dos cuadrados</b> con signo +: '+A('a²')+' y '+B('b²')+'.'],
  ['Calcula <b>2 · '+A('a')+' · '+B('b')+'</b>.'],
  ['Compara con el otro término: con + es ('+A('a')+' + '+B('b')+')², con − es ('+A('a')+' − '+B('b')+')².'],
  ['Si no coincide, <b>no es</b> un cuadrado perfecto.']],
  '<p class="xl">'+X('64x^2+48x+9')+' = '+X('(8x+3)^2')+'</p><p class="xl">'+X('9x^2+15x+25')+': no, 30x ≠ 15x</p>');
const CUAD2=C(COP[1],[['Dos términos',[
    '¿es una <b>resta</b>?',
    '¿los dos son <b>cuadrados</b>?',
    A('a²')+' − '+B('b²')+' = ('+A('a')+' + '+B('b')+') · ('+A('a')+' − '+B('b')+')']]],
  '<p class="xl">'+X('49x^2-4')+' = '+X('(7x+2)*(7x-2)')+'</p><p class="xl">'+X('x^2+36')+': no (es suma)</p>');

const PR1=[
  {q:X('16x^2-72x+81'),fin:X('(4x-9)^2'),pasos:['Cuadrados: '+X('(4x)^2')+' y '+X('9^2'),X('2*4x*9')+' = 72x, con −',X('(4x-9)^2')]},
  {q:X('16x^2+12x+9'),fin:'ninguno',pasos:['Cuadrados: '+X('(4x)^2')+' y '+X('3^2'),X('2*4x*3')+' = 24x ≠ 12x','<b>Ninguno</b>: haría falta 24x']},
  {q:X('x^2-18x+81'),fin:X('(x-9)^2'),pasos:['Cuadrados: '+X('x^2')+' y '+X('9^2'),X('2*x*9')+' = 18x, con −',X('(x-9)^2')]}];
const PR2=[
  {q:X('9x^2-64'),fin:X('(3x+8)*(3x-8)'),pasos:['Resta de '+X('(3x)^2')+' y '+X('8^2'),'<b>Suma por diferencia</b>']},
  {q:X('25x^2+81'),fin:'ninguno',pasos:['Es una <b>suma</b> de cuadrados','<b>Ninguno</b>, con los números que manejamos']},
  {q:X('25x^2+45x+81'),fin:'ninguno',pasos:[X('2*5x*9')+' = 90x ≠ 45x','<b>Ninguno</b>']},
  {q:X('25x^2-60x+36'),fin:X('(5x-6)^2'),pasos:[X('2*5x*6')+' = 60x, con −','<b>Cuadrado de una diferencia</b>']}];

const PR0=[['(x+8)^2','x^2+2*x*8+8^2','x^2+16x+64'],['(x-10)^2','x^2-2*x*10+10^2','x^2-20x+100'],['(6x+5)*(6x-5)','(6x)^2-5^2','36x^2-25']]
  .map(f=>({q:X(f[0]),fin:'<span style="white-space:nowrap">'+X(f[2])+'</span>',pasos:[X(f[1]),X(f[2])]}));

const OPT=[['A',X('(2x+5)^2'),false,'Tendría que ser 20x, no 10x.'],['B','ninguno de ellos',true,'2 · 2x · 5 = 20x ≠ 10x.'],['C',X('(2x-5)^2'),false,'El del medio sería −20x.'],['D',X('(2x+5)*(2x-5)'),false,'Eso da 4x² − 25, con dos términos.']];

/* el resultado, entero en su línea */
PR1.forEach(it=>{it.fin='<span style="white-space:nowrap">'+it.fin+'</span>'});
PR2.forEach(it=>{it.fin='<span style="white-space:nowrap">'+it.fin+'</span>'});

window.UDH.bloque({id:'b6b',etq:'Bloque 6b: Reconocer el patrón',etqCopia:'Al cuaderno',fecha:'pp. 87 y 89',titulo:'Reconocer el patrón',
 resumen:'Reconocer un cuadrado perfecto comprobando el doble producto y una resta de cuadrados como suma por diferencia; casos que no son ninguna.',
 apartados:[['cuaderno','Cuaderno']],
 subs:{'6.4':'Reconocer el patrón'},
 pantallas:[
  {id:'b6b-portada',sub:'portada',ep:'6.4',parte:1,kick:'UD4: Expresiones algebraicas',titulo:'Bloque 6b. Reconocer el patrón',min:1,
   g:['Página nueva en el cuaderno. Ahora las igualdades notables, al revés.'],
   cuerpo:idxU('b6b',COP)+MU('En el libro: pp. 87 y 89.')+
     '<p class="box"><b>Deberes</b> (libro): pág. 87, 33 (a, b) y 31 d); pág. 89, 38 (a, b, d).</p>',
   nota:'Verificado: cuentas con código. De reserva: pág. 87, 32 y pág. 89, 43. En la pág. 89, 40 d) tiene una errata: no usar sin corregir.'},

  {id:'b6b-recuerdo',sub:'6.4',ep:'6.4',parte:1,kick:K,titulo:'Antes de empezar: recuerda',min:3,solo:1,ej:PR0,ejHasta:0,
   g:['Sin mirar el cuaderno. Desarrollad las tres en la pizarrita y destapamos una a una con «Paso ▶». Hoy haremos el camino contrario, así que esto tiene que salir solo.',
      'Si alguna falla, decid cuál de las tres igualdades era antes de seguir.'],
   cuerpo:(r,st)=>'<p class="preg">Desarrolla de memoria:</p>'+tarjetas(PR0,r,st),
   rev:[''],
   nota:'Verificado: cuentas con código. Recuerdo del bloque 6, sin registrar. Errores típicos: olvidar el doble producto; (6x)² = 6x².'},

  {id:'b6b-abre',sub:'6.4',ep:'6.4',parte:1,kick:K,titulo:'¿De qué cuadrado sale?',min:3,solo:1,
   g:['Al revés: nos dan el resultado. ¿Qué había antes de elevar al cuadrado? Pizarrita.',
      'Los extremos son cuadrados: de x y de 7.',
      'Y el del medio tiene que ser el doble producto: 14x. Cuadra.',
      'Era (x + 7)². Se comprueba desarrollando.'],
   cuerpo:r=>LN(X('x^2+14x+49'),'2.4rem')+'<p class="preg">¿De qué <b>cuadrado</b> sale?</p>'+
     (r>=1?TX('Cuadrados: '+X('x^2')+' y '+X('7^2')):'')+
     (r>=2?TX('El del medio: '+X('2*x*7')+' = 14x '+OK('✓')):'')+
     (r>=3?LN(X('x^2+14x+49')+' = '+OK(X('(x+7)^2'))):''),
   rev:['','',''],
   nota:'Verificado: cuentas con código. Sacar la igualdad al revés es lo que pide factorizar. El libro (p. 87) toma el término de mayor y el de menor grado: falla con dos letras; mejor «busca los dos cuadrados».'},

  {id:'b6b-tres',sub:'6.4',ep:'6.4',parte:1,kick:K,titulo:'Tres términos',min:6,solo:1,
   g:['Tres términos. Primer paso: ¿qué dos son cuadrados?',
      '(8x)² y 3².',
      'Doble producto: 48x. Coincide.',
      'Es (8x + 3)².',
      'Otro que parece igual. Pizarrita: ¿es un cuadrado? ¿De cuál?',
      '(3x)² y 5²: el doble producto sería 30x.',
      'Hay 15x: no es un cuadrado perfecto. El del medio es el que manda.',
      'Al cuaderno: los cuatro pasos y los dos ejemplos. Tres minutos.'],
   cuerpo:r=>'<p class="preg">¿Es un <b>cuadrado perfecto</b>?</p>'+
     LN(X('64x^2+48x+9')+(r>=3?' = '+OK(X('(8x+3)^2')):''),'2rem')+
     (r>=1?TX('Cuadrados: '+A(X('(8x)^2'))+' y '+B(X('3^2'))+hid(r>=2,'; '+X('2*8x*3')+' = 48x '+OK('✓'))):'')+
     (r>=4?LN(X('9x^2+15x+25')+(r>=6?' → '+NO('no lo es'):''),'2rem'):'')+
     (r>=5?TX('Cuadrados: '+A(X('(3x)^2'))+' y '+B(X('5^2'))+'; '+X('2*3x*5')+' = 30x ≠ 15x'):'')+
     (r>=6?BOX('Que los extremos sean cuadrados <b>no basta</b>.'):''),
   rev:['','','','','',''],cmin:3,cuad:CUAD1,
   nota:'Verificado: cuentas con código. Error típico: 9x² + 15x + 25 = (3x + 5)². Dónde es fácil equivocarse al explicar: aprobar el patrón mirando solo los extremos.'},

  {id:'b6b-tres-pr',sub:'6.4',ep:'6.4',parte:1,kick:K,titulo:'Practica: ¿cuadrado perfecto?',min:6,solo:1,ej:PR1,ejHasta:0,
   g:['Tres apartados. Uno de ellos no es un cuadrado.',
      'Comprobar desarrollando al menos uno.'],
   cuerpo:(r,st)=>'<p class="preg">Escríbelo como cuadrado, o di que no lo es:</p>'+tarjetas(PR1,r,st),
   rev:[''],
   nota:'Verificado: cuentas con código. El signo del término del medio decide entre suma y diferencia. Formativa.'},

  {id:'b6b-dos',sub:'6.4',ep:'6.4',parte:1,kick:K,titulo:'Dos términos',min:4,solo:1,
   g:['Con dos términos solo puede ser suma por diferencia. ¿Es una resta? ¿Son cuadrados?',
      '(7x)² menos 2².',
      'x² + 36 es una suma: no.',
      '5x² − 9: 5 no es un cuadrado. «Con los números que manejamos, no».',
      'Al cuaderno: las dos preguntas. Dos minutos.'],
   cuerpo:r=>'<p class="preg">¿Es una <b>resta de cuadrados</b>?</p>'+
     LN(X('49x^2-4')+(r>=1?' = '+OK(X('(7x+2)*(7x-2)')):''),'2rem')+
     LN(X('x^2+36')+(r>=2?' → '+NO('no')+': es una suma':''),'2rem')+
     LN(X('5x^2-9')+(r>=3?' → '+NO('no')+': 5 no es cuadrado':''),'2rem'),
   rev:['','',''],cmin:2,cuad:CUAD2,
   nota:'Verificado: cuentas con código. No decir «es imposible»: con raíces sí se podría. Si hay factor común, primero se saca (ampliación).'},

  {id:'b6b-clasifica',sub:'6.4',ep:'6.4',parte:1,kick:K,titulo:'¿Cuál es, o ninguna?',min:7,solo:1,ej:PR2,ejHasta:0,
   g:['Cuatro casos mezclados. Para cada uno: nombre y motivo, no solo el resultado.',
      'Dos son una igualdad notable y dos no.'],
   cuerpo:(r,st)=>'<p class="preg">Di cuál es, o ninguna, y <b>por qué</b>:</p>'+tarjetas(PR2,r,st),
   rev:[''],
   nota:'Verificado: cuentas con código. Sin el motivo, el ejercicio no dice si han mirado el doble producto. Formativa.'},

  {id:'b6b-bis',sub:'6.4',ep:'6.4',parte:1,kick:K,titulo:'Pregunta bisagra',min:2,solo:1,
   g:['Sin hablar. Elegir letra y mostrar a la vez.',
      'La respuesta es B. A y C: no han comprobado el doble producto. D: confunde con suma por diferencia. Si falla más de un tercio, repetir los cuatro pasos.'],
   cuerpo:r=>'<p class="preg">'+X('4x^2+10x+25')+' es igual a…</p>'+opciones(OPT,r),
   rev:[''],
   nota:'Verificado: cuentas con código. Cada distractor es un error típico. Formativa, no se registra.'}
 ]});
})();
