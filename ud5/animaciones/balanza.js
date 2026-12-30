/* UD5 Mt: la balanza. Bolsas (x) y canicas (1). F5.balanza dibuja; U5.bal calcula el movimiento; animación de b3-balanza.
   El plato cae con un muelle amortiguado, siempre hasta el mismo ángulo: el ángulo no mide nada y así se avisa en pantalla. */
(function(){
'use strict';
const BR=165,MP=130,POSTE=50,YB=265,ALA=11*Math.PI/180;   /* brazo, medio plato, poste, altura del eje, ángulo del plato que cae */
const AB=54,AM=27,RM=12;                                 /* ancho de bolsa, celda y radio de canica */
/* Sitio de cada pieza en su plato, en g montones iguales: [{k:'x'|'1', x, y}]. Las últimas son las que se quitan. */
function sitio(q,g){g=g||1;const bx=q.x/g,bn=q.n/g,cols=Math.ceil(bn/3),w=bx*AB+(bx&&bn?6:0)+cols*AM,hueco=30,L=[];
  const x0=k=>-(g*w+(g-1)*hueco)/2+k*(w+hueco);
  for(let i=0;i<q.x;i++){const k=Math.floor(i/bx);L.push({k:'x',x:x0(k)+(i%bx+.5)*AB,y:0})}
  for(let i=0;i<q.n;i++){const k=Math.floor(i/bn),j=i%bn;L.push({k:'1',x:x0(k)+bx*AB+(bx&&bn?6:0)+(Math.floor(j/3)+.5)*AM,y:-(j%3)*(2*RM+1)})}
  return L}
const f1=v=>v.toFixed(1);
const pieza=(p,x,y)=>{const o=p.op==null?1:p.op;if(o<=0)return'';const a=' opacity="'+o.toFixed(2)+'"';
  if(p.k==='1')return'<circle class="can'+(p.f?' fan':'')+'" cx="'+f1(x)+'" cy="'+f1(y-RM)+'" r="'+RM+'"'+a+'/>';
  return'<g transform="translate('+f1(x)+' '+f1(y)+')"'+a+'><path class="bol'+(p.f?' fan':'')+'" d="M-9 -50C-30 -38 -29 0 -18 0H18C29 0 30 -38 9 -50L15 -62H-15Z"/><path class="nudo" d="M-10 -50H10"/><text class="bx'+(p.f?' fan':'')+'" y="-13">x</text></g>'};
/* E = {th, izq:[piezas], der:[piezas], rot:{izq,der}}; pieza: {k,x,y,op,f}; f = hueca, a trazos */
function pinta(E){const s=Math.sin(E.th),c=Math.cos(E.th);let h='<path class="pie" d="M-10 '+YB+'L-46 322H46L10 '+YB+'Z"/><path class="brz" d="M'+f1(-BR*c)+' '+f1(YB-BR*s)+'L'+f1(BR*c)+' '+f1(YB+BR*s)+'"/><circle class="eje" cx="0" cy="'+YB+'" r="9"/>';
  [['izq',-1],['der',1]].forEach(z=>{const X=z[1]*BR*c,Y=YB+z[1]*BR*s-POSTE;
    h+='<path class="pos" d="M'+f1(X)+' '+f1(Y+POSTE)+'V'+f1(Y+6)+'"/><rect class="pla" x="'+f1(X-MP)+'" y="'+f1(Y)+'" width="'+2*MP+'" height="9" rx="4.5"/>';
    E[z[0]].forEach(p=>{h+=pieza(p,X+p.x,Y+p.y)});
    if(E.rot&&E.rot[z[0]])h+='<text class="rot" x="'+f1(X)+'" y="'+f1(Y-92)+'">'+E.rot[z[0]]+'</text>'});
  return h}
const dice=q=>[q.x?q.x+(q.x===1?' bolsa':' bolsas'):'',q.n?q.n+(q.n===1?' canica':' canicas'):''].filter(Boolean).join(' y ')||'nada';
const svg=(E,alt)=>'<svg class="u5-bal" viewBox="-300 66 600 264" role="img" aria-label="'+alt+'">'+pinta(E)+'</svg>';
const ang=i=>i==='der'?ALA:i==='izq'?-ALA:0;
const F5=window.F5=window.F5||{};
/* quita: cuántas canicas (número) o {x,n} */
F5.balanza=o=>{const Q=l=>{const v=(o.quita||{})[l]||0;return typeof v==='number'?{x:0,n:v}:{x:v.x||0,n:v.n||0}},q={izq:Q('izq'),der:Q('der')};
  const pz=l=>{const P=o[l],nx=P.x||0;return sitio({x:nx,n:P.n||0}).map((p,i)=>(p.k==='x'?i>=nx-q[l].x:i-nx>=(P.n||0)-q[l].n)?Object.assign(p,{f:1}):p)};
  const rot=l=>q[l].x||q[l].n?'− '+[q[l].x?(q[l].x>1?q[l].x:'')+'x':'',q[l].n||''].filter(Boolean).join(' − '):'';
  return svg({th:ang(o.inclina),izq:pz('izq'),der:pz('der'),rot:{izq:rot('izq'),der:rot('der')}},
    'Balanza. Izquierda: '+dice(o.izq)+'. Derecha: '+dice(o.der)+'. '+(o.inclina?'Cae a la '+(o.inclina==='der'?'derecha':'izquierda'):'En equilibrio')+(rot('izq')||rot('der')?'. Se quita de la izquierda: '+dice(q.izq)+'; de la derecha: '+dice(q.der):'')+'.')};

/* Movimiento */
const B=3.2,W=9;
const osc=t=>t<=0?1:Math.exp(-B*t)*(Math.cos(W*t)+B/W*Math.sin(W*t));   /* de 1 a 0: muelle amortiguado que parte del reposo */
const lin=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a)));
const mez=(P,Q,u)=>P.map((p,i)=>({k:p.k,x:p.x+(Q[i].x-p.x)*u,y:p.y+(Q[i].y-p.y)*u}));
/* Se va lo que sobra: q (antes), d (después), u de 0 a 1. Primero suben las que sobran; después se centran las que quedan. */
function quita(q,d,u,g){const L=sitio(q,g),nx=q.x-d.x,D=sitio(d),sube=Math.min(1,u/.6),cen=lin(u,.6,1);let j=0;
  return L.map((p,i)=>{const va=p.k==='x'?i>=q.x-nx:i-q.x>=d.n;if(va)return{k:p.k,x:p.x,y:p.y-95*sube,op:1-sube};const z=D[j++];return{k:p.k,x:p.x+(z.x-p.x)*cen,y:p.y+(z.y-p.y)*cen}})}
U5.bal={pinta,sitio,osc,lin,mez,quita,ALA,dice,ang,
  pon:(el,E)=>{const s=el.querySelector('svg.u5-bal');if(s)s.innerHTML=pinta(E)}};

/* ---------- b3-balanza: 2x + 3 = 11 ---------- */
const I0={x:2,n:3},D0={x:0,n:11},I1={x:2,n:0},D1={x:0,n:8},I2={x:1,n:0},D2={x:0,n:4};
const FIN=[{izq:I0,der:D0},{izq:I1,der:D0,inclina:'der'},{izq:I1,der:D1},{izq:I2,der:D2}];
U5.anima['b3-balanza']={dur:[0,2.2,3,2.8],
  cuadro(el,r,t){let E;
    if(r===1)E={th:ALA*(1-osc(t)),izq:quita(I0,I1,lin(t,0,1)),der:sitio(D0)};
    else if(r===2){if(t<2)E={th:t<.6?ALA:ALA*osc(t-.6),izq:t<.6?quita(I0,I1,1-lin(t,0,.6)):sitio(I0),der:sitio(D0)};
      else E={th:0,izq:quita(I0,I1,lin(t,2,3)),der:quita(D0,D1,lin(t,2,3))}}
    else{if(t<1.4)E={th:0,izq:mez(sitio(I1),sitio(I1,2),lin(t,0,.8)),der:mez(sitio(D1),sitio(D1,2),lin(t,0,.8))};
      else E={th:0,izq:quita(I1,I2,lin(t,1.4,2.8),2),der:quita(D1,D2,lin(t,1.4,2.8),2)}}
    U5.bal.pon(el,E)},
  fin(el,r){const F=FIN[r];U5.bal.pon(el,{th:ang(F.inclina),izq:sitio(F.izq),der:sitio(F.der)})}};
U5.ANIM['b3-balanza']=r=>{U5.arranca();const v=U5.si_;
  return'<div class="u5-an" data-an="b3-balanza" data-r="'+r+'">'+U5.preg('¿Qué quitarías para saberlo?')+
   '<div class="u5-dos"><div class="u5-esc">'+F5.balanza(FIN[r])+'<p class="u5-pie"><span class="muted">El ángulo no está a escala.</span>'+U5.repetir(r)+'</p></div>'+
   '<div class="u5-lado">'+F5.lineas([['2x+3 = 11',''],['2x = 8','− 3 en los dos'],['x = 4','la mitad de cada uno']],{n:r<2?1:r,col:1})+
   '<p class="u5-aviso" data-fin>'+v(r===1,U5.m('2x',{col:1})+' ≠ '+U5.m('11',{col:1})+' &nbsp;'+U5.no('Ya no vale'))+'</p></div></div></div>'};
})();
