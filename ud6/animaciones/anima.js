/* UD6 Mt: mueve los dibujos de las pantallas de animación. El HTML de la pantalla ya lleva el dibujo final; aquí solo se recorre el tramo.
   U6.anima[tipo] = {dur:[segundos de cada pulsación], cuadro:(el,r,t)=>{pinta el instante t}, fin:(el,r)=>{deja el dibujo final}, html:r=>interior de la pantalla}
   La pantalla lleva <div class="u6-an" data-an="tipo" data-r="pulsación">. Dentro, [data-fin] se oculta mientras hay movimiento (es la respuesta). */
(function(){
'use strict';
const T=U6.anima={},vis={};
U6.quieto=()=>!!(window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches);
/* corre f(t) de 0 a dur segundos mientras el elemento siga en la página */
U6.corre=(el,dur,f,fin)=>{const ficha=el._an=(el._an||0)+1;let t0=null;
  const paso=ms=>{if(!el.isConnected||el._an!==ficha)return;if(t0===null)t0=ms;const t=(ms-t0)/1000;if(t>=dur){fin();return}f(t);requestAnimationFrame(paso)};
  f(0);requestAnimationFrame(paso)};
function juega(el){const A=T[el.dataset.an],r=+el.dataset.r;if(!A||!A.dur[r])return;
  el.classList.add('anda');U6.corre(el,A.dur[r],t=>A.cuadro(el,r,t),()=>{A.fin(el,r);el.classList.remove('anda')})}
/* Se mueve solo al avanzar una pulsación. Al volver atrás o al entrar por el índice, sale quieta con «Repetir». */
U6.arranca=()=>requestAnimationFrame(()=>document.querySelectorAll('.pant .u6-an:not([data-ok])').forEach(el=>{
  el.dataset.ok=1;const id=el.dataset.an,r=+el.dataset.r,antes=vis[id];vis[id]=r;if(antes===r-1&&!U6.quieto())juega(el)}));
/* «Repetir»: el tramo que se está viendo. «De seguido»: todos los tramos encadenados; solo en el último, para no adelantar la respuesta. */
U6.repetir=(r,ult)=>r&&!U6.quieto()?'<button type="button" class="btn u6-rep" data-rep>↻ Repetir</button>'+(r===ult?'<button type="button" class="btn u6-rep" data-seg>▶ De seguido</button>':''):'';
/* A.html(r) es el interior de la pantalla en la pulsación r. Entre tramo y tramo se para 1,2 s con el dibujo quieto. */
function deSeguido(el){const A=T[el.dataset.an],n=A.dur.length-1;let r=0;
  const otro=()=>{r++;el.innerHTML=A.html(r);el.classList.add('anda','seguido');
    U6.corre(el,A.dur[r],t=>A.cuadro(el,r,t),()=>{A.fin(el,r);el.classList.remove('anda');if(r<n)U6.corre(el,1.2,()=>{},otro);else el.classList.remove('seguido')})};
  el.innerHTML=A.html(0);el.classList.add('seguido');U6.corre(el,1.2,()=>{},otro)}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-rep],[data-seg]');if(b){const el=b.closest('.u6-an');b.blur();if(el)b.hasAttribute('data-seg')?deSeguido(el):juega(el)}});
U6.pantAn=id=>r=>{U6.arranca();return'<div class="u6-an" data-an="'+id+'" data-r="'+r+'">'+T[id].html(r)+'</div>'};
const lin=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))),f1=v=>(+v).toFixed(1),neg=v=>String(v).replace('-','−');

/* ---------- Plano con dos rectas: ① círculos llenos y trazo seguido; ② rombos huecos y trazo discontinuo. Lo usan b3-anim y el juego b3-juego ---------- */
const K=44;
const eje=(xr,yr)=>{const X=v=>40+(v-xr[0])*K,Y=v=>36+(yr[1]-v)*K,W=X(xr[1])+44,H=Y(yr[0])+18,cx=xr[1]-xr[0]>10?2:1,cy=yr[1]-yr[0]>11?2:1;
  let h='<path class="cua" d="';for(let v=xr[0];v<=xr[1];v++)h+='M'+X(v)+' '+Y(yr[1])+'V'+Y(yr[0]);for(let v=yr[0];v<=yr[1];v++)h+='M'+X(xr[0])+' '+Y(v)+'H'+X(xr[1]);
  h+='"/><path class="eje" d="M'+(X(xr[0])-8)+' '+Y(0)+'H'+(X(xr[1])+18)+'l-10 -6m10 6l-10 6M'+X(0)+' '+(Y(yr[0])+8)+'V'+(Y(yr[1])-18)+'l-6 10m6 -10l6 10"/>';
  for(let v=Math.ceil(xr[0]/cx)*cx;v<=xr[1];v+=cx)if(v)h+='<text class="num" x="'+(X(v)-11)+'" y="'+(Y(0)+31)+'">'+neg(v)+'</text>';
  for(let v=Math.ceil(yr[0]/cy)*cy;v<=yr[1];v+=cy)if(v)h+='<text class="num fin" x="'+(X(0)-17)+'" y="'+(Y(v)+7)+'">'+neg(v)+'</text>';
  h+='<text class="num fin" x="'+(X(0)-8)+'" y="'+(Y(0)+24)+'">0</text><text class="lx" x="'+(X(xr[1])+30)+'" y="'+(Y(0)+8)+'">x</text><text class="ly" x="'+(X(0)+20)+'" y="'+(Y(yr[1])-12)+'">y</text>';
  return{X,Y,W,H,h}};
const punto=(k,x,y)=>k?'<path class="p2" d="M'+f1(x)+' '+f1(y-13)+'l13 13l-13 13l-13 -13Z"/>':'<circle class="p1" cx="'+f1(x)+'" cy="'+f1(y)+'" r="6.5"/>';
const lienzo=(E,h,alt)=>'<svg class="u6-plano" viewBox="0 0 '+E.W+' '+E.H+'" role="img" aria-label="'+alt+'">'+h+'</svg>';
U6.pl={eje,punto,lienzo};

/* ---------- b3-anim: y = 6 − x, y = x − 2 ----------
   Qué enseña el movimiento: la distancia entre las dos ecuaciones baja a pasos iguales, llega a cero una sola vez y vuelve a crecer. Por eso hay una solución y no más. */
const G=eje([0,7],[-3,7]),y1=x=>6-x,y2=x=>x-2,dis=x=>Math.abs(y1(x)-y2(x)),TOPE=[-1,2,4,6];
/* x: hasta dónde ha llegado la medida; barra: si se ve moverse; u: parte trazada de las rectas (0 a 1) */
function plano1(x,barra,u){const X=G.X,Y=G.Y;let a=G.h,b='';
  if(x>=4)a+='<path class="mar" d="M'+X(4)+' '+Y(2)+'V'+Y(0)+'M'+X(4)+' '+Y(2)+'H'+X(0)+'"/>';
  if(u>0)a+='<path class="r1" d="M'+X(0)+' '+Y(6)+'L'+f1(X(7*u))+' '+f1(Y(y1(7*u)))+'"/><path class="r2" d="M'+X(0)+' '+Y(-2)+'L'+f1(X(7*u))+' '+f1(Y(y2(7*u)))+'"/>';
  if(u>=1)b+='<text class="rot" x="'+(X(7)+18)+'" y="'+(Y(-1)+9)+'">①</text><text class="rot" x="'+(X(7)+18)+'" y="'+(Y(5)+9)+'">②</text>';
  for(let k=0;k<=6&&k<=x+1e-9;k++){if(k!==4)a+='<path class="dis" d="M'+X(k)+' '+Y(y1(k))+'V'+Y(y2(k))+'"/>';b+=punto(0,X(k),Y(y1(k)))+punto(1,X(k),Y(y2(k)));
    b+='<text class="dn" x="'+(X(k)+(k===3?6:12))+'" y="'+(Y(k<3?2.5:k===4?1:2)+9)+'">'+dis(k)+'</text>'}
  if(x>=4)b+='<circle class="ani" cx="'+X(4)+'" cy="'+Y(2)+'" r="20"/><text class="pto" x="'+X(4)+'" y="'+(Y(3.2)+8)+'">(4, 2)</text>';
  if(barra)a+='<path class="dis viva" d="M'+f1(X(x))+' '+f1(Y(y1(x)))+'V'+f1(Y(y2(x)))+'"/>',b+=punto(0,X(x),Y(y1(x)))+punto(1,X(x),Y(y2(x)));
  return a+b}
const pon1=(el,x,barra,u)=>{el.querySelector('svg.u6-plano').innerHTML=plano1(x,barra,u);el.querySelectorAll('[data-k]').forEach(c=>{c.style.visibility=+c.dataset.k<=x+1e-9?'':'hidden'})};
const ico=k=>'<svg class="u6-ico" viewBox="0 0 30 30" aria-hidden="true">'+punto(k,15,15)+'</svg>';
T['b3-anim']={dur:[0,2.8,2.8,3],
  cuadro(el,r,t){const a=[0,0,2,4][r],b=TOPE[r];if(r<3)pon1(el,a+(b-a)*lin(t,.4,2.6),1,0);else pon1(el,a+(b-a)*lin(t,.2,1.9),t<1.9,lin(t,2,3))},
  fin(el,r){pon1(el,TOPE[r],0,r===3?1:0)},
  html:r=>'<div class="u6-dos u6-a1"><div class="u6-esc">'+lienzo(G,plano1(TOPE[r],0,r===3?1:0),'Ejes con las soluciones de x + y = 6 y de x − y = 2'+(r?', de x = 0 a x = '+TOPE[r]+'. Distancia entre los dos puntos: '+[0,1,2,3,4,5,6].filter(k=>k<=TOPE[r]).map(dis).join(', '):', todavía sin puntos')+(r>1?'. Coinciden en (4, 2)':'')+'.')+'</div>'+
    '<div class="u6-an-l">'+U6.preg('¿Se encontrarán?')+'<p class="u6-an-s">'+U6.sis('x+y = 6','x-y = 2',{num:1,col:1})+'</p><p class="u6-ley"><span>'+ico(0)+' soluciones de ①</span> <span>'+ico(1)+' soluciones de ②</span></p>'+
     '<table class="u6-dt"><tr><th scope="row"><i class="u6-v u6-inc">x</i></th>'+[0,1,2,3,4,5,6].map(k=>'<td>'+k+'</td>').join('')+'</tr><tr><th scope="row">distancia</th>'+[0,1,2,3,4,5,6].map(k=>'<td class="u6-ind'+(k===4?' cero':'')+'"><span data-k="'+k+'"'+(k<=TOPE[r]?'':' style="visibility:hidden"')+'>'+dis(k)+'</span></td>').join('')+'</tr></table>'+
     '<p data-fin>'+U6.si_(r>=2,U6.clave('misma x y misma y'))+'</p><p class="u6-aviso" data-fin>'+U6.si_(r>=3,'Una sola solución: '+U6.m('x = 4',{col:1})+', '+U6.m('y = 2',{col:1}))+'</p>'+
     '<p class="u6-pie">'+U6.repetir(r,3)+'</p></div></div>'};
U6.ANIM['b3-anim']=U6.pantAn('b3-anim');

/* ---------- b4-anim: x = 5 − y dentro de 3x + y = 11 ----------
   Qué enseña el movimiento: cada x se cambia por el paquete completo y, al abrirlos, aparecen tantos −y como 5. Por eso el 3 multiplica a los dos términos. */
const S=[108,344,580],P0=[668,48],F2=200,F3=312,F4=422,CI=[52,132,212],CY=[384,480,576];   /* centros: huecos de las x, paquete de partida, filas y sitios finales de los 5 y de los −y */
const tx=(x,y,h,c,o)=>'<text class="'+(c||'')+'" x="'+f1(x)+'" y="'+f1(y+14)+'"'+(o!=null&&o<1?' opacity="'+o.toFixed(2)+'"':'')+'>'+h+'</text>';
const tl=(x,y,h)=>'<text class="ini" x="'+x+'" y="'+(y+14)+'">'+h+'</text>';
const vi=(l,c)=>'<tspan class="v '+c+'">'+l+'</tspan>';
const cinco=(x,y)=>'<rect class="ch ci" x="'+f1(x-28)+'" y="'+f1(y-28)+'" width="56" height="56" rx="8"/>'+tx(x,y,'5','ci');
const meny=(x,y)=>'<rect class="ch cy" x="'+f1(x-38)+'" y="'+f1(y-28)+'" width="76" height="56" rx="8"/>'+tx(x,y,'−'+vi('y','cy'),'cy');
const caja=(x,y,vacia,par)=>'<rect class="pq'+(vacia?' va':'')+'" x="'+f1(x-88)+'" y="'+f1(y-38)+'" width="176" height="76" rx="12"/>'+(par?tx(x-76,y,'(','pa')+tx(x+76,y,')','pa'):'');
const paq=(x,y,par)=>caja(x,y,0,par)+cinco(x-37,y)+meny(x+31,y);
const ficha=(x,y,o)=>'<g opacity="'+f1(o)+'"><rect class="fx" x="'+f1(x-34)+'" y="'+f1(y-34)+'" width="68" height="68" rx="10"/>'+tx(x,y,vi('x','cx'))+'</g>';
const cola=(y,g)=>{g=g||'';return tx(696,y,'+',g)+tx(744,y,vi('y','cy'),g)+tx(792,y,'=',g)+tx(846,y,'11','ci'+g)};
const suave=(a,b,u)=>a+(b-a)*u;
/* v: viaje de cada paquete (0 a 1); ab: apertura (0 a 1), primero bajan los 5 y después los −y; su: se ven las sumas; b: bajada de «+ y = 11» (null, no se ve) */
function escena(v,ab,su,b){let h=tl(12,48,'① '+vi('x','cx')+' + '+vi('y','cy')+' = <tspan class="ci">5</tspan>')+tx(400,48,'De la primera: '+vi('x','cx')+' =')+paq(P0[0],P0[1])+
    tl(12,122,'② <tspan class="cx">3</tspan>'+vi('x','cx')+' + '+vi('y','cy')+' = <tspan class="ci">11</tspan>')+tx(226,F2,'+')+tx(462,F2,'+')+cola(F2),enc='';
  S.forEach((s,k)=>{if(v[k]<1)h+=ficha(s,F2,1-lin(v[k],.7,1));
    if(v[k]>0&&v[k]<1)enc+=paq(suave(P0[0],s,v[k]),suave(P0[1],F2,v[k]),1);
    else if(v[k]>=1){if(ab<=0)h+=paq(s,F2,1);else{h+=caja(s,F2,1,1);const p=lin(ab,0,.5),q=lin(ab,.5,1);enc+=meny(suave(s+31,CY[k],q),suave(F2,F3,q))+cinco(suave(s-37,CI[k],p),suave(F2,F3,p))}}});
  if(ab>=1)h+=tx(92,F3,'+')+tx(172,F3,'+');
  if(su)h+='<path class="ll" d="M24 350v8H240v-8M346 350v8H614v-8"/>'+tx(132,F4-18,'15','ci gr')+tx(480,F4-18,'−3'+vi('y','cy'),'cy gr');
  if(b!=null)h+=cola(suave(F2,F4-18,b),' gr');
  return h+enc}
const EST=[[[0,0,0],0,0,null],[[1,1,1],0,0,null],[[1,1,1],1,1,null],[[1,1,1],1,1,1]];
const pon2=(el,E)=>{el.querySelector('svg.u6-paq').innerHTML=escena.apply(null,E)};
const ALT=['x más x más x más y es igual a 11, con x escrita en tres fichas','Cada x se ha cambiado por un paquete (5 − y): hay tres','Los tres paquetes abiertos: tres 5 suman 15 y tres −y suman −3y','La ecuación queda 15 − 3y + y = 11'];
T['b4-anim']={dur:[0,3,3,1.6],
  cuadro(el,r,t){pon2(el,r===1?[[0,1,2].map(k=>lin(t,.2+k*.8,1.3+k*.8)),0,0,null]:r===2?[[1,1,1],lin(t,.3,2.6),t>2.7,null]:[[1,1,1],1,1,lin(t,.2,1.4)])},
  fin(el,r){pon2(el,EST[r])},
  html:r=>'<div class="u6-esc ancha u6-a2"><svg class="u6-paq" viewBox="0 0 880 430" role="img" aria-label="'+ALT[r]+'.">'+escena.apply(null,EST[r])+'</svg></div>'+
    '<div class="u6-fr"><p data-fin>'+U6.si_(r>=2,U6.clave(U6.m('3(5-y)')+': el 3, a todo'))+'</p><p class="u6-aviso" data-fin>'+U6.si_(r>=2,U6.m('3(5-y) = 15-3y'))+'</p></div><p class="u6-pie">'+U6.repetir(r,3)+'</p>'};
U6.ANIM['b4-anim']=U6.pantAn('b4-anim');
})();
