/* UD3 Mt · Bloque 1 · Potencias de números enteros (epígrafe 1 del libro, págs. 58-59)
   Piloto del canon v1 (08/11/2026): copias C/CP con numeración N.M.K, un solo ejemplo, 2 copias (≤ 8 min reales).
   10/11/2026: copias recortadas al mínimo (definición + algoritmo) para dejar sitio a las RP de inicio; cmin 3 + 4.
   10/11/2026 (2): copia mínima, el cuaderno de Mt no se recoge y el tiempo va a las RP; cmin 1 + 2 (≈ 7 min reales con la regla cmin + 2).
   10/11/2026 (3): El docente fija cmin 2 + 3 (no es posible copiar en menos) y la copia 1.2.1 lleva los dos ejemplos, con y sin paréntesis.
   10/11/2026: base y exponente con colores; ejercicios resueltos uno a uno con «Paso ▶» y resaltado del que se resuelve.
   7/12/2026: eliminada la capa en ucraniano (decisión del docente). Guion (g) y notas, solo en español.
   Fuentes: transcripción del libro (MT_Potencias_Transcripcion_completa), capa didáctica (MT_UD3_Fase4) y encaje (MT_UD3_Fase5).
   Alcance (decisión del 8/10/2026): sin radicales ni exponentes negativos. */
(function(){
'use strict';
const {C,CP}=window.UDH;
const {L1,hid,tb,idxB,col,pot:P,potC:PC,fac,ES,lista,tarjetas}=UDH.L;
const cB=h=>col('base',h),cE=h=>col('exp',h);
const BLQ1=[['1','Potencias de números enteros',['1.1.1 Potencia','1.2.1 Valor de una potencia de un número entero']]];
const OFF1=[['2','Notación científica',[]],['3','Operaciones con potencias',[]],['3b','Exponente negativo y números muy pequeños',[]],['4','Potencias de fracciones',[]],['5-6','Raíz cuadrada',[]],['7','Operaciones combinadas y problemas',[]]];
const K1='1 · Potencias de números enteros';

UDH.bloque({id:'b1',etq:'Bloque 1 · Potencias',etqCopia:'Al cuaderno',fecha:'Punto 1',titulo:'Potencias de números enteros',
 resumen:'Qué es una potencia (base y exponente), cómo se lee, qué signo tiene cuando la base es negativa y la diferencia entre −3⁴ y (−3)⁴.',
 apartados:[['cuaderno','Cuaderno']],
 subs:{'1.1':'Base y exponente','1.2':'Signo y valor'},
 pantallas:[
  {id:'b1-portada',sub:'portada',ep:'-',parte:1,kick:'UD3 · Potencias y raíz cuadrada',titulo:'Bloque 1. Potencias de números enteros',min:1,
   g:['Página nueva en el cuaderno con el título «Bloque 1. Potencias de números enteros». Empezamos la unidad 3. Hoy, qué es una potencia y qué signo tiene. Bolígrafo en la mesa hasta «Al cuaderno».'],
   cuerpo:idxB(BLQ1,0,OFF1)+'<p class="muted">'+'En el libro: punto 1 (págs. 58-59). Actividades 1 a 11.'+'</p>',
   nota:'Portada del bloque 1. Epígrafe 1 del libro (págs. 58-59). Los epígrafes siguientes aparecen apagados: la estructura de bloques de la UD3 está pendiente de confirmar. Cuaderno: página nueva con el título del bloque.'},

  {id:'b1-abre',sub:'1.1',ep:'1',parte:1,acs:'1.1',kick:K1,titulo:'Doblar un folio',min:4,solo:1,
   g:['Coged una hoja de papel y doblarla por la mitad. ¿Cuántas capas hay? Dos. Doblad otra vez: cuatro. Pregunta: si la doblamos 5 veces, ¿cuántas capas habrá? Que lo piensen sin doblar.',
      'Cada doblez multiplica las capas por 2. Cinco dobleces: 2 · 2 · 2 · 2 · 2 = 32 capas. Que alguien lo compruebe en voz alta: 2, 4, 8, 16, 32.',
      '¿Y con 10 dobleces? Escribir diez doses es largo. Por eso hay una forma corta: el 2 que se repite y, arriba, cuántos doses hay. 2 elevado a 5.'],
   cuerpo:r=>'<p class="preg">'+'Doblamos un folio por la mitad <b>5 veces</b>. ¿Cuántas capas hay?'+'</p>'+
     (r>=1?L1('2 · 2 · 2 · 2 · 2 = <b>32</b> '+'capas'):'')+
     (r>=2?L1('2 · 2 · 2 · 2 · 2 = <b>'+P(2,5)+'</b>')+'<p class="muted">'+'Con 10 dobleces: '+P(2,10)+' = 1 024 '+'capas'+'.</p>':''),
   rev:['',''],
   nota:'Verificado: 2⁵ = 32; 2¹⁰ = 1 024. Apertura con problema antes de la regla. Sin copia. Si sobra tiempo, contar en voz alta los dobleces 1 a 5 (2, 4, 8, 16, 32). Donde es fácil equivocarse al explicar: decir «multiplicar el 2 cinco veces» invita a contar multiplicaciones (hay 4) en lugar de factores (hay 5).'},

  {id:'b1-def',sub:'1.1',ep:'1',parte:1,acs:'1.1.1',kick:K1,titulo:'Base y exponente',min:4,solo:1,
   g:['En 2 elevado a 5, el número grande, en azul, es la base: el factor que se repite. El número pequeño de arriba, en naranja, es el exponente: cuenta cuántos factores iguales hay. Ojo: factores, no multiplicaciones.',
      'Se lee así: exponente 2, «al cuadrado»; exponente 3, «al cubo»; a partir de 4, «a la cuarta», «a la quinta»… Con base negativa, el paréntesis forma parte de la base: (−8)³ se lee «menos 8 al cubo».',
      'Tres ejemplos del libro: producto, potencia y cómo se lee. Que lean en voz alta la tercera columna. Fijaos en los colores: base azul, exponente naranja.',
      'Al cuaderno: la definición con un ejemplo. Lo de «al cuadrado» y «al cubo» no se copia: está en la pantalla y en el libro. Si tenéis dos colores, base en uno y exponente en otro. Dos minutos.'],
   cuerpo:r=>'<p class="xl" style="font-size:2.6rem">'+PC('2','5')+' = '+cB('2 · 2 · 2 · 2 · 2')+' &nbsp;<span style="font-size:1.4rem">'+cE('← 5 factores')+'</span></p>'+
     '<p class="box">'+cB('Base')+' ('+cB('2')+'): el factor que se repite. '+cE('Exponente')+' ('+cE('5')+'): cuántos factores iguales hay.'+'</p>'+
     (r>=1?'<p class="box">'+'Se lee: '+PC('a','2')+' «al cuadrado» · '+PC('a','3')+' «al cubo» · '+PC('a','4')+' «a la cuarta»…'+'</p>':'')+
     (r>=2?tb([['<th>Producto</th><th>Potencia</th><th>Se lee</th>'],
       ['<td>(+3) · (+3)</td><td>'+PC('(+3)','2')+'</td><td>'+'3 al cuadrado'+'</td>'],
       ['<td>(−8) · (−8) · (−8)</td><td>'+PC('(−8)','3')+'</td><td>'+'Menos 8 al cubo'+'</td>'],
       ['<td>'+fac(7,5)+'</td><td>'+PC('7','5')+'</td><td>'+'7 a la quinta'+'</td>']]):''),
   rev:['',''],cmin:2,
   cuad:C('1.1.1 Potencia',[['Qué es',['Multiplicación de <b>factores iguales</b>: '+cB('base')+', el factor; '+cE('exponente')+', cuántos hay']]],
     '<p class="xl">'+PC('2','5')+' = <span style="display:inline-flex;flex-direction:column;align-items:center;vertical-align:top">'+cB('2 · 2 · 2 · 2 · 2')+'<span style="align-self:stretch;height:.35em;border:2px solid;border-top:0;border-radius:0 0 .5em .5em"></span><span style="font-size:.55em">5 factores → '+cE('exponente 5')+'</span></span></p>'),
   nota:'Verificado: (+3)² = 9; (−8)³ = −512; 7⁵ = 16 807 (los valores no se muestran: aquí solo se escribe la potencia). Colores: base azul y exponente naranja en la fórmula, en el texto, en la tabla y en la copia (verde y rojo quedan para correcto/incorrecto). Ejemplo 1 del libro (pág. 58). OJO al explicar: el libro dice en la pág. 58 que el exponente es «el número de veces que se multiplica ese número entero»; la app dice «cuántos factores iguales hay», porque la frase del libro lleva a contar multiplicaciones (en 3⁴ hay 4 factores y 3 multiplicaciones). Copia recortada el 10/11/2026 (copias mínimas en UD3 para dejar sitio a las RP de inicio): solo definición y un ejemplo; la lectura («al cuadrado», «al cubo») y la tabla del libro se dicen en voz alta y no se copian. Actividades 1 y 2 del libro (A58.1, A58.2).'},

  (()=>{const L=[
     {q:'Escribe como potencia: 6 · 6 · 6',pasos:['Factor que se repite: '+cB('6'),'Cuántos hay: '+cE('3'),'= '+PC('6','3')]},
     {q:'Escribe como potencia: (−2) · (−2) · (−2)',pasos:['Factor que se repite: '+cB('(−2)')+', con su paréntesis','Cuántos hay: '+cE('3'),'= '+PC('(−2)','3')]},
     {q:'Escribe como producto: '+P(5,6),pasos:[cE('6')+' factores iguales a '+cB('5'),'= '+fac(5,6)]},
     {q:'¿Es cierto que '+P(3,4)+' = 12?',pasos:['<span style="color:var(--bad,#b91c1c)">'+'No'+': <s>3 · 4</s></span>','= 3 · 3 · 3 · 3 = <b>81</b>']}];
   return{id:'b1-escribe',sub:'1.1',ep:'1',parte:1,acs:'1.1.2',kick:K1,titulo:'Del producto a la potencia, y al revés',min:5,solo:1,ej:L,ejHasta:0,
   g:['Cuatro preguntas, una a una, en la pizarrita. Con «Paso ▶» (o la flecha ↓) se descubre cada paso; el ejercicio que estamos resolviendo queda resaltado en amarillo. Espera a que levanten la pizarrita antes de cada paso.',
      'Repaso rápido de las cuatro soluciones. Si alguien ha puesto 12 en la última, ha multiplicado la base por el exponente.'],
   cuerpo:(r,st)=>lista(L,r,st,'Resuelve uno a uno:'),
   rev:[''],
   nota:'Verificado: 6³ = 216; (−2)³ = −8; 5⁶ = 15 625; 3⁴ = 81. Práctica guiada sin copia, un ejercicio cada vez con «Paso ▶» y el ejercicio en curso resaltado. Error típico 1 (capa didáctica): 3⁴ = 12, multiplicar base por exponente; se corrige escribiendo los factores antes del resultado. Error típico 2: contar mal los factores (5⁶ con cinco cincos; A57.1 b). Actividades A57.1, A58.2 y AF68.38 del libro.'}})(),

  (()=>{const E=[1,2,3,4,5,6],f=v=>(v<0?'−':'+')+Math.abs(v);
   const L=E.map(n=>({q:P('(−2)',n),pasos:[f(Math.pow(-2,n)),n%2?'impar':'par']}));
   return{id:'b1-signo',sub:'1.2',ep:'1',parte:1,kick:'1 · Signo de una potencia',titulo:'¿Qué signo tiene?',min:5,solo:1,ej:L,ejHasta:0,
   g:['Calculamos las potencias de menos 2 columna a columna con «Paso ▶»: primero el valor y después si el exponente es par o impar. Que digan cada resultado en voz alta antes de pulsar. Pista: cada vez se multiplica el anterior por (−2).',
      'Mirad los signos: se alternan. Con exponente par sale positivo y con exponente impar, negativo. Cada pareja de factores negativos da un positivo; si sobra uno, el resultado es negativo. La regla completa en el recuadro.'],
   cuerpo:(r,st)=>{const S=E.map((_,k)=>ES(L,k,r,st)),cl=k=>S[k].act?' class="ud-hl"':'';
     const H=['Potencia','Valor','Exponente'];
     return'<p class="preg">'+'Calcula las potencias de (−2). ¿Qué pasa con el signo?'+'</p>'+
      '<div class="ud-tab ud-wide">'+tb([['<th>'+H[0]+'</th>'].concat(L.map((it,k)=>'<td data-ek="'+k+'"'+cl(k)+'>'+it.q+'</td>')),['<th>'+H[1]+'</th>'].concat(L.map((it,k)=>'<td'+cl(k)+'>'+hid(S[k].n>=1,'<b>'+it.pasos[0]+'</b>')+'</td>')),['<th>'+H[2]+'</th>'].concat(L.map((it,k)=>'<td'+cl(k)+'>'+hid(S[k].n>=2,it.pasos[1])+'</td>'))])+'</div>'+
      '<div class="ud-tab ud-narrow">'+tb([['<th>'+H[0]+'</th><th>'+H[1]+'</th><th>'+H[2]+'</th>']].concat(L.map((it,k)=>['<td data-ek="'+k+'"'+cl(k)+'>'+it.q+'</td>','<td'+cl(k)+'>'+hid(S[k].n>=1,'<b>'+it.pasos[0]+'</b>')+'</td>','<td'+cl(k)+'>'+hid(S[k].n>=2,it.pasos[1])+'</td>'])))+'</div>'+
      (r>=1?'<p class="box">'+'Base <b>positiva</b> → potencia <b>positiva</b>.<br>Base <b>negativa</b> → exponente <b>par</b>: positiva · exponente <b>impar</b>: negativa.'+'</p>':'')},
   rev:[''],
   nota:'Verificado: (−2)¹ … (−2)⁶ = −2, 4, −8, 16, −32, 64. Columna a columna con «Paso ▶» (valor, después par/impar); «Siguiente» destapa lo que falte y la regla. Representación «tabla de patrones» de la capa didáctica: el alumnado descubre la regla par/impar. Error típico: (−2)³ positivo, por generalizar (−2)² = 4. Sin copia: la regla va dentro de la copia 1.2.1. Ejemplo 2 del libro (pág. 58).'}})(),

  (()=>{const L=[
     {q:'<b>'+P('(−3)',4)+'</b>',pasos:['= (−3) · (−3) · (−3) · (−3)','exponente par'+' → <b>+81</b>']},
     {q:'<b>−'+P(3,4)+'</b>',pasos:['= −(3 · 3 · 3 · 3)','el − va delante'+' → <b>−81</b>']}];
   return{id:'b1-menos',sub:'1.2',ep:'1',parte:1,kick:'1 · Signo de una potencia',titulo:'Con paréntesis y sin paréntesis',min:4,solo:1,ej:L,ejHasta:0,
   g:['¿Valen lo mismo (−3) a la cuarta y menos 3 a la cuarta? Votación a mano alzada, sin corregir. Después, «Paso ▶»: primero la de paréntesis. Con paréntesis, la base es −3: cuatro factores iguales a −3; exponente par, +81. Sin paréntesis, el exponente solo afecta al 3: −81. Leedlo «el opuesto de 3 a la cuarta».',
      'Regla para no fallar: el exponente solo afecta a lo que tiene justo a su izquierda, un número o un paréntesis entero.'],
   cuerpo:(r,st)=>lista(L,r,st,'¿Valen lo mismo?')+
     (r>=1?'<p class="box">'+'El exponente afecta <b>solo a lo que tiene justo delante</b>: el 3, o el paréntesis entero.'+'</p>':''),
   rev:[''],
   nota:'Verificado: (−3)⁴ = 81; −3⁴ = −81. Recuadros «Ten en cuenta que» (pág. 58) y nota amarilla (pág. 59). Es el error MÁS persistente de la unidad (capa didáctica): reaparece en las combinadas. Donde es fácil equivocarse al explicar: leer «menos 3 a la cuarta» para los dos casos. Para −3⁴, «el opuesto de 3 a la cuarta»; para (−3)⁴, «menos tres, entre paréntesis, a la cuarta». Usar este contraste en las RP de inicio de varias sesiones.'}})(),

  (()=>{const L=[[P(3,2),'9','<b>+9</b> · base positiva'],[P('(−3)',3),'27','<b>−27</b> · base negativa, exponente impar'],[P('(−3)',4),'81','<b>+81</b> · base negativa, exponente par'],['−'+P(3,4),'81','<b>−81</b> · signo − delante, base 3']].map(x=>({q:x[0],pasos:[x[1],x[2]]}));
   return{id:'b1-valor',sub:'1.2',ep:'1',parte:1,acs:'1.2.1',kick:'1 · Valor de una potencia',titulo:'Cómo se calcula el valor',min:5,solo:1,ej:L,ejHasta:0,
   g:['Juntamos todo en dos pasos, fila a fila con «Paso ▶». Paso 1: la potencia del número sin signo. Paso 2: el signo. 3 al cuadrado, 9, más; (−3) al cubo, 27 y menos por exponente impar; (−3) a la cuarta, 81, más; menos 3 a la cuarta, 81 con el menos delante: −81.',
      'Las cuatro filas completas. Ahora va al cuaderno.',
      'Al cuaderno: los dos pasos y los dos ejemplos, con y sin paréntesis. Tres minutos.'],
   cuerpo:(r,st)=>{const S=L.map((_,k)=>ES(L,k,r,st));
     return'<p class="preg">'+'Halla el valor:'+'</p><div class="ud-tab">'+tb([['<th></th><th>1.º Potencia sin signo</th><th>2.º Signo</th>']].concat(L.map((it,k)=>{const c=S[k].act?' ud-hl':'';return['<td class="l'+c+'" data-ek="'+k+'"><b>'+it.q+'</b></td>','<td class="'+c+'">'+hid(S[k].n>=1,it.pasos[0])+'</td>','<td class="'+c+'">'+hid(S[k].n>=2,it.pasos[1])+'</td>']})))+'</div>'},
   rev:[''],cmin:3,
   cuad:CP('1.2.1 Valor de una potencia de un número entero',[
       ['Potencia del número <b>sin signo</b>'],
       ['Signo <b>−</b> si: base negativa y exponente impar, o <b>−</b> delante sin paréntesis']],
     '<p class="xl">'+P('(−3)',4)+' = <b>+81</b> &nbsp;<span class="muted" style="font-size:1rem">'+'(base −3, exponente par)'+'</span></p>'+
     '<p class="xl">−'+P(3,4)+' = <b>−81</b> &nbsp;<span class="muted" style="font-size:1rem">'+'(el − va delante: la base es 3)'+'</span></p>'),
   nota:'Verificado: 3² = 9; (−3)³ = −27; (−3)⁴ = 81; −3⁴ = −81. Fila a fila con «Paso ▶» (paso 1 y paso 2), fila en curso resaltada. Procedimiento «Cómo se calcula el valor de la potencia de un número entero» (pág. 59), redactado en 2 pasos. El paso 2 añade el caso «signo − delante», que el libro trata en la nota amarilla aparte. Copia recortada el 10/11/2026 a lo mínimo: dos pasos cortos y el contraste (−3)⁴ = 81 / −3⁴ = −81 como ejemplo, que es el error más persistente (decisión del docente: cmin 3). Actividades A59.5, A59.6, A59.8 y A59.10 del libro.'}})(),

  (()=>{const W={par:'par',impar:'impar',del:'− delante'};
   const L=[[P('(−2)',4),'16','+',W.par,'16'],[P('(−1)',7),'1','−',W.impar,'−1'],[P('(−7)',3),'343','−',W.impar,'−343'],['−'+P(7,3),'343','−',W.del,'−343'],[P('(−6)',2),'36','+',W.par,'36'],['−'+P(9,2),'81','−',W.del,'−81']]
     .map(x=>({q:x[0],fin:x[4],pasos:['sin signo'+': <b>'+x[1]+'</b>','signo'+' <b>'+x[2]+'</b> <span class="muted">('+x[3]+')</span>']}));
   return{id:'b1-practica',sub:'practica',ep:'1',parte:1,acs:'1.2.2',kick:'1 · Práctica',titulo:'Calcula',min:8,solo:1,ej:L,ejHasta:0,
   g:['Práctica en el cuaderno con los dos pasos: primero el número sin signo, después el signo. Tres minutos para las seis (actividad 5 del libro). Al corregir, «Paso ▶» descubre los pasos de cada apartado; el que corregimos queda resaltado. ¿Quién ha puesto 81 en la última? Es el error de −3⁴.',
      'Pregunta bisagra: ¿qué es mayor, −2 al cubo o (−2) al cubo? Piensa antes de contestar.',
      'Son iguales: los dos valen −8, porque con exponente impar el signo sale negativo en los dos. Quien ha contestado por costumbre «el del paréntesis» todavía no mira el exponente.'],
   cuerpo:(r,st)=>(r>=1?'':tarjetas(L,0,st))+
      (r>=1?'<p class="preg">'+'¿Qué es mayor: '+'<b>−'+P(2,3)+'</b> '+'o'+' <b>'+P('(−2)',3)+'</b>?</p>':'')+
      (r>=2?L1('−'+P(2,3)+' = <b>−8</b> &nbsp;&nbsp; '+P('(−2)',3)+' = <b>−8</b> → <b>'+'son iguales'+'</b>'):''),
   rev:['',''],
   nota:'Verificado: (−2)⁴ = 16; (−1)⁷ = −1; (−7)³ = −343; −7³ = −343; (−6)² = 36; −9² = −81; −2³ = (−2)³ = −8. Seis apartados de A59.5 (a, c, e, g, h, i), corregidos uno a uno con «Paso ▶»: tarjeta por apartado, paso 1 (número sin signo) y paso 2 (signo y motivo) en líneas separadas con su número en un círculo, y el resultado junto al enunciado al terminar. La pregunta bisagra sale de la capa didáctica (6.2): detecta a quien responde por patrón («con paréntesis sale positivo») sin mirar el exponente. Formativa: no se registra.'}})(),

]});
})();
