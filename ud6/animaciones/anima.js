/* UD6 Mt: mueve los dibujos de las pantallas de animación. El HTML de la pantalla ya lleva el dibujo final; aquí solo se recorre el tramo.
   U6.anima[tipo] = {dur:[segundos de cada pulsación], cuadro:(el,r,t)=>{pinta el instante t}, fin:(el,r)=>{deja el dibujo final}}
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
U6.repetir=r=>r&&!U6.quieto()?'<button type="button" class="btn u6-rep" data-rep>↻ Repetir</button>':'';
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-rep]');if(b){const el=b.closest('.u6-an');if(el)juega(el);b.blur()}});
})();
