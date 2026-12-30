/* UD5 Mt · Bloque 1 · Igualdades algebraicas. */
(function(){
'use strict';
const {C}=window.UDH;
const {opciones,MU,BOX}=window.UDH.L;
const m=U5.m,PR=U5.preg,hid=U5.si_;
const COP='1.1.1 Dos clases de igualdades';
const K='1.1 Identidad o ecuación';

/* Tres máquinas: lo que entra, dos operaciones y lo que sale */
const MAQ=r=>'<div class="u5-maqs">'+[['A',['+ 3','· 2'],['12','26'],'2(x+3)'],['B',['· 2','+ 6'],['12','26'],'2x+6'],['C',['· 2','+ 3'],['9','23'],'2x+3']].map((M,k)=>
  (k===1?'<span class="u5-entre">'+hid(r>=3,'=')+'</span>':'')+'<div class="u5-maq card"><b>Máquina '+M[0]+'</b><div class="u5-ops">'+M[1].map(o=>'<span class="chip">'+o+'</span>').join(' → ')+'</div>'+
  [['3',0],['10',1]].map(e=>'<p class="xl">'+hid(r>=e[1]+1,e[0]+' → <b>'+M[2][e[1]]+'</b>')+'</p>').join('')+'<p class="xl">'+hid(r>=3,m(M[3]))+'</p></div>').join('')+'</div>';

/* Tiras: primer y segundo miembro para x = 1, 2, 3 y 4 (la longitud es el valor) */
const TIRA=(f,g)=>{let h='<table class="u5-tiras"><tbody>';for(let x=1;x<=4;x++){const a=f(x),b=g(x),tr=(v,c)=>'<span class="u5-tira '+c+'" style="width:'+(v*.42).toFixed(2)+'rem"></span><span class="u5-val">'+v+'</span>';
  h+='<tr'+(a===b?' class="igual"':'')+'><th scope="row">x = '+x+'</th><td>'+tr(a,'uno')+'<br>'+tr(b,'dos')+'</td><td class="sig">'+(a===b?'=':'≠')+'</td></tr>'}return h+'</tbody></table>'};
const TRES=[['2(x+3) = 2x+6',x=>2*(x+3),x=>2*x+6,'se cumple siempre'],
  ['5x-2 = 2x+7',x=>5*x-2,x=>2*x+7,'se cumple con un número'],
  ['x+4 = x+9',x=>x+4,x=>x+9,'no se cumple nunca']];

const CUAD=C(COP,[['Identidad',['se cumple con <b>todos</b> los números']],['Ecuación',['<b>no</b> se cumple con todos']]],
  '<div class="u5-cuadfig"><span class="u5-tira uno" style="width:5rem"></span><br><span class="u5-tira dos" style="width:5rem"></span></div><p>'+m('2(x+3) = 2x+6')+': identidad</p>'+
  '<div class="u5-cuadfig"><span class="u5-tira uno" style="width:5rem"></span><br><span class="u5-tira dos" style="width:3rem"></span></div><p>'+m('5x-2 = 2x+7')+': ecuación, solo con x = 3</p>');

UDH.bloque({id:'b1',etq:'Bloque 1: Igualdades algebraicas',etqCopia:'Al cuaderno',fecha:'p. 98',titulo:'Igualdades algebraicas',
 resumen:'Cuándo una igualdad con letras se cumple siempre (identidad) y cuándo no (ecuación).',
 apartados:[['cuaderno','Cuaderno']],
 subs:{'1.1':'Identidad o ecuación'},
 pantallas:[
  U5.portada({id:'b1-portada',ep:'1.1',bloque:'b1',copias:[COP],libro:'p. 98',titulo:'Bloque 1. Igualdades algebraicas',
    deberes:'p. 98, actividad 1 a, b, d y e; p. 110, actividad 53.',
    g:['Unidad nueva. La letra ya no solo se opera: ahora preguntamos cuánto vale.'],
    nota:'Verificado: cuentas con código. Reserva de deberes: p. 110, act. 58.'}),

  {id:'b1-abre',sub:'1.1',ep:'1.1',parte:1,kick:K,titulo:'¿Dan siempre lo mismo?',min:4,solo:1,
   g:['Que elijan dos máquinas y lo digan antes de calcular. No corrijas aún.',
      '¿Casualidad? Pide otro número.',
      'A y B coinciden otra vez. ¿Alguien se atreve a decir «siempre»? ¿Y a explicarlo?',
      'Aquí está la razón: 2(x + 3) es 2x + 6. No hace falta probar más números.'],
   cuerpo:r=>PR('Entra el mismo número en las tres. ¿Sale lo mismo?')+MAQ(r),
   rev:['','',''],
   nota:'Verificado: cuentas con código. Probar con números solo da una sospecha; la razón es que las dos expresiones son la misma.'},

  {id:'b1-tres',sub:'1.1',ep:'1.1',parte:1,marca:'1.1.1',kick:K,titulo:'Siempre, a veces o nunca',min:4,solo:1,
   g:['Es lo de las máquinas A y B.',
      'Pide que busquen el número probando. Es el 3: los dos lados valen 13.',
      'Suma 4 y suma 9 al mismo número: ¿pueden coincidir?',
      'El libro dice «solo para algunos valores». Aclara: puede no haber ninguno.',
      'Al cuaderno, tres minutos, con el dibujo.'],
   cuerpo:r=>'<div class="u5-tres">'+TRES.map((T,k)=>'<div class="card">'+hid(r>=k,'<p class="xl">'+m(T[0])+'</p>'+TIRA(T[1],T[2])+'<p class="u5-rot">'+T[3]+'</p>'+
       (k===0?hid(r>=3,'<p>'+U5.clave('identidad')+'</p>'):hid(r>=3,'<p>'+U5.clave('ecuación')+'</p>')))+'</div>').join('')+'</div>',
   rev:['','',''],cmin:3,cuad:CUAD,
   nota:'Verificado: cuentas con código. Una ecuación puede no tener ninguna solución: sigue siendo una ecuación, porque no se cumple con todos los números.'},

  U5.cadena({id:'b1-ej1',sub:'1.1',ep:'1.1',kick:K,titulo:'¿Identidad o ecuación?',min:3,
   enun:'Reduce y decide.',
   pasos:[['4(x-3)+5 = 4x-7'],['4x-12+5 = 4x-7','quito el paréntesis'],['4x-7 = 4x-7','reduzco']],
   concl:'Los dos miembros son la misma expresión: <b>identidad</b>.',
   g:['Antes de operar, votación. Después, solo el primer miembro: el segundo no se toca.','Se demuestra reduciendo. Con números solo se sospecha.'],
   nota:'Verificado: cuentas con código.'}),

  U5.cadena({id:'b1-ej2',sub:'1.1',ep:'1.1',kick:K,titulo:'¿Y esta?',min:3,
   enun:'Reduce y decide.',
   pasos:[['3(x+2) = 3x+2'],['3x+6 = 3x+2','reparto el 3']],
   concl:'Expresiones distintas: <b>ecuación</b>. Y no se cumple nunca.',
   g:['Muchos dirán identidad: han repartido el 3 solo a la x.','Es el error de la unidad 4. Con x = 3: 15 y 11.'],
   nota:'Verificado: cuentas con código. Error típico: repartir el 3 solo a la x.'}),

  U5.bisagra({id:'b1-bis',sub:'1.1',ep:'1.1',kick:K,preg:'¿Cuál se cumple <b>siempre</b>?',
   opc:[['A',m('2x+6 = 8x'),false,'solo con x = 1: se ha juntado 2x con 6'],['B',m('2(x+3) = 2x+6'),true,'los dos miembros son la misma expresión'],
     ['C',m('x^2 = 2x'),false,'solo con 0 y con 2'],['D',m('x+5 = x+8'),false,'no se cumple nunca']],
   g:['Sin hablar, letra en la pizarrita. Cuenta cuántos hay de cada una.','Si muchos dicen C, han probado con 0 o con 2. Por eso probamos con 3.'],
   nota:'Verificado: cuentas con código. Formativa, no se registra.'}),

  U5.cadena({id:'b1-casa',sub:'1.1',ep:'1.1',kick:K,titulo:'Más igualdades',min:0,alu:1,
   enun:'Reduce cada miembro y decide antes de destapar los pasos.',
   cadenas:[[['5x-2(x-4) = 3x+8'],['5x-2x+8 = 3x+8','quito el paréntesis'],['3x+8 = 3x+8','reduzco']],
     [['6x-1 = 2x+7'],['6x-2x = 7+1','x a un lado, números al otro'],['4x = 8','reduzco'],['x = 2',': 4 en los dos']]],
   concl:'La primera es una <b>identidad</b>: los dos miembros son '+m('3x+8')+'. La segunda es una <b>ecuación</b>: con x = 2, los dos valen 11.',
   g:['Para casa.','Para casa.'],
   nota:'Verificado: cuentas con código.'})
 ]});
})();
