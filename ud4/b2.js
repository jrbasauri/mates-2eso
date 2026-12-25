/* UD4 Mt · Bloque 2 · Monomios (libro p. 79) — 24/12/2026. Canon v2.2.
   Copias: sesión a 2.1.1 (cmin 3) + 2.2.1 (cmin 3) = 6 min. Colores: coeficiente azul, parte literal naranja. */
(function(){
'use strict';
const {C}=window.UDH;
const {X,idxU,opciones,tarjetas,hid,fam,col,ES,tb,OK,NO,BOX,MU}=window.UDH.L;
const Xc=t=>X(t,{col:1}),cK=h=>col('coef',h),cL=h=>col('lit',h);
const BIG=h=>'<p class="xl" style="margin:.4rem 0">'+h+'</p>';
const COP=['2.1.1 Monomio','2.2.1 Semejantes y opuestos'];
const K21='2.1 Partes y grado',K22='2.2 Semejantes y opuestos';

/* Caja de medidas 3x (ancho), x (fondo) e y (alto) */
const CAJA3=()=>'<svg viewBox="0 0 440 250" role="img" aria-label="Caja de ancho 3x, fondo x y alto y" fill="currentColor" font-size="28" font-weight="700" style="display:block;width:100%;max-width:34rem;height:auto">'+
  '<g stroke="currentColor" stroke-width="2.5" stroke-linejoin="round" fill="'+((window.APP.colores||{}).lit)+'" fill-opacity=".12">'+
  '<path d="M20 90H320V200H20Z"/><path d="M20 90L90 35H390L320 90Z"/><path d="M320 90L390 35V145L320 200Z"/></g>'+
  '<path d="M120 90L190 35M220 90L290 35M120 90V200M220 90V200" stroke="currentColor" stroke-width="1.5" stroke-dasharray="6 6" fill="none"/>'+
  '<text x="170" y="236" text-anchor="middle">3x</text><text x="368" y="190">x</text><text x="402" y="100">y</text></svg>';

const CUAD1=C(COP[0],[['Qué es',['un <b>número</b> multiplicado por <b>letras</b> (exponentes naturales)']],
  ['Partes',[cK('coeficiente')+': el número, <b>con su signo</b>',cL('parte literal')+': las letras con sus exponentes','<b>grado</b>: suma de los exponentes de las letras']]],
  '<p class="xl">'+Xc('-7x^3y')+'</p><p>coeficiente '+cK('−7')+'; parte literal '+cL(X('x^3y'))+'; grado 3 + 1 = <b>4</b></p>');
const CUAD2=C(COP[1],[['Semejantes',['la <b>misma</b> parte literal (mismas letras, mismos exponentes)']],
  ['Opuestos',['semejantes con <b>coeficientes opuestos</b>','su suma es 0']]],
  '<p class="xl">'+Xc('4ab')+' y '+Xc('-9ba')+': semejantes</p><p class="xl">'+Xc('8x^2')+' y '+Xc('-8x^2')+': opuestos</p>');

window.UDH.bloque({id:'b2',etq:'Bloque 2: Monomios',etqCopia:'Al cuaderno',fecha:'p. 79',titulo:'Monomios',
 resumen:'Monomio, coeficiente, parte literal y grado; monomios semejantes y opuestos.',
 apartados:[['cuaderno','Cuaderno']],
 subs:{'2.1':'Partes y grado','2.2':'Semejantes y opuestos'},
 pantallas:[
  {id:'b2-portada',sub:'portada',ep:'2.1',parte:1,kick:'UD4: Expresiones algebraicas',titulo:'Bloque 2. Monomios',min:1,
   g:['Página nueva en el cuaderno con el título del bloque. Hoy: qué es un monomio y cuándo dos monomios son semejantes.'],
   cuerpo:idxU('b2',COP)+MU('En el libro: p. 79.')+'<p class="box"><b>Deberes</b> (libro): pág. 79, act. 5 (c, d, e, h) y 6; pág. 90, act. 52.</p>',
   nota:'Verificado: cuentas con código. Reserva de deberes: A79.7.'},

  {id:'b2-abre',sub:'2.1',ep:'2.1',parte:1,marca:'2.1',kick:K21,titulo:'El volumen de una caja',min:4,solo:1,
   g:['Una caja mide 3x de ancho, x de fondo e y de alto. Las letras son números que no conocemos. En la pizarrita: escribid su volumen.',
      'Volumen: ancho por fondo por alto. Queda 3 · x · x · y, y como x · x es x al cuadrado, 3x²y. Preguntad: ¿qué parte es número?, ¿cuántas letras se multiplican?',
      'Un número, el 3, y tres letras multiplicándose: x, x, y. A una expresión así, solo productos, la llamamos monomio.'],
   cuerpo:r=>'<p class="preg">'+(r<1?'¿Cuál es el <b>volumen</b> de la caja?':'¿Qué es <b>número</b>? ¿Cuántas <b>letras</b> se multiplican?')+'</p>'+
     '<div style="display:flex;gap:3rem;align-items:center;flex-wrap:wrap"><div style="flex:1 1 17rem;max-width:34rem">'+CAJA3()+'</div><div style="flex:1 1 16rem">'+
     BIG(hid(r>=1,'V = 3x · x · y = '+OK(X('3x^2y'))))+
     BIG(hid(r>=2,'número: '+cK('3')))+BIG(hid(r>=2,'letras: '+cL('x · x · y')+' → <b>3</b>'))+'</div></div>',
   rev:['',''],
   nota:'Verificado: cuentas con código. x e y representan medidas, es decir, números (nunca objetos). Dónde es fácil equivocarse al explicar: en x² · y se multiplican tres letras, no dos, porque x aparece dos veces.'},

  {id:'b2-partes',sub:'2.1',ep:'2.1',parte:1,kick:K21,titulo:'Coeficiente, parte literal y grado',min:5,solo:1,
   g:['En este monomio hay un número y unas letras. ¿Cuál es cada cosa? Pensad también si el signo va con el número.',
      'El coeficiente es el número con su signo: menos 7. La parte literal son las letras con sus exponentes: x al cubo por y.',
      'El grado es la suma de los exponentes de las letras: 3 de la x más 1 de la y. El 1 de la y no se escribe, pero está.',
      'Tres casos que confunden: sin número delante, el coeficiente es 1 o menos 1. Un número solo es un monomio de grado 0.',
      'Al cuaderno: la definición, las tres partes y el ejemplo. Tres minutos.'],
   cuerpo:r=>'<p class="preg">¿Qué es el <b>número</b> y qué son las <b>letras</b>?</p>'+
     '<p class="xl" style="font-size:3rem;margin:.3rem 0">'+Xc('-7x^3y')+'</p>'+
     BIG(hid(r>=1,'coeficiente '+cK('−7')+'; parte literal '+cL(X('x^3y'))))+
     BIG(hid(r>=2,'grado: 3 + 1 = <b>4</b>'))+
     hid(r>=3,tb([['<th>Monomio</th>','<th>Se lee</th>','<th>Fíjate</th>'],
       ['<td>'+Xc('x^2y')+'</td>','<td>1 · '+X('x^2y')+'</td>','<td>coeficiente '+cK('1')+'</td>'],
       ['<td>'+Xc('-ab')+'</td>','<td>−1 · ab</td>','<td>coeficiente '+cK('−1')+'</td>'],
       ['<td>'+cK('6')+'</td>','<td>sin letras</td>','<td>grado <b>0</b></td>']])),
   rev:['','',''],cmin:3,cuad:CUAD1,
   nota:'Verificado: cuentas con código. Dónde es fácil equivocarse al explicar: el coeficiente 1 y el exponente 1 no se escriben, pero están; el signo forma parte del coeficiente. El exponente de un número no cuenta para el grado. Error típico: la letra sin número «vale 0».'},

  (()=>{const L=[
     {m:'8a^2b',k:'8',l:'a^2b',g:'3',gx:'2 + 1'},
     {m:'-m^3',k:'−1',l:'m^3',g:'3',gx:'3'},
     {m:'2x/3',k:X('2/3'),l:'x',g:'1',gx:'1'},
     {m:'-9',k:'−9',l:'',g:'0',gx:'0'},
     {m:'xy^2z',k:'1',l:'xy^2z',g:'4',gx:'1 + 2 + 1'}]
     .map(o=>({q:Xc(o.m),pasos:[cK(o.k),o.l?cL(X(o.l)):'<span class="muted">no tiene</span>',(o.gx!==o.g?o.gx+' = ':'')+'<b>'+o.g+'</b>']}));
   return{id:'b2-partes-pr',sub:'2.1',ep:'2.1',parte:1,kick:K21,titulo:'Practica: las partes de un monomio',min:6,solo:1,ej:L,ejHasta:0,
    g:['Rellenamos la tabla fila a fila con «Paso ▶»: coeficiente, parte literal y grado. Pizarrita antes de cada paso.',
       'Repaso de lo difícil: en menos m al cubo el coeficiente es menos 1; en 2x partido por 3 es dos tercios; menos 9 no tiene letras y su grado es 0.'],
    cuerpo:(r,st)=>{const S=L.map((_,k)=>ES(L,k,r,st));
      const T=H=>tb([H.map(h=>'<th>'+h+'</th>')].concat(L.map((it,k)=>{const cl=S[k].act||S[k].foc?' class="ud-hl"':'';
        return['<td data-ek="'+k+'"'+cl+'><b>'+'abcde'[k]+')</b> '+it.q+'</td>'].concat(it.pasos.map((p,j)=>'<td data-ek="'+k+'"'+cl+'>'+hid(S[k].n>j,p)+'</td>'))})));
      return'<p class="preg">Completa la tabla.</p><div class="ud-tab ud-wide ud-big">'+T(['Monomio','Coeficiente','Parte literal','Grado'])+'</div>'+
        '<div class="ud-tab ud-narrow">'+T(['Monomio','Coef.','Letras','Grado'])+'</div>'+
        hid(r>=1,BOX('El coeficiente lleva su <b>signo</b>. El grado <b>suma</b> los exponentes de las letras.'))},
    rev:[''],
    nota:'Verificado: cuentas con código. Errores típicos: coeficiente de −m³ igual a 0 o a 1; grado de xy²z igual a 2 (tomar solo el mayor exponente). Formativa: no se registra.'}})(),

  (()=>{const L=[
     {q:Xc('-4ab^2'),pasos:[OK('Sí ✓'),'un número por letras']},
     {q:Xc('x+2'),pasos:[NO('No ✗'),'es una <b>suma</b>']},
     {q:X('3/x'),pasos:[NO('No ✗'),'la x está <b>dividiendo</b>']}];
   return{id:'b2-no',sub:'2.1',ep:'2.1',parte:1,kick:K21,titulo:'¿Es un monomio?',min:3,solo:1,ej:L,ejHasta:0,
    g:['Tres expresiones. Para cada una: sí o no, y por qué. Pizarrita antes de cada «Paso ▶».',
       'En un monomio las letras solo multiplican: ni se suman ni dividen. Ojo: 2x partido por 3 sí lo es, porque divide un número, no la letra.'],
    cuerpo:(r,st)=>'<p class="preg">¿Es un <b>monomio</b>? ¿Por qué?</p>'+tarjetas(L,r,st)+
      hid(r>=1,BOX('Monomio: un número por letras. Nada de <b>sumas</b> ni de letras <b>dividiendo</b>.')),
    rev:[''],
    nota:'Verificado: cuentas con código. Contraste útil: '+X('2x/3')+' es monomio (coeficiente '+X('2/3')+') y '+X('3/x')+' no. Error típico: ver una fracción y decir que nunca es monomio.'}})(),

  (()=>{const OPT=[['A','−1 y 5',true,'−1 · '+X('x^2y^3')+' y 2 + 3 = 5'],['B','0 y 5',false,'el coeficiente invisible es 1, no 0'],
     ['C','−1 y 3',false,'toma solo el mayor exponente'],['D','−1 y 6',false,'multiplica los exponentes en vez de sumarlos']];
   return{id:'b2-bis1',sub:'2.1',ep:'2.1',parte:1,kick:K21,titulo:'Pregunta bisagra',min:2,solo:1,
    g:['Sin hablar. Cada uno elige una letra y la levanta a la vez. Contad cuántos hay de cada una antes de pulsar.',
       'La respuesta es A. Si falla más de un tercio de la clase, volved a la tabla y haced dos monomios más.'],
    cuerpo:r=>'<p class="preg">¿Cuáles son el <b>coeficiente</b> y el <b>grado</b> de '+X('-x^2y^3')+'?</p>'+opciones(OPT,r),
    rev:[''],
    nota:'Verificado: cuentas con código. Cada distractor es un error típico: coeficiente invisible 0; grado como mayor exponente; exponentes multiplicados. Formativa, no se registra.'}})(),

  {id:'b2-semej',sub:'2.2',ep:'2.2',parte:1,kick:K22,titulo:'Monomios semejantes',min:5,solo:1,
   g:['Tapad con el dedo los números de delante de cada pareja. ¿Lo que queda es idéntico? Los exponentes no se tapan.',
      'En 4ab y menos 9ba queda ab y ba: es lo mismo, porque el orden de los factores no cambia el producto. Son semejantes.',
      'En 5x²y y 5xy² el número es igual, pero las letras no: en uno la x va al cuadrado y en el otro la y. No son semejantes.',
      'Opuestos: semejantes con coeficientes opuestos. 8x² y menos 8x². Sumados dan 0.',
      'Al cuaderno: las dos definiciones y los ejemplos. Tres minutos.'],
   cuerpo:r=>'<p class="preg">Tápate los números de delante: ¿queda <b>lo mismo</b>?</p>'+
     BIG(Xc('4ab')+' y '+Xc('-9ba')+hid(r>=1,' → '+cL('ab')+' = '+cL('ba')+'; '+OK('semejantes ✓')))+
     BIG(Xc('5x^2y')+' y '+Xc('5xy^2')+hid(r>=2,' → '+cL(X('x^2y'))+' y '+cL(X('xy^2'))+'; '+NO('no semejantes ✗')))+
     BIG(hid(r>=3,Xc('8x^2')+' y '+Xc('-8x^2')+' → <b>opuestos</b>: '+X('8x^2+(-8x^2)')+' = 0')),
   rev:['','',''],cmin:3,cuad:CUAD2,
   nota:'Verificado: cuentas con código. Dónde es fácil equivocarse al explicar: semejantes mira solo la parte literal; el coeficiente da igual. Todos los opuestos son semejantes, pero casi ningún par de semejantes es opuesto. Error típico: 5x²y y 5xy² como semejantes por tener el mismo 5 y las mismas letras.'},

  (()=>{const M=[['7x^2',0],['-3x',1],['x^2y',2],['5x',1],['-x^2',0],['4yx^2',2]];
   const F=[['x^2'],['x'],['x^2y']];
   const L=F.map((f,i)=>({q:'Parte literal '+cL(X(f[0])),pasos:[M.filter(m=>m[1]===i).map(m=>fam(i,X(m[0]))).join(' y ')]}));
   return{id:'b2-semej-pr',sub:'2.2',ep:'2.2',parte:1,kick:K22,titulo:'Practica: agrupa por familias',min:5,solo:1,ej:L,ejHasta:0,
    g:['Seis monomios y tres familias. En el cuaderno, agrupad los semejantes. Después destapamos familia a familia con «Paso ▶».',
       'Cada familia comparte la parte literal. Fijaos en 4yx²: es de la familia de x²y, aunque las letras estén en otro orden.'],
    cuerpo:(r,st)=>{const S=L.map((_,k)=>ES(L,k,r,st));
      return'<p class="preg">Agrupa los monomios <b>semejantes</b>.</p><p class="xl" style="font-size:2.2rem;display:flex;flex-wrap:wrap;gap:.6rem 2.4rem;margin:.6rem 0 1.4rem">'+
        M.map(m=>'<span>'+(S[m[1]].n?fam(m[1],X(m[0])):X(m[0]))+'</span>').join('')+'</p>'+tarjetas(L,r,st)+
        hid(r>=1,BOX('El <b>orden</b> de las letras no importa: '+X('4yx^2')+' = '+X('4x^2y')+'.'))},
    rev:[''],
    nota:'Verificado: cuentas con código. Cada familia tiene color y subrayado propios. Errores típicos: juntar x² con x, o dejar 4yx² fuera de la familia de x²y. Formativa: no se registra.'}})(),

  (()=>{const OPT=[['A',X('3ab^2'),false,'cambia los exponentes de letra'],['B',X('-ba^2'),true,'misma parte literal: '+X('a^2b')],
     ['C',X('3a^2'),false,'falta la b'],['D',X('3a^2b^2'),false,'la b tiene otro exponente']];
   return{id:'b2-bis2',sub:'2.2',ep:'2.2',parte:1,kick:K22,titulo:'Pregunta bisagra',min:2,solo:1,
    g:['Sin hablar. Levantad la letra a la vez. Quien elige A o C suele estar mirando el número 3.',
       'La respuesta es B: ni el coeficiente ni el orden de las letras importan. Si falla más de un tercio, repetimos «tápate los números» con dos parejas.'],
    cuerpo:r=>'<p class="preg">¿Cuál es <b>semejante</b> a '+X('3a^2b')+'?</p>'+opciones(OPT,r),
    rev:[''],
    nota:'Verificado: cuentas con código. Distractores: exponentes cambiados, coeficiente igual con letra de menos y exponente distinto. Formativa, no se registra.'}})()
 ]});
})();
