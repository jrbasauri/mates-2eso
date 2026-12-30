/* UD5 Mt · Bloque 3b · Ecuaciones con paréntesis. */
(function(){
'use strict';
const {C,CP}=window.UDH;
const {MU,BOX}=window.UDH.L;
const m=U5.m,PR=U5.preg,hid=U5.si_;
const COP='3.3.1 Quitar paréntesis y resolver';
const K='3.3 Con paréntesis';
const V='Verificado: cuentas con código.';

/* Expresión con flechas desde el número (o el signo) de fuera a cada término de dentro.
   toks: [texto, clase] ('x' con x, 'n' sin x, '' signos) · arcos: [desde, [hasta…]] con índices de toks */
const FLE=(toks,arcos,ver)=>{let X=4;const c=toks.map(t=>{const w=t[0].length*15+(t[0]==='('||t[0]===')'?0:8),x=X+w/2;X+=w;return x});
  const txt=t=>t.replace(/x/g,'<tspan class="b3b-v">x</tspan>');
  let h='';if(ver!==false)arcos.forEach(a=>a[1].forEach((d,k)=>{const x1=c[a[0]],x2=c[d],y=k?4:22;
    h+='<path class="b3b-arco" d="M'+x1+' 56C'+x1+' '+y+' '+x2+' '+y+' '+x2+' 53"/><path class="b3b-punta" d="M'+(x2-6)+' 48L'+x2+' 57L'+(x2+6)+' 48Z"/>'}));
  return'<svg class="b3b-fle" style="--w:'+((X+4)/17).toFixed(1)+'em" viewBox="0 0 '+(X+4)+' 92" role="img" aria-label="'+toks.map(t=>t[0]).join(' ')+', con una flecha a cada término de dentro">'+h+
    toks.map((t,k)=>'<text x="'+c[k]+'" y="82" text-anchor="middle" class="'+(t[1]?'b3b-'+t[1]:'')+'">'+txt(t[0])+'</text>').join('')+'</svg>'};
const MENOS=[['−',''],['(',''],['3x','x'],['−',''],['4','n'],[')','']];

/* Las dos versiones de 3x − (x − 4) */
const DOS=r=>'<div class="b3b-dos">'+[['Alma','3x-x+4',24,true],['Bruno','3x-x-4',16,false]].map(a=>
  '<div class="card"><b>'+a[0]+'</b><p class="xl">'+m(a[1])+'</p><p>'+hid(r>=1,'Con x = 10 da '+a[2]+' '+(a[3]?U5.si(''):U5.no('')))+'</p></div>').join('')+'</div>';

const CUAD=CP(COP,[['El número de fuera, con su signo, multiplica a todos los de dentro'],['Reduzco'],['Junto las x y los números'],['Despejo y compruebo']],
  FLE(MENOS,[[0,[2,4]]])+'<p>'+m('5(x-2)-(3x-4) = 8')+', '+m('5x-10-3x+4 = 8')+'</p><p>'+m('2x = 14')+', luego '+m('x = 7')+'</p>');

UDH.bloque({id:'b3b',etq:'Bloque 3b: Ecuaciones con paréntesis',etqCopia:'Al cuaderno',fecha:'p. 102',titulo:'Ecuaciones con paréntesis',
 resumen:'Quitar paréntesis con cuidado del signo y resolver como ya sabes.',
 apartados:[['cuaderno','Cuaderno']],
 subs:{'3.3':'Con paréntesis'},
 pantallas:[
  U5.portada({id:'b3b-portada',ep:'3.3',bloque:'b3b',copias:[COP],libro:'p. 102',titulo:'Ecuaciones con paréntesis',
    deberes:'p. 102, actividad 17 a, d y e; actividad 19 a.',
    g:['Solo hay un paso nuevo, y es de la unidad 4.'],
    nota:V+' Reserva de deberes: p. 102, act. 20, b y c.'}),

  {id:'b3b-abre',sub:'3.3',ep:'3.3',parte:1,kick:K,titulo:'¿Quién quita bien el paréntesis?',min:3,solo:1,
   g:['Votación rápida: Alma o Bruno.','Un número decide. Con 10 las cuentas son fáciles.','El menos es un −1 que multiplica a los dos términos.'],
   cuerpo:r=>PR('Alma y Bruno quitan el paréntesis de '+m('3x-(x-4)')+'. ¿Quién tiene razón?')+DOS(r)+
     hid(r>=1,'<p class="xl u5-ln">Con x = 10: '+m('3·10-(10-4) = 24')+'</p>')+
     hid(r>=2,'<div class="b3b-centro">'+FLE([['3x','x'],['−',''],['(',''],['x','x'],['−',''],['4','n'],[')','']],[[1,[3,5]]])+'<p class="box">El menos afecta a todos.</p></div>'),
   rev:['',''],
   nota:V+' Con x = 10, 3x − (x − 4) vale 24; 3x − x + 4 también, y 3x − x − 4 vale 16.'},

  U5.cadena({id:'b3b-modelo',sub:'3.3',ep:'3.3',marca:'3.3.1',kick:K,titulo:'Primero, fuera paréntesis',min:5,cmin:3,cuad:CUAD,
   antes:()=>'<div class="b3b-centro">'+FLE([['5',''],['(',''],['x','x'],['−',''],['2','n'],[')',''],['−',''],['(',''],['3x','x'],['−',''],['4','n'],[')',''],['=',''],['8','n']],[[0,[2,4]],[6,[8,10]]])+'</div>',
   pasos:[['5(x-2)-(3x-4) = 8'],['5x-10-3x+4 = 8','quito paréntesis'],['2x-6 = 8','reduzco'],['2x = 14','+ 6 en los dos'],['x = 7',': 2 en los dos']],
   concl:'Comprobación: '+m('5·(7-2)-(3·7-4) = 8')+' '+U5.si(''),
   g:['Una flecha a cada término. El −4 cambia a +4.','Al comprobar, el paréntesis se calcula primero.','Al cuaderno, tres minutos, con las flechas.'],
   nota:V}),

  U5.cadena({id:'b3b-ej1',sub:'3.3',ep:'3.3',kick:K,titulo:'Dos paréntesis con número',min:4,enun:'Resuelve.',
   pasos:[['2(3x+1)-3(x-4) = 4x+9'],['6x+2-3x+12 = 4x+9','quito paréntesis'],['3x+14 = 4x+9','reduzco'],['14-9 = 4x-3x','− 3x y − 9 en los dos'],['x = 5','reduzco']],
   concl:'Comprobación: '+m('2·(3·5+1)-3·(5-4) = 29')+' y '+m('4·5+9 = 29')+' '+U5.si(''),
   g:['Cuidado con −3 por −4: más 12.','Las x, a la derecha: allí hay más.'],
   nota:V}),

  U5.cadena({id:'b3b-ej2',sub:'3.3',ep:'3.3',kick:K,titulo:'El menos, delante de todo',min:3,enun:'Resuelve.',
   pasos:[['-4(2-x) = 6x+10'],['-8+4x = 6x+10','quito el paréntesis'],['-8-10 = 6x-4x','− 4x y − 10 en los dos'],['-18 = 2x','reduzco'],['x = -9',': 2 en los dos']],
   concl:'Comprobación: '+m('-4·(2-(-9)) = -44')+' y '+m('6·(-9)+10 = -44')+' '+U5.si(''),
   g:['−4 por −x es +4x.','Solución negativa: normal.'],
   nota:V}),

  {id:'b3b-error',sub:'3.3',ep:'3.3',parte:1,kick:K,titulo:'Hugo se ha equivocado',min:3,solo:1,
   g:['El resto de las líneas está bien: solo falla una.','Pide que lo expliquen con una frase completa.','Una línea mal arrastra todo lo demás.'],
   cuerpo:r=>PR('¿En qué línea?')+'<div class="u5-cadenas"><div><p><b>Hugo</b></p>'+
     F5.lineas([['7-2(x-3) = 5'],['7-2x-6 = 5'],['1-2x = 5'],['x = -2']],{mal:r>=1?1:null,col:true})+
     hid(r>=1,'<p class="xl u5-ln">−2 por −3 es +6.</p>')+'</div><div>'+
     hid(r>=2,'<p><b>Bien hecho</b> '+U5.si('')+'</p>'+F5.lineas([['7-2(x-3) = 5'],['7-2x+6 = 5','quito el paréntesis'],['13-2x = 5','reduzco'],['-2x = -8','− 13 en los dos'],['x = 4',': (−2) en los dos']],{col:true}))+'</div></div>',
   rev:['',''],
   nota:V+' Con x = −2 el primer miembro vale 17, no 5.'},

  U5.bisagra({id:'b3b-bis',sub:'3.3',ep:'3.3',kick:K,preg:'Resuelve '+m('7-(x-2) = 4'),
   opc:[['A',m('x = 1'),false,'no ha cambiado el signo del 2'],['B',m('x = -5'),false,'se ha dejado el signo de la x'],
     ['C',m('x = 5'),true,'7 − x + 2 = 4, y con 5 se cumple'],['D',m('x = 9'),false,'ha parado en 7 + 2, sin despejar']],
   g:['Pizarrita.','A es el error de Hugo. Si hay muchas A, vuelve a la pantalla de Alma y Bruno.'],
   nota:V+' Formativa, no se registra.'}),

  U5.tu({id:'b3b-tu',sub:'3.3',ep:'3.3',kick:K,min:10,
   ejercicios:['3(x+2) = 21','5x-(x-6) = 18','2(x-1)-5(x+2) = 3','4(x-3) = 2(x+1)-6'],
   sols:[m('x = 5'),m('x = 3'),m('x = -5'),m('x = 4')],
   g:['Diez minutos. Mira las flechas en los cuadernos.','Si falla la c), casi siempre es −5 por 2.'],
   nota:V}),

  U5.cadena({id:'b3b-casa',sub:'3.3',ep:'3.3',kick:K,titulo:'Un atajo',min:0,alu:1,enun:'¿Hace falta quitar el paréntesis?',
   pasos:[['6(x+1) = 42'],['x+1 = 7',': 6 en los dos'],['x = 6','− 1 en los dos']],
   concl:'Si el paréntesis está solo, se puede dividir primero.',
   g:['Para casa.','Para casa.'],
   nota:V})
 ]});
})();
