/* UD5 Mt: los dos juegos. En los dos hay que predecir antes de ver nada. Sin tiempo, sin registro y sin comparar con otros.
   1) b3-juego «Mantén el equilibrio». 2) b4b-juego «El camino más corto». */
(function(){
'use strict';
const m=U5.m,B=()=>U5.bal;
const pl=(n,a,b)=>n+' '+(n===1?a:b);
const btn=(d,h,on,dis)=>'<button type="button" class="btn'+(on?' pri':'')+'" '+d+(on!=null?' aria-pressed="'+!!on+'"':'')+(dis?' disabled':'')+'>'+h+'</button>';
/* Vuelve a pintar el juego sin perder el foco del teclado */
function repinta(el,html){const f=document.activeElement,d=el.contains(f)&&[...f.attributes].filter(a=>a.name.startsWith('data-'))[0];el.innerHTML=html;
  if(d){const q=el.querySelector('['+d.name+'="'+d.value+'"]:not([disabled])')||el.querySelector('[data-foco]');if(q)q.focus({preventScroll:true})}}

/* En el móvil, baja lo justo para que se vea la respuesta */
const ver=(el,s)=>{const q=el.querySelector(s);if(q)q.scrollIntoView({block:'nearest'})};

/* ================= 1. Mantén el equilibrio ================= */
const RON=[[{x:1,n:4},{x:0,n:9},1],[{x:3,n:0},{x:0,n:12},1],[{x:2,n:1},{x:0,n:9},2],[{x:3,n:2},{x:1,n:8},3],[{x:4,n:3},{x:2,n:7},3]];
const lado=q=>((q.x?(q.x>1?q.x:'')+'x':'')+(q.n?(q.x?'+':'')+q.n:''))||'0';
const ec=(i,d)=>lado(i)+' = '+lado(d);
const sola=q=>q.x===1&&!q.n, resuelta=(i,d)=>(sola(i)&&!d.x)||(sola(d)&&!i.x);
const mcd=(a,b)=>b?mcd(b,a%b):a;
let J;
const nueva=k=>{const R=RON[k];J=Object.assign(J||{pr:0,ac:0,hecha:{}},{k,i:R[0],d:R[1],jug:0,op:null,q:1,en:null,fase:'elige',msg:'',H:[[ec(R[0],R[1]),'']],sig:null})};
const DON={dos:'de los dos platos',izq:'solo del plato izquierdo',der:'solo del plato derecho'};
const maxq=()=>{const c=J.op==='x'?'x':'n',a=J.i[c],b=J.d[c];return J.en==='izq'?a:J.en==='der'?b:J.en==='dos'?Math.min(a,b):Math.max(a,b)};
const partes=()=>{const g=mcd(mcd(J.i.x,J.i.n),mcd(J.d.x,J.d.n)),L=[];for(let k=2;k<=g;k++)if(g%k===0)L.push(k);return L};
function aplica(q){if(J.op==='p')return{x:q.x/J.q,n:q.n/J.q};return J.op==='x'?{x:q.x-J.q,n:q.n}:{x:q.x,n:q.n-J.q}}
const cabe=()=>J.op==='p'||J.q<=maxq();
/* Hacia dónde cae después de la jugada: compara los pesos de verdad con el valor de x de la ronda */
const valor=()=>{const R=RON[J.k];return(R[1].n-R[0].n)/(R[0].x-R[1].x)};
const cae=(i,d)=>{const x=valor(),a=i.x*x+i.n,b=d.x*x+d.n;return a===b?'eq':a>b?'izq':'der'};
const NOM={eq:'equilibrio',izq:'cae a la izquierda',der:'cae a la derecha'};
function frase(){if(J.op==='p')return'Has dejado una de las '+J.q+' partes '+DON[J.en];
  return'Has quitado '+(J.op==='x'?pl(J.q,'bolsa','bolsas'):pl(J.q,'canica','canicas'))+' '+DON[J.en]}
const etq=()=>J.op==='p'?': '+J.q+' en los dos':'− '+(J.op==='x'?(J.q>1?J.q:'')+'x':J.q)+' en los dos';
function html1(){const P=partes(),el=J.fase==='elige',fin=J.fase==='fin',cai=J.fase==='caida',an=J.fase==='anda',R=RON[J.k],listo=J.op&&J.en&&cabe(),dx=Math.max(J.i.x,J.d.x),dn=Math.max(J.i.n,J.d.n);
  const ron=k=>btn('data-ron="'+k+'"',(J.hecha[k]?'✓ ':'')+'<span class="u5-mv">'+(k+1)+'</span><span class="u5-pc">'+m(ec(RON[k][0],RON[k][1]))+'</span>',J.k===k,an);
  const S=cai?J.sig:null,E={izq:S?S[0]:J.i,der:S?S[1]:J.d,inclina:S?J.lado:null};
  return'<div class="u5-ron" role="group" aria-label="Rondas">'+[0,1,2].map(ron).join('')+'<span class="muted">Para seguir:</span>'+[3,4].map(ron).join('')+'</div>'+
   '<div class="u5-dos"><div class="u5-esc">'+F5.balanza(E)+'<p class="u5-pie"><span class="u5-mv u5-ahora">'+m(ec(J.i,J.d),{col:1})+'</span><span class="muted">El ángulo no está a escala.</span></p>'+
     '<div class="u5-hist">'+F5.lineas(Array.from({length:R[2]+1},(z,k)=>J.H[Math.max(0,J.H.length-R[2]-1)+k]||['x = 1','']),{n:Math.min(J.H.length,R[2]+1),col:1})+'</div></div>'+
   '<div class="u5-panel">'+
    '<p class="u5-tit">1. ¿Qué haces?</p><div class="u5-bts">'+btn('data-op="n"','Quitar canicas',J.op==='n',!el||!dn)+btn('data-op="x"','Quitar bolsas',J.op==='x',!el||!dx)+P.map(k=>btn('data-op="p'+k+'"','Partir en '+k+' partes iguales',J.op==='p'&&J.q===k,!el)).join('')+'</div>'+
    '<div class="u5-bts'+(J.op==='p'?' u5-oc2':'')+'"><span>¿Cuántas?</span>'+btn('data-q="-1" aria-label="Una menos"','−',null,!el||!J.op||J.q<=1)+'<b class="u5-q" aria-live="polite">'+J.q+'</b>'+btn('data-q="1" aria-label="Una más"','+',null,!el||!J.op||J.op==='p'||J.q>=maxq())+'</div>'+
    '<p class="u5-tit">2. ¿En qué plato?</p><div class="u5-bts">'+btn('data-en="dos"','En los dos',J.en==='dos',!el)+btn('data-en="izq"','Solo <span class="u5-pc">el </span>izquierdo',J.en==='izq',!el)+btn('data-en="der"','Solo <span class="u5-pc">el </span>derecho',J.en==='der',!el)+'</div>'+
    '<p class="u5-tit">3. Antes de moverla: ¿qué pasará?</p><div class="u5-bts">'+[['izq','↙ <span class="u5-pc">Cae a la</span> izquierda'],['eq','Equilibrio'],['der','<span class="u5-pc">Cae a la</span> derecha ↘']].map(v=>btn('data-voto="'+v[0]+'"',v[1],J.voto===v[0]&&!el?true:null,!el||!listo)).join('')+'</div>'+
    '<div class="u5-msg" role="status">'+(an?'':el&&!J.msg?'<p class="muted">'+(!J.op?'Deja una bolsa sola en un plato. Elige qué quitar.':!J.en?'Elige el plato.':!cabe()?'No hay tantas en ese plato.':'Predice y la balanza se mueve.')+'</p>':J.msg)+
      (cai?btn('data-sigue="1" data-foco="1"','Volver a ponerlo'):fin&&J.k<4?btn('data-ron="'+(J.k+1)+'" data-foco="1"','Siguiente ronda'):'')+'</div>'+
    '<p class="u5-marca"><span>Predicciones: <b>'+J.ac+' de '+J.pr+'</b></span> <span>Jugadas: <b>'+J.jug+'</b> (mínimo, '+R[2]+')</span></p></div></div>'}
const pinta1=el=>repinta(el,html1());
function mueve(el,voto){const ai=J.i,ad=J.d,ni=J.en==='der'?ai:aplica(ai),nd=J.en==='izq'?ad:aplica(ad),r=cae(ni,nd),bien=voto===r,op=J.op,g=op==='p'?J.q:1,fr=frase(),et=etq();
  J.voto=voto;J.lado=r;J.pr++;J.jug++;if(bien)J.ac++;J.sig=[ni,nd];J.fase='anda';J.msg='';pinta1(el);
  const fin=()=>{J.msg='<p>'+(bien?U5.si('Has acertado:'):U5.no('No era eso:'))+' '+NOM[r]+'. '+fr+(r==='eq'?' y siguen pesando lo mismo.':', y ahora el '+(r==='izq'?'izquierdo':'derecho')+' pesa más.')+'</p>';
    if(r==='eq'){J.i=ni;J.d=nd;J.H.push([ec(ni,nd),et]);J.op=null;J.en=null;J.q=1;J.voto=null;
      if(resuelta(ni,nd)){J.fase='fin';J.hecha[J.k]=1;J.msg+='<p><b>Una bolsa pesa '+pl(valor(),'canica','canicas')+'.</b> '+(J.jug===RON[J.k][2]?'Con las jugadas justas.':'Se puede con '+pl(RON[J.k][2],'jugada','jugadas')+'.')+'</p>'}
      else J.fase='elige'}
    else J.fase='caida';
    pinta1(el);ver(el,'.u5-msg')};
  if(U5.quieto()){fin();return}
  const Z=B(),pre=op==='p'?.8:0,D=pre+(r==='eq'?1.2:2.2),toca=k=>J.en==='dos'||J.en===k;
  const pz=(k,q,n,t)=>!toca(k)?Z.sitio(q):t<pre?Z.mez(Z.sitio(q),Z.sitio(q,g),t/pre):Z.quita(q,n,Z.lin(t,pre,pre+1),g);
  U5.corre(el,D,t=>Z.pon(el,{th:Z.ang(r==='eq'?null:r)*(1-Z.osc(t-pre)),izq:pz('izq',ai,ni,t),der:pz('der',ad,nd,t)}),fin)}
U5.JUEGO['b3-juego']=()=>{if(!J)nueva(0);if(J.fase==='anda'){J.fase='elige';nueva(J.k)}return'<div class="u5-juego" data-juego="1">'+html1()+'</div>'};

/* ================= 2. El camino más corto ================= */
const CAM={formula:'La fórmula',x2:'Despejar x²',comun:'Sacar factor común',cero:'Cada factor igual a 0'};
const N3=['Dos','Una','Ninguna'];
const sg=v=>v<0?'-'+(-v):'+'+v, par=v=>v<0?'('+v+')':''+v, cf=(a,s)=>(a===1?'':a===-1?'-':a)+s;
const pol=(a,b,c)=>cf(a,'x^2')+(b?(b>0?'+':'')+cf(b,'x'):'')+(c?sg(c):'');
const sol=L=>L.length?L.map(v=>m('x = '+v)).join(' &nbsp;o&nbsp; '):'<b>No tiene solución.</b>';
/* La fórmula, en líneas. pre: lo que hay que escribir antes */
function formula(a,b,c,S,pre){const D=b*b-4*a*c,r=Math.sqrt(D),L=(pre||[]).map(x=>m(x));
  L.push('<span class="u5-m">'+[['a',a],['b',b],['c',c]].map(z=>'<b style="color:var(--c'+z[0]+')">'+z[0]+' = '+String(z[1]).replace('-','−')+'</b>').join(', ')+'</span>');
  L.push(m('x = ('+(-b||0)+'±√('+par(b)+'^2-4·'+a+'·'+par(c)+'))/(2·'+a+')'));
  L.push(m('x = ('+(-b||0)+'±√('+D+'))/'+2*a));
  if(D>0)L.push(m('x = ('+(-b||0)+'±'+r+')/'+2*a));
  L.push(D<0?'La raíz de un negativo no existe. '+sol([]):sol(S));return L}
const NOP={cero:'No es un producto igual a 0.',x2:'Hay un término con x: no puedes despejar x².',comun:'El número no lleva x: no puedes sacar la x factor común.'};
/* Las diez. [tipo, enunciado, a, b, c, soluciones, líneas del camino corto, lo que va antes de la fórmula] */
const DIEZ=[
 ['x2','3x^2-75 = 0',3,0,-75,[5,-5],['3x^2 = 75','x^2 = 25']],
 ['comun','x^2-11x = 0',1,-11,0,[0,11],['x(x-11) = 0','x = 0|x-11 = 0']],
 ['formula','x^2-5x-14 = 0',1,-5,-14,[7,-2]],
 ['cero','(x-4)(2x+10) = 0',2,2,-40,[4,-5],['x-4 = 0|2x+10 = 0'],['2x^2+10x-8x-40 = 0','2x^2+2x-40 = 0']],
 ['x2','2x^2+32 = 0',2,0,32,[],['2x^2 = -32','x^2 = -16']],
 ['comun','3x^2 = 21x',3,-21,0,[0,7],['3x^2-21x = 0','3x(x-7) = 0','3x = 0|x-7 = 0'],['3x^2-21x = 0']],
 ['formula','x^2+6x+9 = 0',1,6,9,[-3]],
 ['x2','5x^2 = 80',5,0,-80,[4,-4],['x^2 = 16'],['5x^2-80 = 0']],
 ['cero','(x+2)(x-8) = 0',1,-6,-16,[8,-2],['x+2 = 0|x-8 = 0'],['x^2-8x+2x-16 = 0','x^2-6x-16 = 0']],
 ['formula','x^2+2x+6 = 0',1,2,6,[]]].map(e=>({tipo:e[0],q:e[1],a:e[2],b:e[3],c:e[4],S:e[5],corto:e[6],pre:e[7]}));
/* Líneas de un camino, o {no:motivo} si por ahí no se puede */
function camino(E,k){if(k==='formula')return{L:formula(E.a,E.b,E.c,E.S,E.pre)};
  if(k!==E.tipo){if(E.tipo==='cero')return{no:k==='x2'?'Al quitar los paréntesis sale un término con x: no puedes despejar x².':'Ya es un producto: no hay nada que sacar fuera.'};
    if(E.tipo==='comun'&&k==='cero')return{no:'Todavía no es un producto: antes hay que sacar factor común.'};
    return{no:NOP[k]}}
  return{L:E.corto.map(x=>x.split('|').map(y=>m(y)).join(' &nbsp;o&nbsp; ')).concat(k==='x2'&&!E.S.length?'Un cuadrado no puede ser negativo. '+sol([]):sol(E.S))}}
let G;const nueva2=()=>{G={k:0,cam:null,n:null,ver:0,ac:0,an:0,mas:0,sin:0,fin:0}};
const cuenta=E=>N3[E.S.length===2?0:E.S.length===1?1:2];
function caja(t,c){return'<div class="card"><p class="u5-tit">'+t+(c.L?': '+pl(c.L.length,'línea','líneas'):'')+'</p>'+(c.L?'<ol class="u5-res">'+c.L.map(l=>'<li>'+l+'</li>').join('')+'</ol>':'<p>'+U5.no('No sirve.')+' '+c.no+'</p>')+'</div>'}
const marca2=()=>'<p class="u5-marca"><span>Camino: <b>'+G.ac+' de '+(G.k+G.ver)+'</b></span> <span>N.º de soluciones: <b>'+G.an+' de '+(G.k+G.ver)+'</b></span> <span>Líneas de más: <b>'+G.mas+'</b></span></p>';
function html2(){if(G.fin)return'<p class="preg">Has terminado las diez.</p>'+marca2()+(G.sin?'<p>Caminos que no servían: <b>'+G.sin+'</b>.</p>':'')+'<p>Antes de operar, mira si ya es un producto igual a 0 y qué término falta. Si no falta ninguno, la fórmula.</p>'+btn('data-otra="1" data-foco="1"','Empezar otra vez');
  const E=DIEZ[G.k],v=G.ver,ok=G.cam===E.tipo,bn=G.n===cuenta(E);
  return'<div class="u5-izd"><p class="muted">Ecuación '+(G.k+1)+' de 10</p><p class="u5-ecg">'+m(E.q)+'</p>'+
   '<p class="u5-tit">1. ¿Qué camino es más corto?</p><div class="u5-bts">'+Object.keys(CAM).map(k=>btn('data-cam="'+k+'"',CAM[k],G.cam===k,v)).join('')+'</div>'+
   '<p class="u5-tit">2. ¿Cuántas soluciones tendrá?</p><div class="u5-bts">'+N3.map(k=>btn('data-n3="'+k+'"',k,G.n===k,v)).join('')+'</div>'+
   (v?'':btn('data-ver="1"','Comprobar',null,!(G.cam&&G.n)))+marca2()+'</div>'+
   (v?'<div class="u5-izd"><div role="status"><p>'+(ok?U5.si('Es el camino más corto.'):U5.no('No es el más corto.'))+' '+(bn?U5.si('Soluciones: '+cuenta(E).toLowerCase()+'.'):U5.no('Soluciones: '+cuenta(E).toLowerCase()+', no '+G.n.toLowerCase()+'.'))+'</p></div><div class="u5-comp">'+
      (ok?'':caja('Tu camino, '+CAM[G.cam].toLowerCase(),camino(E,G.cam)))+caja((ok?'Tu camino':'El más corto')+', '+CAM[E.tipo].toLowerCase(),camino(E,E.tipo))+'</div>'+btn('data-sig="1" data-foco="1"',G.k<9?'Siguiente ecuación':'Ver el resultado')+'</div>':'')}
U5.JUEGO['b4b-juego']=()=>{if(!G)nueva2();return'<div class="u5-juego dos" data-juego="2">'+html2()+'</div>'};
U5.JUEGOS={RON,DIEZ,camino,cuenta};   /* para las pruebas */

document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.u5-juego button');if(!b||b.disabled)return;const el=b.closest('.u5-juego'),d=b.dataset;
  if(el.dataset.juego==='1'){if(J.fase==='anda')return;
    if(d.ron!=null)nueva(+d.ron);
    else if(d.sigue){J.fase='elige';J.msg='';J.sig=null;J.op=null;J.en=null;J.q=1;J.voto=null}
    else if(d.voto){mueve(el,d.voto);return}
    else{J.msg='';if(d.op){J.op=d.op[0];J.q=d.op[0]==='p'?+d.op.slice(1):1}if(d.q)J.q+=+d.q;if(d.en)J.en=d.en}
    pinta1(el);return}
  if(d.cam)G.cam=d.cam;if(d.n3)G.n=d.n3;if(d.otra)nueva2();
  if(d.ver){const E=DIEZ[G.k],c=camino(E,G.cam);G.ver=1;if(G.cam===E.tipo)G.ac++;if(G.n===cuenta(E))G.an++;if(c.L)G.mas+=c.L.length-camino(E,E.tipo).L.length;else G.sin++}
  if(d.sig){if(G.k<9)Object.assign(G,{k:G.k+1,cam:null,n:null,ver:0});else{G.k=10;G.ver=0;G.fin=1}}
  repinta(el,html2());if(d.ver||d.sig||d.otra)dispatchEvent(new Event('resize'));if(d.ver)ver(el,'[role=status]');else ver(el,'.u5-ecg')});
})();
