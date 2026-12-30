/* UD5 Mt · Bloque 3 · Ecuaciones de primer grado. */
(function(){
'use strict';
const {CP}=window.UDH;
const m=U5.m,PR=U5.preg,hid=U5.si_;
const C1='3.1.1 Despejar la x',C2='3.2.1 Juntar y despejar';
const K1='3.1 La balanza y la transposición',K2='3.2 Términos en los dos miembros';
const NOTA='Verificado: cuentas con código.';

/* Balanza quieta de respaldo: bolsas (x) y canicas (1). Lo que se quita sale atenuado y tachado */
const platos=o=>{const q=o.quita||{},cae=o.inclina,dy=l=>cae?(cae===l?26:-26):0;
  const plato=(l,cx)=>{const P=o[l],Q=q[l]||{},y=190+dy(l);let s='<path d="M'+(cx-130)+' '+y+'H'+(cx+130)+'" stroke="currentColor" stroke-width="6" stroke-linecap="round"/>';
    const fuera=(v,h,x,yy,r)=>v?'<g opacity=".3">'+h+'</g><path d="M'+(x-r)+' '+(yy+r)+'L'+(x+r)+' '+(yy-r)+'" stroke="var(--no)" stroke-width="3"/>':h;
    const nx=P.x||0,n=P.n||0;
    for(let i=0;i<nx;i++){const x=cx+(i-(nx-1)/2)*58,yy=y-(n?104:34);
      s+=fuera(i>=nx-(Q.x||0),'<rect x="'+(x-24)+'" y="'+(yy-24)+'" width="48" height="52" rx="14" fill="none" stroke="var(--inc)" stroke-width="3"/><text x="'+x+'" y="'+(yy+12)+'" text-anchor="middle" font-size="32" font-style="italic" style="fill:var(--inc)">x</text>',x,yy,24)}
    for(let i=0;i<n;i++){const fila=Math.floor(i/6),en=Math.min(6,n-fila*6),x=cx+(i%6-(en-1)/2)*36,yy=y-20-fila*34;
      s+=fuera(i>=n-(Q.n||0),'<circle cx="'+x+'" cy="'+yy+'" r="14" fill="var(--ind)"/>',x,yy,14)}
    return s};
  return'<svg class="b3-balanza" viewBox="0 0 640 260" role="img" aria-label="Balanza '+(cae?'inclinada':'en equilibrio')+'" fill="currentColor">'+
    '<path d="M170 '+(214+dy('izq'))+'L470 '+(214+dy('der'))+'M320 214V250M270 250H370" fill="none" stroke="currentColor" stroke-width="5"/>'+
    '<path d="M170 '+(190+dy('izq'))+'v24M470 '+(190+dy('der'))+'v24" stroke="currentColor" stroke-width="5"/>'+
    plato('izq',170)+plato('der',470)+'</svg>'};
const bal=o=>window.F5.balanza?window.F5.balanza(o):platos(o);
const P=(x,n)=>({x,n});

/* 3.1.1: la balanza con − 3 en los dos platos */
const CUAD1=CP(C1,[['Miro qué le hacen a la x.'],['Hago la operación contraria en los dos miembros.'],['Compruebo.']],
  '<div class="b3-copia"><div>'+bal({izq:P(2,3),der:P(0,11),quita:{izq:P(0,3),der:P(0,3)},inclina:null})+'<p>− 3 en los dos platos</p></div>'+U5.cadena({pasos:[['2x+3 = 11'],['2x = 8','− 3 en los dos'],['x = 4',': 2 en los dos']]}).cuerpo(1)+'</div>');
const CUAD2=CP(C2,[['Reduzco cada miembro.'],['Junto las x en un miembro y los números en el otro.'],['Reduzco.'],['Divido entre el número de la x.'],['Compruebo.']],
  '<div class="b3-cajas"><span class="card u5-inc">con x<br>'+m('7x-3x')+'</span><b>=</b><span class="card u5-ind">sin x<br>'+m('20+4')+'</span></div><p>'+m('7x-4 = 3x+20')+', y sale x = 6.</p>');

/* Regla: con todos los pasos y abreviado */
const PASOS=(ec,op,fin)=>'<div class="b3-largo"><span>'+m(ec[0])+'</span><b>=</b><span>'+m(ec[1])+'</span><span class="op">'+op+'</span><span></span><span class="op">'+op+'</span><span>'+m('x')+'</span><b>=</b><span>'+m(fin)+'</span></div>';
const CURVA='<svg class="b3-curva" viewBox="0 0 120 34" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M10 30Q60-12 108 27M108 27l-13-4M108 27l-1-14"/></svg>';
const REGLA=r=>'<div class="b3-regla"><div class="card"><p class="muted">Con todos los pasos</p>'+PASOS(['x-8','5'],'+ 8','13')+
    hid(r>=2,PASOS(['5x','35'],': 5','7'))+'</div>'+
  '<div class="card"><p class="muted">Abreviado</p>'+hid(r>=1,CURVA+'<p class="xl">'+m('x = 5+8')+'</p><p>'+U5.clave('transposición')+'</p>')+
    hid(r>=2,'<p class="xl">'+m('x = 35/5')+'</p>')+'</div></div>'+
  hid(r>=3,'<table class="t b3-contra"><tr><th>Si a la x le…</th><th>hago la operación contraria</th></tr>'+
    [['suman','resto'],['restan','sumo'],['multiplican','divido'],['dividen','multiplico']].map(f=>'<tr><td>'+f[0]+'</td><td>'+f[1]+'</td></tr>').join('')+'</table>');

/* Semanas de ahorro: columnas de 0 a 6 */
const COLS=(r)=>'<div class="b3-semanas" role="img" aria-label="Ahorro de Nora y de Hugo por semanas">'+[0,1,2,3,4,5,6].map(s=>{const ver=s===0||(r>=1&&s<=2),
    c=(v,cl)=>'<div class="b3-col '+cl+'"><span>'+v+' €</span><i style="height:'+(v*.22).toFixed(2)+'rem"></i></div>';
    return'<div class="b3-sem"><div class="b3-par">'+(ver?c(20+3*s,'nora')+c(4+7*s,'hugo'):'')+'</div><b>'+s+'</b></div>'}).join('')+'</div>'+
  '<p class="b3-leyenda"><span class="nora">Nora (lisa): 20 € y 3 € más cada semana</span><span class="hugo">Hugo (rayada): 4 € y 7 € más cada semana</span></p>';

/* Error de Bruno: los dos términos movidos se marcan */
const MAL=r=>{const x=h=>r>=1?'<span class="b3-marca">'+h+'</span><span class="u5-no">✗</span>':h;
  return'<div class="card"><p class="muted">Bruno</p><p class="xl">'+m('5x-3 = 2x+9')+'</p><p class="xl"><span class="u5-m">5<i class="u5-v">x</i> '+x('+ 2<i class="u5-v">x</i>')+' = 9 '+x('− 3')+'</span></p><p class="xl">'+m('7x = 6')+'</p>'+
    hid(r>=1,'<p>No ha hecho la operación contraria.</p>')+'</div>'};
const BIEN=r=>hid(r>=2,'<div class="card"><p class="muted">Bien hecho '+U5.si('')+'</p>'+
  U5.cadena({pasos:[['5x-3 = 2x+9'],['5x-2x = 9+3','− 2x y + 3 en los dos'],['3x = 12','reduzco'],['x = 4',': 3 en los dos']]}).cuerpo(1)+'</div>');

const comp=t=>'Comprobación: '+t+' '+U5.si('');

UDH.bloque({id:'b3',etq:'Bloque 3: Ecuaciones de primer grado',etqCopia:'Al cuaderno',fecha:'pp. 100 y 101',titulo:'Ecuaciones de primer grado',
 resumen:'Despejar la x haciendo lo mismo en los dos miembros.',
 apartados:[['cuaderno','Cuaderno']],
 subs:{'3.1':'La balanza y la transposición','3.2':'Términos en los dos miembros'},
 pantallas:[
  U5.portada({id:'b3-portada',ep:'3.1',bloque:'b3',copias:[C1,C2],libro:'pp. 100 y 101',titulo:'Bloque 3. Ecuaciones de primer grado',
    deberes:'p. 101, actividad 10 e, h, j y l; actividad 11 a y b; actividad 13 b y c.',
    g:['Se acabó probar números: vamos a despejar.'],
    nota:NOTA+' Reserva de deberes: p. 101, act. 15.'}),

  U5.hueco({id:'b3-balanza',sub:'3.1',ep:'3.1',kick:K1,titulo:'¿Cuánto pesa una bolsa?',min:4,anim:'balanza',
   g:['Cada bolsa tiene las mismas canicas dentro y la bolsa vacía no pesa. Pide que propongan.','Quitar de un solo lado rompe la igualdad.',
      'Lo mismo en los dos platos: sigue en equilibrio.','Dos bolsas pesan 8. Partimos cada plato en dos mitades.'],
   cuerpo:r=>PR('¿Qué quitarías para saber cuánto pesa una bolsa?')+
     bal(r===0?{izq:P(2,3),der:P(0,11),inclina:null}:r===1?{izq:P(2,3),der:P(0,11),quita:{izq:P(0,3),der:P(0,0)},inclina:'der'}:
       r===2?{izq:P(2,3),der:P(0,11),quita:{izq:P(0,3),der:P(0,3)},inclina:null}:{izq:P(2,0),der:P(0,8),quita:{izq:P(1,0),der:P(0,4)},inclina:null})+
     '<p class="b3-rot">'+(r===1?U5.no('Ya no vale'):r===2?'3 canicas menos en cada plato':r===3?'La mitad de cada plato: una bolsa pesa 4 canicas':'Bolsas: x. Canicas: 1.')+'</p>'+
     '<div class="b3-centro">'+window.F5.lineas([['2x+3 = 11'],['2x = 8','− 3 en los dos'],['x = 4',': 2 en los dos']],{n:r<2?1:r,col:true})+'</div>',
   rev:['','',''],
   nota:NOTA}),

  {id:'b3-regla',sub:'3.1',ep:'3.1',parte:1,marca:'3.1.1',kick:K1,titulo:'Lo mismo en los dos miembros',min:4,solo:1,
   g:['Ya sin balanza: con restas no sirve. Escribo + 8 en los dos lados.','«Pasar» es la forma corta de decir lo anterior. No es magia.',
      'Aquí el 5 multiplica: divido entre 5. No cambia de signo ni se resta.','Insiste: la pregunta es «¿qué le hacen a la x?».','Al cuaderno, tres minutos.'],
   cuerpo:REGLA,
   rev:['','',''],cmin:3,cuad:CUAD1,
   nota:NOTA},

  U5.cadena({id:'b3-ej1',sub:'3.1',ep:'3.1',kick:K1,titulo:'Un número negativo delante',min:2,
   pasos:[['-6x = 42'],['x = 42/(-6)',': (−6) en los dos'],['x = -7','calculo']],
   concl:comp(m('-6 · (-7) = 42'))+'<br>Con x = 7 saldría −42 '+U5.no(''),
   g:['¿Qué le hacen a la x? La multiplican por −6. Divido entre −6, con su signo.','Comprueba siempre: así se pilla el 7.'],
   nota:NOTA}),

  U5.cadena({id:'b3-ej2',sub:'3.1',ep:'3.1',kick:K1,titulo:'La x, dividida',min:2,
   pasos:[['x/9 = -2'],['x = -2 · 9','· 9 en los dos'],['x = -18','calculo']],
   concl:comp(m('(-18)/9 = -2')),
   g:['La x está dividida entre 9. ¿Cuál es la contraria?','−18 entre 9 es −2.'],
   nota:NOTA}),

  U5.hueco({id:'b3-juego',sub:'3.1',ep:'3.1',kick:K1,titulo:'¿Hacia dónde se inclina?',min:5,anim:'balanza',
   g:['Primero votar, después mover. Pide el porqué a quien haya fallado.'],
   cuerpo:()=>PR('Mantén el equilibrio. Antes de mover, vota: equilibrio, cae a la izquierda o cae a la derecha.')+
     bal({izq:P(1,4),der:P(0,9),inclina:null})+
     '<div class="b3-rondas">'+['x+4 = 9','3x = 12','2x+1 = 9'].map((e,k)=>'<span class="chip">Ronda '+(k+1)+': '+m(e)+'</span>').join('')+'</div>'+
     '<p class="muted">Para seguir</p><div class="b3-rondas">'+['3x+2 = x+8','4x+3 = 2x+7'].map((e,k)=>'<span class="chip">Ronda '+(k+4)+': '+m(e)+'</span>').join('')+'</div>',
   nota:NOTA}),

  U5.bisagra({id:'b3-bis1',sub:'3.1',ep:'3.1',kick:K1,titulo:'Despeja',preg:m('-4x = 20'),
   opc:[['A','24',false,'se ha sumado 4'],['B','5',false,'se ha perdido el signo'],['C','16',false,'se ha restado 4'],['D','−5',true,'los dos miembros entre −4']],
   g:['Pizarrita, sin hablar.','A y C: han tratado el producto como una suma. Vuelve a «¿qué le hacen a la x?».'],
   nota:NOTA}),

  {id:'b3-abre2',sub:'3.2',ep:'3.2',parte:1,kick:K2,titulo:'¿Cuándo tendrán lo mismo?',min:4,solo:1,
   g:['Que apuesten por una semana y la escriban.','Cada semana, 4 € menos de diferencia. Alguno lo resolverá así: perfecto.',
      'Ahora hay x en los dos miembros. ¿Cómo se despeja? No lo resuelvas todavía.'],
   cuerpo:r=>PR('¿En qué semana tendrán lo mismo Nora y Hugo?')+COLS(r)+
     hid(r>=2,'<p class="xl b3-rot">Con x semanas: '+m('20+3x = 4+7x',{col:true})+'</p>'),
   rev:['',''],
   nota:NOTA},

  U5.cadena({id:'b3-dos',sub:'3.2',ep:'3.2',marca:'3.2.1',kick:K2,titulo:'Las x a un lado, los números al otro',min:5,cmin:3,cuad:CUAD2,
   pasos:[['7x-4 = 3x+20'],['7x-3x = 20+4','− 3x y + 4 en los dos'],['4x = 24','reduzco'],['x = 24/4',': 4 en los dos'],['x = 6','calculo']],
   concl:comp(m('7 · 6 - 4 = 38 = 3 · 6 + 20'))+'<br>38 = 38',
   g:['Dos movimientos: resto 3x en los dos y sumo 4 en los dos. Lo que no se mueve no cambia de signo.','Se comprueba en la primera línea, no en la última.','Al cuaderno, tres minutos.'],
   nota:NOTA}),

  U5.cadena({id:'b3-ej3',sub:'3.2',ep:'3.2',kick:K2,titulo:'La semana de Nora y Hugo',min:3,
   pasos:[['20+3x = 4+7x'],['20-4 = 7x-3x','− 3x y − 4 en los dos'],['16 = 4x','reduzco'],['x = 4',': 4 en los dos']],
   concl:'En la semana 4, los dos tienen 32 €.<br>'+comp(m('20+3 · 4 = 32 = 4+7 · 4')),
   g:['Aquí conviene dejar las x a la derecha: hay más y no salen negativos.','Vuelve a la apuesta de cada uno.'],
   nota:NOTA}),

  U5.cadena({id:'b3-ej4',sub:'3.2',ep:'3.2',kick:K2,titulo:'Reduce antes de mover',min:4,
   pasos:[['2x+9-7x = 1-x+16'],['-5x+9 = 17-x','reduzco'],['-5x+x = 17-9','+ x y − 9 en los dos'],['-4x = 8','reduzco'],['x = 8/(-4)',': (−4) en los dos'],['x = -2','calculo']],
   concl:comp(m('2 · (-2)+9-7 · (-2) = 19 = 1-(-2)+16')),
   g:['Primero, orden en cada lado. Luego se mueve.','Con −2, los paréntesis son obligatorios.'],
   nota:NOTA}),

  U5.cadena({id:'b3-ej5',sub:'3.2',ep:'3.2',kick:K2,titulo:'El mismo número en los dos lados',min:2,
   pasos:[['6x+5 = 5-2x'],['6x+2x = 5-5','+ 2x y − 5 en los dos'],['8x = 0','reduzco'],['x = 0',': 8 en los dos']],
   concl:'0 es una solución como cualquier otra.',
   g:['Deja que lleguen a 8x = 0. ¿Y ahora?','Solución 0 no es lo mismo que «no hay solución».'],
   nota:NOTA}),

  {id:'b3-error',sub:'3.2',ep:'3.2',parte:1,kick:K2,titulo:'Bruno se ha equivocado',min:3,solo:1,
   g:['Dos errores, los dos del mismo tipo. Que los localicen antes de corregir.','Ha movido sin operar. Pregunta: «¿qué ha hecho en los dos miembros?».',
      'Lo que no se movió, 5x y 9, no cambia.'],
   cuerpo:r=>PR('¿Cuántos errores hay?')+'<div class="b3-error">'+MAL(r)+BIEN(r)+'</div>',
   rev:['',''],
   nota:NOTA},

  U5.bisagra({id:'b3-bis2',sub:'3.2',ep:'3.2',kick:K2,titulo:'Resuelve',preg:m('6x-5 = 2x+7'),
   opc:[['A','3',true,'4x = 12'],['B','0,5',false,'se ha restado el 5 en vez de sumarlo'],['C','1,5',false,'se han sumado las x'],['D',U5.fr('1','3'),false,'se ha dividido al revés']],
   g:['Un minuto en la pizarrita.','B y C son el error de Bruno. D: se divide entre el número de la x.'],
   nota:NOTA}),

  U5.tu({id:'b3-tu',sub:'3.2',ep:'3.2',kick:K2,
   ejercicios:['4x+1 = 21','9x-2 = 5x+10','3-2x = x+12','8x+7-3x = 2x-5'],sols:['x = 5','x = 3','x = −3','x = −4'],
   g:['Ocho minutos. Pasa por las mesas: mira la c), que tiene la x restando.','Quien falle, que sustituya antes de preguntar.'],
   nota:NOTA}),

  U5.cadena({id:'b3-casa',sub:'3.2',ep:'3.2',kick:K2,titulo:'Una más',min:0,alu:1,
   pasos:[['8x-3 = 2x+1'],['6x = 4','− 2x y + 3 en los dos'],['x = 4/6',': 6 en los dos'],['x = 2/3','simplifico']],
   concl:U5.fr('2','3')+' es exacto; 0,67, no.',
   g:['Para casa.','Para casa.'],
   nota:NOTA})
 ]});
})();
