/* UD3 Mt · Bloque 5 (app) · Raíz cuadrada (libro: pp. 64-66) — 01/12/2026
   Generado con la skill app-ud-bloque a partir de claude/MT_UD3_B5_Plan_contenido.md (vinculante), canon v2.2 y anexo de idiomas v5. b3.js, modelo.
   PARTE A (sesión B5a, 01/12/2026): pantallas 1-8 (5.1 raíz exacta y 5.2 raíz entera), parte:1.
   PARTE B (sesión B5b, 05/12/2026): pantallas 9-15 (5.3 aproximación decimal por defecto y 6 raíz de fracciones), parte:2.
   Se carga detrás de b3.js. Copias: sesión a 5.1.1 (cmin 3) + 5.2.1 (cmin 3) = 6 min · sesión b 5.3.1 (cmin 3) + 6.1.1 (cmin 3) = 6 min.
   Ruta corta de 2.ºB (toda la raíz en una sesión): ver la nota de b5-portada.
   REHECHA 5.3 (10/12/2026, a petición del docente): contexto de la pintura (14 m² y 21 m²), tanteo visible en décimas y centésimas, tabla de lo que sobra, contraste «por defecto frente a redondear» y copia 5.3.1 con el ejemplo √21 ≈ 4,5. Pantallas nuevas: b5-aprox-1, b5-aprox-2, b5-aprox-resto, b5-aprox-defecto; b5-aprox-abre y b5-aprox rehechas; b5-aprox-pr: el apartado b pasa de √21 a √20.
   Notación del libro (docente, 29/11/2026): √49 = ±7. Raíz entera: «el mayor número cuyo cuadrado no pasa del radicando».
   Colores: base (el número que se eleva al cuadrado) azul y exponente naranja.
   Marcas ACS (5.º EP): 5.1 · 5.1.1 · 5.2.1 (aprobadas por el docente el 01/12/2026, aplicadas el 05/12/2026) · 5.3.1 · 6.1.1 (propuestas el 05/12/2026).
   */
(function(){
'use strict';
const {C,CP,T}=window.UDH;
const {hid,tb,col,potC:PC,tarjetas,debT}=UDH.L;
const cB=h=>col('base',h);
const OK=h=>'<span style="color:var(--ok);font-weight:700">'+h+'</span>',NO=h=>'<span style="color:var(--no);font-weight:700">'+h+'</span>';
/* Raíz cuadrada con la raya sobre el radicando */
const RZ=x=>'<span style="white-space:nowrap">√<span style="border-top:.08em solid currentColor;padding:0 .08em">'+x+'</span></span>';
const SQ=b=>PC(b,2),SN=b=>PC('(−'+b+')',2);
const MU=h=>'<p class="muted">'+h+'</p>';
const LN=(h,s)=>'<p class="xl" style="margin:.35rem 0'+(s?';font-size:'+s:'')+'">'+h+'</p>';
const TX=h=>'<p style="font-size:1.45rem;margin:.35rem 0;max-width:34em">'+h+'</p>';
const BOX=h=>'<p class="box" style="font-size:1.5rem">'+h+'</p>';
const NOEX=('no existe');
const FR=(n,d)=>'<span style="display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;margin:0 .3em"><span style="padding:0 .35em .06em;border-bottom:3px solid currentColor">'+n+'</span><span style="padding:.14em .35em 0">'+d+'</span></span>';
/* Raíz sobre una fracción (contenido alto): la raya va por encima de toda la fracción */
const RZB=x=>'<span style="display:inline-flex;align-items:center;white-space:nowrap;vertical-align:middle"><span style="display:inline-block;font-size:1.25em;line-height:1;transform:scaleY(1.75);transform-origin:50% 55%;margin-right:-.06em">√</span><span style="display:inline-flex;align-items:center;border-top:.07em solid currentColor;padding:.06em .1em 0">'+x+'</span></span>';

const COP=[('5.1.1 Raíz cuadrada exacta'),('5.2.1 Raíz entera y resto'),('5.3.1 Aproximación decimal por defecto'),('6.1.1 Raíz cuadrada de una fracción')];
/* Índice del bloque: 1, 2, 3, 3b y 4 encendidos · 5 en curso con sus copias · 7 apagado */
const idx5=()=>{const R=[['1',('Potencias de números enteros'),'on'],['2',('Notación científica'),'on'],['3',('Operaciones con potencias'),'on'],['3b',('Exponente negativo y números muy pequeños'),'on'],['4',('Potencias de fracciones'),'on'],['5',('Raíz cuadrada'),'act'],['7',('Operaciones combinadas y problemas'),'off']];
  return'<ul class="bloqs w">'+R.map(b=>'<li class="'+(b[2]==='on'?'':b[2])+'"><span class="rn">'+b[0]+'</span><span>'+b[1]+(b[2]==='act'?'<ul>'+COP.map(x=>'<li>'+x+'</li>').join('')+'</ul>':'')+'</span></li>').join('')+'</ul>'};
const K51=('5.1: Raíz cuadrada exacta'),K52=('5.2: Raíz entera'),K53=('5.3: Aproximación decimal'),K6=('6: Raíz de una fracción');

/* Cuadrado de 7 × 7 baldosas; con suelta=true, una baldosa más fuera del cuadrado */
const BALD=suelta=>{let s='';for(let f=0;f<7;f++)for(let c=0;c<7;c++)s+='<rect x="'+(c*20+1)+'" y="'+(f*20+1)+'" width="18" height="18" rx="2" fill="#dbe6fb" stroke="#1d4ed8"/>';
  if(suelta)s+='<rect x="153" y="121" width="18" height="18" rx="2" fill="#fff4c2" stroke="#b7860b" stroke-width="2"/>';
  return'<svg viewBox="0 0 '+(suelta?173:141)+' 141" role="img" aria-label="7 × 7'+(suelta?' + 1':'')+'" style="width:min(15rem,34vh);height:auto;max-width:100%;flex:none;margin:0">'+s+'</svg>'};

/* Copia 5.1.1 y 5.2.1 */
const CUAD1=C(COP[0],[[('Raíz exacta'),[
    RZ('a')+' = '+cB('b')+' '+('si')+' '+SQ('b')+' = a',
    ('número <b>positivo</b>: <b>dos</b> raíces (±)'),
    ('número <b>negativo</b>: <b>no tiene</b> raíz'),
    ('<b>cuadrado perfecto</b>: tiene raíz exacta')]]],
  '<p class="xl">'+RZ(49)+' = ±7</p><p class="xl">'+RZ('(−4)')+' → '+NOEX+'</p>');
const CUAD2=CP(COP[1],[
    [('Busco los dos <b>cuadrados</b> entre los que está')],
    [('<b>Raíz entera</b> = el número <b>menor</b>')],
    [('<b>Resto</b> = radicando − (raíz entera)²')]],
  '<p class="xl">'+SQ(6)+' &lt; 45 &lt; '+SQ(7)+'</p>'+'<svg viewBox="0 0 320 78" style="width:100%;max-width:340px;display:block;margin:.3rem 0;font-size:13px" role="img" aria-label="6² = 36 &lt; 45 &lt; 7² = 49 se pasa"><line x1="10" y1="40" x2="310" y2="40" stroke="currentColor" stroke-width="1.5"/><line x1="20" y1="40" x2="207" y2="40" style="stroke:var(--ok-line)" stroke-width="7" stroke-linecap="round"/><text x="114" y="28" text-anchor="middle" style="fill:var(--ok)" font-weight="700">resto 9</text><line x1="20" y1="32" x2="20" y2="48" stroke="currentColor" stroke-width="2"/><text x="20" y="66" text-anchor="start" fill="currentColor">6² = 36</text><line x1="207" y1="30" x2="207" y2="50" stroke="currentColor" stroke-width="2.5"/><text x="207" y="66" text-anchor="middle" fill="currentColor" font-weight="700">45</text><line x1="290" y1="32" x2="290" y2="48" style="stroke:var(--no)" stroke-width="2"/><text x="290" y="20" text-anchor="end" style="fill:var(--no)">7² = 49 se pasa</text></svg>'+'<p class="xl">'+('raíz entera <b>6</b>, resto <b>9</b>')+'</p>');

/* Aproximación decimal (10/12/2026): números como enteros escalados, sin errores de coma flotante.
   DEC(n,d): n/10^d con d decimales (coma); CUD(n,d): (n/10^d)^2 con 2d decimales; RSTO(rad,n,d): rad − (n/10^d)^2 sin ceros finales */
const DEC=(n,d)=>{let t=String(n);while(t.length<=d)t='0'+t;return d?t.slice(0,t.length-d)+','+t.slice(t.length-d):t};
const CUD=(n,d)=>DEC(n*n,2*d);
const RSTO=(rad,n,d)=>{const t=DEC(rad*Math.pow(10,2*d)-n*n,2*d);return d?t.replace(/0+$/,''):t};
/* Tabla de tanteo en m²: filas ns (enteros escalados por 10^d); visibles las primeras vis; la última destapada en amarillo */
const TAN=(rad,d,ns,vis,nuevo)=>'<div class="ud-tab"><div class="scroll"><table class="t" style="font-size:1.7rem"><tr><th>Lado (m)</th><th>Pintado: lado² (m²)</th><th>¿Cabe en '+rad+' m²?</th></tr>'+
  ns.map((n,j)=>{const ok=n*n<=rad*Math.pow(10,2*d);return'<tr style="'+(j<vis?'':'visibility:hidden')+(nuevo&&j===vis-1?';background:#fff4c2':'')+'"><td>'+DEC(n,d)+'</td><td>'+CUD(n,d)+'</td><td>'+(ok?OK('cabe ✓'):NO('se pasa ✗'))+'</td></tr>'}).join('')+'</table></div></div>';

UDH.bloque({id:'b5',etq:('Bloque 5: Raíz cuadrada'),etqCopia:'Al cuaderno',fecha:('Punto 5'),titulo:('Raíz cuadrada'),
 resumen:('Raíz cuadrada exacta (dos raíces, ±), raíz entera con su resto, aproximación decimal por defecto y raíz cuadrada de una fracción.'),
 apartados:[['cuaderno','Cuaderno']],
 subs:{'5.1':('Raíz cuadrada exacta'),'5.2':('Raíz entera'),'5.3':('Aproximación decimal'),'6':('Raíz de una fracción')},
 pantallas:[

  {id:'b5-portada',sub:'portada',ep:'5',parte:1,kick:('UD3: Potencias y raíz cuadrada'),titulo:('Bloque 5. Raíz cuadrada'),min:1,
   g:['Página nueva en el cuaderno con el título «Bloque 5. Raíz cuadrada». Hoy: la raíz exacta y la raíz entera con su resto. Es el camino inverso de elevar al cuadrado. Bolígrafo en la mesa hasta «Al cuaderno».'],
   cuerpo:idx5()+MU(('En el libro: págs. 64-66.')),
   nota:'Verificado: sin cuentas (portada). Bloque 5 de la app (archivo b5.js; libro pp. 64-66, epígrafes 5.1, 5.2, 5.3 y 6). Índice: 1, 2, 3, 3b y 4 encendidos, 5 «Raíz cuadrada» en curso con sus 4 copias (5.1.1 y 5.2.1 hoy; 5.3.1 y 6.1.1 en la sesión b) y 7 apagado. Sesión B5a: 27 min de pantallas. Cuaderno: página nueva con el título del bloque. RUTA CORTA 2.ºB (docente, 05/12/2026: toda la raíz en una sesión, con las 4 copias, sin RP de inicio ni prácticas; páginas actualizadas el 10/12/2026 tras rehacer 5.3, que ahora ocupa 168-183; si la raíz de una fracción pasa a la sesión siguiente, se ve hasta la 181): se ven 146 portada; 151-155 raíz exacta + copia 5.1.1; 158-162 raíz entera + copia 5.2.1; 168-181 aproximación (pintura 168-171, décimas 172-173, centésimas 174-175, lo que sobra 176-177, por defecto frente a redondear 178-179, método 180 y copia 5.3.1 181); 184-188 raíz de una fracción + copia 6.1.1; 193-194 cierre. Se saltan con el índice (☰) 147-150, 156-157, 163-167, 182-183 y 189-192. Pasa del techo de 2 copias por sesión (decisión del docente). Páginas medidas en la versión del 05/12/2026: si cambia un bloque anterior, se desplazan.'},

  {id:'b5-abre',sub:'5.1',ep:'5.1',parte:1,marca:'5.1',kick:K51,titulo:('¿Cuánto mide el lado?'),min:3,solo:1,
   g:['Con 49 baldosas iguales se forma un cuadrado. ¿Cuántas baldosas mide el lado? Pizarrita, sin decirlo en voz alta. Que expliquen cómo lo han pensado antes de pulsar.',
      'El lado mide 7: 7 filas de 7. Conocemos el área, 49, y buscamos el lado: el número que al cuadrado da 49. Si alguien dice 24,5 (la mitad), dibujar 24 por 24: salen muchísimas más de 49.',
      '¿Y con 50 baldosas? ¿Se puede formar un cuadrado usando todas? Pizarrita: sí o no, y por qué.',
      'No sale exacto: con lado 7 sobra 1 baldosa y para lado 8 harían falta 64. 50 no es el cuadrado de ningún número entero. Volveremos a este caso con la raíz entera.'],
   cuerpo:r=>'<p class="preg">'+(r<2?('Un cuadrado de <b>49</b> baldosas iguales. ¿Cuántas baldosas mide el <b>lado</b>?'):
        ('¿Y con <b>50</b> baldosas? ¿Se puede formar un cuadrado usando todas?'))+'</p>'+
     (r===1||r>=3?'<div style="display:flex;gap:2rem;align-items:center;flex-wrap:wrap">'+BALD(r>=3)+'<div style="flex:1;min-width:16rem">'+
       (r===1?LN(('Lado: ')+OK('7'))+LN(SQ(7)+' = 7 · 7 = 49'):
        LN(NO(('No sale exacto')))+TX(('Lado 7: '+SQ(7)+' = 49 → <b>sobra 1</b>'))+TX(('Lado 8: '+SQ(8)+' = 64 → <b>faltan 14</b>')))+
     '</div></div>':''),
   rev:['','',''],
   nota:'Verificado: 7² = 49; 50 − 49 = 1; 8² = 64; 64 − 50 = 14. Representación «lado de un cuadrado de área conocida» (capa PCK). Criterio 1.2. Dónde es fácil equivocarse al explicar: (1) el lado se mide en baldosas, no confundir con el área; (2) con 50 el lado sí existe como número decimal, pero no con baldosas enteras: no decir «50 no tiene raíz». Error típico: «la raíz es dividir entre 2» (lado 24,5). Formativa.'},

  {id:'b5-exacta',sub:'5.1',ep:'5.1',parte:1,marca:'5.1.1',kick:K51,titulo:('Raíz cuadrada exacta'),min:5,solo:1,
   g:['La raíz cuadrada deshace el cuadrado: raíz de a es b si b al cuadrado es a. El número de dentro se llama radicando. Pregunta: ¿qué números elevados al cuadrado dan 49? Pizarrita; pedid que busquen más de uno.',
      '7 al cuadrado es 49, y (−7) al cuadrado también: exponente par, resultado positivo, la regla del punto 1. Por eso escribimos raíz de 49 igual a más menos 7. No digáis solo «la raíz de 49 es 7».',
      '¿Y la raíz de −4? Pizarrita antes de pulsar: ¿qué número al cuadrado da −4? Que prueben con 2 y con −2.',
      'No existe: cualquier número al cuadrado sale positivo o cero. La calculadora da MATH ERROR: probadlo. Los números con raíz exacta, como 49, se llaman cuadrados perfectos.',
      'Al cuaderno: las cuatro ideas y el ejemplo. Tres minutos.'],
   cuerpo:r=>BOX(RZ('a')+' = '+cB('b')+' &nbsp;'+('si')+'&nbsp; '+SQ('b')+' = a &nbsp;<span style="font-size:1.1rem">('+('a: <b>radicando</b>')+')</span>')+
     (r<2?'<p class="preg">'+('¿Qué números, al cuadrado, dan <b>49</b>?')+'</p>':'')+
     (r>=1?LN(SQ(7)+' = 49; '+SN(7)+' = 49 &nbsp;→&nbsp; '+RZ(49)+' = '+OK('±7')):'')+
     (r>=2?'<p class="preg">'+('¿Y <b>'+RZ('(−4)')+'</b>? ¿Qué número, al cuadrado, da −4?')+'</p>':'')+
     (r>=3?LN(RZ('(−4)')+' → '+NO(NOEX))+TX(('Ningún número al cuadrado es negativo. Calculadora: <b>MATH ERROR</b>.'))+
       TX(('<b>Cuadrado perfecto</b>: número con raíz exacta, como 49.')):''),
   rev:['','',''],cmin:3,cuad:CUAD1,
   nota:'Verificado: 7² = 49; (−7)² = 49; √49 = ±7 (notación del libro, p. 64); √(−4) no existe. Ejercicios del alumno con traducción durante la copia: √36 = ±6; √81 = ±9; √100 = ±10; −√16 = −4; √(−9) no existe. Criterio 1.2. Ejemplo 12 del libro (p. 64). Copia 5.1.1, cmin 3. Dónde es fácil equivocarse al explicar: (1) el libro escribe √49 = ±7 y así se sigue (coordinación y examen); en las operaciones combinadas (B7) se toma solo la positiva (p. 67); no decir «la raíz de 49 es 7» sin más; (2) un número positivo tiene dos raíces y uno negativo ninguna; (3) el 0 tiene una sola raíz (0). Error típico: «la raíz es dividir entre 2» (√16 = 8; contraste: 8² = 64). Cuaderno: aquí no se evalúa.'},

  (()=>{const AL=(' y '),V=(n,m)=>({q:RZ(m),pasos:[SQ(n)+' = '+m+AL+SN(n)+' = '+m,RZ(m)+' = <b>±'+n+'</b>'],fin:'±'+n});
   const L=[V(13,169),V(20,400),V(14,196),
     {q:'−'+RZ(25),pasos:[('El − está <b>fuera</b>: de '+RZ(25)+' tomo la positiva, 5'),('Pongo el − delante: ')+'<b>−5</b>'],fin:'−5'},
     {q:RZ('(−25)'),pasos:[('El − está <b>dentro</b>: ¿qué número al cuadrado da −25?'),'<b>'+NOEX+'</b>']}];
   return{id:'b5-exacta-pr',sub:'5.1',ep:'5.1',parte:1,kick:K51,titulo:('Practica: raíz exacta'),min:5,solo:1,ej:L,ejHasta:0,
   g:['Cinco apartados, uno a uno con «Paso ▶». Pizarrita antes de cada paso. En a), b) y c), pedid las dos raíces. En d) y e), antes de pulsar: ¿dónde está el menos, dentro o fuera de la raíz?',
      'Repaso rápido. El contraste final: con el menos fuera se puede calcular; con el menos dentro no existe. Mismo cuidado que con −3² y (−3)²: el sitio del signo cambia el resultado.'],
   cuerpo:(r,st)=>'<p class="preg">'+('Resuelve uno a uno:')+'</p>'+tarjetas(L,r,st)+
     (r>=1?BOX(('El sitio del − importa, como en −'+SQ(3)+' = −9 y '+SN(3)+' = 9.')):''),
   rev:[''],
   nota:'Verificado: 13² = 169; 20² = 400; 14² = 196; √25 (positiva) = 5, −√25 = −5; √(−25) no existe; −3² = −9; (−3)² = 9. Criterio 1.2. ⚠ −√25 = −5: aquí √25 se lee como la raíz POSITIVA (convenio matemático habitual). Con la notación del libro (√25 = ±5), un alumno puede preguntar por qué no sale ±5: respuesta, «cuando hay un signo delante de la raíz, partimos de la positiva». Dónde es fácil equivocarse al explicar: −√25 frente a √(−25): el signo de fuera no impide calcular; el de dentro sí. Error típico: √(−25) = −5. a-c son los apartados a-c de A64.25: no volver a mandarlos como deberes. Formativa: no se registra.'}})(),

  {id:'b5-entera',sub:'5.2',ep:'5.2',parte:1,marca:'5.2.1',kick:K52,titulo:('Raíz entera y resto'),min:5,solo:1,
   g:['45 no es un cuadrado perfecto: su raíz no es exacta. Vamos a tantear: ¿entre qué dos cuadrados está 45? Pizarrita antes de pulsar.',
      '5 al cuadrado, 25; 6 al cuadrado, 36; 7 al cuadrado, 49, que ya se pasa. Así que 45 está entre 6 al cuadrado y 7 al cuadrado. ¿Con cuál de los dos números nos quedamos?',
      'La raíz entera es el mayor número cuyo cuadrado no pasa del radicando: 6. El 7 no vale porque 49 se pasa de 45. Ahora, ¿cuánto sobra? Pizarrita.',
      'El resto: 45 menos 36, 9. Comprobación en voz alta: 36 más 9 son 45. El resto es lo que sobra, nunca negativo.',
      'Al cuaderno: los tres pasos y el ejemplo. Tres minutos.'],
   cuerpo:r=>'<p class="preg">'+('<b>45</b> no es un cuadrado perfecto. ¿Entre qué dos cuadrados está?')+'</p>'+
     (r>=1?LN(SQ(5)+' = 25; '+SQ(6)+' = 36; '+SQ(7)+' = 49')+LN(SQ(6)+' &lt; 45 &lt; '+SQ(7)):'')+
     (r>=2?BOX(('<b>Raíz entera</b>: el mayor número cuyo cuadrado <b>no pasa</b> del radicando.'))+LN(('Raíz entera de 45: ')+OK('6')):'')+
     (r>=3?LN(('<b>Resto</b>')+' = 45 − '+SQ(6)+' = 45 − 36 = '+OK('9')):''),
   rev:['','',''],cmin:3,cuad:CUAD2,
   nota:'Verificado: 5² = 25; 6² = 36; 7² = 49; 36 < 45 < 49; 45 − 36 = 9; 36 + 9 = 45. Ejercicios del alumno con traducción durante la copia: 20 → 4, resto 4; 30 → 5, resto 5; 70 → 8, resto 6; 95 → 9, resto 14. Criterio 1.2. Ejemplo 13 del libro (p. 64). Copia 5.2.1, cmin 3. Dónde es fácil equivocarse al explicar: (1) el libro define la raíz entera como el mayor número cuyo cuadrado es «menor que» el radicando; lo correcto es «menor o igual» (en pantalla, «no pasa del radicando»); (2) el resto nunca es negativo: si sale negativo, la raíz elegida es demasiado grande; (3) el resto es como mucho el doble de la raíz entera. Error típico: elegir el cuadrado de arriba (7). Cuaderno: aquí no se evalúa.'},

  (()=>{const RE=('raíz entera '),RS=('resto ');
   const V=(m,b)=>({q:RZ(m),pasos:[SQ(b)+' = '+b*b+' &lt; '+m+' &lt; '+SQ(b+1)+' = '+(b+1)*(b+1),RE+'<b>'+b+'</b>',RS+m+' − '+b*b+' = <b>'+(m-b*b)+'</b>']});
   const L=[V(87,9),V(115,10),V(50,7),V(48,6),
     {q:('Al revés: raíz entera 6 y resto 2. ¿Qué número es?'),pasos:[('radicando = (raíz entera)² + resto'),SQ(6)+' + 2 = <b>38</b>',('Compruebo: ')+'36 &lt; 38 &lt; 49'+(' y ')+'38 − 36 = 2']}];
   return{id:'b5-entera-pr',sub:'5.2',ep:'5.2',parte:1,kick:K52,titulo:('Practica: raíz entera y resto'),min:5,solo:1,ej:L,ejHasta:0,
   g:['Cinco apartados, uno a uno con «Paso ▶»: los dos cuadrados, la raíz entera y el resto. Pizarrita antes de cada paso. En el d), fijaos en lo grande que sale el resto. El e) va al revés: dan la raíz y el resto, y hay que encontrar el número y comprobarlo.',
      'Repaso rápido. El resto máximo es el doble de la raíz entera: con raíz 6, como mucho 12, que es el caso de 48. Con 1 más sería 49 = 7² y la raíz entera pasaría a ser 7.'],
   cuerpo:(r,st)=>'<p class="preg">'+('Raíz entera y resto, uno a uno:')+'</p>'+tarjetas(L,r,st)+
     (r>=1?BOX(('El resto, como mucho, es el <b>doble</b> de la raíz entera: en d), 2 · 6 = 12.')):''),
   rev:[''],
   nota:'Verificado: 87 → 9, resto 6 (81 < 87 < 100); 115 → 10, resto 15 (100 < 115 < 121); 50 → 7, resto 1 (49 < 50 < 64); 48 → 6, resto 12 (36 < 48 < 49; 2 · 6 = 12); al revés: 6² + 2 = 38. Criterios 1.2 y 2.1 (comprobación en e). El e) es A64.27; a) y b) son A64.26 b) y c): no volver a mandarlos como deberes. Dónde es fácil equivocarse al explicar: (1) en e) el resto se SUMA al cuadrado; (2) √48 está muy cerca de 7, pero la raíz entera es 6 (no se redondea). Pregunta de comprensión: ¿por qué el resto no puede pasar del doble de la raíz entera? Formativa: no se registra.'}})(),

  (()=>{const R7=(b,s)=>b+(', resto ')+s;
   const OPT=[['A','30',false,('divide entre 2')],['B',R7(7,11),true,'49 ≤ 60 &lt; 64; 60 − 49 = 11'],['C',R7(8,4),false,('resta al revés (64 − 60): 64 se pasa')],['D','7,7',false,('es un decimal: la raíz entera es un número entero')]];
   return{id:'b5-bisagra',sub:'5.2',ep:'5.2',parte:1,kick:K52,titulo:('Pregunta bisagra'),min:2,solo:1,
   g:['Pregunta bisagra, sin hablar y sin calculadora: la raíz entera de 60. Cada uno elige A, B, C o D en la pizarrita y la levanta a la vez. Cuenta cuántos hay de cada letra antes de pulsar.',
      'La respuesta es B: 7 al cuadrado es 49, que no pasa de 60; 8 al cuadrado es 64 y se pasa; sobran 11. A divide entre 2, C toma el cuadrado de arriba y resta al revés, D da un decimal. Si falla más de un tercio de la clase, repetimos el tanteo de 45 antes de seguir.'],
   cuerpo:r=>'<p class="preg">'+('¿Cuál es la <b>raíz entera</b> de <b>60</b>?')+'</p>'+
     '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(15rem,1fr));gap:.9rem;max-width:62rem">'+OPT.map(o=>{const v=r>=1,s=v?(o[2]?'background:var(--ok-bg);border-color:var(--ok-line)':'background:var(--no-bg);border-color:var(--no)'):'border-color:var(--line)';
       return'<div style="border:2px solid;border-radius:.8rem;padding:.7rem 1rem;'+s+'"><p style="margin:0;font-size:2.2rem"><b>'+o[0]+')</b> '+o[1]+(v?' &nbsp;'+(o[2]?OK('✓'):NO('✗')):'')+'</p><p class="muted" style="margin:.2rem 0 0;font-size:1.1rem">'+hid(v,o[3])+'</p></div>'}).join('')+'</div>',
   rev:[''],
   nota:'Verificado: 7² = 49 ≤ 60 < 8² = 64; 60 − 49 = 11 → solo B es correcta; A: 60 : 2 = 30; C: 8² = 64 > 60 y 64 − 60 = 4; D: 7,7² = 59,29 (es la aproximación con una cifra, no la raíz entera). Criterio 1.2. Formativa, no se registra. Dónde es fácil equivocarse al explicar: no corregir antes de contar las letras; a quien responda D, reconocer que 7,7 se acerca, pero se pide un entero (la aproximación decimal es la sesión siguiente).'}})(),

  {id:'b5-puente',sub:'5.2',ep:'5.2',parte:1,kick:K52,titulo:('Para el próximo repaso'),min:1,solo:1,
   g:['Fin de la sesión. En el cuaderno tenéis dos cosas: 5.1.1, raíz exacta, y 5.2.1, raíz entera y resto. El repaso del próximo día sale de ahí. Próximo día: qué hacer con los decimales cuando la raíz no es exacta.'],
   cuerpo:(()=>{const q=(a,b)=>'<tr><td style="text-align:left"><b>'+a+'</b></td><td style="text-align:left;font-size:1.5rem">'+b+'</td></tr>';
     return TX(('Hoy has copiado:'))+'<div class="ud-tab"><div class="scroll"><table class="t">'+
       q(COP[0],RZ(49)+' = ±7<br>'+RZ('(−4)')+' → '+NOEX)+
       q(COP[1],SQ(6)+' &lt; 45 &lt; '+SQ(7)+'<br>'+('raíz entera 6, resto 9'))+
       '</table></div></div>'+BOX(('El próximo repaso de inicio sale de estas dos copias.'))})(),
   nota:'Verificado: √49 = ±7; √(−4) no existe; 36 < 45 < 49; 45 − 36 = 9. Fin de la sesión B5a. La RP dinámica de la app todavía no tiene tipos de 5.1 y 5.2 en rp_banco.js (fase 4 del plan).'},

  /* ======================= PARTE B · sesión B5b · 5.3 y 6 ======================= */

  {id:'b5-aprox-abre',sub:'5.3',ep:'5.3',parte:2,kick:K53,titulo:('Un cuadrado de 14 m²'),min:3,solo:1,
   g:['Cambiamos de contexto: pintura. Un bote alcanza justo para 14 metros cuadrados y queremos pintar el cuadrado más grande posible. Como con las baldosas: sabemos el área y buscamos el lado. Pizarrita, sin calculadora: ¿cuánto puede medir el lado?',
      '3 al cuadrado, 9; 4 al cuadrado, 16. El lado está entre 3 y 4 metros. Con 3 metros pintamos 9 y sobran 5 metros cuadrados: es la raíz entera y el resto de 5.2. Pero 5 metros cuadrados sin pintar es mucho.',
      '¿Y con 4 metros? Pizarrita: ¿llega la pintura?',
      'No: 16 es más que 14, faltarían 2 metros cuadrados de pintura. No podemos pasarnos. Esto es aproximar por defecto: el lado más grande cuyo cuadrado no pasa de 14. Para que sobre menos, vamos a medir más fino: primero décimas.'],
   cuerpo:r=>'<p class="preg">'+(r<2?('Un bote de pintura alcanza justo para <b>14&nbsp;m²</b>. Queremos pintar el <b>cuadrado más grande</b> posible. ¿Cuánto puede medir el lado?'):
        ('¿Y con un lado de <b>4&nbsp;m</b>? ¿Llega la pintura?'))+'</p>'+
     (r<1?MU(('Como con las baldosas: conocemos el área y buscamos el lado.')):'')+
     (r>=1?LN(SQ(3)+' = 9 &lt; 14 &lt; 16 = '+SQ(4)+' &nbsp;→&nbsp; '+('el lado está entre <b>3&nbsp;m</b> y <b>4&nbsp;m</b>'))+
       TX(('Con 3&nbsp;m pintamos 9&nbsp;m²: <b>sobran 14 − 9 = 5&nbsp;m²</b> (la raíz entera 3 y el resto 5 de 5.2). Es mucho.')):'')+
     (r>=3?LN(SQ(4)+' = 16&nbsp;m² &gt; 14&nbsp;m² &nbsp;→&nbsp; '+NO(('se pasa'))+(': faltarían 2&nbsp;m²'))+
       BOX(('<b>Por defecto</b>: el lado más grande cuyo cuadrado <b>no pasa</b> de 14. Para que sobre menos, medimos más fino: décimas.')):''),
   rev:['','',''],
   nota:'Verificado: 3² = 9; 4² = 16; 9 < 14 < 16; 14 − 9 = 5; 16 − 14 = 2. Contexto de la pintura (decisión del docente, 10/12/2026): el área es el radicando y el lado la raíz, igual que las baldosas de 5.1; el resto de 5.2 es la pintura que sobra. Criterio 1.2. Dónde es fácil equivocarse al explicar: (1) el lado va en metros y la pintura que sobra en metros cuadrados: no decir «sobran 5 metros»; (2) «por defecto» aquí significa que no nos pasamos de pintura; (3) con 3 m sobra pintura, con 4 m falta: la respuesta está entre los dos. Formativa.'},

  (()=>{const ns=[35,36,37,38],L=[{q:'',pasos:ns.map(()=>'')}];
   return{id:'b5-aprox-1',sub:'5.3',ep:'5.3',parte:2,kick:K53,titulo:('Primera cifra: décimas'),min:3,solo:1,ej:L,ejHasta:0,
   g:['Probamos de décima en décima, empezando por la mitad del camino, 3,5. Calculadora solo para elevar al cuadrado: ¿cabe en 14 metros cuadrados? Pizarrita antes de cada fila; pulsad Paso para destapar una a una. Atención a la coma de la calculadora.',
      'Hasta 3,7 cabe y con 3,8 se pasa: 14,44 es más que 14. Nos quedamos con la última que cabe: 3,7 metros. Sobran 14 menos 13,69: 0,31 metros cuadrados. Ya sobra mucho menos que con 3 metros.'],
   cuerpo:(r,st)=>{const e=UDH.L.ES(L,0,r,st);
     return'<p class="preg">'+('Probamos <b>de décima en décima</b>, desde la mitad: 3,5. ¿Hasta qué décima <b>cabe</b> en 14&nbsp;m²?')+'</p>'+TAN(14,1,ns,e.n,e.act)+
     (r>=1?LN(('Lado: ')+OK('3,7&nbsp;m')+(' (la última que cabe)'))+TX(('Sobran 14 − '+CUD(37,1)+' = <b>'+RSTO(14,37,1)+' m²</b>')):'')},
   rev:[''],
   nota:'Verificado: 3,5² = 12,25; 3,6² = 12,96; 3,7² = 13,69; 3,8² = 14,44 (se pasa); resto 14 − 13,69 = 0,31. Criterios 1.2 y 2.1. Empezamos en 3,5 por la mitad del intervalo (ejemplo 14 del libro, p. 65). Calculadora permitida para elevar al cuadrado (docente, 29/11/2026). Dónde es fácil equivocarse al explicar: (1) comparar 13,69 con 14 alineando decimales (14,00); (2) la última que cabe es 3,7, no 3,8: 3,8 se pasa; (3) que escriban la coma, no el punto, en la calculadora. Formativa: no se registra.'}})(),

  (()=>{const ns=[371,372,373,374,375],L=[{q:'',pasos:ns.map(()=>'')}];
   return{id:'b5-aprox-2',sub:'5.3',ep:'5.3',parte:2,kick:K53,titulo:('Segunda cifra: centésimas'),min:3,solo:1,ej:L,ejHasta:0,
   g:['Con 3,7 cabía y con 3,8 se pasaba: la raíz está entre 3,70 y 3,80. Ahora de centésima en centésima: 3,71, 3,72… Mismo método. Pizarrita antes de cada fila, y Paso para destapar.',
      'Hasta 3,74 cabe: 13,9876 es menos que 14,0000. Con 3,75 se pasa: 14,0625. Lado 3,74 metros. Sobran 14 menos 13,9876: 0,0124 metros cuadrados, que son 124 centímetros cuadrados, como un cuadrado de unos 11 centímetros de lado. Ya casi no sobra pintura.'],
   cuerpo:(r,st)=>{const e=UDH.L.ES(L,0,r,st);
     return'<p class="preg">'+('Ahora <b>de centésima en centésima</b>, entre 3,70 y 3,80. ¿Hasta qué centésima <b>cabe</b> en 14&nbsp;m²?')+'</p>'+TAN(14,2,ns,e.n,e.act)+
     (r>=1?LN(('Lado: ')+OK('3,74&nbsp;m')+(' (la última que cabe)'))+TX(('Sobran 14 − '+CUD(374,2)+' = <b>'+RSTO(14,374,2)+' m²</b>')):'')},
   rev:[''],
   nota:'Verificado: 3,71² = 13,7641; 3,72² = 13,8384; 3,73² = 13,9129; 3,74² = 13,9876; 3,75² = 14,0625 (se pasa); resto 14 − 13,9876 = 0,0124 (124 cm²). Criterios 1.2 y 2.1. Dónde es fácil equivocarse al explicar: (1) 13,9876 es menor que 14 aunque tenga más cifras: compararlo con 14,0000; (2) el cuadrado de un número con 2 decimales tiene 4 decimales; (3) el resto es 14 − 3,74², no 14 − 3,74. Quien tantee desde 3,71 hará 5 cuadrados; se puede arrancar en 3,73 si falta tiempo. Formativa: no se registra.'}})(),

  (()=>{const FILAS=[[3,0,9,5],[37,1,1369,31],[374,2,139876,124]],L=[{q:'',pasos:FILAS.map(()=>'')}];
   const fila=(f,v,nw)=>{const d=f[1],cu=DEC(f[2],2*d),rs=RSTO(14,f[0],d);
     return'<tr style="'+(v?'':'visibility:hidden')+(nw?';background:#fff4c2':'')+'"><td>'+DEC(f[0],d)+'</td><td>'+cu+'</td><td>'+rs+'</td><td>'+cu+' + '+rs+' = 14</td></tr>'};
   return{id:'b5-aprox-resto',sub:'5.3',ep:'5.3',parte:2,kick:K53,titulo:('¿Qué ganamos con cada cifra?'),min:2,solo:1,ej:L,ejHasta:0,
   g:['Juntamos lo que hemos hecho: con 3 metros, con 3,7 y con 3,74. Pizarrita: ¿qué creéis que pasa con lo que sobra cada vez que añadimos una cifra? Paso para destapar las filas. En cada una, lo pintado más lo que sobra da 14: esa es la comprobación.',
      'Cada cifra de más acerca el lado y reduce lo que sobra: 5, 0,31, 0,0124. Y sobre el 3,7416 de la calculadora: no se acaba nunca ni se repite, no existe un lado exacto escrito con decimales. Por eso aproximamos: elegimos cuántas cifras queremos y miramos lo que sobra.'],
   cuerpo:(r,st)=>{const e=UDH.L.ES(L,0,r,st);
     return'<p class="preg">'+('¿Qué pasa con lo que <b>sobra</b> cada vez que añadimos una cifra?')+'</p>'+
     '<div class="ud-tab"><div class="scroll"><table class="t" style="font-size:1.7rem"><tr><th>Lado (m)</th><th>Pintado (m²)</th><th>Sobra (m²)</th><th>Compruebo</th></tr>'+
       FILAS.map((f,j)=>fila(f,j<e.n,e.act&&j===e.n-1)).join('')+'</table></div></div>'+
     (r>=1?BOX(('Cada cifra de más: el lado se acerca y <b>sobra menos</b>.'))+
       TX(('Calculadora: '+RZ(14)+' = 3,7416573867… No se acaba nunca ni se repite. Por eso <b>aproximamos</b>: elegimos cuántas cifras y medimos lo que sobra.')):'')},
   rev:[''],
   nota:'Verificado: 3² = 9, resto 5; 3,7² = 13,69, resto 0,31; 3,74² = 13,9876, resto 0,0124; 9 + 5 = 14; 13,69 + 0,31 = 14; 13,9876 + 0,0124 = 14; √14 = 3,7416573867… (calculadora). Criterio 2.1 (comprobación, tres veces). Dónde es fácil equivocarse al explicar: (1) «no se acaba ni se repite»: decir solo «infinitas cifras» no basta, 1/3 también tiene infinitas pero se repite; no hace falta decir «irracional» [VERIFICAR si 2.º ESO lo nombra]; (2) «sobra» se refiere a pintura (m²), no al lado; (3) el resto es radicando − aproximación², no la parte decimal de la raíz. Formativa.'}})(),

  {id:'b5-aprox-defecto',sub:'5.3',ep:'5.3',parte:2,kick:K53,titulo:('Por defecto no es redondear'),min:2,solo:1,
   g:['Otro bote: pintura para 21 metros cuadrados. La calculadora da raíz de 21 igual a 4,58 y pico. Con una sola cifra decimal, ¿el lado es 4,5 o 4,6? Pizarrita antes de pulsar: contad cuántos dicen cada uno.',
      '4,6 sale de redondear, pero 4,6 al cuadrado es 21,16: falta pintura. 4,5 al cuadrado es 20,25: cabe y sobran 0,75. Por defecto se corta, no se redondea. Con raíz de 14 las dos formas daban 3,74 por casualidad: por eso este ejemplo es el importante.'],
   cuerpo:r=>'<p class="preg">'+('Pintura para <b>21&nbsp;m²</b>. La calculadora da '+RZ(21)+' = 4,5825… Con <b>una cifra decimal</b>, ¿el lado es 4,5&nbsp;m o 4,6&nbsp;m?')+'</p>'+
     (r>=1?'<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(20rem,1fr));gap:1rem;max-width:62rem">'+
       '<div style="border:2px solid var(--no);background:var(--no-bg);border-radius:.8rem;padding:.7rem 1rem"><p style="margin:0;font-size:1.9rem"><b>4,6&nbsp;m</b> (redondeando)</p>'+TX(PC('4,6',2)+' = 21,16 &gt; 21 '+NO('✗ se pasa'))+'<p class="muted" style="margin:0;font-size:1.3rem">'+('faltan 0,16&nbsp;m² de pintura')+'</p></div>'+
       '<div style="border:2px solid var(--ok-line);background:var(--ok-bg);border-radius:.8rem;padding:.7rem 1rem"><p style="margin:0;font-size:1.9rem"><b>4,5&nbsp;m</b> (por defecto)</p>'+TX(PC('4,5',2)+' = 20,25 &lt; 21 '+OK('✓ cabe'))+'<p class="muted" style="margin:0;font-size:1.3rem">'+('sobran 0,75&nbsp;m² de pintura')+'</p></div></div>'+
       BOX(('Por defecto se <b>corta</b>, no se redondea.'))+
       MU(('Con '+RZ(14)+' = 3,7416… coincidían (3,74 cortando y redondeando), por casualidad.')):''),
   rev:[''],
   nota:'Verificado: √21 = 4,5825…; 4,5² = 20,25 < 21; 4,6² = 21,16 > 21; 21 − 20,25 = 0,75; 21,16 − 21 = 0,16; redondeando con una cifra √21 daría 4,6 (se pasa); √14 = 3,7416…: con 2 cifras, cortando y redondeando dan 3,74. Criterios 1.2 y 2.1. Es la idea clave para el examen del 18/12: con calculadora se puede pulsar la tecla de la raíz, pero se corta, no se redondea. Dónde es fácil equivocarse al explicar: (1) «por defecto» no es «redondear hacia abajo siempre»: es el valor que no pasa del radicando; con la raíz es lo mismo que cortar las cifras; (2) 4,6 es lo que sale redondeando 4,58…; (3) los 0,16 m² que faltan son la prueba de que 4,6 no vale. Formativa.'},

  {id:'b5-aprox',sub:'5.3',ep:'5.3',parte:2,marca:'5.3.1',kick:K53,titulo:('El método'),min:1,solo:1,
   g:['Esto es lo que hemos hecho con 14 y con 21, ordenado en cuatro pasos. Leedlo con el ejemplo de 21. Si piden dos cifras, repetimos el paso 2 una vez más.',
      'Al cuaderno: los cuatro pasos y el ejemplo de raíz de 21, con una cifra, y por qué no es 4,6. Tres minutos.'],
   cuerpo:r=>'<p class="preg">'+('Con '+RZ(21)+' y <b>una cifra decimal</b>:')+'</p>'+
     LN('1) '+('<b>Raíz entera</b>: ')+SQ(4)+' = 16 &lt; 21 &lt; 25 = '+SQ(5)+' → <b>4</b>','1.65rem')+
     LN('2) '+('<b>Añado una cifra</b> (la mayor que cabe): ')+PC('4,5',2)+' = 20,25 &lt; 21 &lt; 21,16 = '+PC('4,6',2)+' → <b>4,5</b>','1.65rem')+
     LN('3) '+('<b>¿Más cifras?</b> Repito el paso 2 con la siguiente.'),'1.65rem')+
     LN('4) '+('<b>Resto</b> = 21 − ')+PC('4,5',2)+' = 21 − 20,25 = '+OK('0,75'),'1.65rem')+
     LN(('Compruebo: 20,25 + 0,75 = 21 ✓'),'1.65rem'),
   rev:[],cmin:3,
   cuad:CP(COP[2],[
     [('Calculo la <b>raíz entera</b>')],
     [('Añado una cifra decimal: la <b>mayor</b> cuyo cuadrado <b>no pasa</b> del radicando')],
     [('Repito con la siguiente cifra, hasta tener las pedidas')],
     [('<b>Resto</b> = radicando − raíz². Compruebo: radicando = raíz² + resto')]],
     '<p class="xl">'+RZ(21)+' ≈ 4,5 &nbsp;('+('resto')+' 0,75), no 4,6</p><p class="xl" style="font-size:1.4rem">'+PC('4,5',2)+' = 20,25 &lt; 21 &lt; 21,16 = '+PC('4,6',2)+'</p>'+'<svg viewBox="0 0 320 78" style="width:100%;max-width:340px;display:block;margin:.3rem 0;font-size:13px" role="img" aria-label="4,5² = 20,25 &lt; 21 &lt; 4,6² = 21,16 se pasa"><line x1="10" y1="40" x2="310" y2="40" stroke="currentColor" stroke-width="1.5"/><line x1="20" y1="40" x2="243" y2="40" style="stroke:var(--ok-line)" stroke-width="7" stroke-linecap="round"/><text x="132" y="28" text-anchor="middle" style="fill:var(--ok)" font-weight="700">resto 0,75</text><line x1="20" y1="32" x2="20" y2="48" stroke="currentColor" stroke-width="2"/><text x="20" y="66" text-anchor="start" fill="currentColor">4,5² = 20,25</text><line x1="243" y1="30" x2="243" y2="50" stroke="currentColor" stroke-width="2.5"/><text x="243" y="66" text-anchor="middle" fill="currentColor" font-weight="700">21</text><line x1="290" y1="32" x2="290" y2="48" style="stroke:var(--no)" stroke-width="2"/><text x="290" y="20" text-anchor="end" style="fill:var(--no)">4,6² = 21,16 se pasa</text></svg>'),
   nota:'Verificado: 4² = 16 < 21 < 25 = 5²; 4,5² = 20,25 < 21 < 21,16 = 4,6²; resto 21 − 20,25 = 0,75; 20,25 + 0,75 = 21; con dos cifras √21 ≈ 4,58 (4,58² = 20,9764; 4,59² = 21,0681; resto 0,0236). Ejercicios del alumno con traducción durante la copia: √20 ≈ 4,4 (resto 0,64; 4,5² = 20,25); √40 ≈ 6,3 (resto 0,31; 6,4² = 40,96); √11 ≈ 3,31 (resto 0,0439; 3,32² = 11,0224); √30 ≈ 5,47 (resto 0,0791; 5,48² = 30,0304). Criterios 1.2 y 2.1 (la comprobación). Copia 5.3.1, cmin 3 (algoritmo de 4 pasos); el ejemplo es el contraste √21 ≈ 4,5 y no 4,6 (decisión del docente, 10/12/2026). Calculadora para elevar al cuadrado; la práctica pide siempre resto y comprobación, que la tecla √ no da. Calculadora permitida en el examen (docente, 10/12/2026). Dónde es fácil equivocarse al explicar: (1) por defecto, no redondeo: √11 ≈ 3,31 por defecto (3,32 redondeando; la autoevaluación A76.6 solo funciona por defecto); (2) el resto con dos cifras decimales puede tener hasta cuatro; (3) el resto nunca es negativo: si sale negativo, la cifra elegida es demasiado grande; (4) pulsar la coma, no el punto de miles. Cuaderno: aquí no se evalúa.'},

  (()=>{const RE=('raíz entera '),RS=('resto '),UN=('una cifra: '),DOS=('dos cifras: ');
   const L=[
     {q:RZ(10)+' <span style="font-size:.7em">('+('1 cifra decimal')+')</span>',pasos:[SQ(3)+' = 9 &lt; 10 &lt; 16 = '+SQ(4)+' → '+RE+'3',UN+PC('3,1',2)+' = 9,61 &lt; 10 &lt; 10,24 = '+PC('3,2',2)+' → <b>3,1</b>',RS+'10 − 9,61 = <b>0,39</b>'],fin:'3,1'},
     {q:RZ(20)+' <span style="font-size:.7em">('+('1 cifra decimal')+')</span>',pasos:[SQ(4)+' = 16 &lt; 20 &lt; 25 = '+SQ(5)+' → '+RE+'4',UN+PC('4,4',2)+' = 19,36 &lt; 20 &lt; 20,25 = '+PC('4,5',2)+' → <b>4,4</b>',RS+'20 − 19,36 = <b>0,64</b>'],fin:'4,4'},
     {q:RZ(10)+' <span style="font-size:.7em">('+('2 cifras decimales')+')</span>',pasos:[('Parto de 3,1 (apartado a)'),DOS+PC('3,16',2)+' = 9,9856 &lt; 10 &lt; 10,0489 = '+PC('3,17',2)+' → <b>3,16</b>',RS+'10 − 9,9856 = <b>0,0144</b>'],fin:'3,16'}];
   return{id:'b5-aprox-pr',sub:'5.3',ep:'5.3',parte:2,kick:K53,titulo:('Practica: aproximación decimal'),min:5,solo:1,ej:L,ejHasta:0,
   g:['Tres apartados, uno a uno con «Paso ▶»: raíz entera, cifras decimales y resto. Calculadora solo para elevar al cuadrado, no la tecla de la raíz. Pizarrita antes de cada paso. En el b), la calculadora diría 4,47…: ¿qué escribimos con una cifra, 4,4 o 4,5?',
      'Repaso rápido. En el b) es 4,4, por defecto: 4,5 al cuadrado, 20,25, ya se pasa de 20. El c) aprovecha el a): con 3,1 ya hecho, solo falta la segunda cifra. Comprobación de cualquiera en voz alta: 9,61 más 0,39 son 10.'],
   cuerpo:(r,st)=>'<p class="preg">'+('Raíz por defecto y resto, uno a uno:')+'</p>'+tarjetas(L,r,st)+
     (r>=1?BOX(('Por defecto, <b>no</b> se redondea: '+RZ(20)+' = 4,47… → con una cifra, <b>4,4</b> (4,5² = 20,25 se pasa).')):''),
   rev:[''],
   nota:'Verificado: √10: 3,1² = 9,61 < 10 < 3,2² = 10,24, resto 0,39; 3,16² = 9,9856 < 10 < 3,17² = 10,0489, resto 0,0144 (√10 = 3,1622…). √20: 4,4² = 19,36 < 20 < 4,5² = 20,25, resto 0,64 (√20 = 4,4721…: redondeando con una cifra saldría 4,5, que se pasa). Criterios 1.2 y 2.1. ⚠ √10 es el apartado a) de A65.30 (aquí con una y dos cifras) y √21, el b), se explica en las pantallas «por defecto frente a redondear» y «el método»: si se mandan como deberes, solo c) √45 y d) √84. Dónde es fácil equivocarse al explicar: (1) redondear en lugar de aproximar por defecto (b); (2) en c) no hace falta empezar de cero: se parte de 3,1; (3) que no usen la tecla √: la práctica es el tanteo con el cuadrado. Formativa: no se registra.'}})(),

  {id:'b5-frac',sub:'6',ep:'6',parte:2,marca:'6.1.1',kick:K6,titulo:('Raíz cuadrada de una fracción'),min:4,solo:1,
   g:['La raíz de una fracción: raíz del numerador entre raíz del denominador. Pregunta: raíz de 16/25. Pizarrita antes de pulsar. Pedid las dos raíces.',
      'Raíz de 16 entre raíz de 25: 4/5. Y también −4/5, porque al cuadrado sale positivo, como con los enteros. Comprobación: (4/5) al cuadrado es 16/25. Arriba y abajo: no vale hacer solo la raíz del numerador.',
      '¿Y raíz de −16/25? Pizarrita: ¿qué fracción al cuadrado da un número negativo?',
      'No existe, igual que raíz de −4. Para que la raíz de una fracción sea exacta, el numerador y el denominador tienen que ser cuadrados perfectos. En clase solo veremos raíces exactas.',
      'Al cuaderno: la regla, los ± y el ejemplo. Tres minutos.'],
   cuerpo:r=>BOX(RZB(FR('a','b'))+' = '+FR(RZ('a'),RZ('b'))+' &nbsp;<span style="font-size:1.1rem">'+('raíz del numerador entre raíz del denominador')+'</span>')+
     (r<2?'<p class="preg">'+('¿Cuánto es <b>'+RZB(FR(16,25))+'</b>?')+'</p>':'')+
     (r>=1?LN(RZB(FR(16,25))+' = '+FR(RZ(16),RZ(25))+' = '+OK('±'+FR(4,5)))+TX(('Compruebo: ')+'('+FR(4,5)+')<sup>2</sup> = '+FR(16,25)+(' y ')+'(−'+FR(4,5)+')<sup>2</sup> = '+FR(16,25)):'')+
     (r>=2?'<p class="preg">'+('¿Y <b>'+RZB('−'+FR(16,25))+'</b>?')+'</p>':'')+
     (r>=3?LN(RZB('−'+FR(16,25))+' → '+NO(NOEX))+TX(('<b>Exacta</b> si el numerador y el denominador son <b>cuadrados perfectos</b>.')):''),
   rev:['','',''],cmin:3,
   cuad:C(COP[3],[[('Raíz de una fracción'),[
       RZB(FR('a','b'))+' = '+FR(RZ('a'),RZ('b')),
       ('fracción <b>positiva</b>: <b>dos</b> raíces (±)'),
       ('fracción <b>negativa</b>: <b>no tiene</b> raíz'),
       ('<b>exacta</b> si numerador y denominador son cuadrados perfectos')]]],
     '<p class="xl">'+RZB(FR(16,25))+' = ±'+FR(4,5)+'</p>'),
   nota:'Verificado: √16 = 4; √25 = 5; (4/5)² = 16/25; (−4/5)² = 16/25; √(−16/25) no existe. Ejercicios del alumno con traducción durante la copia: √(1/4) = ±1/2; √(9/49) = ±3/7; √(25/64) = ±5/8; √(81/16) = ±9/4; √(−1/9) no existe. Criterio 1.2. Ejemplo 16 a) y b) del libro (p. 66). Copia 6.1.1, cmin 3. Alcance (docente, 29/11/2026): ligero, solo raíces exactas; fuera los resultados tipo ±√10/3 (ejemplo 16 d) [PENDIENTE de confirmar con la coordinación]. Dónde es fácil equivocarse al explicar: (1) se hace la raíz del numerador Y la del denominador (error típico: ±4/25); (2) los ± igual que con los enteros (notación del libro); en B7 solo la positiva; (3) el − delante de toda la fracción, dentro de la raíz, hace que no exista. Cuaderno: aquí no se evalúa.'},

  (()=>{const RN=('Raíz de arriba y de abajo: ');
   const V=(a,b,ra,rb)=>({q:RZB(FR(a,b)),pasos:[RN+FR(RZ(a),RZ(b)),'= <b>±'+FR(ra,rb)+'</b>'],fin:'±'+FR(ra,rb)});
   const L=[V(9,100,3,10),V(4,81,2,9),V(121,25,11,5),
     {q:RZB(FR(36,225)),pasos:[RN+FR(RZ(36),RZ(225))+' = ±'+FR(6,15),('Simplifico (÷ 3): ')+'<b>±'+FR(2,5)+'</b>'],fin:'±'+FR(2,5)},
     {q:RZB(FR(49,'□'))+' = '+FR(7,2),pasos:[('El denominador de la raíz es 2: ')+'□ = '+SQ(2),'□ = <b>4</b> &nbsp;→&nbsp; '+RZB(FR(49,4))+' = '+FR(7,2)]}];
   return{id:'b5-frac-pr',sub:'6',ep:'6',parte:2,kick:K6,titulo:('Practica: raíz de una fracción'),min:4,solo:1,ej:L,ejHasta:0,
   g:['Cinco apartados, uno a uno con «Paso ▶». Pizarrita antes de cada paso. En el d), antes de pulsar: ¿se puede simplificar el resultado? El e) va al revés: hay que encontrar el número del hueco.',
      'Repaso rápido. En el d), 6/15 se simplifica a 2/5; se podía simplificar antes: 36/225 = 4/25, y raíz de 4/25 es 2/5, el mismo resultado. En el e), 7/2 al cuadrado es 49/4: el hueco es 4.'],
   cuerpo:(r,st)=>'<p class="preg">'+('Resuelve uno a uno:')+'</p>'+tarjetas(L,r,st),
   rev:[''],
   nota:'Verificado: √(9/100) = ±3/10; √(4/81) = ±2/9; √(121/25) = ±11/5; √(36/225) = ±6/15 = ±2/5 (36/225 = 4/25); (7/2)² = 49/4 → □ = 4. Criterio 1.2. ⚠ a)-d) son A66.32 a), c), e) y f), y e) es A66.34 a): si se mandan deberes de la p. 66, A66.32 b) y d), A66.33 y A66.34 b)-d). Dónde es fácil equivocarse al explicar: (1) en d), simplificar al final o al principio da lo mismo; (2) 11/5 es impropia y ya irreducible: no hace falta pasarla a número mixto; (3) en e) el hueco es el cuadrado del denominador, no el denominador. Formativa: no se registra.'}})(),

  (()=>{const OPT=[['A','±'+FR(3,4),true,('raíz de arriba y de abajo: 3 y 4')],['B','±'+FR(9,8),false,('divide el denominador entre 2')],['C','±'+FR(3,16),false,('raíz solo del numerador')],['D',FR(81,256),false,('eleva al cuadrado en vez de hacer la raíz')]];
   return{id:'b5-bisagra2',sub:'6',ep:'6',parte:2,kick:K6,titulo:('Pregunta bisagra'),min:2,solo:1,
   g:['Pregunta bisagra, sin hablar: raíz de 9/16. Cada uno elige A, B, C o D en la pizarrita y la levanta a la vez. Cuenta cuántos hay de cada letra antes de pulsar.',
      'La respuesta es A: raíz de 9, 3; raíz de 16, 4; más menos 3/4. B divide entre 2, C hace la raíz solo del numerador (el mismo error que elevar solo el numerador en el punto 4) y D eleva en lugar de hacer la raíz. Si falla más de un tercio, volvemos a la regla con 16/25.'],
   cuerpo:r=>'<p class="preg">'+('¿Cuánto es <b>'+RZB(FR(9,16))+'</b>?')+'</p>'+
     '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(15rem,1fr));gap:.9rem;max-width:62rem">'+OPT.map(o=>{const v=r>=1,s=v?(o[2]?'background:var(--ok-bg);border-color:var(--ok-line)':'background:var(--no-bg);border-color:var(--no)'):'border-color:var(--line)';
       return'<div style="border:2px solid;border-radius:.8rem;padding:.7rem 1rem;'+s+'"><p style="margin:0;font-size:2.2rem"><b>'+o[0]+')</b> '+o[1]+(v?' &nbsp;'+(o[2]?OK('✓'):NO('✗')):'')+'</p><p class="muted" style="margin:.2rem 0 0;font-size:1.1rem">'+hid(v,o[3])+'</p></div>'}).join('')+'</div>',
   rev:[''],
   nota:'Verificado: √9 = 3; √16 = 4; (3/4)² = 9/16 → solo A; B: 9/(16 : 2) = 9/8; C: √9/16 = 3/16; D: (9/16)² = 81/256. Criterio 1.2. Formativa, no se registra. Dónde es fácil equivocarse al explicar: no corregir antes de contar las letras; C es el error típico de hacer la operación solo arriba.'}})(),

]});
})();
