/* UD6 Mt · Bloque 4c · Método de reducción. */
(function(){
'use strict';
const {CP,C}=window.UDH;
const {MU}=window.UDH.L;
const m=U6.m,PR=U6.preg,hid=U6.si_,S=U6.sis;
const NOTA='Verificado: cuentas con código.';
const C1='4.3.1 Reducción',K='4.3 Reducción';

/* Dos ecuaciones en columna, con los términos de la y rodeados. filas: [[término x, término y, número]] */
const COL=(filas,rod)=>'<table class="b4c-col">'+filas.map((f,k)=>'<tr><td>'+m(f[0])+'</td><td><span class="'+(rod?'b4c-rod':'')+'">'+f[1].charAt(0)+' '+m(f[1].slice(1))+'</span></td><td>=</td><td>'+m(f[2])+'</td><td class="u6-num">'+'①②'[k]+'</td></tr>').join('')+'</table>';

const CUAD=CP(C1,[['Multiplico para igualar los números de una letra.'],['Opuestos, sumo; iguales, resto.'],['Resuelvo.'],['Calculo la otra letra.'],['Compruebo.']],
  '<div class="b4c-cop"><div><p>Por 2:</p>'+S('4x + 10y = 2','4x + 3y = −5')+'</div><div><p>Cambio signos y sumo:</p>'+S('4x + 10y = 2','−4x − 3y = 5')+'</div><div><p>'+m('7y = 7')+'</p><p>y = 1, x = −2</p></div></div>');

const TIQUE=(n,total,marca)=>'<div class="b4c-tique">'+F6.ticket([{n:2,nom:'helados',precio:'? €'},{n,nom:'refrescos',precio:'? €'}],total,{marca:marca?[0]:[]})+'</div>';
const MOD=[['[4x + 10y = 2; 4x + 3y = −5]','la primera · 2'],['[4x + 10y = 2; −4x − 3y = 5]','cambio signos'],['7y = 7','sumo'],['y = 1',': 7'],['2x + 5 · 1 = 1','en la primera'],['2x = −4','reduzco'],['x = −2, y = 1','solución']];
const VEN=[0,1,4,7];

UDH.bloque({id:'b4c',etq:'Bloque 4c: Método de reducción',etqCopia:'Al cuaderno',fecha:'p. 126',titulo:'Método de reducción',
 resumen:'Sumar o restar las dos ecuaciones para que se vaya una letra.',
 apartados:[['cuaderno','Cuaderno']],
 subs:{'4.3':'Reducción'},
 pantallas:[
  U6.portada({id:'b4c-portada',ep:'4.3',bloque:'b4c',copias:[C1],libro:'p. 126',titulo:'Bloque 4c. Método de reducción',
    deberes:'p. 130, actividad 54; p. 126, actividad 26 a.',
    g:['Último método. Aquí no se despeja nada al empezar.'],
    nota:NOTA+' Reserva: p. 126, act. 25. El paso 2 del ejemplo 8 del libro dice al revés cuándo se suma y cuándo se resta.'}),

  {id:'b4c-abre',sub:'4.3',ep:'4.3',parte:1,solo:1,kick:K,titulo:'Dos tickets casi iguales',min:3,
   g:['¿Qué tienen igual los dos tickets?','Los 4 € de más son solo de los refrescos. Con eso, cada helado cuesta 3 €.','Restar las ecuaciones es comparar los tickets. La x se va.'],
   cuerpo:r=>PR('¿Cuánto cuesta un refresco?')+'<div class="b4c-tiques">'+TIQUE(3,'12 €',r>=1)+TIQUE(5,'16 €',r>=1)+'</div>'+
     hid(r>=1,'<p class="b4c-c">Los 2 helados son iguales. Diferencia: 2 refrescos, 4 €. Un refresco, 2 €. Dos helados: 12 − 6 = 6 €; uno, 3 €.</p>')+
     hid(r>=2,'<div class="b4c-cop">'+S('2x + 5y = 16','2x + 3y = 12')+'<span class="xl">'+m('2y = 4')+'</span></div><p class="b4c-c">x, precio de un helado; y, precio de un refresco, en euros. '+U6.clave('reducir: que se vaya una letra')+'</p>'),
   rev:['',''],
   nota:NOTA},

  {id:'b4c-suma',sub:'4.3',ep:'4.3',parte:1,solo:1,kick:K,titulo:'Opuestos: se suman',min:3,
   g:['¿Y si las sumamos? 2y y −2y se van.','Se suman también los números de la derecha: 7 + 17 = 24. Para la otra letra, vuelvo a una ecuación del principio.'],
   cuerpo:r=>'<div class="u6-res"><div>'+COL([['3x','+2y','7'],['5x','−2y','17']],true)+'</div>'+
     U6.cad([['8x = 24','sumo'],['x = 3',': 8'],['3 · 3 + 2y = 7','en la primera'],['2y = −2','reduzco'],['y = −1',': 2'],['x = 3, y = −1','solución']],r>=1?6:0)+'</div>'+
     hid(r>=1,'<p class="b4c-c">'+U6.clave('opuestos: se suman y se van')+'</p>')+U6.comps(['3 · 3 + 2 · (-1) = 7','5 · 3 - 2 · (-1) = 17'],r>=1),
   rev:[''],
   nota:NOTA},

  {id:'b4c-modelo',sub:'4.3',ep:'4.3',parte:1,marca:'4.3.1',solo:1,kick:K,titulo:'Los pasos de la reducción',min:4,
   g:['Un 2 y un 4: ¿qué hago para que sean iguales?','Los tres términos por 2. El fallo típico es dejar el 1 sin multiplicar.','Restar es cambiar todos los signos de la segunda y sumar. El −5 pasa a ser 5.',
      'En la ecuación más sencilla del principio.','Al cuaderno, cuatro minutos. Corrige el libro: con el mismo signo se resta.'],
   cuerpo:r=>PR('Si resto, ¿se va alguna letra?')+'<div class="u6-res"><div>'+S('2x + 5y = 1','4x + 3y = −5')+'</div>'+U6.cad(MOD,VEN[Math.min(r,3)])+'</div>'+
     hid(r===1,'<p class="b4c-c">'+U6.clave('también el número solo')+'</p>')+U6.comps(['2 · (-2) + 5 · 1 = 1','4 · (-2) + 3 · 1 = -5'],r>=3),
   rev:['','',''],cmin:4,cuad:CUAD,
   nota:NOTA},

  U6.bisagra({id:'b4c-bis',sub:'4.3',ep:'4.3',kick:K,titulo:'¿Qué queda al restar?',preg:S('4x + 3y = 10','4x − 2y = 0')+' <span class="b4c-q">primera menos segunda</span>',
    opc:[['A',m('y = 10'),false,'ha hecho 3y − 2y, y es 3y − (−2y)'],['B',m('8x + y = 10'),false,'las ha sumado'],
      ['C',m('4x + 5y = 10'),false,'ha dejado un 4x sin restar'],['D',m('5y = 10'),true,'3y − (−2y) = 5y']],
    g:['Pizarrita. Solo la resta, sin resolver.','Si sale mucho A: escribid la segunda con los signos cambiados y sumad.'],
    nota:NOTA}),

  U6.res({id:'b4c-err',sub:'4.3',ep:'4.3',kick:K,titulo:'Encuentra el error',min:2,sist:'[3x + y = 5; x + 2y = 5]',
    preg:'Alma multiplica la primera por 2 y escribe '+m('6x + 2y = 5')+'. ¿Qué ha hecho mal?',
    pasos:[['[6x + 2y = 10; x + 2y = 5]','la primera · 2'],['[6x + 2y = 10; −x − 2y = −5]','cambio signos'],['5x = 5','sumo'],['x = 1',': 5'],['3 · 1 + y = 5','en la primera'],['x = 1, y = 2','solución']],
    comp:['3 · 1 + 2 = 5','1 + 2 · 2 = 5'],concl:'El 5 también se multiplica.',
    g:['Quince segundos. Que digan qué término ha olvidado.','Si no se multiplican los dos miembros, la igualdad deja de ser verdad.'],
    nota:NOTA}),

  U6.res({id:'b4c-ej1',sub:'4.3',ep:'4.3',kick:K,titulo:'Hay que preparar las dos',min:4,preg:'¿Qué letra se va? ¿Por qué número multiplico cada una?',sist:'[2x + 3y = 13; 5x − 2y = 4]',
    pasos:[['[4x + 6y = 26; 15x − 6y = 12]','· 2 y · 3'],['19x = 38','sumo'],['x = 2',': 19'],['2 · 2 + 3y = 13','en la primera'],['3y = 9','reduzco'],['x = 2, y = 3','solución']],
    comp:['2 · 2 + 3 · 3 = 13','5 · 2 - 2 · 3 = 4'],
    g:['3 y 2: el m.c.m. es 6. Ya tienen signos contrarios, así que luego se suman.','También se podía quitar la x, con el 10.'],
    nota:NOTA}),

  U6.res({id:'b4c-casa',sub:'4.3',ep:'4.3',kick:K,titulo:'Uno más',min:0,alu:1,sist:'[3x − 4y = 2; 5x + 2y = 12]',
    pasos:[['[3x − 4y = 2; 10x + 4y = 24]','la segunda · 2'],['13x = 26','sumo'],['x = 2',': 13'],['5 · 2 + 2y = 12','en la segunda'],['2y = 2','reduzco'],['x = 2, y = 1','solución']],
    comp:['3 · 2 - 4 · 1 = 2','5 · 2 + 2 · 1 = 12'],
    g:['Para casa.','Para casa.'],
    nota:NOTA}),

  U6.hueco({id:'b4c-juego',sub:'4.3',ep:'4.3',kick:K,titulo:'Haz desaparecer una letra',min:3,
    g:['Si falta tiempo, esta pantalla va entera a casa. Toda la clase predice antes de cada jugada. El resto de rondas, para casa.'],
    cuerpo:()=>PR('¿Por qué número multiplicas cada ecuación?')+MU('Predice qué letra se irá antes de calcular.'),nota:NOTA})
 ]});
})();
