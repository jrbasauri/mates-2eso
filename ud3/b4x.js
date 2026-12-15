/* UD3 Mt · Bloque 3b · Exponente negativo y números muy pequeños (solo ejercicios del libro: AF69.53, AF69.63 e) h), AF70.71 b), A76.3) — 18/11/2026
   Generado con la skill app-ud-bloque a partir de claude/MT_UD3_B4x_Plan_contenido.md (vinculante) y canon v2.1. b1.js y b4.js, modelo.
   Numeración de la app (opción D, docente 18/11/2026): punto 3.5; copias 3.5.1-3.5.3; ep:'3' en todas las pantallas. Archivo e id internos: b4x.
   Se carga detrás de b4.js y delante de b3.js (fracciones, que será el punto 4).
   Sesión: mié 25/11 (~45 min reales). Copias: 3.5.1 (cmin 3) + 3.5.2 (cmin 3) + 3.5.3 (cmin 3, F4 23/11) = 9 min (techo 10).
   Alcance: bases enteras (naturales y negativas), sin bases fraccionarias; fuera: bases distintas con el mismo exponente, factorizar bases y sacar factores de la raíz.
   Deberes: los decide el docente; el cierre deja el hueco vacío. Sin dossieres ni marca: el saber (exponente negativo, notación científica) queda fuera de acs_limites.
   7/12/2026: eliminada la capa en ucraniano (decisión del docente). Guion (g) y notas, solo en español. */
(function(){
'use strict';
const {C,CP}=window.UDH;
const {L1,hid,tb,col,pot:P,potC:PC,ES,tarjetas}=UDH.L;
const cB=h=>col('base',h),cE=h=>col('exp',h);
const OK=h=>'<span style="color:var(--ok);font-weight:700">'+h+'</span>',NO=h=>'<span style="color:var(--no);font-weight:700">'+h+'</span>';
const FR=(n,d)=>'<span style="display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;margin:0 .35em"><span style="padding:0 .4em;border-bottom:3px solid currentColor">'+n+'</span><span style="padding:0 .4em">'+d+'</span></span>';
const MU=h=>'<p class="muted">'+h+'</p>';
const NB=h=>h.replace(/ /g,'&nbsp;');
/* Una sola tarjeta de pasos numerados (sin letra de apartado) */
const STEPS=(L,k,r,st,sz)=>{const x=ES(L,k,r,st);
  return'<div class="ud-it'+(x.act?' ud-hl':'')+'" data-ek="'+k+'">'+L[k].pasos.map((h,j)=>'<div class="ud-st'+(x.n>j?'':' ud-oc')+(x.act&&x.n===j+1?' ud-new':'')+'" style="font-size:'+sz+'"><span class="ud-n">'+(j+1)+'</span><span style="flex:1;min-width:0">'+h+'</span></div>').join('')+'</div>'};

const COP=['3.5.1 Exponente negativo','3.5.2 Números muy pequeños','3.5.3 Reglas con exponente negativo'];
/* Índice del bloque: 1, 2 y 3 encendidos, 3b en curso con sus 3 copias, 4 «Potencias de fracciones», 5-6 y 7 apagados */
const idx3b=()=>{const R=[['1','Potencias de números enteros','on'],['2','Notación científica','on'],['3','Operaciones con potencias','on'],['3b','Exponente negativo y números muy pequeños','act'],['4','Potencias de fracciones','off'],['5-6','Raíz cuadrada','off'],['7','Operaciones combinadas y problemas','off']];
  return'<ul class="bloqs w">'+R.map(b=>'<li class="'+(b[2]==='on'?'':b[2])+'"><span class="rn">'+b[0]+'</span><span>'+b[1]+(b[2]==='act'?'<ul>'+COP.map(x=>'<li>'+x+'</li>').join('')+'</ul>':'')+'</span></li>').join('')+'</ul>'};
const K35='3.5 · Exponente negativo y números muy pequeños';
const RES='Resuelve uno a uno:';
const TB0='Cada fila se obtiene dividiendo entre ';

/* Tabla vertical del patrón: filas con valor visible (V) y filas que se descubren con «Paso ▶» (L, una por fila) */
const PAT=(base,V,L,r,st)=>{const S=L.map((_,k)=>ES(L,k,r,st)),H=['Potencia','Paso','Valor'];
  const fila=(q,op,val,cl,k)=>'<tr><td'+(k!=null?' data-ek="'+k+'"':'')+' class="l'+cl+'"><b style="font-size:1.9rem">'+q+'</b></td><td class="'+cl.trim()+'" style="font-size:1.5rem">'+op+'</td><td class="'+cl.trim()+'" style="font-size:1.9rem">'+val+'</td></tr>';
  const rows=V.map((v,i)=>fila(v[0],i?': '+base:'',v[1],'')).concat(L.map((it,k)=>fila(it.q,': '+base,hid(S[k].n>=1,it.pasos[0]),S[k].act?' ud-hl':'',k)));
  return'<div class="scroll"><table class="t"><tr><th>'+H[0]+'</th><th>'+H[1]+'</th><th>'+H[2]+'</th></tr>'+rows.join('')+'</table></div>'};

/* Tabla a la izquierda y lo que se va destapando a la derecha (en móvil, debajo) */
const WRAP=(t,d)=>'<div style="display:flex;gap:2.2rem;align-items:flex-start;flex-wrap:wrap">'+t+'<div style="flex:1;min-width:19rem;align-self:flex-end">'+d+'</div></div>'; /* F4 23/11/2026: la conclusión baja junto a las últimas filas de la tabla, a las que se refiere (atención dividida) */

UDH.bloque({id:'b4x',etq:'Bloque 3b · Exponente negativo y números muy pequeños',etqCopia:'Al cuaderno',fecha:'Punto 3.5',titulo:'Exponente negativo y números muy pequeños',
 resumen:'Qué significa un exponente negativo (a⁻ⁿ = 1/aⁿ, con bases enteras), cómo escribir en notación científica un número menor que 1 y cómo operar con las reglas del punto 3 cuando sale un exponente negativo.',
 apartados:[['cuaderno','Cuaderno']],
 subs:{'3.5':'Exponente negativo y números muy pequeños'},
 pantallas:[

  {id:'b4x-portada',sub:'portada',ep:'-',parte:1,kick:'UD3 · Potencias y raíz cuadrada',titulo:'Bloque 3b. Exponente negativo y números muy pequeños',min:1,
   g:['Página nueva en el cuaderno con el título «Bloque 3b. Exponente negativo y números muy pequeños». Hoy: qué significa un exponente negativo, cómo se escribe un número muy pequeño y qué pasa con las reglas del punto 3. Bolígrafo en la mesa hasta «Al cuaderno».'],
   cuerpo:idx3b()+MU('En el libro no hay teoría de este punto: solo ejercicios.'),
   nota:'Verificado: sin cuentas (portada). Portada del bloque 3b (punto 3.5 de la app; archivo b4x.js). Índice con la numeración de la app (opción D, docente 18/11/2026): 1, 2 y 3 encendidos, 3b en curso con sus 3 copias, 4 «Potencias de fracciones», «5-6» Raíz cuadrada y «7» Combinadas apagados. El libro no tiene teoría de este contenido; solo ejercicios (AF69.53, AF69.63 e) h), AF70.71 b), A76.3). Sesión del mié 25/11 (B4c en tempo-ud3), ~45 min reales. Cuaderno: página nueva con el título del bloque.'},

  (()=>{const V=[[PC(10,3),NB('1 000')],[PC(10,2),'100'],[PC(10,1),'10'],[PC(10,0),'1']];
   const L=[{q:PC(10,'−1'),pasos:['0,1 = '+FR(1,10)]},{q:PC(10,'−2'),pasos:['0,01 = '+FR(1,100)]},{q:PC(10,'−3'),pasos:['0,001 = '+FR(1,NB('1 000'))]}];
   return{id:'b4x-patron',sub:'3.5',ep:'3.5',parte:1,kick:K35,titulo:'El patrón de las potencias de 10',min:5,solo:1,ej:L,ejHasta:0,
   g:['Cada fila se obtiene dividiendo entre 10 la anterior. 10³ = 1 000, 10² = 100, 10¹ = 10, 10⁰ = 1: esto ya lo sabéis del punto 3. ¿Cuánto vale la siguiente, 10⁻¹? Que lo digan en la pizarrita antes de «Paso ▶». Igual con 10⁻² y 10⁻³: una fila cada vez, predicción antes de ver.',
      'Pregunta: ¿cuántas cifras decimales tiene 10⁻³? ¿Dónde está el 1? Que lo piensen antes de pulsar.',
      '10⁻³ = 0,001: tres cifras decimales, dos ceros y, en el lugar 3, el 1. Ojo: dos ceros, no tres; es fácil escribir 0,0001 por inercia.'],
   cuerpo:(r,st)=>'<p class="preg">'+TB0+'<b>10</b>. '+'¿Qué valor tiene la siguiente fila?'+'</p>'+WRAP(PAT('10',V,L,r,st),
     (r>=1?'<p class="preg">'+'¿Cuántas cifras decimales tiene '+PC(10,'−3')+'? ¿Dónde está el 1?'+'</p>':'')+
     (r>=2?L1(PC(10,'−3')+' = 0,001')+'<p class="xl" style="font-size:1.6rem">'+'→ <b>3</b> cifras decimales: dos ceros y, en el lugar 3, el 1'+'</p>':'')),
   rev:['',''],
   nota:'Verificado: 10³ = 1 000; 10² = 100; 10¹ = 10; 10⁰ = 1; 10⁻¹ = 0,1 = 1/10; 10⁻² = 0,01 = 1/100; 10⁻³ = 0,001 = 1/1 000; cada fila es la anterior dividida entre 10. Criterios 5.1 y 8.1. El grupo predice antes de ver cada fila (calcular antes de ver): el valor de cada fila negativa sale con «Paso ▶»; «Siguiente» destapa lo que falte y la pregunta. Dónde es fácil equivocarse al explicar: 10⁻³ = 0,001 tiene dos ceros detrás de la coma, no tres: el 1 ocupa el lugar 3; fácil escribir 0,0001 por inercia. Sin copia. Hasta 10⁻⁴ = 0,0001 (cuatro cifras decimales) queda para la práctica de la pantalla siguiente.'}})(),

  (()=>{const V=[[PC(2,3),'8'],[PC(2,2),'4'],[PC(2,1),'2'],[PC(2,0),'1']];
   const L=[{q:PC(2,'−1'),pasos:[FR(1,2)]},{q:PC(2,'−2'),pasos:[FR(1,4)]},{q:PC(2,'−3'),pasos:[FR(1,8)]}];
   return{id:'b4x-def',sub:'3.5',ep:'3.5',parte:1,kick:K35,titulo:'Exponente negativo',min:4,solo:1,ej:L,ejHasta:0,
   g:['Mismo patrón con base 2: cada fila se obtiene dividiendo entre 2. 2³ = 8, 2² = 4, 2¹ = 2, 2⁰ = 1. ¿Y 2⁻¹? Pizarrita antes de cada «Paso ▶»: 1/2, 1/4, 1/8.',
      'Fijaos: 10⁻³ = 1/10³ y 2⁻³ = 1/2³. El exponente negativo significa «1 entre la potencia con el exponente positivo». Regla: a elevado a −n es 1 entre a elevado a n, con a distinto de 0. Base en azul, exponente en naranja.',
      'Dos trampas que ya conocéis de otros temas: 2⁻³ no es −8 ni es −6. El − del exponente no cambia el signo del resultado y tampoco se multiplica base por exponente.',
      'Al cuaderno: la regla y el ejemplo. Tres minutos.'],
   cuerpo:(r,st)=>'<p class="preg">'+'Mismo patrón con base 2: cada fila se divide entre <b>2</b>.'+'</p>'+WRAP(PAT('2',V,L,r,st),
     (r>=1?L1(PC(10,'−3')+' = '+FR(1,PC(10,3))+' &nbsp;·&nbsp; '+PC(2,'−3')+' = '+FR(1,PC(2,3)))+
       '<p class="box" style="font-size:1.6rem">'+cB('a')+'<sup>'+cE('−n')+'</sup> = '+FR(1,PC('a','n'))+' &nbsp;('+cB('a')+' ≠ 0)'+'</p>':'')+
     (r>=2?'<p class="xl">'+PC(2,'−3')+' '+NO('≠ −8')+' &nbsp;·&nbsp; '+PC(2,'−3')+' '+NO('≠ −6')+'</p>'+'<p class="box" style="font-size:1.3rem">'+'El − del exponente no cambia el signo del resultado.'+'</p>':'')),
   rev:['',''],cmin:3,
   cuad:C(COP[0],[['Regla',['exponente <b>negativo</b> → <b>1 entre</b> la potencia con el exponente <b>positivo</b>',PC('a','−n')+' = '+FR(1,PC('a','n'))+' &nbsp;(a ≠ 0)','El − del exponente <b>no</b> hace negativo el resultado']]],
     '<p class="xl">'+PC(10,'−3')+' = '+FR(1,PC(10,3))+' = 0,001</p><p class="xl">'+PC(2,'−3')+' = '+FR(1,8)+'</p>'),
   nota:'Verificado: 2³ = 8; 2² = 4; 2¹ = 2; 2⁰ = 1; 2⁻¹ = 1/2; 2⁻² = 1/4; 2⁻³ = 1/8; cada fila es la anterior dividida entre 2; 10⁻³ = 1/10³ = 0,001; 2⁻³ = 1/8 > 0, distinto de −8 y de −6. Criterios 1.2 y 8.1. Copia 3.5.1, cmin 3: regla a⁻ⁿ = 1/aⁿ (a ≠ 0) y ejemplo con 10⁻³ y 2⁻³. CORREGIDO respecto al plan: el plan escribía en la copia «El resultado no es negativo», que es falso con base negativa ((−2)⁻³ = −1/8, pantalla siguiente); se copia «El − del exponente no hace negativo el resultado», que dice lo mismo para el caso de la pantalla y no contradice la base negativa. Dónde es fácil equivocarse al explicar: 2⁻³ no es negativo; el − del exponente significa «1 entre», no cambia el signo. El signo sale de base y paridad: (−2)⁻³ = −1/8; (−2)⁻² = 1/4. Preparado, no en pantalla: −2⁻² = −1/4 frente a (−2)⁻² = 1/4. No decir «el exponente negativo hace el número más pequeño»: con bases enteras vale, pero en el punto 4 (1/2)⁻² = 4 lo contradice. a ≠ 0: 0⁻¹ sería 1/0; no improvisar valor. Trampa en pantalla 2⁻³ ≠ −8 y ≠ −6 (errores típicos: «negativo = número negativo» y base por exponente).'}})(),

  (()=>{const S2='signo: base negativa y exponente ';
   const L=[
     {q:PC(5,'−2'),pasos:[FR(1,PC(5,2)),'= '+FR(1,25)],fin:FR(1,25)},
     {q:PC(10,'−4'),pasos:[FR(1,PC(10,4)),'= '+FR(1,NB('10 000'))+' = 0,0001'],fin:FR(1,NB('10 000'))+' = 0,0001'},
     {q:PC(3,'−1'),pasos:[FR(1,PC(3,1)),'= '+FR(1,3)],fin:FR(1,3)},
     {q:PC('(−2)','−3'),pasos:[FR(1,PC('(−2)',3)),'= '+FR(1,'−8')+' = <b>−'+FR(1,8)+'</b> <span style="opacity:.7;font-size:.85em">('+S2+'impar'+')</span>'],fin:'−'+FR(1,8)},
     {q:PC('(−3)','−2'),pasos:[FR(1,PC('(−3)',2)),'= '+FR(1,9)+' <span style="opacity:.7;font-size:.85em">('+S2+'par'+')</span>'],fin:FR(1,9)},
     {q:PC(7,0),pasos:['Exponente <b>0</b>, no negativo','= <b>1</b>'],fin:'1'}];
   return{id:'b4x-def-pr',sub:'3.5',ep:'3.5',parte:1,kick:K35,titulo:'Practica: exponente negativo',min:4,solo:1,ej:L,ejHasta:0,
   g:['Seis apartados, uno a uno con «Paso ▶»: primero escribimos 1 entre la potencia con exponente positivo; después el valor. Pizarrita antes de cada paso. El último es el contraste: exponente 0, no negativo.',
      'El signo lo deciden la base y la paridad del exponente, como en el punto 1; no lo decide el − del exponente. Por eso (−2)⁻³ sale negativo y (−3)⁻² positivo.'],
   cuerpo:(r,st)=>'<p class="preg">'+RES+'</p>'+(r>=1?'<p class="box">'+'El signo lo deciden la <b>base</b> y la <b>paridad</b> del exponente (punto 1), no el − del exponente.'+'</p>':'')+tarjetas(L,r,st),
   rev:[''],
   nota:'Verificado: 5⁻² = 1/5² = 1/25; 10⁻⁴ = 1/10 000 = 0,0001; 3⁻¹ = 1/3; (−2)⁻³ = 1/(−2)³ = −1/8; (−3)⁻² = 1/9; 7⁰ = 1 (contraste). Criterio 1.2. Dónde es fácil equivocarse al explicar: (1) el signo sale de base y paridad: (−2)⁻³ = −1/8 y (−3)⁻² = 1/9; el − del exponente no cambia el signo; (2) 10⁻⁴ = 0,0001 tiene tres ceros detrás de la coma y el 1 en el lugar 4; (3) 7⁰ = 1 no es negativo ni 0: se pone como contraste con el exponente negativo; (4) no confundir (−2)⁻³ con −2⁻³ (= −1/8 también, pero por otro camino; el caso −2⁻² = −1/4 frente a (−2)⁻² = 1/4 está preparado, no en pantalla). Sin actividades del libro (se reservan para deberes). Formativa: no se registra.'}})(),

  (()=>{const OPT=[['A','−8',false,'exponente negativo = número negativo'],['B','−6',false,'has multiplicado base por exponente (2 · (−3))'],['C',FR(1,8),true,''],['D','−'+FR(1,8),false,'el − del exponente no hace negativo el resultado']];
   return{id:'b4x-bisagra1',sub:'3.5',ep:'3.5',parte:1,kick:K35,titulo:'Pregunta bisagra',min:2,solo:1,
   g:['Pregunta bisagra, sin hablar: 2 elevado a −3. Cada uno elige A, B, C o D en la pizarrita y la levanta a la vez. Cuenta cuántos hay de cada letra antes de pulsar.',
      'La respuesta es C: 1 entre 2³ es 1/8. A y B son −8 y −6: error típico «negativo = número negativo» y base por exponente; D es 1/8 con signo −. Si falla más de un tercio de la clase, volvemos a la tabla de la pantalla 3 (patrón con base 2); si no, seguimos.'],
   cuerpo:r=>'<p class="preg">'+'¿Cuánto es <b>'+P(2,'−3')+'</b>?'+'</p>'+
     '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(15rem,1fr));gap:.9rem;max-width:62rem">'+OPT.map(o=>{const v=r>=1,st=v?(o[2]?'background:var(--ok-bg);border-color:var(--ok-line)':'background:var(--no-bg);border-color:var(--no)'):'border-color:var(--line)';
       return'<div style="border:2px solid;border-radius:.8rem;padding:.7rem 1rem;'+st+'"><p style="margin:0;font-size:2.2rem"><b>'+o[0]+')</b> '+o[1]+(v?' &nbsp;'+(o[2]?OK('✓'):NO('✗')):'')+'</p><p class="muted" style="margin:.2rem 0 0;font-size:1.1rem">'+hid(v,o[2]?'1 entre 2³':o[3])+'</p></div>'}).join('')+'</div>',
   rev:[''],
   nota:'Verificado: 2⁻³ = 1/2³ = 1/8; A −8 y B −6 (2 · (−3)) son falsos; D −1/8 tiene el signo mal (la base 2 es positiva); solo C vale 1/8. Criterio 1.2. Formativa, no se registra. Decisión del plan: si falla más de 1/3, volver a la tabla de la pantalla 3 (patrón con base 2). Dónde es fácil equivocarse al explicar: no corregir antes de contar las letras; cada distractor es un error típico identificable.'}})(),

  (()=>{const L=[{q:'0,00034',pasos:['Coma detrás de la 1.ª cifra <b>distinta de 0</b>: <b>3,4</b>','La coma salta <b>4</b> lugares hacia la <b>derecha</b> → exponente '+cE('−4')]}];
   return{id:'b4x-nc',sub:'3.5',ep:'3.5',parte:1,kick:K35,titulo:'Números muy pequeños',min:4,solo:1,ej:L,ejHasta:0,
   g:['Un número muy pequeño: 0,00034. Lo queremos escribir en notación científica, como los números grandes del punto 2. Con «Paso ▶»: primero ponemos la coma detrás de la primera cifra distinta de 0, que es el 3: queda 3,4. Después contamos cuántos lugares ha saltado la coma hacia la derecha: cuatro. Pizarrita antes de cada paso.',
      'Resultado: 0,00034 = 3,4 · 10⁻⁴. Comprobación: 3,4 · 0,0001 = 0,00034, porque 10⁻⁴ = 0,0001 (el patrón de la pantalla 2).',
      'Compara con el punto 2: número grande → exponente positivo; número menor que 1 → exponente negativo. Control rápido: ¿el número es menor que 1? Entonces el exponente es negativo.',
      'Al cuaderno: los dos pasos y el ejemplo. Tres minutos.'],
   cuerpo:(r,st)=>'<p class="preg">'+'Escribe en notación científica: <b>0,00034</b>'+'</p>'+STEPS(L,0,r,st,'1.9rem')+
     (r>=1?L1('0,00034 = <b>3,4 · '+PC(10,'−4')+'</b>')+'<p class="xl muted" style="font-size:1.5rem">'+'Comprobación: '+'3,4 · 0,0001 = 0,00034</p>':'')+
     (r>=2?'<p class="box">'+'Número <b>grande</b> → exponente <b>positivo</b> &nbsp;·&nbsp; Número <b>menor que 1</b> → exponente <b>negativo</b>'+'</p>':''),
   rev:['',''],cmin:3,
   cuad:CP(COP[1],[
       ['Coma detrás de la 1.ª cifra <b>distinta de 0</b>: ese es el número n'],
       ['Lugares que salta la coma <b>hacia la derecha</b>: es el exponente, <b>negativo</b>']],
     '<p class="xl">0,00034 = 3,4 · '+PC(10,'−4')+'</p>'+'<p class="xl" style="margin-top:.3rem"><span style="display:inline-flex;flex-direction:column;align-items:center;line-height:1.05;margin:0 .06em"><small style="font-size:.5em;color:var(--band);font-weight:700"></small>0</span><span style="display:inline-flex;flex-direction:column;align-items:center;line-height:1.05"><small style="font-size:.5em">&nbsp;</small><span style="opacity:.35">,</span></span><span style="display:inline-flex;flex-direction:column;align-items:center;line-height:1.05;margin:0 .06em"><small style="font-size:.5em;color:var(--band);font-weight:700">1</small>0</span><span style="display:inline-flex;flex-direction:column;align-items:center;line-height:1.05;margin:0 .06em"><small style="font-size:.5em;color:var(--band);font-weight:700">2</small>0</span><span style="display:inline-flex;flex-direction:column;align-items:center;line-height:1.05;margin:0 .06em"><small style="font-size:.5em;color:var(--band);font-weight:700">3</small>0</span><span style="display:inline-flex;flex-direction:column;align-items:center;line-height:1.05;margin:0 .06em"><small style="font-size:.5em;color:var(--band);font-weight:700">4</small>3</span><span style="display:inline-flex;flex-direction:column;align-items:center;line-height:1.05"><small style="font-size:.5em">&nbsp;</small><span style="color:var(--band);font-weight:700">,</span></span><span style="display:inline-flex;flex-direction:column;align-items:center;line-height:1.05;margin:0 .06em"><small style="font-size:.5em;color:var(--band);font-weight:700"></small>4</span> <span style="font-size:.6em">4 saltos → </span>'+PC(10,'−4')+'</p>'),
   nota:'Verificado: 0,00034 = 3,4 · 10⁻⁴; comprobación 3,4 · 0,0001 = 0,00034. Criterios 1.2 y 5.1. Copia 3.5.2, cmin 3, dos pasos numerados. Contexto opcional (geología, lo elige el docente, no está en pantalla): arena muy fina ~0,0001 m = 1 · 10⁻⁴ m [VERIFICAR intervalo en la escala que use el docente]. Dónde es fácil equivocarse al explicar: (1) contar los saltos de la coma: en 0,00034 va de detrás del 0 de las unidades a detrás del 3, pasando por 0, 0, 0 y 3 → 4 saltos; error típico: contar solo los ceros detrás de la coma (3) → 3,4 · 10⁻³ = 0,0034 ✗. Comprobación válida para todo número menor que 1: contar los ceros INCLUIDO el de las unidades (0,00034 tiene cuatro); (2) olvidar el signo del exponente (3,4 · 10⁴): control «¿el número es menor que 1? → exponente negativo»; (3) 10⁻⁴ = 0,0001 tiene tres ceros detrás de la coma. Contraste con el punto 2 en la tercera pulsación.'}})(),

  (()=>{const A='Coma detrás de la 1.ª cifra distinta de 0: ',Z=(n,x)=>'La coma salta <b>'+n+'</b> lugares → '+x;
   const L=[
     {q:'0,005',pasos:[A+'<b>5</b>',Z(3,cE('−3'))],fin:'5 · '+PC(10,'−3')},
     {q:'0,00081',pasos:[A+'<b>8,1</b>',Z(4,cE('−4'))],fin:'8,1 · '+PC(10,'−4')},
     {q:'0,0602',pasos:[A+'<b>6,02</b>',Z(2,cE('−2'))],fin:'6,02 · '+PC(10,'−2')},
     {q:'2,5 · '+PC(10,'−3'),pasos:['Exponente −3: la coma se mueve <b>3</b> lugares hacia la <b>izquierda</b>','= <b>0,0025</b>'],fin:'0,0025'},
     {q:'¿Es notación científica?'+' 0,47 · '+PC(10,'−3'),pasos:[NO('No')+': '+'0,47 es menor que 1','el número de delante tiene que ser 1 o más y menor que 10']},
     {q:'¿Es notación científica?'+' 34 · '+PC(10,'−5'),pasos:[NO('No')+': '+'34 no es menor que 10','el número de delante tiene que ser 1 o más y menor que 10']}];
   return{id:'b4x-nc-pr',sub:'3.5',ep:'3.5',parte:1,kick:K35,titulo:'Practica: números muy pequeños',min:4,solo:1,ej:L,ejHasta:0,
   g:['Seis apartados, uno a uno con «Paso ▶». Los tres primeros: de número pequeño a notación científica. El cuarto va al revés: de notación científica a número. Los dos últimos son trampas: ¿es ya notación científica? Pizarrita antes de cada paso.',
      'Repaso rápido. En el quinto, 0,47 es menor que 1: no está en notación científica. En el sexto, 34 es mayor que 10: tampoco. Solo se mira el número de delante, como en el punto 2.'],
   cuerpo:(r,st)=>'<p class="preg">'+RES+'</p>'+tarjetas(L,r,st),
   rev:[''],
   nota:'Verificado: 0,005 = 5 · 10⁻³; 0,00081 = 8,1 · 10⁻⁴; 0,0602 = 6,02 · 10⁻²; 2,5 · 10⁻³ = 0,0025; 0,47 · 10⁻³ = 4,7 · 10⁻⁴; 34 · 10⁻⁵ = 3,4 · 10⁻⁴. Atajo de ceros (contar los ceros incluido el de las unidades) coincide en 0,005 (3), 0,0602 (2) y 0,00081 (4). Criterio 1.2. Cambio F4 (23/11/2026): los dos últimos se quedan en «¿es notación científica? No + por qué», como en el punto 2; el reajuste (0,47 · 10⁻³ → 4,7 · 10⁻⁴) no se ha modelado y queda fuera de la práctica de clase. Dónde es fácil equivocarse al explicar: (1) los dos últimos son trampas de «forma»: el factor ha de estar entre 1 y 10; al corregirlo, el exponente cambia (0,47 · 10⁻³ → 4,7 · 10⁻⁴; 34 · 10⁻⁵ → 3,4 · 10⁻⁴), no se deja el exponente original; (2) en 0,0602 el cero de en medio no es la primera cifra distinta de 0: la coma va detrás del 6; (3) 2,5 · 10⁻³ = 0,0025 (no 0,025): tres saltos a la izquierda desde 2,5. Sin actividades del libro (se reservan para deberes). Formativa: no se registra.'}})(),

  (()=>{const F=(n,d)=>FR(n,d);
   return{id:'b4x-ops',sub:'3.5',ep:'3.5',parte:1,kick:K35,titulo:'Las reglas con exponente negativo',min:4,solo:1,
   g:['Recordad el cierre de la sesión del punto 3: ¿qué pasa con 2³ : 2⁵? Calculadlo vosotros por factores: escribid los tres doses entre los cinco doses y tachad los que se repiten. Pizarrita.',
      'Por factores: (2 · 2 · 2) entre (2 · 2 · 2 · 2 · 2). Se van tres doses arriba con tres abajo y quedan dos doses abajo: 1 entre 2 · 2 = 1/4. Ahora por la regla de restar exponentes: 2 elevado a 3 − 5 es 2 elevado a −2, que es 1 entre 2², 1/4.',
      'Coinciden: la regla de restar vale también cuando n es menor que m. La condición n ≥ m ya no hace falta. Las otras tres reglas del punto 3 valen igual con exponentes negativos.',
      'Al cuaderno: la idea y el ejemplo. Tres minutos.'],
   cuerpo:r=>'<p class="preg">'+'¿Cuánto es <b>'+P(2,3)+' : '+P(2,5)+'</b>? Calcúlalo por factores.'+'</p>'+
     (r>=1?'<p class="xl">'+'Por factores: '+F('2 · 2 · 2','2 · 2 · 2 · 2 · 2')+' = '+F(1,'2 · 2')+' = '+F(1,4)+'</p>'+
       '<p class="xl">'+'Por la regla: '+P(2,3)+' : '+P(2,5)+' = '+PC(2,'3 − 5')+' = '+PC(2,'−2')+' = '+F(1,PC(2,2))+' = '+F(1,4)+'</p>':'')+
     (r>=2?'<p class="box">'+'Los dos caminos <b>coinciden</b>: la regla de restar vale también con n &lt; m.'+'</p>':''),
   rev:['',''],cmin:3,
   cuad:C(COP[2],[['Reglas',['Las <b>4 reglas</b> del punto 3 valen igual con exponentes negativos','En el cociente ya no hace falta n ≥ m']]],
     '<p class="xl">'+P(2,3)+' : '+P(2,5)+' = '+PC(2,'−2')+' = '+F(1,4)+'</p>'),
   nota:'Verificado: 2³ : 2⁵ = 8 : 32 = 1/4; por factores (2·2·2)/(2·2·2·2·2) = 1/(2·2) = 1/4; por la regla 2³⁻⁵ = 2⁻² = 1/2² = 1/4. Criterios 1.2, 5.1 y 8.1. Es el puente del cierre del bloque del punto 3 (¿y si n < m?). Copia 3.5.3, cmin 3 (F4, 23/11/2026). Dónde es fácil equivocarse al explicar: (1) la copia 3.2.1 (hoy 4.2.1 en b4.js, hasta que se haga la tarea 1 de la opción D) dice «(n ≥ m)»: no mandar tachar; se amplía con 3.5.3; (2) suma de exponentes negativos: −3 + (−2) = −5 (enteros); 2⁵ : 2⁻² = 2⁷ (restar un negativo suma): fuera de la práctica, preparado por si sale; (3) 0⁻¹ sería 1/0: a ≠ 0.'}})(),

  (()=>{const L=[
     {q:PC(5,2)+' : '+PC(5,6),pasos:['Misma base: resto exponentes, 2 − 6 = '+cE('−4'),'= '+PC(5,'−4')+' = '+FR(1,625)],fin:PC(5,'−4')+' = '+FR(1,625)},
     {q:PC(3,'−2')+' · '+PC(3,5),pasos:['Misma base: sumo exponentes, −2 + 5 = '+cE('3'),'= '+PC(3,3)+' = 27'],fin:PC(3,3)+' = 27'},
     {q:'('+PC(2,'−1')+')<sup>'+cE('3')+'</sup>',pasos:['Potencia de potencia: multiplico, (−1) · 3 = '+cE('−3'),'= '+PC(2,'−3')+' = '+FR(1,8)],fin:PC(2,'−3')+' = '+FR(1,8)},
     {q:PC('(−2)',2)+' : '+PC('(−2)',5),pasos:['Misma base: resto exponentes, 2 − 5 = '+cE('−3'),'= '+PC('(−2)','−3')+' = '+FR(1,PC('(−2)',3))+' = −'+FR(1,8)],fin:PC('(−2)','−3')+' = −'+FR(1,8)},
     {q:PC(2,'−3')+' · '+PC(2,'−2'),pasos:['Misma base: sumo exponentes, −3 + (−2) = '+cE('−5'),'= '+PC(2,'−5')+' &nbsp;'+NO('(no '+P(2,'−1')+')')],fin:PC(2,'−5')}];
   return{id:'b4x-ops-pr',sub:'3.5',ep:'3.5',parte:1,kick:K35,titulo:'Practica: las reglas con exponente negativo',min:5,solo:1,ej:L,ejHasta:0,
   g:['Cinco apartados, uno a uno con «Paso ▶»: se identifica la regla, se opera con los exponentes (enteros, con signo) y se escribe el resultado. Pizarrita antes de cada paso. VÁLVULA: si falta tiempo, el último (la trampa) pasa a la RP2 del lunes 30/11.',
      'Repaso rápido. En el último, la trampa: −3 + (−2) = −5, no −1: se suman los exponentes negativos como números enteros.'],
   cuerpo:(r,st)=>'<p class="preg">'+RES+'</p>'+tarjetas(L,r,st),
   rev:[''],
   nota:'Verificado: 5² : 5⁶ = 5⁻⁴ = 1/625; 3⁻² · 3⁵ = 3³ = 27; (2⁻¹)³ = 2⁻³ = 1/8; (−2)² : (−2)⁵ = (−2)⁻³ = −1/8; 2⁻³ · 2⁻² = 2⁻⁵ (no 2⁻¹). Criterio 1.2. Cambio F4 (23/11/2026): de 7 a 5 apartados; salen 10⁻³ · 10⁻⁴ = 10⁻⁷ y 10⁵ · 10⁻⁸ = 10⁻³ = 0,001 (para deberes o RP). VÁLVULA: la trampa 2⁻³ · 2⁻² pasa a RP2 (lun 30/11) si falta tiempo. Dónde es fácil equivocarse al explicar: (1) suma de exponentes negativos: −3 + (−2) = −5 (enteros), no −1; (2) (−2)² : (−2)⁵ = (−2)⁻³ = −1/8: la base sigue siendo (−2) y el signo sale de base y paridad (exponente 3, impar); (3) (2⁻¹)³ multiplica exponentes: (−1) · 3 = −3; (4) 2⁵ : 2⁻² = 2⁷ (restar un negativo suma): fuera de la práctica, preparado por si sale. Sin actividades del libro (se reservan para deberes). Formativa: no se registra.'}})(),

  (()=>{const OPT=[['A',P(4,2),false,'has restado al revés (5 − 3)'],['B',FR(1,16),true,''],['C','−16',false,'exponente negativo = número negativo'],['D','−8',false,'base por exponente: 4 · (−2)']];
   return{id:'b4x-bisagra2',sub:'3.5',ep:'3.5',parte:1,kick:K35,titulo:'Pregunta bisagra',min:2,solo:1,
   g:['Pregunta bisagra, sin hablar: 4 al cubo entre 4 a la quinta. Cada uno elige A, B, C o D en la pizarrita y la levanta a la vez. Cuenta cuántos hay de cada letra antes de pulsar.',
      'La respuesta es B: misma base, 3 − 5 = −2, 4⁻² = 1/16. A resta al revés (5 − 3), C piensa que exponente negativo es número negativo y D multiplica base por exponente. Si falla más de un tercio de la clase, repaso en la RP2 del lunes 30/11.'],
   cuerpo:r=>'<p class="preg">'+'¿Cuánto es <b>'+P(4,3)+' : '+P(4,5)+'</b>?'+'</p>'+
     '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(15rem,1fr));gap:.9rem;max-width:62rem">'+OPT.map(o=>{const v=r>=1,st=v?(o[2]?'background:var(--ok-bg);border-color:var(--ok-line)':'background:var(--no-bg);border-color:var(--no)'):'border-color:var(--line)';
       return'<div style="border:2px solid;border-radius:.8rem;padding:.7rem 1rem;'+st+'"><p style="margin:0;font-size:2.2rem"><b>'+o[0]+')</b> '+o[1]+(v?' &nbsp;'+(o[2]?OK('✓'):NO('✗')):'')+'</p><p class="muted" style="margin:.2rem 0 0;font-size:1.1rem">'+hid(v,o[2]?'misma base: 3 − 5 = −2 → 4⁻² = 1/16':o[3])+'</p></div>'}).join('')+'</div>',
   rev:[''],
   nota:'Verificado: 4³ : 4⁵ = 64 : 1 024 = 1/16 = 4⁻²; A 4² = 16 (resta al revés, 5 − 3 = 2); C −16 (exponente negativo = número negativo); D −8 (base por exponente, 4 · (−2)); solo B vale 1/16. Criterio 1.2. Formativa, no se registra. Dónde es fácil equivocarse al explicar: no corregir antes de contar las letras; cada distractor es un error típico identificable (resta al revés, negativo = número negativo, base por exponente).'}})(),

]});
})();
