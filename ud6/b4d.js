/* UD6 Mt · Bloque 4d · Elegir método. */
(function(){
'use strict';
const {CP,C}=window.UDH;
const {MU}=window.UDH.L;
const m=U6.m,PR=U6.preg,hid=U6.si_,S=U6.sis;
const NOTA='Verificado: cuentas con código.';
const C1='4.4.1 Elegir método',K='4.4 Elegir y ordenar';

const CUAD=C(C1,[['Antes',['quito paréntesis y junto cada letra']],
  ['¿Qué método?',['1. La misma letra despejada en las dos: igualación.','2. Números iguales u opuestos, con x debajo de x: reducción.','3. Una letra despejada o sin número: sustitución.','Si no, reducción.']]],
  '<div class="b4d-mini">'+F6.arbol(3)+'</div>');
const EJ=(v,a,b)=>'<div class="b4d-ej">'+hid(v,S(a,b))+'</div>';

/* Un sistema, tres caminos */
const CASA=(nom,pasos)=>({pasos,nom});
const CAMINO=(id,titulo,nom,pasos,g,extra)=>U6.res({id,sub:'4.4',ep:'4.4',kick:K,titulo,min:0,alu:1,sist:'[x + y = 7; 3x − y = 5]',preg:nom,pasos,g,nota:NOTA,
  comp:extra?['3 + 4 = 7','3 · 3 - 4 = 5']:[],concl:extra?'Los tres llegan a x = 3, y = 4. El más corto, reducción: las y ya son opuestas.':''});

UDH.bloque({id:'b4d',etq:'Bloque 4d: Elegir método',etqCopia:'Al cuaderno',fecha:'p. 127',titulo:'Elegir método',
 resumen:'Ordenar el sistema y elegir el camino más corto.',
 apartados:[['cuaderno','Cuaderno']],
 subs:{'4.4':'Elegir y ordenar'},
 pantallas:[
  U6.portada({id:'b4d-portada',ep:'4.4',bloque:'b4d',copias:[C1],libro:'p. 127',titulo:'Bloque 4d. Elegir método',
    deberes:'p. 127, actividad 29 (a, c, g).',
    g:['Los tres métodos valen siempre. Elegir bien solo ahorra cuentas.'],
    nota:NOTA+' Reserva: p. 131, act. 58 a.'}),

  {id:'b4d-elegir',sub:'4.4',ep:'4.4',parte:1,marca:'4.4.1',solo:1,kick:K,titulo:'¿Qué camino es más corto?',min:3,
   g:['Se pregunta en este orden, ya sin paréntesis ni letras repetidas. Una letra despejada se deja como está.','Que señalen los dos números. Se van con una sola cuenta.',
      'Si todas llevan número, el libro recomienda igualación. Salen fracciones: mejor reducción.','Al cuaderno, cuatro minutos, con el árbol.'],
   cuerpo:r=>PR('Antes, quito paréntesis y junto cada letra.')+'<div class="b4d-dos"><div class="b4d-arbol">'+F6.arbol(r+1)+'</div><div class="b4d-ejs">'+
     EJ(true,'y = 4x − 3','y = 9 − 2x')+EJ(r>=1,'5x + 3y = 1','2x − 3y = 13')+EJ(r>=2,'y = 2x + 1','3x + 4y = 15')+'</div></div>',
   rev:['',''],cmin:4,cuad:CUAD,
   nota:NOTA},

  U6.res({id:'b4d-ej1',sub:'4.4',ep:'4.4',kick:K,titulo:'Primero, ordenar',min:4,preg:'¿Se puede elegir ya?',sist:'[2(x + 3) − y = 9; x + 3y = 2y + 9]',
    pasos:[['[2x + 6 − y = 9; x + 3y − 2y = 9]','ordeno'],['[2x − y = 3; x + y = 9]','reduzco'],['3x = 12','sumo'],['x = 4',': 3'],['4 + y = 9','en la segunda'],['x = 4, y = 5','solución']],
    comp:['2 · (4 + 3) - 5 = 9','4 + 3 · 5 = 2 · 5 + 9'],
    g:['Antes de elegir: quitar paréntesis y juntar cada letra.','Se comprueba en las del principio, no en las ordenadas: el fallo puede estar al ordenar.'],
    nota:NOTA}),

  CAMINO('b4d-casa','Un sistema, tres caminos','Camino 1: sustitución.',[['x = 7 − y','despejo x'],['3(7 − y) − y = 5','sustituyo'],['21 − 3y − y = 5','multiplico'],['21 − 4y = 5','junto las y'],['−4y = −16','resto 21'],['y = 4',': −4'],['x = 7 − 4','la otra letra'],['x = 3, y = 4','solución']],['Para casa.','Para casa.']),
  CAMINO('b4d-casa2','El mismo, por igualación','Camino 2: igualación.',[['[y = 7 − x; y = 3x − 5]','despejo y'],['7 − x = 3x − 5','igualo'],['−4x = −12','reduzco'],['x = 3',': −4'],['y = 7 − 3','la otra letra'],['x = 3, y = 4','solución']],['Para casa.','Para casa.']),
  CAMINO('b4d-casa3','El mismo, por reducción','Camino 3: reducción.',[['4x = 12','sumo'],['x = 3',': 4'],['3 + y = 7','en la primera'],['x = 3, y = 4','solución']],['Para casa.','Para casa.'],true)
 ]});
})();
