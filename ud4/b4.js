/* UD4 Mt · Bloque 4 · Polinomios (libro p. 82; epígrafes 4.1 y 4.2) — 24/12/2026.
   Copia: 4.1.1 (cmin 3). Colores: coeficiente azul, parte literal naranja; familias de semejantes con color y subrayado. */
(function(){
'use strict';
const {CP}=window.UDH;
const {X,idxU,opciones,tarjetas,fam,hid,col,OK,NO,MU,BOX}=window.UDH.L;
const K={col:1},XC=t=>X(t,K);
const EQ=(...t)=>t.map(x=>XC(x)).join(' = ');
const LN=h=>'<p class="xl" style="margin:.4rem 0">'+h+'</p>';
const PR=h=>'<p class="preg">'+h+'</p>';
const TX=h=>'<p style="font-size:1.45rem;margin:.35rem 0;max-width:36em">'+h+'</p>';
const COP='4.1.1 Reducir y ordenar un polinomio';
const K41='4.1 Reducir, ordenar y grado',K42='4.2 Valor numérico y sentido';

const CUAD1=CP(COP,[
    ['Junta los <b>términos semejantes</b>, cada uno con su signo'],
    ['Ordena de <b>mayor a menor grado</b>'],
    ['Lee el <b>grado</b> y el <b>término independiente</b> (sin letra)']],
  '<p class="xl">'+XC('6x-4+2x^3-9x+x^2+7')+'</p><p class="xl">= '+XC('2x^3+x^2-3x+3')+'</p><p class="xl">grado <b>3</b>; término independiente <b>3</b></p>');

/* Polinomio de partida con las familias marcadas (r≥1) */
const MARCA=v=>{const T=[['','6x',0],['− ','4',1],['+ ','2x^3',null],['− ','9x',0],['+ ','x^2',null],['+ ','7',1]];
  return T.map(t=>{const h=t[0]+X(t[1]);return v&&t[2]!=null?fam(t[2],h):h}).join(' ')};

UDH.bloque({id:'b4',etq:'Bloque 4: Polinomios',etqCopia:'Al cuaderno',fecha:'p. 82',titulo:'Polinomios',
 resumen:'Polinomio y términos, reducir y ordenar, grado y término independiente, valor numérico P(x) y si el resultado tiene sentido en la situación.',
 apartados:[['cuaderno','Cuaderno']],
 subs:{'4.1':'Reducir, ordenar y grado','4.2':'Valor numérico y sentido del resultado'},
 pantallas:[

  {id:'b4-portada',sub:'portada',ep:'4.1',parte:1,kick:'UD4: Expresiones algebraicas',titulo:'Bloque 4. Polinomios',min:1,
   g:['Página nueva en el cuaderno con el título del bloque. Un polinomio es una suma o resta de monomios; un monomio solo también vale, es un polinomio de un término.'],
   cuerpo:idxU('b4',[COP])+MU('En el libro: p. 82.')+'<p class="box"><b>Deberes</b> (libro): pág. 82: act. 15 a) y c), act. 16 a); pág. 92: act. 86.</p>',
   nota:'Verificado: cuentas con código. El libro define polinomio como suma de monomios no semejantes; decir que un polinomio puede tener uno, dos, tres o más términos. Libro: p. 82.'},

  {id:'b4-reduce',sub:'4.1',ep:'4.1',parte:1,kick:K41,titulo:'Reducir y ordenar',min:5,solo:1,
   g:['¿Cuántos términos tiene? ¿Cuáles se pueden juntar? Pizarrita antes de pulsar. Cada término lleva su signo delante.',
      'Subrayamos cada familia con su trazo: las x juntas y los números juntos. El x³ y el x² no tienen compañero.',
      'Sumamos cada familia y escribimos de mayor a menor grado.',
      'Ahora, y solo ahora, leo el grado y el término independiente. «Primero ordeno la casa y luego miro el grado».',
      'Al cuaderno: los tres pasos y el ejemplo. Tres minutos.'],
   cuerpo:r=>PR('Reduce y ordena:')+LN(MARCA(r>=1))+
     LN(hid(r>=2,'= '+XC('2x^3+x^2-3x+3')))+
     hid(r>=3,LN('Grado <b>3</b>; término independiente <b>3</b>')),
   rev:['','',''],cmin:3,cuad:CUAD1,
   nota:'Verificado: cuentas con código. Dónde es fácil equivocarse al explicar: el signo forma parte del término (−9x, no 9x); el grado se mira después de reducir; el término independiente es el que no tiene letra (si no aparece, es 0). Error típico: juntar x² con x. Formativa.'},

  (()=>{const L=[
     {q:XC('-2x+3x^3+7-5x^2+5x+2x^2'),fin:XC('3x^3-3x^2+3x+7'),pasos:[
       'Junto las x²: '+XC('-5x^2+2x^2')+' = '+XC('-3x^2'),
       'Junto las x: '+XC('-2x+5x')+' = '+XC('3x'),
       'Ordeno: '+XC('3x^3-3x^2+3x+7')+'; grado 3']},
     {q:XC('4x^5+x^2-4x^5'),fin:XC('x^2'),pasos:[
       'Junto las x⁵: '+EQ('4x^5-4x^5','0'),
       'Queda '+XC('x^2'),
       'Grado <b>2</b>, no 5']}];
   return{id:'b4-reduce-pr',sub:'4.1',ep:'4.1',parte:1,kick:K41,titulo:'Practica: reducir y grado',min:4,solo:1,ej:L,ejHasta:0,
    g:['Dos apartados, paso a paso. Pizarrita antes de cada «Paso ▶». En el b), preguntar el grado antes de reducir y después.',
       'El grado se mira después de reducir: en el b) los términos de x⁵ desaparecen.'],
    cuerpo:(r,st)=>PR('Reduce, ordena y di el grado:')+tarjetas(L,r,st)+(r>=1?BOX('El <b>grado</b> se mira <b>después</b> de reducir.'):''),
    rev:[''],
    nota:'Verificado: cuentas con código. Error típico: decir grado 5 en el b) porque se ha mirado antes de reducir; perder el signo del término al cambiarlo de sitio. Formativa: no se registra.'}})(),

  (()=>{const OPT=[['A','4',false,'mira el x⁴ sin reducir'],['B','2',true,'los x⁴ se anulan y queda '+X('5x^2+3')],['C','10',false,'suma los exponentes'],['D','0',false,'mira solo el último término, el 3']];
   return{id:'b4-bis',sub:'4.1',ep:'4.1',parte:1,kick:K41,titulo:'Pregunta bisagra',min:2,solo:1,
    g:['Sin hablar: cada uno elige una letra. Contar cuántos hay de cada una antes de pulsar.',
       'La respuesta es B. Si mucha gente elige A, recordar que primero se reduce: los x⁴ se anulan.'],
    cuerpo:r=>PR('¿Qué <b>grado</b> tiene '+XC('5x^2+x^4-x^4+3')+'?')+opciones(OPT,r),
    rev:[''],
    nota:'Verificado: cuentas con código. Cada distractor es un error: grado antes de reducir, sumar exponentes, mirar solo el último término. Formativa, no se registra.'}})(),

  {id:'b4-valor',sub:'4.2',ep:'4.2',parte:1,kick:K42,titulo:'Valor numérico: P(x)',min:4,solo:1,
   g:['P(x) se lee «P de x»: P es el nombre del polinomio y x la letra. No es P por x. ¿Cuánto vale P(2)? Pizarrita.',
      'Sustituyo cada x por 2, respeto el orden: primero la potencia. Se escribe P(2) = 45.',
      '¿Y P(−2)? El número negativo va siempre entre paréntesis. Pizarrita.',
      'El cubo de un negativo es negativo; y menos 2 por menos 2 da más 4.'],
   cuerpo:r=>LN(col('coef','P(x)')+' = '+XC('5x^3-2x+9'))+TX('Se lee «P de x». <b>No</b> es P por x.')+
     PR('Calcula <b>P(2)</b>')+
     LN(hid(r>=1,'P(2) = '+X('5*2^3-2*2+9')+' = '+X('40-4+9')+' = '+OK('45')))+
     hid(r>=2,PR('Calcula <b>P(−2)</b>'))+
     LN(hid(r>=3,'P(−2) = '+X('5*(-2)^3-2*(-2)+9')+' = '+X('-40+4+9')+' = '+OK('−27'))),
   rev:['','',''],
   nota:'Verificado: cuentas con código. Dónde es fácil equivocarse al explicar: al sustituir un negativo, escribir siempre el paréntesis, en (−2)³ y en −2 · (−2). Error típico: leer P(x) como un producto; hacer −2 · (−2) = −4. Formativa.'},

  {id:'b4-sentido',sub:'4.2',ep:'4.2',parte:1,marca:'4.2',kick:K42,titulo:'¿Tiene sentido el resultado?',min:5,solo:1,
   g:['Un depósito tiene 40 litros y pierde 8 litros cada hora. h = número de horas. ¿Cuánta agua queda después de h horas? Escribid la expresión.',
      '40 menos 8 por h: a los 40 litros les quito 8 por cada hora. ¿Y con h = 2,5?',
      '20 litros a las dos horas y media. Sí tiene sentido: las horas pueden ser con decimales. ¿Y con h = 6?',
      'La cuenta sale. Pero, ¿puede haber esa cantidad de litros en un depósito? Pensad qué ha pasado.',
      'No tiene sentido: a las 5 horas el depósito ya está vacío. La expresión solo vale hasta h = 5.'],
   cuerpo:r=>PR('Un depósito tiene <b>40 litros</b> y pierde <b>8 litros cada hora</b>. ¿Cuántos quedan después de <b>h</b> horas?')+
     LN(hid(r>=1,'Quedan: '+XC('40-8h')+' litros'))+
     LN(hid(r>=2,'h = 2,5 → '+X('40-8*2,5')+' = '+OK('20')+' litros ✓ tiene sentido'))+
     LN(hid(r>=3,'h = 6 → '+X('40-8*6')+' = '+(r>=4?NO('−8'):'−8')))+
     hid(r>=4,BOX('No: no puede haber litros negativos. A las <b>5 horas</b> ya está vacío.')),
   rev:['','','',''],
   nota:'Verificado: cuentas con código. La letra es el número de horas. Dónde es fácil equivocarse al explicar: la cuenta está bien hecha y aun así la respuesta no vale, porque la expresión deja de describir el depósito cuando se vacía. Error típico: dar el número negativo como solución. Comprobación: con h = 5 no queda nada. Formativa.'}
 ]});
})();
