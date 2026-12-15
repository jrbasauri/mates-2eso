/* UD3 Mt · Bloque 3 (app; libro: ep. 4) · Operaciones con potencias (epígrafe 4 del libro, págs. 62-63) — 16/11/2026
   Generado con la skill app-ud-bloque a partir de claude/MT_UD3_B4_Plan_contenido.md (vinculante) y canon v2.1. b1.js, modelo.
   Corte: parte 1 (18/11) = 3.1, 3.2, exponentes 0 y 1, 3.3; parte 2 (20/11) = 3.4 y cierre.
   Copias: 3.1.1 (cmin 3, F4 23/11) + 3.2.1 (cmin 3) + 3.3.1 (cmin 2) = 8 min en la parte 1 (techo 10); 3.4.1 (cmin 3, F4 23/11) en la parte 2.
   Alcance: bases enteras, sin exponentes negativos y sin fracciones (A62.20 b, c, e, f y A63.23 b, d, f: ampliación, pendiente de la coordinación).
   Deberes: los decide el docente; el cierre deja el hueco vacío. Sin material adaptado ni dossieres: pendiente de la regla de parada.
   7/12/2026: eliminada la capa en ucraniano (decisión del docente). Guion (g) y notas, solo en español. */
/* 18/11/2026 (noche): renumerado a la opción D — Bloque 3 · Punto 3, ep:'3', subpuntos 3.1-3.4 y copias 3.x.1. Los números de las líneas de arriba son ya los de la app. Dossieres de B4: regenerar con 3.x. */
(function(){
'use strict';
const {C}=window.UDH;
const {L1,hid,tb,col,pot:P,potC:PC,tarjetas}=UDH.L;
const cB=h=>col('base',h),cE=h=>col('exp',h);
const OK=h=>'<span style="color:var(--ok);font-weight:700">'+h+'</span>',NO=h=>'<span style="color:var(--no);font-weight:700">'+h+'</span>';
/* Potencia de una potencia: (5²)⁴, con la base azul y los dos exponentes naranjas */
const PP=(b,n,m,a,z)=>(a||'(')+PC(b,n)+(z||')')+'<sup>'+cE(m)+'</sup>';
const FR=(n,d)=>'<span style="display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;margin:0 .35em"><span style="padding:0 .4em;border-bottom:3px solid currentColor">'+n+'</span><span style="padding:0 .4em">'+d+'</span></span>';
const X=h=>'<s style="text-decoration-thickness:3px;text-decoration-color:var(--no)">'+h+'</s>';
const MU=h=>'<p class="muted">'+h+'</p>';

const COP=['3.1.1 Producto de la misma base','3.2.1 Cociente de la misma base','3.3.1 Potencia de una potencia','3.4.1 Potencia de un producto o de un cociente'];
/* Índice del bloque (opción D, numeración de la app): 1 y 2 encendidos, 3 en curso, 3b «Exponente negativo», 4 «Potencias de fracciones», 5-6 y 7 apagados */
const idx4=()=>{const R=[['1','Potencias de números enteros','on'],['2','Notación científica','on'],['3','Operaciones con potencias','act'],['3b','Exponente negativo y números muy pequeños','off'],['4','Potencias de fracciones','off'],['5-6','Raíz cuadrada','off'],['7','Operaciones combinadas y problemas','off']];
  return'<ul class="bloqs w">'+R.map(b=>'<li class="'+(b[2]==='on'?'':b[2])+'"><span class="rn">'+b[0]+'</span><span>'+b[1]+(b[2]==='act'?'<ul>'+COP.map(x=>'<li>'+x+'</li>').join('')+'</ul>':'')+'</span></li>').join('')+'</ul>'};
const K41='3.1 · Producto de la misma base',K42='3.2 · Cociente de la misma base',K43='3.3 · Potencia de una potencia',K44='3.4 · Potencia de un producto o de un cociente';
const RES='Resuelve uno a uno:';

UDH.bloque({id:'b4',etq:'Bloque 3 · Operaciones con potencias',etqCopia:'Al cuaderno',fecha:'Punto 3',titulo:'Operaciones con potencias',
 resumen:'Producto y cociente de potencias de la misma base, exponentes 0 y 1, potencia de una potencia y potencia de un producto o de un cociente.',
 apartados:[['cuaderno','Cuaderno']],
 subs:{'3.1':'Producto de la misma base','3.2':'Cociente y exponentes 0 y 1','3.3':'Potencia de una potencia','3.4':'Producto y cociente elevados'},
 pantallas:[

  /* ---------- PARTE 1 · miércoles 18/11 ---------- */
  {id:'b4-portada',sub:'portada',ep:'-',parte:1,kick:'UD3 · Potencias y raíz cuadrada',titulo:'Bloque 3. Operaciones con potencias',min:1,
   g:['Página nueva en el cuaderno con el título «Bloque 3. Operaciones con potencias». Hoy, qué pasa cuando multiplicamos, dividimos o elevamos potencias. Bolígrafo en la mesa hasta «Al cuaderno».'],
   cuerpo:idx4()+MU('En el libro: punto 4 (págs. 62-63).'),
   nota:'Verificado: sin cuentas (portada). Portada del bloque 3 de la app (opción D, 18/11/2026). Epígrafe 4 del libro (págs. 62-63): la referencia al libro conserva su número. Índice con la numeración de la app: 1 y 2 encendidos, 3 en curso con sus 4 copias, 3b «Exponente negativo y números muy pequeños» y 4 «Potencias de fracciones» apagados, «5-6» Raíz cuadrada y «7» Combinadas apagados. Cuaderno: página nueva con el título del bloque.'},

  {id:'b4-abre',sub:'3.1',ep:'3.1',parte:1,marca:'3.1',kick:K41,titulo:'Dos potencias de base 2',min:3,solo:1,
   g:['Pregunta en la pizarra: 2 elevado a 5, por 2 elevado a 3. ¿Es 2 elevado a 8 o 2 elevado a 15? Votación a mano alzada, A o B, sin corregir; apunta cuántos votan cada opción.',
      'Lo resolvemos sin regla: escribimos cada potencia como producto. Cinco doses por tres doses. ¿Cuántos doses hay en total? Que los cuenten desde sus sitios: 5 + 3 = 8.',
      'Son 8 doses: 2 elevado a 8, que vale 256. La opción B, 2 elevado a 15, valdría 32 768: tendría 15 doses y solo hay 8. Con esto ya intuís la regla; la ponemos en limpio en la pantalla siguiente.'],
   cuerpo:r=>'<p class="preg">'+'¿Cuánto es <b>'+P(2,5)+' · '+P(2,3)+'</b>? Vota: &nbsp;A) '+P(2,8)+' &nbsp;·&nbsp; B) '+P(2,15)+'</p>'+
     (r>=1?L1('('+cB('2 · 2 · 2 · 2 · 2')+') · ('+cB('2 · 2 · 2')+') = '+cB('2 · 2 · 2 · 2 · 2 · 2 · 2 · 2'))+'<p class="box">'+'Cuenta los factores: <b>5 + 3 = 8</b> factores iguales a 2.'+'</p>':'')+
     (r>=2?L1(P(2,5)+' · '+P(2,3)+' = '+OK(PC(2,8)+' = 256'))+'<p class="xl">'+NO(P(2,15)+' = 32 768')+' &nbsp;<span style="font-size:1.3rem">'+'no coincide: tendría 15 factores y solo hay 8'+'</span></p>':''),
   rev:['',''],
   nota:'Verificado: 2⁵ · 2³ = 32 · 8 = 256 = 2⁸; 2¹⁵ = 32 768 ≠ 256; 5 + 3 = 8; 5 · 3 = 15 (origen del error de B). Criterios 1.2 y 8.1 (el porqué). Apertura con votación antes de la regla (plan §2), sin copia. Dónde es fácil equivocarse al explicar: anunciar «se suman los exponentes» antes de que cuenten los factores; el descubrimiento (8 doses) justifica la regla. La opción B (2¹⁵) es la multiplicación de exponentes, el error típico de la capa didáctica; no corregirla hasta contar.'},

  {id:'b4-prod',sub:'3.1',ep:'3.1',parte:1,marca:'3.1.1',kick:K41,titulo:'Producto de la misma base',min:4,solo:1,
   g:['La regla, con la condición por delante: si la base es la misma, se deja la base y se suman los exponentes. Decid siempre «misma base»: sin esa condición la regla no vale.',
      'Ejemplo 1 del libro: 2 al cuadrado por 2 al cubo. Misma base, 2 + 3 = 5, queda 2 elevado a 5. Que lo lean en voz alta.',
      'Ejemplo 2 del libro: (−4) al cuadrado por (−4). ¿Qué exponente tiene el segundo factor? El 1 no se escribe, pero está: (−4) es (−4) elevado a 1. 2 + 1 = 3. La base es (−4), con paréntesis.',
      'Al cuaderno: la regla con el ejemplo 2⁵ · 2³ = 2⁸, no 2¹⁵. Tres minutos.'],
   cuerpo:r=>'<p class="box" style="font-size:1.5rem">'+'Si la <b>base es la misma</b>: se deja la base y se <b>suman</b> los exponentes.'+'</p>'+
     L1(PC('a','n')+' · '+PC('a','m')+' = '+PC('a','n + m'))+
     (r>=1?L1(PC(2,2)+' · '+PC(2,3)+' = '+PC(2,'2 + 3')+' = '+PC(2,5)):'')+
     (r>=2?L1(PC('(−4)',2)+' · '+cB('(−4)')+' = '+PC('(−4)',2)+' · '+PC('(−4)',1)+' = '+PC('(−4)','2 + 1')+' = '+PC('(−4)',3))+MU('El exponente 1 no se escribe: (−4) = (−4)¹.'):''),
   rev:['',''],cmin:3,
   cuad:C(COP[0],[['Producto de potencias',['<b>misma base</b> → se deja la base y se <b>suman</b> los exponentes',PC('a','n')+' · '+PC('a','m')+' = '+PC('a','n + m')]]],
     '<p class="xl">'+P(2,5)+' · '+P(2,3)+' = '+PC(2,8)+' &nbsp;<span class="muted" style="font-size:1rem">'+'(no '+P(2,15)+')'+'</span></p>'),
   nota:'Verificado: 2² · 2³ = 4 · 8 = 32 = 2⁵; (−4)² · (−4) = 16 · (−4) = −64 = (−4)³; 2⁵ · 2³ = 256 = 2⁸ (no 2¹⁵ = 32 768). Criterio 1.2. Dónde es fácil equivocarse al explicar: (1) decir «se suman los exponentes» sin «si la base es la misma» (por eso la práctica siguiente trae 3² · 5³); (2) el exponente 1 invisible en (−4)² · (−4); (3) pedir la justificación: «¿por qué 2³ · 2⁴ es 2⁷? Explícalo sin decir *se suman*» (capa didáctica §6.2). Errores típicos: sumar bases (2³ · 2⁴ = 4⁷) y multiplicar exponentes cruzados. Ejemplos del libro (págs. 62-63). Copia 3.1.1, cmin 3 (F4, 23/11/2026). Cuaderno: aquí no se evalúa.'},

  (()=>{const S1=b=>'Misma base: '+cB(b),S2=h=>'Sumo: '+h;
   const L=[
     {q:PC(3,4)+' · '+PC(3,2),pasos:[S1('3'),S2('4 + 2 = '+cE('6'))],fin:PC(3,6)},
     {q:PC('(−2)',3)+' · '+PC('(−2)',4),pasos:[S1('(−2)'),S2('3 + 4 = '+cE('7'))],fin:PC('(−2)',7)},
     {q:PC(10,2)+' · '+PC(10,5),pasos:[S1('10'),S2('2 + 5 = '+cE('7'))],fin:PC(10,7)},
     {q:PC(2,3)+' · '+PC(2,4)+' · '+cB('2'),pasos:[S1('2')+' (el último 2 es 2¹)',S2('3 + 4 + 1 = '+cE('8'))],fin:PC(2,8)},
     {q:PC(3,2)+' · '+PC(5,3),pasos:['¿Misma base? '+NO('No')+': '+cB('3')+' '+'y'+' '+cB('5'),'<b>No se puede</b> simplificar']}];
   return{id:'b4-prod-pr',sub:'3.1',ep:'3.1',parte:1,kick:K41,titulo:'Practica: ¿misma base?',min:3,solo:1,ej:L,ejHasta:0,
   g:['Cinco apartados, uno a uno con «Paso ▶». Paso 1: ¿misma base? Paso 2: sumo exponentes. Pizarrita antes de cada paso. El último es la trampa: bases distintas.',
      'Repaso rápido de las cinco. Mirad el cuarto: el último 2 tiene un 1 invisible, 3 + 4 + 1 = 8. Y el quinto no se puede: 3² · 5³ no tiene misma base.'],
   cuerpo:(r,st)=>'<p class="preg">'+RES+'</p>'+tarjetas(L,r,st),
   rev:[''],
   nota:'Verificado: 3⁴ · 3² = 3⁶; (−2)³ · (−2)⁴ = (−2)⁷; 10² · 10⁵ = 10⁷; 2³ · 2⁴ · 2 = 128 · 2 = 2⁸ (3 + 4 + 1 = 8); 3² · 5³ = 9 · 125 = 1 125, que no es una potencia de 3 ni de 5 con exponentes sumados. Criterio 1.2. Práctica guiada sin actividades del libro (se reservan para deberes): tarjeta por apartado, paso 1 «¿misma base?» y paso 2 «sumo»; el último no se puede. Dónde es fácil equivocarse al explicar: 3² · 5³ no es 15⁵ (ni 15²: aquí los exponentes también difieren; con exponente igual sí hay regla, es el punto 3.4). Error típico: 2³ · 2⁴ · 2 = 2⁷ (olvidar el exponente 1). Formativa: no se registra.'}})(),

  {id:'b4-coc',sub:'3.2',ep:'3.2',parte:1,kick:K42,titulo:'Cociente de la misma base',min:4,solo:1,
   g:['3 elevado a 5 entre 3 elevado a 2, escrito como fracción: cinco treses arriba y dos abajo. ¿Qué pasa con los treses de arriba y de abajo? Que lo digan antes de pulsar.',
      'Tachamos pares: arriba quedan tres treses y abajo ninguno: 3 al cubo. Los que quedan son 5 − 2 = 3. Fijaos: se RESTAN los exponentes.',
      'Otro ejemplo del libro, con base negativa: (−5) al cubo entre (−5) al cuadrado. 3 − 2 = 1, queda (−5) elevado a 1, que es −5. Esta es la regla: aⁿ : aᵐ = aⁿ⁻ᵐ, con n mayor o igual que m (por ahora).',
      'La trampa: 7⁸ : 7². Quien ha dividido 8 entre 2 pone 7⁴. Con la regla, 8 − 2 = 6: 7⁶. Se restan, no se dividen. Todavía no copiamos: la copia 3.2.1 viene después del exponente 0.'],
   cuerpo:r=>{const f=(k,n)=>Array.from({length:n},(_,j)=>j<k?X(cB('3')):cB('3')).join(' · ');
     return'<p class="preg">'+'Calcula escribiendo los factores:'+'</p>'+
     (r>=2?L1(PC(3,5)+' : '+PC(3,2)+' = '+PC(3,3)):L1(PC(3,5)+' : '+PC(3,2)+' = '+FR(f(r>=1?2:0,5),f(r>=1?2:0,2))+(r>=1?' = '+cB('3 · 3 · 3')+' = '+PC(3,3):'')))+ /* F4 23/11/2026: a partir de la regla, la 1.ª línea se resume y la pantalla no encoge */
     (r===1?MU('Quedan 5 − 2 = 3 factores.'):'')+
     (r>=2?L1(PC('(−5)',3)+' : '+PC('(−5)',2)+' = '+PC('(−5)','3 − 2')+' = '+PC('(−5)',1)+' = −5')+'<p class="box" style="font-size:1.5rem">'+'Misma base: se deja la base y se <b>restan</b> los exponentes (por ahora, n ≥ m).'+'</p>'+L1(PC('a','n')+' : '+PC('a','m')+' = '+PC('a','n − m')):'')+
     (r>=3?L1(P(7,8)+' : '+P(7,2)+' = '+OK(PC(7,6))+' &nbsp;<span style="font-size:1.3rem">'+NO('≠ '+P(7,4))+' '+'(8 : 2 = 4: se restan, no se dividen)'+'</span>'):'')},
   rev:['','',''],
   nota:'Verificado: 3⁵ : 3² = 243 : 9 = 27 = 3³ (5 − 2 = 3); (−5)³ : (−5)² = −125 : 25 = −5 = (−5)¹ (3 − 2 = 1); 7⁸ : 7² = 7⁶ y 7⁶ ≠ 7⁴ (8 : 2 = 4 es el error típico). Criterio 1.2. Sin copia en esta pantalla: la copia 3.2.1 va tras el exponente 0. Dónde es fácil equivocarse al explicar: (1) dividir los exponentes (8 : 2) en lugar de restarlos; (2) la regla n ≥ m: si n < m aparece el exponente negativo, que no se da en este bloque (el cierre deja la pregunta abierta); (3) otra vez decir «misma base». Los treses tachados son un apoyo visual: el resultado sale de la resta. No se usa la errata del ejemplo 9 del libro («productos» en el cociente).'},

  {id:'b4-cero',sub:'3.2',ep:'3.2',parte:1,marca:'3.2.1',kick:K42,titulo:'Exponente 0 y exponente 1',min:3,solo:1,
   g:['Pregunta: 5 a la cuarta entre 5 a la cuarta. Un número dividido entre sí mismo, ¿cuánto da? Que contesten antes de pulsar.',
      'Por definición, un número entre sí mismo da 1. Con la regla de restar: 5 elevado a 4 − 4, es decir 5 elevado a 0. Las dos cosas tienen que coincidir: 5⁰ = 1. Digo siempre «un número distinto de 0»: 0⁰ no está definido y el libro no lo aclara; no afirmar que vale para todo número.',
      'Y el exponente 1: (−7) elevado a 1 es −7. El exponente 1 no se escribe. Cualquier número con exponente 1 es él mismo.',
      'Al cuaderno: la regla de la resta, a⁰ = 1, a¹ = a y los dos ejemplos. Tres minutos.'],
   cuerpo:r=>'<p class="preg">'+'¿Cuánto vale <b>'+P(5,4)+' : '+P(5,4)+'</b>?'+'</p>'+
     (r>=1?L1(P(5,4)+' : '+P(5,4)+' = <b>1</b> &nbsp;<span style="font-size:1.3rem">'+'(un número entre sí mismo)'+'</span>')+L1(P(5,4)+' : '+P(5,4)+' = '+PC(5,'4 − 4')+' = '+PC(5,0))+'<p class="box" style="font-size:1.5rem">'+'Las dos tienen que coincidir: '+PC(5,0)+' = 1'+' &nbsp;→&nbsp; '+PC('a',0)+' = 1</p>':'')+
     (r>=2?L1(PC('(−7)',1)+' = −7 &nbsp;→&nbsp; '+PC('a',1)+' = a')+MU('El exponente 1 no se escribe.'):''),
   rev:['',''],cmin:3,
   cuad:C(COP[1],[['Cociente de potencias',['<b>misma base</b> → se deja la base y se <b>restan</b> los exponentes (n ≥ m)',PC('a','n')+' : '+PC('a','m')+' = '+PC('a','n − m')]],['Exponentes 0 y 1',[PC('a',0)+' = 1 &nbsp;·&nbsp; '+PC('a',1)+' = a']]],
     '<p class="xl">'+P(7,8)+' : '+P(7,2)+' = '+PC(7,6)+' &nbsp;<span class="muted" style="font-size:1rem">'+'(no '+P(7,4)+')'+'</span></p><p class="xl">'+P(5,4)+' : '+P(5,4)+' = '+PC(5,0)+' = 1</p>'),
   nota:'Verificado: 5⁴ : 5⁴ = 625 : 625 = 1 = 5⁴⁻⁴ = 5⁰; (−7)¹ = −7. Criterios 1.2 y 8.1 (el porqué de a⁰ = 1: dos caminos que deben coincidir). Dónde es fácil equivocarse al explicar: (1) 0⁰ no está definido y el libro no pone «a ≠ 0»: en pantalla solo hay bases distintas de 0 y en voz alta se dice «un número distinto de 0»; no afirmar que vale para todo número [VERIFICAR con la coordinación si lo precisa en el cuaderno]; (2) (−5)⁰ = 1 pero −5⁰ = −1 (contraste de B1): preparado, no va en pantalla; (3) el exponente 1 invisible. Copia 3.2.1, cmin 3: regla de la resta, a⁰ y a¹ y dos ejemplos (el contraste 7⁸ : 7² = 7⁶ y 5⁴ : 5⁴ = 5⁰ = 1).'},

  (()=>{const R=h=>'Resto: '+h;
   const L=[
     {q:PC(6,7)+' : '+PC(6,3),pasos:[R('7 − 3 = '+cE('4')),'= '+PC(6,4)],fin:PC(6,4)},
     {q:PC('(−3)',5)+' : '+PC('(−3)',2),pasos:[R('5 − 2 = '+cE('3')),'= '+PC('(−3)',3)+' = <b>−27</b>'],fin:PC('(−3)',3)+' = −27'},
     {q:PC(9,4)+' : '+PC(9,4),pasos:[R('4 − 4 = '+cE('0')),'= '+PC(9,0)+' = <b>1</b>'],fin:'1'},
     {q:PC(4,5)+' : '+cB('4'),pasos:[R('5 − 1 = '+cE('4'))+' (4 = 4¹)','= '+PC(4,4)],fin:PC(4,4)}];
   return{id:'b4-coc-pr',sub:'3.2',ep:'3.2',parte:1,kick:K42,titulo:'Practica: cociente de la misma base',min:3,solo:1,ej:L,ejHasta:0,
   g:['Cuatro apartados, uno a uno con «Paso ▶»: primero restamos los exponentes, luego escribimos el resultado. Pizarrita antes de cada paso.',
      'Repaso rápido. El tercero da exponente 0: vale 1. El cuarto tiene el 1 invisible: 4⁵ : 4¹, 5 − 1 = 4.'],
   cuerpo:(r,st)=>'<p class="preg">'+RES+'</p>'+tarjetas(L,r,st),
   rev:[''],
   nota:'Verificado: 6⁷ : 6³ = 6⁴ (7 − 3 = 4); (−3)⁵ : (−3)² = (−243) : 9 = −27 = (−3)³; 9⁴ : 9⁴ = 9⁰ = 1; 4⁵ : 4 = 1 024 : 4 = 256 = 4⁴. Criterio 1.2. Sin actividades del libro (se reservan para deberes). Dónde es fácil equivocarse al explicar: en el segundo, el signo −27 sale de (−3)³ (exponente impar, contenido de B1); en el cuarto, el 1 invisible. Error típico: dividir exponentes (7 : 3). Formativa: no se registra.'}})(),

  {id:'b4-potpot',sub:'3.3',ep:'3.3',parte:1,marca:'3.3.1',kick:K43,titulo:'Potencia de una potencia',min:4,solo:1,
   g:['(5 al cuadrado) elevado a 4. ¿Qué quiere decir? Cuatro factores iguales a 5 al cuadrado. Que lo digan antes de pulsar.',
      'Escribimos las cuatro potencias: 5² · 5² · 5² · 5². Es un producto de la misma base: se suman los exponentes, 2 + 2 + 2 + 2 = 8. Queda 5⁸.',
      'Cuatro veces el 2 es 2 · 4 = 8: se multiplican los exponentes. (aⁿ)ᵐ = aⁿ·ᵐ. Ojo con confundirlo con el producto: aquí hay un solo paréntesis y una sola base; en el producto había dos potencias.',
      'Al cuaderno: la regla con el ejemplo (5²)⁴ = 5⁸. Dos minutos.'],
   cuerpo:r=>'<p class="preg">'+'¿Qué significa <b>'+PP(5,2,4)+'</b>?'+'</p>'+
     (r>=1?'<p>'+'Elevar '+PC(5,2)+' a 4: cuatro factores iguales a '+PC(5,2)+'.'+'</p>'+L1(PP(5,2,4)+' = '+PC(5,2)+' · '+PC(5,2)+' · '+PC(5,2)+' · '+PC(5,2)+' = '+PC(5,'2 + 2 + 2 + 2')+' = '+PC(5,8)):'')+
     (r>=2?'<p class="box" style="font-size:1.5rem">'+'Se deja la base y se <b>multiplican</b> los exponentes.'+'</p>'+L1(PP('a','n','m')+' = '+PC('a','n · m'))+MU('2 · 4 = 8'):''),
   rev:['',''],cmin:2,
   cuad:C(COP[2],[['Regla',['se deja la base y se <b>multiplican</b> los exponentes',PP('a','n','m')+' = '+PC('a','n · m')]]],
     '<p class="xl">'+PP(5,2,4)+' = '+PC(5,8)+'</p>'),
   nota:'Verificado: (5²)⁴ = 25⁴ = 390 625 = 5⁸; 5² · 5² · 5² · 5² = 5⁸ (2 + 2 + 2 + 2 = 8 = 2 · 4). Criterio 1.2. Dónde es fácil equivocarse al explicar: (1) confundir con el producto de la misma base (se suman) y con (a · b)ⁿ del punto 3.4; (2) el desarrollo con cuatro factores es la justificación: sin él la regla «se multiplican» parece arbitraria; (3) 5²⁺²⁺²⁺² se lee como suma de cuatro exponentes, no como un exponente de cuatro cifras. Errores típicos: (5²)⁴ = 5⁶ (sumar) y 5²⁴ o 25⁴ (mal leídos). Copia 3.3.1, cmin 2.'},

  (()=>{const M=h=>'Multiplico: '+h;
   const L=[
     {q:PP(2,3,2),pasos:[M('3 · 2 = '+cE('6')),'= '+PC(2,6)],fin:PC(2,6)},
     {q:PP('(−2)',2,3,'[',']'),pasos:[M('2 · 3 = '+cE('6')),'= '+PC('(−2)',6)],fin:PC('(−2)',6)},
     {q:PP(10,4,3),pasos:[M('4 · 3 = '+cE('12')),'= '+PC(10,12)],fin:PC(10,12)},
     {q:PP(3,5,0),pasos:[M('5 · 0 = '+cE('0')),'= '+PC(3,0)+' = <b>1</b>'],fin:'1'}];
   return{id:'b4-potpot-pr',sub:'3.3',ep:'3.3',parte:1,kick:K43,titulo:'Practica: potencia de una potencia',min:3,solo:1,ej:L,ejHasta:0,
   g:['Cuatro apartados, uno a uno con «Paso ▶»: multiplico los exponentes y escribo la potencia. Pizarrita antes de cada paso. Válvula: si falta tiempo, esta pantalla pasa al viernes.',
      'Repaso rápido. El segundo lleva corchete: la base es (−2). El último da exponente 0: vale 1.'],
   cuerpo:(r,st)=>'<p class="preg">'+RES+'</p>'+tarjetas(L,r,st),
   rev:[''],
   nota:'Verificado: (2³)² = 2⁶ (3 · 2 = 6); [(−2)²]³ = (−2)⁶ (2 · 3 = 6); (10⁴)³ = 10¹² (4 · 3 = 12); (3⁵)⁰ = 3⁰ = 1 (5 · 0 = 0). Criterio 1.2. VÁLVULA: si el 18/11 falta tiempo, esta pantalla se pasa al viernes (plan §9). Sin actividades del libro. Dónde es fácil equivocarse al explicar: [(−2)²]³ = (−2)⁶ = 64 (positivo, exponente par); no confundir con −2⁶. Los corchetes marcan el paréntesis interior; la base sigue siendo (−2). Formativa: no se registra.'}})(),

  (()=>{const OPT=[['A',PC(2,7),true,''],['B',PC(2,12),false,'has multiplicado los exponentes (3 · 4)'],['C',PC(4,7),false,'has multiplicado las bases (2 · 2)'],['D',PC(4,12),false,'has hecho las dos cosas']];
   return{id:'b4-bisagra',sub:'3.3',ep:'3.3',parte:1,kick:K43,titulo:'Pregunta bisagra',min:3,solo:1,
   g:['Pregunta bisagra, sin hablar: 2 al cubo por 2 a la cuarta. Cada uno elige A, B, C o D en la pizarrita y la levanta a la vez. Cuenta cuántos hay de cada letra antes de pulsar.',
      'La respuesta es A: misma base, 3 + 4 = 7. B multiplica los exponentes, C multiplica las bases, D hace las dos cosas. Si falla más de un tercio de la clase, repaso el viernes antes de 3.4; si no, seguimos.'],
   cuerpo:(r)=>'<p class="preg">'+'¿Cuánto es <b>'+P(2,3)+' · '+P(2,4)+'</b>?'+'</p>'+
     '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(15rem,1fr));gap:.9rem;max-width:62rem">'+OPT.map(o=>{const v=r>=1,st=v?(o[2]?'background:var(--ok-bg);border-color:var(--ok-line)':'background:var(--no-bg);border-color:var(--no)'):'border-color:var(--line)';
       return'<div style="border:2px solid;border-radius:.8rem;padding:.7rem 1rem;'+st+'"><p style="margin:0;font-size:2.2rem"><b>'+o[0]+')</b> '+o[1]+(v?' &nbsp;'+(o[2]?OK('✓'):NO('✗')):'')+'</p><p class="muted" style="margin:.2rem 0 0;font-size:1.1rem">'+hid(v,o[2]?'misma base: 3 + 4 = 7':o[3])+'</p></div>'}).join('')+'</div>',
   rev:[''],
   nota:'Verificado: 2³ · 2⁴ = 8 · 16 = 128 = 2⁷; B 2¹² = 4 096 (3 · 4 = 12); C 4⁷ = 16 384 (2 · 2 = 4); D 4¹² = 16 777 216; solo A vale 128. Criterio 1.2. Pregunta bisagra del plan (capa didáctica §6.2): cada distractor es un error típico identificable (B multiplica exponentes, C multiplica bases, D ambos). Decisión: si falla más de 1/3, repaso el viernes antes de 3.4. Dónde es fácil equivocarse al explicar: no corregir antes de contar las letras; B es el error de la apertura (2¹⁵). Formativa: no se registra.'}})(),

  /* ---------- PARTE 2 · viernes 20/11 ---------- */
  {id:'b4-prodpot',sub:'3.4',ep:'3.4',parte:2,marca:'3.4.1',kick:K44,titulo:'Potencia de un producto o de un cociente',min:5,solo:1,
   g:['¿(5 · 2) a la cuarta es lo mismo que 5⁴ · 2⁴? Que piensen cuál de los dos caminos es más corto antes de calcular.',
      'Las dos dan 10 000. Camino 1: primero el paréntesis, 5 · 2 = 10, 10⁴. Camino 2: cada factor por separado, 625 por 16. Mismo resultado.',
      'Ahora con un cociente: (6 : 2) al cubo y 6³ : 2³. Que calculen los dos antes de pulsar.',
      'Las dos dan 27. Camino 1: 6 : 2 = 3, 3³ = 27. Camino 2: 216 : 8 = 27. La regla: se eleva cada factor. Solo vale para productos y cocientes, no para sumas: (2 + 3)² es 25, no 2² + 3² = 13.',
      'Al cuaderno: la regla con el ejemplo (5 · 2)⁴ = 5⁴ · 2⁴ = 10 000. Tres minutos.'],
   cuerpo:r=>{const A='('+cB('5')+' · '+cB('2')+')<sup>'+cE('4')+'</sup>',Bq='('+cB('6')+' : '+cB('2')+')<sup>'+cE('3')+'</sup>';
     const H='<th></th><th>Primero el paréntesis</th><th>Cada factor por separado</th>';
     return'<p class="preg">'+'¿Dan lo mismo los dos caminos?'+'</p>'+
     '<div class="ud-tab ud-big">'+tb([[H],
       ['<td class="l"><b>'+'Producto'+'</b></td><td class="l">'+A+hid(r>=1,' = '+PC(10,4)+' = 10 000')+'</td><td class="l">'+PC(5,4)+' · '+PC(2,4)+hid(r>=1,' = 625 · 16 = 10 000')+'</td>'],
       ['<td class="l"><b>'+'Cociente'+'</b></td><td class="l">'+hid(r>=2,Bq+hid(r>=3,' = '+PC(3,3)+' = 27'))+'</td><td class="l">'+hid(r>=2,PC(6,3)+' : '+PC(2,3)+hid(r>=3,' = 216 : 8 = 27'))+'</td>']])+'</div>'+
     (r>=3?'<p class="box" style="font-size:1.4rem">'+'Los dos caminos dan el mismo resultado.'+'</p>':'')},
   rev:['','',''],cmin:3,
   cuad:C(COP[3],[['Producto y cociente elevados',['se eleva <b>cada factor</b> al exponente','('+cB('a')+' · '+cB('b')+')<sup>'+cE('n')+'</sup> = '+PC('a','n')+' · '+PC('b','n'),'('+cB('a')+' : '+cB('b')+')<sup>'+cE('n')+'</sup> = '+PC('a','n')+' : '+PC('b','n')]]],
     '<p class="xl">('+cB('5')+' · '+cB('2')+')<sup>'+cE('4')+'</sup> = '+PC(5,4)+' · '+PC(2,4)+' = 10 000</p>'),
   nota:'Verificado: (5 · 2)⁴ = 10⁴ = 10 000; 5⁴ · 2⁴ = 625 · 16 = 10 000; (6 : 2)³ = 3³ = 27; 6³ : 2³ = 216 : 8 = 27. Cambio F4 (23/11/2026): el cociente de la introducción pasa de (8 : (−4))³ a (6 : 2)³ para no juntar dos novedades (cociente y signo); la conclusión sale al completar la tabla; copia a cmin 3. Criterio 1.2. Dónde es fácil equivocarse al explicar: (1) la regla vale para productos y cocientes, NO para sumas: (2 + 3)² = 25 ≠ 2² + 3² = 13 (capa didáctica §7.3); no va en pantalla pero hay que decirlo; (2) si alguien prueba un cociente con negativo, el paréntesis: (−4)³ = −64, no −4³ (ya no está en pantalla); (3) en la lectura inversa (3⁴ · 2⁴ = 6⁴) hace falta el MISMO exponente. Los dos caminos del cociente se calculan antes de ver el resultado (pulsación aparte). Copia 3.4.1, cmin 3 (F4, 23/11/2026).'},

  (()=>{const E=h=>'Elevo cada factor: '+h;
   const L=[
     {q:'('+cB('3')+' · '+cB('5')+')<sup>'+cE('2')+'</sup>',pasos:[E(PC(3,2)+' · '+PC(5,2)),'= 9 · 25 = <b>225</b>'],fin:'225'},
     {q:'['+cB('(−2)')+' · '+cB('5')+']<sup>'+cE('3')+'</sup>',pasos:[E(PC('(−2)',3)+' · '+PC(5,3)),'= (−8) · 125 = <b>−1 000</b>'],fin:'−1 000'},
     {q:'('+cB('12')+' : '+cB('4')+')<sup>'+cE('3')+'</sup>',pasos:[E(PC(12,3)+' : '+PC(4,3)),'= 1 728 : 64 = <b>27</b>'],fin:'27'},
     {q:PC(2,4)+' · '+PC(5,4),pasos:['Mismo exponente: '+cE('4')+' → '+'agrupo las bases','= ('+cB('2')+' · '+cB('5')+')<sup>'+cE('4')+'</sup> = '+PC(10,4)],fin:PC(10,4)},
     {q:PC(3,2)+' · '+PC(5,3),pasos:['Ni la base ni el exponente coinciden','<b>No se puede</b> simplificar']}];
   return{id:'b4-prodpot-pr',sub:'3.4',ep:'3.4',parte:2,kick:K44,titulo:'Practica: potencia de un producto o de un cociente',min:5,solo:1,ej:L,ejHasta:0,
   g:['Cinco apartados, uno a uno con «Paso ▶». En los tres primeros se eleva cada factor; en el cuarto se lee la regla al revés; el quinto es la trampa. Pizarrita antes de cada paso.',
      'Repaso rápido. El cuarto: mismo exponente, se agrupan las bases. El quinto no se puede: no hay ni misma base ni mismo exponente.'],
   cuerpo:(r,st)=>'<p class="preg">'+RES+'</p>'+tarjetas(L,r,st),
   rev:[''],
   nota:'Verificado: (3 · 5)² = 3² · 5² = 9 · 25 = 225; [(−2) · 5]³ = (−10)³ = −1 000 = (−2)³ · 5³ = (−8) · 125; (12 : 4)³ = 3³ = 27 = 12³ : 4³ = 1 728 : 64; 2⁴ · 5⁴ = (2 · 5)⁴ = 10⁴; 3² · 5³ = 1 125, no se agrupa (bases y exponentes distintos). Criterio 1.2. Sin actividades del libro (se reservan para deberes). Dónde es fácil equivocarse al explicar: el cuarto es la regla leída al revés y exige el MISMO exponente (2⁴ · 5³ no se agrupa); el quinto repite la trampa de 3.1 (3² · 5³), ahora con la razón completa. Formativa: no se registra.'}})(),

]});
})();
