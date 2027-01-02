/* UD6 Mt: los dos juegos. En los dos hay que predecir antes de ver nada. Voluntarios, sin tiempo, sin registro y sin comparar con otros.
   1) b4c-juego «Haz desaparecer una letra». 2) b3-juego «¿Se cruzan?». */
(function(){
'use strict';
const m=U6.m;
const btn=(d,h,on,dis)=>'<button type="button" class="btn'+(on?' pri':'')+'" '+d+(on!=null?' aria-pressed="'+!!on+'"':'')+(dis?' disabled':'')+'>'+h+'</button>';
/* Vuelve a pintar el juego sin perder el foco del teclado */
function repinta(el,html){const f=document.activeElement,d=el.contains(f)&&[...f.attributes].filter(a=>a.name.startsWith('data-'))[0];el.innerHTML=html;
  if(d){const q=el.querySelector('['+d.name+'="'+d.value+'"]:not([disabled])')||el.querySelector('[data-foco]');if(q)q.focus({preventScroll:true})}}
const ver=(el,s)=>{const q=el.querySelector(s);if(q)q.scrollIntoView({block:'nearest'})};   /* en el móvil, baja lo justo */
const cf=(a,l)=>(a===1?'':a===-1?'-':a)+l;
/* [a, b, c] → «ax + by = c» */
const ec=q=>(q[0]?cf(q[0],'x'):'')+(q[1]?(q[0]&&q[1]>0?'+':'')+cf(q[1],'y'):'')+' = '+q[2];

/* Al entrar en el juego, la pantalla empieza arriba */
const arriba=()=>requestAnimationFrame(()=>{const b=document.querySelector('.pant .pbody');if(b)b.scrollTop=0});

/* ================= 1. Haz desaparecer una letra ================= */
const RON=[[[1,3,10],[2,-3,2]],[[5,2,11],[3,2,9]],[[3,2,16],[1,-4,-4]],[[2,3,5],[3,1,4]],[[3,4,2],[5,6,4]]];
const NOM={x:'Se va la x',y:'Se va la y',no:'No se va ninguna'};
const por=(q,k)=>q.map(v=>v*k||0);
/* Resultado de una jugada: ecuaciones multiplicadas, la segunda tal como se suma y lo que queda */
function cuenta(A,B,p,q,op){const a=por(A,p),b=por(B,op==='-'?-q:q),s=a.map((v,i)=>v+b[i]);return{a,b,s,va:!s[0]?'x':!s[1]?'y':'no'}}
/* Pareja que cumple las dos ecuaciones, por determinantes */
const sol=(A,B)=>{const d=A[0]*B[1]-B[0]*A[1];return[(A[2]*B[1]-B[2]*A[1])/d,(A[0]*B[2]-B[0]*A[2])/d]};
let J;
const nueva=k=>{J=Object.assign(J||{pr:0,ac:0,hecha:{}},{k,p:1,q:1,op:null,voto:null,jug:0,fase:'elige'})};
const trozo=(v,l,tacha)=>'<span'+(tacha?' class="u6-tach"':'')+'>'+(v?m(cf(v,l),{col:1}):'')+'</span>';
/* Fila de la cuenta, en columnas: etiqueta, x, signo, y, =, número */
const fila=(et,q,va)=>'<span class="u6-et">'+et+'</span>'+trozo(q[0],'x',va==='x')+'<span>'+(q[0]&&q[1]?(q[1]<0?'−':'+'):'')+'</span>'+trozo(q[0]?Math.abs(q[1]):q[1],'y',va==='y')+'<span>=</span><span>'+m(String(q[2]),{col:1})+'</span>';
function tablero(C){const et=(n,k,cam)=>(cam?'cambio los signos de ':'')+n+(k>1?' · '+k:'');
  return'<div class="u6-cta">'+fila(et('①',J.p),C.a,C.va)+fila(et('②',J.q,J.op==='-'),C.b,C.va)+'<span class="u6-raya"></span>'+fila('sumo',C.s)+'</div>'}
/* Por qué no se ha ido ninguna */
function pista(C){const B=por(RON[J.k][1],J.q);for(const i of [1,0]){const l='xy'[i];
    if(C.a[i]===B[i])return'Los números de la '+l+' son iguales: para que se vaya, hay que restar.';
    if(C.a[i]===-B[i])return'Los números de la '+l+' son opuestos: para que se vaya, hay que sumar.'}
  return'Para que se vaya una letra, sus números tienen que ser iguales (y resto) u opuestos (y sumo).'}
function resuelto(C){const [A,B]=RON[J.k],s=sol(A,B),i=C.va==='x'?1:0,l='xy'[i],o='xy'[1-i],par=v=>v<0?'('+v+')':v;
  const su=[0,1].map(j=>{const v=A[j],sg=j&&v>0?'+':'';return j===i?sg+(v===1?'':v===-1?'-':v+' · ')+par(s[i]):sg+cf(v,o)}).join('');
  return'<p>'+m(ec(C.s))+(C.s[i]===1?'':', así que '+m(l+' = '+s[i]))+'. En ①: '+m(su+' = '+A[2])+', así que '+m(o+' = '+s[1-i])+'.</p><p><b>Solución: '+m('x = '+s[0],{col:1})+', '+m('y = '+s[1],{col:1})+'</b></p>'}
function html1(){const el=J.fase==='elige',R=RON[J.k],C=el?null:cuenta(R[0],R[1],J.p,J.q,J.op),bien=!el&&J.voto===C.va;
  const ron=k=>btn('data-ron="'+k+'" aria-label="Ronda '+(k+1)+(J.hecha[k]?', hecha':'')+'"',(J.hecha[k]?'✓ ':'')+(k+1),J.k===k);
  const mul=(n,c,d)=>'<div class="u6-bts" role="group" aria-label="Número por el que multiplico '+n+'"><span class="u6-mul">'+n+' por</span>'+[1,2,3,4,5].map(v=>btn('data-'+d+'="'+v+'"',v,J[c]===v,!el)).join('')+'</div>';
  return'<div class="u6-bts" role="group" aria-label="Rondas"><span>Ronda</span>'+[0,1].map(ron).join('')+'<span class="muted">Para seguir:</span>'+[2,3,4].map(ron).join('')+'</div>'+
   '<div class="u6-dos"><p class="u6-ecg">'+U6.sis(ec(R[0]),ec(R[1]),{num:1,col:1})+'</p>'+
   '<div class="u6-panel"><p class="u6-tit">1. ¿Por cuánto multiplico cada ecuación?</p>'+mul('①','p','p')+mul('②','q','q')+
    '<p class="u6-tit">2. ¿Sumo o resto?</p><div class="u6-bts">'+btn('data-op="+"','① + ②',J.op==='+',!el)+btn('data-op="-"','① − ②',J.op==='-',!el)+'</div>'+
    '<p class="u6-tit">3. Antes de verlo: ¿qué pasará?</p><div class="u6-bts">'+['x','y','no'].map(v=>btn('data-voto="'+v+'"',NOM[v],el?null:J.voto===v,!el||!J.op)).join('')+'</div>'+
    '<p class="u6-marca"><span>Predicciones acertadas: <b>'+J.ac+' de '+J.pr+'</b></span> <span>Jugadas en esta ronda: <b>'+J.jug+'</b> (mínimo, 1)</span></p></div>'+
   '<div class="u6-izd u6-sale"><div class="u6-hueco">'+(el?'<p class="muted">'+(J.op?'Predice y aquí verás la cuenta.':'Elige si sumas o restas, y predice.')+'</p>':tablero(C))+'</div>'+
    '<div class="u6-msg" role="status">'+(el?'':'<p>'+(bien?U6.si('Has acertado:'):U6.no('No era eso:'))+' '+NOM[C.va].toLowerCase()+'.</p>'+(C.va==='no'?'<p>Queda '+m(ec(C.s))+'. '+pista(C)+'</p>':resuelto(C)))+'</div>'+
    '<div class="u6-bts u6-sig">'+(el?'':C.va==='no'?btn('data-otra="1" data-foco="1"','Cambiar de jugada'):J.k<4?btn('data-ron="'+(J.k+1)+'" data-foco="1"','Siguiente ronda'):btn('data-ron="0" data-foco="1"','Volver a la ronda 1'))+'</div></div></div>'}
U6.JUEGO['b4c-juego']=()=>{if(!J)nueva(0);arriba();return'<div class="u6-juego u6-j1" data-juego="1">'+html1()+'</div>'};

/* ================= 2. ¿Se cruzan? ================= */
/* [ecuaciones como se ven, ecuaciones con las letras en el primer miembro] */
const OCHO=[
 [['y = x+1','y = 5-x'],[[-1,1,1],[1,1,5]]],
 [['y = 2x','y = 2x+3'],[[-2,1,0],[-2,1,3]]],
 [['x+y = 3','2x+2y = 6'],[[1,1,3],[2,2,6]]],
 [['x-y = 2','3x-3y = 9'],[[1,-1,2],[3,-3,9]]],
 [['x+2y = 4','x-2y = 0'],[[1,2,4],[1,-2,0]]],
 [['2x-y = 1','4x-2y = 2'],[[2,-1,1],[4,-2,2]]],
 [['x+y = 5','x+y = -1'],[[1,1,5],[1,1,-1]]],
 [['x+3y = 3','3x+y = 9'],[[1,3,3],[3,1,9]]]];
const POS={cruz:'Se cruzan',par:'Son paralelas',igual:'Son la misma recta'},CUANTAS={cruz:'una solución',par:'ninguna solución',igual:'infinitas soluciones'};
const pos=(A,B)=>A[0]*B[1]-B[0]*A[1]?'cruz':A[0]*B[2]===B[0]*A[2]&&A[1]*B[2]===B[1]*A[2]?'igual':'par';
const VEZ={2:'el doble',3:'el triple'};
function porque([A,B],vis){const p=pos(A,B),k=B[0]/A[0],pre=ec(A).replace(/ /g,'')===vis[0].replace(/ /g,'')?'':'Con las letras en el primer miembro: '+m(ec(A))+' y '+m(ec(B))+'. ';
  if(p==='cruz'){const s=sol(A,B);return pre+'Los primeros miembros son distintos y ninguno es múltiplo del otro. Se cruzan en ('+String(s[0]).replace('-','−')+', '+String(s[1]).replace('-','−')+').'}
  if(p==='igual')return pre+'La segunda es '+VEZ[k]+' de la primera, también en el número de la derecha: no dice nada nuevo.';
  return pre+(k===1?'El primer miembro es el mismo, y no puede valer '+m(String(A[2]))+' y '+m(String(B[2]))+' a la vez.':
    VEZ[k][0].toUpperCase()+VEZ[k].slice(1)+' de la primera es '+m(ec(por(A,k)))+', y la segunda dice '+m(String(B[2]))+': no pueden cumplirse a la vez.')}
/* Extremos de ax + by = c dentro del cuadrado de −6 a 6 */
function corte([a,b,c]){const L=6,P=[];const mete=(x,y)=>{if(Math.abs(x)<=L+1e-9&&Math.abs(y)<=L+1e-9&&!P.some(q=>Math.hypot(q[0]-x,q[1]-y)<1e-6))P.push([x,y])};
  [-L,L].forEach(v=>{if(b)mete(v,(c-a*v)/b);if(a)mete((c-b*v)/a,v)});return P.sort((p,q)=>p[0]-q[0]||p[1]-q[1]).slice(0,2)}
const enteros=([a,b,c])=>{const P=[];for(let x=-6;x<=6;x++){const y=(c-a*x)/b;if(Number.isInteger(y)&&Math.abs(y)<=6)P.push([x,y])}return P};
function dibujo(k,v){const E=U6.pl.eje([-6,6],[-6,6]),X=E.X,Y=E.Y;let h=E.h;
  if(!v)return U6.pl.lienzo(E,h,'Ejes de −6 a 6, todavía sin rectas');
  const Q=OCHO[k][1],p=pos(Q[0],Q[1]);let pt='',ro='';
  /* rótulo de cada recta: el sitio, a un lado de uno de los extremos, que queda más lejos de los ejes, de la otra recta y del otro rótulo */
  const lejos=(q,x,y)=>Math.abs(q[0]*x+q[1]*y-q[2])/Math.hypot(q[0],q[1]),puestos=[];
  Q.forEach((q,i)=>{const [g,f]=corte(q),d=Math.hypot(f[0]-g[0],f[1]-g[1]),ux=(f[0]-g[0])/d,uy=(f[1]-g[1])/d;let mejor=null;
    h+='<path class="r'+(i+1)+(p==='igual'&&!i?' igual':'')+'" d="M'+X(g[0]).toFixed(1)+' '+Y(g[1]).toFixed(1)+'L'+X(f[0]).toFixed(1)+' '+Y(f[1]).toFixed(1)+'"/>';
    [[f,-1],[g,1]].forEach(([e,z])=>[1,-1].forEach(l=>{const x=e[0]+z*ux*.8-uy*.8*l,y=e[1]+z*uy*.8+ux*.8*l,n=Math.min(1.2,Math.abs(x),y<0?-y-.5:y,lejos(Q[1-i],x,y),6.4-Math.abs(x)+.6,6.4-Math.abs(y)+.6,...puestos.map(r=>Math.hypot(r[0]-x,r[1]-y)));if(!mejor||n>mejor[2]+1e-9)mejor=[x,y,n]}));
    puestos.push(mejor);ro+='<text class="rot" x="'+X(mejor[0]).toFixed(1)+'" y="'+(Y(mejor[1])+9).toFixed(1)+'">'+'①②'[i]+'</text>';
    pt+=enteros(q).map(r=>U6.pl.punto(i,X(r[0]),Y(r[1]))).join('')});
  if(p==='cruz'){const s=sol(Q[0],Q[1]);pt+='<circle class="ani" cx="'+X(s[0])+'" cy="'+Y(s[1])+'" r="20"/>'}
  return U6.pl.lienzo(E,h+pt+ro,'Las dos rectas: '+POS[p].toLowerCase())}
const FIN=[['Si, con las letras en el primer miembro, los primeros miembros son iguales o uno es múltiplo del otro.',1,'Eso dice siempre si se cruzan. Si no se cruzan, los números de la derecha dicen si son la misma recta.'],
 ['Si los números de la derecha son iguales.',0,'Con eso solo no basta: hay que mirar antes los primeros miembros.'],
 ['En cuál tiene los números más grandes.',0,'No sirve: el doble de una ecuación tiene números más grandes y es la misma recta.']];
let G;const nueva2=()=>{G={k:0,voto:null,ac:0,pr:0,fin:0,reg:null}};
const marca2=()=>'<p class="u6-marca"><span>Predicciones acertadas: <b>'+G.ac+' de '+G.pr+'</b></span></p>';
function html2(){if(G.fin){const v=G.reg!=null;return'<div class="u6-izd u6-final"><p class="preg">Has terminado los ocho. ¿En qué te has fijado?</p>'+FIN.map((f,k)=>btn('data-reg="'+k+'"','ABC'[k]+'. '+f[0],G.reg===k,v&&FIN[G.reg][1])).join('')+
    '<div class="u6-msg" role="status">'+(v?'<p>'+(FIN[G.reg][1]?U6.si('Es lo que hay que mirar.'):U6.no('No es suficiente.'))+' '+FIN[G.reg][2]+'</p>':'')+'</div>'+marca2()+btn('data-otra="1" data-foco="1"','Empezar otra vez')+'</div>'}
  const O=OCHO[G.k],v=G.voto,p=pos(O[1][0],O[1][1]);
  return'<div class="u6-dos"><div class="u6-panel"><p class="muted u6-cu">Sistema '+(G.k+1)+' de 8</p><p class="u6-ecg">'+U6.sis(O[0][0],O[0][1],{num:1,col:1})+'</p>'+
    '<p class="u6-tit">Antes de ver el dibujo: ¿cómo son las dos rectas?</p><div class="u6-bts">'+Object.keys(POS).map(k=>btn('data-pos="'+k+'"',POS[k],v?v===k:null,!!v)).join('')+'</div>'+
    '<div class="u6-msg" role="status">'+(v?'<p>'+(v===p?U6.si('Has acertado:'):U6.no('No era eso:'))+' '+POS[p].toLowerCase()+', <b>'+CUANTAS[p]+'</b>.</p><p>'+porque(O[1],O[0])+'</p>':'')+'</div>'+
    '<div class="u6-bts u6-sig">'+(v?btn('data-sig="1" data-foco="1"',G.k<7?'Siguiente sistema':'Última pregunta'):'')+'</div>'+marca2()+'</div>'+
   '<div class="u6-esc'+(v?'':' vacio')+'">'+dibujo(G.k,v)+'</div></div>'}
U6.JUEGO['b3-juego']=()=>{if(!G)nueva2();arriba();return'<div class="u6-juego u6-j2" data-juego="2">'+html2()+'</div>'};
U6.JUEGOS={RON,OCHO,cuenta,sol,pos,ec};   /* para las pruebas */

document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.u6-juego button');if(!b||b.disabled)return;const el=b.closest('.u6-juego'),d=b.dataset;
  if(el.dataset.juego==='1'){
    if(d.ron!=null)nueva(+d.ron);
    else if(d.otra)Object.assign(J,{fase:'elige',voto:null});
    else if(d.voto){const R=RON[J.k],C=cuenta(R[0],R[1],J.p,J.q,J.op);J.voto=d.voto;J.fase='visto';J.pr++;J.jug++;if(C.va===d.voto)J.ac++;if(C.va!=='no')J.hecha[J.k]=1}
    else{if(d.p)J.p=+d.p;if(d.q)J.q=+d.q;if(d.op)J.op=d.op}
    repinta(el,html1());if(d.voto)ver(el,'.u6-sig');if(d.ron!=null||d.otra)ver(el,'.u6-ecg');return}
  if(d.pos){const Q=OCHO[G.k][1];G.voto=d.pos;G.pr++;if(pos(Q[0],Q[1])===d.pos)G.ac++}
  if(d.sig){if(G.k<7){G.k++;G.voto=null}else G.fin=1}
  if(d.reg!=null)G.reg=+d.reg;if(d.otra)nueva2();
  repinta(el,html2());if(d.sig||d.otra)dispatchEvent(new Event('resize'));if(d.sig||d.otra)ver(el,'.u6-cu')});
})();
