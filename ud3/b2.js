/* UD3 Mt · Bloque 2 · Notación científica (epígrafe 2 del libro, pág. 60)
   10/11/2026: generado con la skill app-ud-bloque a partir del canon v2 y b1.js como modelo.
   Copias mínimas: 2.1.1 (definición, cmin 2) y 2.2.1 (algoritmo, cmin 3) = 5 min de copia (techo 6). Las potencias de 10 no se copian.
   Fuentes: transcripción del libro (MT_Potencias_Transcripcion_completa, pág. 60), capa didáctica (MT_UD3_Fase4) y encaje (MT_UD3_Fase5).
   Alcance (decisión del 8/10/2026): sin exponentes negativos; solo números de 10 en adelante.
   7/12/2026: eliminada la capa en ucraniano (decisión del docente). Guion (g) y notas, solo en español. */
(function(){
'use strict';
const {C,CP}=window.UDH;
const {L1,hid,tb,idxB,col,pot:P,potC:PC,fac,ES,lista,tarjetas}=UDH.L;
const cB=h=>col('base',h),cE=h=>col('exp',h);
const BLQ2=[['2','Notación científica',['2.1.1 Notación científica','2.2.1 Pasar a notación científica']]];
const OFF2=[['3','Operaciones con potencias',[]],['3b','Exponente negativo y números muy pequeños',[]],['4','Potencias de fracciones',[]],['5-6','Raíz cuadrada',[]],['7','Operaciones combinadas y problemas',[]]];
const K22='2.2 · Números muy grandes';
const SI='<span style="color:var(--ok);font-weight:700">'+'Sí'+'</span>',NO='<span style="color:var(--no);font-weight:700">'+'No'+'</span>';
const Q='¿1 ≤ n &lt; 10? ';
const STEPS=(L,k,r,st,sz)=>{const e=ES(L,k,r,st);
  return'<div class="ud-it'+(e.act?' ud-hl':'')+'" data-ek="'+k+'">'+L[k].pasos.map((h,j)=>'<div class="ud-st'+(e.n>j?'':' ud-oc')+(e.act&&e.n===j+1?' ud-new':'')+'" style="font-size:'+sz+'"><span class="ud-n">'+(j+1)+'</span><span style="flex:1;min-width:0">'+h+'</span></div>').join('')+'</div>'};

UDH.bloque({id:'b2',etq:'Bloque 2 · Notación científica',etqCopia:'Al cuaderno',fecha:'Punto 2',titulo:'Notación científica',
 resumen:'Potencias de base 10 (un 1 seguido de tantos ceros como indica el exponente), qué es la notación científica, orden de magnitud y cómo pasar un número a notación científica.',
 apartados:[['cuaderno','Cuaderno']],
 subs:{'2.1':'Potencias de base 10','2.2':'Números muy grandes'},
 pantallas:[
  {id:'b2-portada',sub:'portada',ep:'-',parte:1,kick:'UD3 · Potencias y raíz cuadrada',titulo:'Bloque 2. Notación científica',min:1,
   g:['Página nueva en el cuaderno con el título «Bloque 2. Notación científica». Hoy, cómo escribir números muy grandes sin contar ceros. Bolígrafo en la mesa hasta «Al cuaderno».'],
   cuerpo:idxB(BLQ2,0,OFF2)+'<p class="muted">'+'En el libro: punto 2 (pág. 60). Actividades 12 a 15.'+'</p>',
   nota:'Portada del bloque 2. Epígrafe 2 del libro (pág. 60). Los bloques siguientes aparecen apagados. Cuaderno: página nueva con el título del bloque.'},

  {id:'b2-abre',sub:'2.1',ep:'2',parte:1,marca:'2.1',kick:'2 · Notación científica',titulo:'¿Cuántos ceros tiene un billón?',min:3,solo:1,
   g:['Un billón es un 1 seguido de ceros. Pregunta: ¿cuántos ceros tiene? Que lo piensen sin escribir; algunos dirán 9 (el billion inglés) y otros 12. No se corrige todavía.',
      'Aquí está, sin separar los ceros en grupos. Que intenten contarlos desde sus sitios: es fácil perderse. Son 12.',
      'Hay una forma corta, y ya la conocéis del bloque 1: una potencia. El 1 seguido de ceros es 10 elevado a 12. Mirad el exponente: coincide con el número de ceros.'],
   cuerpo:r=>'<p class="preg">'+'Un <b>billón</b> es un 1 seguido de ceros. ¿Cuántos ceros tiene?'+'</p>'+
     (r>=1?'<p class="xl" style="font-family:monospace;letter-spacing:.08em;font-size:2.8rem">1000000000000 &nbsp;<span style="font-size:1.3rem;font-family:inherit;letter-spacing:0" class="muted">'+'¿cuántos ceros?'+'</span></p>':'')+
     (r>=2?L1('1 000 000 000 000 = '+PC('10','12'))+'<p class="box">'+'El exponente ('+cE('12')+') coincide con el <b>número de ceros</b>.'+'</p>':''),
   rev:['',''],
   nota:'Verificado: un billón (español) = 10¹² = 1 000 000 000 000, 12 ceros. Apertura con problema antes de la regla. Sin copia. Donde es fácil equivocarse al explicar: «billón» en español es 10¹² (un millón de millones); el «billion» inglés es 10⁹. El libro usa el español (AF68.50 d, «cuatrocientos veintidós billones»; AF72.92 «mil billones» = 10¹⁵). Si el grupo responde 9, aclarar la diferencia sin entretenerse.'},

  (()=>{const L=[[4,'10 000'],[6,'1 000 000'],[8,'100 000 000'],[9,'1 000 000 000']].map(x=>({q:PC('10',String(x[0])),pasos:[cE(String(x[0]))+' '+'ceros','= <b>'+x[1].replace(/ /g,'&nbsp;')+'</b>']}));
   return{id:'b2-pot10',sub:'2.1',ep:'2',parte:1,kick:'2.1 · Potencias de base 10',titulo:'Del exponente al número',min:4,solo:1,ej:L,ejHasta:0,
   g:['Cuatro potencias de 10, una a una con «Paso ▶». Antes de cada paso, que digan cuántos ceros tendrá y luego el número. El ejercicio en curso queda resaltado en amarillo.',
      'La regla, en una frase: una potencia de base 10 es un 1 seguido de tantos ceros como indica el exponente. No se copia: está en la pantalla y en el libro.'],
   cuerpo:(r,st)=>lista(L,r,st,'¿Cuántos ceros? ¿Qué número es?')+
     (r>=1?'<p class="box">'+PC('10','n')+' = un <b>1</b> seguido de '+cE('n')+' <b>ceros</b>.'+'</p>':''),
   rev:[''],
   nota:'Verificado: 10⁴ = 10 000; 10⁶ = 1 000 000; 10⁸ = 100 000 000; 10⁹ = 1 000 000 000. Ejemplo 3 del libro (pág. 60). Una a una con «Paso ▶» (ceros, después valor). Sin copia: la regla es una frase y se lee en la pantalla. Conexión con el bloque 1: 10⁴ = 10 · 10 · 10 · 10 (4 factores); si hay dudas, escribir los factores. Actividad A60.12 del libro: se deja para deberes.'}})(),

  (()=>{const L=[{q:'10 530 000&nbsp;km²',pasos:['10&nbsp;530&nbsp;000 = <b>1,053</b> · 10&nbsp;000&nbsp;000','= 1,053 · '+PC('10','7'),'exponente '+cE('7')+' → orden de magnitud <b>7</b>']}];
   return{id:'b2-def',sub:'2.2',ep:'2',parte:1,marca:'2.1.1',kick:K22,titulo:'Notación científica',min:4,solo:1,ej:L,ejHasta:0,
   g:['Extensión de Europa: 10 530 000 kilómetros cuadrados. Paso a paso con «Paso ▶»: el número se parte en 1,053 por un 1 con siete ceros; ese 1 con siete ceros es 10 elevado a 7. Que digan cada paso antes de pulsar.',
      'Esto se llama notación científica: un número de 1 o más y menor que 10, multiplicado por una potencia de 10. El exponente, en naranja, se llama orden de magnitud. Aquí, 7.',
      'Al cuaderno: la definición y el ejemplo de Europa. Lo de potencias de base 10 no se copia. Si tenéis dos colores, el exponente en uno distinto. Dos minutos.'],
   cuerpo:(r,st)=>'<p class="preg">'+'La extensión de Europa es de <b>10 530 000&nbsp;km²</b>. Escríbela con una potencia de 10.'+'</p>'+STEPS(L,0,r,st,'clamp(1.2rem,5.4vw,2rem)')+
     (r>=1?'<p class="box">'+'<b>Notación científica</b>: un número <b>n</b> con <b>1 ≤ n &lt; 10</b> por una potencia de 10 → <b>n</b> · '+PC('10','k')+'.<br>El exponente '+cE('k')+' se llama '+cE('orden de magnitud')+'.'+'</p>':''),
   rev:[''],cmin:2,
   cuad:C('2.1.1 Notación científica',[['Forma',['<b>n</b> · '+PC('10','k')+', con '+'<b>1 ≤ n &lt; 10</b>']],['Orden de magnitud',['el exponente '+cE('k')]]],
     '<p class="xl">10 530 000 = <b>1,053</b> · '+PC('10','7')+' &nbsp;<span class="muted" style="font-size:1rem">('+'orden de magnitud '+cE('7')+')</span></p>'),
   nota:'Verificado: 1,053 · 10⁷ = 10 530 000; 1 ≤ 1,053 < 10. Ejemplo 4 del libro (pág. 60). Colores: base 10 azul y exponente naranja, como en el bloque 1 (el orden de magnitud es el exponente). Copia de 2 min: definición con su condición y el orden de magnitud, con el ejemplo de la pantalla; la tabla y las frases del libro no se copian. Las RP de inicio preguntarán exactamente esto. OJO al explicar: la condición es «mayor o igual que 1 y menor que 10» (el 10 no vale: 10 · 10⁴ no está en notación científica). El libro añade en el margen que n puede ser entero o decimal. Error típico (capa didáctica): confundir «expresar con una potencia de 10» con «notación científica» (12,3 · 10⁴).'}})(),

  (()=>{const L=[
     {q:'17,45 · '+PC('10','8'),pasos:['n = <b>17,45</b>',Q+NO]},
     {q:'7 · '+PC('10','5'),pasos:['n = <b>7</b>',Q+SI]},
     {q:'5,89 · '+PC('10','22'),pasos:['n = <b>5,89</b>',Q+SI]},
     {q:'0,6 · '+PC('10','7'),pasos:['n = <b>0,6</b>',Q+NO+' (0,6 es menor que 1)']},
     {q:'10 · '+PC('10','4'),pasos:['n = <b>10</b>',Q+NO+' (10 no es menor que 10)']}];
   return{id:'b2-es',sub:'2.2',ep:'2',parte:1,kick:K22,titulo:'Reconocer la notación científica',min:4,solo:1,ej:L,ejHasta:0,
   g:['Cinco números, uno a uno con «Paso ▶». Pregunta a mano alzada antes de cada paso: ¿está en notación científica? Primero se mira solo el número de delante, n. Los dos últimos son trampas: el 0,6 y el 10.',
      'Resumen: lo único que se mira es el número de delante: tiene que estar entre 1 y 10, sin llegar al 10. La potencia de 10 no importa.'],
   cuerpo:(r,st)=>lista(L,r,st,'¿Está en notación científica?')+
     (r>=1?'<p class="box">'+'Solo se mira el número de delante: <b>1 o más</b> y <b>menos de 10</b> (el 10 ya no vale).'+'</p>':''),
   rev:[''],
   nota:'Verificado: 17,45 ≥ 10 (no); 7 (sí); 5,89 (sí); 0,6 < 1 (no); 10 no es menor que 10 (no). Los tres primeros son el ejemplo 5 del libro (pág. 60); los dos últimos son casos límite añadidos a partir de la capa didáctica (número menor que 1 y el propio 10). Sin copia: la condición ya va en la copia 2.1.1. Error típico: «es notación científica porque tiene un 10» (capa didáctica, apartado 6.1). Donde es fácil equivocarse al explicar: decir «tiene que tener una sola cifra delante»: 5,89 tiene tres cifras y es válido; la condición es sobre el valor (entre 1 y 10), no sobre las cifras. Formativa: no se registra.'}})(),

  (()=>{const L=[
     {q:'87 000',fin:'8,7 · '+PC('10','4'),pasos:['<span style="flex:1;min-width:0">'+'coma tras la 1.ª cifra'+': <b>8,7</b></span>','<span style="flex:1;min-width:0">'+'salta <b>4</b> lugares'+' → '+PC('10','4')+'</span>']},
     {q:'1 256,7',fin:'1,2567 · '+PC('10','3'),pasos:['<span style="flex:1;min-width:0">'+'coma tras la 1.ª cifra'+': <b>1,2567</b></span>','<span style="flex:1;min-width:0">'+'salta <b>3</b> lugares'+' → '+PC('10','3')+'</span>']}];
   return{id:'b2-pasa',sub:'2.2',ep:'2',parte:1,kick:K22,titulo:'Cómo se pasa a notación científica',min:6,solo:1,ej:L,ejHasta:0,
   g:['Dos números, uno a uno con «Paso ▶». Primero se coloca la coma detrás de la primera cifra: eso da el número n. Después se cuentan los lugares que ha saltado la coma. En 87 000 la coma estaba al final: 87 000, con coma. Que cuenten los saltos con el dedo.',
      'La clave: el número de lugares que salta la coma es el exponente (y el orden de magnitud). En 1 256,7 la coma ya estaba dentro y salta 3. Los ceros del final del decimal no se escriben: 8,7000 es 8,7.',
      'Al cuaderno: los dos pasos y los dos ejemplos. Tres minutos.'],
   cuerpo:(r,st)=>'<p class="preg">'+'Escribe en notación científica:'+'</p><p class="xl" style="font-size:1.25rem">'+'En un número sin decimales, la coma está al final: 87 000 = 87 000,'+'</p>'+tarjetas(L,r,st)+
     (r>=1?'<p class="box">'+'Los lugares que salta la coma son el '+cE('exponente')+' (y el orden de magnitud).'+'</p>':''),
   rev:[''],cmin:3,
   cuad:CP('2.2.1 Pasar a notación científica',[
       ['Coma detrás de la <b>1.ª cifra</b>: ese es el número <b>n</b>'],
       ['Lugares que ha saltado la coma: es el '+cE('exponente')+' de la potencia de 10']],
     '<p class="xl">87 000 = <b>8,7</b> · '+PC('10','4')+'</p>'+'<p class="xl" style="margin-top:.3rem"><span style="display:inline-flex;flex-direction:column;align-items:center;line-height:1.05;margin:0 .06em"><small style="font-size:.5em;color:var(--band);font-weight:700"></small>8</span><span style="display:inline-flex;flex-direction:column;align-items:center;line-height:1.05"><small style="font-size:.5em">&nbsp;</small><span style="color:var(--band);font-weight:700">,</span></span><span style="display:inline-flex;flex-direction:column;align-items:center;line-height:1.05;margin:0 .06em"><small style="font-size:.5em;color:var(--band);font-weight:700">1</small>7</span><span style="display:inline-flex;flex-direction:column;align-items:center;line-height:1.05;margin:0 .06em"><small style="font-size:.5em;color:var(--band);font-weight:700">2</small>0</span><span style="display:inline-flex;flex-direction:column;align-items:center;line-height:1.05;margin:0 .06em"><small style="font-size:.5em;color:var(--band);font-weight:700">3</small>0</span><span style="display:inline-flex;flex-direction:column;align-items:center;line-height:1.05;margin:0 .06em"><small style="font-size:.5em;color:var(--band);font-weight:700">4</small>0</span><span style="display:inline-flex;flex-direction:column;align-items:center;line-height:1.05"><small style="font-size:.5em">&nbsp;</small><span style="opacity:.35">,</span></span> <span style="font-size:.6em">4 saltos → </span>'+PC('10','4')+'</p>'+'<p class="xl">1 256,7 = <b>1,2567</b> · '+PC('10','3')+'</p>'),
   nota:'Verificado: 8,7 · 10⁴ = 87 000; 1,2567 · 10³ = 1 256,7. Ejemplos de AF68.49 a) y b) (pág. 68), no de la pág. 60: el libro explica la notación científica con un único ejemplo y este procedimiento es la parte que el alumnado necesita para A60.13. Procedimiento en 2 pasos (cmin 3: algoritmo con dos ejemplos). Dónde es fácil equivocarse al explicar: contar los saltos desde el lugar equivocado (en 87 000 la coma empieza al final, no delante del 8). Contar los saltos como cifras que quedan a la derecha del 8 (4 en 87 000; 3 en 1 256,7). Los ceros del final de la parte decimal se pueden quitar (8,7000 = 8,7). Las RP de inicio preguntarán exactamente esto.'}})(),

  (()=>{const L=[['4 590','4,59',3],['13 800','1,38',4],['39 876','3,9876',4],['475 000','4,75',5],['324 000 000','3,24',8],['800 500 000','8,005',8]]
     .map(x=>({q:x[0],fin:x[1]+' · '+PC('10',String(x[2])),pasos:['<span style="flex:1;min-width:0">'+'coma tras la 1.ª cifra'+': <b>'+x[1]+'</b></span>','<span style="flex:1;min-width:0">'+'salta <b>'+x[2]+'</b> lugares → exponente '+cE(String(x[2]))+'</span>']}));
   return{id:'b2-practica',sub:'practica',ep:'2',parte:1,kick:'2 · Práctica',titulo:'Escribe en notación científica',min:8,solo:1,ej:L,ejHasta:0,
   g:['Práctica en el cuaderno con los dos pasos: la coma detrás de la primera cifra y, después, los lugares que salta. Tres minutos para los seis (actividad 13 del libro, con el orden de magnitud). Al corregir, «Paso ▶» descubre los pasos de cada apartado; el que corregimos queda resaltado. Ojo con el 39 876: no tiene ceros y aun así salta 4.',
      'Pregunta bisagra: 123 000 vale lo mismo en tres de estas cuatro opciones. ¿Cuál de ellas está en notación científica? Que piensen antes de contestar.',
      'Es la B: 1,23 · 10⁵. La A vale lo mismo, pero 12,3 es mayor que 10. La C también vale lo mismo, pero 0,123 es menor que 1. La D tiene la forma correcta, pero vale 12 300: el exponente es 5, no 4. Quien ha contestado A o C todavía no mira la condición de n.'],
   cuerpo:(r,st)=>(r>=1?'':tarjetas(L,0,st))+
     (r>=1?'<p class="preg">'+'123 000 = ¿cuál está en <b>notación científica</b>?'+'</p><div style="display:flex;gap:1.6rem;font-size:1.6rem"><span><b>A)</b> 12,3 · '+PC('10','4')+'</span><span'+(r>=2?' style="background:var(--ok-bg);border-radius:.4rem;padding:0 .4rem"':'')+'><b>B)</b> 1,23 · '+PC('10','5')+'</span><span><b>C)</b> 0,123 · '+PC('10','6')+'</span><span><b>D)</b> 1,23 · '+PC('10','4')+'</span></div>':'')+
     (r>=2?'<p class="muted" style="font-size:1.25rem">'+'<b style="color:var(--ok)">B</b> · A: 12,3 ≥ 10 · C: 0,123 &lt; 1 · D: '+'vale 12 300'+'</p>':''),
   rev:['',''],
   nota:'Verificado: 4 590 = 4,59·10³; 13 800 = 1,38·10⁴; 39 876 = 3,9876·10⁴; 475 000 = 4,75·10⁵; 324 000 000 = 3,24·10⁸; 800 500 000 = 8,005·10⁸. Seis apartados de A60.13 (los seis), corregidos uno a uno con «Paso ▶». Bisagra: 12,3·10⁴ = 123 000, 1,23·10⁵ = 123 000, 0,123·10⁶ = 123 000 y 1,23·10⁴ = 12 300 (las tres primeras valen 123 000; solo B cumple 1 ≤ n < 10). Detecta el error típico «número delante ≥ 10» (A) y «número delante < 1» (C) y el de contar mal los saltos (D). Formativa: no se registra. Si el tiempo aprieta, los apartados b y d se hacen oralmente. Extra para ir rápidos: A60.15 b) (un número de 20 cifras tiene orden de magnitud 19: de 10¹⁹ a 10²⁰ − 1).'}})(),

]});
})();
