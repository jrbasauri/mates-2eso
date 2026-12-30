/* UD5 Mt · Bloque 5 · Problemas con ecuaciones. */
(function(){
'use strict';
const {CP}=window.UDH;
const m=U5.m,PR=U5.preg,hid=U5.si_;
const COP='5.1.1 Resolver un problema';
const K='5.1 Problemas con ecuaciones';
const V='Verificado: cuentas con código.';

/* Barras: la fila «total» está siempre (misma escala) y se destapa al final */
const BARRAS=r=>{const t=r>=1?'x':'',L={w:5,x:1,et:t},C={w:4,x:0,et:'4 €'};
  return'<div class="b5-barras'+(r>=2?'':' b5-sin')+'">'+F5.barras([{nombre:'llavero',trozos:[L]},{nombre:'pulsera',trozos:[L,C]},
    {nombre:r>=2?'33 €':'',trozos:r>=2?[L,L,L,L,L,C,C]:[{w:33,x:0,et:''}]}])+'</div>'};

const TABLA='<table class="b5-tabla"><thead><tr><th>lo que sabemos</th><th>lo que no sabemos</th></tr></thead><tbody>'+
  '<tr><td>una pulsera cuesta 4 € más</td><td>llavero: <i class="u5-v">x</i></td></tr>'+
  '<tr><td>3 llaveros y 2 pulseras cuestan 33 €</td><td>pulsera: '+m('x+4')+'</td></tr></tbody></table>';

const CUAD=CP(COP,[['Digo qué es x, con su unidad'],['Escribo lo demás con x'],['Busco dos cosas iguales y planteo'],['Resuelvo'],['Compruebo en el enunciado y contesto']],
  TABLA+'<p>'+m('3x+2(x+4) = 33')+', luego '+m('x = 5')+': el llavero cuesta 5 € y la pulsera, 9 €.</p>');

const TARJ=r=>'<div class="b5-tarjetas">'+
  '<div class="card"><p class="xl">Un envío cuesta 8 € y cada camiseta, 12 €. Alma dice que pagó 50 €.</p>'+
   '<p><i class="u5-v">x</i> = número de camisetas</p><p class="xl b5-fila"><span>'+m('12x+8 = 50')+'</span><span>'+m('x = 3,5')+'</span></p>'+
   hid(r>=1,'<p class="xl">'+U5.no('No puede ser: no hay media camiseta.')+'</p>')+'</div>'+
  hid(r>=2,'<div class="card"><p class="xl">Una tía tiene 41 años y su sobrina, 11. ¿Cuándo tiene la tía el cuádruple?</p>'+
   '<p><i class="u5-v">x</i> = años que pasan</p><p class="xl b5-fila"><span>'+m('41+x = 4(11+x)')+'</span><span>'+m('x = -1')+'</span></p>'+
   hid(r>=3,'<p class="xl">'+U5.si('Vale: fue hace 1 año.')+' '+m('40 = 4·10')+'</p>')+'</div>')+'</div>';

/* El cartel del área: dos columnas */
const AREA=U5.cadena({id:'b5-area',sub:'5.1',ep:'5.1',kick:K,titulo:'Las medidas de un cartel',min:6,rev:2,
  pasos:[['x(x+5) = 84'],['x^2+5x = 84','quito el paréntesis'],['x^2+5x-84 = 0','− 84 en los dos'],['x = (-5±√361)/2','fórmula'],['x = (-5±19)/2','19 · 19 = 361']],
  despues:r=>hid(r>=1,'<p class="xl b5-fila"><span>'+m('x = 7')+(r>=2?' '+U5.si(''):'')+'</span><span>'+m('x = -12')+(r>=2?' '+U5.no(''):'')+'</span></p>')+
    hid(r>=1,'<p class="box u5-concl">'+(r>=2?'Una medida no puede ser negativa. Mide 7 dm por 12 dm.':'¿Sirven las dos?')+'</p>'),
  g:['Área: base por altura. Sale de segundo grado.','La ecuación no sabe que hablamos de un cartel. Nosotros sí.','Se descarta por lo que significa x, no por ser negativa.'],
  nota:V+' Discriminante: 25 + 336 = 361. Comprobación: 7 · 12 = 84.'});
const Ac=AREA.cuerpo;
AREA.cuerpo=(r,st)=>PR('Un cartel rectangular mide 5 dm más de largo que de ancho. Su área es de 84 dm². ¿Cuánto mide?')+
  '<div class="b5-dos"><div>'+F5.rect(r>=2?{b:'12 dm',h:'7 dm',area:'84 dm²'}:{b:'x + 5',h:'x',area:'84 dm²'})+'</div><div>'+Ac(r,st)+'</div></div>';

UDH.bloque({id:'b5',etq:'Bloque 5: Problemas con ecuaciones',etqCopia:'Al cuaderno',fecha:'pp. 108-109',titulo:'Problemas',
 resumen:'Escribir la ecuación de un problema, resolverla y comprobar en el enunciado.',
 apartados:[['cuaderno','Cuaderno']],
 subs:{'5.1':'Problemas con ecuaciones'},
 pantallas:[
  U5.portada({id:'b5-portada',ep:'5.1',bloque:'b5',copias:[COP],libro:'pp. 108-109',titulo:'Problemas',
    deberes:'p. 109, actividades 48 y 50; p. 114, actividad 115.',
    g:['Lo difícil no es resolver: es escribir la ecuación.'],
    nota:V+' Reserva de deberes: p. 114, act. 113.'}),

  {id:'b5-abre',sub:'5.1',ep:'5.1',parte:1,kick:K,titulo:'Llaveros y pulseras',min:3,solo:1,
   g:['Dos minutos para que lo intenten como quieran.','x es un número de euros, no «el llavero».','Quien lo haya hecho quitando los 8 € ya ha resuelto la ecuación sin escribirla.'],
   cuerpo:r=>PR('Una pulsera cuesta 4 € más que un llavero. Tres llaveros y dos pulseras cuestan 33 €. ¿Cuánto cuesta cada cosa?')+BARRAS(r)+
     hid(r>=1,'<p class="xl u5-ln"><i class="u5-v">x</i> = euros que cuesta un llavero</p>')+
     hid(r>=2,'<p class="xl u5-ln">Cinco trozos <i class="u5-v">x</i> y dos de 4 €: 33 €.</p><p class="xl u5-ln box">'+m('5x+8 = 33')+'</p>'),
   rev:['',''],
   nota:V},

  U5.cadena({id:'b5-modelo',sub:'5.1',ep:'5.1',marca:'5.1.1',kick:K,titulo:'Del enunciado a la respuesta',min:5,cmin:3,cuad:CUAD,rev:2,
   antes:()=>TABLA,
   pasos:[['3x+2(x+4) = 33'],['3x+2x+8 = 33','quito el paréntesis'],['5x+8 = 33','reduzco'],['5x = 25','− 8 en los dos'],['x = 5',': 5 en los dos']],
   despues:r=>hid(r>=1,'<p class="xl u5-ln">En el enunciado: '+m('9-5 = 4')+' '+U5.si('')+' y '+m('3·5+2·9 = 33')+' '+U5.si('')+'</p>')+
     hid(r>=2,'<p class="box u5-concl">El llavero cuesta 5 € y la pulsera, 9 €.</p>'),
   g:['¿Dónde está el «es igual a»? En «cuestan 33 €».','En el enunciado, no en la ecuación: si estuviera mal planteada, no lo notaríamos.','x = 5 no contesta: preguntan por las dos cosas.','Al cuaderno, tres minutos.'],
   nota:V}),

  AREA,

  U5.bisagra({id:'b5-bis',sub:'5.1',ep:'5.1',kick:K,titulo:'¿Qué ecuación es?',
   preg:'Un padre tiene 28 años más que su hijo. Entre los dos suman 44. <i class="u5-v">x</i> = edad del hijo.',
   opc:[['A',m('x+28 = 44'),false,'olvida al hijo'],['B',m('x+(x+28) = 44'),true,'hijo y padre suman 44'],
     ['C',m('x+28x = 44'),false,'eso es «28 veces más»'],['D',m('x+(x-28) = 44'),false,'el padre sería más joven']],
   g:['Pizarrita. No hay que resolver.','Que prueben con el hijo de 8 años: 36 y 8.'],
   nota:V+' Formativa, no se registra.'}),

  {id:'b5-sentido',sub:'5.1',ep:'5.1',parte:1,kick:K,titulo:'¿Vale la solución?',min:4,solo:1,
   g:['La cuenta está bien. ¿Qué significa 3,5?','No se redondea: con esos datos, Alma se equivoca.','Sale negativa. ¿La tachamos?','Aquí el negativo tiene sentido. La regla no es «fuera negativos», es leer el problema.'],
   cuerpo:TARJ,rev:['','',''],
   nota:V},

  U5.tu({id:'b5-tu',sub:'5.1',ep:'5.1',kick:K,min:14,html:true,enun:'Resuelve en tu cuaderno. Empieza por «x es…».',
   ejercicios:['Tres números consecutivos suman 48.','Un taller cobra 15 € por la visita y 20 € por hora. Ha cobrado 75 €. ¿Cuántas horas?','El producto de dos números naturales consecutivos es 72.'],
   sols:['15, 16 y 17','3 horas','8 y 9'],
   g:['Catorce minutos. Exige la primera línea: «x es…».','En la c), −9 y −8 también dan 72, pero no son naturales.'],
   nota:V}),

  U5.cadena({id:'b5-casa',sub:'5.1',ep:'5.1',kick:K,titulo:'Rebajas',min:0,alu:1,enun:'Tras una rebaja del 20 %, una mochila cuesta 36 €. ¿Cuánto costaba?',
   pasos:[['x-20x/100 = 36'],['80x/100 = 36','reduzco'],['80x = 3600','· 100 en los dos'],['x = 45',': 80 en los dos']],
   concl:'<b>45 €</b>. El 20 % se calcula sobre el precio de antes.<br>Comprobación: '+m('45-45·20/100 = 36')+' '+U5.si(''),
   g:['Para casa.','Para casa.'],
   nota:V})
 ]});
})();
