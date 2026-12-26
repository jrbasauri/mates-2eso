/* UD4 Mt · Bloque 3 · Operaciones con monomios (libro pp. 80-81) — 24/12/2026. Canon v2.2.
   Copias: sesión a 3.1.1 (cmin 3) + 3.2.1 (cmin 3) = 6 min. Colores: coeficiente azul, parte literal naranja. */
(function(){
'use strict';
const {CP}=window.UDH;
const {X,idxU,opciones,tarjetas,hid,col,ES,tb,OK,NO,BOX,MU}=window.UDH.L;
const Xc=t=>X(t,{col:1}),cK=h=>col('coef',h),cL=h=>col('lit',h);
const BIG=h=>'<p class="xl" style="margin:.5rem 0">'+h+'</p>';
const COP=['3.1.1 Sumar y restar monomios','3.2.1 Multiplicar y dividir monomios'];
const K31='3.1 Suma y resta',K32='3.2 Producto y división';

/* x + x (dos segmentos seguidos) y x · x (cuadrado de lado x) */
const FIG=()=>{const c=(window.APP.colores||{}).lit;
  return'<svg viewBox="0 0 620 230" role="img" aria-label="Dos segmentos de longitud x seguidos y un cuadrado de lado x" fill="currentColor" font-size="30" font-weight="700" style="display:block;width:100%;max-width:46rem;height:auto">'+
  '<g stroke="'+c+'" stroke-width="8"><path d="M20 110H170"/><path d="M178 110H328"/></g>'+
  '<g stroke="currentColor" stroke-width="3"><path d="M20 96V124M174 96V124M332 96V124"/></g>'+
  '<text x="96" y="86" text-anchor="middle">x</text><text x="254" y="86" text-anchor="middle">x</text>'+
  '<rect x="430" y="30" width="150" height="150" fill="'+c+'" fill-opacity=".16" stroke="currentColor" stroke-width="3"/>'+
  '<text x="505" y="216" text-anchor="middle">x</text><text x="410" y="115" text-anchor="middle">x</text></svg>'};

const CUAD1=CP(COP[0],[['Compruebo que son <b>semejantes</b>.'],['Sumo o resto los '+cK('coeficientes')+', con su signo.'],['Dejo la <b>misma</b> '+cL('parte literal')+'.']],
  '<p class="xl">'+Xc('7x^2+2x^2')+' = '+Xc('9x^2')+'</p><p class="xl">'+Xc('6x^2+5x')+': no se puede reducir</p>',
  'Si no son semejantes, se deja como está.');
const CUAD2=CP(COP[1],[['Pongo el <b>signo</b>.'],['Multiplico o divido los '+cK('coeficientes')+'.'],['Letra a letra: al multiplicar <b>sumo</b> los exponentes; al dividir los <b>resto</b>.']],
  '<p class="xl">'+Xc('3x^2*4x^3')+' = '+Xc('12x^5')+'</p><p class="xl">'+Xc('12x^5y^2:(4x^2y)')+' = '+Xc('3x^3y')+'</p>',
  'Para multiplicar o dividir no hace falta que sean semejantes.');

window.UDH.bloque({id:'b3',etq:'Bloque 3: Operaciones con monomios',etqCopia:'Al cuaderno',fecha:'pp. 80-81',titulo:'Operaciones con monomios',
 resumen:'Suma y resta de monomios semejantes; producto y división de monomios; contraste entre las cuatro operaciones.',
 apartados:[['cuaderno','Cuaderno']],
 subs:{'3.1':'Suma y resta','3.2':'Producto y división'},
 pantallas:[
  {id:'b3-portada',sub:'portada',ep:'3.1',parte:1,kick:'UD4: Expresiones algebraicas',titulo:'Bloque 3. Operaciones con monomios',min:1,
   g:['Título del bloque en el cuaderno. Hoy van juntas la suma y el producto a propósito, para no confundirlos.'],
   cuerpo:idxU('b3',COP)+MU('En el libro: pp. 80-81.')+'<p class="box"><b>Deberes</b> (libro): pág. 80, act. 8 (a, b, d, g, h); pág. 81, act. 11 (b, c); pág. 90, act. 58.</p>',
   nota:'Verificado: cuentas con código. Reserva de deberes: A80.9.'},

  {id:'b3-abre',sub:'3.1',ep:'3.1',parte:1,marca:'3.1',kick:K31,titulo:'¿Es lo mismo?',min:3,solo:1,
   g:['x + x y x · x. ¿Valen lo mismo? Probad con x = 5 en la pizarrita.',
      'Con x = 5: la suma da 10 y el producto 25. En el dibujo: dos segmentos seguidos frente a un cuadrado.',
      'x + x es 2x, una longitud. x · x es x al cuadrado, un área. Con x = 2 coincidirían, por eso no probamos con 2.'],
   cuerpo:r=>'<p class="preg">¿'+X('x+x')+' y '+X('x*x')+' son lo mismo? Prueba con <b>x = 5</b>.</p>'+FIG()+
     '<div style="display:flex;flex-wrap:wrap;gap:1rem 5rem">'+
     '<div>'+BIG(cL('x + x')+hid(r>=1,' → 5 + 5 = <b>10</b>'))+BIG(hid(r>=2,X('x+x')+' = '+OK(X('2x'))))+'</div>'+
     '<div>'+BIG(cL('x · x')+hid(r>=1,' → 5 · 5 = <b>25</b>'))+BIG(hid(r>=2,X('x*x')+' = '+OK(X('x^2'))))+'</div></div>',
   rev:['',''],
   nota:'Verificado: cuentas con código. Dónde es fácil equivocarse al explicar: x² no es 2x. Con x = 0 o x = 2 coinciden: comprobar siempre con 3 o más.'},

  {id:'b3-suma',sub:'3.1',ep:'3.1',parte:1,marca:'3.1.1',kick:K31,titulo:'Sumar y restar monomios',min:5,solo:1,
   g:['7 veces x al cuadrado más 2 veces x al cuadrado. ¿Cuántas veces x al cuadrado tengo?',
      '7 veces una cantidad más 2 veces la misma cantidad son 9 veces esa cantidad. El exponente no cambia: la cantidad sigue siendo x al cuadrado.',
      '4y menos y: la y sola es 1y. Quito una y de cuatro y quedan 3y. No queda 4.',
      '6x² más 5x: x al cuadrado y x son cantidades distintas. Se deja así, y es una respuesta terminada.',
      'Al cuaderno: los tres pasos y el ejemplo. Tres minutos.'],
   cuerpo:r=>'<p class="preg">¿Cuándo se pueden juntar dos monomios?</p>'+
     BIG(Xc('7x^2+2x^2')+hid(r>=1,' = (7 + 2) '+cL(X('x^2'))+' = '+OK(X('9x^2'))))+
     BIG(hid(r>=2,Xc('4y-y')+' = '+X('4y-1y')+' = '+OK(X('3y'))))+
     BIG(hid(r>=3,Xc('6x^2+5x')+' → <b>no son semejantes</b>: está terminado'))+
     hid(r>=1,BOX('7 veces una cantidad más 2 veces la misma cantidad: 9 veces esa cantidad.')),
   rev:['','',''],cmin:3,cuad:CUAD1,
   nota:'Verificado: cuentas con código. Es la distributiva: (7 + 2)x². Dónde es fácil equivocarse al explicar: no presentar la letra como un objeto; es siempre un número. Errores típicos: 4y − y = 4; 7x² + 2x² = 9x⁴; 6x² + 5x = 11x³.'},

  (()=>{const L=[
     {q:Xc('5ab-8ab'),fin:X('-3ab'),pasos:['semejantes: 5 − 8 = −3','la parte literal '+cL('ab')+' no cambia']},
     {q:Xc('x^3+x^3'),fin:X('2x^3'),pasos:['son 1 + 1 veces '+cL(X('x^3')),'sumar <b>no</b> cambia el exponente']},
     {q:Xc('4x+5'),pasos:['no son semejantes: <b>no se puede</b>','con x = 3: '+X('4x+5')+' = 17, pero 9x = 27']},
     {q:Xc('3a-2b+a+5b'),fin:X('4a+3b'),pasos:['las a: 3a + a = 4a','las b: −2b + 5b = 3b']}];
   return{id:'b3-suma-pr',sub:'3.1',ep:'3.1',parte:1,kick:K31,titulo:'Practica: reducir',min:5,solo:1,ej:L,ejHasta:0,
    g:['Reducid cada expresión. Uno a uno con «Paso ▶», pizarrita antes de cada paso. Puede haber alguna que no se pueda.',
       'La c) es la trampa: 4x + 5 no es 9x. Basta probar con x = 3: 17 frente a 27.'],
    cuerpo:(r,st)=>'<p class="preg">Reduce, si se puede.</p>'+tarjetas(L,r,st)+
      hid(r>=1,BOX('Solo se juntan los <b>semejantes</b>. Si no lo son, la respuesta ya está terminada.')),
    rev:[''],
    nota:'Verificado: cuentas con código. Errores típicos: 4x + 5 = 9x; x³ + x³ = x⁶; en la d), juntar a con b. Formativa: no se registra.'}})(),

  {id:'b3-prod',sub:'3.2',ep:'3.2',parte:1,kick:K32,titulo:'Multiplicar y dividir monomios',min:5,solo:1,
   g:['Ahora multiplicamos. ¿Hace falta que sean semejantes? Pensad en 3 · x · x · 4 · x · x · x.',
      'Un monomio es un producto y los factores se reordenan: 3 por 4 es 12, y las x son 2 más 3, cinco.',
      'Signo, números y letra a letra: menos por más, menos; 5 por 3, 15; a: 2 más 1; b: 1 más 4.',
      'Al dividir se dividen los coeficientes y se restan los exponentes: 12 entre 4 es 3; x: 5 menos 2; y: 2 menos 1.',
      'Al cuaderno: los tres pasos y el ejemplo. Tres minutos.'],
   cuerpo:r=>'<p class="preg">¿Qué pasa con los <b>números</b> y con los <b>exponentes</b>?</p>'+
     BIG(Xc('3x^2*4x^3')+hid(r>=1,' = 3 · 4 · x · x · x · x · x = '+OK(X('12x^5'))))+
     BIG(hid(r>=2,Xc('-5a^2b*3ab^4')+' = '+OK(X('-15a^3b^5'))))+
     BIG(hid(r>=3,Xc('12x^5y^2:(4x^2y)')+' = '+OK(X('3x^3y'))))+
     hid(r>=3,BOX('Al multiplicar, los exponentes se <b>suman</b>. Al dividir, se <b>restan</b>.')),
   rev:['','',''],cmin:3,cuad:CUAD2,
   nota:'Verificado: cuentas con código. Regla de potencias de la unidad 3. Dónde es fácil equivocarse al explicar: en 3ab⁴ la a tiene exponente 1; el divisor va entre paréntesis. Dividir solo tiene sentido si el divisor no vale 0, y si un exponente saliera negativo el resultado no es un monomio: se deja como fracción.'},

  (()=>{const L=[
     {q:Xc('-6x^2*2x^3'),fin:X('-12x^5'),pasos:['números: −6 · 2 = −12','exponentes: 2 + 3 = 5']},
     {q:Xc('15a^4b:(5a^2)'),fin:X('3a^2b'),pasos:['números: 15 : 5 = 3','a: 4 − 2 = 2; la b se queda']},
     {q:Xc('(3x)^2'),fin:X('9x^2'),pasos:['= '+X('3x*3x'),'el cuadrado afecta al 3 y a la x']},
     {q:Xc('6a^3:(6a^3)'),fin:'1',pasos:['números: 6 : 6 = 1','a: 3 − 3 = 0 → queda <b>1</b>, no 0']}];
   return{id:'b3-prod-pr',sub:'3.2',ep:'3.2',parte:1,kick:K32,titulo:'Practica: multiplicar y dividir',min:5,solo:1,ej:L,ejHasta:0,
    g:['Cuatro cuentas, una a una con «Paso ▶». Antes de cada una decid: ¿sumo o resto exponentes?',
       'Las dos trampas: en (3x)² el cuadrado afecta también al 3; y algo dividido entre sí mismo es 1, no 0.'],
    cuerpo:(r,st)=>'<p class="preg">Calcula. Los divisores no valen 0.</p>'+tarjetas(L,r,st)+
      hid(r>=1,BOX('Primero el <b>signo</b>, luego los <b>números</b> y luego las <b>letras</b>.')),
    rev:[''],
    nota:'Verificado: cuentas con código. Errores típicos: −6x² · 2x³ = −12x⁶; (3x)² = 3x²; 6a³ : (6a³) = 0. Formativa: no se registra.'}})(),

  (()=>{const L=[
     {o:'Suma',q:'6x^2+2x^2',s:'8x^2',e:'no cambian'},
     {o:'Resta',q:'6x^2-2x^2',s:'4x^2',e:'no cambian'},
     {o:'Producto',q:'6x^2*2x^2',s:'12x^4',e:'se <b>suman</b>: 2 + 2'},
     {o:'División',q:'6x^2:(2x^2)',s:'3',e:'se <b>restan</b>: 2 − 2 = 0'}]
     .map(o=>({o:o.o,q:Xc(o.q),pasos:['<b>'+X(o.s)+'</b>',o.e]}));
   return{id:'b3-contraste',sub:'3.2',ep:'3.2',parte:1,kick:K32,titulo:'Las cuatro, frente a frente',min:3,solo:1,ej:L,ejHasta:0,
    g:['Los mismos dos monomios, 6x² y 2x², con las cuatro operaciones. Rellenamos fila a fila: resultado y qué pasa con los exponentes.',
       'Los exponentes solo cambian al multiplicar y al dividir. Al sumar o restar contamos cuántas veces tenemos x².'],
    cuerpo:(r,st)=>{const S=L.map((_,k)=>ES(L,k,r,st));
      const T=H=>tb([H.map(h=>'<th>'+h+'</th>')].concat(L.map((it,k)=>{const cl=S[k].act||S[k].foc?' class="ud-hl"':'',td=h=>'<td data-ek="'+k+'"'+cl+'>'+h+'</td>';
        return[td(it.o),td(it.q),td(hid(S[k].n>=1,it.pasos[0])),td(hid(S[k].n>=2,it.pasos[1]))]})));
      return'<p class="preg">¿Cuándo <b>cambian</b> los exponentes?</p><div class="ud-tab ud-wide ud-big">'+T(['Operación','Cuenta','Resultado','Exponentes'])+'</div>'+
        '<div class="ud-tab ud-narrow">'+T(['Op.','Cuenta','Da','Expon.'])+'</div>'+
        hid(r>=1,BOX('Sumar y restar: el exponente <b>no cambia</b>. Multiplicar: se suman. Dividir: se restan.'))},
    rev:[''],
    nota:'Verificado: cuentas con código. Error típico: aplicar la regla del producto a la suma (6x² + 2x² = 8x⁴). La división supone x distinto de 0.'}})(),

  (()=>{const L=[
     {q:X('x^2*x^3')+' = '+X('x^6'),pasos:[NO('✗')+' ha multiplicado los exponentes',X('x*x')+' · '+X('x*x*x')+' = '+OK(X('x^5'))]},
     {q:X('2a+3b')+' = '+X('5ab'),pasos:[NO('✗')+' no son semejantes',OK(X('2a+3b'))+': no se puede reducir']}];
   return{id:'b3-error',sub:'3.2',ep:'3.2',parte:1,kick:K32,titulo:'Encuentra el error',min:3,solo:1,ej:L,ejHasta:0,
    g:['Estas dos cuentas están mal. En parejas, un minuto: qué ha hecho mal quien las escribió y cómo se hace.',
       'En la primera, al multiplicar se suman los exponentes. En la segunda, se ha juntado lo que no es semejante: probad con a = 3 y b = 4, da 18 y no 60.'],
    cuerpo:(r,st)=>'<p class="preg">¿Dónde está el <b>error</b>?</p>'+tarjetas(L,r,st)+
      hid(r>=1,BOX('Antes de operar, mira el signo: ¿<b>sumo</b> o <b>multiplico</b>?')),
    rev:[''],
    nota:'Verificado: cuentas con código. Los dos errores más persistentes: regla cruzada de exponentes y juntar no semejantes. Formativa.'}})(),

  (()=>{const OPT=[['A',X('8x^4'),false,'ha sumado los exponentes'],['B',X('8x^2'),true,'5 + 3 = 8 veces '+X('x^2')],
     ['C',X('15x^4'),false,'ha multiplicado en vez de sumar'],['D',X('8x'),false,'ha cambiado la parte literal']];
   return{id:'b3-bis',sub:'3.2',ep:'3.2',parte:1,kick:K32,titulo:'Pregunta bisagra',min:2,solo:1,
    g:['Sin hablar y sin calculadora. Levantad la letra a la vez y contad cuántos hay de cada una.',
       'La respuesta es B. Si hay muchas A o C, volved a la tabla de las cuatro operaciones.'],
    cuerpo:r=>'<p class="preg">¿Cuánto es '+X('5x^2+3x^2')+'?</p>'+opciones(OPT,r),
    rev:[''],
    nota:'Verificado: cuentas con código. Cada distractor es un error típico: exponentes sumados, producto en lugar de suma, parte literal cambiada. Formativa, no se registra.'}})()
 ]});
})();
