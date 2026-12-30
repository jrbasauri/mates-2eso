/* UD6 Mt · Bloque 4 · Método de sustitución. */
(function(){
'use strict';
const {CP}=window.UDH;
const m=U6.m,PR=U6.preg,hid=U6.si_,S=U6.sis;
const C1='4.1.1 Sustitución';
const K='4.1 Sustitución';
const NOTA='Verificado: cuentas con código.';

/* Tres x, tres paquetes. r: 0 a 3 (dibujo quieto; la animación lo sustituye) */
const PAQ=r=>{const p='<span class="b4-paq">(5 − <span class="u6-y">y</span>)</span>',x='<span class="u6-inc">x</span>';
  return'<div class="b4-anim">'+S('x + y = 5','3x + y = 11')+
    '<p class="xl">De la primera: '+m('x = 5 - y')+'</p>'+
    '<p class="b4-fila">'+(r<1?x+' + '+x+' + '+x:p+' + '+p+' + '+p)+' + <span class="u6-y">y</span> = 11</p>'+
    '<p class="b4-fila">'+hid(r>=2,m('5 + 5 + 5 - y - y - y = 15 - 3y'))+'</p>'+
    '<p>'+hid(r>=2,U6.clave('3(5 − y): el 3, a todo'))+'</p>'+
    '<p class="b4-fila">'+hid(r>=3,m('15 - 3y + y = 11'))+'</p></div>'};

const CUAD=CP(C1,[['Despejo una letra.'],['La sustituyo en la otra ecuación, con paréntesis.'],['Resuelvo.'],['Calculo la otra letra.'],['Compruebo.']],
  '<div><p>'+m('x = 1 + 2y')+'</p><p>↓</p><p>'+m('3(1 + 2y) + y = 17')+'</p><p>y = 2, x = 5</p></div>');

/* Pasos del modelo: en qué pulsación sale cada línea */
const MOD=[['x = 1 + 2y','despejo x'],['3(1 + 2y) + y = 17','sustituyo en la otra'],['3 + 6y + y = 17','quito el paréntesis'],['7y = 14','reduzco'],['y = 2',': 7'],['x = 1 + 2 · 2','la otra letra'],['x = 5, y = 2','solución']];
const VEN=[1,2,5,7,7];

UDH.bloque({id:'b4',etq:'Bloque 4: Método de sustitución',etqCopia:'Al cuaderno',fecha:'p. 124',titulo:'Método de sustitución',
 resumen:'Despejar una letra y meterla, entre paréntesis, en la otra ecuación.',
 apartados:[['cuaderno','Cuaderno']],
 subs:{'4.1':'Sustitución'},
 pantallas:[
  U6.portada({id:'b4-portada',ep:'4.1',bloque:'b4',copias:[C1],libro:'p. 124',titulo:'Bloque 4. Método de sustitución',
    deberes:'p. 124, actividad 19; después, p. 130, actividad 52.',
    g:['Las tablas no siempre llegan: si sale x = 17 o x = 2,5, puede no aparecer. Hace falta un método exacto.'],
    nota:NOTA+' Reserva: p. 124, act. 20. El ejemplo 6 del libro acaba con una solución equivocada: es x = 1, y = −1.'}),

  {id:'b4-abre',sub:'4.1',ep:'4.1',parte:1,solo:1,kick:K,titulo:'Cambio una cosa por otra',min:2,
   g:['Que lo piensen sin letras.','El precio total no cambia: la mochila vale lo mismo que los tres estuches.',
      'Al cambiar la x, queda una sola letra. Y eso ya lo sabemos resolver.'],
   cuerpo:r=>'<p>Una mochila cuesta lo mismo que tres estuches. Una mochila y dos estuches cuestan 20 €. <b>¿Cuánto cuesta un estuche?</b></p>'+
     '<div class="b4-cambio">'+F6.cambio(r>=1?1:0)+'</div>'+
     '<p class="xl">'+hid(r>=1,'Un estuche, 4 €; la mochila, 12 €.')+'</p>'+
     hid(r>=2,'<div class="b4-letras">'+S('x = 3y','x + 2y = 20')+'<span class="xl">'+m('3y + 2y = 20')+'</span></div><p>x, precio de una mochila; y, precio de un estuche, en euros. '+U6.clave('sustituir: cambiar por algo que vale lo mismo')+'</p>'),
   rev:['',''],
   nota:NOTA},

  U6.hueco({id:'b4-anim',sub:'4.1',ep:'4.1',kick:K,titulo:'Lo que entra, entra entero',min:3,rev:['','',''],
    g:['Tres x son x + x + x. Hay que cambiar las tres.','En el sitio de cada x entra el paquete completo.',
       '¿Cuántos 5 hay? ¿Y cuántos −y? Por eso hace falta el paréntesis.','Queda una ecuación con una sola letra.'],
    cuerpo:PAQ,nota:NOTA}),

  {id:'b4-modelo',sub:'4.1',ep:'4.1',parte:1,marca:'4.1.1',solo:1,kick:K,titulo:'Los pasos de la sustitución',min:5,
   g:['La x de la primera o la y de la segunda: no llevan número delante. Elijo la x.','En la OTRA ecuación. En la misma saldría 1 = 1, que no sirve.',
      'Es de la unidad 5. Que lo hagan ellos.','No hemos terminado: falta la x. Se calcula en la despejada.','Siempre en las dos ecuaciones del principio.',
      'Al cuaderno, tres minutos. Corrige el ejemplo 6 del libro: la solución es x = 1, y = −1.'],
   cuerpo:r=>PR('¿Qué letra puedo despejar sin fracciones?')+'<div class="u6-res"><div>'+S('x − 2y = 1','3x + y = 17')+'</div>'+U6.cad(MOD,VEN[Math.min(r,4)])+'</div>'+
     U6.comps(['5 - 2 · 2 = 1','3 · 5 + 2 = 17'],r>=4),
   rev:['','','',''],cmin:3,cuad:CUAD,
   nota:NOTA},

  U6.res({id:'b4-ej1',sub:'4.1',ep:'4.1',kick:K,titulo:'Ahora la y',min:4,preg:'¿Qué letra conviene despejar?',sist:'[2x − y = 7; 4x + 3y = −1]',
    pasos:[['y = 2x − 7','despejo y'],['4x + 3(2x − 7) = −1','sustituyo'],['4x + 6x − 21 = −1','quito el paréntesis'],['10x = 20','reduzco'],['x = 2',': 10'],['y = 2 · 2 − 7','la otra letra'],['x = 2, y = −3','solución']],
    comp:['2 · 2 - (-3) = 7','4 · 2 + 3 · (-3) = -1'],
    g:['La y, aunque lleve un menos: −y = 7 − 2x, y cambio todos los signos.','Primero ha salido la x. Da igual cuál salga antes.'],
    nota:NOTA}),

  U6.res({id:'b4-err',sub:'4.1',ep:'4.1',kick:K,titulo:'Encuentra el error',min:3,sist:'[x + 3y = 4; 2x − y = 1]',
    preg:'Hugo despeja '+m('x = 4 - 3y')+' y escribe '+m('2 · 4 - 3y - y = 1')+'. ¿Qué ha hecho mal?',
    pasos:[['x = 4 − 3y','despejo x'],['2(4 − 3y) − y = 1','con paréntesis'],['8 − 6y − y = 1','multiplico'],['−7y = −7','reduzco'],['y = 1',': −7'],['x = 4 − 3 · 1','la otra letra'],['x = 1, y = 1','solución']],
    comp:['1 + 3 · 1 = 4','2 · 1 - 1 = 1'],concl:'Faltaba el paréntesis: el 2 multiplica a todo.',
    g:['Un minuto por parejas. Que digan qué ha olvidado, no solo «está mal».','Es lo de los paquetes. Y sí: dos letras distintas pueden valer lo mismo.'],
    nota:NOTA}),

  U6.bisagra({id:'b4-bis',sub:'4.1',ep:'4.1',kick:K,titulo:'¿Qué queda al sustituir?',preg:S('y = 2x − 5','3x − y = 8'),
    opc:[['A',m('3x - 2x - 5 = 8'),false,'sin paréntesis, el menos solo llega al 2x'],['B',m('3x + 2x - 5 = 8'),false,'ha perdido el menos'],
      ['C',m('3x - 2x + 5 = 8'),true,'3x − (2x − 5) = 3x − 2x + 5'],['D',m('2x - 5 = 8'),false,'ha cambiado todo el primer miembro, no solo la y']],
    g:['Pizarrita. Sustituir y quitar el paréntesis, sin resolver.','Si sale mucho A: 3x − (2x − 5). El menos cambia los dos signos.'],
    nota:NOTA}),

  U6.res({id:'b4-tu',sub:'4.1',ep:'4.1',kick:K,titulo:'Ahora tú',min:4,preg:'Resuelve en tu cuaderno.',sist:'[x + 2y = 8; 3x − y = 3]',
    pasos:[['x = 8 − 2y','despejo x'],['3(8 − 2y) − y = 3','sustituyo'],['24 − 6y − y = 3','multiplico'],['−7y = −21','reduzco'],['y = 3',': −7'],['x = 8 − 2 · 3','la otra letra'],['x = 2, y = 3','solución']],
    comp:['2 + 2 · 3 = 8','3 · 2 - 3 = 3'],
    g:['Solos, en el cuaderno. Pasa por las mesas: mira el paréntesis.','Quien haya despejado la y llega igual.'],
    nota:NOTA}),

  U6.res({id:'b4-casa',sub:'4.1',ep:'4.1',kick:K,titulo:'Uno más',min:0,alu:1,sist:'[5x + y = 2; 2x + 3y = −7]',
    pasos:[['y = 2 − 5x','despejo y'],['2x + 3(2 − 5x) = −7','sustituyo'],['2x + 6 − 15x = −7','multiplico'],['−13x = −13','reduzco'],['x = 1',': −13'],['y = 2 − 5 · 1','la otra letra'],['x = 1, y = −3','solución']],
    comp:['5 · 1 + (-3) = 2','2 · 1 + 3 · (-3) = -7'],
    g:['Para casa.','Para casa.'],
    nota:NOTA})
 ]});
})();
