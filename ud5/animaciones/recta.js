/* UD5 Mt: recta numérica con puntos (F5.recta) y animación de b4-anim: las soluciones de x² − 4x + c = 0 son 2 ± √(4 − c). */
(function(){
'use strict';
const F5=window.F5=window.F5||{},AN=600,MAR=34,Y=70;
const num=v=>String(Math.round(v*100)/100).replace('.',',').replace('-','−');
/* Contenido del svg. puntos: número o [número, etiqueta]. o.centro: marca un punto y las dos distancias iguales hasta él */
function pinta(a,b,puntos,o){o=o||{};const X=v=>MAR+(v-a)*(AN-2*MAR)/(b-a),paso=b-a>12?Math.ceil((b-a)/10):1;
  const P=(puntos||[]).map(p=>Array.isArray(p)?p:[p,null]);let h='<path class="eje" d="M8 '+Y+'H'+(AN-8)+'M'+(AN-20)+' '+(Y-7)+'L'+(AN-8)+' '+Y+'L'+(AN-20)+' '+(Y+7)+'"/>';
  for(let v=Math.ceil(a);v<=b;v++){if((v%paso)&&!P.some(p=>p[0]===v))continue;h+='<path class="eje" d="M'+X(v)+' '+(Y-8)+'V'+(Y+8)+'"/><text class="num'+(P.some(p=>p[0]===v)?' on':'')+'" x="'+X(v)+'" y="'+(Y+36)+'">'+num(v)+'</text>'}
  if(o.centro!=null&&P.length===2)h+=P.map(p=>'<path class="dis" d="M'+X(o.centro).toFixed(1)+' '+(Y-30)+'H'+X(p[0]).toFixed(1)+'"/>').join('')+'<path class="cen" d="M'+X(o.centro)+' '+(Y-38)+'V'+(Y-8)+'"/>';
  P.forEach(p=>{h+='<circle class="pun" cx="'+X(p[0]).toFixed(2)+'" cy="'+Y+'" r="12"/>'+(p[1]?'<text class="etq" x="'+X(p[0]).toFixed(1)+'" y="'+(Y-24)+'">'+p[1]+'</text>':'')});
  return h}
F5.recta=(a,b,puntos,o)=>{const v=(puntos||[]).map(p=>num(Array.isArray(p)?p[0]:p));
  return'<svg class="u5-recta" viewBox="0 0 '+AN+' 116" role="img" aria-label="Recta numérica de '+num(a)+' a '+num(b)+'. '+(v.length?(v.length===1?'Un punto en '+v[0]:'Puntos en '+v.join(' y ')):'Ningún punto')+'.">'+pinta(a,b,puntos,o)+'</svg>'};

/* ---------- b4-anim ---------- */
const C=[0,3,4,5],raices=c=>c<4?[2-Math.sqrt(4-c),2+Math.sqrt(4-c)]:c===4?[2]:[];
const ecu=c=>'<span class="u5-m">'+U5.m('x^2-4x').replace(/^<span class="u5-m">|<\/span>$/g,'')+' + <b class="u5-c">'+c+'</b> = 0</span>';
const pon=(el,c,txt)=>{el.querySelector('svg.u5-recta').innerHTML=pinta(-1,5,raices(c),{centro:2});el.querySelector('.u5-c').textContent=txt};
U5.anima['b4-anim']={dur:[0,2.8,2,1.6],
  cuadro(el,r,t){const c=C[r-1]+(C[r]-C[r-1])*t/this.dur[r];pon(el,c,c.toFixed(1).replace('.',','))},
  fin(el,r){pon(el,C[r],String(C[r]))}};
const DICE=['<b>Dos</b> soluciones: 0 y 4','<b>Dos</b> soluciones: 1 y 3','<b>Una</b> solución: 2','<b>Ninguna</b> solución'];
U5.ANIM['b4-anim']=r=>{U5.arranca();
  return'<div class="u5-an" data-an="b4-anim" data-r="'+r+'">'+U5.preg('Si <span class="u5-ind">c</span> crece, ¿qué harán los puntos?')+
   '<p class="u5-ecg">'+ecu(C[r])+'</p><div class="u5-esc ancha">'+F5.recta(-1,5,raices(C[r]),{centro:2})+'</div>'+
   '<p class="u5-aviso" data-fin>'+DICE[r]+'</p><p class="u5-pie"><span class="muted">Los puntos son las soluciones de la ecuación.</span>'+U5.repetir(r)+'</p></div>'};
})();
