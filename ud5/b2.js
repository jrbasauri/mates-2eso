/* UD5 Mt · Bloque 2 · Elementos de una ecuación. */
(function(){
'use strict';
const {C,CP}=window.UDH;
const {MU,BOX}=window.UDH.L;
const m=U5.m,PR=U5.preg,hid=U5.si_;
const C1='2.1.1 Las piezas',C2='2.2.1 Comprobar una solución';
const K1='2.1 Miembros, términos y grado',K2='2.2 Soluciones y ecuaciones equivalentes';
const NOTA='Verificado: cuentas con código.';

/* La ecuación grande: llaves de miembro, cajas de término, incógnita y grado. r: 0 a 3 */
const PIEZAS=r=>{const T=[['4x²',70,104,1],['−7x',184,100,1],['+2',294,70,0],['5',440,50,0],['−x',502,70,1]];
  const x=v=>'<tspan font-style="italic">'+v+'</tspan>';
  const tx=['4'+x('x')+'²','−7'+x('x'),'+2','5','−'+x('x')];
  let s='<svg class="b2-piezas" viewBox="0 0 600 270" role="img" aria-label="4x² − 7x + 2 = 5 − x con sus partes" fill="currentColor">';
  T.forEach((t,k)=>{const col=r>=2?(t[3]?'var(--inc)':'var(--ind)'):'currentColor';
    if(r>=2)s+='<rect x="'+t[1]+'" y="80" width="'+t[2]+'" height="66" rx="8" fill="none" stroke="'+col+'" stroke-width="3"/>';
    s+='<text x="'+(t[1]+t[2]/2)+'" y="128" text-anchor="middle" font-size="44" style="fill:'+col+'">'+tx[k]+'</text>'});
  s+='<text x="402" y="128" text-anchor="middle" font-size="44">=</text>';
  if(r>=1)[[70,364,'primer miembro'],[440,572,'segundo miembro']].forEach(b=>{const c=(b[0]+b[1])/2;
    s+='<path d="M'+b[0]+' 158q0 12 12 12H'+(c-12)+'q12 0 12 12q0-12 12-12H'+(b[1]-12)+'q12 0 12-12" fill="none" stroke="currentColor" stroke-width="2.5"/>'+
      '<text x="'+c+'" y="208" text-anchor="middle" font-size="24">'+b[2]+'</text>'});
  if(r>=3)s+='<g font-size="24" font-weight="700" stroke="none"><text x="150" y="30" text-anchor="middle">grado 2</text><text x="92" y="254" text-anchor="middle">incógnita</text></g>'+
    '<path d="M148 40L144 88m-8-10l8 10l9-9M92 232L112 140m-11 9l11-9l5 13" fill="none" stroke="currentColor" stroke-width="2.5"/>';
  return s+'</svg>'};
const CUAD1=C(C1,[['Miembro',['todo lo que hay a un lado del =']],['Término',['cada sumando, <b>con su signo</b>']],['Incógnita',['la letra que buscamos']],['Grado',['el mayor exponente, ya reducida']]],PIEZAS(3));

/* Dos cajas, una por miembro, y el = con interrogación */
const CAJAS=(a,b,q)=>'<div class="b2-cajas"><div class="card">'+a+'</div><span class="b2-igq">'+(q?'=<sup>?</sup>':'=')+'</span><div class="card">'+b+'</div></div>';
const CUAD2=CP(C2,[['Sustituyo todas las x por el número, entre paréntesis.'],['Calculo cada miembro por separado.'],['Si dan lo mismo, es solución.']],
  CAJAS(m('(-2)^2 + (-2)')+'<br>4 − 2 = <b>2</b>','<b>2</b>',true)+'<p>'+m('x^2 + x = 2')+' con x = −2: sí.</p>');

const DIANA='<svg class="b2-diana" viewBox="0 0 120 120" role="img" aria-label="Diana: hay que llegar a 2" fill="none" stroke="currentColor" stroke-width="3"><circle cx="60" cy="60" r="56"/><circle cx="60" cy="60" r="40"/><circle cx="60" cy="60" r="24"/><text x="60" y="71" text-anchor="middle" font-size="32" font-weight="700" fill="currentColor" stroke="none">2</text></svg>';
/* Tabla de valores: en qué pulsación se destapa cada fila */
const TABLA=r=>'<table class="t b2-tabla"><tr><th>x</th><th>'+m('x^2 + x')+'</th><th>¿Da 2?</th></tr>'+
  [['−2','(-2)^2 + (-2) = 2',3,true],['−1','(-1)^2 + (-1) = 0',3,false],['0','0^2 + 0 = 0',3,false],['1','1^2 + 1 = 2',2,true],['2','2^2 + 2 = 6',1,false]].map(f=>{const v=r>=f[2];
    return'<tr'+(v&&f[3]?' class="si"':'')+'><th scope="row">'+f[0]+'</th><td>'+hid(v,m(f[1]))+'</td><td>'+hid(v,f[3]?U5.si('sí'):U5.no('no'))+'</td></tr>'}).join('')+'</table>';

/* Tres tarjetas a un punto y una cuarta a dos */
const EQS=['3x = 12','x + 5 = 9','2x − 1 = 7','x² = 16'];
const ROT=t=>t.replace(/x/g,'<tspan font-style="italic">x</tspan>');
const UNE=r=>{if(window.F5.recta)return'<div class="b2-tarj">'+EQS.map((e,k)=>hid(k<3||r>=2,'<div class="card xl">'+m(e)+'</div>')).join('')+'</div>'+
    window.F5.recta(-5,5,r>=2?[{x:4,et:'4'},{x:-4,et:'−4'}]:r>=1?[{x:4,et:'4'}]:[]);
  const px=v=>320+v*56;let s='<svg class="b2-une" viewBox="0 0 640 250" role="img" aria-label="Ecuaciones unidas a sus soluciones en una recta" fill="currentColor">'+
    '<path d="M20 205H620" stroke="currentColor" stroke-width="2.5"/>';
  for(let v=-5;v<=5;v++)s+='<path d="M'+px(v)+' 199v12" stroke="currentColor" stroke-width="2"/><text x="'+px(v)+'" y="236" text-anchor="middle" font-size="22">'+(v<0?'−'+-v:v)+'</text>';
  EQS.forEach((e,k)=>{const x=82+k*159;if(k===3&&r<2)return;
    if(k<3&&r>=1)s+='<path d="M'+x+' 66L'+px(4)+' 197" fill="none" stroke="var(--inc)" stroke-width="3"/>';
    if(k===3)s+='<path d="M'+x+' 66L'+px(4)+' 197M'+x+' 66L'+px(-4)+' 197" fill="none" stroke="var(--ind)" stroke-width="3" stroke-dasharray="9 6"/>';
    s+='<rect x="'+(x-72)+'" y="10" width="144" height="56" rx="8" fill="none" stroke="currentColor" stroke-width="2"/><text x="'+x+'" y="47" text-anchor="middle" font-size="27">'+ROT(e)+'</text>'});
  if(r>=1)s+='<circle cx="'+px(4)+'" cy="205" r="9" fill="var(--inc)"/>';
  if(r>=2)s+='<circle cx="'+px(-4)+'" cy="205" r="9" fill="var(--ind)"/>';
  return s+'</svg>'};

const VOTA='<p class="muted">Vota el grado: 0, 1, 2 o 3.</p>';

UDH.bloque({id:'b2',etq:'Bloque 2: Elementos de una ecuación',etqCopia:'Al cuaderno',fecha:'p. 99',titulo:'Elementos de una ecuación',
 resumen:'Cómo se llama cada pieza de una ecuación y qué significa que un número sea solución.',
 apartados:[['cuaderno','Cuaderno']],
 subs:{'2.1':'Miembros, términos y grado','2.2':'Soluciones y ecuaciones equivalentes'},
 pantallas:[
  U5.portada({id:'b2-portada',ep:'2.1',bloque:'b2',copias:[C1,C2],libro:'p. 99',titulo:'Bloque 2. Elementos de una ecuación',
    deberes:'p. 99, actividad 4 a, b y d; p. 99, actividad 5.',
    g:['Ponemos nombre a las piezas. Los usaremos cada día.'],
    nota:NOTA+' Reserva de deberes: p. 98, act. 2, y p. 110, act. 65.'}),

  {id:'b2-partes',sub:'2.1',ep:'2.1',parte:1,marca:'2.1.1',kick:K1,titulo:'Las piezas de una ecuación',min:4,solo:1,
   g:['Deja que cuenten. Suele faltar algún signo.','Miembro: todo lo que hay a un lado.',
      'El signo va con su término: la caja es −7x, no 7x. Son cinco términos.',
      'La incógnita es la letra que buscamos. El grado, el mayor exponente cuando ya está reducida.',
      'Al cuaderno, tres minutos. Que dibujen las cajas.'],
   cuerpo:r=>PR(r<1?'¿Cuántas piezas ves?':'Cada pieza tiene su nombre.')+PIEZAS(r),
   rev:['','',''],cmin:3,cuad:CUAD1,
   nota:NOTA},

  U5.cadena({id:'b2-grado',sub:'2.1',ep:'2.1',kick:K1,titulo:'¿De qué grado es?',min:3,
   antes:()=>VOTA,
   pasos:[['x(x+4) = x^2+12'],['x^2+4x = x^2+12','quito el paréntesis'],['4x = 12','− x² en los dos']],
   concl:'Primero se reduce y después se mira: <b>grado 1</b>.',
   g:['Casi todos dirán 2: se ve un cuadrado.','El x² está en los dos miembros. Lo quitamos de los dos y se va.'],
   nota:NOTA}),

  U5.cadena({id:'b2-ej1',sub:'2.1',ep:'2.1',kick:K1,titulo:'¿Y el grado de esta?',min:2,
   antes:()=>VOTA,
   pasos:[['(x-4)(x+1) = 0'],['x^2+x-4x-4 = 0','multiplico'],['x^2-3x-4 = 0','reduzco']],
   concl:'<b>Grado 2</b>, aunque no se viera ningún cuadrado.',
   g:['Ahora al revés: no se ve ningún cuadrado.','Hay que operar antes de decidir.'],
   nota:NOTA}),

  U5.bisagra({id:'b2-bis1',sub:'2.1',ep:'2.1',kick:K1,titulo:'¿Qué grado tiene?',preg:m('x(x+2) = x^2+8'),
   opc:[['A','2',false,'no se ha reducido'],['B','1',true,'al quitar x² en los dos miembros queda 2x = 8'],
     ['C','3',false,'se han sumado exponentes'],['D','0',false,'se ha quitado también la x']],
   g:['Letra en la pizarrita. Es como la de antes, con otros números.','Si sale mucho A, repite el paso de quitar x² en los dos miembros.'],
   nota:NOTA}),

  {id:'b2-prueba',sub:'2.2',ep:'2.2',parte:1,marca:'2.2.1',kick:K2,titulo:'¿Qué número la cumple?',min:4,solo:1,
   g:['¿Con qué número empezaríais? Que propongan.','El 2 de la derecha engaña: no es la solución.',
      'El 1 la cumple. ¿Hemos terminado?','Hay otra, y es negativa. Los paréntesis son obligatorios: (−2)² es 4.',
      'Al cuaderno, tres minutos.'],
   cuerpo:r=>U5.linea(m('x^2 + x = 2'))+'<div class="b2-prueba">'+TABLA(r)+'<div class="b2-lado">'+DIANA+
     hid(r>=3,'<p>'+U5.clave('solución: hace verdadera la igualdad')+'</p><p class="xl">Soluciones: x = −2 y x = 1</p>')+'</div></div>',
   rev:['','',''],cmin:3,cuad:CUAD2,
   nota:NOTA},

  {id:'b2-ej2',sub:'2.2',ep:'2.2',parte:1,kick:K2,titulo:'Comprueba tú',min:3,solo:1,
   g:['No la resuelvas: solo hay que comprobar. Cada mitad de la clase, un miembro.','Restar −3 es sumar 3. Ahí se falla.'],
   cuerpo:r=>PR('¿Es −3 solución de '+m('2(x+5) = 1-x')+'?')+
     CAJAS('<p class="muted">Primer miembro</p><p class="xl">'+m('2(x+5)')+'</p><p class="xl">'+hid(r>=1,m('2 · (-3+5) = 4'))+'</p>',
       '<p class="muted">Segundo miembro</p><p class="xl">'+m('1-x')+'</p><p class="xl">'+hid(r>=1,m('1-(-3) = 4'))+'</p>',r<1)+
     hid(r>=1,'<p class="box u5-concl">Los dos miembros valen 4: <b>sí</b>.</p>'),
   rev:[''],
   nota:NOTA},

  {id:'b2-equiv',sub:'2.2',ep:'2.2',parte:1,kick:K2,titulo:'Tres ecuaciones en tarjetas',min:3,solo:1,
   g:['Que prueben con 4 en las tres.','Resolver será ir cambiando de equivalente en equivalente hasta que la x quede sola.',
      'Tienen que coincidir todas las soluciones, no una.'],
   cuerpo:r=>PR('¿Qué tienen en común?')+UNE(r)+
     hid(r>=1,'<p>Las tres se cumplen con 4. '+U5.clave('equivalentes: mismas soluciones')+'</p>')+
     hid(r>=2,'<p>'+m('x^2 = 16')+' se cumple con 4 y con −4: comparte una, pero <b>no es equivalente</b>.</p>'),
   rev:['',''],
   nota:NOTA},

  U5.bisagra({id:'b2-bis2',sub:'2.2',ep:'2.2',kick:K2,titulo:'¿Qué número es solución?',preg:m('x^2+x = 6'),
   opc:[['A','3',false,'da 12: falta el signo'],['B','−2',false,'da 2'],['C','−3',true,'9 − 3 = 6'],['D','6',false,'es el resultado, no la x']],
   g:['Pizarrita. Avisa: hay que comprobar, no adivinar.','Quien dice A ha olvidado el signo. El 2 también es solución, pero no está.'],
   nota:NOTA}),

  U5.cadena({id:'b2-casa',sub:'2.2',ep:'2.2',kick:K2,titulo:'Más comprobaciones',min:0,alu:1,col:false,
   enun:'¿Es 5 solución de la primera? ¿Y −4 de la segunda?',
   cadenas:[[['3x-4 = 2x+1'],['3 · 5 - 4 = 2 · 5 + 1','pongo 5'],['11 = 11','calculo']],
     [['x^2+2x = 8'],['(-4)^2 + 2 · (-4) = 8','pongo −4'],['16-8 = 8','calculo'],['8 = 8','reduzco']]],
   concl:'Sí: con 5, los dos miembros valen 11. Sí: con −4, 16 − 8 = 8.',
   g:['Para casa.','Para casa.'],
   nota:NOTA})
 ]});
})();
