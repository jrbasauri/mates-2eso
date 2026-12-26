/* UD4 Mt · Bloque 7 · Programas de cálculo y problemas (libro pp. 92-95) — 24/12/2026. Canon v2.2 y anexo v6.
   Copias: 7.1.1 Interpretar y cambiar un programa (cmin 3) y 7.2.1 Decidir si un resultado tiene sentido (cmin 2). Colores: coeficiente azul, parte literal naranja. */
(function(){
'use strict';
const {CP}=window.UDH;
const {X,idxU,opciones,prog,tarjetas,OK,NO,MU,BOX}=window.UDH.L;
const M=t=>X(t,{col:1});
const LN=h=>'<p class="xl" style="margin:.35rem 0">'+h+'</p>';
const PREG=h=>'<p class="preg">'+h+'</p>';
const COP=['7.1.1 Interpretar y cambiar un programa','7.2.1 Decidir si un resultado tiene sentido'];
const K71='7.1 Programas de cálculo',K72='7.2 ¿Tiene sentido el resultado?';

const CUAD1=CP(COP[0],[['Empieza con '+M('x')+' y escribe cada paso (paréntesis al multiplicar)'],['<b>Simplifica</b>: así ves qué hace'],['Para cambiarlo, ajusta el último paso y comprueba con un número']],
  '<p class="xl">'+M('2*(x+7)-14')+' = '+M('2x')+'</p><p class="xl">Para '+M('2x+5')+': réstale 9, no 14</p>');

const CUAD2=CP(COP[1],[['Haz la <b>cuenta</b>'],['Mira la <b>letra</b>: ¿puede valer eso? (personas y objetos, solo enteros)'],['Mira el <b>resultado</b>: ¿puede existir en esa situación?']],
  '<p class="xl">Ganancia: '+M('5p-15')+' €, con '+M('p')+' pulseras</p><p class="xl">p = 2 → −5: <b>sí</b>, pierde 5 €</p><p class="xl">p = 1,5 → <b>no</b>: son pulseras enteras</p>');

/* Programa del ejemplo: cada fila es un ejercicio de un paso */
const PROG=[['Piensa un número','x'],['Súmale 7','x+7'],['Multiplica por 2','2*(x+7)'],['Réstale 14','2*(x+7)-14']];
const FILAS=PROG.map(f=>({pasos:[f[1]]}));
const tablaProg=(r,st)=>{const vis=FILAS.map((_,k)=>r>=1||(st?st.n[k]:0)>0?k:-1).filter(k=>k>=0);
  let k=0;return prog(PROG,['Con x'],{vis,col:1}).replace(/<tr><td/g,()=>{const j=k++;return'<tr data-ek="'+j+'"'+(r<1&&st&&st.cur===j&&st.n[j]>0?' class="ud-hl"':'')+'><td'})};

UDH.bloque({id:'b7',etq:'Bloque 7: Programas de cálculo y problemas',etqCopia:'Al cuaderno',fecha:'pp. 92-95',titulo:'Programas de cálculo y problemas',
 resumen:'Interpretar y modificar programas de cálculo; decidir si un resultado tiene sentido en el contexto.',
 apartados:[['cuaderno','Cuaderno']],
 subs:{'7.1':'Programas de cálculo','7.2':'¿Tiene sentido el resultado?'},
 pantallas:[
  {id:'b7-portada',sub:'portada',ep:'7.1',parte:1,kick:'UD4: Expresiones algebraicas',titulo:'Bloque 7. Programas de cálculo y problemas',min:1,
   g:['Página nueva en el cuaderno con el título del bloque.'],
   cuerpo:idxU('b7',COP)+MU('Problemas en el libro: pp. 92-95.')+
     '<p class="box"><b>Deberes</b>: en «Practica por tipo», dos programas y dos situaciones.</p>',
   nota:'Verificado: sin cuentas. Los programas de cálculo no están en el libro. Reserva de deberes: p. 90, act. 56.'},

  {id:'b7-prog',sub:'7.1',ep:'7.1',parte:1,marca:'7.1',kick:K71,titulo:'¿Qué hace este programa?',min:4,solo:1,ej:FILAS,ejHasta:0,
   g:['Escribimos el programa con x, fila a fila con «Paso ▶». Antes de cada paso, pizarrita.',
      'Simplificamos: quitamos el paréntesis y los dos 14 se anulan.',
      'Sale 2x: el programa da siempre el doble. Lo sabemos porque hemos simplificado, no por probar números.'],
   cuerpo:(r,st)=>PREG(r<2?'Piensa un número, súmale 7, multiplica por 2 y réstale 14.':'¿Qué hace?')+tablaProg(r,st)+
     (r>=1?LN(M('2*(x+7)-14')+' = '+M('2x+14-14')+' = '+OK(X('2x'))):'')+
     (r>=2?BOX('Da siempre el <b>doble</b> del número.'):''),
   rev:['',''],
   nota:'Verificado: cuentas con código. Dónde es fácil equivocarse al explicar: probar con varios números ayuda a sospechar, no demuestra. Error típico: 2 · x + 7 en lugar de 2 · (x + 7).'},

  {id:'b7-cambia',sub:'7.1',ep:'7.1',parte:1,marca:'7.1.1',kick:K71,titulo:'Cambia el programa',min:4,solo:1,
   g:['Queremos que el programa dé 2x + 5 cambiando solo el último paso. ¿Cuál pondríais?',
      'Réstale 9: 2x más 14 menos 9 es 2x + 5.',
      'Comprobamos con 4: 11, 22 y 13, que es 2 por 4 más 5.',
      'Al cuaderno: los tres pasos y el ejemplo. Tres minutos.'],
   cuerpo:r=>PREG('Súmale 7, multiplica por 2, réstale ▢. Cambia el último paso para que dé '+M('2x+5')+'.')+
     (r>=1?LN('Réstale '+OK('9')+': '+M('2*(x+7)-9')+' = '+M('2x+5')):'')+
     (r>=2?LN('Con 4: 4 → 11 → 22 → <b>13</b>, y 2 · 4 + 5 = 13 '+OK('✓')):''),
   rev:['',''],cmin:3,cuad:CUAD1,
   nota:'Verificado: cuentas con código. Error típico: restar 5 («quiero 5 más») o sumar 5 al final sin mirar el −14 que había. Lo seguro es comparar 2x + 14 − ▢ con 2x + 5.'},

  (()=>{const L=[
     {q:'Piensa un número, súmale 3, multiplica por 5 y réstale 15. ¿Qué hace?',pasos:[M('5*(x+3)-15'),M('5x+15-15'),'= '+M('5x')+': da 5 veces el número']},
     {q:'Cambia el último paso para que dé '+M('5x+5'),pasos:[M('5x+15')+' menos ▢ tiene que ser '+M('5x+5'),'Réstale <b>10</b>','Con 4: 4 → 7 → 35 → 25 = 5 · 4 + 5 '+OK('✓')]}];
   return{id:'b7-prog-pr',sub:'7.1',ep:'7.1',parte:1,kick:K71,titulo:'Practica: programas',min:4,solo:1,ej:L,ejHasta:0,
    g:['Dos apartados. Primero escribir el programa con x y simplificar; después cambiar un paso.',
       'Lo mismo que antes: se simplifica, se ajusta el último paso y se comprueba con un número.'],
    cuerpo:(r,st)=>PREG('Interpreta y modifica:')+tarjetas(L,r,st)+(r>=1?BOX('Simplifica antes de decidir qué cambiar.'):''),
    rev:[''],
    nota:'Verificado: cuentas con código. Paréntesis obligatorio en «multiplica por 5». Formativa.'}})(),

  {id:'b7-equipo',sub:'7.1',ep:'7.1',parte:1,kick:K71,titulo:'En equipos de 4',min:2,solo:1,
   g:['Reparto los papeles y explico la tarea. Tenéis 25 minutos: cada equipo escribe un solo programa y hay un solo intercambio, otro equipo lo adivina y le cambia un paso.'],
   cuerpo:'<ol class="ud4-pasos"><li><b>Inventa</b>: propone un programa de 3 o 4 pasos.</li><li><b>Simplifica</b>: lo escribe con '+M('x')+' y lo reduce.</li><li><b>Comprueba</b>: lo prueba con un número (3 o mayor).</li><li><b>Explica</b>: cuenta qué hace y cómo se sabe.</li></ol>'+
     BOX('<b>25 minutos</b>: un programa por equipo y un intercambio. Otro equipo adivina qué hace y le cambia un paso.'),
   nota:'Verificado: sin cuentas. Cortar a los 25 minutos. Dar un ejemplo si algún equipo se bloquea: «súmale 2, multiplica por 3, réstale 6». Comprobar que el papel de quien simplifica no lo hace siempre la misma persona.'},

  {id:'b7-sentido',sub:'7.2',ep:'7.2',parte:2,marca:'7.2',marcaR:0,kick:K72,titulo:'El taller de pulseras',min:4,solo:1,
   g:['Un taller gana 5p − 15 euros: cada pulsera se vende a 5 € y los materiales costaron 15 €. p es el número de pulseras vendidas. ¿Cuánto gana si vende 2?',
      'Sale −5: pierde 5 euros. Un resultado negativo aquí sí tiene sentido: es una pérdida. ¿Y si vende 3?',
      'Con 3 sale 0: ni gana ni pierde. ¿Puede ser p = 1,5?',
      'No: p cuenta pulseras. La cuenta se puede hacer, pero no significa nada.',
      'Al cuaderno: las tres preguntas y el ejemplo. Dos minutos.'],
   cuerpo:r=>PREG('Ganancia del taller (en €): '+M('5p-15')+', con '+M('p')+' = pulseras vendidas.')+
     LN('p = 2'+(r>=1?' → 5 · 2 − 15 = <b>−5</b>: pierde 5 €':' → ¿?'))+
     (r>=1?LN('p = 3'+(r>=2?' → 5 · 3 − 15 = <b>0</b>: ni gana ni pierde':' → ¿?')):'')+
     (r>=2?LN('p = 1,5 → '+(r>=3?NO('No tiene sentido')+': son pulseras enteras':'¿puede ser?')):''),
   rev:['','',''],cmin:2,cuad:CUAD2,
   nota:'Verificado: cuentas con código. Distinguir dos cosas: que el resultado sea negativo (aquí es una pérdida y vale) y que el valor de la letra no sea posible (1,5 pulseras). La cuenta con 1,5 da −7,5 y está bien hecha.'},

  (()=>{const L=[
     {q:'Rectángulo de base '+M('b')+' y altura '+M('b-3')+'. Su perímetro es '+M('4b-6')+'. ¿Y con '+M('b')+' = 2?',pasos:['Perímetro: 4 · 2 − 6 = 2','Altura: 2 − 3 = <b>−1</b>',NO('No existe')+': una longitud no puede ser negativa']},
     {q:'36 cromos repartidos entre '+M('n')+' personas. ¿Y con '+M('n')+' = 8?',pasos:['A cada una: 36 : 8','= 4,5',NO('No se reparte')+' medio cromo']}];
   return{id:'b7-sentido-pr',sub:'7.2',ep:'7.2',parte:2,kick:K72,titulo:'Practica: ¿tiene sentido?',min:4,solo:1,ej:L,ejHasta:0,
    g:['Dos situaciones. Hacer la cuenta y después preguntarse si ese número puede existir.',
       'En los dos casos la cuenta está bien y la respuesta al problema es que ese valor no sirve.'],
    cuerpo:(r,st)=>PREG('Calcula y decide:')+tarjetas(L,r,st)+(r>=1?BOX('Calcular no basta: hay que <b>mirar el contexto</b>.'):''),
    rev:[''],
    nota:'Verificado: cuentas con código. En a) el perímetro sale positivo (2) y aun así el rectángulo no existe: hay que mirar también las medidas. Perímetro: 2b + 2 · (b − 3) = 4b − 6. Formativa.'}})(),

  (()=>{const OPT=[['A','2,5',false,'quedan 30 L: puede ser'],['B','0',false,'al empezar hay 60 L'],['C','5',false,'se vacía justo: 0 L'],['D','6',true,'saldrían −12 L: imposible']];
   return{id:'b7-bis',sub:'7.2',ep:'7.2',parte:2,kick:K72,titulo:'Pregunta bisagra',min:2,solo:1,
    g:['Sin hablar. Levantad la letra a la vez.',
       'Es la D: con 6 horas saldrían −12 litros. 2,5 horas sí vale, porque el tiempo admite decimales.'],
    cuerpo:r=>PREG('Un depósito de 60 L pierde 12 L cada hora: quedan '+M('60-12h')+' litros. ¿Qué valor de '+M('h')+' <b>NO</b> tiene sentido?')+opciones(OPT,r),
    rev:[''],
    nota:'Verificado: cuentas con código. Quien elige la A traslada la regla de las pulseras (no valen decimales) a una magnitud continua. Quien elige la C cree que 0 no tiene sentido. Formativa: no se registra.'}})()
 ]});
})();
