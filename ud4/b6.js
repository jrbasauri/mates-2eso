/* UD4 Mt · Bloque 6 · Igualdades notables (libro pp. 86 y 88) — 24/12/2026. Canon v2.2 y anexo v6.
   Copias: parte 1, 6.1.1 (cmin 3) + 6.2.1 (cmin 3) = 6 min · parte 2, 6.3.1 (cmin 3). Colores: a morado, b cian. */
(function(){
'use strict';
const {C}=window.UDH;
const {X,idxU,opciones,tarjetas,tb,hid,col,OK,NO,MU,BOX}=window.UDH.L;
const A=h=>col('a',h),B=h=>col('b',h);
const LN=(h,s)=>'<p class="xl" style="margin:.3rem 0'+(s?';font-size:'+s:'')+'">'+h+'</p>';
const TX=h=>'<p style="font-size:1.45rem;margin:.3rem 0;max-width:36em">'+h+'</p>';
const DOS=(f,t)=>'<div style="display:flex;gap:2rem;flex-wrap:wrap;align-items:flex-start"><div style="flex:0 1 24rem;min-width:min(16rem,100%)">'+f+'</div><div style="flex:1 1 22rem;min-width:0">'+t+'</div></div>';
const COP=['6.1.1 Cuadrado de una suma','6.2.1 Cuadrado de una diferencia','6.3.1 Suma por diferencia'];
const K1='6.1 Cuadrado de una suma',K2='6.2 Cuadrado de una diferencia',K3='6.3 Suma por diferencia';
const SUM='('+A('a')+' + '+B('b')+')²',DIF='('+A('a')+' − '+B('b')+')²';
const FSUM=A('a²')+' + 2'+A('a')+B('b')+' + '+B('b²'),FDIF=A('a²')+' − 2'+A('a')+B('b')+' + '+B('b²'),FSPD=A('a²')+' − '+B('b²');
const SPD='('+A('a')+' + '+B('b')+') · ('+A('a')+' − '+B('b')+')';

/* Cuadrado de lado a + b en cuatro piezas; k = piezas destapadas (a², ab, ab, b²) */
const CUADRO=(k,chico)=>{const P=[[40,40,200,200,'a²','#7e22ce'],[240,40,110,200,'ab','#64748b'],[40,240,200,110,'ab','#64748b'],[240,240,110,110,'b²','#0e7490']];
  const T=(x,y,t,c)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" dominant-baseline="central" font-weight="700" fill="'+c+'">'+t+'</text>';
  return'<svg viewBox="0 0 356 356" role="img" aria-label="Cuadrado de lado a + b partido en cuatro piezas"'+(chico?' class="ud4-chico"':'')+' font-size="30" style="width:100%;max-width:min(23rem,48vh);height:auto">'+
    P.map((p,i)=>'<rect x="'+p[0]+'" y="'+p[1]+'" width="'+p[2]+'" height="'+p[3]+'" fill="'+p[5]+'" fill-opacity="'+(i<k?'.18':'0')+'" stroke="currentColor" stroke-width="2"/>'+(i<k?T(p[0]+p[2]/2,p[1]+p[3]/2,p[4],p[5]):'')).join('')+
    T(140,20,'a','#7e22ce')+T(295,20,'b','#0e7490')+T(20,140,'a','#7e22ce')+T(20,295,'b','#0e7490')+'</svg>'};

/* La L (a² − b²) y el rectángulo de a + b por a − b. k = 0 la L; 1 cortada; 2 recompuesta */
const FIGL=k=>{const T=(x,y,t,c)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" dominant-baseline="central" font-weight="700" fill="'+(c||'currentColor')+'">'+t+'</text>';
  const R=(x,y,w,h,c,o,d)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'" fill-opacity="'+o+'" stroke="currentColor" stroke-width="2"'+(d?' stroke-dasharray="8 6"':'')+'/>';
  const c1=k?'#a16207':'#64748b',c2='#64748b';
  let s=R(50,50,120,80,c1,'.22')+R(50,130,200,120,c2,'.22')+R(170,50,80,80,'#0e7490','0',1);
  if(!k)s+='<rect x="51" y="127" width="118" height="6" fill="#d9dde6" fill-opacity="1"/>';
  s+=T(150,272,'a','#7e22ce')+T(28,150,'a','#7e22ce')+T(210,30,'b','#0e7490')+T(272,90,'b','#0e7490')+T(110,30,'a − b')+(k?T(292,190,'a − b'):'');
  if(k>=2)s+=R(360,130,200,120,c2,'.22')+R(560,130,80,120,c1,'.22')+T(460,272,'a','#7e22ce')+T(600,272,'b','#0e7490')+T(500,108,'a + b')+T(678,190,'a − b');
  return'<svg viewBox="0 0 720 295" role="img" aria-label="'+(k>=2?'La figura en L recompuesta como un rectángulo de a + b por a − b':'Cuadrado de lado a sin un cuadrado de lado b')+'" font-size="28" fill="currentColor" style="width:100%;max-width:min(62rem,100vh);height:auto">'+s+'</svg>'};

const CUAD1=C(COP[0],[['Cuadrado de una suma',[
    SUM+' = '+FSUM,
    'cuadrado del 1.º + <b>doble</b> del 1.º por el 2.º + cuadrado del 2.º']]],
  '<p class="xl">'+X('(2x+7)^2')+' = '+X('4x^2+28x+49')+'</p>');
const CUAD2=C(COP[1],[['Cuadrado de una diferencia',[
    DIF+' = '+FDIF,
    'el último término es <b>positivo</b>: es un cuadrado']]],
  '<p class="xl">'+X('(5x-3)^2')+' = '+X('25x^2-30x+9')+'</p>');
const CUAD3=C(COP[2],[['Suma por diferencia',[
    SPD+' = '+FSPD,
    'los términos del medio se <b>anulan</b>']]],
  '<p class="xl">'+X('(4x+9)*(4x-9)')+' = '+X('16x^2-81')+'</p>');

/* apartado: enunciado, paso intermedio y resultado */
const E=(q,med,fin)=>({q:X(q),fin:X(fin),pasos:[med,X(fin)]});
const PR1=[E('(x+6)^2',X('x^2+2*x*6+6^2'),'x^2+12x+36'),E('(3x+2)^2',X('(3x)^2+2*3x*2+2^2'),'9x^2+12x+4'),E('(x^2+5)^2',X('(x^2)^2+2*x^2*5+5^2'),'x^4+10x^2+25')];
const PR2=[E('(x-7)^2',X('x^2-2*x*7+7^2'),'x^2-14x+49'),E('(2x-7)^2',X('(2x)^2-2*2x*7+7^2'),'4x^2-28x+49')];
const PR3=[E('(x+8)*(x-8)',X('x^2-8^2'),'x^2-64'),E('(4x+3)*(4x-3)',X('(4x)^2-3^2'),'16x^2-9'),
  {q:X('(-x+6)*(x+6)'),fin:X('36-x^2'),pasos:['Igual: <b>6</b>; cambia de signo: <b>x</b> → '+X('6^2-x^2'),X('36-x^2')]}];
const M=(q,tipo,med,fin)=>({q:X(q),fin:X(fin),pasos:['<b>'+tipo+'</b>',med,X(fin)]});
const PR4=[M('(2x+5)^2','Cuadrado de una suma',X('(2x)^2+2*2x*5+5^2'),'4x^2+20x+25'),M('(3x-4)^2','Cuadrado de una diferencia',X('(3x)^2-2*3x*4+4^2'),'9x^2-24x+16'),M('(3x+1)*(3x-1)','Suma por diferencia',X('(3x)^2-1^2'),'9x^2-1')];

const OPT1=[['A',X('9x^2+16'),false,'Falta el doble producto, 24x.'],['B',X('9x^2+24x+16'),true,'(3x)² + 2 · 3x · 4 + 4².'],['C',X('3x^2+24x+16'),false,'(3x)² es 9x², no 3x².'],['D',X('9x^2+12x+16'),false,'El producto del medio va doble: 24x.']];
const OPT2=[['A',X('4x^2-25'),true,'Los términos del medio se anulan.'],['B',X('2x^2-25'),false,'(2x)² es 4x².'],['C',X('4x^2+25'),false,'−5 por 5 es −25.'],['D',X('4x^2-20x+25'),false,'Eso es (2x − 5)².']];

/* el resultado, entero en su línea */
PR1.forEach(it=>{it.fin='<span style="white-space:nowrap">'+it.fin+'</span>'});
PR2.forEach(it=>{it.fin='<span style="white-space:nowrap">'+it.fin+'</span>'});
PR3.forEach(it=>{it.fin='<span style="white-space:nowrap">'+it.fin+'</span>'});
PR4.forEach(it=>{it.fin='<span style="white-space:nowrap">'+it.fin+'</span>'});

window.UDH.bloque({id:'b6',etq:'Bloque 6: Igualdades notables',etqCopia:'Al cuaderno',fecha:'pp. 86 y 88',titulo:'Igualdades notables',
 resumen:'Cuadrado de una suma y de una diferencia (con áreas y multiplicando) y suma por diferencia; distinguir cuál es cada una.',
 apartados:[['cuaderno','Cuaderno']],
 subs:{'6.1':'Cuadrado de una suma','6.2':'Cuadrado de una diferencia','6.3':'Suma por diferencia'},
 pantallas:[
  {id:'b6-portada',sub:'portada',ep:'6.1',parte:1,kick:'UD4: Expresiones algebraicas',titulo:'Bloque 6. Igualdades notables',min:1,
   g:['Página nueva en el cuaderno. Los deberes van en dos tandas: anotar las dos.'],
   cuerpo:idxU('b6',COP)+
     '<p class="box"><b>Deberes</b> (libro, pp. 86 y 88). <b>1.ª tanda</b>, tras el cuadrado de una diferencia: pág. 86, 28 (a, d, f) y 29.<br><b>2.ª tanda</b>, tras la suma por diferencia: pág. 88, 35 (a, c) y 36 (a, b); pág. 89, 42.</p>',
   nota:'Verificado: cuentas con código. De reserva: pág. 86, 28 b) (1.ª tanda) y pág. 88, 37 (2.ª). Son identidades: valen para cualquier número, no se resuelven.'},

  {id:'b6-abre',sub:'6.1',ep:'6.1',parte:1,marca:'6.1',kick:K1,titulo:'¿Es lo mismo?',min:4,solo:1,
   g:['Calcular las dos en la pizarrita, sin comentar todavía.',
      '25 y 13. No es lo mismo: el cuadrado de una suma no es la suma de los cuadrados.',
      'Faltan 12, que es 2 · 2 · 3. ¿De dónde salen? Dejar la pregunta abierta: la figura la contesta.'],
   cuerpo:r=>LN(X('(2+3)^2')+(r>=1?' = '+X('5^2')+' = <b>25</b>':''),'2.3rem')+
     LN(X('2^2+3^2')+(r>=1?' = '+X('4+9')+' = <b>13</b>':''),'2.3rem')+
     '<p class="preg">'+(r<2?'¿Sale lo mismo?':'¿Dónde están los <b>12</b> que faltan?')+'</p>'+
     (r>=2?LN('25 − 13 = 12 = '+X('2*2*3')):''),
   rev:['',''],
   nota:'Verificado: cuentas con código. Error central de la unidad: (a + b)² = a² + b². Se desmonta con un número.'},

  {id:'b6-suma',sub:'6.1',ep:'6.1',parte:1,marca:'6.1.1',kick:K1,titulo:'Cuadrado de una suma',min:7,solo:1,
   g:['Un cuadrado de lado a + b. ¿Qué área tiene? Se parte en cuatro piezas.',
      'La grande es un cuadrado de lado a: área a².',
      'Un rectángulo de a por b.',
      'Otro rectángulo igual.',
      'Y un cuadrado de lado b. Quien escribe a² + b² se deja los dos rectángulos.',
      'Lo mismo con cuentas: un cuadrado es multiplicar dos veces, todos con todos.',
      'La fórmula, al final: cuadrado del primero, doble del primero por el segundo y cuadrado del segundo.',
      'Con 2x y 7. ¿Quién es a? ¿Quién es b? Pizarrita antes de destapar.',
      'Paso intermedio con paréntesis: (2x)² es 4x², no 2x².',
      'Al cuaderno: la fórmula, la frase y el ejemplo. Tres minutos.'],
   cuerpo:r=>DOS(CUADRO(Math.min(r,4),r>=5),
     '<p class="preg">¿Cuánto vale '+SUM+'?</p>'+
     (r>=5?LN('('+A('a')+' + '+B('b')+') · ('+A('a')+' + '+B('b')+')<br>= '+A('a²')+' + '+A('a')+B('b')+' + '+A('a')+B('b')+' + '+B('b²')):'')+
     (r>=6?BOX(SUM+' = '+FSUM):'')+
     (r>=7?LN(X('(2x+7)^2')+hid(r>=8,' = '+X('(2x)^2+2*2x*7+7^2')+'<br>= '+OK(X('4x^2+28x+49')))):'')),
   rev:['','','','','','','',''],cmin:3,cuad:CUAD1,
   nota:'Verificado: cuentas con código. Dónde es fácil equivocarse al explicar: saltarse el paso con paréntesis. Actividades del libro: pág. 86.'},

  {id:'b6-suma-pr',sub:'6.1',ep:'6.1',parte:1,kick:K1,titulo:'Practica: cuadrado de una suma',min:5,solo:1,ej:PR1,ejHasta:0,
   g:['Tres apartados con «Paso ▶». El paso intermedio es obligatorio, escrito en el cuaderno.',
      'En el tercero, (x²)² es x⁴.'],
   cuerpo:(r,st)=>'<p class="preg">Desarrolla, escribiendo el paso intermedio:</p>'+tarjetas(PR1,r,st),
   rev:[''],
   nota:'Verificado: cuentas con código. Error típico: (3x)² = 3x²; escribir (3x)² = 3x · 3x. Formativa.'},

  {id:'b6-bis1',sub:'6.1',ep:'6.1',parte:1,kick:K1,titulo:'Pregunta bisagra',min:2,solo:1,
   g:['Sin hablar. Elegir letra y mostrar a la vez.',
      'La respuesta es B. A: olvida los rectángulos. C: (3x)² mal. D: el producto sin doblar. Si falla más de un tercio, volver a la figura.'],
   cuerpo:r=>'<p class="preg">¿Cuánto es '+X('(3x+4)^2')+'?</p>'+opciones(OPT1,r),
   rev:[''],
   nota:'Verificado: cuentas con código. Cada distractor es un error típico. Formativa, no se registra.'},

  {id:'b6-dif',sub:'6.2',ep:'6.2',parte:1,kick:K2,titulo:'Cuadrado de una diferencia',min:4,solo:1,
   g:['Ahora con una resta. ¿Cómo empezamos si no nos sabemos ninguna fórmula? Multiplicando.',
      'Todos con todos. Atención a −3 por −3.',
      'Los del medio son iguales y se suman.',
      'La fórmula: la de antes, cambiando el signo del doble producto.',
      'El último término es +b²: es un cuadrado, no puede salir negativo.',
      'Al cuaderno. Tres minutos.'],
   cuerpo:r=>LN(X('(5x-3)^2'),'2.2rem')+
     (r>=1?LN('= '+X('(5x-3)*(5x-3)')+' = '+X('25x^2-15x-15x+9')):'')+
     (r>=2?LN('= '+OK(X('25x^2-30x+9'))):'')+
     (r>=3?BOX(DIF+' = '+FDIF):'')+
     (r>=4?TX('El último término es <b>positivo</b>: es un cuadrado.'):''),
   rev:['','','',''],cmin:3,cuad:CUAD2,
   nota:'Verificado: cuentas con código. No hace falta otra fórmula: es la de la suma con −b. Dónde es fácil equivocarse al explicar: el signo del último término. Actividades del libro: pág. 86.'},

  {id:'b6-dif-pr',sub:'6.2',ep:'6.2',parte:1,kick:K2,titulo:'Practica: cuadrado de una diferencia',min:4,solo:1,ej:PR2,ejHasta:0,
   g:['Dos apartados. Antes de operar: ¿qué signo tendrá el último término?',
      'Último término positivo en los dos.'],
   cuerpo:(r,st)=>'<p class="preg">Desarrolla:</p>'+tarjetas(PR2,r,st),
   rev:[''],
   nota:'Verificado: cuentas con código. Error típico: (a − b)² terminado en −b². Formativa.'},

  {id:'b6-error1',sub:'6.2',ep:'6.2',parte:1,kick:K2,titulo:'Encuentra el error',min:3,solo:1,
   g:['Hay un error. Pizarrita: cuál y por qué.',
      'El último término: (−3)² = +9.',
      'Comprobación con x = 3: (12 − 3)² = 81. La escrita daría 63.'],
   cuerpo:r=>LN(X('(4x-3)^2')+' = '+X('16x^2-24x')+' '+(r>=1?NO('− 9'):'− 9'),'2.3rem')+
     '<p class="preg">¿Dónde está el error?</p>'+
     (r>=1?LN('Es '+OK('+ 9')+': '+X('(-3)^2')+' = 9. Queda '+X('16x^2-24x+9')):'')+
     (r>=2?TX('Con x = 3: '+X('(4*3-3)^2')+' = 81, y '+X('16*9-24*3-9')+' = 63. '+NO('No coinciden')+'.'):''),
   rev:['',''],
   nota:'Verificado: cuentas con código. Comprobar siempre con x = 3 o mayor. Si falla, hay error seguro; si coincide, no es demostración.'},

  {id:'b6-spd-abre',sub:'6.3',ep:'6.3',parte:2,marca:'6.3',kick:K3,titulo:'Sin multiplicar',min:3,solo:1,
   g:['¿52 · 48 de cabeza? Pensar qué número está en medio.',
      '50 está en medio: uno es 50 + 2 y el otro 50 − 2.',
      'Al multiplicar, +100 y −100 se anulan: 2500 − 4.'],
   cuerpo:r=>LN(X('52*48'),'2.4rem')+'<p class="preg">¿Se puede calcular <b>sin multiplicar</b> 52 por 48?</p>'+
     (r>=1?LN('= '+X('(50+2)*(50-2)')):'')+
     (r>=2?LN('= '+X('2500-100+100-4')+' = '+X('50^2-2^2')+' = '+OK('2496')):''),
   rev:['',''],
   nota:'Verificado: cuentas con código. Abre la tercera igualdad con números antes de las letras.'},

  {id:'b6-spd',sub:'6.3',ep:'6.3',parte:2,kick:K3,titulo:'Suma por diferencia',min:5,solo:1,
   g:['Los mismos dos términos, una vez sumando y otra restando. Multiplicad todos con todos.',
      '+36x y −36x.',
      'Se anulan: quedan dos términos.',
      'La fórmula: cuadrado del que se repite menos cuadrado del que cambia de signo.',
      'Al cuaderno. Tres minutos.'],
   cuerpo:r=>LN(X('(4x+9)*(4x-9)'),'2.2rem')+
     (r>=1?LN('= '+X('16x^2-36x+36x-81')):'')+
     (r>=2?LN('= '+OK(X('16x^2-81'))):'')+
     (r>=3?BOX(SPD+' = '+FSPD):''),
   rev:['','',''],cmin:3,cuad:CUAD3,
   nota:'Verificado: cuentas con código. a es lo que aparece igual en los dos paréntesis y b lo que cambia de signo. Actividades del libro: pág. 88.'},

  {id:'b6-spd-fig',sub:'6.3',ep:'6.3',parte:2,kick:K3,titulo:'Con áreas',min:4,solo:1,
   g:['A un cuadrado de lado a se le quita de una esquina otro de lado b. ¿Qué área queda?',
      'Se corta la L en dos rectángulos. Los dos tienen un lado igual: a − b.',
      'Se gira el pequeño y se pega: un rectángulo de base a + b y altura a − b. Misma área.'],
   cuerpo:r=>'<p class="preg">¿Qué área queda?</p>'+FIGL(r)+
     LN(r>=2?FSPD+' = '+SPD:FSPD),
   rev:['',''],
   nota:'Verificado: cuentas con código. Es la figura de la pág. 88. El área no cambia al mover las piezas.'},

  {id:'b6-spd-pr',sub:'6.3',ep:'6.3',parte:2,kick:K3,titulo:'Practica: suma por diferencia',min:6,solo:1,ej:PR3,ejHasta:0,
   g:['Tres apartados. En cada uno: ¿qué se repite y qué cambia de signo?',
      'En el tercero se repite el 6 aunque vaya en segundo lugar: sale 36 − x².'],
   cuerpo:(r,st)=>'<p class="preg">Calcula sin multiplicar todos con todos:</p>'+tarjetas(PR3,r,st),
   rev:[''],
   nota:'Verificado: cuentas con código. Dónde es fácil equivocarse al explicar: el orden no decide quién es a. Formativa.'},

  {id:'b6-tres',sub:'6.3',ep:'6.3',parte:2,kick:K3,titulo:'Las tres juntas',min:3,solo:1,
   g:['Completad la tabla de memoria: términos, doble producto y último signo.',
      'Primera fila.','Segunda fila: solo cambia el signo del medio.','Tercera: dos términos, sin doble producto, último signo menos.'],
   cuerpo:r=>'<p class="preg">¿En qué se distinguen?</p>'+
     '<div style="font-size:1.6rem">'+tb([['<th class="l">Igualdad</th>','<th>Términos</th>','<th>Doble producto</th>','<th>Último signo</th>']].concat(
       [[SUM,'3','+2ab','+'],[DIF,'3','−2ab','+'],[SPD,'2','no hay','−']].map((f,i)=>['<td class="l">'+f[0]+'</td>'].concat(f.slice(1).map(c=>'<td>'+hid(r>i,c)+'</td>')))))+'</div>',
   rev:['','',''],
   nota:'Verificado: cuentas con código. Sirve para decidir antes de operar en la pantalla siguiente.'},

  {id:'b6-mezcla',sub:'6.3',ep:'6.3',parte:2,kick:K3,titulo:'¿Cuál es cada una?',min:6,solo:1,ej:PR4,ejHasta:0,
   g:['Primero decir en voz alta cuál de las tres es; después operar.',
      'Quien no la recuerde puede multiplicar todos con todos: sale lo mismo.'],
   cuerpo:(r,st)=>'<p class="preg">Di cuál es y después desarrolla:</p>'+tarjetas(PR4,r,st),
   rev:[''],
   nota:'Verificado: cuentas con código. Intercala las tres para obligar a elegir. Formativa.'},

  {id:'b6-error2',sub:'6.3',ep:'6.3',parte:2,kick:K3,titulo:'Encuentra el error',min:3,solo:1,
   g:['Hay un error. Pizarrita: qué falta.',
      'Falta el doble producto: 2 · 2x · 3 = 12x.',
      'Con x = 3: 81 frente a 45. La diferencia, 36, es justo 12 · 3.'],
   cuerpo:r=>LN(X('(2x+3)^2')+' = '+X('4x^2+9'),'2.3rem')+
     '<p class="preg">¿Dónde está el error?</p>'+
     (r>=1?LN('Falta '+OK('12x')+': '+X('4x^2+12x+9')):'')+
     (r>=2?TX('Con x = 3: '+X('(2*3+3)^2')+' = 81, y '+X('4*9+9')+' = 45. '+NO('Faltan 36')+' = '+X('12*3')+'.'):''),
   rev:['',''],
   nota:'Verificado: cuentas con código. Error central de la unidad. Si reaparece, volver a la figura de los dos rectángulos.'},

  {id:'b6-bis2',sub:'6.3',ep:'6.3',parte:2,kick:K3,titulo:'Pregunta bisagra',min:2,solo:1,
   g:['Sin hablar. Elegir letra y mostrar a la vez.',
      'La respuesta es A. B: (2x)² mal. C: signo de −5 · 5. D: confunde con el cuadrado de una diferencia. Si falla más de un tercio, multiplicar una vez a mano.'],
   cuerpo:r=>'<p class="preg">¿Cuánto es '+X('(2x-5)*(2x+5)')+'?</p>'+opciones(OPT2,r),
   rev:[''],
   nota:'Verificado: cuentas con código. Cada distractor es un error típico. Formativa, no se registra.'}
 ]});
})();
