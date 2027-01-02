(function(){
'use strict';
const UDH=window.UDH=window.UDH||{};UDH.init=[];const REG=UDH.REG={};UDH.reg=o=>Object.assign(REG,o);UDH.marcaCod=p=>p.marca!==undefined?p.marca:p.acs;UDH.marcaUmbral=p=>p.marca!==undefined?(p.marcaR!==undefined?p.marcaR:(p.cuad?(p.rev?p.rev.length:0)+1:0)):(p.acsR||0);
const SESIONES=UDH.SESIONES=[],DEBERES=UDH.DEBERES=[],EXT=UDH.EXT=[];
/* Valores por defecto del registro (una unidad sin datos arranca con estos). El contenido los sustituye con UDH.plan / UDH.simulacro / UDH.acsVisores / UDH.reg */
Object.assign(REG,{PLAN:{act:'',ori:'',dias:{}},CAL:{act:'',f:{v:0.37,f:0.65,p:0.74,c:1.23},real:{}},QUEDA:{act:'',g:{}},BLQ2:[],EXCLN:{},ACS_OK:[]});
/* Funciones de registro del puente (brief §4.3) */
/* Voz para casa (prototipo probado). Registro y recuadro; en modo docente (REGISTRO) no se llama nunca */
UDH.VOZ={};UDH.voz=o=>Object.assign(UDH.VOZ,o);
UDH.vozTexto=(p,r,ej)=>{const o=UDH.VOZ[p.id];if(!o)return'';
  if(ej&&r===0&&o.ej&&ej.n[ej.cur]>0){const t=o.ej[ej.cur+'.'+ej.n[ej.cur]];if(t)return t}
  return(o.v&&o.v[r])||''};
UDH.vozPinta=(sec,t)=>{let on=true;try{on=localStorage.getItem(window.APP.pre+'voz')!=='0'}catch(e){}
  if(UDH.vozOn!=null)on=UDH.vozOn;
  let b=sec.querySelector('.voz');if(!b){b=document.createElement('aside');b.className='voz';sec.insertBefore(b,sec.querySelector('.pnav'));
    b.innerHTML='<p class="vk"><span>Explicación</span><button type="button" class="btn"></button></p><p class="vt" aria-live="polite"></p>'}
  b.hidden=!t;b.querySelector('.vt').textContent=t;
  const pon=(o,mini,abre)=>{sec.classList.toggle('conv',!!t&&o&&!mini);b.classList.toggle('off',!o||(mini&&!abre));b.classList.toggle('abre',!!abre);
    b.querySelector('button').textContent=!o||(mini&&!abre)?'Ver explicación':'Ocultar';UDH.vozMini=!!mini;
    b.querySelector('button').onclick=()=>{if(mini){pon(true,true,!abre);return}
      UDH.vozOn=!o;try{localStorage.setItem(window.APP.pre+'voz',o?'0':'1')}catch(e){}UDH.vozPinta(sec,t);dispatchEvent(new Event('resize'))}};
  pon(on,false,false);UDH.vozPlega=()=>pon(true,true,false)};
/* Tras ajustar el tamaño: si con el recuadro la letra queda por debajo de 0,75 o algo se sale por la derecha, el recuadro se pliega en esta página */
UDH.vozCabe=(sec,cuerpo,otra)=>{if(!sec||!sec.classList.contains('conv'))return;
  if(+cuerpo.style.getPropertyValue('--fit')<.75||cuerpo.scrollWidth>cuerpo.clientWidth+2||cuerpo.scrollHeight>cuerpo.clientHeight+2){UDH.vozPlega();otra()}};
UDH.bloque=o=>(SESIONES.push(o),o);UDH.PG={mapa:()=>pgMapa(),de:(a,b,c)=>pgDe(a,b,c),busca:n=>pgBusca(n)};UDH.apartado=(n,f)=>{UDH.AP[n]=f};UDH.tipo=d=>(EXT.push(d),d);UDH.deber=d=>(DEBERES.push(d),d);
UDH.plan=o=>Object.assign(REG,o);UDH.simulacro=o=>Object.assign(REG,o);UDH.acsVisores=l=>{REG.ACS_OK=l};
/* MODO PRUEBA (#test): funciones del docente en esta pestaña, con datos aparte (prefijo fpp-test:), reloj simulado y sin envíos al formulario.
   Se mantiene mientras la pestaña esté abierta; #notest lo quita. No toca el registro real ni el enlace del alumnado. */
let TEST=false;try{const hs=(location.hash||'').slice(1).toLowerCase();if(hs==='notest')sessionStorage.removeItem(APP.pre+'test');
  else{TEST=hs==='test'||sessionStorage.getItem(APP.pre+'test')==='1';if(TEST){sessionStorage.setItem(APP.pre+'test','1');if(!sessionStorage.getItem(APP.pre+'test-ini'))sessionStorage.setItem(APP.pre+'test-ini',String(Date.now()))}}}catch(e){}
const NS=TEST?APP.pre+'test:':'';
if(TEST){const RD=Date;let off=0;try{off=+sessionStorage.getItem(APP.pre+'test-off')||0}catch(e){}
  class TD extends RD{constructor(...a){if(a.length)super(...a);else super(RD.now()+off)}static now(){return RD.now()+off}}
  window.Date=TD;window.__testOff=x=>{off+=x;try{sessionStorage.setItem(APP.pre+'test-off',String(off))}catch(e){}}}

/* ================= 1. MOTOR MATEMÁTICO (no tocar al añadir sesiones) ================= */
const M={
  factor(n){const f=[];let p=2;while(n>1){if(p*p>n){f.push(n);break}if(n%p===0){f.push(p);n/=p}else p=p===2?3:p+2}return f},
  pows(f){const o=[];f.forEach(p=>{const l=o[o.length-1];if(l&&l[0]===p)l[1]++;else o.push([p,1])});return o},
  divisors(n){const d=[];for(let i=1;i<=n;i++)if(n%i===0)d.push(i);return d},
  gcd(a,b){while(b){[a,b]=[b,a%b]}return a},
  lcm(a,b){return a/M.gcd(a,b)*b},
  isPrime(n){return n>1&&M.factor(n).length===1},
  val(pw){return pw.reduce((s,[p,e])=>s*Math.pow(p,e),1)},
  mcdPows(pa,pb){const o=[];pa.forEach(([p,e])=>{const x=pb.find(y=>y[0]===p);if(x)o.push([p,Math.min(e,x[1])])});return o},
  mcmPows(pa,pb){const m=new Map();pa.concat(pb).forEach(([p,e])=>m.set(p,Math.max(e,m.get(p)||0)));return[...m.entries()].sort((x,y)=>x[0]-y[0])}
};
const nf=n=>n>=10000?String(n).replace(/\B(?=(\d{3})+$)/g,' '):String(n);
const prod=f=>f.join(' · ');
const pw=p=>p.length?p.map(([b,e])=>e>1?b+'<sup>'+e+'</sup>':b).join(' · '):'1';
const lista=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' y '+a[a.length-1];
const sob=r=>r===1?'sobra 1':'sobran '+r;
const digSum=n=>String(n).split('').reduce((s,c)=>s+ +c,0);
/* expresión + valor sin repetir cuando coinciden (p. ej. MCD = 2) */
const exprVal=p=>{const v=nf(M.val(p));return(p.length===0||(p.length===1&&p[0][1]===1))?v:pw(p)+' = '+v};

/* Fracción apilada: F(numerador, denominador, clase). Fc = con el color de cada término */
const F=(a,b,c)=>'<span class="fr'+(c?' '+c:'')+'"><span>'+a+'</span><span>'+b+'</span></span>';
const Fc=(a,b,c)=>'<span class="fr'+(c?' '+c:'')+'"><span class="ca">'+a+'</span><span class="cb">'+b+'</span></span>';
const dec=x=>String(x).replace('.',',');
const NUMS=['cero','un','dos','tres','cuatro','cinco','seis','siete','ocho','nueve','diez','once','doce','trece','catorce','quince','dieciséis','diecisiete','dieciocho','diecinueve','veinte'];
const PART=['','','medio','tercio','cuarto','quinto','sexto','séptimo','octavo','noveno','décimo','onceavo','doceavo'];
const leeFr=(n,d)=>NUMS[n]+' '+PART[d]+(n>1?'s':'');
/* Barras de fracción: num partes pintadas de den; sub = cada parte cortada en sub trozos (corte fino con línea discontinua) */
function bars(num,den,o){
  o=o||{};const k=o.sub||1,tot=den*k,nb=Math.max(1,Math.ceil(num/den)),W=900,H=o.h||(nb>3?32:56),G=12,on=o.fill===false?0:num*k;
  let s='<svg class="fbar" viewBox="0 0 '+(W+8)+' '+(nb*(H+G)-G+8)+'" role="img" aria-label="'+(o.parts===false?'Una barra entera':'Barra dividida en '+tot+' partes iguales, con '+on+' pintadas')+'">';
  for(let u=0;u<nb;u++){const y=4+u*(H+G);
    if(o.parts!==false){
      for(let j=0;j<tot;j++)if(u*tot+j<on)s+='<rect class="on" x="'+(4+j*W/tot)+'" y="'+y+'" width="'+W/tot+'" height="'+H+'"/>';
      for(let j=1;j<tot;j++)s+='<path class="'+(j%k===0?'m':'c')+'" d="M'+(4+j*W/tot)+' '+y+'v'+H+'"/>'}
    s+='<rect class="fr0" x="4" y="'+y+'" width="'+W+'" height="'+H+'"/>'}
  return s+'</svg>';
}
const fila=(svg,et)=>'<div class="fila">'+svg+'<span class="et frx">'+(et||'')+'</span></div>';
/* Pantalla «Medios y tercios en sextos» (2.3). st = pulsación 0..4: 0 originales · 1 cortes nuevos y huecos · 2 mcm y denominadores · 3 numerador de 1/2 · 4 numerador de 1/3.
   Las flechas se trazan después, midiendo los elementos (trazaSx). */
const sextos=st=>{
  const R=(c,a,b,sub,N)=>{const nu=st>=N[0],nf=st>=1?'<span class="eq">=</span>'+F('<span class="hu'+(nu?' lleno nu':'')+'" data-sx="n'+c+'">'+(nu?N[1]:'')+'</span>','<span class="hu'+(st>=2?' lleno dn':'')+'" data-sx="d'+c+'">'+(st>=2?6:'')+'</span>'):'';
    return'<div class="sxr"><div class="sxs" data-sx="s'+c+'" data-k="'+(st>=1?sub:1)+'" data-b="'+b+'" data-n="'+a+'">'+bars(a,b,{h:80,sub:st>=1?sub:1})+'</div><div class="sxe">'+F(a,b,'orig')+nf+'</div></div>'};
  return'<div class="sx" data-st="'+st+'">'+R('a',1,2,3,[3,3])+'<div class="sxm">'+(st>=2?'<span class="mcmL" data-sx="m">mcm(2, 3) = 6</span>':'')+'</div>'+R('b',1,3,2,[4,2])+'<svg class="sxsv" aria-hidden="true"></svg></div>'};
/* Pantalla «¿Está bien reducida?» (2.3). st = pulsación 0..4: 0 enunciado · 1 flechas del denominador · 2 flechas del numerador · 3 líneas rojas (≠) · 4 tachado y corrección */
const erres=(st,rows,fac)=>{rows=rows||[[5,4,180,36,45],[7,18,252,36,14]];fac=fac||[[9,36],[2,36]];
  const col=(k,a,b,n,d,gn)=>'<div class="erc">'+'<div class="ere">'+F('<span data-sx="on'+k+'">'+a+'</span>','<span data-sx="od'+k+'">'+b+'</span>','orig')+'<span class="eq'+(st>=3?' ne':'')+'" data-sx="eq'+k+'">'+(st>=3?'≠':'=')+'</span>'+F('<span data-sx="cn'+k+'">'+n+'</span>','<span data-sx="cd'+k+'">'+d+'</span>',st>=4?'tach':'')+(st>=4?'<span class="ergap"></span>'+F('<span data-sx="pn'+k+'">'+a+'</span>','<span data-sx="pd'+k+'">'+b+'</span>','orig')+'<span class="eq ok" data-sx="ge'+k+'">=</span>'+F('<span data-sx="qn'+k+'">'+gn+'</span>','<span data-sx="qd'+k+'">'+d+'</span>','good'):'')+'</div></div>';
  return'<div class="er'+(st>=4?' dos':'')+'" data-st="'+st+'" data-fac="'+fac.map(x=>x.join(',')).join(';')+'"><div class="erg">'+col(1,rows[0][0],rows[0][1],rows[0][2],rows[0][3],rows[0][4])+col(2,rows[1][0],rows[1][1],rows[1][2],rows[1][3],rows[1][4])+'</div><svg class="ersv" aria-hidden="true"></svg></div>'};
function trazaEr(){document.querySelectorAll('.er').forEach(er=>{
  const sv=er.querySelector('.ersv'),st=+er.dataset.st,W=er.offsetWidth,H=er.offsetHeight;if(!sv||!W||!H)return;
  sv.setAttribute('viewBox','0 0 '+W+' '+H);
  const q=id=>er.querySelector('[data-sx="'+id+'"]'),pos=el=>{let x=0,y=0,n=el;while(n&&n!==er){x+=n.offsetLeft;y+=n.offsetTop;n=n.offsetParent}return{x,y,w:el.offsetWidth,h:el.offsetHeight,cx:x+el.offsetWidth/2,cy:y+el.offsetHeight/2,r:x+el.offsetWidth,b:y+el.offsetHeight}};
  const id=++SXN,fs=parseFloat(getComputedStyle(er).fontSize)*.8,hd=fs*1.3;let ga='',gr='',gg='';
  const fac=er.dataset.fac.split(';').map(x=>x.split(',').map(Number));
  [1,2].forEach(k=>{if(!q('on'+k))return;const on=pos(q('on'+k)),od=pos(q('od'+k)),cn=pos(q('cn'+k)),cd=pos(q('cd'+k)),eq=pos(q('eq'+k)),rojo=st>=3;
    const yN=on.y-5,yD=od.b+5,ph=hd*1.5,ty=yN-ph*.75-fs*.35,by=yD+ph*.75+fs*1.05;
    if(st>=1)ga+='<path class="fl am" stroke-width="3" marker-end="url(#erA'+id+')" d="M'+od.cx+' '+yD+'C'+od.cx+' '+(yD+ph)+' '+cd.cx+' '+(yD+ph)+' '+cd.cx+' '+(yD+2)+'"/><text x="'+eq.cx+'" y="'+by+'" font-size="'+fs+'" style="fill:var(--b)">· '+fac[k-1][0]+'</text>';
    if(st>=2){const t='<path class="fl '+(rojo?'rj':'am')+'" stroke-width="3" marker-end="url(#er'+(rojo?'R':'A')+id+')" d="M'+on.cx+' '+yN+'C'+on.cx+' '+(yN-ph)+' '+cn.cx+' '+(yN-ph)+' '+cn.cx+' '+(yN-2)+'"/><text x="'+eq.cx+'" y="'+ty+'" font-size="'+fs+'" style="fill:var(--'+(rojo?'no':'b')+')">· '+fac[k-1][1]+'</text>';ga+=t}
    if(st>=3){gr+='<path class="fl rj" stroke-width="3.2" stroke-dasharray="7 6" d="M'+eq.cx+' '+(ty+fs*.4)+'V'+(eq.y-3)+'M'+eq.cx+' '+(eq.b+3)+'V'+(by-fs*1.1)+'"/>'}
    if(st>=4&&q('pn'+k)){const pn=pos(q('pn'+k)),pd=pos(q('pd'+k)),qn=pos(q('qn'+k)),qd=pos(q('qd'+k)),ge=pos(q('ge'+k)),f9=fac[k-1][0],yN2=pn.y-5,yD2=pd.b+5;
      gg+='<path class="fl vd" stroke-width="3.2" marker-end="url(#erV'+id+')" d="M'+pd.cx+' '+yD2+'C'+pd.cx+' '+(yD2+ph)+' '+qd.cx+' '+(yD2+ph)+' '+qd.cx+' '+(yD2+2)+'"/><text x="'+ge.cx+'" y="'+by+'" font-size="'+fs+'" style="fill:var(--ok)">· '+f9+'</text>'+
        '<path class="fl vd" stroke-width="3.2" marker-end="url(#erV'+id+')" d="M'+pn.cx+' '+yN2+'C'+pn.cx+' '+(yN2-ph)+' '+qn.cx+' '+(yN2-ph)+' '+qn.cx+' '+(yN2-2)+'"/><text x="'+ge.cx+'" y="'+ty+'" font-size="'+fs+'" style="fill:var(--ok)">· '+f9+'</text>'}
    if(st>=4){const f=q('cn'+k).closest('.fr'),pf=pos(f);gr+='<path class="fl rj" stroke-width="4.5" d="M'+(pf.x-5)+' '+(pf.y-3)+'L'+(pf.r+5)+' '+(pf.b+3)+'M'+(pf.x-5)+' '+(pf.b+3)+'L'+(pf.r+5)+' '+(pf.y-3)+'"/>'}});
  const mk=(c,v)=>'<marker id="er'+c+id+'" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M1 1L9 5L1 9z" style="fill:var(--'+v+')"/></marker>';
  sv.innerHTML='<defs>'+mk('A','b')+mk('R','no')+mk('V','ok')+'</defs><g class="'+(st>=4?'vj':'')+'">'+ga+'</g>'+(st>=3?'<g class="'+(st>=4?'vj':'')+'">'+gr.replace(/<path class="fl rj" stroke-width="4.5"[^>]*>/g,'')+'</g>':'')+(st>=4?gr.match(/<path class="fl rj" stroke-width="4.5"[^>]*>/g).join('')+gg:'')})}
let SXN=0;
function trazaSx(){trazaEr();document.querySelectorAll('.sx').forEach(sx=>{
  const sv=sx.querySelector('.sxsv'),st=+sx.dataset.st,W=sx.offsetWidth,H=sx.offsetHeight;if(!sv||!W||!H)return;
  sv.setAttribute('viewBox','0 0 '+W+' '+H);
  const q=id=>sx.querySelector('[data-sx="'+id+'"]'),pos=el=>{let x=0,y=0,n=el;while(n&&n!==sx){x+=n.offsetLeft;y+=n.offsetTop;n=n.offsetParent}return{x,y,w:el.offsetWidth,h:el.offsetHeight,cx:x+el.offsetWidth/2,cy:y+el.offsetHeight/2,r:x+el.offsetWidth,b:y+el.offsetHeight}};
  const id=++SXN;let g={2:'',3:'',4:''};
  const pt=(n,col,d)=>{g[n]+='<path class="fl '+col+'" stroke-width="'+(n===st?3.2:2.4)+'" marker-end="url(#sx'+col+id+')" d="'+d+'"/>'};
  const fl=(n,col,x1,y1,c1x,c1y,c2x,c2y,x2,y2)=>{g[n]+='<path class="fl '+col+'" stroke-width="'+(n===st?3.2:2.4)+'" marker-end="url(#sx'+col+id+')" d="M'+x1+' '+y1+'C'+c1x+' '+c1y+' '+c2x+' '+c2y+' '+x2+' '+y2+'"/>'};
  if(st>=1&&q('sa')&&q('sb')){
    const A=q('sa'),B=q('sb'),pa=pos(A),pb=pos(B),sc=pa.w/908,cx=(p,j)=>p.x+(4+j*900/6)*sc,top=p=>p.y+4*sc,bot=p=>p.y+84*sc;
    if(st>=2){const m=pos(q('m')),da=pos(q('da')),db=pos(q('db')),y0=m.y+m.h*.1,x0=m.r+4,xa=cx(pa,1),xb=cx(pb,1);
      fl(2,'am',xa,m.y-1,xa,m.y-14,xa,bot(pa)+16,xa,bot(pa)+3);
      fl(2,'am',xb,m.b+1,xb,m.b+14,xb,top(pb)-16,xb,top(pb)-3);
      const xr=db.r+40,rd=12;
      pt(2,'am','M'+x0+' '+y0+'H'+(da.cx-rd)+'Q'+da.cx+' '+y0+' '+da.cx+' '+(y0-rd)+'V'+(da.b+3));
      pt(2,'am','M'+x0+' '+y0+'H'+(xr-rd)+'Q'+xr+' '+y0+' '+xr+' '+(y0+rd)+'V'+(db.cy-rd)+'Q'+xr+' '+db.cy+' '+(xr-rd)+' '+db.cy+'H'+(db.r+3))}
    if(st>=3){const n=pos(q('na')),xs=pa.x+(4+3*150*.5)*sc;fl(3,'vd',xs,top(pa)-2,xs,top(pa)-46,n.cx,n.y-46,n.cx,n.y-3)}
    if(st>=4){const n=pos(q('nb')),xs=pb.x+(4+2*150*.8)*sc;fl(4,'vd',xs,top(pb)-2,xs,top(pb)-40,n.cx,n.y-40,n.cx,n.y-3)}}
  const mk=(c,v)=>'<marker id="sx'+c+id+'" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M1 1L9 5L1 9z" style="fill:var(--'+v+')"/></marker>';
  sv.innerHTML='<defs>'+mk('am','b')+mk('vd','ok')+'</defs>'+[2,3,4].map(n=>g[n]?'<g class="'+(n<st?'vj':'')+'">'+g[n]+'</g>':'').join('')})}
window.addEventListener('resize',()=>{trazaSx();trazaEr()});

/* ================= 2. COMPONENTES COMUNES ================= */
const $=(s,r)=>(r||document).querySelector(s);
let MODO='repaso', SEC=null, exTick=null, activo=null, NAV=null, hookPaso=null, AJUSTA=null;
addEventListener('resize',()=>{if(AJUSTA)AJUSTA()});
try{const m=localStorage.getItem(APP.pre+'modo');if(m==='clase'||m==='repaso')MODO=m}catch(e){}

/* Caja de explicación de cada paso. Cada paso declara su tipo t:
   'c' concepto   → ver · sig · nom · esc   (LO QUE VEMOS / LO QUE SIGNIFICA / SE LLAMA / SE ESCRIBE ASÍ)
   'p' procedimiento → que (la acción) · por (solo si hay una razón real)   (PASO n / POR QUÉ)
   'k' comprobación → que · por   (COMPROBAMOS)
   'x' casos → caso · ent   (¿QUÉ CASO ES? / ENTONCES)
   ojo (en cualquier tipo): el error que el propio paso invita a cometer.
   Sin t: formato antiguo «Qué hago / Por qué» (bloques aún sin migrar). */
function cajaHTML(s){
  const R=(l,t,c)=>t?'<b'+(c?' class="'+c+'"':'')+'>'+l+'</b><span'+(c?' class="'+c+'"':'')+'>'+t+'</span>':'';
  let h;
  if(s.t==='c')h=R('Miramos',s.ver)+R('Entonces',s.sig)+R('Se escribe así',s.esc)+(s.nom?R('Se llama','<strong class="nm">'+s.nom+'</strong>'):'');
  else if(s.t==='p')h=R('Qué hago','<span class="pn">'+(s.lab||'Paso '+s.n)+'.</span> <span class="acc">'+s.que+'</span>')+R('Por qué',s.por);
  else if(s.t==='k')h=R('Comprobamos','<span class="acc">'+s.que+'</span>')+R('Por qué',s.por);
  else if(s.t==='x')h=R('¿Qué caso es?',s.caso)+R('Entonces',s.ent);
  else h=R('Qué hago',s.que)+R('Por qué',s.por);
  return h+R('Ojo',s.ojo,'ojo');
}
/* Visor paso a paso: steps=[{t,…}], draw(work,i) pinta el estado completo del paso i */
function Player(host,steps,draw){
  let np=0;steps.forEach(s=>{if(s.t==='p'){if(s.rs)np=0;s.n=++np}});
  host.innerHTML='<div class="work"></div>'+
    '<div class="explain"></div>'+
    '<div class="bar"><span class="grp"><button type="button" class="btn" data-a="prev">◀ Anterior</button><button type="button" class="btn pri" data-a="next">Siguiente ▶</button></span>'+
    '<span class="prog" aria-live="polite"></span><button type="button" class="btn" data-a="reset">↺ Reiniciar</button></div>';
  const work=$('.work',host),box=$('.explain',host),prog=$('.prog',host);
  const bp=$('[data-a=prev]',host),bn=$('[data-a=next]',host),N=steps.length;let i=0;
  /* Bajo el dibujo (solo visible en modo Clase y en el guion): el término si el paso lo nombra; si no, «Paso n» o «Comprobamos» */
  function show(){draw(work,i);const st=steps[i],lab=st.nom||(st.t==='p'?(st.lab||'Paso '+st.n):st.t==='k'?'Comprobamos':'');
    if(lab)work.insertAdjacentHTML('beforeend','<p class="term'+(st.nom?'':' paso')+'">'+lab+'</p>');box.innerHTML=cajaHTML(st);
    prog.textContent=steps[0].t?(i+1)+' de '+N:'Paso '+(i+1)+' de '+N;bp.disabled=i===0;bn.disabled=i===N-1;if(hookPaso)hookPaso()}
  const api={next(){if(i<N-1){i++;show()}},prev(){if(i>0){i--;show()}},reset(){i=0;show()},
    atEnd:()=>i===N-1,atStart:()=>i===0,pos:()=>i,len:()=>N,toEnd(){i=N-1;show()},
    scan(cb){const hp=hookPaso;hookPaso=null;const keep=i;try{for(let k=0;k<N;k++){i=k;show();cb(k)}}finally{i=keep;show();hookPaso=hp}}};
  bp.onclick=api.prev;bn.onclick=api.next;$('[data-a=reset]',host).onclick=api.reset;
  activo=api;show();return api;
}
/* REGISTRO: solo en el navegador del aula marcado como del docente (se activa con el enlace #docente o en el Guion del docente). El alumnado no mide ni guarda nada. */
let REGISTRO=false;try{REGISTRO=localStorage.getItem(APP.pre+'docente')==='1'}catch(e){}
if(TEST){REGISTRO=true;MODO='clase'}
/* Enlace del docente: abrir la app con #docente (o ?docente) activa el registro en este navegador y lo deja guardado;
   #nodocente lo desactiva. El enlace del alumnado (sin nada al final) no cambia nada. */
(()=>{try{const hs=(location.hash||'').slice(1).toLowerCase(),qs=(location.search||'').toLowerCase();
  const on=hs==='docente'||/[?&]docente(=|&|$)/.test(qs),off=hs==='nodocente';
  if(on||off){REGISTRO=on;try{localStorage.setItem(APP.pre+'docente',on?'1':'0')}catch(e){}
    if(on){MODO='clase';try{localStorage.setItem(APP.pre+'modo','clase')}catch(e){}}
    if(hs==='docente'||hs==='nodocente'){try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}}}}catch(e){}})();
/* MODO ACS (alumnado con adaptación): botón «ACS» en la barra superior o enlace #acs (activa) / #noacs (desactiva). Se guarda en el dispositivo.
   #docente lo desactiva siempre (ordenador del aula); en modo prueba (#test) sí se puede activar. Con el modo activo, Examen abre la zona ACS,
   Deberes solo muestra los deberes marcados «acs:true», solo se ven los visores de ACS_OK y las palabras clave son tocables (salvo en Clase). */
let ACS=false;try{ACS=localStorage.getItem(NS+APP.pre+'acs-on')==='1'}catch(e){}
(()=>{try{const hs=(location.hash||'').slice(1).toLowerCase();
  if(hs==='acs'||hs==='noacs'){ACS=hs==='acs';try{localStorage.setItem(NS+APP.pre+'acs-on',ACS?'1':'0')}catch(e){}
    try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}}}catch(e){}})();
if(REGISTRO&&!TEST){ACS=false;try{localStorage.setItem(NS+APP.pre+'acs-on','0')}catch(e){}}
if(ACS&&MODO==='clase'){MODO='repaso';try{if(!TEST)localStorage.setItem(APP.pre+'modo','repaso')}catch(e){}}
const apAcs=s=>s.apartados.filter(a=>a[0]!=='cuaderno'&&(!ACS||REG.ACS_OK.includes(a[0])));
const AXH=(n,...a)=>{try{const m=window.ACSMOD;return m&&m[n]?m[n](...a):false}catch(e){return false}};
/* Temporizador de «Al cuaderno». Un único reloj para toda la app; vive fuera de las pantallas, así no se pierde al pulsar «Siguiente».
   Guarda la hora de fin (no resta segundos), de modo que no se retrasa. Mide el tiempo real en marcha y lo guarda en este dispositivo (clave fpp-crono). */
const TM=(()=>{
  let s=null,ctx=null,timer=null,ac=null,hook=null;
  const now=()=>Date.now();
  const lee=()=>LS.get(APP.pre+'crono',{}) ;
  const left=()=>!s?0:s.run?Math.max(0,s.end-now()):s.left;
  const real=()=>!s?0:s.acum+(s.run?now()-s.last:0);
  const fmt=ms=>{const t=Math.ceil(ms/1000),m=Math.floor(t/60),z=t%60;return m+':'+(z<10?'0':'')+z};
  function commit(){if(!s||!REGISTRO)return;const r=real(),d=r-s.com;if(d<=0)return;s.com=r;
    const o=lee(),x=o[s.key]||(o[s.key]={n:0,ms:0});x.ms+=d;const pr=!s.cnt;if(!s.cnt){x.n++;s.cnt=1}LS.set(APP.pre+'crono',o);if(hook)hook(s.key,d,pr)}
  function beep(){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();
    [0,.35,.7].forEach(t=>{const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=880;o.connect(g);g.connect(ac.destination);
      const T=ac.currentTime+t;g.gain.setValueAtTime(.0001,T);g.gain.exponentialRampToValueAtTime(.35,T+.02);g.gain.exponentialRampToValueAtTime(.0001,T+.25);o.start(T);o.stop(T+.3)})}catch(e){}}
  function corner(){let c=document.getElementById('tmr');if(!c){c=document.createElement('div');c.id='tmr';c.hidden=true;document.body.appendChild(c)}return c}
  const ctl=()=>'<button type="button" class="btn" data-tm="pp" aria-label="Pausa o reanudar"></button><button type="button" class="btn" data-tm="mas">+1 min</button><button type="button" class="btn" data-tm="rs">↺ Reiniciar</button>';
  function paint(){
    const L=left(),txt=s&&s.done?'Tiempo':fmt(L);
    document.querySelectorAll('.tm-t').forEach(e=>{e.textContent=txt;e.classList.toggle('fin',!!(s&&s.done))});
    document.querySelectorAll('[data-tm=pp]').forEach(b=>{b.textContent=s&&s.run?'⏸ Pausa':'▶ Seguir';b.disabled=!!(s&&s.done)});
  }
  function view(){
    const c=corner(),here=s&&ctx===s.key;
    document.querySelectorAll('.tmin').forEach(e=>{const k=e.dataset.key;
      e.innerHTML=s&&s.key===k?'<span class="tm-t big"></span>'+ctl()+'<button type="button" class="btn" data-tm="x" aria-label="Cerrar temporizador">✕</button>':
        '<button type="button" class="btn pri" data-tm="go" data-key="'+k+'" data-min="'+e.dataset.min+'">⏱ '+e.dataset.min+' min: pulsa para empezar</button>'});
    c.hidden=!s||here;
    if(!s||here)c.innerHTML='';
    if(s&&!here)c.innerHTML='<span class="tm-t"></span>'+ctl()+'<button type="button" class="btn" data-tm="x" aria-label="Cerrar temporizador">✕</button>';
    paint();
  }
  function tick(){if(!s)return;if(s.run&&s.end-now()<=0){s.acum+=s.end-s.last;s.last=s.end;s.run=false;s.left=0;s.done=1;commit();beep();view()}paint()}
  function stop(){commit();s=null;if(timer){clearInterval(timer);timer=null}view()}
  function act(a,el){
    if(a==='go'){if(s)commit();const m=+el.dataset.min;s={key:el.dataset.key,min:m,run:1,end:now()+m*60000,left:m*60000,acum:0,last:now(),com:0,cnt:0,done:0};
      try{ac=ac||new (window.AudioContext||window.webkitAudioContext)()}catch(e){}
      if(!timer)timer=setInterval(tick,250);view();return}
    if(!s)return;
    if(a==='pp'){if(s.done)return;if(s.run){s.acum+=now()-s.last;s.left=Math.max(0,s.end-now());s.run=0}else{s.end=now()+s.left;s.last=now();s.run=1}}
    else if(a==='mas'){if(s.done){s.done=0;s.run=1;s.end=now()+60000;s.last=now();s.left=60000}else if(s.run)s.end+=60000;else s.left+=60000}
    else if(a==='rs'){commit();s.acum=0;s.com=0;s.cnt=0;s.last=now();s.run=0;s.done=0;s.left=s.min*60000}
    else if(a==='x'){stop();return}
    paint();
  }
  document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-tm]');if(b){act(b.dataset.tm,b);b.blur()}});
  return{
    /* Pantalla visible con «Al cuaderno»: key o null */
    mira(k){ctx=k;view()},
    close:stop,
    onCommit(f){hook=f},
    html:(k,m)=>'<span class="tmin" data-key="'+k+'" data-min="'+m+'"></span>',
    stat:k=>{const x=lee()[k];return x&&x.n?{n:x.n,min:x.ms/x.n/60000}:null}
  };
})();

/* Registro de uso en clase. Solo funciona en el navegador marcado como del docente (fpp-docente = 1; se activa en el Guion del docente).
   Cada clase = un registro local (fpp-reg) por fecha_grupo: sigue aunque se cambie de bloque ese día. Claves: <bloque>_<id de pantalla>_<fase>.
   Cada ordenador guarda lo suyo (un ordenador por grupo es lo normal); cada uno envía sus clases.
   Se envía a mano al formulario de Google FORM_REG (una fila por clase). Si una clase ya enviada sigue, vuelve a quedar pendiente y se reenvía: vale la última fila de cada id.
   Formato del resumen: R3*id*grupo*bloques(+)*HHMM inicio*HHMM fin*nEnvío ~ F|bloque (B0, B1…)|epígrafe|pantalla|fases alcanzadas|s de copia (punto final) ~ bloque|epígrafe|pantalla|<fase>:<segundos>[!] ~ … ~ t|bloque|epígrafe|pantalla:<segundos>/<usos> ~ suma
   fases: e explicación · r respuestas · c copia · k comprobación · i interrupción · «!» = tramo de más de 15 min sin pulsar nada (dudoso).
   Páginas absolutas (20/11/2026), justo después de F: P|pág. inicio|pág. fin|pág. seguir|total|s en la pág. fin|bloque:ep:pantalla:tipo (fin)|bloque:ep:pantalla:tipo (seguir)
   Cuenta una página si se estuvo en ella al menos 5 s (sin interrupciones). tipo: pantalla · paso n/N (visor) · revelado n · copia · tras-copia. P|- = ninguna página llegó a 5 s. */
/* Formulario único de registro (Mt y FyQ). entry.668325703 = App (código de esta app) · entry.880561680 = resumen R3*, que la app añade al final. */
const FORM_REG=APP.formReg+APP.codReg+'&entry.880561680=';
/* Franjas de clase del centro (horario 26/27). El reloj de clase cuenta lo que falta para el final de la franja en curso. Cambiar aquí si cambia el timbre. */
const FRANJAS=APP.franjas;
/* En prueba: una sola franja de 50 min que empieza al entrar en el modo prueba */
if(TEST){try{const d=new Date(+sessionStorage.getItem(APP.pre+'test-ini')),e=new Date(d.getTime()+50*60000),z=x=>String(x).padStart(2,'0');
  FRANJAS.length=0;FRANJAS.push([d.getHours()+':'+z(d.getMinutes()),e.getHours()+':'+z(e.getMinutes())])}catch(_){}}
/* Epígrafe e identificador fijo de cada pantalla (para el registro y la temporización).
   ep: se toma de p.ep si existe; si no, del rótulo superior (kick): «Punto 2.1 · …» → 2.1 · «R4 · …» → R4 · «Bloque 1 · 2.2» → 2.2.
   «Antes de empezar…» y «Para terminar…» → '-' (general). Sin epígrafe en el rótulo → hereda el de la pantalla anterior.
   id: p.id si existe; si no, sale del título. Si se cambia el título de una pantalla ya dada en clase, poner id:'<id anterior>' para no romper el historial. */
const EPS={};
function infoPant(sid){if(EPS[sid])return EPS[sid];const s=SESIONES.find(x=>x.id===sid),ep=[],pid=[],vis={};let cur='-';
  (s?s.pantallas:[]).forEach(p=>{let e=p.ep||null,m;const k=String(p.kick||'');
    if(!e){if(/^(Antes de empezar|Para terminar)/.test(k))e='-';else if((m=/Punto\s+(\d+(?:\.\d+)*)/.exec(k)))e=m[1];else if((m=/\b(R\d+)\b/.exec(k)))e=m[1];else if((m=/·\s*(\d+(?:\.\d+)*)\s*$/.exec(k)))e=m[1]}
    if(!e)e=cur;else if(e!=='-')cur=e;ep.push(e);
    const b=String(p.id||p.titulo||'').replace(/<[^>]+>/g,'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,24)||'p';
    let q=b,n=2;while(vis[q])q=b+'-'+n++;vis[q]=1;pid.push(q)});
  return EPS[sid]={ep,pid}}
const RG=(()=>{
  const MAXT=15*60000,CAD=30000,FL={exp:'e',resp:'r',copia:'c',comp:'k',interr:'i'};
  let S=null,tr=null,timer=null,clk=null,cb=null,ult=null,ultCur=null,ultLoc=null,cerrada=false,pgT=null;const MINPG=5000;
  const hoy=()=>{const d=new Date(),z=x=>String(x).padStart(2,'0');return d.getFullYear()+'-'+z(d.getMonth()+1)+'-'+z(d.getDate())};
  const hm=ms=>{const d=new Date(ms),z=x=>String(x).padStart(2,'0');return z(d.getHours())+z(d.getMinutes())};
  const gid=g=>String(g||'sin').replace(/[^A-Za-z0-9]/g,'');
  const grupoGuardado=()=>{const o=LS.get(APP.pre+'grupo',null);return o&&o.g&&Date.now()-o.t<30*60000?o.g:null};
  const tocaG=()=>{if(S&&S.grupo)LS.set(APP.pre+'grupo',{g:S.grupo,t:Date.now()})};
  const mkId=s=>s.fecha+'_'+gid(s.grupo);
  const lee=()=>LS.get(APP.pre+'reg',{});
  const pend=d=>!d.envAt||d.mod>d.envAt;
  function paintE(){if(cb)cb()}
  function suma(a,b){Object.keys(b||{}).forEach(k=>{a[k]=(a[k]||0)+b[k]})}
  function cierra(){if(!tr)return;const ms=Date.now()-tr.t0,k=S.ses+'_'+(infoPant(S.ses).pid[tr.i]||('p'+tr.i))+'_'+tr.f;tr=null;if(ms<=0)return;
    S.ag[k]=(S.ag[k]||0)+ms;if(ms>MAXT)S.dud[k]=(S.dud[k]||0)+ms;S.sucio=1}
  function mueve(i,f){if(tr&&tr.i===i&&tr.f===f)return;cierra();tr={i,f,t0:Date.now()}}
  /* Página absoluta en curso: S.loc = «bloque|id pantalla|k» (k = pulsación dentro de la pantalla). Se guarda por localizador, no por número, para que un cambio de estructura no descuadre lo ya registrado */
  function cierraPg(){if(!pgT)return;const ms=Date.now()-pgT.t0,l=pgT.l;pgT=null;if(ms>0&&S){S.pg[l]=(S.pg[l]||0)+ms;S.sucio=1}}
  function abrePg(){if(S&&S.loc&&!S.int&&!document.hidden&&!pgT)pgT={l:S.loc,t0:Date.now()}}
  function carga(s){const ex=s.grupo?lee()[s.id]:null;
    if(ex){suma(s.ag,ex.ag);suma(s.dud,ex.dud);Object.keys(ex.tm||{}).forEach(k=>{const t=s.tm[k]||(s.tm[k]={ms:0,n:0});t.ms+=ex.tm[k].ms;t.n+=ex.tm[k].n});s.ini=Math.min(s.ini,ex.ini||s.ini);(ex.blq||[]).forEach(b=>{if(s.blq.indexOf(b)<0)s.blq.unshift(b)});suma(s.pg,ex.pg)}}
  function flush(){if(!S||!S.grupo||!S.sucio)return;S.sucio=0;const o=lee(),prev=o[S.id]||{};
    o[S.id]={v:3,id:S.id,fecha:S.fecha,grupo:S.grupo,blq:S.blq,ini:S.ini,fin:Date.now(),ag:S.ag,dud:S.dud,tm:S.tm,pg:S.pg,mod:Date.now(),envAt:prev.envAt||0,nEnv:prev.nEnv||0,rp:prev.rp||[],rps:prev.rps||[]};
    LS.set(APP.pre+'reg',o);tocaG();paintE()}
  function tick(){if(!S)return;if(tr&&!document.hidden){const{i,f}=tr;cierra();tr={i,f,t0:Date.now()}}if(pgT){cierraPg();abrePg()}flush()}
  function fin(){if(!S)return;cierra();cierraPg();flush()}
  document.addEventListener('visibilitychange',()=>{if(!S)return;if(document.hidden)fin();else{if(S.cur)mueve(S.cur.i,S.int?'interr':S.cur.f);abrePg()}});
  window.addEventListener('pagehide',fin);
  /* Clave de tiempo: <bloque>_<id pantalla>_<fase> · de tiempos del temporizador: <bloque>_<id pantalla> */
  const pk=k=>{const m=/^([^_]+)_(.+?)(?:_(exp|resp|copia|comp|interr))?$/.exec(k);if(!m)return null;const I=infoPant(m[1]),j=I.pid.indexOf(m[2]);
    return{b:m[1],pid:m[2],f:m[3],j,ep:j<0?'?':I.ep[j],bi:SESIONES.findIndex(x=>x.id===m[1])}};
  /* Código de bloque de la temporización (B0, B1…) sacado de la etiqueta «Bloque n · …»; si no la hay, el id interno */
  const bc=s=>{const x=SESIONES.find(z=>z.id===s),m=x&&/Bloque\s+(\d+)/.exec(x.etq||'');return m?'B'+m[1]:s};
  const ord=(a,b)=>{const x=pk(a),y=pk(b);return x.bi!==y.bi?x.bi-y.bi:x.j-y.j};
  /* Punto final: la pantalla más avanzada (orden del bloque) con al menos 10 s de trabajo; qué fases tuvo y cuánto se copió */
  function frontera(d){const T={};Object.keys(d.ag).forEach(k=>{const m=pk(k);if(!m||!m.f||m.f==='interr'||m.j<0)return;const z=m.b+'_'+m.pid;(T[z]||(T[z]={m,ms:0,f:{}})).ms+=d.ag[k];T[z].f[m.f]=(T[z].f[m.f]||0)+d.ag[k]});
    const c=Object.values(T).filter(x=>x.ms>=10000).sort((a,b)=>a.m.bi!==b.m.bi?a.m.bi-b.m.bi:a.m.j-b.m.j).pop();
    return c?{b:c.m.b,ep:c.m.ep,pid:c.m.pid,fases:['exp','resp','copia','comp'].filter(f=>(c.f[f]||0)>=2000).map(f=>FL[f]).join(''),copia:Math.round((c.f.copia||0)/1000)}:null}
  /* Qué es la pulsación k de la pantalla j: mismo orden que el modo Clase (pasos del visor → revelados → copia → después de copiar) */
  function tipoPg(ses,p,k){const L=pgLen(ses,p);if(k<L)return p.visor?'paso '+(k+1)+'/'+L:'pantalla';k-=L;const nr=p.rev?p.rev.length:0;if(k<nr)return'revelado '+(k+1);k-=nr;return p.cuad&&k===0?'copia':'tras-copia'}
  function descPg(n){const t=pgBusca(n);if(!t)return'-';const s=SESIONES.find(x=>x.id===t.sid),I=infoPant(t.sid);return[bc(t.sid),I.ep[t.j],I.pid[t.j],tipoPg(s,s.pantallas[t.j],t.k)].join(':')}
  /* Páginas absolutas de una clase: primera y última con al menos 5 s, y la siguiente a la última (por donde seguir) */
  function pagina(d){if(!d||!d.pg)return null;let ini=0,fin=0,sFin=0;
    Object.keys(d.pg).forEach(l=>{if(d.pg[l]<MINPG)return;const q=l.split('|'),j=infoPant(q[0]).pid.indexOf(q[1]);if(j<0)return;const n=pgDe(q[0],j,+q[2]);if(!n)return;
      if(!ini||n<ini)ini=n;if(n>fin){fin=n;sFin=d.pg[l]}});
    if(!fin)return null;const tot=pgMapa().tot,seg=Math.min(fin+1,tot);
    return{ini,fin,seg,tot,sFin:Math.round(sFin/1000),dFin:descPg(fin),dSeg:descPg(seg)}}
  function texto(d){const sg=ms=>Math.round(ms/1000);
    const fil=Object.keys(d.ag).filter(k=>d.ag[k]>=1000&&pk(k)&&pk(k).f).sort(ord).map(k=>{const m=pk(k);return[bc(m.b),m.ep,m.pid,FL[m.f]+':'+sg(d.ag[k])+(d.dud&&d.dud[k]?'!':'')].join('|')});
    const tms=Object.keys(d.tm||{}).filter(pk).sort(ord).map(k=>{const m=pk(k);return['t',bc(m.b),m.ep,m.pid+':'+sg(d.tm[k].ms)+'/'+d.tm[k].n].join('|')});
    const fr=frontera(d),pa=pagina(d);
    const s=[['R3',d.id,d.grupo,(d.blq||[]).map(bc).join('+'),hm(d.ini),hm(d.fin),'n'+((d.nEnv||0)+1)].join('*'),'F|'+(fr?[bc(fr.b),fr.ep,fr.pid,fr.fases,fr.copia].join('|'):'-'),'P|'+(pa?[pa.ini,pa.fin,pa.seg,pa.tot,pa.sFin,pa.dFin,pa.dSeg].join('|'):'-')].concat(fil,tms,(d.rp||[]).map(r=>['p',r.ep,r.tp,r.c,(r.n||[]).join('/'),r.pr,r.s,(r.o||[]).join(',')].concat(r.pv!=null?[r.pv,r.rx||0]:[]).join('|')),(d.rps||[]).map(x=>['pq',x.pb,x.t,x.rx,x.sk,x.n].concat(x.d!=null?[x.d]:[]).join('|'))).join('~');
    return s+'~'+DEB.sum(s)}
  return{
    set cb(f){cb=f;paintE()},
    begin(ses){this.stop();cerrada=false;ult=ses;if(!REGISTRO)return;S={fecha:hoy(),grupo:grupoGuardado(),ses,blq:[ses],ini:Date.now(),ag:{},dud:{},tm:{},pg:{},loc:null,cur:null,int:0,sucio:0};S.id=mkId(S);carga(S);timer=setInterval(tick,CAD);clk=setInterval(paintE,10000);paintE()},
    stop(){if(!S)return;fin();clearInterval(timer);clearInterval(clk);timer=null;clk=null;S=null;tr=null;pgT=null;paintE()},
    fase(i,f){if(!S)return;S.cur={i,f};if(!S.int)mueve(i,f)},
    inter(on){if(!S||!S.cur)return;S.int=on?1:0;mueve(S.cur.i,on?'interr':S.cur.f);cierraPg();abrePg()},
    /* Página absoluta mostrada (la llama prog() en cada pulsación) */
    pag(sid,j,k){if(!S)return;const l=sid+'|'+(infoPant(sid).pid[j]||('p'+j))+'|'+k;if(S.loc===l)return;cierraPg();S.loc=l;abrePg()},
    pagina,
    /* Última clase registrada del grupo con páginas (incluida la de hoy): dónde acabó y por dónde seguir */
    ultimaPg(g){if(S&&S.grupo===g&&pgT){cierraPg();abrePg();flush()}const L=Object.values(lee()).filter(d=>d&&d.grupo===g&&d.pg).sort((a,b)=>(b.fin||0)-(a.fin||0));
      for(const d of L){const p=pagina(d);if(p)return Object.assign({fecha:d.fecha,hoy:d.fecha===hoy()},p)}return null},
    enInter:()=>!!(S&&S.int),
    grupo:()=>S?S.grupo:null,
    setGrupo(g){if(!S&&ult&&REGISTRO){this.begin(ult);if(ultCur){S.cur=ultCur;mueve(ultCur.i,ultCur.f)}if(ultLoc){S.loc=ultLoc;abrePg()}}if(!S||S.grupo===g){paintE();return}const cur=S.cur,it=S.int,loc=S.loc;
      if(!S.grupo){S.grupo=g;S.id=mkId(S);cierraPg();S.pg={};carga(S);abrePg()}
      else{const ses=S.ses;this.stop();this.begin(ses);S.grupo=g;S.id=mkId(S);S.ag={};S.dud={};S.tm={};S.pg={};carga(S);if(cur){S.cur=cur;S.int=it;mueve(cur.i,it?'interr':cur.f)}if(loc){S.loc=loc;abrePg()}}
      S.sucio=1;flush()},
    tm(key,d,primera){if(!S)return;const q=String(key).split('-'),k=q[0]+'_'+(infoPant(q[0]).pid[+q[1]]||('p'+q[1])),t=S.tm[k]||(S.tm[k]={ms:0,n:0});t.ms+=d;if(primera)t.n++;S.sucio=1},
    actual:()=>S?S.id:null,
    /* ms de la pantalla i en las fases fs dentro de la clase en curso (incluye el tramo abierto) */
    msPant(i,fs){if(!S)return 0;const pid=infoPant(S.ses).pid[i];let t=0;fs.forEach(f=>{t+=S.ag[S.ses+'_'+pid+'_'+f]||0});if(tr&&tr.i===i&&fs.indexOf(tr.f)>=0)t+=Date.now()-tr.t0;return t},
    /* Reloj de clase: hora actual y minutos que faltan para el final de la franja en curso (null fuera de franja) */
    reloj(){if(!S||!S.grupo)return null;const d=new Date(),z=x=>String(x).padStart(2,'0'),ahora=d.getHours()*60+d.getMinutes()+d.getSeconds()/60,mm=t=>{const a=t.split(':');return +a[0]*60+ +a[1]};
      const f=FRANJAS.find(x=>ahora>=mm(x[0])&&ahora<mm(x[1]));return{hora:d.getHours()+':'+z(d.getMinutes()),quedan:f?Math.ceil(mm(f[1])-ahora):null,fin:f?f[1]:null}},
    cerrada:()=>cerrada,
    /* Cierra el registro de la clase en curso (al enviarla): deja de contar hasta que se vuelva a pulsar un grupo */
    terminar(){if(!S)return;ultCur=S.cur;ultLoc=S.loc;this.stop();cerrada=true;paintE()},
    pendientes(){if(S&&tr){const{i,f}=tr;cierra();tr={i,f,t0:Date.now()}}flush();return Object.values(lee()).filter(pend).sort((a,b)=>a.ini-b.ini)},
    enviadas:()=>Object.values(lee()).filter(d=>!pend(d)).length,
    texto,frontera,
    enlace:d=>FORM_REG&&!TEST?FORM_REG+encodeURIComponent(texto(d)):'',
    marcaEnviado(id){const o=lee();if(!o[id])return;o[id].envAt=Date.now();o[id].nEnv=(o[id].nEnv||0)+1;LS.set(APP.pre+'reg',o);paintE()},
    async todos(){return{fuente:'local',docs:Object.values(lee())}}
  };
})();
TM.onCommit((k,d,p)=>RG.tm(k,d,p));
const gidQ=g=>String(g).replace(/[^A-Za-z0-9]/g,'');
function quedaGet(g){const l=LS.get(APP.pre+'q-'+gidQ(g),null),x=REG.QUEDA.g[g];return l&&(!x||l.t>=x.t)?l:(x||null)}
const PROG=(()=>{
  const K=15;let fac=null;
  const tipo=p=>p.visor?'v':/^Ahora vosotros/.test(p.kick||'')?'p':'f';
  const hoy=()=>{const d=new Date(),z=x=>String(x).padStart(2,'0');return d.getFullYear()+'-'+z(d.getMonth()+1)+'-'+z(d.getDate())};
  const fF=s=>s.split('-').reverse().slice(0,2).join('/');
  function factores(){if(fac)return fac;const f=Object.assign({},REG.CAL.f),sr={v:0,f:0,p:0,c:0},se={v:0,f:0,p:0,c:0};
    try{Object.values(LS.get(APP.pre+'reg',{})).forEach(d=>{if(!d||!d.ag||!(d.fecha>REG.CAL.act))return;const fr=RG.frontera(d),T={};
      Object.keys(d.ag).forEach(k=>{const m=/^([^_]+)_(.+?)_(exp|resp|copia|comp|interr)$/.exec(k);if(!m)return;const z=m[1]+'|'+m[2];(T[z]||(T[z]={}))[m[3]]=(T[z][m[3]]||0)+d.ag[k]});
      Object.keys(T).forEach(z=>{const q=z.split('|'),sid=q[0],pid=q[1];if(fr&&fr.b===sid&&fr.pid===pid)return;const t=T[z];if(t.interr)return;
        const S=SESIONES.find(x=>x.id===sid);if(!S)return;const j=infoPant(sid).pid.indexOf(pid);if(j<0)return;const p=S.pantallas[j];
        const nc=((t.exp||0)+(t.resp||0)+(t.comp||0))/60000,c=(t.copia||0)/60000;
        if(p.min&&nc>0.2){const y=tipo(p);sr[y]+=nc;se[y]+=p.min}
        if(p.cuad&&p.cmin&&c>1){sr.c+=c;se.c+=p.cmin}})})}catch(e){}
    Object.keys(f).forEach(y=>{if(se[y])f[y]=(sr[y]+K*REG.CAL.f[y])/(se[y]+K)});
    return fac=f}
  function est(sid,j){const S=SESIONES.find(x=>x.id===sid),p=S.pantallas[j],R=REG.CAL.real[sid+'|'+infoPant(sid).pid[j]]||{},f=factores();
    const nc=R.e!=null?R.e:Math.max(0.4,(p.min||0.5)*f[tipo(p)]),c=p.cuad?(R.c!=null?R.c:(p.cmin||3)*f.c):0;
    return{nc,c,t:tipo(p),tot:nc+c,med:R.e!=null}}
  function objetivo(sid,g){const man=LS.get(APP.pre+'obj-'+hoy()+'_'+g,null);let o=null,src='';
    if(man&&man.ses===sid){o=man;src='fijado a mano hoy'}
    else{const D=(REG.PLAN.dias||{})[g]||{};let f=hoy(),d=D[f];
      if(!d&&TEST){f=Object.keys(D).sort().find(x=>x>=hoy())||Object.keys(D).sort().pop();d=f?D[f]:null}
      if(d&&d.ses===sid){o=d;src='plan del '+fF(REG.PLAN.act)+(f!==hoy()?', prueba con el día '+fF(f):'')}}
    if(!o)return null;const I=infoPant(sid),j=o.hasta?I.pid.indexOf(o.hasta):o.ep?I.ep.lastIndexOf(o.ep):-1;return j<0?null:{j,src}}
  function minsTimbre(){const d=new Date(),a=d.getHours()*60+d.getMinutes()+d.getSeconds()/60,mm=t=>{const x=t.split(':');return +x[0]*60+ +x[1]};
    const f=FRANJAS.find(x=>a>=mm(x[0])&&a<mm(x[1]));return f?mm(f[1])-a:null}
  return{est,objetivo,minsTimbre,factores,hoy,tipo,reset(){fac=null}};
})();

document.addEventListener('keydown',e=>{
  const nv=NAV||activo;if(!nv||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;
  if(e.key==='ArrowRight'||e.key==='PageDown'){e.preventDefault();nv.next()}
  if(e.key==='ArrowLeft'||e.key==='PageUp'){e.preventDefault();nv.prev()}
  if(e.key==='ArrowDown'&&nv.pasoN){e.preventDefault();nv.pasoN()}
  if(e.key==='ArrowUp'&&nv.pasoP){e.preventDefault();nv.pasoP()}
});

/* Controles de números: campos + ejemplos preparados */
function Controls(host,id,fields,presets,onChange,fmt){
  host.innerHTML='<form class="ctl" novalidate>'+fields.map((f,k)=>
    '<label>'+f.label+'<input id="'+id+'-n'+k+'" type="number" inputmode="numeric" min="'+f.min+'" max="'+f.max+'" value="'+f.val+'"></label>').join('')+
    '<button class="btn pri" type="submit">Usar '+(fields.length>1?'estos números':'este número')+'</button>'+
    '<span class="presets">Ejemplos: '+presets.map((p,k)=>'<button type="button" class="btn" data-p="'+k+'">'+(fmt?fmt(p):[].concat(p).join(' y '))+'</button>').join('')+'</span>'+
    '<p class="err" hidden></p></form>';
  const form=$('form',host),err=$('.err',host),ins=[...host.querySelectorAll('input')];
  form.addEventListener('submit',e=>{e.preventDefault();const v=[];
    for(let k=0;k<ins.length;k++){const x=Number(ins[k].value),f=fields[k];
      if(!Number.isInteger(x)||x<f.min||x>f.max){err.textContent='Escribe un número entero entre '+f.min+' y '+f.max+'.';err.hidden=false;return}v.push(x)}
    err.hidden=true;ins.forEach(x=>x.blur());onChange(v)});
  host.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{const p=[].concat(presets[+b.dataset.p]);
    p.forEach((x,k)=>ins[k].value=x);err.hidden=true;onChange(p)});
}
function shell(host){host.innerHTML='<div class="stack"><div class="c"></div><div class="p stack"></div></div>';return[$('.c',host),$('.p',host)]}

/* Escalera de factorización. hechas = divisiones ya mostradas */
function ladder(n,hechas,cls){
  const f=M.factor(n);let q=n,h='<table class="ladder">';
  for(let k=0;k<=Math.min(hechas,f.length);k++){
    const done=k<hechas&&k<f.length;
    h+='<tr class="'+(k===hechas-1||(k===hechas&&hechas>0)?'act':'')+'"><td class="q '+(cls||'')+'">'+nf(q)+'</td><td class="p">'+(done?f[k]:'')+'</td></tr>';
    if(done)q/=f[k];
  }
  return h+'</table>';
}

/* ================= 3. APARTADOS (uno por función; se reutilizan entre sesiones) ================= */
const AP={};

AP.multiplos=function(host){
  const[c,p]=shell(host);
  function go(n){
    const steps=[
      {t:'c',ver:'El número '+n+' y una fila vacía donde iremos escribiendo.',sig:'Los números que salen al multiplicar '+n+' por 1, 2, 3… son sus múltiplos.',nom:'Múltiplos de '+n},
      {t:'p',que:'Multiplicamos '+n+' · 1 = '+n+'.',por:'El primer múltiplo de '+n+' es el propio '+n+'.'},
      {t:'p',que:'Multiplicamos '+n+' · 2 = '+2*n+'.',por:'Cada múltiplo es '+n+' más que el anterior: '+n+' + '+n+' = '+2*n+'.'},
      {t:'p',que:'Multiplicamos '+n+' · 3 = '+3*n+'.',por:'Otra vez sumamos '+n+': '+2*n+' + '+n+' = '+3*n+'.'},
      {t:'p',que:'Seguimos multiplicando por 4, 5, 6… hasta 10.',por:'Cada resultado sale de sumar '+n+' al anterior. Es la tabla del '+n+'.'},
      {t:'c',ver:'La fila termina con puntos suspensivos.',sig:'Los múltiplos no se acaban nunca: siempre podemos multiplicar por un número más.'},
      {t:'k',que:'¿Es un número múltiplo de '+n+'? Lo dividimos entre '+n+'.',por:'Si la división es exacta, es múltiplo. Si sobra algo, no lo es.'}
    ];
    const rev=[0,1,2,3,10,10,10];
    Player(p,steps,(w,i)=>{
      let h='<div class="scroll"><table class="t"><tr><th class="l">'+n+' ·</th>';
      for(let k=1;k<=10;k++)h+='<th>'+k+'</th>';h+='<th>…</th></tr><tr><th class="l">Múltiplos de '+n+'</th>';
      for(let k=1;k<=10;k++)h+='<td class="'+((i<4&&k===rev[i])||(i===4&&k>3)?'new':'')+'">'+(k<=rev[i]?n*k:'')+'</td>';
      h+='<td class="'+(i===5?'new':'')+'">'+(i>=5?'…':'')+'</td></tr></table></div>';
      if(i===6){const si=n*7,no=n*7+Math.max(1,Math.floor(n/2));
        h+='<p class="big cok">'+si+' : '+n+' = 7, exacta. '+si+' es múltiplo de '+n+'.</p>'+
           '<p class="big cno">'+no+' : '+n+' = 7 y '+sob(no-si)+'. '+no+' no es múltiplo de '+n+'.</p>'}
      w.innerHTML=h});
  }
  Controls(c,'mul',[{label:'Número',min:2,max:50,val:12}],[12,18,7,25],v=>go(v[0]));go(12);
};

AP.divisores=function(host){
  const[c,p]=shell(host);
  function go(n){
    const lim=Math.floor(Math.sqrt(n)),tr=[];
    const steps=[{t:'c',ver:'El número '+n+' y una tabla vacía donde iremos probando.',sig:'Un número que divide a '+n+' de forma exacta, sin que sobre nada, es un divisor de '+n+'.',nom:'Divisores de '+n}];
    for(let d=1;d<=lim;d++){const q=Math.floor(n/d),r=n%d;tr.push({d,q,r});
      if(r===0)steps.push({t:'p',que:'Probamos con '+d+': '+n+' : '+d+' = '+q+', exacta.',
        por:d===q?d+' es divisor. Aquí la pareja es el mismo número: '+d+' · '+d+' = '+n+'.':'Salen dos divisores a la vez, '+d+' y '+q+', porque '+d+' · '+q+' = '+n+'.'});
      else steps.push({t:'p',que:'Probamos con '+d+': '+n+' : '+d+' = '+q+' y '+sob(r)+'.',por:'La división no es exacta: '+d+' no es divisor de '+n+'.'})}
    const nx=lim+1,ds=M.divisors(n);
    steps.push({t:'p',que:'Paramos de probar.',por:nx+' · '+nx+' = '+nx*nx+' ya pasa de '+n+': las parejas que quedan ya las tenemos apuntadas.'});
    steps.push({t:'c',ver:'Los divisores, ordenados de menor a mayor: '+ds.join(', ')+'.',sig:'Los divisores sí se acaban: el más pequeño siempre es 1 y el más grande es el propio número.',ojo:'No olvidamos el 1 ni el propio '+n+': siempre son divisores.'});
    if(ds.length===2)steps.push({t:'c',ver:n+' solo tiene dos divisores: 1 y '+n+'.',sig:'Un número con solo dos divisores no se puede romper en una multiplicación de números más pequeños.',nom:'Número primo'});
    Player(p,steps,(w,i)=>{
      let h='<div class="scroll"><table class="t"><tr><th>Pruebo con</th><th>División</th><th>¿Exacta?</th><th>Divisores que salen</th></tr>';
      tr.forEach((t,k)=>{if(k>=i)return;const act=k===i-1;
        h+='<tr class="'+(t.r?'fail':'')+'"><td class="'+(act?'new':'')+'">'+t.d+'</td><td>'+n+' : '+t.d+' = '+t.q+(t.r?' ('+sob(t.r)+')':'')+'</td><td class="'+(t.r?'no':'ok')+'">'+(t.r?'No':'Sí')+'</td><td>'+
          (t.r?'':'<span class="chip ok">'+t.d+'</span>'+(t.d!==t.q?'<span class="chip ok">'+t.q+'</span>':''))+'</td></tr>'});
      h+='</table></div>';
      if(i>=tr.length+2)h+='<p class="big">Divisores de '+n+': '+ds.map(d=>'<span class="chip ok">'+d+'</span>').join('')+'</p>';
      w.innerHTML=h});
  }
  Controls(c,'div',[{label:'Número',min:2,max:100,val:12}],[12,18,36,13],v=>go(v[0]));go(12);
};

/* Texto del «por qué» de cada división de la escalera */
function razon(q,p,lastP,usado){
  if(q===p)return q+' es primo: solo se puede dividir entre 1 y entre él mismo.';
  const d=q%10,s=digSum(q),out=[],skip=[];
  for(let r=lastP;r<p;r++)if(M.isPrime(r))skip.push(r);
  const sk=skip.filter(r=>q%r!==0);
  if(sk.length>3)out.push(q+' no se puede dividir entre '+lista(sk)+'.');
  else sk.forEach(r=>{
    if(r===2)out.push(q+(q<10?' es impar':' acaba en '+d+', cifra impar')+': no se puede dividir entre 2.');
    else if(r===3)out.push((q<10?q+' no está en la tabla del 3':'Las cifras de '+q+' suman '+s+', que no es múltiplo de 3')+': no se puede dividir entre 3.');
    else if(r===5)out.push(q+' no acaba en 0 ni en 5: no se puede dividir entre 5.');
    else out.push(q+' : '+r+' no es exacta.')});
  if(p===2)out.push(q+(q<10?' es par':' acaba en '+d+', cifra par')+': se puede dividir entre 2.');
  else if(p===3)out.push((q<10?q+' está en la tabla del 3':'Las cifras de '+q+' suman '+s+', múltiplo de 3')+': se puede dividir entre 3.');
  else if(p===5)out.push(q+' acaba en '+d+': se puede dividir entre 5.');
  else out.push(p===lastP&&usado?q+' todavía se puede dividir entre '+p+'.':'Probamos con el siguiente primo, '+p+': '+q+' : '+p+' es exacta.');
  return out.join(' ');
}

AP.factorizar=function(host){
  const[c,p]=shell(host);
  function go(n){
    const f=M.factor(n),P=M.pows(f),rep=P.some(x=>x[1]>1);
    const steps=[{t:'c',ver:'El número '+nf(n)+' y una escalera vacía a su lado.',sig:'Factorizar '+nf(n)+' es escribirlo como un producto de números primos (2, 3, 5, 7, 11, 13…).',nom:'Factorizar'}];
    let q=n,last=2,usado=false;
    f.forEach((pr,j)=>{if(pr!==last)usado=false;
      steps.push({t:'p',que:'Dividimos '+nf(q)+' entre '+pr+': '+nf(q)+' : '+pr+' = '+nf(q/pr)+'.',por:razon(q,pr,last,usado),
        ojo:j===0&&f.length>1?'Solo dividimos entre primos, y siempre entre el más pequeño que se pueda (en 6, el 2 antes que el 3). No vale dividir entre 4 ni entre 6.':undefined});q/=pr;last=pr;usado=true});
    const iFin=steps.length;
    steps.push({t:'p',que:'Llegamos a 1: terminamos.',por:'Ya no queda nada por dividir.'});
    steps.push(f.length===1?{t:'c',ver:nf(n)+' solo se divide entre 1 y entre sí mismo.',sig:'Ya está factorizado: no se puede descomponer más.',nom:'Número primo'}:
      {t:'p',que:'Escribimos '+nf(n)+' como producto de los primos de la derecha: '+nf(n)+' = '+prod(f)+'.',por:'Los factores primos son la columna derecha de la escalera.'});
    if(rep){const r=P.find(x=>x[1]>1);
      steps.push({t:'p',que:'Agrupamos los factores repetidos en potencias: '+nf(n)+' = '+pw(P)+'.',por:'El '+r[0]+' aparece '+r[1]+' veces: '+Array(r[1]).fill(r[0]).join(' · ')+' = '+r[0]+'<sup>'+r[1]+'</sup>. El exponente dice cuántas veces aparece el factor.',
        ojo:'El exponente cuenta repeticiones, no multiplica: '+(r[0]*r[1]===Math.pow(r[0],r[1])?'2<sup>3</sup> = 2 · 2 · 2 = 8, no 2 · 3 = 6.':r[0]+'<sup>'+r[1]+'</sup> = '+Array(r[1]).fill(r[0]).join(' · ')+' = '+Math.pow(r[0],r[1])+', no '+r[0]+' · '+r[1]+' = '+r[0]*r[1]+'.')})}
    if(f.length>1)steps.push({t:'k',que:prod(f)+' = '+nf(n)+'.',por:'Si el producto da el número de partida, la factorización está bien.'});
    Player(p,steps,(w,i)=>{
      let h=ladder(n,Math.min(i,f.length));
      if(i>=1&&i<=f.length){let qq=n;for(let j=0;j<i-1;j++)qq/=f[j];h+='<p class="calc"><span class="chip a">'+nf(qq)+' : '+f[i-1]+' = '+nf(qq/f[i-1])+'</span></p>'}
      if(i>iFin&&f.length>1)h+='<p class="res">'+nf(n)+' = '+prod(f)+'</p>';
      if(i>iFin&&f.length===1)h+='<p class="res ok">'+nf(n)+' es primo</p>';
      if(rep&&i>iFin+1)h+='<p class="res ok">'+nf(n)+' = '+pw(P)+'</p>';
      w.innerHTML=h});
  }
  Controls(c,'fac',[{label:'Número',min:2,max:2000,val:60}],[12,18,60,90,360,97],v=>go(v[0]));go(60);
};

/* Recta con saltos para el mcm */
function recta(a,b,L,i){
  const m=M.lcm(a,b),X=v=>40+920*v/L,W=920*a/L,Wb=920*b/L,ha=Math.min(45,W/2.2),hb=Math.min(45,Wb/2.2);
  let s='<svg class="recta" viewBox="0 0 1000 270" role="img" aria-label="Recta numérica con saltos de '+a+' y de '+b+'">';
  if(i>=3)for(let v=m;v<=L;v+=m)s+='<path class="col" d="M'+X(v)+' 44V250"/>';
  s+='<path class="eje" d="M30 150H970"/><path class="eje" d="M40 142V158"/><text x="22" y="157" style="font-size:16px">0</text>';
  if(i>=1)for(let v=a;v<=L;v+=a){const x0=X(v-a),x1=X(v),c=i>=3&&v%m===0;
    s+='<path class="ja" d="M'+x0+' 106Q'+(x0+x1)/2+' '+(106-2*ha)+' '+x1+' 106"/><text class="'+(c?'tok':'ta')+'" x="'+x1+'" y="131">'+v+'</text><path class="eje" d="M'+x1+' 144V156"/>'}
  if(i>=2)for(let v=b;v<=L;v+=b){const x0=X(v-b),x1=X(v),c=i>=3&&v%m===0;
    s+='<path class="jb" d="M'+x0+' 196Q'+(x0+x1)/2+' '+(196+2*hb)+' '+x1+' 196"/><text class="'+(c?'tok':'tb')+'" x="'+x1+'" y="186">'+v+'</text><path class="eje" d="M'+x1+' 144V156"/>'}
  if(i>=3)for(let v=m;v<=L;v+=m)s+='<circle class="pt" cx="'+X(v)+'" cy="150" r="7"/>';
  if(i>=4)s+='<circle class="ring" cx="'+X(m)+'" cy="150" r="12"/><text class="tok" x="'+X(m)+'" y="34">mcm = '+m+'</text>';
  return s+'</svg>';
}

AP.listas=function(host,ses,opt){
  opt=opt||{};host.innerHTML='<div class="stack"><div class="c"></div><span class="seg2 presets"'+(opt.k?' hidden':'')+'><button type="button" class="btn" data-k="mcm">mcm</button><button type="button" class="btn" data-k="MCD">MCD</button></span><div class="p stack"></div></div>';
  const c=$('.c',host),p=$('.p',host);let a=12,b=18,k=opt.k||'mcm';
  function go(){
    host.querySelectorAll('[data-k]').forEach(x=>x.classList.toggle('pri',x.dataset.k===k));
    const A='<span class="ca"><b>'+a+'</b></span>',B='<span class="cb"><b>'+b+'</b></span>';
    if(k==='mcm'){
      const m=M.lcm(a,b),saltos=m/Math.min(a,b);
      if(saltos>12){Player(p,[
        {t:'c',ver:'Dos números: '+a+' y '+b+'.',sig:'El múltiplo común más pequeño de los dos es el mcm.',nom:'mcm('+a+', '+b+'): mínimo común múltiplo'},
        {t:'c',ver:'Harían falta '+saltos+' múltiplos de '+Math.min(a,b)+' para llegar a '+nf(m)+'.',sig:'Con estos números la lista es demasiado larga. Para números así usamos la factorización.'}],
        (w,i)=>{w.innerHTML='<p class="big">mcm('+A+', '+B+')'+(i?' = '+nf(m):'')+'</p>'});return}
      const L=2*saltos<=12?2*m:m,com=[];for(let v=m;v<=L;v+=m)com.push(v);
      const steps=[
        {t:'c',ver:'Dos números: '+a+' y '+b+'.',sig:'Buscamos un número que esté en la lista de múltiplos de '+a+' y también en la de '+b+'.'},
        {t:'p',que:'Escribimos múltiplos de '+a+': saltos de '+a+' en '+a+'.',por:'Cada salto cae en un múltiplo de '+a+'.'},
        {t:'p',que:'Escribimos múltiplos de '+b+': saltos de '+b+' en '+b+'.',por:'Cada salto cae en un múltiplo de '+b+'.'},
        {t:'c',ver:'Los números que están en las dos listas: '+com.join(', ')+'…',sig:'Son múltiplos de los dos a la vez. Si alargamos las listas, salen más.',nom:'Múltiplos comunes'},
        {t:'c',ver:'El primer punto donde caen los dos a la vez: '+m+'.',sig:'Es el más pequeño de los múltiplos comunes.',nom:'mcm('+a+', '+b+') = '+m+': mínimo común múltiplo'},
        {t:'c',ver:'Para mcm(24, 90) = '+M.lcm(24,90)+' harían falta '+M.lcm(24,90)/24+' saltos de 24.',sig:'Con números grandes este método es muy lento. Por eso el método de trabajo es la factorización.'}];
      Player(p,steps,(w,i)=>{
        const fila=(n,cl,on)=>{let h='<tr><th class="l '+cl+'">Múltiplos de '+n+'</th>';
          for(let v=n;v<=L;v+=n)h+='<td class="'+(on&&i>=4&&v===m?'best':on&&i>=3&&v%m===0?'ok':'')+'">'+(on?v:'')+'</td>';return h+'<td>'+(on?'…':'')+'</td></tr>'};
        w.innerHTML='<div class="scroll" style="width:100%">'+recta(a,b,L,i)+'</div><div class="scroll"><table class="t">'+fila(a,'ca',i>=1)+fila(b,'cb',i>=2)+'</table></div>'});
    }else{
      const da=M.divisors(a),db=M.divisors(b),com=da.filter(x=>db.includes(x)),g=M.gcd(a,b);
      const steps=[
        {t:'c',ver:'Dos números: '+a+' y '+b+'.',sig:'Buscamos un número que divida a los dos a la vez, sin que sobre nada.'},
        {t:'p',que:'Escribimos todos los divisores de '+a+': '+da.join(', ')+'.',por:'Son los números que dividen a '+a+' de forma exacta.'},
        {t:'p',que:'Escribimos todos los divisores de '+b+': '+db.join(', ')+'.',por:'Son los números que dividen a '+b+' de forma exacta.'},
        {t:'c',ver:'Los números que están en las dos listas: '+com.join(', ')+'.',sig:'Dividen a los dos a la vez. El 1 siempre está, porque divide a todos los números.',nom:'Divisores comunes'},
        {t:'c',ver:'El más grande de los divisores comunes: '+g+'.',sig:g+' es el número más grande que divide a '+a+' y a '+b+' a la vez.',nom:'MCD('+a+', '+b+') = '+g+': máximo común divisor'}];
      Player(p,steps,(w,i)=>{
        const fila=(n,d,cl,on)=>'<tr><th class="l '+cl+'">Divisores de '+n+'</th><td class="l">'+(on?d.map(x=>
          '<span class="chip '+(i>=4&&x===g?'best':i>=3&&com.includes(x)?'ok':cl==='ca'?'a':'b')+'">'+x+'</span>').join(''):'')+'</td></tr>';
        w.innerHTML='<div class="scroll"><table class="t">'+fila(a,da,'ca',i>=1)+fila(b,db,'cb',i>=2)+'</table></div>'+(i>=4?'<p class="res ok">MCD('+a+', '+b+') = '+g+'</p>':'')});
    }
  }
  host.querySelectorAll('[data-k]').forEach(x=>x.onclick=()=>{k=x.dataset.k;go()});
  Controls(c,'lis',[{label:'Primer número',min:2,max:60,val:12},{label:'Segundo número',min:2,max:60,val:18}],[[12,18],[4,6],[8,12],[6,18],[24,90]],v=>{a=v[0];b=v[1];go()});go();
};

AP.factores=function(host,ses,opt){
  opt=opt||{};
  host.innerHTML='<div class="stack"><div class="c"></div><span class="presets"'+(opt.k?' hidden':'')+'><button type="button" class="btn" data-k="mcm">mcm</button><button type="button" class="btn" data-k="MCD">MCD</button></span><div class="p stack"></div></div>';
  const c=$('.c',host),p=$('.p',host);let a=10,b=12,k=opt.k||'mcm';
  function go(){
    host.querySelectorAll('[data-k]').forEach(x=>x.classList.toggle('pri',x.dataset.k===k));
    const pa=M.pows(M.factor(a)),pb=M.pows(M.factor(b)),g=M.mcdPows(pa,pb),m=M.mcmPows(pa,pb);
    const G=M.gcd(a,b),L=M.lcm(a,b),com=g.map(x=>x[0]),todos=m.map(x=>x[0]),hay=g.length>0,esM=k==='mcm';
    const steps=[
      {t:'p',que:'Factorizamos '+a+': '+a+' = '+pw(pa)+'.',por:'Hacemos la escalera de divisiones entre números primos.'},
      {t:'p',que:'Factorizamos '+b+': '+b+' = '+pw(pb)+'.',por:'Hacemos la escalera de divisiones entre números primos.'},
      {t:'p',que:'Colocamos los factores en una tabla, con un primo en cada fila.',por:'Así vemos qué primos comparten los dos números y cuántas veces tiene cada uno.'}];
    if(esM)steps.push(
      {t:'p',que:'Cogemos los factores comunes y no comunes: '+lista(todos)+'.',por:'Son todos los primos que aparecen, estén en un número o en los dos. Un múltiplo común tiene que contener completos a los dos números: no puede faltar ningún factor.'},
      {t:'p',que:'De cada primo cogemos el mayor exponente: mcm = '+exprVal(m)+'.',por:'Necesitamos cada factor las veces que lo tiene el número que más lo tiene. Con una vez menos, ese número ya no cabría dentro.',
        ojo:todos.some(pr=>pa.some(x=>x[0]===pr)&&pb.some(x=>x[0]===pr))?'Un primo que está en los dos números se coge una sola vez, con el exponente mayor. No se coge una vez por cada número.':undefined},
      {t:'k',que:nf(L)+' : '+a+' = '+nf(L/a)+' y '+nf(L)+' : '+b+' = '+nf(L/b)+'.',por:'El mcm es múltiplo de los dos números y nunca es menor que el más grande.'});
    else steps.push(
      hay?{t:'p',que:'Cogemos solo los factores comunes: '+lista(com)+'.',por:'Son los primos que están en los dos números. Un divisor común tiene que caber en los dos: solo puede usar factores que tengan los dos.'}
         :{t:'p',que:'Buscamos factores comunes: no hay ninguno.',por:'Si los dos números no comparten ningún primo, el único divisor común es 1.'},
      hay?{t:'p',que:'De cada primo común cogemos el menor exponente: MCD = '+exprVal(g)+'.',por:'Cogemos cada factor solo las veces que lo tiene el número que menos lo tiene. Con una vez más, ya no cabría en ese número.',
        ojo:'El menor exponente, no el mayor: el mayor es la regla del mcm.'}
         :{t:'p',que:'MCD('+a+', '+b+') = 1.',por:'El 1 divide a todos los números.'},
      {t:'k',que:a+' : '+G+' = '+a/G+' y '+b+' : '+G+' = '+b/G+'.',por:'El MCD divide a los dos números y nunca es mayor que el más pequeño.'});
    Player(p,steps,(w,i)=>{
      let h='<div class="lado"><div class="ladders'+(i>=2?' mini':'')+'">'+ladder(a,99,'ca')+(i>=1?ladder(b,99,'cb'):'')+'</div><div class="stack">';
      if(i>=2){
        h+='<div class="scroll"><table class="t"><tr><th>Primo</th><th class="ca">'+a+'</th><th class="cb">'+b+'</th>'+(i>=4?'<th class="ok">'+k+'</th>':'')+'</tr>';
        todos.forEach(pr=>{const ea=(pa.find(x=>x[0]===pr)||[0,0])[1],eb=(pb.find(x=>x[0]===pr)||[0,0])[1],cm=ea>0&&eb>0,usa=esM||cm,el=esM?Math.max(ea,eb):Math.min(ea,eb);
          const cel=(e,cl,ch)=>'<td class="l '+cl+(i===4&&usa&&e>0&&e===el?' pick':'')+'">'+(e?Array(e).fill('<span class="chip '+ch+'">'+pr+'</span>').join('')+(e>1?' = '+pr+'<sup>'+e+'</sup>':''):'<span class="muted">no lo tiene</span>')+'</td>';
          h+='<tr class="'+((i===3||i===4)?(usa?'com':'dim'):'')+'"><td class="pr"><b>'+pr+'</b></td>'+cel(ea,'fa','a')+cel(eb,'fb','b')+
            (i>=4?'<td class="'+(usa?'ok':'')+'">'+(usa?pw([[pr,el]]):'—')+'</td>':'')+'</tr>'});
        h+='</table></div>';
      }
      if(i>=4)h+='<p class="res ok">'+k+'('+a+', '+b+') = '+exprVal(esM?m:g)+'</p>';
      w.innerHTML=h+'</div></div>'});
  }
  host.querySelectorAll('[data-k]').forEach(x=>x.onclick=()=>{k=x.dataset.k;go()});
  Controls(c,'fct',[{label:'Primer número',min:2,max:999,val:10},{label:'Segundo número',min:2,max:999,val:12}],[[10,12],[12,18],[24,90],[40,60],[8,15]],v=>{a=v[0];b=v[1];go()});go();
};

/* ================= 3b. PIEZAS DE LAS PANTALLAS DE CLASE ================= */
/* Bloque «Copiar al cuaderno»: C(título del punto o subpunto, [[nombre o '', [líneas]], …], ejemplo en HTML).
   Estructura implícita: el título y el nombre NOMBRAN; las líneas de la llave DESCRIBEN e INTERPRETAN; el ejemplo va rotulado y visual. */
const C=(t,g,e,p)=>({t,g,e,p});
/* Copia tipo ALGORITMO: CP(título, [[paso, subbloque opcional],…], ejemplo, línea extra opcional) */
const CP=(t,s,e,x)=>({t,g:[],s,e,x});
const ex8Fan=(dec,num,den,l1,l2,a,b)=>'<div class="ex8"><span class="dc">'+dec+'</span><span class="eq">=</span><span class="nu ex8n">'+num+'</span><span class="lb">← <span class="ex8c">1</span> '+l1+'</span><span class="de ex8d">'+den+'</span><span class="lb">← <span class="ex8c">2</span> '+l2+'</span></div><div class="ex8s3"><span class="ex8c">3</span> Simplifico: '+a+' = <b>'+b+'</b></div>';
const decTab=rows=>'<table class="t">'+rows.map(r=>'<tr><td class="l">'+r[0]+'</td><td>→</td><td>'+r[1]+'</td></tr>').join('')+'</table>';
/* Ejemplo de la irreducible en horizontal: factorizo → MCD → divido entre el MCD (el MCD viaja con las flechas; en verde, lo que comparten) */
const ejIrr=(a,b)=>{const pa=M.pows(M.factor(a)),pb=M.pows(M.factor(b)),g=M.gcd(a,b),ra=a/g,rb=b/g;
  const fz=(n,p,o)=>n+' = '+p.map(([q,e])=>(o.some(x=>x[0]===q)?'<b class="mc">'+q+'</b>':q)+(e>1?'<sup>'+e+'</sup>':'')).join(' · ');
  const ar='<svg class="hf-ar" viewBox="0 0 64 20" aria-hidden="true"><path d="M2 10H54"/><path d="M51 3L62 10L51 17"/></svg>';
  const lin='<span class="hf-l"><i class="hf-p">: '+g+'</i>'+ar+'</span>';
  return'<div class="scroll"><div class="hflow">'+
    '<p class="hf-c" style="grid-column:1;grid-row:1">1. Factorizo</p><p class="hf-c" style="grid-column:3;grid-row:1">2. Calculo el MCD</p><p class="hf-c" style="grid-column:5;grid-row:1">3. Divido entre el MCD</p>'+
    '<div class="hf-b" style="grid-column:1;grid-row:2"><span>'+fz(a,pa,pb)+'</span><span>'+fz(b,pb,pa)+'</span></div>'+
    '<span class="hf-a" style="grid-column:2;grid-row:2">'+ar+'</span>'+
    '<div class="hf-b mcd" style="grid-column:3;grid-row:2"><span>MCD = <b class="mc">'+g+'</b></span></div>'+
    '<span class="hf-a" style="grid-column:4;grid-row:2">'+ar+'</span>'+
    '<div class="hf-b div" style="grid-column:5;grid-row:2">'+F(a,b)+'<span class="hf-mid">'+lin+lin+'</span>'+F(ra,rb)+'</div></div></div>'};
const cpAlgoritmoHTML=c=>'<ol class="pasos">'+c.s.map((x,i)=>'<li><span class="pn">'+(i+1)+'</span><div class="pt"><p>'+x[0]+'</p>'+(x[1]||'')+'</div></li>').join('')+'</ol>'+(c.x?'<p class="pq">'+c.x+'</p>':'');
function cuadHTML(c){const gs=c.s?cpAlgoritmoHTML(c):c.g.map(x=>'<div class="g'+(x[0]?'':' solo')+'">'+(x[0]?'<p class="k">'+x[0]+'</p>':'')+
  '<div class="ll">'+x[1].map(l=>'<p>'+(/^\d/.test(l)?'':'• ')+l+'</p>').join('')+'</div></div>').join('');
  return'<p class="ct">'+c.t+'</p><div class="esq">'+(c.p?'<div class="esqpir"><div class="esqtxt">'+gs+'</div>'+c.p+'</div>':gs)+
  (c.e?'<div class="ej"><p class="ejt">EJEMPLO:</p>'+c.e+'</div>':'')+'</div>'}
const palabras=c=>(c.t+' '+c.g.map(x=>x[0]+' '+x[1].join(' ')).join(' ')+' '+(c.s?c.s.map(x=>x[0]+' '+(x[1]||'')).join(' ')+' '+(c.x||''):'')+' '+c.e+' '+(c.p||'')).replace(/<[^>]+>/g,' ').split(/\s+/).filter(w=>/[0-9A-Za-zÀ-ÿ]/.test(w)).length;
/* Ejemplos visuales de las pantallas de copia */
const EJ={
  mult:(n,k)=>{const r=Array.from({length:k},(_,j)=>j+1);return'<div class="scroll"><table class="t"><tr><th class="l">'+n+' ·</th>'+r.map(x=>'<th>'+x+'</th>').join('')+'<th>…</th></tr><tr><th class="l">Múltiplos de '+n+'</th>'+r.map(x=>'<td>'+n*x+'</td>').join('')+'<td>…</td></tr></table></div>'},
  div:n=>{const d=M.divisors(n).filter(x=>x*x<=n);return'<div class="scroll"><table class="t"><tr><th class="l">'+n+' =</th>'+d.map(x=>'<td>'+x+' · '+n/x+'</td>').join('')+'</tr><tr><th class="l">Divisores de '+n+'</th><td class="l" colspan="'+d.length+'">'+M.divisors(n).map(x=>'<span class="chip ok">'+x+'</span>').join('')+'</td></tr></table></div>'},
  primos:(a,b)=>{let h='<div class="scroll"><table class="t"><tr>';for(let n=a;n<=b;n++)h+='<td class="'+(M.isPrime(n)?'best':'')+'">'+n+'</td>';return h+'<td>…</td></tr></table></div><p>Marcados → primos. Sin marcar → compuestos.</p>'},
  fact:n=>'<div class="lado">'+ladder(n,99)+'<p class="res">'+FA(n)+'</p></div>',
  mcm:(a,b)=>{const m=M.lcm(a,b),f=n=>{let h='<tr><th class="l">Múltiplos de '+n+'</th>';for(let v=n;v<=m;v+=n)h+='<td class="'+(v===m?'best':'')+'">'+v+'</td>';for(let v=m/n;v<m/Math.min(a,b);v++)h+='<td></td>';return h+'<td>…</td></tr>'};
    return'<div class="scroll"><table class="t">'+f(a)+f(b)+'</table></div><p class="res">mcm('+a+', '+b+') = '+m+'</p>'},
  mcd:(a,b)=>{const g=M.gcd(a,b),db=M.divisors(b),da=M.divisors(a),f=(n,d,o)=>'<tr><th class="l">Divisores de '+n+'</th><td class="l">'+d.map(x=>'<span class="chip '+(x===g?'best':o.includes(x)?'ok':'')+'">'+x+'</span>').join('')+'</td></tr>';
    return'<div class="scroll"><table class="t">'+f(a,da,db)+f(b,db,da)+'</table></div><p class="res">MCD('+a+', '+b+') = '+g+'</p>'},
  calc:(a,b,k)=>{const A=M.pows(M.factor(a)),B=M.pows(M.factor(b));
    return'<div class="lado">'+ladder(a,99)+ladder(b,99)+'<div><p>'+a+' = '+pw(A)+'</p><p>'+b+' = '+pw(B)+'</p><p class="res">'+k+'('+a+', '+b+') = '+exprVal(k==='mcm'?M.mcmPows(A,B):M.mcdPows(A,B))+'</p></div></div>'}
};
function primosGrid(on){let h='<div class="scroll"><table class="t">';for(let f=0;f<3;f++){h+='<tr>';for(let c=1;c<=10;c++){const n=f*10+c;h+='<td class="'+(on&&M.isPrime(n)?'best':'')+'">'+n+'</td>'}h+='</tr>'}return h+'</table></div>'}
const FA=n=>n+' = '+pw(M.pows(M.factor(n)));
const FB=n=>M.factor(n).length===1?n+' <span class="note">es primo</span>':FA(n);
function tablaDiv(n){let h='<div class="scroll"><table class="t"><tr><th>Pruebo con</th><th>División</th><th>¿Exacta?</th><th>Divisores que salen</th></tr>';
  for(let d=1;d*d<=n;d++){const q=Math.floor(n/d),s=n%d;h+='<tr class="'+(s?'fail':'')+'"><td>'+d+'</td><td>'+n+' : '+d+' = '+q+(s?' ('+sob(s)+')':'')+'</td><td class="'+(s?'no':'ok')+'">'+(s?'No':'Sí')+'</td><td>'+(s?'':'<span class="chip ok">'+d+'</span>'+(d!==q?'<span class="chip ok">'+q+'</span>':''))+'</td></tr>'}
  return h+'</table></div><p class="big">Divisores de '+n+': '+M.divisors(n).map(d=>'<span class="chip ok">'+d+'</span>').join('')+'</p>'}
const vf=(fr,r)=>'<p class="preg">¿Verdadero o falso?</p><ol class="ops" type="a">'+fr.map(x=>'<li>'+x[0]+(r?' <span class="sol'+(/^Falso/.test(x[1])?' no':'')+'">'+x[1]+'</span>':'')+'</li>').join('')+'</ol>';
AP.cuaderno=function(host,ses){
  host.innerHTML='<div class="card cuaderno stack"><p class="muted">Así debe quedar tu cuaderno. Compáralo con el tuyo y completa lo que falte.</p>'+
    ses.pantallas.filter(p=>p.cuad).map(p=>'<div class="blq">'+cuadHTML(p.cuad)+'</div>').join('')+'</div>';
};
const MN=n=>n<0?'−'+(-n):String(n);
/* ================= Bloque 3 · Operaciones combinadas y problemas (Ep. 5 · 5.1 · 5.2 del libro; la numeración 5.1 y 5.2 es la de la app) ================= */
/* Códigos de color: amarillo = × y : · azul = + y − · naranja = solo potencias y raíces. El signo de cada término queda FUERA del subrayado. Alternativa a lápiz: recta bajo × y :, ondulada bajo + y − */
const b3y=h=>'<span class="my">'+h+'</span>',b3z=h=>'<span class="mz">'+h+'</span>',b3w=h=>'<span class="mw">'+h+'</span>';
const b3t=(s,h)=>'<span class="tz">'+(s?'<span class="sg">'+s+'</span>':'')+h+'</span>';
const b3p=h=>'<span class="pu"><span class="pa">(</span>'+h+'<span class="pa">)</span></span>';
const b3k=h=>'<span class="pu"><span class="pa">[</span>'+h+'<span class="pa">]</span></span>';
const b3l=(...a)=>'<span class="ln">'+a.map(x=>/^[−+·:=]$/.test(x)?'<span class="sg">'+x+'</span>':x).join('')+'</span>';
const b3wl=(h,t,p)=>'<span class="wl">'+h+'<small class="'+p+'">'+t+'</small></span>';
/* Formulario de deberes de Matemáticas (todas las UD): el enlace solo prerrellena el resumen; el nombre lo escribe el alumno en el formulario.
   APP_ID va dentro del resumen para distinguir unidades (cambiarlo al copiar la app a otra UD: 'mt-ud3'…). */
const APP_ID=APP.id;
const FORM_DEB=APP.formDeberes;
const LS={get(k,d){try{const v=localStorage.getItem(NS+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(NS+k,JSON.stringify(v))}catch(e){}}};
let ALU=LS.get(APP.pre+'alumno',null),EST=LS.get(APP.pre+'deb',null);
if(!ALU||typeof ALU!=='object')ALU={n:'',g:''};
/* Protección de datos: el nombre no se pide ni se guarda en el dispositivo (se escribe en el formulario). Borra el que hubiera quedado de versiones anteriores. */
if(ALU.n){ALU={n:'',g:ALU.g||''};LS.set(APP.pre+'alumno',ALU)}
if(!EST||typeof EST!=='object')EST={};
/* Registro de los deberes con números propios (resumen D2). Solo funciona mientras esos deberes están abiertos en pantalla y no ve nada de lo que pasa fuera de la página.
   Tiempo activo: página visible y con el foco; a partir de 5 min sin tocar nada deja de sumar (y cuenta una pausa).
   Salidas: pérdida de foco de 5 s o más (bc/bs) y página oculta (hc/hs); se anotan en el siguiente apartado que se comprueba.
   Copiar: en el apartado donde está lo seleccionado. Pegar: en el apartado donde se pega, con el tipo de lo pegado (N número · F fracción · L fórmula · T texto).
   Además: táctil, mínima zona visible de la ventana (% de ancho x % de alto de la pantalla), pantalla siempre encendida (wake lock: solo en el dispositivo, no se envía) y pausas de más de 5 min. */
const DT={e:null,L:null,on:false,s0:0,li:0,off0:0,b0:0,h0:0,foc:true,vis:true,wl:null,
  start(e,L){DT.stop();DT.e=e;DT.L=L;const now=Date.now();
    if(!e.tp)e.tp={bc:0,bs:0,hc:0,hs:0,cp:0};
    try{e.tc=matchMedia('(pointer:coarse)').matches?1:0}catch(_){e.tc=0}
    DT.vis=document.visibilityState!=='hidden';DT.foc=true;DT.on=DT.vis;DT.s0=now;DT.li=now;DT.b0=0;DT.h0=0;DT.zona();DT.lock()},
  stop(){if(!DT.e)return;DT.upd();DT.guarda();try{if(DT.wl)DT.wl.release()}catch(_){}DT.wl=null;DT.e=null;DT.L=null},
  guarda(){LS.set(APP.pre+'deb',EST)},
  upd(){const e=DT.e;if(!e)return;const now=Date.now();if(DT.on){const f=Math.min(now,DT.li+300000);if(f>DT.s0)e.act=(e.act||0)+(f-DT.s0)}DT.s0=now},
  cambia(){const on=DT.foc&&DT.vis,now=Date.now();if(on===DT.on)return;DT.upd();
    if(!on)DT.off0=now;else{if(DT.off0&&now-DT.off0>300000)DT.e.pz=(DT.e.pz||0)+1;DT.li=now}DT.on=on;DT.s0=now},
  zona(){const e=DT.e;if(!e)return;try{const sw=screen.width||innerWidth,sh=screen.height||innerHeight,w=Math.min(100,Math.round(100*innerWidth/sw)),h=Math.min(100,Math.round(100*innerHeight/sh));
    e.zw=e.zw===undefined?w:Math.min(e.zw,w);e.zh=e.zh===undefined?h:Math.min(e.zh,h)}catch(_){}},
  lock(){try{if(navigator.wakeLock&&document.visibilityState==='visible')navigator.wakeLock.request('screen').then(l=>{if(!DT.e){try{l.release()}catch(_){}return}DT.wl=l},()=>{})}catch(_){}},
  /* Al comprobar un apartado: recibe lo acumulado desde el último «Comprobar»; en el primer intento, también el tiempo activo que ha llevado (s) */
  marca(e,x){DT.upd();const p=e.tp||{};['bc','bs','hc','hs'].forEach(k=>{x[k]=(x[k]||0)+(p[k]||0)});if(p.cp)x.cp=1;
    if(x.n===1){x.ta=Math.round(((e.act||0)-(e.la||0))/1000);e.la=e.act||0}e.tp={bc:0,bs:0,hc:0,hs:0,cp:0}},
  cat(t){t=String(t||'').trim();if(!t)return'';if(/^[-−]?\d+([.,]\d+)?$/.test(t))return'N';if(/^[-−]?\s*\d+\s*\/\s*\d+$/.test(t))return'F';if(/\\|\$|\^|=|frac/.test(t))return'L';return'T'},
  item(n){try{const s=n&&(n.nodeType===1?n:n.parentNode),sec=s&&s.closest?s.closest('.item'):null;if(!sec||!DT.L)return null;
    const it=DT.L[+sec.dataset.k];return it?(DT.e.it[it.id]||(DT.e.it[it.id]={n:0,f:0})):null}catch(_){return null}}
};
window.addEventListener('blur',()=>{if(!DT.e)return;DT.foc=false;DT.b0=Date.now();DT.cambia()});
window.addEventListener('focus',()=>{if(!DT.e)return;const now=Date.now();if(DT.b0){const t=now-DT.b0;if(t>=5000){DT.e.tp.bc++;DT.e.tp.bs+=t/1000}DT.b0=0}DT.foc=true;DT.cambia();DT.guarda()});
document.addEventListener('visibilitychange',()=>{if(!DT.e)return;const now=Date.now();
  if(document.visibilityState==='hidden'){DT.vis=false;DT.h0=now;DT.cambia();DT.guarda()}
  else{if(DT.h0){DT.e.tp.hc++;DT.e.tp.hs+=(now-DT.h0)/1000;DT.h0=0}DT.vis=true;DT.cambia();DT.lock();DT.guarda()}});
['pointerdown','keydown','input','scroll'].forEach(t=>window.addEventListener(t,()=>{if(!DT.e||!DT.on)return;const now=Date.now();
  if(now-DT.li>300000)DT.e.pz=(DT.e.pz||0)+1;DT.upd();DT.li=now},{passive:true,capture:true}));
document.addEventListener('copy',()=>{if(!DT.e)return;const a=document.activeElement;if(a&&a.id==='deb-cod')return;
  let x=null;try{x=DT.item(getSelection().anchorNode)}catch(_){}if(x)x.cp=1;else DT.e.tp.cp=1;DT.guarda()});
document.addEventListener('paste',ev=>{if(!DT.e)return;let t='';try{t=(ev.clipboardData||window.clipboardData).getData('text')}catch(_){}
  const c=DT.cat(t),x=DT.item(ev.target);if(x&&c){if((x.pg||'').indexOf(c)<0)x.pg=(x.pg||'')+c;DT.guarda()}},true);
window.addEventListener('resize',()=>{if(DT.e)DT.zona()});
window.addEventListener('pagehide',()=>{if(DT.e){DT.upd();DT.guarda()}});
/* Números de cada alumno: genera los apartados con su clave (0 si todavía no ha escrito su nombre) */
function debSemilla(d){if(!d.gen)return;const sd=(EST[d.id]||{}).sd||0;if(d._sd===sd&&d.items.length)return;const g=d.gen(sd);d.items=g.items;d.gems=g.gems;d._sd=sd}
UDH.init.push(()=>{DEBERES.forEach(debSemilla)});
/* Cajitas: la respuesta se escribe en casillas con la forma ya puesta.
   frac → numerador sobre denominador · pot → base con exponente · fact → producto de potencias (base^exp · base^exp …).
   CAJA.leer() devuelve texto: «3/5», «2^4», «2^4·3». Exponente vacío = 1. */
const CAJA={
  inp(cls,lab,neg){return'<input type="text" autocomplete="off" class="'+cls+'" aria-label="'+lab+'"'+(neg?'':' inputmode="numeric"')+'>'},
  pot(){return'<span class="cj cj-pot cj-slot">'+CAJA.inp('cj-b','Base')+CAJA.inp('cj-e','Exponente')+'</span>'},
  /* potn: potencia con signo posible en la base y en el exponente (botón ± delante de cada caja; el teclado numérico del móvil no tiene «−») */
  potn(){const sg=t=>'<button type="button" class="btn cj-sg cj-sgi" data-cjsgi title="Cambiar el signo '+t+'" aria-label="Cambiar el signo '+t+'">±</button>';
    return'<span class="cj cj-pot cj-potn cj-slot">'+sg('de la base')+CAJA.inp('cj-b','Base')+sg('del exponente')+CAJA.inp('cj-e','Exponente')+'</span>'},
  html(tipo,o){o=o||{};
    /* neg: botón ± delante (el teclado numérico del móvil no siempre tiene el signo menos). Sale en todos los apartados de esos deberes, para no delatar el signo */
    if(tipo==='frac'){const fr='<span class="cj cj-frac">'+CAJA.inp('cj-n','Numerador')+'<span class="cj-bar"></span>'+CAJA.inp('cj-d','Denominador')+'</span>';
      return o.neg?'<span class="cj-sgw"><button type="button" class="btn cj-sg" data-cjsg title="Cambiar el signo" aria-label="Cambiar el signo del numerador">±</button>'+fr+'</span>':fr}
    if(tipo==='opc')return'<span class="opc" role="radiogroup">'+o.ops.map((t,i)=>'<label class="op"><input type="radio" name="op-'+o.id+'" value="'+i+'"><span>'+t+'</span></label>').join('')+'</span>';
    if(tipo==='pot')return'<span class="cj" data-cj="pot">'+(o.pre?'<span class="cj-pre">'+o.pre+'</span>':'')+CAJA.pot()+'</span>';
    if(tipo==='potn')return'<span class="cj" data-cj="pot">'+(o.pre?'<span class="cj-pre">'+o.pre+'</span>':'')+CAJA.potn()+'</span>';
    /* Producto de potencias: empieza con UNA caja (no sugiere cuántos factores hay); «+ factor» / «− factor»; exponente opcional (borde discontinuo); vista previa en vivo */
    if(tipo==='fact')
      return'<span class="cj cj-fact" data-cj="fact">'+(o.pre?'<span class="cj-pre">'+o.pre+'</span>':'')+CAJA.pot()+
        '<button type="button" class="btn cj-mas" data-cjmas title="Añadir otro factor">+ factor</button>'+
        '<button type="button" class="btn cj-mas" data-cjmenos title="Quitar el último factor" hidden>− factor</button></span>'+
        '<span class="cj-ayuda">Caja grande: un número primo. Caja pequeña: cuántas veces se repite (si no se repite, déjala vacía). Con «+ factor» añades los que necesites.</span>'+
        '<span class="cj-ver" aria-live="polite"></span>';
    if(tipo==='poly')return CAJA.poly();
    if(tipo==='sols')return CAJA.sols(o.id);
    if(tipo==='ecu')return CAJA.ecu();
    if(tipo==='par')return CAJA.par(o.rot);
    if(tipo==='casillas')return CAJA.casillas(o.cas);
    if(tipo==='sis')return CAJA.sis();
    return''},
  bind(root){root.querySelectorAll('[data-cjsgi]').forEach(b=>b.onclick=()=>{const n=b.nextElementSibling,v=n.value.trim().replace(/[−–]/g,'-');
      n.value=v.charAt(0)==='-'?v.slice(1):'-'+v;n.focus();n.dispatchEvent(new Event('input',{bubbles:true}))});
    root.querySelectorAll('[data-cjsg]').forEach(b=>b.onclick=()=>{const n=b.parentNode.querySelector('.cj-n'),v=n.value.trim().replace(/[−–]/g,'-');
      n.value=v.charAt(0)==='-'?v.slice(1):'-'+v;n.focus();n.dispatchEvent(new Event('input',{bubbles:true}))});
    root.querySelectorAll('[data-cj="fact"]').forEach(w=>{const mas=$('[data-cjmas]',w),men=$('[data-cjmenos]',w),ver=w.parentNode.querySelector('.cj-ver'),pre=$('.cj-pre',w);
    const slots=()=>[...w.querySelectorAll('.cj-slot')];
    const pinta=()=>{const n=slots().length;men.hidden=n<2;if(!mas.disabled||n>=8)mas.disabled=n>=8;if(!ver)return;
      let mal=false;const t=[];slots().forEach(sl=>{const b=$('.cj-b',sl).value.trim(),e=$('.cj-e',sl).value.trim();if(!b&&!e)return;if(!b){mal=true;return}t.push(e?b+'<sup>'+e+'</sup>':b)});
      ver.innerHTML=mal?'<span class="cno">Falta el número primo en algún factor.</span>':t.length?'Así queda tu respuesta: '+(pre?pre.textContent+' ':'')+t.join(' · '):''};
    mas.onclick=()=>{if(slots().length>=8)return;const t=document.createElement('span');t.innerHTML='<span class="cj-x">·</span>'+CAJA.pot();
      while(t.firstChild)w.insertBefore(t.firstChild,mas);const n=w.querySelectorAll('.cj-b');n[n.length-1].focus();pinta()};
    men.onclick=()=>{const s=slots();if(s.length<2)return;const u=s[s.length-1],x=u.previousElementSibling;u.remove();if(x&&x.classList.contains('cj-x'))x.remove();pinta()};
    w.addEventListener('input',pinta);pinta()})},
  /* Lee lo escrito. Devuelve '' si no hay nada y null si falta una casilla imprescindible */
  leer(root){
    /* UD6: sols → «n;v1;v2» (null si falta algo); ecu → el texto */
    const sl=root.querySelector('[data-sols]');if(sl){const r=$('input[type=radio]:checked',sl),v=[...sl.querySelectorAll('.cj-sol')].map(x=>x.value.trim());
      if(!r)return v.some(x=>x)?null:'';const n=+r.value,u=v.slice(0,n);return u.some(x=>!x)?null:[n].concat(u).join(';')}
    /* UD6: par, casillas y sis → los textos separados por «;» ('' si no hay nada) */
    const vs=root.querySelector('[data-varias]');if(vs){const v=[...vs.querySelectorAll('input')].map(x=>x.value.trim().replace(/;/g,' '));return v.some(x=>x)?v.join(';'):''}
    const eq=root.querySelector('.cj-eq');if(eq)return eq.value.trim();
    if(root.querySelector('.opc')){const r=root.querySelector('.opc input:checked');return r?r.value:''}
    const fr=root.querySelector('.cj-frac');
    if(fr){const n=$('.cj-n',fr).value.trim(),d=$('.cj-d',fr).value.trim();if(!n&&!d)return'';if(!n||!d)return null;return n+'/'+d}
    const w=root.querySelector('[data-cj]');
    if(w){const t=[];let roto=false;
      w.querySelectorAll('.cj-slot').forEach(sl=>{const b=$('.cj-b',sl).value.trim(),e=$('.cj-e',sl).value.trim();
        if(!b&&!e)return;if(!b){roto=true;return}t.push(e?b+'^'+e:b)});
      if(roto)return null;return t.join('·')}
    const i=root.querySelector('input');return i?i.value:''},
  /* «2^4·3» → [[2,4],[3,1]] · null si algo no es un entero positivo */
  partes(t){const r=[];for(const x of String(t).split('·')){const m=/^(\d+)(?:\^(\d+))?$/.exec(x.trim());if(!m)return null;
    const b=+m[1],e=m[2]===undefined?1:+m[2];if(b<1||e<1||e>30)return null;r.push([b,e])}return r.length?r:null}
};
const DEB={
  num(t){const s=String(t).trim().replace(/\s/g,'').replace(',','.');return s!==''&&isFinite(s)?Number(s):null},
  frac(t){t=String(t).replace(/[−–]/g,'-');const m=/^\s*(-?\d+)\s*\/\s*(-?\d+)\s*$/.exec(t);if(m)return +m[2]===0?null:[+m[1],+m[2]];const n=DEB.num(t);return n!==null&&Number.isInteger(n)?[n,1]:null},
  /* 'ok' · 'casi' (fracción equivalente sin simplificar) · 'mal' · 'fmt' (no se entiende lo escrito: no cuenta como intento) */
  check(it,t){
    if(it.tipo==='poly')return UDH.A.check(t,it.sol,it).c||'fmt';
    if(it.tipo==='sols'||it.tipo==='ecu'){const r=it.tipo==='sols'?solsCorrige(solsDe(t),it):window.U6R.ecu(t,it.sol,UDH.A);return r.st==='ok'?'ok':r.st==='fmt'?'fmt':it.tipo+(r.st==='casi'?'casi':'mal')}
    if(VARIAS(it.tipo)){const r=window.U6R[it.tipo](t,it,UDH.A);return r.st==='ok'?'ok':r.st==='fmt'?'fmt':r.cod}
    if(it.tipo==='num'){const v=DEB.num(t);if(v===null)return'fmt';if(Math.abs(v-it.sol)<1e-9)return'ok';for(const[a,c]of(it.trn||[]))if(Math.abs(v-a)<1e-9)return c;return'mal'}
    if(it.tipo==='opc'){const v=parseInt(t,10);return isNaN(v)?'fmt':v===it.sol?'ok':(it.oc&&it.oc[v])||'mal'}
    /* entre: cualquier fracción estrictamente entre las dos (denominador positivo) */
    if(it.tipo==='frac'&&it.entre){const f=DEB.frac(t);if(!f)return'fmt';if(f[1]<0)return'denneg';const[[a,b],[c,d]]=it.entre,lo=f[0]*b-a*f[1],hi=f[0]*d-c*f[1];
      if(lo>0&&hi<0)return'ok';if(lo===0||hi===0)return'borde';return'mal'}
    /* amp: cualquier amplificación de la fracción it.o (multiplicar arriba y abajo por el mismo natural mayor que 1) */
    if(it.tipo==='frac'&&it.amp){const f=DEB.frac(t);if(!f)return'fmt';const[a,b]=it.o;if(f[0]*b!==f[1]*a||f[1]<=0)return'mal';
      if(f[1]===b)return'misma';if(f[1]<b)return'noamp';return f[1]%b===0?'ok':'noamp2'}
    if(it.tipo==='frac'){const f=DEB.frac(t);if(!f)return'fmt';
      if(f[0]*it.sol[1]!==f[1]*it.sol[0]){for(const[a,b,c]of(it.tr||[]))if(f[0]*b===f[1]*a&&a*it.sol[1]!==b*it.sol[0])return c;return'mal'}
      if(it.neg&&f[1]<0)return'denneg';
      if(it.den&&f[1]!==it.den)return'otroden';
      return it.irr&&(f[1]<0||M.gcd(Math.abs(f[0]),Math.abs(f[1]))!==1)?'casi':'ok'}
    if(it.tipo==='sino'){const s=String(t).trim().toLowerCase();if(!/^[sn]/.test(s))return'fmt';return(/^s/.test(s))===!!it.sol?'ok':'mal'}
    if(it.tipo==='pot'){const q=CAJA.partes(t);if(!q||q.length!==1)return'fmt';
      return q[0][0]===it.sol[0]&&q[0][1]===it.sol[1]?'ok':Math.pow(q[0][0],q[0][1])===Math.pow(it.sol[0],it.sol[1])?'potigual':'mal'}
    /* potn: base y exponente enteros con signo. 'ok' = exactamente [base,exp]; it.trn = [[base,exp,código]…] errores típicos; 'potigual' = vale lo mismo pero no es lo pedido */
    if(it.tipo==='potn'){const m=/^(-?\d+)\^(-?\d+)$/.exec(String(t).replace(/[−–]/g,'-').replace(/\s/g,''));if(!m)return'fmt';
      const b=+m[1],e=+m[2];if(b===0||Math.abs(e)>200||Math.abs(b)>1e6)return'fmt';
      if(b===it.sol[0]&&e===it.sol[1])return'ok';
      for(const[b2,e2,c]of(it.trn||[]))if(b===b2&&e===e2)return c;
      const v=Math.pow(b,e),w=Math.pow(it.sol[0],it.sol[1]);return Math.abs(v-w)<=1e-12*Math.abs(w)?'potigual':'mal'}
    if(it.tipo==='fact'){const q=CAJA.partes(t);if(!q)return'fmt';
      let v=1;for(const[b,e]of q)v*=Math.pow(b,e);
      if(v!==it.sol)return'mal';
      if(q.some(x=>x[0]===1))return'uno';
      if(q.some(x=>!M.isPrime(x[0])))return'noprimo';
      if(new Set(q.map(x=>x[0])).size!==q.length)return'agrupa';
      return'ok'}
    if(it.tipo==='lista'){const x=(String(t).match(/-?\d+/g)||[]).map(Number);if(!x.length)return'fmt';
      const a=[...new Set(x)].sort((p,q)=>p-q),b=[...new Set(it.sol)].sort((p,q)=>p-q);return a.length===b.length&&a.every((v,j)=>v===b[j])?'ok':'mal'}
    return'fmt'},
  fmt:{par:'Rellena las dos casillas: la solución son dos números.',casillas:'Rellena todas las casillas con números.',sis:'Escribe las dos ecuaciones, cada una con un signo =.',sols:'Di cuántas soluciones hay y rellena sus casillas.',ecu:'Escribe una ecuación con un solo signo =.',opc:'Elige una de las opciones.',num:'Escribe solo el número.',frac:'Rellena las dos cajas: el numerador arriba y el denominador abajo.',sino:'Escribe sí o no.',lista:'Escribe los números separados por comas.',
    pot:'Escribe la base en la caja grande y el exponente en la pequeña.',potn:'Rellena las dos cajas: la base y el exponente. Si alguno es negativo, pulsa ± delante de esa caja.',fact:'Escribe cada factor en una caja grande y su exponente en la pequeña. Si no hay exponente, déjala vacía.'},
  /* Respuestas a medio camino: cuentan como intento, pero no como fallo (no llevan al procedimiento) */
  casi:{solscasi:'Falta algo: comprueba cuántas soluciones hay y cada una.',casi:'Es equivalente, pero todavía se puede simplificar más.',
    get polyred(){return UDH.A.msg.red},get polypar(){return UDH.A.msg.par},get polymul(){return UDH.A.msg.mul},get polycom(){return UDH.A.msg.com},get polyprod(){return UDH.A.msg.prod},
    otroden:'Es equivalente, pero no tiene el denominador común. Calcula bien el mcm de los denominadores.',
    noprimo:'El producto es correcto, pero algún factor no es primo: sigue dividiéndolo.',
    uno:'El 1 no es un factor primo: quítalo.',
    agrupa:'Es correcto, pero junta los factores iguales en una sola potencia (por ejemplo, 2 · 2 · 2 se escribe 2³).',
    potigual:'Vale lo mismo, pero no es la potencia que se pide: revisa la base.',
    denneg:'Es equivalente, pero el signo menos se escribe en el numerador, no en el denominador.',
    misma:'Esa es la misma fracción. La inversa intercambia el numerador y el denominador.',
    opu:'Esa es la opuesta (cambia el signo). La inversa no cambia el signo: intercambia el numerador y el denominador.',
    invsig:'La inversa conserva el signo: la inversa de una fracción negativa también es negativa.',
    inv1:'Has invertido la primera fracción. Se invierte la segunda (el divisor), nunca la primera.',
    sinv:'Has multiplicado sin invertir. Para dividir, multiplica por la inversa de la segunda fracción.',
    signo:'Los números están bien, pero el signo no. Revisa la regla de los signos.',
    sig2:'Revisa el signo de la segunda fracción: lleva un menos delante, así que también resta.',
    sumaden:'Los denominadores no se suman. Reduce a común denominador y opera solo los numeradores.',
    cambio:'Ese es el MCD. El mcm lleva los factores comunes y no comunes, con el mayor exponente.',
    cambio2:'Ese es el mcm. El MCD lleva solo los factores comunes, con el menor exponente.',
    parte:'Eso es solo una parte: has dividido entre el denominador. Falta multiplicar por el numerador.',
    alrev:'Está al revés: arriba va la parte y abajo el total.',
    opden:'Has operado también los denominadores. Los denominadores no se suman ni se restan: con el mismo denominador, se opera solo con los numeradores.',
    olvent:'Te has olvidado del número entero: escríbelo como fracción con denominador 1 y opéralo también.',
    cruz:'Has multiplicado en cruz. Para multiplicar fracciones: numerador por numerador y denominador por denominador.',
    entden:'Has multiplicado el número entero también por el denominador. Un entero es n/1: solo multiplica al numerador.',
    complem:'Esa es la fracción de los que sí juegan. Te piden los que no juegan a ninguno.',
    producto:'Multiplicar los dos números da un momento en que coinciden, pero no el primero. Busca el mínimo común múltiplo.',
    pmcd:'Ese es el MCD. Aquí buscas cuándo vuelven a coincidir: un múltiplo común, el más pequeño (mcm).',
    pmcm:'Ese es el mcm. El trozo tiene que caber exacto en las dos cintas: buscas un divisor común, el mayor (MCD).',
    mitad:'Esos son los trozos de una sola cinta. Suma los de las dos.',
    gasto:'Eso es lo que se gasta, no lo que queda.',
    deltotal:'Los dos quintos son de lo que queda después del lunes, no de los 120 litros.',
    invparte:'Has calculado los dos tercios de 18. Aquí 18 ya son los dos tercios: busca el número entero.',
    borde:'Esa es igual a una de las dos. Tiene que estar entre medias, sin tocar ninguna.',
    noamp:'Es equivalente, pero es más simple: has simplificado. Amplificar es multiplicar el numerador y el denominador por el mismo número.',
    noamp2:'Es equivalente, pero no sale de multiplicar arriba y abajo por el mismo número natural. Prueba con 2, 3, 4…'},
  /* Respuestas equivocadas con un error reconocible: mensaje propio, pero cuentan como fallo (llevan al procedimiento) */
  fallo:{misma:1,opu:1,invsig:1,inv1:1,sinv:1,signo:1,sig2:1,sumaden:1,cambio:1,cambio2:1,parte:1,alrev:1,opden:1,olvent:1,cruz:1,entden:1,complem:1,producto:1,pmcd:1,pmcm:1,mitad:1,gasto:1,deltotal:1,invparte:1},
  campo:{num:'Resultado',frac:'Fracción (ejemplo: 3/5)',sino:'Escribe sí o no',lista:'Números, separados por comas'},
  limpia:t=>String(t).trim().replace(/[−–]/g,'-').replace(/\s/g,'').replace(/\//g,'_').replace(/,/g,'.').replace(/\^/g,'e').replace(/·/g,'x').replace(/[^0-9A-Za-z_.\-]/g,'').slice(0,16),
  hora(ms){const d=new Date(ms),z=x=>String(x).padStart(2,'0');return z(d.getMonth()+1)+z(d.getDate())+z(d.getHours())+z(d.getMinutes())},
  sum(s){let h=5381;s='fpp'+s;for(let i=0;i<s.length;i++)h=((h*33)^s.charCodeAt(i))>>>0;return h.toString(36)},
  /* Resumen compacto: D1*<app>.<deberes>*grupo*-*inicio*fin ~ (sin nombre: el alumno lo escribe en el formulario) ~ ítem!intentos!marcas!primera respuesta fallada ~ … ~ código
     marcas: A acierto a la primera · R resuelto después · X sin resolver · P ha visto el procedimiento · M solución modelo comparada. Fechas: MMDDhhmm */
  /* Semilla de los números propios: aleatoria, a partir de la hora del dispositivo (con un poco de azar para que dos alumnos que empiezan en el mismo instante no coincidan). No depende del nombre ni de ningún dato del alumno. Número de 32 bits distinto de 0 */
  semilla(){let h=((Date.now()%4294967296)^Math.floor(Math.random()*4294967296))>>>0;h=Math.imul(h^(h>>>16),2246822507)>>>0;h=Math.imul(h^(h>>>13),3266489909)>>>0;h=(h^(h>>>16))>>>0;return h||1},
  /* Resumen D2 (deberes con números propios): D2*<app>.<deberes>*grupo*clave*inicio*fin*segundos activos*táctil (T/-) y un guion fijo (antes wake lock, ya no se envía)*zona mínima %ancho x %alto*pausas >5 min
     ~ ítem!intentos!marcas!s hasta la 1.ª respuesta!focos perdidos ≥5 s.segundos!ocultaciones.segundos!pegado (N/F/L/T o -)!primera respuesta fallada ~ … ~ código
     marcas: A/R/X y P como en D1, más C (copió texto de ese apartado). Gemelos: ítem + «g» (p. ej. 2cg) */
  resumen2(d,alu,e,corto,par){const I=e.it||{},z=v=>v===undefined||v===null?'-':v;
    const filas=d.items.concat(d.gems||[]).map(it=>{const x=I[it.id];if(!x||!(x.n||x.ay))return'';
      return[it.id,x.n||0,(x.n?(x.ok1?'A':x.ok?'R':'X'):'-')+(x.p?'P':'')+(x.ay?'H':'')+(x.cp?'C':''),z(x.ta),corto===2?'-':(x.bc||0)+'.'+Math.round(x.bs||0),corto===2?'-':(x.hc||0)+'.'+Math.round(x.hs||0),corto===2?'-':x.pg||'-'].concat(!corto&&x.r?[x.r].concat(x.ec?[x.ec]:[]):[]).join('!')}).filter(Boolean);
    if(d.sem&&(e.sem||e.fr))filas.push(['SEM',e.sem||'-'].concat(!corto&&e.fr?[String(e.fr).replace(/[~!*#\s]+/g,'_').slice(0,60)]:[]).join('!'));
    const s=[['D2',APP_ID+'.'+d.id,String(alu.g||'').replace(/[^A-Za-z]/g,'').slice(-1)||'-',e.sd?e.sd.toString(36):'-',e.ini?DEB.hora(e.ini):'-',e.fin?DEB.hora(e.fin):'-',
      Math.round((e.act||0)/1000),(e.tc?'T':'-')+'-',z(e.zw)+'x'+z(e.zh),e.pz||0].concat(par?['P']:[]).join('*')].concat(filas).join('~');
    return s+'~'+DEB.sum(s)},
  resumen(d,alu,e,corto,par){
    e=e||{it:{}};
    if(d.gen||d.fijo)return DEB.resumen2(d,alu,e,corto,par);
    const filas=d.items.map(it=>{const x=(e.it||{})[it.id];if(!x)return'';
      if(it.tipo==='modelo')return x.m?it.id+'!0!M':'';
      if(!x.n)return'';
      return it.id+'!'+x.n+'!'+(x.ok1?'A':x.ok?'R':'X')+(x.p?'P':'')+(!corto&&x.r?'!'+x.r:'')}).filter(Boolean);
    const s=[['D1',APP_ID+'.'+d.id,String(alu.g||'').replace(/[^A-Za-z]/g,'').slice(-1)||'-','-',e.ini?DEB.hora(e.ini):'-',e.fin?DEB.hora(e.fin):'-'].concat(par?['P']:[]).join('*')].concat(filas).join('~');
    return s+'~'+DEB.sum(s)},
  enlace(d,alu,e,par){let u=FORM_DEB+encodeURIComponent(DEB.resumen(d,alu,e,false,par));if(u.length>1900)u=FORM_DEB+encodeURIComponent(DEB.resumen(d,alu,e,true,par));if(u.length>1900)u=FORM_DEB+encodeURIComponent(DEB.resumen(d,alu,e,2,par));return u}
};
const debN=d=>d.items.filter(i=>i.tipo!=='info').length;
const debHechos=d=>{const e=EST[d.id];return e&&e.it?d.items.filter(it=>{const x=e.it[it.id];return x&&(x.n||x.m)}).length:0};
function identHTML(){return'<form class="ident" novalidate>'+
  '<label for="deb-grupo">Grupo<select id="deb-grupo"><option value="">Elige tu grupo</option><option>2ºA</option><option>2ºB</option></select></label></form>'}
function identBind(alCambiar){const g=$('#deb-grupo');g.value=ALU.g||'';
  const f=()=>{ALU={n:'',g:g.value};LS.set(APP.pre+'alumno',ALU);if(alCambiar)alCambiar()};
  g.addEventListener('change',f);$('.ident').addEventListener('submit',ev=>ev.preventDefault())}

/* Un día de deberes con «grupos:[…]» solo se ve en esos grupos; con «grupos:[]» está preparado pero sin publicar */
/* desde:'AAAA-MM-DDTHH:MM' oculta los deberes al alumnado hasta esa hora (el docente y el modo prueba los ven antes) */
/* 12/12/2026: siempre el más reciente primero (por fecha de «mandado», después por plazo). Antes salía el primero registrado, es decir, el más antiguo, y el banner y la tarjeta de portada mostraban su plazo. */
const debClave=x=>(x.mandado||'')+'|'+(x.plazo||'');
const debVisibles=()=>DEBERES.map((x,i)=>[x,i]).filter(q=>{const x=q[0];return !!x.acs===ACS&&(!x.grupos||x.grupos.includes(ALU.g))&&(!x.desde||TEST||REGISTRO||Date.now()>=new Date(x.desde).getTime())}).sort((a,b)=>debClave(a[0])<debClave(b[0])?1:debClave(a[0])>debClave(b[0])?-1:b[1]-a[1]).map(q=>q[0]);
/* Plazo, entrega y soluciones. La marca de entrega es «pulsó Empezar entrega» (en este dispositivo): no prueba que se enviara el formulario.
   El reloj es el del dispositivo. Las soluciones se abren al vencer el plazo, para todos. */
const DIAS=['dom','lun','mar','mié','jue','vie','sáb'],MESES=['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
const debF=ms=>{const d=new Date(ms);return DIAS[d.getDay()]+' '+d.getDate()+' '+MESES[d.getMonth()]};
const debH=ms=>{const d=new Date(ms),z=x=>String(x).padStart(2,'0');return z(d.getHours())+':'+z(d.getMinutes())};
const debTiene=d=>!!(d.plazo||d.legado);
const debPlazoMs=d=>d.plazo?new Date(d.plazo).getTime():0;
const debVencido=d=>!!d.legado||(!!d.plazo&&Date.now()>=debPlazoMs(d));
function debEst(d){const e=EST[d.id]||{};
  /* 18/11/2026: la app ya no muestra si se ha entregado (la marca local fallaba). La prueba de entrega es el correo que envía el formulario */
  if(debVencido(d))return{k:'venc'};
  return{k:'ab'}}
function debQuedan(d){const m=Math.floor((debPlazoMs(d)-Date.now())/60000);if(m<=0)return'';
  return m>=2880?Math.floor(m/1440)+' días':m>=60?Math.floor(m/60)+' h '+(m%60)+' min':m+' min'}
function debChip(d,s){const t={ab:'PLAZO ABIERTO',venc:'PLAZO TERMINADO'}[s.k];
  return'<span class="dchip '+s.k+'">'+t+'</span>'}
function debPlazoHTML(d,s){if(!d.plazo&&!d.mandado)return'';
  const q=s&&s.k==='ab'?debQuedan(d):'',man=d.mandado?debF(new Date(d.mandado+'T12:00').getTime()):'';
  return'<span class="dplz '+(s?s.k:'')+'">'+(man?'<span><small>MANDADOS</small><b>'+man+'</b></span>':'<span></span>')+'<span class="dar" aria-hidden="true">→</span>'+
    (d.plazo?'<span class="lim"><small>PLAZO MÁXIMO</small><b>'+debF(debPlazoMs(d))+', '+debH(debPlazoMs(d))+'</b>'+(q?'<em>Quedan '+q+'</em>':'')+'</span>':'<span></span>')+'</span>'}
function debEntTxt(d,s){const e=EST[d.id]||{};
  /* Plazo vencido: sin aviso. Esta app no sabe si se envió el formulario (pudo enviarse desde otro dispositivo); la prueba de entrega es el correo que manda el formulario */
  /* Plazo abierto: tampoco hay aviso; la entrega se comprueba con el correo que envía el formulario de Google */
  return''}
const debEntHTML=(d,s)=>{const t=debEntTxt(d,s);return t?'<span class="dent '+s.k+'">'+t+'</span>':''};
function debCard(x){const s=debEst(x),v=debVencido(x);
  return'<div class="card sesion dcard '+s.k+'" data-d="'+x.id+'" role="button" tabindex="0"><span class="dtop"><span class="f">'+x.titulo+'</span>'+debChip(x,s)+'</span>'+
    (v?'<button type="button" class="dsol" data-sol="'+x.id+'">VER SOLUCIONES</button>':'')+
    '<span class="t">'+x.ref+'</span>'+debPlazoHTML(x,s)+debEntHTML(x,s)+
    '<span class="muted">'+debHechos(x)+' de '+debN(x)+' apartados comprobados</span></div>'}
function debBanner(){const d=debVisibles().find(debTiene);if(!d)return'';const s=debEst(d),v=debVencido(d);
  const tit={ab:'HAY DEBERES NUEVOS',venc:'PLAZO TERMINADO'}[s.k];
  return'<div class="dban '+s.k+'"><span class="dbt">'+tit+'</span><span class="dbn">'+d.titulo+': '+d.ref+'</span>'+debPlazoHTML(d,s)+debEntHTML(d,s)+
    '<span class="dacc"><button type="button" class="btn pri" data-dgo="'+d.id+'">'+(s.k==='ab'?'Hacer los deberes':'Abrir los deberes')+'</button>'+(v?'<button type="button" class="dsol" data-dsol="'+d.id+'">VER SOLUCIONES</button>':'')+'</span></div>'}
function debHomeCard(){const V=debVisibles(),d=V.find(debTiene);
  if(!DEBERES.length)return'';   /* sin deberes en la app: los del libro están en la portada de cada bloque */
  if(!d)return'<button type="button" class="card sesion" data-deb><span class="f">Para casa</span><span class="t">Deberes</span><span class="muted">'+(!ALU.g?'Elige tu grupo en «Deberes» para ver los tuyos.':V.length?'Comprueba tus resultados y entrega los deberes. Últimos: '+V[0].titulo+'.':'Todavía no hay deberes. Aquí aparecerán por fecha cuando se manden en clase.')+'</span></button>';
  const s=debEst(d),v=debVencido(d);
  return'<div class="card sesion dcard dhome '+s.k+'" data-deb role="button" tabindex="0"><span class="dtop"><span class="f">Para casa'+(s.k==='ab'?'<span class="dnuevo">NUEVO</span>':'')+'</span>'+debChip(d,s)+'</span><span class="t">Deberes</span>'+
    (v?'<button type="button" class="dsol" data-dsol="'+d.id+'">VER SOLUCIONES</button>':'')+debPlazoHTML(d,s)+debEntHTML(d,s)+'</div>'}
function debBadge(){const d=debVisibles().find(debTiene);return d&&debEst(d).k==='ab'?'<span class="dnuevo">NUEVO</span>':''}
function debSolTxt(it){const t=it.tipo,v=it.sol;
  if(t==='num')return String(v).replace('.',',');
  if(t==='opc')return it.ops[v];
  if(t==='frac'){const s=v[1]===1?MN(v[0]):v[0]<0?'−'+F(-v[0],v[1]):F(v[0],v[1]);return it.ej?'por ejemplo, '+s:s}
  if(t==='sino')return v?'Sí':'No';
  if(t==='fact')return FA(v);
  if(t==='pot')return v[0]+'<sup>'+v[1]+'</sup>';
  if(t==='potn')return(v[0]<0?'(−'+(-v[0])+')':v[0])+'<sup>'+(v[1]<0?'−'+(-v[1]):v[1])+'</sup>';
  if(t==='lista')return v.join(', ');
  if(t==='poly')return UDH.A.fmt(v);
  return''}
function deberes(did,sub){
  const d=debVisibles().find(x=>x.id===did);if(d)return sub==='sol'?deberesSol(d):deberesDia(d);
  limpia();ruta={ses:null,ap:'deberes'};setHash('deberes');
  app.innerHTML='<h1>Deberes</h1>'+
   '<div class="card stack"><h2>Cómo funciona</h2><ol class="uso"><li>Haz los ejercicios en tu cuaderno, a mano.</li><li>Escribe aquí cada resultado y pulsa «Comprobar».</li><li>En los deberes con números propios, la app te asigna tus números al abrirlos: cada alumno tiene números distintos y se guardan en este dispositivo.</li>'+
   '<li>Si fallas, sale una pista. Si vuelves a fallar, sale el procedimiento: repítelo en tu cuaderno.</li><li>Al terminar, pulsa «Empezar entrega». Se abre un formulario con tu resumen: escribe tu correo electrónico y pulsa «Enviar». La entrega se hace al pulsar «Enviar». Si tienes que irte antes de terminar, usa «Empezar entrega parcial»: entrega lo que llevas hecho y después puedes seguir y entregarlo todo.</li><li><b>Comprueba en tu correo que te ha llegado la copia del formulario.</b> Si no te llega, no has entregado: vuelve a enviarlo.</li><li>Cuando termina el plazo, se abren las soluciones.</li></ol></div>'+
   '<div class="card stack"><h2>Tu grupo</h2>'+identHTML()+'<p class="muted">Se guarda solo en este dispositivo. Tu nombre no se guarda: lo escribes en el formulario al entregar.</p></div>'+
   '<h2>Deberes por fecha</h2>'+
   (!ALU.g?'<div class="card stack dsingrupo" role="alert" style="border:2px solid #b91c1c;background:#fef2f2;color:#7f1d1d"><p><b>Tienes que elegir tu grupo para poder ver los deberes que tienes.</b></p><p>Elígelo arriba, en «Tu grupo».</p></div>':debVisibles().length?'<div class="sesiones">'+debVisibles().map(x=>debTiene(x)?debCard(x):'<button type="button" class="card sesion" data-d="'+x.id+'"><span class="f">'+x.titulo+'</span><span class="t">'+x.ref+'</span>'+(x.limite?'<span class="muted">'+x.limite+'</span>':'')+'<span class="muted">'+debHechos(x)+' de '+debN(x)+' apartados comprobados</span></button>').join('')+'</div>'
    :'<div class="card stack"><p><b>Todavía no hay deberes.</b></p><p class="muted">Cuando se manden en clase aparecerán aquí, ordenados por fecha, con una casilla para comprobar cada resultado.</p></div>');
  identBind(()=>{const g=ALU.g;if(g!==ultG){ultG=g;deberes()}});let ultG=ALU.g;
  app.querySelectorAll('[data-d]').forEach(b=>{b.onclick=ev=>{if(ev.target.closest('[data-sol]'))return;deberes(b.dataset.d)};
    b.onkeydown=ev=>{if((ev.key==='Enter'||ev.key===' ')&&ev.target===b){ev.preventDefault();deberes(b.dataset.d)}}});
  app.querySelectorAll('[data-sol]').forEach(b=>b.onclick=ev=>{ev.stopPropagation();deberes(b.dataset.sol,'sol')});
}

function deberesDia(d){
  limpia();ruta={ses:null,ap:'deberes'};setHash('deberes-'+d.id);
  const e=EST[d.id]||(EST[d.id]={ini:0,fin:0,it:{}});if(!e.it)e.it={};
  if(d.gen&&!e.sd){e.sd=DEB.semilla();LS.set(APP.pre+'deb',EST)}
  debSemilla(d);
  const L=[];d.items.forEach(it=>{L.push(it);(d.gems||[]).filter(g=>g.par===it.id).forEach(g=>L.push(g))});
  const conClave=!d.gen||!!e.sd;
  /* Puertas (gate: «ID» = ese ítem resuelto o con procedimiento visto · «ID#2» = además, ayuda pedida) y gemelos «Hacer otro similar» (e.sg[padre] = cuántos se han abierto) */
  const gemelos=par=>(d.gems||[]).filter(g=>g.par===par);
  const gateOk=it=>{if(!it.gate)return true;const q=it.gate.split('#'),x=e.it[q[0]]||{};return q[1]?!!(x.ay||x.p||x.ok):!!(x.ok||x.p)};
  const ver=it=>{if(!gateOk(it))return false;if(!it.par)return true;if(d.otro)return gemelos(it.par).indexOf(it)<((e.sg&&e.sg[it.par])||0);const x=e.it[it.par];return!!(x&&x.p)};
  /* 18/11/2026: semáforo configurable por deberes (d.semP pregunta, d.sems opciones, d.semL frase); sin ellos, el de UD2 */
  const SEMS=d.sems||[[3,'🟢','Lo tengo claro: sé elegir la operación y explicar por qué.'],[2,'🟡','Casi: a veces dudo qué operación usar.'],[1,'🔴','Todavía no: no sé por dónde empezar.']];
  const semHTML='<div class="card stack dsem"><h2>¿Cómo te ha ido?</h2><p>'+(d.semP||'Antes de entregar: ¿cuánto has entendido de elegir la operación en un problema?')+'</p><div class="dsb" role="radiogroup" aria-label="Cómo te ha ido">'+
    SEMS.map(q=>'<button type="button" class="btn dsv" role="radio" aria-checked="'+(e.sem===q[0])+'" data-sem="'+q[0]+'"><span class="dsi" aria-hidden="true">'+q[1]+'</span><span>'+q[2]+'</span></button>').join('')+
    '</div><label class="lab" for="deb-fr">'+(d.semL||'Una frase (opcional): ¿qué ha sido lo más difícil?')+'<input id="deb-fr" type="text" maxlength="60" autocomplete="off"></label></div>';
  if(d.gen||d.fijo)DT.start(e,L);
  app.innerHTML='<div><p class="muted">Deberes: '+d.titulo+'</p><h1>'+d.ref+'</h1>'+(d.limite?'<p><b>'+d.limite+'</b></p>':'')+'<div id="deb-top" class="stack"></div></div>'+
   '<p><button type="button" class="btn" id="deb-volver">◀ Todos los deberes</button></p>'+(conClave?'<p class="drst"><button type="button" class="btn rst" data-rst>Empezar desde cero (borrar todas las respuestas)</button></p>':'')+
   '<div class="card stack"><h2>Tu grupo</h2>'+identHTML()+'</div>'+
   (d.gen?'<div class="card stack" id="deb-clave"></div>':'')+
   (d.fijo?'<div class="card stack"><p><b>Hazlos en tu cuaderno, en orden y sin mirar los apuntes.</b> Después escribe aquí cada resultado y pulsa «Comprobar».</p>'+
     '<p class="muted">Mientras tienes abiertos estos deberes, la pantalla no se apaga y la app anota cuánto tardas en cada apartado y si sales de esta página (no ve lo que haces fuera). Esos datos van en tu resumen al entregar.</p></div>':'')+
   (conClave?'<div class="stack">'+L.map((it,k)=>'<section class="card item'+(it.par?' dgem':'')+'" data-k="'+k+'"'+(it.par?' data-par="'+it.par+'"':'')+(ver(it)?'':' hidden')+'>'+
     (it.par?'<p class="dgt">Otro igual, con números nuevos. Hazlo en tu cuaderno sin mirar el procedimiento de arriba.</p>':'')+(it.enun?'<p class="enun">'+it.enun+'</p>':'')+(it.tipo==='info'?'':'<p class="q">'+it.et+'</p>')+
     (it.tipo==='info'?'<div class="dinfo">'+it.html+'</div>':it.tipo==='modelo'?'<div><button type="button" class="btn" data-ver>Ver solución</button></div><div class="fb sol" hidden>'+(it.proc||'')+'<label class="chk"><input id="deb-'+d.id+'-'+it.id+'" type="checkbox" data-m> La he comparado con la mía</label></div>'
      :(it.ayuda&&d.otro?'<p class="day"><button type="button" class="btn" data-ay>¿Por dónde empiezo?</button> <span class="dayt" hidden><b>Pista:</b> '+(it.pista||'')+'</span></p>':'')+'<form novalidate>'+(CAJA.html(it.tipo,it)?'<div class="cjw"><span>Tu respuesta</span>'+CAJA.html(it.tipo,it)+'</div>':'<label>'+DEB.campo[it.tipo]+((d.otro||d.sgn)?'<span class="cj-sgw" style="display:inline-flex;align-items:center;gap:.4em"><button type="button" class="btn cj-sg" data-sgt title="Cambiar el signo" aria-label="Cambiar el signo">±</button>':'')+'<input id="deb-'+d.id+'-'+it.id+'" type="text" aria-label="Tu respuesta" autocomplete="off"'+((d.otro||d.sgn)?' inputmode="decimal" enterkeyhint="done"':'')+'>'+((d.otro||d.sgn)?'</span>':'')+'</label>'+((d.otro||d.sgn)?'<p class="muted dsgt">¿Resultado negativo? Escribe el número y pulsa <b>±</b> para ponerle el signo menos.</p>':''))+'<button class="btn pri" type="submit">Comprobar</button></form><div class="fb" hidden></div>'+(d.otro?'<div class="dotro" hidden></div>':''))+
     '</section>').join('')+'</div>'
    :'')+
   (d.sem&&conClave?semHTML:'')+
   '<div class="card stack"><h2>Entrega</h2><div id="deb-ent"></div><p id="deb-estado"></p>'+
   '<p class="presets"><a class="btn pri" id="deb-enviar" target="_blank" rel="noopener">Empezar entrega</a><a class="btn" id="deb-parcial" target="_blank" rel="noopener">Empezar entrega parcial</a><button type="button" class="btn" id="deb-copiar">Copiar resumen</button></p><p id="deb-aviso" class="dfalta" hidden></p>'+
   '<p class="muted">Estos botones <b>no entregan nada</b>: abren un formulario con tu resumen ya escrito. La entrega se hace cuando escribes tu correo electrónico y pulsas «Enviar»; te llegará una copia a tu correo. «Empezar entrega parcial» es para cuando tengas que irte sin terminar: entrega lo que llevas hecho. Si el resumen sale vacío, pulsa «Copiar resumen» y pégalo tú.</p>'+
   '<p class="dcorreo" style="border:2px solid #b45309;background:#fffbeb;color:#1f1a14;border-radius:10px;padding:.6em .8em;margin:.4em 0"><b>Último paso: abre tu correo y comprueba que te ha llegado la copia del formulario.</b> Esa copia es la prueba de que has entregado. Si no te llega (mira también en «Spam»), la entrega no ha llegado: vuelve a enviarla.</p>'+
   '<label class="lab" for="deb-cod">Tu resumen<input id="deb-cod" class="cod" type="text" readonly></label></div>'+(conClave?'<p class="drst"><button type="button" class="btn rst" data-rst>Empezar desde cero (borrar todas las respuestas)</button></p>':'');
  const aviso=t=>{const a=$('#deb-aviso');a.textContent=t;a.hidden=!t};
  let falta='',modoP=false;
  const pintaTop=()=>{const te=$('#deb-top'),en=$('#deb-ent');if(!debTiene(d)){te.hidden=true;en.hidden=true;return}
    const s=debEst(d),v=debVencido(d);
    te.innerHTML='<span class="dfila">'+debChip(d,s)+'</span>'+debPlazoHTML(d,s)+(v?'<button type="button" class="dsol" id="deb-vs">VER SOLUCIONES</button>':'');
    en.innerHTML=debEntHTML(d,s);en.hidden=!en.innerHTML;
    const b=$('#deb-vs');if(b)b.onclick=()=>deberes(d.id,'sol')};
  /* Números propios: la app asigna una semilla aleatoria la primera vez que se abre el deber y la guarda en este dispositivo */
  const AVT='<p class="muted">Mientras tienes abiertos estos deberes, la pantalla no se apaga y la app anota, para comprobar que el trabajo es tuyo y para mejorar la app: cuánto tardas en cada apartado, si copias o pegas texto, si sales de esta página o cambias de ventana, tus pausas largas, el tamaño de la ventana y si usas pantalla táctil (no ve lo que haces fuera). Esos datos van en tu resumen al entregar y no cambian tu nota por sí solos.</p>';
  function pintaClave(){const c=$('#deb-clave');if(!c||!e.sd)return;
    c.innerHTML='<h2>Tus números</h2><p>Cada alumno tiene números distintos. Los tuyos ya están puestos (clave <b>'+e.sd.toString(36)+'</b>).</p>'+
      '<p class="muted">Se guardan solo en este dispositivo: si cambias de móvil u ordenador o borras los datos del navegador, te saldrán otros números y tendrás que empezar de nuevo.</p>'+AVT}
  function estado(){const h=debHechos(d);pintaTop();if(e.sd)pintaClave();
    falta=!ALU.g?'Falta elegir tu grupo (arriba, en «Tu grupo»).':!h?'Falta pulsar «Comprobar» en los apartados que hayas hecho (al menos uno).':d.sem&&!e.sem?'Falta marcar cómo te ha ido (semáforo «¿Cómo te ha ido?», justo antes de «Entrega»).':'';
    $('#deb-estado').textContent='Has comprobado '+h+' de '+debN(d)+' apartados.'+(falta?' '+falta:'');
    const a=$('#deb-enviar'),b=$('#deb-parcial');if(falta){a.removeAttribute('href');b.removeAttribute('href')}else{a.href=DEB.enlace(d,ALU,e);b.href=DEB.enlace(d,ALU,e,true)}a.removeAttribute('aria-disabled');b.removeAttribute('aria-disabled');
    $('#deb-estado').className=falta?'dfalta':''
    $('#deb-cod').value=falta?'':DEB.resumen(d,ALU,e,false,modoP)}
  function pinta(sec,it,x){const fb=$('.fb',sec);fb.hidden=false;
    if(x.ok){fb.className='fb good';fb.innerHTML='Correcto.'+(it.okx?'<br><span class="muted">'+it.okx+'</span>':'');sec.querySelectorAll('form input,form button').forEach(z=>z.disabled=true);vis();return}
    const cs=DEB.casi[x.u],pe=it.tipo==='poly'&&/^pe(\d+)$/.exec(x.u),mi=pe?((it.errs||[])[+pe[1]]||{}).m:it.msg&&it.msg[x.u],m=cs||(mi?'<b class="cno">No es correcto.</b> '+mi:it.esc&&x.u==='mal'?'<b class="cno">Te has equivocado. Corrígelo e inténtalo de nuevo.</b>':'<b class="cno">No es correcto.</b>');
    fb.className='fb '+(x.p?'sol':cs?'casi':'hint');
    fb.innerHTML=m+(x.p?(it.esc?' Mira la pizarra paso a paso (▶ avanza, ◀ vuelve):':' Procedimiento:')+'<br>'+(it.proc||'')+'<br><span class="muted">Repítelo en tu cuaderno y vuelve a probar.</span>':(x.u==='mal'||(it.esc&&x.u==='casi'))&&it.pista&&(!it.esc||x.f>=2)?' Pista: '+it.pista:'');
    fb.querySelectorAll('.pizarra').forEach(z=>REG.pizarraMM(z,+z.dataset.a,+z.dataset.b,z.dataset.k));
    if(!d.otro&&x.p&&!it.par)app.querySelectorAll('.dgem[data-par="'+it.id+'"]').forEach(g=>{g.hidden=false});vis()}
  function vis(){app.querySelectorAll('.item').forEach(sec=>{const it=L[+sec.dataset.k];if(!it)return;sec.hidden=!ver(it);
    const ot=$('.dotro',sec);if(!ot)return;const raiz=it.par||it.id,gs=gemelos(raiz),sg=(e.sg&&e.sg[raiz])||0,pos=it.par?gs.indexOf(it)+1:0,x=e.it[it.id]||{},ok=pos===sg&&sg<gs.length&&!!(x.ok||x.p);
    ot.hidden=!ok;if(!ok){ot.innerHTML='';return}
    if(!ot.firstChild){ot.innerHTML='<button type="button" class="btn pri">Hacer otro similar (números nuevos)</button>';
      ot.firstChild.onclick=()=>{(e.sg||(e.sg={}))[raiz]=sg+1;toca();LS.set(APP.pre+'deb',EST);vis();
        const nx=app.querySelector('.item[data-k="'+L.indexOf(gs[sg])+'"]');if(nx)try{nx.scrollIntoView({block:'start',behavior:'smooth'})}catch(_){nx.scrollIntoView()}}}})}
  const toca=()=>{const now=Date.now();if(!e.ini)e.ini=now;e.fin=now};
  app.querySelectorAll('.item').forEach(sec=>{const it=L[+sec.dataset.k],fb=$('.fb',sec);
    if(it.tipo==='modelo'){const ck=$('[data-m]',sec),bv=$('[data-ver]',sec);
      if(e.it[it.id]&&e.it[it.id].m){fb.hidden=false;ck.checked=true}
      bv.onclick=()=>{fb.hidden=false};
      ck.onchange=()=>{(e.it[it.id]||(e.it[it.id]={})).m=ck.checked?1:0;toca();LS.set(APP.pre+'deb',EST);estado()};return}
    if(it.tipo==='info')return;
    const x0=e.it[it.id];if(x0&&x0.n)pinta(sec,it,x0);
    const ay=$('[data-ay]',sec),ayt=$('.dayt',sec);if(ay){if(x0&&x0.ay)ayt.hidden=false;
      ay.onclick=()=>{const x=e.it[it.id]||(e.it[it.id]={n:0,f:0});x.ay=1;ayt.hidden=false;toca();LS.set(APP.pre+'deb',EST);vis();estado()}}
    CAJA.bind(sec);
    sec.querySelectorAll('[data-sgt]').forEach(bt=>bt.onclick=ev=>{ev.preventDefault();const n=bt.parentNode.querySelector('input'),v=n.value.trim().replace(/[−–]/g,'-');
      n.value=v.charAt(0)==='-'?v.slice(1):'-'+v;n.focus();n.dispatchEvent(new Event('input',{bubbles:true}))});
    $('form',sec).addEventListener('submit',ev=>{ev.preventDefault();const v=CAJA.leer($('form',sec));
      if(v===null){fb.hidden=false;fb.className='fb hint';fb.textContent=DEB.fmt[it.tipo]||'Revisa lo que has escrito.';return}
      if(!v.trim()){fb.hidden=false;fb.className='fb hint';fb.textContent='Escribe tu respuesta antes de comprobar.';return}
      const r=DEB.check(it,v);if(r==='fmt'){fb.hidden=false;fb.className='fb hint';fb.textContent=it.tipo==='poly'?UDH.A.check(v,it.sol,it).m:DEB.fmt[it.tipo]||'Revisa lo que has escrito.';return}
      const x=e.it[it.id]||(e.it[it.id]={n:0,f:0});if(x.ok)return;
      x.n=(x.n||0)+1;x.u=r;if(d.gen||d.fijo)DT.marca(e,x);
      if(r==='ok'){x.ok=1;if(x.n===1)x.ok1=1}
      else{if(!x.r){x.r=DEB.limpia(VARIAS(it.tipo)?v.replace(/;/g,'Y').replace(/=/g,'Q').replace(/\+/g,'p').replace(/\(/g,'A').replace(/\)/g,'Z'):it.tipo==='sols'?v.replace(/;/g,'x'):it.tipo==='ecu'?v.replace(/=/g,'Q').replace(/\+/g,'p').replace(/\(/g,'A').replace(/\)/g,'Z'):it.tipo==='poly'?v.replace(/\+/g,'p').replace(/\(/g,'A').replace(/\)/g,'Z').replace(/²/g,'^2').replace(/³/g,'^3'):v);if(r!=='mal')x.ec=r}if(r==='mal'||r==='otroden'||(it.esc&&r==='casi')||DEB.fallo[r]||(it.msg&&it.msg[r])||(it.tipo==='poly'&&/^pe\d/.test(r))){x.f=(x.f||0)+1;if(x.f>=(it.esc||2))x.p=1}}
      toca();LS.set(APP.pre+'deb',EST);pinta(sec,it,x);estado()})});
  $('#deb-volver').onclick=()=>deberes();
  [['#deb-enviar',false],['#deb-parcial',true]].forEach(([sel,par])=>$(sel).addEventListener('click',ev=>{const nom=par?'Empezar entrega parcial':'Empezar entrega';modoP=par;
    if(falta){ev.preventDefault();aviso(falta+(ALU.g?(conClave?(debHechos(d)?' Vuelve a pulsar «'+nom+'» cuando lo tengas.':' Pulsa «Comprobar» en cada apartado que hayas rellenado y vuelve a pulsar «'+nom+'».'):''):' Elígelo y vuelve a pulsar «'+nom+'».'));
      const t=!ALU.g?$('#deb-grupo'):debHechos(d)&&d.sem&&!e.sem?$('.dsem'):([...app.querySelectorAll('.item')].find(s=>!s.hidden&&!s.querySelector('[disabled]')&&[...s.querySelectorAll('input')].some(i=>i.value.trim()))||app.querySelector('.item'));
      if(t)try{t.scrollIntoView({block:'center',behavior:'smooth'})}catch(_){t.scrollIntoView()}return}
    if(d.gen||d.fijo)DT.upd();ev.currentTarget.href=DEB.enlace(d,ALU,e,par);$('#deb-cod').value=DEB.resumen(d,ALU,e,false,par);
    pintaTop();aviso((par?'Entrega PARCIAL (lo que llevas hecho hasta ahora). ':'')+'En el formulario: escribe tu correo electrónico y pulsa «Enviar». Después, abre tu correo y comprueba que te ha llegado la copia.'+(par?' Cuando termines, usa «Empezar entrega» para entregarlo todo.':'')+' Si no se ha abierto el formulario, pulsa «Copiar resumen» y pégalo tú.')}));
  $('#deb-copiar').onclick=()=>{const c=$('#deb-cod');if((d.gen||d.fijo)&&!falta){DT.upd();c.value=DEB.resumen(d,ALU,e,false,modoP)}if(!c.value){aviso(falta);return}
    const manual=()=>{c.focus();c.select();aviso('No se ha podido copiar: selecciona el texto de «Tu resumen» y cópialo a mano.')};
    try{navigator.clipboard.writeText(c.value).then(()=>aviso('Resumen copiado.'),manual)}catch(_){manual()}};
  /* Empezar desde cero: borra respuestas, intentos y tiempos de este día. Conserva la clave de números (mismo nombre = mismos números) y la marca de «Empezar entrega» si ya se pulsó.
     Confirmación en dos pulsaciones (sin diálogos del navegador). */
  app.querySelectorAll('[data-rst]').forEach(b=>{let t=0;const txt=b.textContent;
    b.onclick=()=>{if(!b.classList.contains('conf')){app.querySelectorAll('[data-rst]').forEach(z=>{z.classList.add('conf');z.textContent='¿Seguro? Pulsa otra vez para borrarlo todo'});
        clearTimeout(t);t=setTimeout(()=>app.querySelectorAll('[data-rst]').forEach(z=>{z.classList.remove('conf');z.textContent=txt}),5000);return}
      clearTimeout(t);DT.stop();const n={ini:0,fin:0,it:{}};if(e.sd)n.sd=e.sd;if(e.ent)n.ent=e.ent;EST[d.id]=n;LS.set(APP.pre+'deb',EST);
      deberesDia(d);try{scrollTo({top:0})}catch(_){}}});
  app.querySelectorAll('[data-sem]').forEach(b=>b.onclick=()=>{e.sem=+b.dataset.sem;toca();LS.set(APP.pre+'deb',EST);app.querySelectorAll('[data-sem]').forEach(z=>z.setAttribute('aria-checked',String(z===b)));estado()});
  const frs=$('#deb-fr');if(frs){frs.value=e.fr||'';frs.addEventListener('input',()=>{e.fr=frs.value.slice(0,60);LS.set(APP.pre+'deb',EST)})}
  pintaClave();identBind(estado);estado();vis();
}

function deberesSol(d){
  if(!debVencido(d))return deberesDia(d);
  limpia();ruta={ses:null,ap:'deberes'};setHash('deberes-'+d.id+'-sol');
  debSemilla(d);
  const s=debEst(d),e=EST[d.id]||{},I=e.it||{};
  const L=[];d.items.forEach(it=>{L.push(it);(d.gems||[]).filter(g=>g.par===it.id&&I[g.id]&&I[g.id].n).forEach(g=>L.push(g))});
  app.innerHTML='<div><p class="muted">Soluciones: '+d.titulo+'</p><h1>'+d.ref+'</h1><div class="stack"><span class="dfila">'+debChip(d,s)+'</span>'+debPlazoHTML(d,s)+'</div></div>'+
   '<p class="presets"><button type="button" class="btn" id="sol-dia">◀ Volver a los deberes de este día</button><button type="button" class="btn" id="sol-todos">◀ Todos los deberes</button></p>'+
   '<div class="card"><p>Compara con tu cuaderno. Pulsa cada apartado para ver el procedimiento. Si tu resultado no coincide, busca en qué paso cambia.</p>'+
   (d.gen?(e.sd?'<p class="muted">Son las soluciones de tus números.</p>':'<p class="muted"><b>Estos no son tus números.</b> Para ver las soluciones de los tuyos, entra primero en los deberes desde este dispositivo.</p>'):'')+'</div>'+
   '<div class="stack">'+L.map((it,k)=>(it.enun?'<p class="enun">'+it.enun+'</p>':'')+'<details class="dsl" data-k="'+k+'"><summary><span>'+(it.par?'Otro igual: ':'')+it.et+'</span>'+(debSolTxt(it)?'<span class="ans">= '+debSolTxt(it)+'</span>':'')+'</summary><div class="dpr"></div></details>').join('')+'</div>';
  $('#sol-dia').onclick=()=>deberesDia(d);$('#sol-todos').onclick=()=>deberes();
  app.querySelectorAll('.dsl').forEach(dt=>{const it=L[+dt.dataset.k],box=$('.dpr',dt);let hecho=false;
    dt.addEventListener('toggle',()=>{if(!dt.open||hecho)return;hecho=true;box.innerHTML=it.proc||'<p class="muted">Sin procedimiento escrito.</p>';
      box.querySelectorAll('.pizarra').forEach(z=>REG.pizarraMM(z,+z.dataset.a,+z.dataset.b,z.dataset.k))})});
}

/* ================= 5. NAVEGACIÓN ================= */
const app=$('#app');let ruta={ses:null,ap:null};
function setHash(h){try{history.replaceState(null,'','#'+h)}catch(e){try{location.hash=h}catch(_){}}}
function limpia(){DT.stop();CH.espera();activo=null;NAV=null;hookPaso=null;AJUSTA=null;document.documentElement.classList.remove('enpant');TM.close();RG.stop();if(exTick){clearInterval(exTick);exTick=null}SEC=null;pintaModo()}
function home(){
  limpia();ruta={ses:null,ap:null};setHash('');
  app.innerHTML=(TEST?'<p class="card"><b>Modo prueba.</b> Funciones del docente con datos aparte, reloj simulado (una franja de 50 min desde que entraste) y sin envíos. Entra en un bloque y elige grupo. Para salir: botón «Salir» en clase o cierra la pestaña.</p>':'')+'<h1>'+APP.titulo+'</h1>'+
   '<div class="inicio"><div class="card stack"><h2>Cómo se usa</h2><ol class="uso"><li>Elige un bloque y después un apartado.</li><li>Avanza paso a paso con «Siguiente». Si estás en casa, lee el recuadro «Explicación»; cuando no lo necesites, ocúltalo.</li><li>Compara tu cuaderno con la sección «Cuaderno» (arriba) y prepara el examen en «Examen».</li></ol>'+
   (APP.leyenda===false?'':'<p class="legend"><span class="chip a">primer número</span><span class="chip b">segundo número</span><span class="chip ok">lo que tienen en común</span></p>')+'</div>'+
   debHomeCard()+'</div>'+
   '<h2>Bloques</h2><div class="sesiones">'+SESIONES.map((s,k)=>s.id==='rp'||(ACS&&!apAcs(s).length)?'':'<button type="button" class="card sesion" data-s="'+s.id+'"><span class="f">'+(s.etq||'Bloque '+(k+1))+', '+s.fecha+'</span><span class="t">'+s.titulo+'</span><span class="muted">'+s.resumen+'</span></button>').join('')+'</div>'+
   '<p class="muted">Los visores y «Practica» no guardan tus respuestas. En «Deberes», tus intentos se quedan en este dispositivo y solo se envían cuando usas «Empezar entrega» o «Empezar entrega parcial» y pulsas «Enviar» en el formulario. Cuaderno: todo lo que tiene que haber en tu cuaderno. Examen: simulacro, práctica por tipo con comprobación y visores paso a paso. Clase: las pantallas de la clase, una detrás de otra; se avanza con las flechas del teclado.</p>'+
   (ACS?'':'<p class="presets">'+SESIONES.map((s,k)=>s.id==='rp'?'':'<button type="button" class="btn" data-g="'+s.id+'">Guion del docente: '+(s.etq||'bloque '+(k+1))+'</button>').join('')+'</p>');
  app.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>abrir(b.dataset.s));
  {const he=$('#home-ex',app);if(he)he.onclick=examen}
  app.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>abrir(b.dataset.g,'guion'));
  if($('[data-deb]',app))$('[data-deb]',app).onclick=ev=>{if(ev.target.closest('[data-dsol]'))return;deberes()};
  app.querySelectorAll('[data-dsol]').forEach(b=>b.onclick=ev=>{ev.stopPropagation();deberes(b.dataset.dsol,'sol')});
  {const c=$('[data-deb]',app);if(c)c.onkeydown=ev=>{if((ev.key==='Enter'||ev.key===' ')&&ev.target===c){ev.preventDefault();deberes()}}}
}
function abrir(sid,aid){
  const k=SESIONES.findIndex(s=>s.id===sid);if(k<0)return home();
  const ses=SESIONES[k];
  if(aid==='guion')return ACS?home():guion(ses);
  if(MODO==='clase')return clase(ses);
  if(aid==='cuaderno')return cuaderno(ses.id);
  const AA=apAcs(ses);if(!AA.length)return ACS?home():cuaderno(ses.id);
  const ap=AA.find(a=>a[0]===aid)||AA[0];
  limpia();SEC='examen';pintaModo();ruta={ses:ses.id,ap:ap[0]};setHash(ses.id+'-'+ap[0]);
  app.innerHTML='<div class="sestitle"><p class="muted">Preparar el examen: Entender</p><p class="muted">'+(ses.etq||'Bloque '+(k+1))+', '+ses.fecha+'</p><h1>'+ses.titulo+'</h1></div>'+
   '<div class="tabs" role="tablist">'+AA.map(a=>'<button type="button" role="tab" aria-selected="'+(a[0]===ap[0])+'" data-a="'+a[0]+'">'+a[1]+'</button>').join('')+'</div><section id="vista"></section>';
  app.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>abrir(ses.id,b.dataset.a));
  AP[ap[0]]($('#vista'),ses);
}

/* ================= PÁGINAS ABSOLUTAS (16/11/2026) =================
   Cada pulsación de «Siguiente» = 1 página, numerada en toda la unidad (bloques en el orden de carga, sin 'rp').
   Una pantalla ocupa (visor ? nº de pasos : 1) + revelados + copia + «después de copiar» páginas; los «Paso ▶» de los ejercicios no cuentan.
   Solo depende de la estructura (rev, cuad, tras, visor), la misma en todos los dispositivos: monitor y tableta numeran igual. */
let ENT=null;
const SUBN={portada:{es:'Portada'},practica:{es:'Práctica'},cierre:{es:'Cierre'}};
const subKey=p=>p.sub||(/-portada$/.test(p.id||'')?'portada':/-practica$/.test(p.id||'')?'practica':/-cierre$/.test(p.id||'')?'cierre':'');
function pgLen(ses,p){
  if(!p.visor)return 1;
  if(p.__pgLen)return p.__pgLen;
  let n=1;const sv=activo;
  try{const h=document.createElement('div');AP[p.visor[0]](h,ses,p.visor[1]||{});if(activo&&activo.len)n=activo.len()}catch(_){}
  activo=sv;p.__pgLen=n;return n}
function pgMapa(){
  if(pgMapa.m)return pgMapa.m;
  const B=[];let t=0;
  SESIONES.forEach(s=>{if(s.id==='rp'||!s.pantallas)return;const ini=t+1;
    const S=s.pantallas.map(p=>{const n=pgLen(s,p)+(p.rev?p.rev.length:0)+(p.cuad?1:0)+(p.tras?1:0),o={p:t+1,n};t+=n;return o});
    B.push({id:s.id,ses:s,ini,fin:t,S})});
  return pgMapa.m={B,tot:t}}
const pgDe=(sid,j,k)=>{const b=pgMapa().B.find(x=>x.id===sid);return b&&b.S[j]?b.S[j].p+(k||0):0};
function pgBusca(n){const m=pgMapa();n=Math.max(1,Math.min(m.tot,n|0));
  for(const b of m.B)if(n<=b.fin)for(let j=0;j<b.S.length;j++){const x=b.S[j];if(n<x.p+x.n)return{sid:b.id,j,k:n-x.p}}
  return null}
/* Índice de toda la unidad: bloque → subpuntos (grupos de pantallas seguidas con el mismo `sub`), cada uno con su página de inicio */
function pgIndice(){
  const m=pgMapa(),L=UDH.T;
  let h='<form class="pgir"><label>'+L({es:'Ir a la página'})+' <input type="number" inputmode="numeric" min="1" max="'+m.tot+'" class="pgin"></label> <span class="muted">1–'+m.tot+'</span> <button type="submit" class="btn pri">'+L({es:'Ir'})+'</button></form>';
  m.B.forEach(b=>{const s=b.ses;
    h+='<p class="pgb"><span class="pgr-n">'+b.ini+'</span><b>'+(s.fecha?s.fecha+', ':'')+s.titulo+'</b></p>';
    let ant=null;
    s.pantallas.forEach((p,j)=>{const k=subKey(p)||('#'+j);if(k===ant)return;ant=k;
      const cod=SUBN[k]||k.charAt(0)==='#'?'':'<b>'+k+'</b> ',nom=SUBN[k]?L(SUBN[k]):k.charAt(0)==='#'?p.titulo:((s.subs&&s.subs[k])||'');
      h+='<button type="button" class="btn pgrow" data-pg="'+b.S[j].p+'"><span class="pgr-n">'+b.S[j].p+'</span><span class="pgr-t">'+cod+nom+'</span></button>'})});
  return h}

/* Modo Clase: secuencia lineal de pantallas. Cada pulsación avanza: pasos del visor → revelados → «Copiar al cuaderno» → pantalla siguiente */
/* Chuleta del docente en otra ventana (../chuleta.js). Sin ese archivo, todo sigue igual */
const CH=window.CHU?CHU({nom:APP.id+(TEST?'-test':'')+'-chuleta',on:()=>REGISTRO,nav:()=>NAV}):{di(){},espera(){},abre(){}};
function clase(ses){
  const P=ses.pantallas,N=P.length;let i=0,r=0,pl=null,enIr=false,pgRef=null,ejS=null,VF=null,ejTxt='';
  try{const g=+localStorage.getItem(NS+APP.pre+'pos-'+ses.id);if(g>0&&g<N)i=g}catch(e){}
  const ent=ENT;ENT=null;if(ent&&ent.i>=0&&ent.i<N)i=ent.i;
  limpia();ruta={ses:ses.id,ap:'clase'};setHash(ses.id);RG.begin(ses.id);document.documentElement.classList.add('enpant');
  app.innerHTML='<section class="pant"><header><p class="kick"><button type="button" class="pgn" aria-label="Página" title="Ir a una página"></button><span class="kt"></span></p><h1></h1><span class="acs" hidden></span></header>'+
   '<div class="pidx card" hidden></div><div class="regpan card stack" hidden></div>'+(REGISTRO?'<div class="objpan card stack" hidden></div><div class="quedapan card" hidden></div>':'')+(TEST?'<div class="quedapan card testpan"><b>Modo prueba</b><span class="muted">franja simulada '+FRANJAS[0].join('-')+'</span><button type="button" class="btn" data-t="1">+1 min</button><button type="button" class="btn" data-t="5">+5 min</button><button type="button" class="btn" data-t="r">Reiniciar prueba</button><button type="button" class="btn" data-t="x">Salir</button></div>':'')+
   '<div class="pbody"><div class="pmain"><div class="pcuerpo stack"></div><div class="prevs stack"></div></div><aside class="pcuad" hidden></aside><div class="ptras stack" hidden></div></div>'+
   (REGISTRO?'<div class="plbar" hidden></div>':'')+
   '<footer class="pnav"><span class="grp navg"><button type="button" class="btn" data-n="prev">◀ <span class="lg">Anterior</span><span class="sh">Ant.</span></button><button type="button" class="btn ps-b" data-e="p" style="display:none">◀ Paso</button><button type="button" class="btn ps-b ps-n" data-e="n" style="display:none">Paso ▶</button><button type="button" class="btn pri" data-n="next"><span class="lg">Siguiente</span><span class="sh">Sig.</span> ▶</button></span>'+
   '<span class="pprog" aria-live="polite"></span>'+
   (REGISTRO?'<span class="rgst" aria-live="polite"></span>':'')+
   '<span class="grp">'+(REGISTRO?'<span class="plchip" hidden></span><span class="rgclk" title="Hora actual y minutos hasta el timbre" hidden></span><span class="gsel" role="group" aria-label="Grupo"><button type="button" class="btn" data-gr="2ºA">2ºA</button><button type="button" class="btn" data-gr="2ºB">2ºB</button></span>'+
   '<button type="button" class="btn" data-n="chu" title="Chuleta: abre en otra ventana lo que hay que explicar en cada página (con la pantalla en «Extender»)" aria-label="Abrir la chuleta">📋</button><button type="button" class="btn" data-n="obj" title="Objetivo del día y previsión" aria-label="Objetivo del día">🎯</button><button type="button" class="btn" data-n="int" title="Interrupción: aparta del tiempo de la pantalla lo que dure" aria-label="Interrupción">⚑</button><button type="button" class="btn" data-n="reg" title="Registro de tiempos: enviar las clases al formulario">📤</button>':'')+
   '<button type="button" class="btn ico" data-n="ini" title="Volver a la primera pantalla de la clase" aria-label="Volver a la primera pantalla">⇤</button>'+
   '<button type="button" class="btn ico" data-n="home" aria-label="Salir a la portada de la app" title="Salir a la portada de la app">⌂</button>'+
   '<button type="button" class="btn" data-n="idx" title="Ir a una pantalla" aria-label="Índice">☰</button></span></footer></section>';
  const e={k:$('.kick .kt',app),g:$('.pgn',app),h:$('.pant h1',app),b:$('.pbody',app),c:$('.pcuerpo',app),v:$('.prevs',app),a:$('.pcuad',app),p:$('.pprog',app),x:$('.pidx',app),
    bp:$('[data-n=prev]',app),bn:$('[data-n=next]',app),s:$('.acs',app),t:$('.ptras',app)};
  /* F4: índice ☰ a pantalla completa: al abrir .pidx se ocultan título y cuerpo (clase idxfull en .pant); al cerrar se reajusta el zoom, porque la pantalla se pintó con el cuerpo oculto */
  {const pa=$('.pant',app);new MutationObserver(()=>{pa.classList.toggle('idxfull',!e.x.hidden);if(e.x.hidden&&AJUSTA)AJUSTA()}).observe(e.x,{attributes:true,attributeFilter:['hidden']})}
  const R=()=>(P[i].rev?P[i].rev.length:0)+(P[i].cuad?1:0)+(P[i].tras?1:0);
  const vis=()=>P[i].visor&&activo;
  /* Página actual (absoluta) y paso a otro bloque de la unidad */
  function pgActual(){const m=pgMapa(),b=m.B.find(x=>x.id===ses.id);if(!b)return 0;const L=pgLen(ses,P[i]);
    return b.S[i].p+kAct(L)}
  /* Pulsación en curso dentro de la pantalla: el mismo índice que usa el guion (g) */
  const kAct=L=>P[i].visor?(r>0?L-1+r:(activo?activo.pos():0)):r;
  function chuleta(pg,tp){if(!REGISTRO)return;const p=P[i],L=pgLen(ses,p),k=kAct(L);let q=p,k2=k+1;
    if(k2>=L+R()){const j=otra(1);k2=0;if(j>=0)q=P[j];else{const m=pgMapa(),x=m.B.findIndex(b=>b.id===ses.id),y=x>=0&&m.B[x+1],v=y&&SESIONES.find(s=>s.id===y.id);q=v?v.pantallas.find(z=>!soloAlu(z)):null}}
    CH.di({id:p.id,k,pg,tp,tit:p.titulo,paso:ejTxt,g:(p.g||[])[k]||'',ej:!!p.ej,sig:q?{tit:q===p?'':q.titulo,g:(q.g||[])[k2]||''}:null})}
  const vecinoHay=d=>{const m=pgMapa(),x=m.B.findIndex(b=>b.id===ses.id);return x>=0&&!!m.B[x+d]};
  /* Pantallas solo alumno (alu:1): el docente (REGISTRO) las salta al navegar; pgMapa las sigue contando para que «pág. N» coincida en los dos modos */
  const soloAlu=p=>REGISTRO&&!!(p&&p.alu);
  const otra=d=>{let j=i+d;while(j>=0&&j<N&&soloAlu(P[j]))j+=d;return j>=0&&j<N?j:-1};
  function vecino(d){const m=pgMapa(),x=m.B.findIndex(b=>b.id===ses.id),y=m.B[x+d];if(x<0||!y)return false;
    const Q=(SESIONES.find(s=>s.id===y.id)||{}).pantallas||[];let j0=d>0?0:Q.length-1;while(j0>=0&&j0<Q.length&&soloAlu(Q[j0]))j0+=d;if(j0<0||j0>=Q.length)j0=d>0?0:Q.length-1;
    ENT=d>0?{i:j0}:{i:j0,fin:true};try{localStorage.setItem(NS+APP.pre+'pos-'+y.id,ENT.i)}catch(_){}abrir(y.id);return true}
  function salta(j,k){ir(j);if(P[j].visor){for(let q=0;q<k;q++)NAV.next()}else if(k>0){r=k;pinta();prog()}}
  function irPg(n){const t=pgBusca(n);if(!t)return;e.x.hidden=true;
    if(t.sid!==ses.id){ENT={i:t.j,k:t.k};try{localStorage.setItem(NS+APP.pre+'pos-'+t.sid,t.j)}catch(_){}abrir(t.sid);return}
    salta(t.j,t.k)}
  function pintaIdx(){e.x.innerHTML=pgIndice();const pg=pgActual();let act=null;
    e.x.querySelectorAll('[data-pg]').forEach(b=>{b.onclick=()=>irPg(+b.dataset.pg);if(+b.dataset.pg<=pg)act=b});if(act)act.classList.add('act');
    const f=$('.pgir',e.x);f.onsubmit=ev=>{ev.preventDefault();const v=parseInt($('.pgin',f).value,10);if(v>0)irPg(v)};
    if(act&&act.scrollIntoView)try{act.scrollIntoView({block:'nearest'})}catch(_){}}
  function prog(){
    if(vis()&&activo!==pl){pl=activo;if(!enIr&&r>0){r=0;pinta();return}}
    const pg=pgActual(),tp=pgMapa().tot;e.g.textContent=pg||'RP';e.g.hidden=false;if(REGISTRO&&pg)RG.pag(ses.id,i,pg-pgDe(ses.id,i,0));
    e.p.textContent=[REGISTRO&&pg?'pág. '+pg+' / '+tp:'',REGISTRO?(i+1)+' / '+N:'',vis()?'paso '+(activo.pos()+1)+'/'+activo.len():'',ejTxt].filter(Boolean).join(', ');e.p.title='Pantalla '+(i+1)+' de '+N;
    e.bp.disabled=otra(-1)<0&&r===0&&(!vis()||activo.atStart())&&!vecinoHay(-1);
    e.bn.disabled=otra(1)<0&&r===R()&&(!vis()||activo.atEnd())&&!vecinoHay(1);
    ajusta();plan();chuleta(pg,tp);
  }
  /* Barra del día: desde la pantalla con la que empezó hoy el grupo hasta el objetivo. Estás · deberías · timbre */
  function plan(){
    if(!REGISTRO)return;const bar=$('.plbar',app),ch=$('.plchip',app);if(!bar||!ch)return;const g=RG.grupo();
    if(!g){bar.hidden=true;ch.hidden=true;return}
    const trab=k=>RG.msPant(k,['exp','resp','copia','comp']);
    if(ses.id!=='rp'&&trab(i)>=10000)LS.set(APP.pre+'q-'+gidQ(g),{ses:ses.id,pid:infoPant(ses.id).pid[i],t:Date.now()});
    const ob=PROG.objetivo(ses.id,g);let J,src;
    if(ob){J=ob.j;src=ob.src}else{const pa=P[i].parte;J=P.reduce((m,p,k)=>p.parte===pa?k:m,i);src='sin plan para hoy: fin de la parte '+pa}
    const qt=PROG.minsTimbre(),qd=qt===null?null:qt-2,now=Date.now();
    /* La barra se congela cuando la clase arranca de verdad: primera pantalla con 10 s de trabajo. Hasta entonces, provisional */
    const key=APP.pre+'dia-'+PROG.hoy()+'_'+gidQ(g)+'_'+ses.id;let A=LS.get(key,null);
    const tramo=(i0,j1)=>{const s=[];for(let k=i0;k<=j1;k++){const e=PROG.est(ses.id,k);s.push([k,+e.nc.toFixed(2),+e.c.toFixed(2),e.t])}return s};
    if(!A&&trab(i)>=10000){const ya=trab(i)/60000;A={i0:i,t0:now-trab(i),disp:(qd===null?45:qd)+ya,J,seg:tramo(i,Math.max(i,J))};LS.set(key,A)}
    else if(A&&A.J!==J){A.J=J;A.seg=tramo(A.i0,Math.max(A.i0,J));LS.set(key,A)}
    const prov=!A,seg=A?A.seg:tramo(i,Math.max(i,J)),k0=seg[0][0],kN=seg[seg.length-1][0];
    const T=seg.reduce((s,x)=>s+x[1]+x[2],0)||1;
    /* Dónde estás: pantallas anteriores completas + avance dentro de la actual (pulsaciones o tiempo, lo que vaya más adelantado) */
    let est;
    if(i<k0)est=0;else if(i>kN)est=T;
    else{let st=0,x=null;for(const s of seg){if(s[0]===i){x=s;break}st+=s[1]+s[2]}
      const nr=P[i].rev?P[i].rev.length:0,vl=vis()?activo.len():0,u=(vl||1)+nr,d=(vl?activo.pos():0)+Math.min(r,nr);
      const tN=RG.msPant(i,['exp','resp','comp'])/60000,tC=RG.msPant(i,['copia'])/60000,enC=!!P[i].cuad&&r>=nr+1;
      const fN=enC?1:Math.max(d/u,Math.min(.95,x[1]?tN/x[1]:1)),fC=x[2]?(enC?Math.min(1,tC/x[2]):(r>nr?1:0)):0;
      est=st+x[1]*fN+x[2]*fC}
    const falta=Math.max(0,T-est),pc=v=>Math.max(0,Math.min(100,v/T*100)).toFixed(2)+'%';
    let hh='<div class="pl-tr">'+seg.map(s=>'<span class="pl-'+s[3]+'" style="flex:'+Math.max(.15,s[1])+'"></span>'+(s[2]?'<span class="pl-c" style="flex:'+s[2]+'"></span>':'')+'<i class="pl-sep"></i>').join('')+'</div>';
    hh+='<div class="pl-h" style="width:'+pc(est)+'"></div><span class="pl-ini">'+(k0+1)+'</span><span class="pl-fl">⚑ '+(J+1)+'</span>';
    if(qd!==null&&!prov){const fr=Math.min(1,(now-A.t0)/60000/Math.max(1,A.disp));hh+='<div class="pl-d" style="left:'+pc(T*fr)+'"><b>ritmo</b></div>'}
    if(qd!==null){const tb=est+qd;hh+='<div class="pl-t'+(tb>=T?' ok':'')+'" style="left:'+pc(tb)+'"><b>timbre</b></div>'}
    hh+='<div class="pl-m" style="left:'+pc(est)+'"><b>ahora</b></div>';
    bar.innerHTML=hh;bar.hidden=false;bar.classList.toggle('prov',prov);
    let lleg='';if(qd!==null){let acc=falta+0,k=J;if(qd>=falta){lleg=qd-falta<1?'justo al objetivo':'al objetivo con '+Math.round(qd-falta)+' min de margen'}
      else{let rest=qd,pos=est,st=0;for(const s of seg){const t=s[1]+s[2];if(st+t>pos+rest){k=s[0];break}st+=t}lleg=(k+1)+'. '+P[k].titulo}}
    const dif=qd===null?null:qd-falta,cl=i>J?'v':dif===null?'a':dif>=0?'v':dif>=-5?'a':'r';
    ch.className='plchip '+cl;ch.hidden=false;
    ch.textContent=i>J?'🎯 objetivo cumplido':'🎯 '+(J+1)+', faltan '+Math.round(falta)+(qd===null?', fuera de franja':', '+(dif>=0?'+':'−')+Math.abs(Math.round(dif)));
    ch.title='Objetivo: '+(J+1)+'. '+P[J].titulo+' ('+src+')'+(lleg?'. Al timbre: '+lleg:'')+(prov?'. Barra provisional hasta que empiece la clase':'');
    const op=$('.objpan',app);if(op&&!op.hidden)panelObj(J,src,falta,qd,lleg,A||{disp:qd===null?45:qd},T);
  }
  /* Oferta al elegir grupo: seguir donde lo dejamos y, antes, el repaso de inicio de la última copia hecha */
  function ofrecer(){const qp=$('.quedapan',app);if(!qp)return;const g=RG.grupo(),q=g?quedaGet(g):null;
    /* Preferente: la última clase del grupo con páginas absolutas (fin → seguir). Si no hay, lo de antes (última pantalla trabajada) */
    const PG=g&&ses.id!=='rp'?RG.ultimaPg(g):null,tPg=PG?pgBusca(PG.fin):null;
    if(!q&&!tPg){qp.hidden=true;return}const qs=tPg?tPg.sid:q.ses,S=SESIONES.find(x=>x.id===qs);if(!S){qp.hidden=true;return}
    const I=infoPant(qs),j=tPg?tPg.j:I.pid.indexOf(q.pid);if(j<0){qp.hidden=true;return}
    const fd=tPg?PG.fecha.split('-').reverse().slice(0,2).map(Number).join('/'):(d=>d.getDate()+'/'+(d.getMonth()+1))(new Date(q.t)),aqui=tPg?pgActual()===PG.seg:(q.ses===ses.id&&j===i);
    let rpj=-1;if(ses.id!=='rp'){const RP=SESIONES.find(x=>x.id==='rp');let c=null;for(let k=j-1;k>=0;k--){if(S.pantallas[k].cuad){c=S.pantallas[k].cuad.t;break}}
      if(RP&&c)rpj=RP.pantallas.findIndex(x=>x.kick==='Repaso de inicio: '+c)}
    if(aqui&&rpj<0){qp.hidden=true;return}
    const va=(sid,k)=>{try{localStorage.setItem(NS+APP.pre+'pos-'+sid,k)}catch(_){}qp.hidden=true;if(sid===ses.id)ir(k);else abrir(sid)};
    qp.innerHTML='<b>'+g+'</b>'+(rpj>=0?'<button type="button" class="btn" data-q="rp">Antes, repaso de inicio: '+SESIONES.find(x=>x.id==='rp').pantallas[rpj].kick.replace('Repaso de inicio: ','')+'</button>':'')+
      (aqui?'':tPg?'<button type="button" class="btn pri" data-q="s">▶ Seguir en pág. '+PG.seg+(PG.hoy?' (hoy':' ('+fd)+' acabamos en pág. '+PG.fin+')</button>':'<button type="button" class="btn pri" data-q="s">▶ Aquí nos quedamos ('+fd+'): '+(j+1)+'. '+S.pantallas[j].titulo+'</button>')+
      '<button type="button" class="btn" data-q="x" aria-label="Cerrar">✕</button>';
    qp.hidden=false;
    const b1=$('[data-q=rp]',qp),b2=$('[data-q=s]',qp);if(b1)b1.onclick=()=>va('rp',rpj);if(b2)b2.onclick=tPg?()=>{qp.hidden=true;irPg(PG.seg)}:()=>va(q.ses,j);$('[data-q=x]',qp).onclick=()=>{qp.hidden=true}}
  function panelObj(J,src,falta,qd,lleg,A,T){const op=$('.objpan',app),f=PROG.factores(),n2=x=>x.toFixed(2).replace('.',','),g=RG.grupo();
    op.innerHTML='<p><b>Objetivo de hoy, '+g+'</b>: '+(J+1)+'. '+P[J].titulo+' <span class="muted">('+src+')</span></p>'+
      '<p>Falta de plan: <b>'+Math.round(falta)+' min</b>'+(qd===null?', fuera de franja de clase':', quedan <b>'+Math.round(qd)+' min</b> útiles (timbre − 2)')+'</p>'+
      (lleg?'<p>Al timbre, a este ritmo: <b>'+lleg+'</b></p>':'')+
      '<p class="muted">Plan del día al empezar: '+Math.round(T)+' min de pantallas para '+Math.round(A.disp)+' min disponibles'+(T>A.disp?' → <b class="cno">no cabía</b>':'')+'.</p>'+
      '<p class="muted">Factores real / estimado: visor '+n2(f.v)+', fija '+n2(f.f)+', práctica '+n2(f.p)+', copia '+n2(f.c)+'. Las pantallas ya dadas por algún grupo usan su tiempo real.</p>'+
      '<p class="muted">Cambiar el objetivo solo para hoy:</p><div class="pidx">'+P.map((p,k)=>'<button type="button" class="btn'+(k===J?' pri':'')+'" data-oj="'+k+'">'+(k+1)+'. '+p.titulo+' <span class="muted">('+p.kick+')</span></button>').join('')+'</div>'+
      '<p><button type="button" class="btn" data-oj="-1">Volver al plan</button></p>';
    op.querySelectorAll('[data-oj]').forEach(b=>b.onclick=()=>{const k=+b.dataset.oj,kk=APP.pre+'obj-'+PROG.hoy()+'_'+g;
      if(k<0){try{localStorage.removeItem(NS+kk)}catch(e){}}else LS.set(kk,{ses:ses.id,hasta:infoPant(ses.id).pid[k]});op.hidden=true;plan()})}
  /* Encaja el contenido en el alto disponible: si sobra sitio, amplía hasta 1,3 (no en los visores, para que no cambie de tamaño a cada paso);
     si no cabe, reduce de 0,05 en 0,05 hasta que no desborde (mínimo 0,6; en el móvil 0,8 y se desliza, para que se pueda leer) */
  function ajusta(){const b=e.b,cabe=()=>b.scrollHeight<=b.clientHeight+2&&(!P[i].ejSel||b.scrollWidth<=b.clientWidth+2),pon=x=>b.style.setProperty('--fit',String(x));
    const calc=mx=>{pon(1);let f=1;if(cabe()){while(f<mx){const g=Math.round((f+0.025)*1000)/1000;pon(g);if(!cabe()){pon(f);break}f=g}}
      while(!cabe()&&f>(innerWidth<=640?0.8:0.6)){f=Math.round((f-0.025)*1000)/1000;pon(f)}return f};
    b.style.overflowY='hidden';
    if(P[i].visor&&r===0&&activo&&activo.scan){const a=activo,key=b.clientHeight+'x'+b.clientWidth;
      if(!VF||VF.a!==a||VF.k!==key){const L=[];a.scan(k=>{L[k]={f:calc(1.5),t:!!e.c.querySelector('.term:not(.paso)')}});
        const B=L.filter(x=>!x.t),sh=Math.min(...(B.length?B:L).map(x=>x.f));
        VF={a,k:key,fs:L.map(x=>x.t?Math.min(x.f,sh):sh)}}
      pon(VF.fs[activo.pos()]||1)}
    else if(P[i].ejSel&&ejS&&ejS.sel){/* mide con todos los renglones del apartado ya puestos: el tamaño no cambia de un paso a otro */
      const k=ejS.cur,sv=ejS.n[k],nv=ejS.nuevo;ejS.n[k]=P[i].ej[k].pasos.length;ejS.nuevo=null;e.c.innerHTML=P[i].cuerpo(r,ejS);
      const f=calc(2.2);ejS.n[k]=sv;ejS.nuevo=nv;e.c.innerHTML=P[i].cuerpo(r,ejS);pon(f)}
    else calc(P[i].ejSel?2.2:1.3);
    if(b.scrollHeight>b.clientHeight+2)b.style.overflowY='auto';trazaSx();if(!REGISTRO&&UDH.vozCabe)UDH.vozCabe(b.parentNode,b,ajusta)}
  AJUSTA=ajusta;
  function pinta(){
    const p=P[i],nr=p.rev?p.rev.length:0;
    if(!p.visor)e.c.innerHTML=typeof p.cuerpo==='function'?p.cuerpo(r,ejS):(p.cuerpo||'');
    const ocPaso=!p.ej||r<(p.ejR||0)||(p.ejHasta!=null&&r>p.ejHasta)||(!!p.ejSel&&!!ejS&&!ejS.sel);ejTxt='';{const g=$('.navg',app);if(g)g.classList.toggle('cuatro',!ocPaso)}
    app.querySelectorAll('.pnav [data-e]').forEach(b=>{b.style.display=ocPaso?'none':''});
    {const hd=e.h.parentNode,o=hd.querySelector('.hsel');if(o)o.remove();
      if(p.ejSel&&ejS&&ejS.sel){const d=document.createElement('div');d.className='hsel';const k=ejS.cur;{const pl=p.ej[k].q.replace(/<[^>]+>/g,'').length;d.className='hsel'+(p.ej[k].q.length>60&&!/class="ln"/.test(p.ej[k].q)?' txt'+(pl<=82?' mid':''):'')};d.innerHTML='<span class="hq2">'+'abcdefgh'[k]+') '+p.ej[k].q+'</span><button type="button" class="btn" data-e="r">Resto de ejemplos</button>';hd.appendChild(d);
        d.querySelector('[data-e=r]').onclick=()=>{ejS.sel=false;ejS.nuevo=null;pinta()}}}
    if(p.ej&&ejS){e.c.querySelectorAll('[data-ek]').forEach(li=>li.onclick=ev=>{if(ev.target.closest('.ps'))return;if(r>=1){const kk=+li.dataset.ek;ejS.foco=ejS.foco===kk?null:kk;pinta();return}ejS.cur=+li.dataset.ek;ejS.nuevo=null;if(p.ejSel)ejS.sel=true;pinta()});
      const k=ejS.cur,L=p.ej,tot=L.every((x,j)=>ejS.n[j]>=x.pasos.length);
      if(!ocPaso)ejTxt=tot?'todo corregido':'abcdefgh'[k]+') paso '+ejS.n[k]+'/'+L[k].pasos.length;
      if(ejS.nuevo)ejS.nuevo=null}
    e.v.innerHTML=(p.rev||[]).slice(p.rem?Math.max(0,Math.min(r,nr)-1):0,Math.min(r,nr)).map(h=>'<div class="rev">'+h+'</div>').join('');
    /* Dos columnas solo si la pantalla lo pide (lado:1) y lo destapado tiene texto; si no, todo a lo ancho y la explicación debajo */
    const rvTxt=(p.rev||[]).slice(0,Math.min(r,nr)).some(h=>String(h).replace(/<[^>]+>/g,'').replace(/&nbsp;/g,'').trim());
    $('.pmain',app).classList.toggle('dos',!!p.lado&&!p.visor&&!p.ej&&!p.solo&&rvTxt&&r>0&&r<=nr);
    const cu=!!p.cuad&&r===nr+1,tr=!!p.tras&&r===nr+(p.cuad?2:1);e.a.hidden=!cu;e.t.hidden=!tr;e.b.classList.toggle('con-cuad',cu||tr);e.b.parentNode.classList.toggle('copia',cu);
    if(cu){e.a.innerHTML='<p class="alc"><span>✎ '+(ses.etqCopia||'Copiar al cuaderno')+'</span>'+TM.html(ses.id+'-'+i,p.cmin)+'</p>'+cuadHTML(p.cuad)}
    if(tr)e.t.innerHTML=p.tras;
    e.s.hidden=!UDH.marcaCod(p)||r<UDH.marcaUmbral(p);
    RG.fase(i,tr?'comp':cu?'copia':(r>0||(ejS&&ejS.n.some(x=>x>0)))?'resp':'exp');
    TM.mira(cu?ses.id+'-'+i:null);
    if(!REGISTRO)UDH.vozPinta(app.querySelector('.pant'),UDH.vozTexto(p,r,ejS));
    if(window.RECS)RECS.pon($('.pant header',app),p.id,window.RECURSOS,r);
    prog();
  }
  function ir(j,fin){
    i=j;r=0;const p=P[i];ejS=p.ej?{n:p.ej.map(()=>0),cur:0,nuevo:null,sel:false}:null;try{localStorage.setItem(NS+APP.pre+'pos-'+ses.id,i)}catch(_){}
    e.k.textContent=p.kick;e.h.innerHTML=p.titulo;e.c.classList.toggle('visor',!!p.visor);e.x.hidden=true;activo=null;{const mc=UDH.marcaCod(p)||'';e.s.textContent=mc;e.s.style.fontSize=mc.length>4?'.62em':''}
    if(p.visor){enIr=true;e.c.innerHTML='';AP[p.visor[0]](e.c,ses,p.visor[1]||{});if(fin&&activo)activo.toEnd();enIr=false}
    /* Los ejemplos del visor suben a la cabecera, junto al título: el tablero gana una fila de alto */
    {const hd=e.h.parentNode,o=hd.querySelector('.hctl');if(o)o.remove();
      if(p.visor){const cc=e.c.querySelector('.stack>.c');if(cc&&cc.querySelector('.presets')){cc.classList.add('hctl');hd.appendChild(cc)}}}
    if(fin)r=R();pinta();try{window.scrollTo(0,0)}catch(_){}
  }
  function pasoN(){if(!ejS||r<(P[i].ejR||0)||(P[i].ejHasta!=null&&r>P[i].ejHasta)||(P[i].ejSel&&!ejS.sel))return;const L=P[i].ej;let k=ejS.cur;
    if(ejS.n[k]>=L[k].pasos.length){const nk=L.findIndex((x,j)=>j>k&&ejS.n[j]<x.pasos.length),pk=nk<0?L.findIndex(x=>false):nk;if(nk<0)return;k=nk;ejS.cur=k}
    ejS.n[k]++;ejS.nuevo={k,n:ejS.n[k]};pinta()}
  function pasoP(){if(!ejS||r<(P[i].ejR||0)||(P[i].ejHasta!=null&&r>P[i].ejHasta)||(P[i].ejSel&&!ejS.sel))return;let k=ejS.cur;if(ejS.n[k]===0){let pk=-1;for(let j=k-1;j>=0;j--)if(ejS.n[j]>0){pk=j;break}if(pk<0)return;k=pk;ejS.cur=k}
    ejS.n[k]--;ejS.nuevo=null;pinta()}
  $('[data-e=n]',app).onclick=pasoN;$('[data-e=p]',app).onclick=pasoP;
  NAV={pasoN,pasoP,next(){if(vis()&&!activo.atEnd())activo.next();else if(r<R()){r++;pinta()}else if(otra(1)>=0)ir(otra(1));else if(vecino(1))return;prog()},
       prev(){if(r>0){r--;pinta()}else if(vis()&&!activo.atStart())activo.prev();else if(otra(-1)>=0)ir(otra(-1),true);else if(vecino(-1))return;prog()}};
  hookPaso=prog;
  e.bp.onclick=()=>NAV.prev();e.bn.onclick=()=>NAV.next();
  $('[data-n=idx]',app).onclick=()=>{e.x.hidden=!e.x.hidden;if(!e.x.hidden)pintaIdx();const q=$('.regpan',app);if(q)q.hidden=true};
  e.g.onclick=()=>{e.x.hidden=!e.x.hidden;if(!e.x.hidden){pintaIdx();const q=$('.regpan',app);if(q)q.hidden=true;const f=$('.pgin',e.x);if(f)try{f.focus()}catch(_){}}};
  $('[data-n=ini]',app).onclick=()=>ir(0);$('[data-n=home]',app).onclick=home;
  if(REGISTRO){const pr=$('.regpan',app),cb=$('[data-n=chu]',app);cb.onclick=()=>{CH.abre(cb);cb.blur()};
    const pintaG=()=>{app.querySelectorAll('[data-gr]').forEach(b=>b.classList.toggle('pri',b.dataset.gr===RG.grupo()));const bi=$('[data-n=int]',app);bi.classList.toggle('pri',RG.enInter());bi.textContent=RG.enInter()?'⚑ Fin':'⚑';bi.title=RG.enInter()?'Pulsa para terminar la interrupción':'Interrupción: aparta del tiempo de la pantalla lo que dure';
      const ck=$('.rgclk',app),rl=RG.reloj();if(ck){ck.hidden=!rl;if(rl){ck.textContent=rl.hora+(rl.quedan!==null?', quedan '+rl.quedan+' min':'');ck.title=rl.fin?'Hora actual y minutos hasta el timbre de las '+rl.fin:'Hora actual (fuera de franja de clase)';ck.classList.toggle('ya',rl.quedan!==null&&rl.quedan<=5)}}const st=$('.rgst',app);if(st){st.textContent=RG.grupo()?'':RG.cerrada()?'⏹ Registro cerrado: pulsa el grupo para seguir':'⚠ Elige grupo';st.hidden=!!RG.grupo()}
      const n=RG.pendientes().filter(d=>d.id!==RG.actual()).length,br=$('[data-n=reg]',app);br.textContent=n?'📤 '+n:'📤';br.title=n?n+(n===1?' clase anterior sin enviar':' clases anteriores sin enviar'):'Registro de tiempos'};
    const nom=s=>{const x=SESIONES.find(z=>z.id===s);return x?(x.etq||s):s},noms=d=>(d.blq||[d.ses]).map(nom).join(' + ');
    const fecha=f=>f.split('-').reverse().slice(0,2).join('/');
    const mins=d=>Math.round(Object.keys(d.ag).filter(k=>!/_interr$/.test(k)).reduce((a,k)=>a+d.ag[k],0)/60000);
    function panel(){const P=RG.pendientes();
      pr.innerHTML='<p><b>Registro de tiempos de este navegador</b></p>'+
        (TEST?'<p class="muted"><b>Modo prueba</b>: no se envía nada al formulario y estos tiempos no se mezclan con los reales.</p>':FORM_REG?'':'<p class="muted">Todavía no hay formulario conectado: de momento puedes copiar el resumen. Nada se pierde: queda guardado aquí hasta que lo envíes.</p>')+
        (P.length?P.map(d=>'<div class="regrow"><span><b>'+fecha(d.fecha)+', '+d.grupo+'</b>: '+noms(d)+'; '+mins(d)+' min'+(()=>{const f=RG.frontera(d);return f?', hasta Ep. '+f.ep+(f.fases.indexOf('c')>=0?' (copia)':''):''})()+(()=>{const p=RG.pagina(d);return p?'; <b>fin pág. '+p.fin+' → seguir pág. '+p.seg+'</b>':''})()+(d.id===RG.actual()?' <span class="muted">(en curso)</span>':'')+(d.nEnv?' <span class="muted">(reenvío)</span>':'')+'</span>'+
          '<span class="grp">'+(FORM_REG&&!TEST?'<a class="btn pri" target="_blank" rel="noopener" data-rs="'+d.id+'" href="'+RG.enlace(d)+'">'+(d.id===RG.actual()?'Terminar y enviar':'Enviar al formulario')+'</a>':'<button type="button" class="btn" disabled title="Falta el enlace del formulario">Enviar al formulario</button>')+
          '<button type="button" class="btn" data-rc="'+d.id+'">'+(d.id===RG.actual()?'Terminar y copiar':'Copiar')+'</button></span><span class="rgok" data-rq="'+d.id+'" hidden>¿Se ha enviado bien? <button type="button" class="btn pri" data-rok="'+d.id+'">Sí</button><button type="button" class="btn" data-rno="'+d.id+'">Todavía no</button></span></div>').join('')
          :'<p class="muted">No hay clases pendientes de enviar.</p>')+
        '<p class="muted">Enviadas desde este navegador: '+RG.enviadas()+'.</p><textarea class="regtxt" readonly rows="3" hidden></textarea>';
      const lista=Object.fromEntries(P.map(d=>[d.id,d]));
      pr.querySelectorAll('[data-rs]').forEach(a=>a.addEventListener('click',()=>{if(a.dataset.rs===RG.actual())RG.terminar();const q=pr.querySelector('[data-rq="'+a.dataset.rs+'"]');if(q)q.hidden=false}));
      pr.querySelectorAll('[data-rok]').forEach(b=>b.onclick=()=>{RG.marcaEnviado(b.dataset.rok);panel();pintaG()});
      pr.querySelectorAll('[data-rno]').forEach(b=>b.onclick=()=>{b.parentNode.hidden=true});
      pr.querySelectorAll('[data-rc]').forEach(b=>b.onclick=()=>{if(b.dataset.rc===RG.actual()){RG.terminar();const o=LS.get(APP.pre+'reg',{});if(o[b.dataset.rc])lista[b.dataset.rc]=o[b.dataset.rc]}const t=RG.texto(lista[b.dataset.rc]),ta=$('.regtxt',pr);ta.value=t;ta.hidden=false;
        const ok=()=>{b.textContent='Copiado';const q=pr.querySelector('[data-rq="'+b.dataset.rc+'"]');if(q)q.hidden=false};
        try{navigator.clipboard.writeText(t).then(ok,()=>{ta.focus();ta.select()})}catch(_){ta.focus();ta.select()}});
    }
    $('[data-n=reg]',app).onclick=()=>{pr.hidden=!pr.hidden;if(!pr.hidden){e.x.hidden=true;panel()}};
    app.querySelectorAll('[data-gr]').forEach(b=>b.onclick=()=>{RG.setGrupo(b.dataset.gr);pintaG();ofrecer()});
    $('[data-n=int]',app).onclick=()=>{RG.inter(!RG.enInter());pintaG()};
    $('[data-n=obj]',app).onclick=()=>{const op=$('.objpan',app);op.hidden=!op.hidden;if(!op.hidden){e.x.hidden=true;pr.hidden=true;if(!RG.grupo()){op.innerHTML='<p class="muted">Elige primero el grupo (2ºA o 2ºB) para ver el objetivo del día.</p>'}else plan()}};
    RG.cb=()=>{if($('[data-n=reg]',app)){pintaG();plan()}};pgRef=pintaG;PROG.reset();}
  ir(i,!!(ent&&ent.fin));if(ent&&ent.k>0){if(P[i].visor){for(let q=0;q<ent.k;q++)NAV.next()}else{r=ent.k;pinta();prog()}}
  if(REGISTRO&&RG.grupo())ofrecer();
  if(TEST)app.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{const t=b.dataset.t;
    if(t==='1'||t==='5'){window.__testOff(+t*60000);if(pgRef)pgRef();prog();return}
    RG.stop();
    try{Object.keys(localStorage).filter(k=>k.indexOf(APP.pre+'test:')===0).forEach(k=>localStorage.removeItem(k));[APP.pre+'test-ini',APP.pre+'test-off'].forEach(k=>sessionStorage.removeItem(k));if(t==='x')sessionStorage.removeItem(APP.pre+'test')}catch(_){}
    try{history.replaceState(null,'',location.pathname+location.search)}catch(_){}location.reload()});
}

/* Guion del docente: todas las pantallas con minutos, notas y lo que se copia */
function medida(k){if(!REGISTRO)return'';const m=TM.stat(k);return m?'; medido: '+m.min.toFixed(1).replace('.',',')+' min de media ('+m.n+(m.n===1?' uso':' usos')+')':''}
function verB2(){
  const ok=k=>typeof AP[k]==='function';let sinCaja=false;
  try{const t=document.createElement('section');t.className='pant';t.style.cssText='position:absolute;visibility:hidden';t.innerHTML='<div class="explain"></div>';document.body.appendChild(t);sinCaja=getComputedStyle(t.firstChild).display==='none';t.remove()}catch(e){}
  const m=b=>b?'✓':'✗';
  return'<p class="muted" id="ver-b2"><b>Versión del bloque 2:</b> orden '+REG.BLQ2.map(b=>b[0]).join(', ')+'; visor de barras '+m(ok('suma'))+'; visor del cuadrado '+m(ok('producto')&&ok('cociente'))+'; modo Clase sin la caja «Qué hago / Por qué / Ojo» '+m(sinCaja)+'</p>'}
function guion(ses){
  limpia();ruta={ses:ses.id,ap:'guion'};setHash(ses.id+'-guion');
  const tot={};
  /* Estados que se ven en clase en cada pulsación: pasos del visor, respuestas, «Copiar al cuaderno», «después de copiar».
     r de cada estado (para el círculo del dossier ACS): pasos del visor → 0; respuesta k → k; copia → nr+1; después de copiar → nr+2 (o nr+1 sin copia) */
  function estados(p){const L=[],nr=p.rev?p.rev.length:0;
    if(p.visor){const h=document.createElement('div');AP[p.visor[0]](h,ses,p.visor[1]||{});const a=activo;
      for(let k=0;k<a.len();k++){if(k)a.next();const w=$('.work',h);L.push({et:'Paso '+(k+1)+' de '+a.len(),r:0,html:'<div class="work">'+w.innerHTML+'</div>'})}activo=null}
    else L.push({et:nr?'Pregunta':'Pantalla',r:0,html:typeof p.cuerpo==='function'?p.cuerpo(0):(p.cuerpo||'')});
    (p.rev||[]).forEach((x,k)=>{const cu=typeof p.cuerpo==='function'?p.cuerpo(k+1):(p.cuerpo||'');
      L.push({et:'Respuesta'+(nr>1?' '+(k+1):''),r:k+1,html:p.visor?x:p.solo?cu:'<div class="dos"><div class="stack">'+cu+'</div><div class="stack">'+(p.rev.slice(p.rem?k:0,k+1).map(z=>'<div class="rev">'+z+'</div>').join(''))+'</div></div>'})});
    if(p.cuad)L.push({et:(ses.etqCopia||'Copiar al cuaderno')+', '+p.cmin+' min',r:nr+1,cu:1,html:'<div class="pcuad"><p class="alc"><span>✎ '+(ses.etqCopia||'Copiar al cuaderno')+'</span></p>'+cuadHTML(p.cuad)+'</div>'});
    if(p.tras)L.push({et:'Después de copiar',r:nr+(p.cuad?2:1),html:p.tras});
    return L}
  const bloques=ses.pantallas.map((p,j)=>{const w=p.cuad?palabras(p.cuad):0;const t=tot[p.parte]||(tot[p.parte]={m:0,w:0});t.m+=p.min||0;t.w+=w;t.c=(t.c||0)+(p.cmin||0);
    const E=estados(p),g=p.g||[];
    return'<section class="card gscr"><div><p class="muted">'+p.kick+', parte '+p.parte+'</p><h2>'+(j+1)+'. '+p.titulo+(p.alu?' <span class="chip">solo alumno</span>':'')+'</h2><p class="muted">'+(p.min||'')+' min'+(p.cuad?' + '+p.cmin+' min de copia ('+w+' palabras)'+medida(ses.id+'-'+j):'')+' <span class="real" data-j="'+j+'"></span></p>'+
      (UDH.marcaCod(p)?'<p><span class="chip ok">Dossier '+UDH.marcaCod(p)+'</span>'+(p.dos?' <span class="muted">'+p.dos+'</span>':'')+'</p>':'')+'</div>'+
      E.map((x,k)=>'<div class="grow"><div class="gmini"><div class="mi"><p class="kick">'+p.kick+'</p>'+(x.cu?'':'<h1>'+p.titulo+'</h1>')+x.html+'</div></div>'+
        '<div class="gtxt"><span class="gq">'+(pgDe(ses.id,j,k)?'Pág. '+pgDe(ses.id,j,k)+', ':'')+'Pulsación '+(k+1)+': '+x.et+(UDH.marcaCod(p)&&x.r>=UDH.marcaUmbral(p)?' <span class="gacs">● '+UDH.marcaCod(p)+'</span>':'')+'</span><p>'+(g[k]||'<span class="muted">Sin texto de guion para esta pulsación.</span>')+'</p></div></div>').join('')+
      (p.nota?'<p class="muted gnota"><b>Notas de diseño:</b> '+p.nota+'</p>':'')+'</section>'}).join('');
  app.innerHTML='<div><p class="muted">Guion del docente</p><h1>'+ses.titulo+'</h1></div>'+
   '<p>'+Object.keys(tot).map(k=>'<b>Parte '+k+'</b>: '+tot[k].m+' min estimados, '+tot[k].w+' palabras al cuaderno, '+tot[k].c+' min de copia de media').join(' &nbsp;|&nbsp; ')+'</p>'+
   (REGISTRO&&ses.id==='s3'?verB2():'')+
   '<p class="muted">Cada fila es una pulsación de «Siguiente» en modo Clase: a la izquierda, lo que se proyecta; a la derecha, lo que se dice en ese momento. En clase no se proyecta la explicación de los visores: bajo el dibujo solo sale el término del paso, «Paso n» o «Comprobamos»; la explicación la das tú. El círculo verde ● marca las pulsaciones en que el dossier adaptado tiene algo que rellenar, en el orden de la hoja impresa. Los minutos de copia son una media estimada, pendiente de cronometrar. La app recuerda en qué pantalla te quedaste.</p>'+
   '<p class="muted">Registro de tiempos de clase en este navegador: <b>'+(REGISTRO?'activado':'desactivado')+'</b>. <button type="button" class="btn" id="reg-doc">'+(REGISTRO?'Desactivar':'Activar (solo en el ordenador del aula)')+'</button></p><p class="muted" id="reg-fuente"></p>'+
   '<div class="stack">'+bloques+'</div>';
  const escala=()=>{app.querySelectorAll('.gmini').forEach(m=>{const i=m.firstChild;i.style.transform='scale('+(m.clientWidth/i.offsetWidth)+')'});trazaSx()};
  escala();AJUSTA=escala;
  if(REGISTRO)RG.todos().then(({fuente,docs})=>{const pre=ses.id+'_',PID=infoPant(ses.id).pid,D=docs.filter(d=>d&&d.ag&&Object.keys(d.ag).some(k=>k.indexOf(pre)===0));if(!D.length)return;
    const f1=$('#reg-fuente');if(f1)f1.textContent='Tiempos reales registrados en este navegador: '+D.length+(D.length===1?' clase':' clases')+'. Cada pantalla: tiempo medio por grupo, sin contar interrupciones.';
    const FS=['exp','resp','copia','comp'],mn=x=>(x/60000).toFixed(1).replace('.',',');
    app.querySelectorAll('.real').forEach(el=>{const j=+el.dataset.j,por={},ints=[];
      D.forEach(d=>{const t=FS.reduce((a,f)=>a+(d.ag[pre+PID[j]+'_'+f]||0),0),it=d.ag[pre+PID[j]+'_interr']||0;
        if(t||it){(por[d.grupo]||(por[d.grupo]=[])).push({t,f:FS.map(f=>d.ag[pre+PID[j]+'_'+f]||0)});if(it)ints.push(it)}});
      const gs=Object.keys(por).sort();if(!gs.length)return;
      el.textContent='real: '+gs.map(g=>mn(por[g].reduce((a,x)=>a+x.t,0)/por[g].length)+' ('+g+')').join(', ')+(ints.length?'; ⚑ '+mn(ints.reduce((a,x)=>a+x,0)/ints.length):'');
      el.title=gs.map(g=>g+': '+FS.map((f,k)=>f+' '+mn(por[g].reduce((a,x)=>a+x.f[k],0)/por[g].length)).join(', ')).join('  |  ')})});
  $('#reg-doc').onclick=()=>{if(TEST)return;REGISTRO=!REGISTRO;try{localStorage.setItem(APP.pre+'docente',REGISTRO?'1':'0')}catch(e){}guion(ses)};
}
/* ===== EX-MOTOR: aritmética exacta, árbol de expresión y generador de pasos (sin DOM) ===== */
const Q={
  g:(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){const t=a%b;a=b;b=t}return a},
  red(f){let n=f[0],d=f[1];if(d<0){n=-n;d=-d}const g=Q.g(n,d)||1;return[n/g,d/g]},
  add:(x,y)=>Q.red([x[0]*y[1]+y[0]*x[1],x[1]*y[1]]),
  sub:(x,y)=>Q.red([x[0]*y[1]-y[0]*x[1],x[1]*y[1]]),
  mul:(x,y)=>Q.red([x[0]*y[0],x[1]*y[1]]),
  div(x,y){if(y[0]===0)throw new Error('div0');return Q.red([x[0]*y[1],x[1]*y[0]])},
  eq:(x,y)=>x[1]!==0&&y[1]!==0&&x[0]*y[1]===y[0]*x[1],
  isRed:x=>x[1]>0&&Q.g(x[0],x[1])===1,
  neg:x=>[-x[0],x[1]]
};
let exRnd=()=>Math.random();
const exR=(a,b)=>a+Math.floor(exRnd()*(b-a+1)),exPick=a=>a[exR(0,a.length-1)];
/* Nodos: número {k:'n',v:[n,d],raw,nr} · operación {k:'b',o,l,r} · paréntesis {k:'p',e,br,tk} */
const nL=(n,d,o)=>({k:'n',v:[n,d===undefined?1:d],raw:!!(o&&o.raw),nr:!!(o&&o.nr)});
const nB=(o,l,r)=>({k:'b',o,l,r});
const nP=(tk,br)=>({k:'p',e:nT(tk),br:br||'(',tk});
const exLeaf=x=>Array.isArray(x)?nL(x[0],x[1]):typeof x==='number'?nL(x,1):x;
function nT(tk){
  const it=[exLeaf(tk[0])],op=[];
  for(let i=1;i<tk.length;i+=2){op.push(tk[i]);it.push(exLeaf(tk[i+1]))}
  const I=[it[0]],O=[];
  for(let i=0;i<op.length;i++){if(op[i]==='·'||op[i]===':')I[I.length-1]=nB(op[i],I[I.length-1],it[i+1]);else{O.push(op[i]);I.push(it[i+1])}}
  let t=I[0];for(let i=0;i<O.length;i++)t=nB(O[i],t,I[i+1]);return t}
function ev(n){
  if(n.k==='n')return Q.red(n.v);if(n.k==='p')return ev(n.e);
  const a=ev(n.l),b=ev(n.r);
  return n.o==='+'?Q.add(a,b):n.o==='−'?Q.sub(a,b):n.o==='·'?Q.mul(a,b):Q.div(a,b)}
/* Evaluaciones equivocadas a propósito (para reconocer errores típicos) a partir de la lista de términos */
function tokV(x,mode){return Array.isArray(x)?Q.red(x):typeof x==='number'?[x,1]:tokEv(x.tk,mode)}
function exFlat(tk){const o=[];tk.forEach(x=>{if(x&&x.k==='p')exFlat(x.tk).forEach(y=>o.push(y));else o.push(x)});return o}
function tokEv(tk,mode){
  if(mode==='normal')return ev(nT(tk));
  if(mode==='nopar')return ev(nT(exFlat(tk)));
  const op=[],v=[tokV(tk[0],mode)];
  for(let i=1;i<tk.length;i+=2){op.push(tk[i]);v.push(tokV(tk[i+1],mode))}
  const ap=(o,a,b)=>o==='+'?Q.add(a,b):o==='−'?Q.sub(a,b):o==='·'?Q.mul(a,b):Q.div(a,b);
  if(mode==='flat'){let r=v[0];for(let i=0;i<op.length;i++)r=ap(op[i],r,v[i+1]);return r}
  /* 'asoc': igual que la jerarquía correcta, pero las series de · y : se hacen de derecha a izquierda */
  const V=[v[0]],O=[];let run=[v[0]],ro=[];
  const cierra=()=>{let r=run[run.length-1];for(let i=run.length-2;i>=0;i--)r=ap(ro[i],run[i],r);V[V.length-1]=r;run=[];ro=[]};
  for(let i=0;i<op.length;i++){
    if(op[i]==='·'||op[i]===':'){ro.push(op[i]);run.push(v[i+1])}
    else{cierra();O.push(op[i]);V.push(v[i+1]);run=[v[i+1]];ro=[]}}
  cierra();let r=V[0];for(let i=0;i<O.length;i++)r=ap(O[i],r,V[i+1]);return r}
/* Un menos delante de un paréntesis con + o − dentro: se quita el paréntesis sin cambiar los signos */
function tokSigno(tk){
  const o=[];let hay=false;
  tk.forEach((x,i)=>{if(x&&x.k==='p'&&tk[i-1]==='−'&&x.tk.some(y=>y==='+'||y==='−')){hay=true;exFlat(x.tk).forEach(y=>o.push(y))}else if(x&&x.k==='p')o.push(nP(tokSigno(x.tk).t,x.br));else o.push(x)});
  return{t:o,hay}}
/* ---------- Dibujo ---------- */
const exN=(h,cls)=>'<span class="exn'+(cls?' '+cls:'')+'">'+h+'</span>';
function exFr(v){const n=Math.abs(v[0]),d=v[1];return d===1?String(n):F(n,d)}
function rl(n,pos,po,hl){
  if(n===hl&&n.k==='n'){return['<span class="exg">'+rl({...n},pos,po,null).join('')+'</span>']}
  if(n.k==='n'){const neg=n.v[0]<0,h=exFr(n.v);
    if(!neg)return[exN(h)];
    return(pos==='r'||po==='·'||po===':')?[exN('(−'+h+')')]:[exN('−'+h)]}
  if(n.k==='p'){const inner=rl(n.e,null,null,hl).join('');return[(n.br==='['?b3k:b3p)(inner)]}
  const a=rl(n.l,'l',n.o,hl).concat(['<span class="sg">'+n.o+'</span>'],rl(n.r,'r',n.o,hl));
  if(n===hl)return[(n.o==='·'||n.o===':'?b3y:b3z)(a.join(''))];
  return a}
const exLine=(t,hl)=>b3l.apply(null,rl(t,null,null,hl));
/* ---------- Árbol: sustituir, limpiar, buscar ---------- */
function rep(t,x,nw){if(t===x)return nw;if(t.k==='b')return{...t,l:rep(t.l,x,nw),r:rep(t.r,x,nw)};if(t.k==='p')return{...t,e:rep(t.e,x,nw)};return t}
function clean(t){
  if(t.k==='n')return t.raw&&Q.isRed(t.v)?{...t,raw:false}:t;
  if(t.k==='b')return{...t,l:clean(t.l),r:clean(t.r)};
  const e=clean(t.e);if(e.k==='n'&&!e.raw)return e;return{...t,e}}
function innerP(t){if(t.k==='p')return innerP(t.e)||t;if(t.k==='b')return innerP(t.l)||innerP(t.r);return null}
function nested(t){if(t.k==='p')return hasP(t.e)||nested(t.e);if(t.k==='b')return nested(t.l)||nested(t.r);return false}
function hasP(t){return t.k==='p'||(t.k==='b'&&(hasP(t.l)||hasP(t.r)))}
function ready(t,a){if(t.k==='b'){if(t.l.k==='n'&&t.r.k==='n')a.push(t);else{ready(t.l,a);ready(t.r,a)}}else if(t.k==='p')ready(t.e,a);return a}
function rawLeaf(t){if(t.k==='n')return t.raw&&!Q.isRed(t.v)?t:null;if(t.k==='b')return rawLeaf(t.l)||rawLeaf(t.r);return rawLeaf(t.e)}
function hasAdd(t){return t.k==='b'&&((t.o==='+'||t.o==='−')||hasAdd(t.l)||hasAdd(t.r))}
const FX=v=>exFr(v);
const SG=v=>(v[0]<0?'−':'');
/* ---------- Siguiente operación ---------- */
const mn=n=>String(n).replace('-','−');
const mp=n=>n<0?'('+mn(n)+')':String(n);
function nextOp(cur){
  const P=innerP(cur),sc=P?P.e:cur;
  const dentro=P?' Primero lo de dentro del paréntesis: es un muro y se resuelve antes que lo de fuera.':'';
  const ojoP=P&&nested(cur)?'Con paréntesis dentro de paréntesis se empieza por el de más dentro.':'';
  const rl0=rawLeaf(sc);
  if(rl0){const g=Q.g(rl0.v[0],rl0.v[1]),r=Q.red(rl0.v);
    return{hl:rl0,que:'Simplifico '+SG(rl0.v)+FX(rl0.v)+': el MCD de '+Math.abs(rl0.v[0])+' y '+rl0.v[1]+' es '+g+'. Divido numerador y denominador entre '+g+'.',
      por:'Dividir arriba y abajo entre el mismo número da una fracción equivalente. El resultado debe ser irreducible.'+dentro,ojo:ojoP,nuevo:{...rl0,v:r,raw:false}}}
  if(sc.k==='n')return null;
  const rd=ready(sc,[]);
  const pk=rd.find(x=>x.o==='·'||x.o===':')||rd[0];
  const a=pk.l.v,b=pk.r.v,o=pk.o;
  const mez=(o==='·'||o===':')&&hasAdd(sc);
  const ojoJ=mez?'Aquí manda la jerarquía: primero · y :, después + y −, aunque la suma o la resta esté más a la izquierda.':'';
  if(o==='+'||o==='−'){
    if(b[0]<0){const f=o==='+'?'−':'+';
      return{hl:pk,que:'Quito el paréntesis de signo: '+(o==='+'?'más':'menos')+' (−'+FX(b)+') pasa a ser '+(f==='+'?'más':'menos')+' '+FX(b)+'.',
        por:'Un signo delante de un paréntesis con un solo número se combina con él: menos por menos da más, más por menos da menos.'+dentro,ojo:o==='−'?'Restar un número negativo es sumar su opuesto.':'Sumar un número negativo es restar su opuesto.',
        nuevo:nB(f,pk.l,nL(-b[0],b[1]))}}
    if(a[1]===b[1]){const n=o==='+'?a[0]+b[0]:a[0]-b[0];
      return{hl:pk,que:'Mismo denominador ('+a[1]+'): '+(o==='+'?'sumo':'resto')+' los numeradores, '+mn(a[0])+(o==='+'?' + ':' − ')+mp(b[0])+' = '+mn(n)+', y dejo el denominador.',
        por:'Solo se pueden sumar o restar trozos del mismo tamaño.'+dentro,ojo:ojoJ,nuevo:nL(n,a[1],{raw:true})}}
    const L=a[1]/Q.g(a[1],b[1])*b[1],ka=L/a[1],kb=L/b[1];
    const dz=(v,k)=>k===1?'la fracción '+SG(v)+FX(v)+' ya tiene denominador '+L:'en '+SG(v)+FX(v)+' multiplico arriba y abajo por '+k+' ('+mn(v[0])+' · '+k+' = '+mn(v[0]*k)+')';
    return{hl:pk,que:'Denominador común: mcm('+a[1]+', '+b[1]+') = '+L+'. '+dz(a,ka)+'; '+dz(b,kb)+'.',
      por:'Para sumar o restar fracciones necesito trozos del mismo tamaño. Si multiplico arriba y abajo por el mismo número, la fracción vale lo mismo.'+dentro,
      ojo:'Los denominadores no se suman ni se restan: el tamaño del trozo no cambia.'+(ojoJ?' '+ojoJ:''),
      nuevo:nB(o,nL(a[0]*ka,L,{nr:true}),nL(b[0]*kb,L,{nr:true}))}}
  if(o==='·'){const n=a[0]*b[0],d=a[1]*b[1];
    return{hl:pk,que:'Multiplico numeradores entre sí y denominadores entre sí: '+mn(a[0])+' · '+mp(b[0])+' = '+mn(n)+' y '+a[1]+' · '+b[1]+' = '+d+'.',
      por:'El producto de fracciones es una fracción de otra fracción.'+(a[0]<0||b[0]<0?' Signo: '+(a[0]<0&&b[0]<0?'menos por menos da más.':'más por menos da menos.'):'')+dentro,ojo:ojoJ,nuevo:nL(n,d,{raw:true})}}
  const inv=b[0]<0?[-b[1],-b[0]]:[b[1],b[0]];
  return{hl:pk,que:'Dividir es multiplicar por la fracción inversa: invierto la segunda fracción, '+SG(b)+FX(b)+' → '+SG(inv)+FX(inv)+', y cambio : por ·.',
    por:'La inversa de una fracción se obtiene intercambiando numerador y denominador. Dividir entre algo es multiplicar por su inversa.'+dentro,ojo:'Se invierte la segunda fracción, no la primera.'+(ojoJ?' '+ojoJ:''),nuevo:nB('·',pk.l,nL(inv[0],inv[1]))}}
/* Pasos completos: renglones y explicación. Cada paso enseña el renglón anterior con lo que se opera coloreado */
function exSolve(root){
  const L=[];let cur=clean(root),guard=0;
  while(guard++<40){
    const op=nextOp(cur);
    if(!op){L.push({t:cur,hl:null});break}
    L.push({t:cur,hl:op.hl,que:op.que,por:op.por,ojo:op.ojo});
    const nu=op.nuevo;cur=clean(rep(cur,op.hl,nu));
  }
  return L}
function exPasos(root){
  const L=exSolve(root),N=L.length;
  return L.map((x,i)=>i===N-1?{t:'p',lab:'Resultado',que:'Esta es la respuesta: '+SG(ev(L[i].t))+FX(ev(L[i].t))+'. Ya es irreducible.',por:'Una respuesta correcta es siempre una fracción irreducible (o un número entero).',L,i}
    :{t:'p',lab:'Paso '+(i+1),que:x.que,por:x.por,ojo:x.ojo,L,i})}
function exDraw(w,st){
  const i=st.i;let h='<div class="exb">';
  for(let j=0;j<=i;j++){const l=st.L[j],ult=j===i;
    h+='<div class="exr'+(ult?'':' exd')+(ult&&!l.hl?' exfin':'')+'">'+(j?'<span class="sg">=</span>':'')+exLine(l.t,ult?l.hl:null)+'</div>'}
  w.innerHTML=h+'</div>'}

/* ===== EX-GENERADORES: ejercicios por tipo (sin DOM) ===== */
const exFrac=()=>{const d=exPick([2,3,4,5,6,8,9,10,12]);const n=exR(0,3)===0?exR(d+1,2*d+3):exR(1,d-1);return Q.red([n,d])};
const exFrac2=()=>{for(;;){const f=exFrac();if(f[1]>1)return f}};
function exFit(t,o){o=o||{};const im=o.im||500,rm=o.rm||60;try{
  const L=exSolve(t);if(L.length>(o.maxL||18))return false;
  let bad=false;const w=n=>{if(n.k==='n'){if(Math.abs(n.v[0])>im||n.v[1]>im)bad=true}else if(n.k==='b'){w(n.l);w(n.r)}else w(n.e)};
  L.forEach(l=>w(l.t));if(bad)return false;
  const r=ev(t);if(Math.abs(r[0])>rm||r[1]>rm)return false;if(o.nz&&r[0]===0)return false;return true}catch(e){return false}}
function exErrs(sol,c){const o=[];c.forEach(x=>{if(!x.v||x.v[1]===0)return;if(Q.eq(x.v,sol))return;if(o.some(y=>Q.eq(y.v,x.v)))return;o.push({v:Q.red(x.v),m:x.m,id:x.id})});return o}
const MSG={
  sumden:'Has sumado (o restado) numeradores y denominadores por separado. Primero hay que poner las fracciones con el mismo denominador.',
  sinaj:'Has puesto el denominador común pero no has cambiado los numeradores: cada numerador se multiplica por lo mismo que su denominador.',
  revés:'Has restado al revés: a la primera fracción se le resta la segunda.',
  cruz:'Has multiplicado en cruz, que es lo que sale al dividir. En un producto: numerador por numerador y denominador por denominador.',
  den1:'Has multiplicado los numeradores pero te has dejado el denominador de la primera: los dos denominadores se multiplican.',
  sininv:'No has invertido la segunda fracción: has multiplicado en vez de dividir.',
  inv1:'Has invertido la primera fracción. Se invierte la segunda y se multiplica.',
  opuesto:'El signo está al revés. Más por menos da menos; menos por menos da más (lo mismo al dividir).',
  restaneg:'Restar un número negativo es sumarlo: a − (−b) = a + b.',
  sumaneg:'Sumar un número negativo es restarlo: a + (−b) = a − b.',
  sinjer:'Has ido de izquierda a derecha sin respetar la jerarquía: primero · y :, después + y −.',
  asoc:'Con · y : seguidos se va de izquierda a derecha: a : b · c es (a : b) · c.',
  nopar:'Has ignorado los paréntesis: lo de dentro se resuelve primero.',
  signop:'Un menos delante de un paréntesis cambia el signo de todo lo de dentro, no solo del primer término.'};
const exNeg=f=>[-f[0],f[1]];
function exTerms(tk){const T=[];let s=1;tk.forEach((x,i)=>{if(i%2===0){const v=Array.isArray(x)?x:[x,1];T.push([s*v[0],v[1]])}else s=x==='+'?1:-1});return T}
/* Expresión con una sola pregunta: calcula y simplifica */
function exOp(tipo,tk,errs,enun){
  const tree=nT(tk),sol=ev(tree);
  return{tipo,kind:'frac',sol,tree,errs:exErrs(sol,errs(sol)),enun:enun||'Calcula y simplifica el resultado.',expr:()=>exLine(clean(tree),null),
    q:()=>'<p class="exq">'+(enun||'Calcula y simplifica el resultado.')+'</p><p class="exe">'+exLine(clean(tree),null)+'</p>'}}
function exGenSuma(){
  for(let t=0;t<600;t++){
    const f=exPick(['AB','AB','ABC','nA','ABn']),A=exFrac2(),B=exFrac2(),C=exFrac2(),o1=exPick(['+','−']),o2=exPick(['+','−']),n=exR(1,4);
    const tk=f==='AB'?[A,o1,B]:f==='ABC'?[A,o1,B,o2,C]:f==='nA'?[n,o1,A]:[A,o1,B,o2,n];
    const tree=nT(tk);if(f==='AB'&&A[1]===B[1])continue;if(!exFit(tree,{nz:1}))continue;
    const T=exTerms(tk),L=T.reduce((a,x)=>a/Q.g(a,x[1])*x[1],1);
    return exOp('suma',tk,sol=>{const c=[];
      c.push({v:[T.reduce((a,x)=>a+x[0],0),L],m:MSG.sinaj});
      if(f==='AB')c.unshift({v:[T[0][0]+T[1][0],T[0][1]+T[1][1]],m:MSG.sumden});
      if(f==='AB'&&o1==='−')c.push({v:exNeg(sol),m:MSG.revés});
      return c})}
  throw new Error('suma')}
function exGenProd(){
  for(let t=0;t<600;t++){
    const dv=exR(0,1)===1,f=exPick(['AB','AB','nA','An']),A=exFrac2(),B=exFrac2(),n=exR(2,6);
    const o=dv?':':'·',tk=f==='AB'?[A,o,B]:f==='nA'?[n,o,A]:[A,o,n];
    if(f==='nA'&&dv&&false)continue;
    const tree=nT(tk);if(!exFit(tree,{nz:1}))continue;
    const a=Array.isArray(tk[0])?tk[0]:[tk[0],1],b=Array.isArray(tk[2])?tk[2]:[tk[2],1];
    return exOp('prod',tk,sol=>dv?[{v:Q.mul(a,b),m:MSG.sininv},{v:[a[1]*b[0],a[0]*b[1]],m:MSG.inv1}]:[{v:[a[0]*b[1],a[1]*b[0]],m:MSG.cruz},{v:[a[0]*b[0],a[1]],m:MSG.den1}])}
  throw new Error('prod')}
function exGenSig(){
  for(let t=0;t<600;t++){
    const f=exPick(['s1','s2','s3','s4','s5','s6','s7']),A=exFrac2(),B=exFrac2(),C=exFrac2(),ng=x=>[-x[0],x[1]];
    const tk={s1:[ng(A),'·',B],s2:[A,':',ng(B)],s3:[ng(A),'·',ng(B)],s4:[ng(A),':',ng(B)],s5:[A,'−',ng(B)],s6:[A,'+',ng(B)],s7:[ng(A),'·',B,'·',ng(C)]}[f];
    const tree=nT(tk);if(!exFit(tree,{nz:1}))continue;
    const a=tk[0],b=tk[2];
    return exOp('sig',tk,sol=>{const c=[];
      if(f==='s5')c.push({v:Q.sub(Q.red(a),Q.red(exNeg(b))),m:MSG.restaneg});
      if(f==='s5'||f==='s6'){if(f==='s6')c.push({v:Q.add(Q.red(a),Q.red(exNeg(b))),m:MSG.sumaneg})}
      if(f!=='s5'&&f!=='s6'){c.push({v:exNeg(sol),m:MSG.opuesto});c.push({v:[-Math.abs(sol[0]),sol[1]],m:MSG.opuesto})}
      if(f==='s2'||f==='s4')c.push({v:Q.mul(Q.red(a),Q.red(b)),m:MSG.sininv});
      return c},'Calcula y simplifica. Cuidado con los signos.')}
  throw new Error('sig')}
function exCombErrs(tk,P){return sol=>{const c=[];
  if(P){const s=tokSigno(tk);if(s.hay)c.push({v:tokEv(s.t,'normal'),m:MSG.signop});c.push({v:tokEv(tk,'nopar'),m:MSG.nopar})}
  c.push({v:tokEv(tk,'flat'),m:MSG.sinjer});c.push({v:tokEv(tk,'asoc'),m:MSG.asoc});return c}}
function exGenComb(fi){
  for(let t=0;t<800;t++){
    const A=exFrac2(),B=exFrac2(),C=exFrac2(),D=exFrac2(),E=exFrac2(),n=exR(2,6);
    const L=[[A,'+',B,'·',C],[A,'−',B,':',C],[A,'·',B,'+',C,':',D],[A,'−',B,'·',n,'−',C],[A,':',B,'·',C],[A,'+',B,':',C,'−',D],[A,'·',B,'−',C,'·',D],[A,'−',B,'·',n,'−',C,'·',D,'−',E]];
    const tk=fi===undefined?exPick(L):L[fi];
    const tree=nT(tk);if(!exFit(tree,{nz:1,maxL:24}))continue;
    return exOp('comb',tk,exCombErrs(tk,false))}
  throw new Error('comb')}
function exGenComb2(fi){
  for(let t=0;t<1500;t++){
    const A=exFrac2(),B=exFrac2(),C=exFrac2(),D=exFrac2(),n=exR(1,4);
    const L=[
      [A,':',nP([B,'+',n]),'·',nP([C,'−',D])],
      [A,'+',n,'−',nP([B,'+',C])],
      [A,'−',B,':',nP([C,'+',D])],
      [n,'−',nP([A,'+',nP([B,'+',C])],'[')],
      [A,'·',nP([B,'−',C]),'+',D],
      [nP([A,'+',B]),':',nP([C,'−',D])],
      [A,'−',nP([B,'·',nP([C,'+',D])],'[')]];
    const tk=fi===undefined?exPick(L):L[fi];
    const tree=nT(tk);if(!exFit(tree,{nz:1,maxL:26}))continue;
    let cero=false;const w=x=>{if(x.k==='p'){if(ev(x.e)[0]===0)cero=true;w(x.e)}else if(x.k==='b'){w(x.l);w(x.r)}};w(tree);if(cero)continue;
    return exOp('comb2',tk,exCombErrs(tk,true))}
  throw new Error('comb2')}

/* ===== EX-GENERADORES 2: mcm y MCD, simplificar, problemas, verdadero/falso ===== */
const exErrsN=(sol,c)=>{const o=[];c.forEach(x=>{if(!Number.isInteger(x.v)||x.v<=0||x.v===sol||o.some(y=>y.v===x.v))return;o.push(x)});return o};
function exGenMcm(kk,ab){
  for(let t=0;t<2000;t++){
    const a=ab?ab[0]:exR(12,90),b=ab?ab[1]:exR(12,90);
    if(!ab&&(a===b||M.gcd(a,b)<2||a%b===0||b%a===0))continue;
    const k=(typeof kk==='string'&&kk)||exPick(['mcm','MCD']),sol=k==='mcm'?M.lcm(a,b):M.gcd(a,b),otro=k==='mcm'?M.gcd(a,b):M.lcm(a,b);
    const errs=[{v:otro,m:k==='mcm'?'Ese es el MCD. El mcm usa factores comunes y no comunes, con el mayor exponente.':'Ese es el mcm. El MCD usa solo los factores comunes, con el menor exponente.'}];
    if(a*b!==sol&&a*b!==otro)errs.push({v:a*b,m:'Has multiplicado los dos números. Eso no es el '+k+': hay que factorizar y coger los factores que toquen.'});
    return{tipo:'mcm',kind:'num',sol,errs,a,b,k,
      q:()=>'<p class="exq">Calcula el <b>'+k+'</b> de <b>'+a+'</b> y <b>'+b+'</b>. Factoriza los dos números.</p>',pizarra:{a,b,k}}}
  throw new Error('mcm')}
function exGenSimp(){
  for(let t=0;t<2000;t++){
    const p=exR(1,13),q=exR(2,14);if(p===q||M.gcd(p,q)!==1)continue;
    const g=exR(2,18),a=p*g,b=q*g;if(a>200||b>200)continue;
    return{tipo:'simp',kind:'frac',sol:[p,q],errs:[],noeq:'No es equivalente a la fracción de partida: arriba y abajo hay que dividir entre el mismo número.',a,b,
      q:()=>'<p class="exq">Simplifica hasta la fracción irreducible.</p><p class="exe">'+exN(F(a,b))+'</p>',pizarra:{a,b,k:'irr'}}}
  throw new Error('simp')}
/* Pasos en texto: cada paso añade un renglón */
const exLn=h=>'<span class="exn">'+h+'</span>';
function exStepsTxt(S){return S.map((s,i)=>({t:'p',lab:s.lab||'Paso '+(i+1),que:s.que,por:s.por,ojo:s.ojo,lines:S.slice(0,i+1).map(x=>x.ln),fin:i===S.length-1}))}
function exDrawTxt(w,st){let h='<div class="exb">';st.lines.forEach((l,j)=>{h+='<div class="exr'+(j===st.lines.length-1?(st.fin?' exfin':''):' exd')+'">'+l+'</div>'});w.innerHTML=h+'</div>'}
const exCoprime=b=>{for(;;){const a=exR(1,b-1);if(M.gcd(a,b)===1)return a}};
function exGenProbCant(){
  const c=exPick([
    {s:n=>'En un colegio hay <b>'+n+'</b> alumnos.',p:f=>'Los '+f+' van en autobús.',q:'¿Cuántos alumnos van en autobús?',u:'alumnos'},
    {s:n=>'Una librería tiene <b>'+n+'</b> libros de novela.',p:f=>'Los '+f+' son de aventuras.',q:'¿Cuántos libros son de aventuras?',u:'libros'},
    {s:n=>'Un equipo ha jugado <b>'+n+'</b> partidos esta temporada.',p:f=>'Ha ganado los '+f+' de los partidos.',q:'¿Cuántos partidos ha ganado?',u:'partidos'},
    {s:n=>'Un depósito tiene una capacidad de <b>'+n+'</b> litros.',p:f=>'Ahora está lleno en '+f+' de su capacidad.',q:'¿Cuántos litros hay en el depósito?',u:'litros'}]);
  const b=exPick([3,4,5,6,8,10]),a=exCoprime(b),k=exR(3,14),N=b*k,sol=a*k,fr=F(a,b);
  return{tipo:'prob',fam:'cant',kind:'num',sol,unit:c.u,
    errs:exErrsN(sol,[{v:k,m:'Solo has calculado una parte ('+N+' : '+b+'). Falta multiplicar por el numerador.'},{v:N*a,m:'Has multiplicado por el numerador, pero te falta dividir entre el denominador.'},{v:N-sol,m:'Ese es el resto: los que no cumplen lo que dice el enunciado.'}]),
    q:()=>'<p class="exq">'+c.s(N)+' '+c.p(fr)+' '+c.q+'</p>',
    pasos:()=>exStepsTxt([
      {que:'Calculo cuánto vale una parte: '+N+' : '+b+' = '+k+'.',por:'El denominador dice en cuántas partes iguales se reparte la cantidad.',ln:exLn(N+' : '+b+' = <b>'+k+'</b>')},
      {que:'Cojo '+a+' partes: '+k+' · '+a+' = '+sol+'.',por:'El numerador dice cuántas de esas partes se cogen.',ojo:'Fracción de una cantidad: se divide entre el denominador y se multiplica por el numerador.',ln:exLn(k+' · '+a+' = <b>'+sol+' '+c.u+'</b>')}])}}
function exGenProbFalta(){
  const c=exPick([
    {s:(a,d)=>'Una familia gasta '+a+' de su sueldo en el alquiler y '+d+' en comida.',q:'¿Qué fracción del sueldo le queda?'},
    {s:(a,d)=>'En una clase, '+a+' del alumnado practica fútbol y '+d+' baloncesto (nadie hace los dos).',q:'¿Qué fracción de la clase no practica ninguno de los dos?'},
    {s:(a,d)=>'Un ciclista ha recorrido '+a+' de la etapa por la mañana y '+d+' después de comer.',q:'¿Qué fracción de la etapa le falta?'}]);
  for(let t=0;t<600;t++){
    const A=exFrac2(),C=exFrac2();if(A[0]>=A[1]||C[0]>=C[1])continue;
    const tk=[1,'−',A,'−',C],tree=nT(tk),sol=ev(tree);if(sol[0]<=0||!exFit(tree,{nz:1}))continue;
    const suma=Q.add(A,C);
    return{tipo:'prob',fam:'falta',kind:'frac',sol,tree,errs:exErrs(sol,[{v:suma,m:'Esa es la parte que ya se ha usado. Te piden lo que falta para el total: se resta a 1.'},{v:Q.sub([1,1],A),m:'Te falta restar también la segunda fracción.'},{v:Q.sub([1,1],C),m:'Te falta restar también la primera fracción.'}]),
      q:()=>'<p class="exq">'+c.s(F(A[0],A[1]),F(C[0],C[1]))+' '+c.q+'</p>',
      pasos:()=>{const p=exPasos(tree);p[0].ojo='El total es 1 entero. Lo que falta se calcula restando lo usado al 1: '+(p[0].ojo||'');return p}}}
  throw new Error('falta')}
function exGenProbResto(){
  const c=exPick([
    {s:(N,a,cd)=>'En todo 2.º ESO hay <b>'+N+'</b> personas. Los '+a+' han conseguido un diploma y, de quienes no lo tienen, los '+cd+' han conseguido un trofeo.',q:'¿Cuántas personas no han conseguido ni trofeo ni diploma?',u:'personas',g1:'Con diploma',g2:'Sin diploma',g3:'Con trofeo (de los que no tienen diploma)'},
    {s:(N,a,cd)=>'Una tienda recibe <b>'+N+'</b> camisetas. El primer día vende los '+a+' y, de las que le quedan, el segundo día vende los '+cd+'.',q:'¿Cuántas camisetas le quedan sin vender?',u:'camisetas',g1:'Vendidas el primer día',g2:'Quedan',g3:'Vendidas el segundo día (de las que quedaban)'},
    {s:(N,a,cd)=>'Una etapa ciclista mide <b>'+N+'</b> km. Por la mañana se recorren los '+a+' y, de lo que queda, por la tarde se recorren los '+cd+'.',q:'¿Cuántos km faltan al final del día?',u:'km',g1:'Por la mañana',g2:'Quedan',g3:'Por la tarde (de lo que quedaba)'}]);
  for(let t=0;t<3000;t++){
    const b=exPick([3,4,5,6,8,10,12,15]),a=exCoprime(b),d=exPick([2,3,4,5,8]),cc=exCoprime(d)||1;
    const N=exR(40,240);if(N%b)continue;const X=N/b*a,R=N-X;if(R%d)continue;
    const T=R/d*cc,sol=R-T,tot=N*cc/d;
    const errs=exErrsN(sol,[{v:N-X-tot,m:'La segunda fracción es de lo que queda, no del total.'},{v:T,m:'Ese es el segundo grupo; te piden lo que queda después de quitarlo.'},{v:R,m:'Ese es el resto después de la primera fracción; falta aplicar la segunda.'}]);
    return{tipo:'prob',fam:'resto',kind:'num',sol,unit:c.u,errs,
      q:()=>'<p class="exq">'+c.s(N,F(a,b),F(cc,d))+' '+c.q+'</p>',
      pasos:()=>exStepsTxt([
        {que:c.g1+': '+N+' : '+b+' · '+a+' = '+X+'.',por:'Fracción de una cantidad: divido entre el denominador y multiplico por el numerador.',ln:exLn(c.g1+': '+N+' : '+b+' · '+a+' = <b>'+X+'</b>')},
        {que:c.g2+': '+N+' − '+X+' = '+R+'.',por:'Lo que queda es el total menos lo ya repartido.',ln:exLn(c.g2+': '+N+' − '+X+' = <b>'+R+'</b>')},
        {que:c.g3+': '+R+' : '+d+' · '+cc+' = '+T+'.',por:'La segunda fracción se aplica a lo que queda, que ahora es la cantidad de referencia.',ojo:'La segunda fracción es de lo que queda ('+R+'), no del total ('+N+').',ln:exLn(c.g3+': '+R+' : '+d+' · '+cc+' = <b>'+T+'</b>')},
        {lab:'Resultado',que:'Al final quedan: '+R+' − '+T+' = '+sol+' '+c.u+'.',por:'Se resta lo de la segunda fracción a lo que quedaba.',ln:exLn('Final: '+R+' − '+T+' = <b>'+sol+' '+c.u+'</b>')}])}}
  throw new Error('resto')}
function exGenProbTotal(){
  const c=exPick([
    {s:(a,d,K)=>'Un explorador hace los '+a+' de un viaje en todoterreno y los '+d+' a caballo. El resto, que son <b>'+K+'</b> km, lo hace andando.',q:'¿Cuántos km mide el viaje completo?',u:'km'},
    {s:(a,d,K)=>'Ana se gasta los '+a+' de su paga en ropa y los '+d+' en cine. Le quedan <b>'+K+'</b> €.',q:'¿Cuánto dinero tenía al principio?',u:'€'},
    {s:(a,d,K)=>'Pablo ha leído los '+a+' de un libro el sábado y los '+d+' el domingo. Todavía le quedan <b>'+K+'</b> páginas.',q:'¿Cuántas páginas tiene el libro?',u:'páginas'}]);
  for(let t=0;t<3000;t++){
    const A=exFrac2(),C=exFrac2();if(A[0]>=A[1]||C[0]>=C[1])continue;
    const S=Q.add(A,C);if(S[0]>=S[1])continue;
    const Rr=Q.sub([1,1],S),r=Rr[0],s=Rr[1];if(r<=0)continue;
    const base=[A[1],C[1],s].reduce((x,y)=>x/Q.g(x,y)*y,1),m=exR(1,6),T=base*m;
    if(T<50||T>600)continue;const K=T*r/s;if(!Number.isInteger(K)||K<5)continue;
    const k1=K*A[1]/(A[1]-A[0]);
    const errs=exErrsN(T,[{v:K*r/s,m:'Has multiplicado '+K+' por la fracción que falta. Esos '+K+' son esa parte del total: para hallar el total hay que dividir entre el numerador y multiplicar por el denominador.'},{v:Math.round(k1*1e6)/1e6,m:'Te falta restar también la segunda fracción: lo que queda es 1 menos las dos.'}]);
    const q=K/r;
    return{tipo:'prob',fam:'total',kind:'num',sol:T,unit:c.u,errs,
      q:()=>'<p class="exq">'+c.s(F(A[0],A[1]),F(C[0],C[1]),K)+' '+c.q+'</p>',
      pasos:()=>exStepsTxt([
        {que:'Lo que ya se ha hecho: '+exTx(A)+' + '+exTx(C)+' = '+exTx(S)+'.',por:'Se suman las fracciones (denominador común).',ln:exLn(F(A[0],A[1])+' + '+F(C[0],C[1])+' = '+F(S[0],S[1]))},
        {que:'Lo que falta: 1 − '+exTx(S)+' = '+exTx(Rr)+'.',por:'Lo que falta es lo que queda para completar el total, que es 1.',ln:exLn('1 − '+F(S[0],S[1])+' = <b>'+F(r,s)+'</b>')},
        {que:'Esos '+K+' '+c.u+' son '+exTx(Rr)+' del total. Si '+r+' partes son '+K+', una parte es '+K+' : '+r+' = '+q+'.',por:'Sé el valor de varias partes y busco el valor de una: divido entre el numerador.',ojo:'Los '+K+' no son el total: son solo la parte que falta.',ln:exLn(K+' : '+r+' = <b>'+q+'</b> (una parte)')},
        {lab:'Resultado',que:'El total tiene '+s+' partes: '+q+' · '+s+' = '+T+' '+c.u+'.',por:'El denominador dice cuántas partes forman el total.',ln:exLn(q+' · '+s+' = <b>'+T+' '+c.u+'</b>')}])}}
  throw new Error('total')}
const exTx=v=>(v[0]<0?'−':'')+Math.abs(v[0])+(v[1]===1?'':'/'+v[1]);
function exGenProb(){return exPick([exGenProbCant,exGenProbFalta,exGenProbResto,exGenProbTotal,exGenProbResto,exGenProbTotal])()}

/* ================= 4c. EXAMEN: Cuaderno, Preparar el examen, Practica por tipo ================= */
UDH.init.push(()=>{try{if(/[?&]extest/.test(location.search))window.__EX={EXT,exCheck,exSolve,exPasos,exDraw,exDrawTxt,Q,Player,exLine,clean,simGen:REG.simGen,simAps:REG.simAps,dVal:REG.dVal,dRaw:REG.dRaw,dTxt:REG.dTxt}}catch(e){}});
function pintaModo(){const c=MODO==='clase';
  $('#modo-clase').setAttribute('aria-pressed',c);$('#modo-cuaderno').setAttribute('aria-pressed',!c&&SEC==='cuaderno');$('#modo-examen').setAttribute('aria-pressed',!c&&SEC==='examen')}
function salirClase(){if(MODO==='clase'){MODO='repaso';try{if(!TEST)localStorage.setItem(APP.pre+'modo','repaso')}catch(e){}}document.documentElement.classList.remove('clase')}
/* ---------- Cuaderno: todas las copias de la unidad, en orden ---------- */
function cuaderno(foco){
  if(ACS&&AXH('cuaderno',foco))return;
  salirClase();limpia();SEC='cuaderno';ruta={ses:foco&&SESIONES.some(s=>s.id===foco)?foco:null,ap:'cuaderno'};setHash('cuaderno'+(foco?'-'+foco:''));pintaModo();
  const S=SESIONES.filter(s=>s.id!=='rp'&&s.pantallas.some(p=>p.cuad));
  app.innerHTML='<div class="sestitle"><p class="muted">'+APP.unidad+'</p><h1>Cuaderno</h1></div>'+
   '<p>Esto es lo que tiene que haber en tu cuaderno, en este orden. Compáralo con el tuyo y completa lo que falte. Los ejemplos se hacen en el cuaderno, pero no hace falta copiarlos tal cual.</p>'+
   '<p class="presets">Ir a: '+S.map(s=>'<button type="button" class="btn" data-go="'+s.id+'">'+(s.etq||s.titulo)+'</button>').join('')+'</p>'+
   '<div class="stack">'+S.map(s=>'<section class="card cuaderno stack" id="cq-'+s.id+'"><h2>'+(s.etq?s.etq+'. ':'')+s.titulo+'</h2>'+
     s.pantallas.filter(p=>p.cuad).map(p=>'<div class="blq">'+cuadHTML(p.cuad)+'</div>').join('')+'</section>').join('')+'</div>';
  app.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{const e=$('#cq-'+b.dataset.go);if(e)try{e.scrollIntoView({behavior:'smooth',block:'start'})}catch(_){e.scrollIntoView()}});
  if(foco){const e=$('#cq-'+foco);if(e)setTimeout(()=>{try{e.scrollIntoView({block:'start'})}catch(_){}},0)}
}
/* ---------- Progreso por tipo (solo en este dispositivo) ---------- */
/* «Dominado»: 3 aciertos seguidos a la primera, repartidos en al menos 2 días. Un fallo lo borra. */
const exDom=p=>(p.s||0)>=3&&(p.d||[]).length>=2;
const exEst=id=>{const p=(LS.get(APP.pre+'ex',{}))[id]||{};return exDom(p)?'ok':p.l==='mal'?'mal':(p.s||0)>=3?'dia':p.n?'ing':'no'};
const EXET={no:'Sin empezar',ing:'En marcha',dia:'3 seguidas: repite otro día',ok:'Dominado',mal:'Último intento mal'};
const exDia=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
function exAcierto(p){p.s=(p.s||0)+1;p.b=Math.max(p.b||0,p.s);p.d=p.d||[];if(p.d.indexOf(exDia())<0)p.d=p.d.concat(exDia()).slice(-3)}
function exFallo(p){p.s=0;p.d=[]}
function exGuarda(id,fn){const o=LS.get(APP.pre+'ex',{}),p=o[id]||(o[id]={n:0,b:0,s:0,l:''});fn(p);LS.set(APP.pre+'ex',o)}
/* ---------- Preparar el examen: entrada ---------- */
function examen(){
  if(ACS&&AXH('open'))return;
  salirClase();limpia();SEC='examen';ruta={ses:null,ap:'examen'};setHash('examen');pintaModo();
  const E=SESIONES.map(s=>({s,ap:s.apartados.filter(a=>a[0]!=='cuaderno')})).filter(x=>x.ap.length);
  app.innerHTML='<div class="sestitle"><p class="muted">'+APP.unidad+'</p><h1>Preparar el examen'+(window.ACSMOD&&window.ACSMOD.ok()?'<button type="button" class="acspill" id="ex-acs" title="Activar el modo ACS">ACS</button>':'')+'</h1></div>'+
   '<div class="card stack"><p><b>Prepara el examen en este orden:</b></p><ol class="uso"><li><b>Practica por tipo</b> lo que tengas sin empezar o en rojo.</li><li><b>Repaso exprés</b>, para mezclar tipos.</li>'+(REG.simGen?'<li><b>Simulacro</b>, al final, como un examen.</li>':'')+'</ol><p>Haz siempre los ejercicios <b>en el cuaderno</b>, con un renglón para cada paso. Nada cuenta para nota; tu progreso se guarda solo en este dispositivo.</p></div>'+
   exEnvioHTML('pra','Enviar mi progreso al profesor','Enviar mi progreso')+'<h2>1. Practica por tipo</h2><div class="sesiones">'+EXT.map(t=>{const e=exEst(t.id),p=(LS.get(APP.pre+'ex',{}))[t.id]||{};
     return'<button type="button" class="card sesion" data-ex="'+t.id+'"><span class="f"><span class="exdot '+(e==='dia'?'ing':e)+'" aria-hidden="true"></span>'+EXET[e]+'</span><span class="t">'+t.nom+'</span><span class="muted">'+(p.s?'Racha actual: '+p.s:'Ejercicios con números nuevos cada vez')+'</span></button>'}).join('')+'</div>'+
   (REG.simGen?'<h2 id="ex-sim-h">3. Simulacro</h2><div class="card stack"><p>'+(REG.simCorto||'<b>Examen de prueba, 45 minutos</b>, con la estructura del examen de esta unidad.')+'</p><p class="presets"><button type="button" class="btn pri" id="ex-sim">'+(simLoad().cur?'Continuar el simulacro en curso':'Empezar el simulacro')+'</button></p>'+simHist(simLoad().h).replace(/^<div class="card stack">/,'<div class="stack">')+'</div>':'')+
   (E.length?'<h2>Entender</h2><p class="muted">Visores paso a paso y práctica de cada bloque.</p><div class="sesiones">'+E.map(x=>'<div class="card stack"><span class="t">'+(x.s.etq?x.s.etq+'. ':'')+x.s.titulo+'</span><span class="presets">'+x.ap.map(a=>'<button type="button" class="btn" data-ab="'+x.s.id+'|'+a[0]+'">'+a[1]+'</button>').join('')+'</span></div>').join('')+'</div>':'');
  app.querySelectorAll('[data-ex]').forEach(b=>b.onclick=()=>exTipo(b.dataset.ex));
  {const bs=$('#ex-sim');if(bs)bs.onclick=()=>simulacro()}
  const bAcs=$('#ex-acs');if(bAcs)bAcs.onclick=()=>{window.ACSMOD.activar();window.ACSMOD.open()};
  exEnvioBind('pra',()=>exResumenPra());
  app.querySelectorAll('[data-ab]').forEach(b=>b.onclick=()=>{const[a,c]=b.dataset.ab.split('|');abrir(a,c)});
}
/* ---------- Lectura y comprobación ---------- */
function exLeeFr(root){
  const fr=$('.cj-frac',root);if(!fr)return'';
  const n=$('.cj-n',fr).value.trim().replace(/[−–]/g,'-'),d=$('.cj-d',fr).value.trim().replace(/[−–]/g,'-');
  if(!n&&!d)return'';if(!n)return{fmt:'Escribe el numerador (arriba) o ponlo todo en la caja de arriba si es un número entero.'};
  if(!/^-?\d+$/.test(n)||(d&&!/^-?\d+$/.test(d)))return{fmt:'Escribe solo números enteros en las casillas.'};
  const dd=d?+d:1;if(dd===0)return{fmt:'El denominador no puede ser 0.'};
  if(dd<0)return{fmt:'El denominador no puede ser negativo: el signo va en el numerador (botón ±).'};
  return[+n,dd]}

/* ---------- Respuestas con forma propia: pot (aⁿ), nc (a·10ⁿ), pm (±n), rr (raíz y resto), opc (elegir una) ---------- */
const EXK=k=>k==='pot'||k==='nc'||k==='pm'||k==='rr'||k==='opc'||k==='poly'||k==='multi'||k==='sols'||k==='ecu'||VARIAS(k);
/* «escribe»: explicación en el cuaderno, respuesta modelo y autocorrección con casillas */
function escHTML(ex,pract){return'<div class="ud4-esc"><p class="presets"><button type="button" class="btn'+(pract?' pri':'')+'" data-esc-ver>Ya lo he escrito: ver la respuesta modelo</button></p><div class="stack" data-esc hidden><div class="box">'+ex.modelo+'</div><p><b>Compara con tu cuaderno y marca solo lo que has escrito:</b></p>'+ex.checks.map((c,i)=>'<label class="ud4-chk"><input type="checkbox" data-chk="'+i+'"><span>'+c+'</span></label>').join('')+(pract?'<p class="presets"><button type="submit" class="btn pri">Comprobar</button></p>':'')+'</div></div>'}
function escBind(root){root.querySelectorAll('[data-esc-ver]').forEach(b=>b.onclick=()=>{const w=b.closest('.ud4-esc');$('[data-esc]',w).hidden=false;b.parentNode.hidden=true})}
function escLee(root){const w=$('[data-esc]',root);if(!w||w.hidden)return null;return[...w.querySelectorAll('[data-chk]')].map(c=>c.checked)}
const multiCampo=(f,i)=>f.kind==='poly'?'<div class="cjw" data-f="'+i+'"><span>'+f.lab+'</span>'+CAJA.html('poly')+'</div>':'<label class="exnum" data-f="'+i+'">'+f.lab+' <input type="text" inputmode="text" autocomplete="off" aria-label="'+f.lab.replace(/<[^>]+>/g,'')+'"></label>';
const exNorm=t=>String(t==null?'':t).replace(/[−–—]/g,'-').replace(/[   ]/g,' ').trim();
/* Número escrito por el alumnado: coma o punto decimal, «−» o «-», espacios o puntos de millar (solo si la solución es entera). null = vacío, NaN = no es un número */
function exParseNum(t,ex){let s=exNorm(t).replace(/\s+/g,'').replace(/^\+/,'');if(!s)return null;
  if(ex&&Number.isInteger(ex.sol)&&/^-?\d{1,3}(\.\d{3})+$/.test(s))s=s.replace(/\./g,'');
  s=s.replace(',','.');return/^-?\d+(\.\d+)?$/.test(s)?+s:NaN}
/* UD6 · «par»: x e y · «casillas»: varios números con rótulo · «sis»: dos ecuaciones */
function VARIAS(k){return k==='par'||k==='casillas'||k==='sis'}
const cjNum=rot=>'<span class="cj-val"><span>'+rot+'</span><button type="button" class="btn cj-sg" data-solsg aria-label="Cambiar el signo">±</button><input type="text" class="cj-sol" inputmode="decimal" autocomplete="off" aria-label="'+String(rot).replace(/<[^>]+>/g,'').replace(/"/g,'')+'"></span>';
CAJA.par=rot=>'<div class="cj-vals" data-varias>'+(rot?rot.map(r=>cjNum(r+':')):['x =','y ='].map(cjNum)).join('')+'</div>';
CAJA.casillas=cas=>'<div class="cj-vals" data-varias>'+cas.map(c=>cjNum(c.rot)).join('')+'</div>';
const cjTeclas=()=>'<span class="cj-teclas">'+['x','y','=','+','−','·','/','(',')'].map(k=>'<button type="button" class="btn cj-k" data-ecuk="'+k+'" aria-label="Escribir '+({x:'x',y:'y','=':'igual','+':'más','−':'menos','·':'por','/':'entre','(':'abrir paréntesis',')':'cerrar paréntesis'}[k])+'">'+k+'</button>').join('')+'</span>';
CAJA.sis=()=>'<div class="cj-sis" data-varias>'+['①','②'].map((n,i)=>'<span class="cj cj-ecu"><span aria-hidden="true">'+n+'</span><input type="text" class="cj-eq" inputmode="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done" aria-label="Ecuación '+(i+1)+'">'+cjTeclas()+'</span>').join('')+'</div>';
/* marca cada casilla de una tabla: signo además de color */
CAJA.marca=(root,marcas)=>{if(!marcas)return;root.querySelectorAll('[data-varias] .cj-val').forEach((v,i)=>{const z=v.querySelector('.cj-m')||v.appendChild(document.createElement('b'));z.className='cj-m '+(marcas[i]?'cok':'cno');z.textContent=marcas[i]?'✓':'✗'})};
/* UD6 · «sols»: primero cuántas soluciones, luego sus casillas. «ecu»: una ecuación escrita */
let SOLS_N=0;
CAJA.sols=id=>{const g='sols-'+(id==null?'u':id)+'-'+(++SOLS_N);return'<div class="cj-sols" data-sols><div class="cj-nsol" role="radiogroup" aria-label="Cuántas soluciones">'+
  [[2,'Dos soluciones'],[1,'Una'],[0,'Ninguna']].map(o=>'<label class="cj-op"><input type="radio" name="'+g+'" value="'+o[0]+'"><span>'+o[1]+'</span></label>').join('')+'</div><div class="cj-vals">'+
  [1,2].map(k=>'<span class="cj-val" hidden><span>x = </span><button type="button" class="btn cj-sg" data-solsg aria-label="Cambiar el signo de la solución '+k+'">±</button><input type="text" class="cj-sol" inputmode="decimal" autocomplete="off" aria-label="Solución '+k+'"></span>').join('')+'</div></div>'};
CAJA.ecu=()=>'<span class="cj cj-ecu"><input type="text" class="cj-eq" inputmode="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done" aria-label="Tu ecuación">'+
  '<span class="cj-teclas">'+['x','=','+','−','·','/','(',')','²'].map(k=>'<button type="button" class="btn cj-k" data-ecuk="'+k+'" aria-label="Escribir '+({'x':'x','=':'igual','+':'más','−':'menos','·':'por','/':'entre','(':'abrir paréntesis',')':'cerrar paréntesis','²':'al cuadrado'}[k])+'">'+k+'</button>').join('')+'</span></span>';
function solsBind(root){root.querySelectorAll('[data-sols]').forEach(w=>{const vals=[...w.querySelectorAll('.cj-val')];
    w.querySelectorAll('input[type=radio]').forEach(r=>r.addEventListener('change',()=>vals.forEach((v,k)=>v.hidden=k>=+r.value)));
    w.querySelectorAll('[data-solsg]').forEach(b=>b.onclick=()=>{const i=b.nextElementSibling;if(i.disabled)return;const v=i.value.trim().replace(/[−–]/g,'-');i.value=v.charAt(0)==='-'?v.slice(1):'-'+v;i.focus();i.dispatchEvent(new Event('input',{bubbles:true}))})});
  root.querySelectorAll('.cj-ecu').forEach(w=>{const i=$('.cj-eq',w);w.querySelectorAll('[data-ecuk]').forEach(b=>{b.onpointerdown=ev=>ev.preventDefault();b.onclick=()=>{if(i.disabled)return;
    const a=i.selectionStart==null?i.value.length:i.selectionStart,z=i.selectionEnd==null?a:i.selectionEnd,k=b.dataset.ecuk;i.value=i.value.slice(0,a)+k+i.value.slice(z);i.focus();i.setSelectionRange(a+k.length,a+k.length);i.dispatchEvent(new Event('input',{bubbles:true}))}})})}
const solsDe=t=>{const p=String(t).split(';');return{n:p[0]===''?null:+p[0],v:p.slice(1)}};
/* it.sol = ['3','-3'] (o [] si no hay); it.errs = [{v:[…],m}] con los errores típicos */
function solsCorrige(a,ex){const r=window.U6R.sols(a,ex.sol);if(r.st==='ok'||r.st==='fmt')return r;
  const e=(ex.errs||[]).find(x=>x.v.length===a.n&&window.U6R.sols(a,x.v).st==='ok');return e?{st:'mal',m:e.m}:r}
function exRespX(ex,uid){
  if(ex.kind==='sols')return'<div class="cjw"><span>Tu respuesta</span>'+CAJA.sols(uid)+'</div><p class="muted">Primero di cuántas soluciones tiene. Las fracciones se escriben con / (3/4).</p>';
  if(ex.kind==='par')return'<div class="cjw"><span>Tu solución</span>'+CAJA.par(ex.rot)+'</div>';
  if(ex.kind==='casillas')return CAJA.casillas(ex.cas);
  if(ex.kind==='sis')return'<div class="cjw"><span>Tus dos ecuaciones</span>'+CAJA.sis()+'</div><p class="muted">Una en cada casilla, sin resolver.</p>';
  if(ex.kind==='ecu')return'<div class="cjw"><span>Tu ecuación</span>'+CAJA.ecu()+'</div><p class="muted">Escribe la ecuación del enunciado, sin resolverla. La incógnita es x.</p>';
  if(ex.kind==='pot')return'<div class="cjw"><span>Tu respuesta (una sola potencia)</span>'+CAJA.html('potn')+'</div><p class="muted">Escribe la base y el exponente. El botón ± cambia el signo; un exponente sin signo es positivo.</p>';
  if(ex.kind==='nc')return'<label class="exnum">Tu respuesta <input type="text" class="xnc-m" inputmode="decimal" autocomplete="off" aria-label="Número de delante"> · 10<sup><input type="text" class="xnc-e" inputmode="text" autocomplete="off" aria-label="Exponente" style="width:4.5rem;font-size:1.05rem"></sup> '+(ex.unit||'')+'</label>';
  if(ex.kind==='pm')return'<label class="exnum">Tu respuesta <button type="button" class="btn" data-xpm title="Escribir el signo ±" aria-label="Escribir el signo más o menos">±</button><input type="text" class="xpm" inputmode="text" autocomplete="off" aria-label="Tu respuesta"></label><p class="muted">Escribe las dos soluciones.</p>';
  if(ex.kind==='rr')return'<div class="exnum"><label>Raíz entera <input type="text" class="xrr-r" inputmode="numeric" autocomplete="off" style="width:5rem"></label><label>Resto <input type="text" class="xrr-s" inputmode="numeric" autocomplete="off" style="width:5rem"></label></div>';
  if(ex.kind==='opc')return CAJA.html('opc',{ops:ex.ops,id:uid});
  if(ex.kind==='multi')return'<div class="stack ud4-multi">'+ex.fields.map(multiCampo).join('')+'</div><p class="muted">Exponentes: con las teclas ² ³, o con ^ (x^2). Dividir: con / (x/2).</p>';
  if(ex.kind==='poly')return'<div class="cjw"><span>Tu respuesta</span>'+CAJA.html('poly')+'</div><p class="muted">Exponentes: con las teclas ² ³, o con ^ (x^2). Dividir: con / (x/2).</p>';
  return''}
function exBindX(root){root.querySelectorAll('[data-xpm]').forEach(b=>b.onclick=()=>{const n=b.nextElementSibling;if(!/^±/.test(n.value.trim()))n.value='±'+n.value.trim();n.focus()})}
{const b0=CAJA.bind;CAJA.bind=function(r){b0.call(CAJA,r);exBindX(r);if(CAJA.bindPoly)CAJA.bindPoly(r);solsBind(r)}}
/* Lee la respuesta: '' si está en blanco, {fmt} si no se entiende, o el valor (pot [b,e] · nc {m,e} · pm {pos,neg,v} · rr [r,s] · opc índice) */
function exLeeX(root,ex){
  if(VARIAS(ex.kind)){const t=CAJA.leer(root);if(t==='')return'';const r=window.U6R[ex.kind](t,ex,UDH.A);return r.st==='fmt'?{fmt:r.m}:t}
  if(ex.kind==='sols'||ex.kind==='ecu'){const t=CAJA.leer(root);if(t==='')return'';if(t===null)return{fmt:'Falta algo: di cuántas soluciones hay y rellena sus casillas.'};
    const r=ex.kind==='sols'?solsCorrige(solsDe(t),ex):window.U6R.ecu(t,ex.sol,UDH.A);return r.st==='fmt'?{fmt:r.m}:t}
  if(ex.kind==='multi'){const v=[];let vacios=0,mal='';ex.fields.forEach((f,i)=>{const w=$('[data-f="'+i+'"]',root),t=$(f.kind==='poly'?'.cj-p':'input',w).value.trim();
      if(!t){vacios++;v.push('');return}
      if(f.kind==='poly'){const r=UDH.A.check(t,f.sol,f);if(r.st==='fmt')mal=mal||r.m;v.push(t)}else{const n=exParseNum(t,f);if(n===null||Number.isNaN(n))mal=mal||'En «'+f.lab.replace(/<[^>]+>/g,'')+'» escribe solo un número.';v.push(n)}});
    if(vacios===ex.fields.length)return'';if(vacios)return{fmt:'Faltan casillas por rellenar.'};return mal?{fmt:mal}:v}
  if(ex.kind==='poly'){const t=$('.cj-p',root).value.trim();if(!t)return'';const r=UDH.A.check(t,ex.sol,ex);return r.st==='fmt'?{fmt:r.m}:t}
  if(ex.kind==='opc'){const r=root.querySelector('.opc input:checked');return r?+r.value:''}
  if(ex.kind==='pot'){const t=CAJA.leer(root);if(t==='')return'';if(t===null)return{fmt:'Falta la base de la potencia.'};
    const m=/^(-?\d+)(?:\^(-?\d+))?$/.exec(exNorm(t).replace(/\s/g,''));if(!m)return{fmt:'Escribe solo números enteros en la base y en el exponente.'};
    const b=+m[1],e=m[2]===undefined?1:+m[2];if(b===0||Math.abs(e)>400||Math.abs(b)>1e6)return{fmt:'Revisa la base y el exponente.'};return[b,e]}
  if(ex.kind==='nc'){const ms=$('.xnc-m',root).value,es=$('.xnc-e',root).value;if(!ms.trim()&&!es.trim())return'';
    const m=exParseNum(ms),e=exParseNum(es);if(m===null)return{fmt:'Escribe el número de delante (la parte con coma).'};if(es.trim()===''||e===null)return{fmt:'Escribe el exponente de 10.'};
    if(Number.isNaN(m))return{fmt:'El número de delante solo puede llevar cifras y una coma.'};if(Number.isNaN(e)||!Number.isInteger(e))return{fmt:'El exponente tiene que ser un número entero (con signo − si es negativo).'};
    return{m,e,raw:exNorm(ms).replace('.',',')+' · 10^'+e}}
  if(ex.kind==='pm'){let s=exNorm($('.xpm',root).value);if(!s)return'';const sg=s.replace(/\s+/g,'');
    let m=/^(?:±|\+\/?-|\+-)(\d+)$/.exec(sg);if(m)return{pos:true,neg:true,v:+m[1],raw:'±'+m[1]};
    m=/^(\d+),?(?:y|e|o)?\+?(-\d+)$|^(-\d+),?(?:y|e|o)?\+?(\d+)$/.exec(sg.replace(/;/g,','));
    if(m){const a=m[1]!==undefined?+m[1]:+m[4],c=m[2]!==undefined?-m[2]:-m[3];if(a===c)return{pos:true,neg:true,v:a,raw:'±'+a};return{pos:true,neg:true,v:NaN,raw:s}}
    m=/^\+?(\d+)$/.exec(sg);if(m)return{pos:true,neg:false,v:+m[1],raw:m[1]};m=/^-(\d+)$/.exec(sg);if(m)return{pos:false,neg:true,v:+m[1],raw:'−'+m[1]};
    return{fmt:'Escribe las dos soluciones, por ejemplo ±5 (o 5 y −5).'}}
  if(ex.kind==='rr'){const rs=$('.xrr-r',root).value,ss=$('.xrr-s',root).value;if(!rs.trim()&&!ss.trim())return'';
    const r=exParseNum(rs),s=exParseNum(ss);if(r===null||s===null)return{fmt:'Escribe la raíz entera y el resto.'};
    if(Number.isNaN(r)||Number.isNaN(s)||!Number.isInteger(r)||!Number.isInteger(s))return{fmt:'La raíz entera y el resto son números enteros.'};return[r,s]}
  return''}
/* Cómo se muestra lo que ha escrito (resultado del simulacro) */
function exShowX(ex,a){
  if(VARIAS(ex.kind)){const v=String(a).split(';').map(z=>z.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/-/g,'−'));
    if(ex.kind==='sis')return v.join(' ; ');
    if(ex.kind==='casillas')return v.join(' | ');
    return ex.rot?ex.rot[0]+': '+v[0]+', '+ex.rot[1]+': '+v[1]:'x = '+v[0]+', y = '+v[1]}
  if(ex.kind==='sols'){const s=solsDe(a);return s.n===0?'ninguna solución':s.v.map(v=>'x = '+v.replace('-','−')).join(' y ')}
  if(ex.kind==='ecu')return String(a).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/-/g,'−');
  if(ex.kind==='multi')return a.map((v,i)=>ex.fields[i].kind==='poly'?UDH.A.fmt(v):String(v).replace('-','−')).join(' | ');
  if(ex.kind==='poly')return UDH.A.fmt(a);
  if(ex.kind==='pot')return a[0]<0?'('+exTx([a[0],1])+')<sup>'+exTx([a[1],1])+'</sup>':a[0]+'<sup>'+exTx([a[1],1])+'</sup>';
  if(ex.kind==='nc')return String(a.raw).replace(/10\^(-?\d+)/,(z,k)=>'10<sup>'+k.replace('-','−')+'</sup>');
  if(ex.kind==='pm')return a.raw;
  if(ex.kind==='rr')return'raíz '+a[0]+', resto '+a[1];
  if(ex.kind==='opc')return ex.ops[a];
  return''}
const exPow=(b,e)=>Math.pow(b,e);
function exCheckX(ex,a){
  const nok=ex.noeq;
  if(VARIAS(ex.kind))return window.U6R[ex.kind](a,ex,UDH.A);
  if(ex.kind==='sols')return solsCorrige(solsDe(a),ex);
  if(ex.kind==='ecu')return window.U6R.ecu(a,ex.sol,UDH.A);
  if(ex.kind==='multi'){let casi=null;for(let i=0;i<ex.fields.length;i++){const f=ex.fields[i],lab=f.lab.replace(/<[^>]+>/g,'');
      if(f.kind==='poly'){const r=UDH.A.check(a[i],f.sol,f);if(r.st==='casi'){casi=casi||'En «'+lab+'»: '+r.m;continue}if(r.st!=='ok')return{st:'mal',m:'Revisa «'+lab+'».'+(r.m?' '+r.m:'')}}
      else if(Math.abs(a[i]-f.sol)>1e-9)return{st:'mal',m:'Revisa «'+lab+'».'}}
    return casi?{st:'casi',m:casi}:{st:'ok'}}
  if(ex.kind==='poly'){const r=UDH.A.check(a,ex.sol,ex);return{st:r.st,m:r.m||(r.st==='mal'?nok:undefined)}}
  if(ex.kind==='opc'){if(a===ex.sol)return{st:'ok'};return{st:'mal',m:(ex.opM&&ex.opM[a])||nok}}
  if(ex.kind==='pot'){const[b,e]=a;if(b===ex.sol[0]&&e===ex.sol[1])return{st:'ok'};
    const er=(ex.errs||[]).find(x=>x.b===b&&x.e===e);if(er)return{st:'mal',m:er.m};
    const v=exPow(b,e),w=exPow(ex.sol[0],ex.sol[1]);
    if(Math.abs(v-w)<=1e-9*Math.abs(w))return{st:'mal',m:'Esa potencia vale lo mismo, pero hay que dejarla con la misma base que tiene el enunciado.'};
    if(b!==ex.sol[0])return{st:'mal',m:'La base no cambia: es la misma que en el enunciado.'};
    return{st:'mal',m:nok}}
  if(ex.kind==='nc'){const s=ex.sol;if(Math.abs(a.m-s.m)<1e-9&&a.e===s.e)return{st:'ok'};
    const v=a.m*exPow(10,a.e),w=s.m*exPow(10,s.e);
    if(Math.abs(v-w)<=1e-9*Math.abs(w)&&(a.m<1||a.m>=10))return{st:'mal',m:'Ese número vale lo mismo, pero no está en notación científica: la parte de delante tiene que ser mayor o igual que 1 y menor que 10.'};
    if(Math.abs(a.m-s.m)<1e-9&&a.e===-s.e)return{st:'mal',m:'Casi: el exponente tiene el signo cambiado. Un número muy grande lleva exponente positivo y uno muy pequeño, negativo.'};
    if(Math.abs(a.m-s.m)<1e-9)return{st:'mal',m:'El número de delante está bien. Cuenta otra vez cuántos lugares has movido la coma: ese número es el exponente.'};
    return{st:'mal',m:nok}}
  if(ex.kind==='pm'){if(a.pos&&a.neg&&a.v===ex.sol)return{st:'ok'};
    if(!(a.pos&&a.neg))return{st:'mal',m:'Falta una solución: un número positivo tiene dos raíces cuadradas, una positiva y otra negativa (±).'};
    return{st:'mal',m:'Las dos soluciones son opuestas, pero no es ese número: busca el número que, elevado al cuadrado, da el número de dentro de la raíz.'}}
  if(ex.kind==='rr'){const[r,s]=a,S=ex.sol;if(r===S.r&&s===S.rest)return{st:'ok'};
    if(r===S.r)return{st:'mal',m:'La raíz entera está bien. El resto es el número de dentro de la raíz menos el cuadrado de la raíz entera.'};
    if(r===S.r+1)return{st:'mal',m:'Te has pasado: '+r+'² es mayor que el número. La raíz entera es el mayor número cuyo cuadrado no se pasa.'};
    return{st:'mal',m:nok}}
  return{st:'mal'}}
function exCheck(ex,a){
  if(EXK(ex.kind))return exCheckX(ex,a);
  if(ex.kind==='num'){if(Math.abs(a-ex.sol)<1e-9)return{st:'ok'};const e=(ex.errs||[]).find(x=>Math.abs(x.v-a)<1e-9);return{st:'mal',m:e&&e.m}}
  if(Q.eq(a,ex.sol))return Q.isRed(a)?{st:'ok'}:{st:'casi',m:'El valor es correcto, pero la fracción no está simplificada. Divide arriba y abajo entre su MCD.'};
  const e=(ex.errs||[]).find(x=>Q.eq(x.v,a));return{st:'mal',m:e?e.m:ex.noeq}}
/* ---------- Practica por tipo ---------- */
function exTipo(id){
  if(id==='sim')return simulacro();
  const T=EXT.find(t=>t.id===id);if(!T)return examen();
  salirClase();limpia();SEC='examen';ruta={ses:null,ap:'examen'};setHash('examen-'+id);pintaModo();
  app.innerHTML='<div class="sestitle"><p class="muted">Preparar el examen: Practica por tipo</p><h1>'+T.nom+'</h1></div>'+
   '<p><button type="button" class="btn" id="ex-atras">← Todos los tipos</button></p><div class="stack" id="ex-zona"></div>';
  $('#ex-atras').onclick=examen;
  const zona=$('#ex-zona');let ex,ints,hecho,vistos;
  function nuevo(){ex=T.gen();ints=0;hecho=false;vistos=false;if(window.__EX)window.__EX.cur=ex;pinta()}
  function racha(){const p=(LS.get(APP.pre+'ex',{}))[id]||{};return exDom(p)?'<b>Dominado</b>':'Bien a la primera y seguidas: <b>'+(p.s||0)+'</b> de 3'+((p.s||0)>=3?'. Vuelve otro día para dominarlo':'')}
  function resp(){
    if(EXK(ex.kind))return exRespX(ex,id);
    if(ex.kind==='cls')return'<div class="stack">'+ex.items.map((it,i)=>'<div class="exclf" data-i="'+i+'"><span><b>'+'abcdef'[i]+')</b> '+exN(it.h)+'</span><select aria-label="Tipo de decimal"><option value="">Elige…</option><option value="ex">Decimal exacto</option><option value="pu">Periódico puro</option><option value="mi">Periódico mixto</option><option value="ir">Número irracional</option></select><p class="exvfe" hidden></p></div>').join('')+'</div>';
    if(ex.kind==='vf')return'<div class="stack">'+ex.items.map((it,i)=>'<div class="exvf" data-i="'+i+'"><p>'+(i+1)+'. '+it.t+'</p><span class="opc" role="radiogroup"><label class="op"><input type="radio" name="vf'+i+'" value="1"><span>Verdadero</span></label><label class="op"><input type="radio" name="vf'+i+'" value="0"><span>Falso</span></label></span><p class="exvfe" hidden></p></div>').join('')+'</div>';
    if(ex.kind==='frac')return'<div class="cjw"><span>Tu respuesta (fracción irreducible)</span>'+CAJA.html('frac',{neg:true})+'</div><p class="muted">Si el resultado es un número entero, escríbelo en la casilla de arriba y deja la de abajo vacía.</p>';
    return'<label class="exnum">Tu respuesta <input type="text" id="ex-in" inputmode="'+(/^[-−]|\//.test(String(ex.sol))?'text':'decimal')+'" autocomplete="off" aria-label="Tu respuesta"> '+(ex.unit||'')+'</label>'}
  function pinta(){
    zona.innerHTML='<section class="card stack exc item"><p class="muted">'+racha()+'. Hazlo en el cuaderno'+(ex.kind==='escribe'?'.':' y escribe aquí el resultado.')+'</p>'+ex.q()+
     '<form novalidate class="stack">'+(ex.kind==='escribe'?escHTML(ex,true):resp()+'<p class="presets"><button type="submit" class="btn pri">Comprobar</button></p>')+'</form>'+
     '<div class="fb" id="ex-fb" hidden></div><div id="ex-pasos" class="stack" hidden></div>'+
     '<p class="presets"><button type="button" class="btn" id="ex-ver" hidden>Ver los pasos</button><button type="button" class="btn" id="ex-otro">Otro igual</button>'+(T.cq?'<button type="button" class="btn" id="ex-how">¿Cómo se hacía?</button>':'')+'</p>'+
     '<div id="ex-como" class="card stack" hidden><p><b>¿Cómo se hacía?</b></p><p class="presets"><button type="button" class="btn" id="ex-c1">Ver la copia del cuaderno</button>'+(T.vis?'<button type="button" class="btn" id="ex-c2">Ver el visor paso a paso</button>':'')+'</p></div></section>';
    CAJA.bind(zona);escBind(zona);
    const fb=$('#ex-fb'),form=$('form',zona);
    const msg=(c,h)=>{fb.hidden=false;fb.className='fb '+c;fb.innerHTML=h};
    const stats=(f)=>exGuarda(id,p=>{f(p)});
    form.addEventListener('submit',ev=>{ev.preventDefault();if(hecho)return;
      if(ex.kind==='escribe'){const c=escLee(form);if(!c)return;const bien=c.every(x=>x);hecho=true;form.querySelectorAll('input,button').forEach(x=>x.disabled=true);
        stats(p=>{p.n++;if(bien){exAcierto(p);p.l='ok'}else{exFallo(p);p.l='mal'}});
        msg(bien?'good':'sol',bien?'Explicación completa.':'Te ha faltado: '+ex.checks.filter((_,i)=>!c[i]).join('; ')+'. Complétalo en el cuaderno.');
        $('.muted',zona).innerHTML=racha()+'. Hazlo en el cuaderno.';return}
      if(ex.kind==='cls'){const rs=[...form.querySelectorAll('.exclf select')].map(x=>x.value);
        if(rs.some(x=>!x)){msg('hint','Clasifica los seis números antes de comprobar.');return}
        let bien=0;rs.forEach((r,i)=>{const row=form.querySelector('.exclf[data-i="'+i+'"]'),it=ex.items[i],ok=r===it.t;if(ok)bien++;
          row.classList.add(ok?'bien':'mal');const e=$('.exvfe',row);e.hidden=false;e.innerHTML=(ok?'<b class="cok">Correcto.</b> ':'<b class="cno">Incorrecto: es '+REG.EXCLN[it.t].toLowerCase()+'.</b> ')+it.e});
        form.querySelectorAll('select').forEach(x=>x.disabled=true);hecho=true;
        stats(p=>{p.n++;if(bien===6){exAcierto(p);p.l='ok'}else{exFallo(p);p.l='mal'}});
        msg(bien===6?'good':'sol','Has acertado '+bien+' de 6.'+(bien===6?'':' Mira la explicación de los que has fallado.'));
        $('.muted',zona).innerHTML=racha()+'. Hazlo en el cuaderno y escribe aquí el resultado.';return}
      if(ex.kind==='vf'){
        const rs=ex.items.map((it,i)=>{const r=form.querySelector('input[name=vf'+i+']:checked');return r?r.value==='1':null});
        if(rs.some(x=>x===null)){msg('hint','Contesta las cuatro frases antes de comprobar.');return}
        let bien=0;rs.forEach((r,i)=>{const row=form.querySelector('.exvf[data-i="'+i+'"]'),it=ex.items[i],ok=r===it.v;if(ok)bien++;
          row.classList.add(ok?'bien':'mal');const e=$('.exvfe',row);e.hidden=false;e.innerHTML=(ok?'<b class="cok">Correcto.</b> ':'<b class="cno">Incorrecto: es '+(it.v?'verdadera':'falsa')+'.</b> ')+it.e});
        form.querySelectorAll('input').forEach(x=>x.disabled=true);hecho=true;
        stats(p=>{p.n++;if(bien===4){exAcierto(p);p.l='ok'}else{exFallo(p);p.l='mal'}});
        msg(bien===4?'good':'sol','Has acertado '+bien+' de 4.'+(bien===4?'':' Mira la explicación de las que has fallado.'));
        $('.muted',zona).innerHTML=racha()+'. Hazlo en el cuaderno y escribe aquí el resultado.';return}
      let a;
      if(EXK(ex.kind)){a=exLeeX(form,ex);if(a===''){msg('hint','Escribe tu respuesta antes de comprobar.');return}if(a.fmt){msg('hint',a.fmt);return}}
      else if(ex.kind==='frac'){a=exLeeFr(form);if(a===''){msg('hint','Escribe tu respuesta antes de comprobar.');return}if(a.fmt){msg('hint',a.fmt);return}}
      else{a=exParseNum($('#ex-in').value,ex);if(a===null){msg('hint','Escribe tu respuesta antes de comprobar.');return}if(Number.isNaN(a)){msg('hint','Escribe solo un número.');return}}
      const r=exCheck(ex,a);
      CAJA.marca(form,r.marcas);
      if(r.st==='ok'){hecho=true;form.querySelectorAll('input,button').forEach(x=>x.disabled=true);
        stats(p=>{p.n++;p.l='ok';if(!vistos&&!ints)exAcierto(p)});
        msg('good','Correcto.'+(ints?'':' A la primera.'));$('.muted',zona).innerHTML=racha()+'. Hazlo en el cuaderno y escribe aquí el resultado.';$('#ex-ver').hidden=false;$('#ex-ver').textContent='Ver cómo se hace';return}
      if(r.st==='casi'){msg('casi',r.m);return}
      ints++;stats(p=>{p.n++;p.l='mal';exFallo(p)});
      msg('hint','<b class="cno">No es correcto.</b> '+(r.m||'Revisa tus pasos en el cuaderno.')+(ints>=2?' Mira los pasos y repítelo en tu cuaderno.':' Inténtalo otra vez.'));
      if(ints>=2){$('#ex-ver').hidden=false;$('.muted',zona).innerHTML=racha()+'. Hazlo en el cuaderno y escribe aquí el resultado.'}});
    $('#ex-ver').onclick=()=>{const w=$('#ex-pasos');if(!w.hidden){w.hidden=true;return}vistos=true;w.hidden=false;pasos(w)};
    $('#ex-otro').onclick=()=>{if(!hecho&&!ints)exGuarda(id,exFallo);nuevo()};
    if(T.cq){$('#ex-how').onclick=()=>{$('#ex-como').hidden=!$('#ex-como').hidden};$('#ex-c1').onclick=()=>cuaderno(T.cq)}
    const c2=$('#ex-c2');if(c2)c2.onclick=()=>abrir(T.vis[0],T.vis[1]);
  }
  function pasos(w){if(ex.kind==='vf'||ex.kind==='cls'||ex.kind==='escribe'){w.hidden=true;return}exPasosTo(w,ex)}
  nuevo();
}

/* Paso a paso de un ejercicio dentro de un contenedor (práctica y simulacro) */
function exPasosTo(w,ex){
  w.innerHTML='<h3>Paso a paso</h3><div class="pasos"></div>';const h=$('.pasos',w);
  if(ex.pizarra){h.innerHTML='<div class="pizarra" data-a="'+ex.pizarra.a+'" data-b="'+ex.pizarra.b+'" data-k="'+ex.pizarra.k+'"></div>';const z=$('.pizarra',h);REG.pizarraMM(z,ex.pizarra.a,ex.pizarra.b,ex.pizarra.k);return}
  if(Array.isArray(ex.pasos)){h.innerHTML='<ol class="ud4-pasos">'+ex.pasos.map(x=>'<li>'+x+'</li>').join('')+'</ol>';return}
  h.innerHTML='<div class="pizarra"></div>';const z=$('.pizarra',h);
  const st=ex.pasos?ex.pasos():exPasos(ex.tree);
  Player(z,st,(wk,i)=>st[i].L?exDraw(wk,st[i]):exDrawTxt(wk,st[i]))}

/* ================= 4d. SIMULACRO: examen de prueba de 45 minutos ================= */

const SIMK=APP.pre+'sim',SIMDUR=45*60000;const SIMTOT=()=>REG.simTot||8.75;const pf2=x=>String(Math.round(x*100)/100).replace('.',',');
function exBeep(){try{const ac=new (window.AudioContext||window.webkitAudioContext)();[0,.35,.7].forEach(t=>{const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=880;o.connect(g);g.connect(ac.destination);
  const T=ac.currentTime+t;g.gain.setValueAtTime(.0001,T);g.gain.exponentialRampToValueAtTime(.35,T+.02);g.gain.exponentialRampToValueAtTime(.0001,T+.25);o.start(T);o.stop(T+.3)})}catch(e){}}
const exMS=ms=>{const t=Math.floor(Math.abs(ms)/1000),m=Math.floor(t/60),s=t%60;return m+':'+(s<10?'0':'')+s};
const simLoad=()=>LS.get(SIMK,{cur:null,h:[]});
const simSave=o=>LS.set(SIMK,o);
function simBar(sim,fase){
  const el=$('#sim-bar');if(!el)return;
  const el2=Date.now()-sim.t0,rest=SIMDUR-el2,fin=rest<=0;
  const cl=$('#sim-clock');
  if(fase==='exam'){
    cl.textContent=fin?'+'+exMS(-rest):exMS(rest);cl.className='exclock'+(fin?' fin':'');
    $('#sim-lab').textContent=fin?'Tiempo extra':'Tiempo restante';
    const al=$('#sim-alerta');
    if(fin&&al.hidden){al.hidden=false;if(!sim.av){sim.av=1;const o=simLoad();if(o.cur&&o.cur.seed===sim.seed){o.cur.av=1;simSave(o)}exBeep()}}
  }}
/* Niveles del simulacro: código de 10 cifras = 1.ª cifra es el nivel (1 Con ayudas, 3 Reto); 9 cifras o menos = Tipo examen (2) */
const simNv=s=>{const v=s>=1e9?Math.floor(s/1e9):2;return v===1||v===3?v:2};
function simStart(sd,nv){const o=simLoad();const b=sd?+sd:((Date.now()%1e9)+1);const full=(REG.simNiveles&&(nv===1||nv===3)&&b<1e9)?nv*1e9+b:b;o.cur={seed:full,t0:Date.now(),fase:'exam',com:sd?1:0};simSave(o);simulacro(sd)}
function simulacro(sd){
  sd=sd&&/^\d{1,10}$/.test(String(sd))?+sd:0;
  salirClase();limpia();SEC='examen';ruta={ses:null,ap:'examen'};setHash('examen-sim'+(sd?'-'+sd:''));pintaModo();
  let o=simLoad();
  if(sd&&o.cur&&(sd>=1e9?o.cur.seed!==sd:o.cur.seed%1e9!==sd)){o.cur=null;simSave(o)}
  if(o.cur&&Date.now()-o.cur.t0>4*3600000){o.cur=null;simSave(o)}
  const cur=o.cur;
  if(!cur)return simPortada(o,sd);
  const S=REG.simGen(cur.seed),A=REG.simAps(S);
  simPagina(cur,S,A,cur.fase)}
function simPortada(o,sd){
  app.innerHTML='<div class="sestitle"><p class="muted">Preparar el examen: Simulacro</p><h1>Simulacro de examen</h1></div>'+
   '<p><button type="button" class="btn" id="ex-atras">← Preparar el examen</button></p>'+
   '<div class="card stack"><p><b>'+(REG.simDesc||'Un examen de prueba con la estructura del examen de esta unidad: 45 minutos.')+'</b></p>'+(sd?'<p class="box"><b>Simulacro común:</b> todos los de tu clase tenéis los mismos ejercicios (código '+sd+').</p>':'')+
   (REG.simIntro||'<ul class="uso"><li>Hazlo en el cuaderno o en un folio, <b>sin apuntes</b> y sin calculadora, como en el examen.</li><li>Cuando termines, o se acabe el tiempo, pulsa «He terminado» y escribe tus resultados.</li><li>Solo cuenta el resultado: bien o mal. Un resultado bien calculado pero <b>sin simplificar</b> vale el 75 % de ese apartado.</li><li>El reloj sigue en marcha aunque cambies de pantalla. Al llegar a 0 te avisa, pero puedes seguir: se anota el tiempo extra.</li><li>La nota es orientativa: en el examen de verdad también puntúan el procedimiento, la comprobación de una conversión y la variante de un problema.</li></ul>'+
   '<p>Incluye partes que se explican más adelante en clase (decimales): si todavía no las has dado, falla y mira los pasos.</p>')+
   (REG.simNiveles?simNivHTML(sd):'<p class="presets"><button type="button" class="btn pri" id="sim-ini">Empezar el simulacro</button></p>')+'</div>'+simHist(o.h);
  $('#ex-atras').onclick=examen;if(REG.simNiveles)app.querySelectorAll('[data-nv]').forEach(b=>b.onclick=()=>simStart(sd,+b.dataset.nv));else $('#sim-ini').onclick=()=>simStart(sd)}
function simNivHTML(sd){const N=REG.simNiveles,f=sd>=1e9?simNv(sd):0;
  return'<p><b>Elige el nivel</b> (una sola vez, antes de empezar):</p><div class="stack">'+[1,2,3].filter(v=>!f||v===f).map(v=>'<div class="card stack"><p><b>'+N[v].nom+'</b>: '+N[v].desc+'</p><p class="presets"><button type="button" class="btn'+(v===2?' pri':'')+'" data-nv="'+v+'" id="sim-ini'+v+'">Empezar «'+N[v].nom+'»</button></p></div>').join('')+'</div><p class="box"><b>'+N.aviso+'</b></p>'}
function simHist(h){
  if(!h.length)return'';
  return'<div class="card stack"><h2>Tus últimos simulacros</h2><div class="scroll"><table class="t"><tr><th>Fecha</th><th>Nota</th><th>Tiempo</th></tr>'+h.map(x=>{const d=new Date(x.f);
    return'<tr><td>'+d.getDate()+'/'+(d.getMonth()+1)+', '+d.getHours()+':'+(d.getMinutes()<10?'0':'')+d.getMinutes()+'</td><td>'+(x.res?'<b>'+x.res+'</b> / <b>'+x.expl+'</b>':x.v===1&&!REG.simNota1?'<b>Con ayudas</b>':'<b>'+String(x.n).replace('.',',')+'</b> / 10'+(x.v===3?', Reto':x.v===1?', Con ayudas':''))+'</td><td>'+exMS(x.t)+(x.x>0?' <span class="cno">(+'+exMS(x.x)+')</span>':'')+'</td></tr>'}).join('')+'</table></div></div>'}
/* Enunciados */
/* Cuerpo del simulacro a partir de REG.simEstructura (lista de secciones) y S.secs (ítems ya generados) */
const simTexto=()=>'<label class="sim-txt">Tu explicación (aquí o en el cuaderno)<textarea rows="2"></textarea></label>';
/* Lo escrito se guarda en el dispositivo: así no se pierde al pulsar «He terminado» ni al cambiar de pantalla */
const simCampos=()=>[...app.querySelectorAll('.exsim .exap')].map(b=>[b.dataset.id,[...b.querySelectorAll('input,textarea,select')]]);
function simGuarda(cur){const o=simLoad();if(!o.cur||o.cur.seed!==cur.seed)return;const r={};
  simCampos().forEach(([id,L])=>{const v=L.map(c=>c.type==='radio'||c.type==='checkbox'?c.checked:c.value);
    /* las casillas de «lo que he puesto» solo existen al corregir */
    r[id]=v.concat((o.cur.r&&o.cur.r[id]||[]).slice(v.length))});
  o.cur.r=r;o.cur.ver=[...app.querySelectorAll('.exsim [data-esc]:not([hidden])')].map(e=>e.closest('.exap').dataset.id);simSave(o);cur.r=r;cur.ver=o.cur.ver}
function simRecupera(cur){
  simCampos().forEach(([id,L])=>{const v=cur.r&&cur.r[id];if(v)L.forEach((c,i)=>{if(v[i]===undefined)return;
    if(c.type==='radio'||c.type==='checkbox')c.checked=!!v[i];else if(v[i]){c.value=v[i];c.dispatchEvent(new Event('input',{bubbles:true}))}})});
  (cur.ver||[]).forEach(id=>{const b=$('.exap[data-id="'+id+'"] [data-esc-ver]',app);if(b)b.click()});
  const z=$('.exsim',app);['input','change','click'].forEach(t=>z.addEventListener(t,()=>simGuarda(cur)))}
function simCuerpoE(S,fase){
  const inp=fase==='corr',L='abcdefgh';let h='';
  S.secs.forEach(sec=>{
    h+='<section class="card stack"><h2>'+sec.n+'. <span class="muted">('+pf2(sec.pts)+' p)</span> '+sec.t+'</h2>'+(sec.nota?'<p class="muted">'+sec.nota+'</p>':'')+
     sec.items.map((it,i)=>{let r='';
       if(inp){if(it.k==='vf')r='<span class="opc" role="radiogroup"><label class="op"><input type="radio" name="s'+it.id+'" value="1"><span>Verdadero</span></label><label class="op"><input type="radio" name="s'+it.id+'" value="0"><span>Falso</span></label></span>';
         else if(it.k==='frac')r='<div class="cjw"><span>Tu respuesta (fracción irreducible)</span>'+CAJA.html('frac',{neg:true})+'</div>';
         else if(it.k==='x')r=exRespX(it.ex,'s'+it.id);
         else if(it.k==='esc')r=simTexto()+escHTML(it.ex,false);
         else r='<label class="exnum">Tu respuesta <input type="text" inputmode="'+(it.ex&&Number.isInteger(it.ex.sol)&&it.ex.sol>=0?'decimal':'text')+'" autocomplete="off" aria-label="Tu respuesta"> '+((it.ex&&it.ex.unit)||'')+'</label>'}
       /* durante el tiempo también se puede contestar; la respuesta modelo sale al terminar */
       else if(it.k==='x')r=exRespX(it.ex,'s'+it.id);
       else if(it.k==='esc')r=simTexto();
       else if(it.k==='num')r='<label class="exnum">Tu respuesta <input type="text" inputmode="text" autocomplete="off" aria-label="Tu respuesta"> '+((it.ex&&it.ex.unit)||'')+'</label>';
       return'<div class="exap'+(it.k==='vf'?' exvf':'')+'" data-id="'+it.id+'"><p><b>'+L[i]+')</b> '+it.enun+'</p>'+(S.niv===1&&it.pista?'<details class="pista"><summary>💡 Pista</summary><p class="muted">'+it.pista+'</p></details>':'')+r+'</div>'}).join('')+'</section>'});
  return h}
const simOp=(ex)=>'<div class="exe">'+ex.expr()+'</div>';
function simCuerpo(S,fase){
  if(REG.simEstructura)return simCuerpoE(S,fase);
  const inp=fase==='corr';
  const cf=(id,lab)=>inp?'<div class="cjw"><span>'+lab+'</span>'+CAJA.html('frac',{neg:true})+'</div>':'';
  const nu=(id,u)=>inp?'<label class="exnum">Tu respuesta <input type="text" inputmode="decimal" autocomplete="off" aria-label="Tu respuesta"> '+(u||'')+'</label>':'';
  let h='';
  h+='<section class="card stack"><h2>1. <span class="muted">(1 p)</span> Verdadero o falso</h2>'+S.v.map((it,i)=>'<div class="exap exvf" data-id="1'+'abcd'[i]+'"><p><b>'+'abcd'[i]+')</b> '+it.t+'</p>'+(inp?'<span class="opc" role="radiogroup"><label class="op"><input type="radio" name="s1'+i+'" value="1"><span>Verdadero</span></label><label class="op"><input type="radio" name="s1'+i+'" value="0"><span>Falso</span></label></span>':'')+'</div>').join('')+'</section>';
  h+='<section class="card stack"><h2>2. <span class="muted">(0,5 p)</span> Clasifica cada número</h2>'+S.cl.items.map((it,i)=>'<div class="exap exclf" data-id="2'+'abcdef'[i]+'"><span><b>'+'abcdef'[i]+')</b> '+exN(it.h)+'</span>'+(inp?'<select aria-label="Tipo de decimal"><option value="">Elige…</option><option value="ex">Decimal exacto</option><option value="pu">Periódico puro</option><option value="mi">Periódico mixto</option><option value="ir">Número irracional</option></select>':'')+'</div>').join('')+'</section>';
  h+='<section class="card stack"><h2>3. <span class="muted">(1 p)</span> mcm y MCD</h2><p class="muted">Factoriza los dos números y calcula las dos cosas. Las listas de múltiplos y divisores no puntúan.</p>'+S.m.map((ex,i)=>'<div class="exap" data-id="3'+'ab'[i]+'"><p><b>'+'ab'[i]+')</b> '+ex.k+' de <b>'+ex.a+'</b> y <b>'+ex.b+'</b></p>'+nu('3'+i,'')+'</div>').join('')+'</section>';
  h+='<section class="card stack"><h2>4. <span class="muted">(3 p)</span> Operaciones combinadas</h2><p class="muted">Calcula y simplifica. Si no simplificas el resultado, el apartado vale el 75 %.</p>'+S.c.map((ex,i)=>'<div class="exap" data-id="4'+'abcd'[i]+'"><p><b>'+'abcd'[i]+')</b></p>'+simOp(ex)+cf('4'+i,'Tu respuesta (fracción irreducible)')+'</div>').join('')+'</section>';
  h+='<section class="card stack"><h2>5. <span class="muted">(1 p)</span> Decimales a fracción</h2><p class="muted">Pasa cada decimal a fracción irreducible. Si no simplificas, el apartado vale el 75 %. El arco marca el periodo. Después, comprueba en el cuaderno el último dividiendo numerador entre denominador (0,25 p en el examen real; no se corrige aquí).</p>'+S.d.map((ex,i)=>'<div class="exap" data-id="5'+'abc'[i]+'"><p><b>'+'abc'[i]+')</b></p><p class="exe">'+exN(REG.dTxt(ex.d))+'</p>'+cf('5'+i,'Tu respuesta (fracción irreducible)')+'</div>').join('')+'</section>';
  h+='<section class="card stack"><h2>6. <span class="muted">(2,5 p)</span> Problemas</h2>'+S.p.map((ex,i)=>'<div class="exap" data-id="6'+'ab'[i]+'"><p><b>'+'ab'[i]+')</b></p>'+ex.q()+(ex.kind==='frac'?cf('6'+i,'Tu respuesta (fracción irreducible)'):nu('6'+i,ex.unit))+'</div>').join('')+'</section>';
  h+='<section class="card stack exoff"><h2>7. <span class="muted">(1 p)</span> Variante de un problema</h2><p class="muted">Elige uno de los problemas del apartado 6, cambia un dato o una condición (no vale cambiar solo los nombres), escribe el nuevo enunciado y resuélvelo. No se corrige aquí: tu profesor lo corrige en el examen real. Hazlo en el cuaderno si te sobra tiempo.</p></section>';
  return h}
function simPagina(cur,S,A,fase){
  const exam=fase==='exam';
  app.innerHTML='<div class="exsim"><div class="exbar" id="sim-bar"><span><span class="muted" id="sim-lab"></span><br><span class="exclock" id="sim-clock">45:00</span></span>'+
   (exam?'<button type="button" class="btn pri" id="sim-fin">He terminado</button>':'<span class="muted">Tiempo empleado: <b>'+exMS(cur.te-cur.t0)+'</b>'+(cur.te-cur.t0>SIMDUR?' <span class="cno">(+'+exMS(cur.te-cur.t0-SIMDUR)+')</span>':'')+'</span>')+'</div>'+
   '<div class="exalerta" id="sim-alerta" role="alert" hidden>⏰ Se ha acabado el tiempo (45:00). Puedes seguir, pero anota cuánto te pasas: el tiempo extra se registra.</div>'+
   '<div class="sestitle"><p class="muted">Preparar el examen: Simulacro</p><h1>'+(REG.simTitulo||'Simulacro: UD2 Fracciones y decimales')+(REG.simNiveles&&S.niv?', '+REG.simNiveles[S.niv].nom:'')+'</h1></div>'+
   (exam?'<div class="card"><p><b>Haz el desarrollo en el cuaderno.</b> Escribe aquí cada respuesta sobre la marcha o al final, como prefieras. Cuando termines, pulsa «He terminado».</p></div>':'<div class="card"><p><b>Completa lo que te falte.</b> Lo que dejes en blanco cuenta como mal. En las explicaciones, mira la respuesta modelo y marca lo que has puesto. Después pulsa «Calcular mi nota».</p></div>')+
   '<div class="stack">'+simCuerpo(S,fase)+'</div>'+(exam?'':'<p class="presets"><button type="button" class="btn pri" id="sim-nota">Calcular mi nota</button></p><p class="dfalta" id="sim-aviso" hidden></p>')+'</div>';
  const top=($('.top')||{offsetHeight:0}).offsetHeight;$('#sim-bar').style.top=top+'px';$('#sim-alerta').style.top=(top+($('#sim-bar').offsetHeight||60))+'px';
  CAJA.bind(app);escBind(app);simRecupera(cur);
  if(exam){
    simBar(cur,'exam');exTick=setInterval(()=>simBar(cur,'exam'),500);
    $('#sim-fin').onclick=()=>{simGuarda(cur);const o=simLoad();if(!o.cur)return;o.cur.fase='corr';o.cur.te=Date.now();simSave(o);simulacro()}}
  else{
    const el=cur.te-cur.t0;$('#sim-clock').textContent=exMS(el);$('#sim-clock').className='exclock'+(el>SIMDUR?' fin':'');$('#sim-lab').textContent='Tiempo empleado';
    $('#sim-nota').onclick=()=>simNota(cur,S,A)}}
/* Lee las respuestas y calcula la nota */
function simNota(cur,S,A){
  const R=[];
  A.forEach(a=>{
    const box=$('.exap[data-id="'+a.id+'"]',app),r={id:a.id,ej:a.ej,max:a.max,pts:0,pr:a.pr};
    if(a.k==='vf'){const i=+a.id.charCodeAt(1)-97,x=box.querySelector('input:checked');r.resp=x?(x.value==='1'?'Verdadero':'Falso'):'';r.ok=x?x.value==='1'===a.it.v:false;r.cor=a.it.v?'Verdadero':'Falso';r.nota=a.it.e;if(r.ok)r.pts=a.max;r.est=!x?'blanco':r.ok?'ok':'mal'}
    else if(a.k==='cl'){const x=box.querySelector('select').value;r.resp=x?REG.EXCLN[x]:'';r.cor=REG.EXCLN[a.it.t];r.nota=a.it.e;r.ok=x===a.it.t;if(r.ok)r.pts=a.max;r.est=!x?'blanco':r.ok?'ok':'mal'}
    else if(a.k==='frac'){const v=exLeeFr(box);r.cor=exTx(a.ex.sol);
      if(v===''){r.est='blanco';r.resp=''}else if(v.fmt){r.est='fmt';r.resp='(no válido)';r.nota=v.fmt}
      else{r.resp=exTx(v);const c=exCheck(a.ex,v);if(c.st==='ok'){r.est='ok';r.pts=a.max}else if(c.st==='casi'){r.est='casi';r.pts=a.max*.75;r.nota='El valor es correcto, pero no está simplificado: cuenta el 75 %.'}else{r.est='mal';r.nota=c.m||'';r.cod=exCod(c.m)}}}
    else if(a.k==='esc'){const c=escLee(box);r.cor='';r.resp='';
      /* cada casilla marcada cuenta su parte del apartado */
      const n=c?c.filter(Boolean).length:0;
      if(!c){r.est='blanco'}else if(n===c.length){r.est='ok';r.pts=a.max}else{r.est=n?'parte':'mal';r.pts=a.max*n/c.length;r.nota='Te ha faltado: '+a.ex.checks.filter((_,i)=>!c[i]).join('; ')+'.'}r.esc=1}
    else if(a.k==='x'){const v=exLeeX(box,a.ex);r.cor=a.ex.solTxt||(a.ex.kind==='poly'?UDH.A.fmt(a.ex.sol):a.ex.kind==='sols'||a.ex.kind==='ecu'?exShowX(a.ex,a.ex.kind==='sols'?[a.ex.sol.length].concat(a.ex.sol).join(';'):a.ex.sol):a.ex.solTxt);
      if(v===''){r.est='blanco';r.resp=''}else if(v.fmt){r.est='fmt';r.resp='(no válido)';r.nota=v.fmt}
      else{r.resp=exShowX(a.ex,v);const c=exCheck(a.ex,v);if(c.st==='ok'){r.est='ok';r.pts=a.max}else{r.est='mal';r.nota=c.marcas?'Casillas bien: '+c.marcas.filter(Boolean).length+' de '+c.marcas.length+'.':c.m||'';r.cod=exCod(c.m);
        /* tablas: cada casilla bien cuenta su parte */
        const n=c.marcas?c.marcas.filter(Boolean).length:0;if(n){r.est='parte';r.pts=a.max*n/c.marcas.length}}}}
    else{const t0=box.querySelector('input[type=text]').value,vn=exParseNum(t0,a.ex);r.cor=(a.ex.solTxt||String(a.ex.sol))+(a.ex.unit&&!a.ex.solTxt?' '+a.ex.unit:'');
      if(vn===null){r.est='blanco';r.resp=''}else if(Number.isNaN(vn)){r.est='fmt';r.resp='(no válido)'}
      else{r.resp=String(vn).replace('.',',');const c=exCheck(a.ex,vn);if(c.st==='ok'){r.est='ok';r.pts=a.max}else{r.est='mal';r.nota=c.m||'';r.cod=exCod(c.m)}}}
    R.push(r)});
  const pts=R.reduce((s,r)=>s+r.pts,0),nota=Math.round(pts/SIMTOT()*100)/10,te=cur.te-cur.t0,x=Math.max(0,te-SIMDUR);
  const par=esc=>{const L=R.filter(r=>!!r.esc===esc);return L.filter(r=>r.est==='ok').length+' de '+L.length};
  const dos=R.some(r=>r.esc)?{res:par(false),expl:par(true)}:null;
  const o=simLoad();o.h=[{f:Date.now(),n:nota,p:Math.round(pts*100)/100,t:te,x,v:simNv(cur.seed)}].concat(o.h||[]).slice(0,5);o.cur=null;simSave(o);
  simResultado(S,A,R,pts,nota,te,x,cur.seed,dos)}
/* Informe al profesor: el formulario lo crea el docente (un campo largo para el resumen; el nombre se escribe a mano en el formulario). Sin FORM_SIM la app no ofrece el envío. */
const FORM_SIM='';
const exCod=m=>{if(!m)return'';const k=Object.keys(MSG).find(z=>MSG[z]===m);return k||String(m).normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[^a-z ]/g,'').trim().split(/\s+/).slice(0,3).join('_')};
const exFecha=()=>{const d=new Date(),z=n=>String(n).padStart(2,'0');return d.getFullYear()+'-'+z(d.getMonth()+1)+'-'+z(d.getDate())+'T'+z(d.getHours())+':'+z(d.getMinutes())};
const exMinS=ms=>Math.floor(ms/60000)+'m'+String(Math.floor(ms/1000)%60).padStart(2,'0');
function exResumenSim(R,pts,nota,te,x,seed){
  const F2=R.filter(r=>r.est!=='ok').map(r=>r.id+':'+r.pr+':'+r.est+(r.cod?':'+r.cod:''));
  return 'SIM|'+(ALU.g||'sin')+'|'+exFecha()+'|nota '+nota+'|pts '+Math.round(pts*100)/100+'/'+SIMTOT()+'|t '+exMinS(te)+(x>0?'|extra '+exMinS(x):'')+'|sem '+seed+'|'+(F2.length?'fallos '+F2.join(','):'sin fallos')}
function exResumenPra(){
  const o=LS.get(APP.pre+'ex',{}),h=LS.get(SIMK,{h:[]}).h||[];
  return 'PRA|'+(ALU.g||'sin')+'|'+exFecha()+'|'+EXT.map(t=>{const p=o[t.id];return t.id+':'+(p?p.n+'i/mej'+p.b+'/'+(p.l||'-'):'0')}).join(',')+'|sims '+h.map(z=>z.n+'@'+exMinS(z.t)).join(',')}
function exEnvioHTML(k,tit,btn){
  if(!FORM_SIM)return'';
  return'<div class="card stack"><h2>'+tit+'</h2><p class="muted">Se abre un formulario con tu resumen ya escrito. Escribe tu nombre y primer apellido y pulsa «Enviar».</p>'+
   '<label for="env-g-'+k+'">Grupo<select id="env-g-'+k+'"><option value="">Elige tu grupo</option><option>2ºA</option><option>2ºB</option></select></label>'+
   '<p class="presets"><a class="btn pri" id="env-a-'+k+'" target="_blank" rel="noopener">'+btn+'</a><button type="button" class="btn" id="env-c-'+k+'">Copiar resumen</button></p><p class="dfalta" id="env-v-'+k+'" hidden></p></div>'}
function exEnvioBind(k,fn){
  if(!FORM_SIM)return;
  const g=$('#env-g-'+k),a=$('#env-a-'+k),c=$('#env-c-'+k),v=$('#env-v-'+k);g.value=ALU.g||'';
  g.onchange=()=>{ALU={n:'',g:g.value};LS.set(APP.pre+'alumno',ALU);v.hidden=true};
  const av=t=>{v.textContent=t;v.hidden=!t};
  a.addEventListener('click',ev=>{if(!ALU.g){ev.preventDefault();av('Elige primero tu grupo.');return}
    if(TEST){ev.preventDefault();av('Modo prueba: no se envía nada.');return}
    a.href=FORM_SIM+encodeURIComponent(fn());av('En el formulario: escribe tu nombre y primer apellido y pulsa «Enviar». Si no se ha abierto, pulsa «Copiar resumen» y pégalo tú.')});
  c.onclick=()=>{if(!ALU.g){av('Elige primero tu grupo.');return}
    try{navigator.clipboard.writeText(fn()).then(()=>av('Resumen copiado.'),()=>av('No se ha podido copiar.'))}catch(_){av('No se ha podido copiar.')}}}
function simNivSig(nv,pc,nota,N){if(!REG.simNiveles)return'';
  if(nv===1)return'<div class="card stack"><p><b>'+(pc>=.8?N.sube:pc>=.5?N.repite:N.practica)+'</b></p>'+(pc>=.8?'<p class="presets"><button type="button" class="btn pri" id="sim-sube">Probar Tipo examen</button></p>':'')+'</div>';
  if(nv===2&&nota>=7)return'<div class="card stack"><p><b>'+N.aReto+'</b></p><p class="presets"><button type="button" class="btn pri" id="sim-reto">Probar el Reto</button></p></div>';
  return''}
function simResultado(S,A,R,pts,nota,te,x,seed,dos){
  limpia();SEC='examen';pintaModo();setHash('examen-sim');
  const col=nota>=5?'ok':'no',falls=[...new Set(R.filter(r=>r.est!=='ok').map(r=>r.pr))];
  const N=REG.simNiveles||{},nv=REG.simNiveles?simNv(seed):2,pc=pts/SIMTOT(),nOk=R.filter(r=>r.est==='ok').length;
  const EJN=REG.simEstructura?Object.fromEntries(REG.simEstructura.map(s=>[s.id,s.id+'. '+s.t])):{1:'1. Verdadero o falso',2:'2. Clasificar decimales',3:'3. mcm y MCD',4:'4. Operaciones combinadas',5:'5. Decimales a fracción',6:'6. Problemas'};
  const EV={ok:'✓ Bien',parte:'≈ Incompleto',casi:'≈ Sin simplificar (75 %)',mal:'✗ Mal',blanco:'— En blanco',fmt:'✗ No válido'};
  const nom=id=>(EXT.find(t=>t.id===id)||{nom:id}).nom;
  let tab='';
  (REG.simEstructura?REG.simEstructura.map(s=>s.id):[1,2,3,4,5,6]).forEach(ej=>{const L=R.filter(r=>r.ej===ej),p=L.reduce((s,r)=>s+r.pts,0),m=L.reduce((s,r)=>s+r.max,0);
    tab+='<section class="card stack"><h2>'+EJN[ej]+' <span class="muted">'+String(Math.round(p*100)/100).replace('.',',')+' de '+String(Math.round(m*100)/100).replace('.',',')+' p</span></h2>'+
      L.map(r=>{const a=A.find(z=>z.id===r.id);return'<div class="exres '+(r.est==='ok'?'bien':r.est==='casi'||r.est==='parte'?'casi':'mal')+'" data-id="'+r.id+'"><p><b>'+r.id.slice(1)+')</b> '+EV[r.est]+(r.resp?'. Tu respuesta: <b>'+r.resp+'</b>':'')+(r.est!=='ok'&&r.cor?'. Correcta: <b>'+r.cor+'</b>':'')+'</p>'+
        (r.nota&&r.est!=='ok'?'<p class="muted">'+r.nota+'</p>':'')+(a.ex&&a.ex.modelo?'<div class="box">'+a.ex.modelo+'</div>':'')+
        ((a.ex&&(a.ex.tree||a.ex.pasos||a.ex.pizarra))?'<p class="presets"><button type="button" class="btn" data-pasos="'+r.id+'">Ver los pasos</button></p><div class="stack" data-ph="'+r.id+'" hidden></div>':'')+'</div>'}).join('')+'</section>'});
  app.innerHTML='<div class="sestitle"><p class="muted">Preparar el examen: Simulacro</p><h1>Resultado del simulacro</h1></div>'+
   ('<div class="card stack exnota '+(nv===1&&!REG.simNota1?(pc>=.8?'ok':'no'):col)+'">'+(nv===1&&!REG.simNota1?'<p><b>Con ayudas</b>: Has acertado '+nOk+' de '+A.length+' apartados.</p>':'<p class="exnn">'+String(nota).replace('.',',')+' <span>/ 10</span></p>')+'<p>'+(nv===1&&!REG.simNota1?'':'Puntos: <b>'+pf2(pts)+'</b> de '+pf2(SIMTOT())+'. ')+'Tiempo: <b>'+exMS(te)+'</b>'+(x>0?'; <span class="cno">te has pasado '+exMS(x)+'</span>':'')+'.</p>'+(dos?'<p>Resultados correctos: <b>'+dos.res+'</b>. Explicaciones completas, según lo que has marcado: <b>'+dos.expl+'</b>.</p>':'')+
   '<p class="muted">'+((nv===1?N.sinNota:nv===3?N.avisoReto:'')||REG.simAviso||'Solo cuentan resultados: en el examen real también puntúan la comprobación del apartado 5, la variante del apartado 7 y el procedimiento (hasta 1,25 puntos más), así que esta nota puede salir algo más baja que la real.')+'</p></div>')+
   simNivSig(nv,pc,nota,N)+(falls.length?'<div class="card stack"><h2>Practica lo que has fallado</h2><p class="presets">'+falls.map(id=>'<button type="button" class="btn" data-pr="'+id+'">'+nom(id)+'</button>').join('')+'</p></div>':'')+
   exEnvioHTML('sim','Enviar mi resultado al profesor','Enviar mi resultado')+tab+'<p class="presets"><button type="button" class="btn pri" id="sim-otro">Otro simulacro</button><button type="button" class="btn" id="ex-atras">← Preparar el examen</button></p>'+simHist(simLoad().h);
  exEnvioBind('sim',()=>exResumenSim(R,pts,nota,te,x,seed));
  app.querySelectorAll('[data-pr]').forEach(b=>b.onclick=()=>exTipo(b.dataset.pr));
  $('#sim-otro').onclick=()=>simStart(null,nv);{const b1=$('#sim-sube');if(b1)b1.onclick=()=>simStart(null,2);const b2=$('#sim-reto');if(b2)b2.onclick=()=>simStart(null,3)}$('#ex-atras').onclick=examen;
  app.querySelectorAll('[data-pasos]').forEach(b=>b.onclick=()=>{const id=b.dataset.pasos,w=$('[data-ph="'+id+'"]',app);if(!w.hidden){w.hidden=true;return}w.hidden=false;if(!w.firstChild)exPasosTo(w,A.find(z=>z.id===id).ex)})}

function setModo(m){
  if(m==='clase'&&ACS)return cuaderno();
  if(m==='clase'){MODO='clase';try{if(!TEST)localStorage.setItem(APP.pre+'modo','clase')}catch(e){}
    document.documentElement.classList.add('clase');
    if(ruta.ses&&ruta.ap!=='guion')abrir(ruta.ses);else home();return}
  if(m==='cuaderno')cuaderno(ruta.ses||undefined);else examen()}
$('#modo-clase').onclick=()=>setModo('clase');$('#modo-cuaderno').onclick=()=>setModo('cuaderno');$('#modo-examen').onclick=()=>setModo('examen');$('#btn-home').onclick=home;
document.documentElement.classList.toggle('clase',MODO==='clase');pintaModo();
/* Zona ACS (fase 4): el módulo vive en el archivo acs_mod.js del artefacto y usa estas piezas de la app */
(()=>{const H={},T=(k,f)=>{try{H[k]=f()}catch(e){(H.miss=H.miss||[]).push(k)}};
  T('$',()=>$);T('app',()=>app);T('limpia',()=>limpia);T('salirClase',()=>salirClase);T('setHash',()=>setHash);T('pintaModo',()=>pintaModo);T('LS',()=>LS);T('F',()=>F);T('Q',()=>Q);T('M',()=>M);
  T('exR',()=>exR);T('exPick',()=>exPick);T('exN',()=>exN);T('exLn',()=>exLn);T('exStepsTxt',()=>exStepsTxt);T('exTx',()=>exTx);T('exCheck',()=>exCheck);T('exLeeFr',()=>exLeeFr);T('exPasosTo',()=>exPasosTo);
  T('CAJA',()=>CAJA);T('TEST',()=>TEST);T('RG',()=>RG);T('exBeep',()=>exBeep);T('exMS',()=>exMS);T('exEnvioHTML',()=>exEnvioHTML);T('exEnvioBind',()=>exEnvioBind);T('examen',()=>examen);T('exTipo',()=>exTipo);T('EXT',()=>EXT);T('home',()=>home);
  H.getAcs=()=>ACS;H.setAcs=v=>{ACS=!!v;try{localStorage.setItem(NS+APP.pre+'acs-on',ACS?'1':'0')}catch(e){}};H.getReg=()=>REGISTRO&&!TEST;H.getModo=()=>MODO;H.getAlu=()=>ALU;H.setSEC=v=>{SEC=v};H.setRuta=v=>{ruta=v};H.getTick=()=>exTick;H.setTick=v=>{exTick=v};H.getRnd=()=>exRnd;H.setRnd=v=>{exRnd=v};
  window.__FPP_H=H})();
function boot(){
if(ACS&&!AXH('ok'))ACS=false;
const h0=(location.hash||'').slice(1).split('-');
/* #ep-<epígrafe> (lo usa «Qué hemos dado»): abre Clase en la primera pantalla de ese epígrafe, sin guardar el modo en el dispositivo */
if(h0[0]==='ep'&&h0[1]){const e=h0[1];
  for(const s of SESIONES){const j=s.id==='rp'||!s.pantallas?-1:s.pantallas.findIndex(p=>p.ep===e||String(p.ep||'').startsWith(e+'.'));
    if(j<0)continue;
    if(ACS)return cuaderno(s.id);
    MODO='clase';document.documentElement.classList.add('clase');pintaModo();ENT={i:j};return abrir(s.id)}}
if(ACS&&h0[0]==='examen'&&h0[1]!=='acs')h0[1]='';
if(h0[0]==='deberes')deberes(h0[1],h0[2]);else if(h0[0]==='cuaderno')cuaderno(h0[1]);else if(h0[0]==='examen'){if(h0[1]==='sim')simulacro(h0[2]);else if(h0[1]==='acs'){const goAcs=()=>{if(window.ACSMOD&&window.ACSMOD.ok())window.ACSMOD.open(h0[2],h0[3]);else examen()};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',goAcs);else goAcs()}else if(h0[1]&&EXT.some(t=>t.id===h0[1]))exTipo(h0[1]);else examen()}else if(h0[0]&&SESIONES.some(s=>s.id===h0[0])){if(h0[1]==='cuaderno'&&MODO!=='clase')cuaderno(h0[0]);else abrir(h0[0],h0[1])}else home();
}
/* Con el modo ACS activo se espera a que cargue acs_mod.js (va después de este bloque) */
UDH.arranca=function(){UDH.init.forEach(f=>f());if(ACS&&document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot()};

/* Capa de idiomas ELIMINADA (7/12/2026, decisión del docente). UDH.T se conserva como paso directo del texto en español. */
UDH.lang='es';
UDH.T=o=>o==null?'':typeof o!=='object'?o:o.es;

/* ===== LIBRERÍA DE PANTALLAS UD (canon v2, 10/11/2026). Generalizada desde el piloto UD3 Mt b1. Solo añade: no cambia nada de UD2. =====
   El contenido la usa con: const {L1,hid,tb,idxB,pot,potC,col,fac,ES,PS,lista,tarjetas,OK,NO,MU,BOX,RZ,RZB,WRAP}=UDH.L;
   Colores con significado: APP.colores = {nombre:'#hex'} (UD3 Mt: base azul, exp naranja). */
UDH.L=(()=>{
  const L1=h=>'<p class="xl">'+h+'</p>';
  const hid=(v,h)=>v?h:'<span style="visibility:hidden">'+h+'</span>';
  const tb=rows=>'<div class="scroll"><table class="t">'+rows.map(r=>'<tr>'+r.join('')+'</tr>').join('')+'</table></div>';
  const idxB=(L,cur,off)=>'<ul class="bloqs w">'+L.concat(off||[]).map((b,j)=>{const of=j>=L.length;
    return'<li class="'+(of?'off':cur<0?'':j===cur?'act':'off')+'"><span class="rn">'+b[0]+'</span><span>'+b[1]+(!of&&j===cur?'<ul>'+b[2].map(x=>'<li>'+x+'</li>').join('')+'</ul>':'')+'</span></li>'}).join('')+'</ul>';
  const col=(n,h)=>'<b style="color:'+((APP.colores||{})[n]||'inherit')+'">'+h+'</b>';
  const pot=(b,e)=>b+'<sup>'+e+'</sup>';
  const potC=(b,e)=>col('base',b)+'<sup>'+col('exp',e)+'</sup>';
  const fac=(b,n)=>Array(n).fill(b).join(' · ');
  /* Pasos: ES(L,k,r,st) → {n visibles, ok hecho, act en curso}; «Siguiente» (r ≥ 1) destapa todo */
  const ES=(L,k,r,st)=>{const tot=L[k].pasos.length,n=r>=1?tot:(st?st.n[k]:0),fo=!!st&&r>=1&&st.foco!=null;
    /* F4 (Rev UD3, 23/11/2026): una pregunta por pantalla. En la práctica (r<1) se atenúan los apartados que no están en curso; en el repaso (r≥1), al tocar un apartado se resalta y se atenúa el resto (otro toque lo suelta). */
    return{n,ok:n>=tot,act:!!st&&r<1&&st.cur===k&&st.n[k]>0,dim:L.length>1&&!!st&&(r<1?st.cur!==k:fo&&st.foco!==k),foc:fo&&st.foco===k}};
  const PS=(it,e)=>it.pasos.slice(0,e.n).map((h,j)=>'<span class="ud-p'+(e.act&&j===e.n-1?' ud-new':'')+'">'+h+'</span>').join('');
  /* Lista de ejercicios con los pasos en la misma línea (pocos pasos cortos) */
  const lista=(L,r,st,pre)=>(pre?'<p class="preg">'+pre+'</p>':'')+L.map((it,k)=>{const e=ES(L,k,r,st);
    return'<p class="xl ud-it'+(e.act||e.foc?' ud-hl':'')+(e.dim?' ud-dim':'')+'" data-ek="'+k+'">'+(L.length>1?'<b>'+'abcdefgh'[k]+')</b> ':'')+it.q+PS(it,e)+'</p>'}).join('');
  /* Tarjetas: una por apartado; cada paso en su línea con su número en un círculo; resultado junto al enunciado al terminar */
  const tarjetas=(L,r,st)=>'<div class="ud-cards">'+L.map((it,k)=>{const e=ES(L,k,r,st);
    return'<div class="ud-card'+(e.act||e.foc?' ud-hl':'')+(e.dim?' ud-dim':'')+'" data-ek="'+k+'"><div class="ud-q"><b>'+'abcdefgh'[k]+')</b> '+it.q+(e.ok&&it.fin!=null?' = <b>'+it.fin+'</b>':'')+'</div>'+
      it.pasos.map((h,j)=>'<div class="ud-st'+(e.n>j?'':' ud-oc')+(e.act&&e.n===j+1?' ud-new':'')+'"><span class="ud-n">'+(j+1)+'</span><span class="ud-sx">'+h+'</span></div>').join('')+'</div>'}).join('')+'</div>';
  /* Ejercicios para el tiempo de copia (alumnado con traducción): lista numerada y soluciones plegadas */
  /* Deberes del libro traducidos (alumnado con traducción): [[n.º de actividad, enunciado, [apartados…]], …] */
  const debT=L=>'<div class="ud-deb">'+L.map(x=>'<p class="ud-dq"><b>'+x[0]+'.</b> '+x[1]+'</p>'+(x[2]&&x[2].length?'<p class="ud-di">'+x[2].map((h,j)=>'<span><b>'+'abcdefghij'[j]+')</b> '+h+'</span>').join('')+'</p>':'')).join('')+'</div>';
  /* Texto y maquetación comunes a los bloques: correcto/incorrecto, texto atenuado y recuadro */
  const OK=h=>'<span style="color:var(--ok);font-weight:700">'+h+'</span>',NO=h=>'<span style="color:var(--no);font-weight:700">'+h+'</span>';
  const MU=h=>'<p class="muted">'+h+'</p>';
  const BOX=h=>'<p class="box" style="font-size:1.5rem">'+h+'</p>';
  /* Raíz cuadrada con la raya sobre el radicando; RZB, sobre una fracción (contenido alto): la raya va por encima de toda la fracción */
  const RZ=x=>'<span style="white-space:nowrap">√<span style="border-top:.08em solid currentColor;padding:0 .08em">'+x+'</span></span>';
  const RZB=x=>'<span style="display:inline-flex;align-items:center;white-space:nowrap;vertical-align:middle"><span style="display:inline-block;font-size:1.25em;line-height:1;transform:scaleY(1.75);transform-origin:50% 55%;margin-right:-.06em">√</span><span style="display:inline-flex;align-items:center;border-top:.07em solid currentColor;padding:.06em .1em 0">'+x+'</span></span>';
  /* Tabla a la izquierda y lo que se va destapando a la derecha, junto a las últimas filas (en móvil, debajo) */
  const WRAP=(t,d)=>'<div style="display:flex;gap:2.2rem;align-items:flex-start;flex-wrap:wrap">'+t+'<div style="flex:1;min-width:19rem;align-self:flex-end">'+d+'</div></div>';
  return{L1,hid,tb,idxB,col,pot,potC,fac,ES,PS,lista,tarjetas,debT,OK,NO,MU,BOX,RZ,RZB,WRAP};
})();
/* ===== UNIDAD 4 · ÁLGEBRA (24/12/2026). Añadido junto a UDH.L: no cambia nada de lo anterior. =====
   Expresiones en texto plano: '3x^2-2x+4', '(x+7)^2', '6x^2*(2x^2-3x+1)', 'x/3-1'.
   UDH.A: fmt · parse · eq · val · check. UDH.L: X (= fmt) · idxU · opciones · caja · area · prog · fam. */
UDH.A=(()=>{
  const SUPS='⁰¹²³⁴⁵⁶⁷⁸⁹';
  const limpiaT=t=>String(t==null?'':t).replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g,m=>'^'+[...m].map(c=>SUPS.indexOf(c)).join(''))
    .replace(/[−–—‒]/g,'-').replace(/[·•∙⋅×]/g,'*').replace(/÷/g,':').replace(/[\u00a0\u2000-\u200b\u202f]/g,' ').toLowerCase();
  class Err extends Error{}
  const no=m=>{throw new Err(m)};
  const vis=c=>({'*':'·','-':'−'}[c]||c);
  /* Trozos: {k:'n'|'v'|'o'|'(' |')', v, sp: había un espacio delante} */
  function lex(t){const s=limpiaT(t),r=[];let sp=false;
    if(s.length>1000)no('La respuesta es demasiado larga.');
    for(let i=0;i<s.length;){const c=s[i];let m;
      if(/\s/.test(c)){sp=true;i++;continue}
      if((m=/^(\d+([.,]\d+)?|[.,]\d+)/.exec(s.slice(i)))){if(m[0].replace(/\D/g,'').length>12)no('Ese número es demasiado largo.');r.push({k:'n',v:m[0].replace('.',','),sp});i+=m[0].length}
      else if(/[a-z]/.test(c)){r.push({k:'v',v:c,sp});i++}
      else if('+-*/:^'.includes(c)){r.push({k:'o',v:c,sp});i++}
      else if(c==='('||c===')'){r.push({k:c,v:c,sp});i++}
      else no('Sobra el símbolo «'+c+'».');
      sp=false}
    return r}
  /* Árbol: {t:'sum',terms:[{sg,x}]} · {t:'mul',f:[{op:''|'*'|'/'|':',x}]} · {t:'neg',x} · {t:'pow',b,e} · {t:'num',v} · {t:'var',v} · {t:'par',x} */
  function arbol(t){const L=lex(t);if(!L.length)no('No has escrito nada.');let i=0,hondo=0;
    const es=(k,v)=>L[i]&&L[i].k===k&&(v===undefined||v.includes(L[i].v));
    function sum(){const terms=[];let sg=1;if(es('o','+-')){sg=L[i].v==='-'?-1:1;i++}
      terms.push({sg,x:term()});while(es('o','+-')){sg=L[i++].v==='-'?-1:1;terms.push({sg,x:term()})}
      return{t:'sum',terms}}
    function term(){const f=[{op:'',x:unary()}];
      for(;;){if(es('o','*/:')){const op=L[i++].v;f.push({op,x:unary()})}
        else if(es('v')||es('(')){f.push({op:'',x:power()})}
        else if(es('n')){const p=L[i-1];if(p.k==='v')no('«'+p.v+L[i].v+'» no se entiende. Si es un exponente, escríbelo con ² o con ^ ('+p.v+'² o '+p.v+'^'+L[i].v+').');
          no(p.k==='n'?'Hay dos números seguidos sin ningún signo entre ellos.':'Falta un signo delante de «'+L[i].v+'».')}
        else break}
      return f.length===1?f[0].x:{t:'mul',f}}
    function unary(){if(es('o','-')){i++;return{t:'neg',x:unary()}}return power()}
    function power(){let b=atom();if(es('o','^')){i++;let par=false;if(es('(')){par=true;i++}
        if(es('o','-'))no('En esta unidad no se usan exponentes negativos.');
        if(!es('n')||!/^\d+$/.test(L[i].v))no('Después de «^» falta el exponente (un número entero).');
        const e=+L[i++].v;if(e>12)no('El exponente es demasiado grande.');
        if(par){if(!es(')'))no('Falta cerrar el paréntesis del exponente.');i++}
        if(es('o','^'))no('Hay dos exponentes seguidos: escribe solo uno.');b={t:'pow',b,e}}
      return b}
    function atom(){const x=L[i];
      if(!x)no(i&&L[i-1].k==='o'?'Sobra «'+vis(L[i-1].v)+'» al final, o falta algo detrás.':'La expresión está incompleta: falta cerrar un paréntesis o escribir algo más.');
      if(x.k==='n'){i++;return{t:'num',v:x.v}}
      if(x.k==='v'){i++;return{t:'var',v:x.v}}
      if(x.k==='('){if(++hondo>8)no('Hay demasiados paréntesis.');i++;if(es(')'))no('Hay un paréntesis vacío.');const s=sum();if(!es(')'))no('Falta cerrar un paréntesis.');i++;hondo--;return{t:'par',x:s}}
      no(x.k===')'?'Sobra «)».':'Sobra «'+vis(x.v)+'».')}
    const s=sum();if(i<L.length)no(L[i].k===')'?'Sobra «)»: hay un paréntesis que se cierra sin haberse abierto.':'Sobra «'+vis(L[i].v)+'».');
    return s}
  /* Racionales exactos con BigInt */
  const gB=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){const t=a%b;a=b;b=t}return a};
  const R=(n,d)=>{if(d===0n)no('No se puede dividir entre 0.');if(d<0n){n=-n;d=-d}const g=gB(n,d)||1n;const r=[n/g,d/g];
    if(r[0].toString().length>60||r[1].toString().length>60)no('Los números son demasiado grandes.');return r};
  const rAdd=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),rMul=(a,b)=>R(a[0]*b[0],a[1]*b[1]);
  const rNum=s=>{const p=String(s).replace(',','.').split('.');return R(BigInt((p[0]||'0')+(p[1]||'')),10n**BigInt((p[1]||'').length))};
  /* Polinomio (forma normal): Map «x^2*y^1» → [n,d] (BigInt). Admite exponentes negativos (al dividir entre un monomio). */
  const exps=k=>{const o={};if(k)k.split('*').forEach(z=>{const[v,e]=z.split('^');o[v]=+e});return o};
  const clave=o=>Object.keys(o).filter(v=>o[v]).sort().map(v=>v+'^'+o[v]).join('*');
  const pon=(P,k,c)=>{const s=P.has(k)?rAdd(P.get(k),c):c;if(s[0]===0n)P.delete(k);else P.set(k,s);if(P.size>400)no('La expresión es demasiado larga.')};
  const pAdd=(A,B,sg)=>{const P=new Map(A);for(const[k,c]of B)pon(P,k,sg<0?[-c[0],c[1]]:c);return P};
  const pMul=(A,B)=>{const P=new Map();for(const[ka,ca]of A)for(const[kb,cb]of B){const e=exps(ka),f=exps(kb);for(const v in f)e[v]=(e[v]||0)+f[v];pon(P,clave(e),rMul(ca,cb))}return P};
  const pDiv=(A,B)=>{if(!B.size)no('No se puede dividir entre 0.');if(B.size>1)no('Aquí no se puede dividir entre una suma o una resta.');
    const[k,c]=[...B][0],e=exps(k);for(const v in e)e[v]=-e[v];return pMul(A,new Map([[clave(e),R(c[1],c[0])]]))};
  function norm(a){
    if(a.t==='num'){const c=rNum(a.v);return new Map(c[0]?[['',c]]:[])}
    if(a.t==='var')return new Map([[a.v+'^1',[1n,1n]]]);
    if(a.t==='par')return norm(a.x);
    if(a.t==='neg')return pAdd(new Map(),norm(a.x),-1);
    if(a.t==='pow'){const b=norm(a.b);let P=new Map([['',[1n,1n]]]);for(let k=0;k<a.e;k++)P=pMul(P,b);return P}
    if(a.t==='sum')return a.terms.reduce((P,x)=>pAdd(P,norm(x.x),x.sg),new Map());
    return a.f.reduce((P,x,j)=>j===0?norm(x.x):x.op==='/'||x.op===':'?pDiv(P,norm(x.x)):pMul(P,norm(x.x)),null)}
  /* API: parse devuelve el polinomio en forma normal, o null si no se entiende */
  const parse=t=>{try{return norm(arbol(t))}catch(e){if(e instanceof Err||e instanceof RangeError)return null;throw e}};
  const igual=(A,B)=>A.size===B.size&&[...A].every(([k,c])=>{const d=B.get(k);return d&&d[0]===c[0]&&d[1]===c[1]});
  const eq=(a,b)=>{const A=parse(a),B=parse(b);return !!A&&!!B&&igual(A,B)};
  const vars=P=>{const s=new Set();for(const k of P.keys())Object.keys(exps(k)).forEach(v=>s.add(v));return s};
  /* Valor exacto [num,den] (números de JS). o={x:-2} o {x:[1,2]}. null si no se entiende, falta una letra o se divide entre 0 */
  function val(t,o){const P=parse(t);if(!P)return null;try{let s=[0n,1n];
      for(const[k,c]of P){let m=c;const e=exps(k);for(const v in e){const x=(o||{})[v];if(x===undefined)return null;
          let q=Array.isArray(x)?R(BigInt(x[0]),BigInt(x[1])):rNum(String(x).replace(/^-/,''));if(!Array.isArray(x)&&Number(x)<0)q=[-q[0],q[1]];
          if(e[v]<0)q=R(q[1],q[0]);for(let j=0;j<Math.abs(e[v]);j++)m=rMul(m,q)}
        s=rAdd(s,m)}
      return[Number(s[0]),Number(s[1])]}catch(e){if(e instanceof Err)return null;throw e}}
  /* Forma normal → texto plano, de mayor a menor grado */
  function txt(P){const g=k=>Object.values(exps(k)).reduce((a,b)=>a+b,0);
    const K=[...P.keys()].sort((a,b)=>g(b)-g(a)||(a<b?-1:a>b?1:0));
    return K.map((k,i)=>{const[n,d]=P.get(k),e=exps(k),neg=n<0n,a=neg?-n:n;
      const lit=Object.keys(e).filter(v=>e[v]>0).map(v=>v+(e[v]>1?'^'+e[v]:'')).join(''),den=Object.keys(e).filter(v=>e[v]<0).map(v=>v+(e[v]<-1?'^'+(-e[v]):'')).join('');
      let s=(a===1n&&lit?'':String(a))+lit;const D=(d===1n?'':String(d))+den;if(D)s+='/'+(D.length>1&&den?'('+D+')':D);
      return(neg?'-':i?'+':'')+s}).join('')||'0'}
  /* ---------- Formato: se pinta lo escrito, sin reordenar ni simplificar ---------- */
  const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  function fmt(t,o){o=o||{};let A;try{A=arbol(t)}catch(e){if(e instanceof Err)return esc(t==null?'':t);throw e}
    const cc=APP.colores||{},pinta=(n,h)=>o.col?'<b style="color:'+(cc[n]||'inherit')+'">'+h+'</b>':h;
    const sinPar=a=>a.t==='par'?a.x:a;
    const F_=a=>{
      if(a.t==='num')return pinta('coef',a.v);
      if(a.t==='var')return pinta('lit',a.v);
      if(a.t==='par')return'('+F_(a.x)+')';
      if(a.t==='neg')return'−'+F_(a.x);
      if(a.t==='pow'){const e='<sup>'+a.e+'</sup>';return a.b.t==='var'?pinta('lit',a.b.v+e):F_(a.b)+e}
      if(a.t==='sum')return a.terms.map((x,j)=>(j?' ':'')+'<span class="ud4-t">'+(j?(x.sg<0?'− ':'+ '):(x.sg<0?'−':''))+F_(x.x)+'</span>').join('');
      /* producto: «/» se pinta como fracción; numerador = los factores pegados que lleva delante */
      let out='',run=[],prev=null;
      const vuelca=()=>{out+=run.join('');run=[]};
      for(const x of a.f){
        if(x.op==='/'){const num=run.length===1&&prev&&prev.t==='par'?F_(prev.x):run.join('');run=['<span class="fr"><span>'+num+'</span><span>'+F_(sinPar(x.x))+'</span></span>'];prev=null;continue}
        if(x.op){vuelca();out+=x.op===':'?' : ':' · ';run=[F_(x.x)]}else run.push(F_(x.x));
        prev=x.x}
      vuelca();return out};
    return'<span class="ud4-x">'+F_(A)+'</span>'}
  /* ---------- Comprobación de respuestas ---------- */
  const M={red:'Vale lo mismo, pero quedan términos semejantes por juntar.',
    par:'Vale lo mismo, pero todavía hay un paréntesis: quítalo y reduce.',
    mul:'Vale lo mismo, pero queda alguna multiplicación o división por hacer.',
    com:'Es correcto, pero dentro del paréntesis aún queda algo común.',
    prod:'Vale lo mismo, pero todavía no está escrito como un producto.'};
  const quita=a=>a&&((a.t==='par')||(a.t==='sum'&&a.terms.length===1&&a.terms[0].sg>0))?quita(a.t==='par'?a.x:a.terms[0].x):a;
  /* factores de un término: [{a, den}] sin signos */
  const factores=(a,den,out)=>{if(a.t==='neg')return factores(a.x,den,out);
    if(a.t==='mul'){a.f.forEach(x=>factores(x.x,den!==(x.op==='/'||x.op===':'),out));return out}
    out.push({a,den});return out};
  /* Forma reducida: suma de monomios, sin paréntesis, sin operaciones pendientes y sin semejantes */
  function reducida(A){const S=A.t==='sum'?A.terms:[{sg:1,x:A}],vistas=new Set();let semej=false;
    for(const{x}of S){const f=factores(x,false,[]);let nn=0,nd=0;const vn=new Set(),vd=new Set();
      for(const{a,den}of f){if(a.t==='par'){const y=quita(a);if(y.t==='num'||(y.t==='neg'&&y.x.t==='num')){den?nd++:nn++;continue}return'par'}
        if(a.t==='num'){den?nd++:nn++;continue}
        const b=a.t==='pow'?a.b:a;if(b.t!=='var')return a.t==='pow'&&b.t==='par'?'par':'mul';
        const V=den?vd:vn;if(V.has(b.v))return'mul';V.add(b.v)}
      if(nn>1||nd>1||[...vn].some(v=>vd.has(v)))return'mul';
      const P=norm(x);if(!P.size){if(S.length>1)semej=true;continue}
      const k=[...P.keys()][0];if(vistas.has(k))semej=true;vistas.add(k)}
    return semej?'red':''}
  /* Producto: un solo término con algún paréntesis de dos o más términos; en esos paréntesis no queda nada que sacar */
  const parentesis=(a,out)=>{if(!a)return out;
    if(a.t==='par'){const y=quita(a);if(y.t==='sum'&&y.terms.length>1)out.push(y);else parentesis(y,out)}
    else if(a.t==='mul')a.f.forEach(x=>parentesis(x.x,out));else if(a.t==='neg')parentesis(a.x,out);
    else if(a.t==='pow')parentesis(a.b,out);else if(a.t==='sum')a.terms.forEach(x=>parentesis(x.x,out));return out};
  function producto(A,S){const T=quita(A),una=T.t==='sum'&&T.terms.length===1?T.terms[0].x:T;
    if(una.t==='sum')return'prod';
    const Q=parentesis(una,[]);if(!Q.length)return'prod';
    let permitidos=[];try{permitidos=parentesis(arbol(S),[]).map(norm)}catch(e){}
    if(factores(una,false,[]).filter(z=>{const y=quita(z.a);return !z.den&&(y.t==='num'||(y.t==='neg'&&y.x.t==='num'))}).length>1)return'mul';
    for(const q of Q){const P=norm(q);
      if(permitidos.some(B=>igual(P,B)||igual(pAdd(new Map(),P,-1),B)))continue;
      const f=reducida(q);if(f)return f;
      const C=[...P.values()];if(C.some(c=>c[1]!==1n))return'com';
      if(C.reduce((g,c)=>gB(g,c[0]),0n)!==1n)return'com';
      const E=[...P.keys()].map(exps);if(Object.keys(E[0]||{}).some(v=>E.every(e=>e[v]>0)))return'com'}
    return''}
  /* check(resp,sol,{forma:'red'|'prod'|'expr',errs:[{v,m}],vars}) → {st:'ok'|'casi'|'mal'|'fmt', m, c}
     c: código estable para deberes (polyred, polypar, polymul, polycom, polyprod, peN = error típico N) */
  function check(resp,sol,o){o=o||{};let A,P;
    const S=parse(sol);if(!S)throw new Error('UDH.A: solución que no se entiende: '+sol);
    try{if(!String(resp==null?'':resp).trim())no('No has escrito nada.');A=arbol(resp);P=norm(A)}
    catch(e){if(e instanceof Err)return{st:'fmt',m:e.message};if(e instanceof RangeError)return{st:'fmt',m:'La expresión es demasiado larga.'};throw e}
    const E=(o.errs||[]).map(x=>({P:parse(x.v),m:x.m}));
    const ok=vars(S);(o.vars||[]).forEach(v=>ok.add(v));E.forEach(x=>x.P&&vars(x.P).forEach(v=>ok.add(v)));
    const usadas=[...new Set(lex(resp).filter(x=>x.k==='v').map(x=>x.v))],sobra=usadas.filter(v=>!ok.has(v));
    if(sobra.length)return{st:'fmt',m:ok.size?'La letra «'+sobra[0]+'» no sale en el enunciado.':'Aquí la respuesta no lleva letras: sobra «'+sobra[0]+'».'};
    if(!igual(P,S)){const j=E.findIndex(x=>x.P&&igual(P,x.P));return j>=0?{st:'mal',m:E[j].m,c:'pe'+j}:{st:'mal',c:'mal'}}
    const forma=o.forma||'expr',f=forma==='red'?reducida(A):forma==='prod'?producto(A,sol):'';
    return f?{st:'casi',m:M[f],c:'poly'+f}:{st:'ok',c:'ok'}}
  return{fmt,parse,eq,val,check,txt,msg:M};
})();

Object.assign(UDH.L,(()=>{
  const X=UDH.A.fmt;
  const tx=(t,o)=>typeof t==='number'?X(String(t),o):UDH.A.parse(t)?X(t,o):String(t);
  const oculto=(v,h)=>v?h:'<span style="visibility:hidden">'+h+'</span>';
  /* o.vis: número = las n primeras; array = esos índices; sin o.vis = todas */
  const visF=vis=>i=>vis==null?true:Array.isArray(vis)?vis.includes(i):i<vis;
  const fam=(k,h)=>'<span class="ud4-f'+((k%3)+3)%3+'">'+h+'</span>';
  /* Índice de la unidad para la portada. id = bloque actual ('b3'); copias = sus copias ['3.1.1 …'] */
  const idxU=(id,copias)=>{const L=APP.indice||[],j=L.findIndex(b=>b[0]===id);
    return'<ul class="bloqs w">'+L.map((b,i)=>'<li class="'+(i<j?'':i===j?'act':'off')+'"><span class="rn">'+b[1]+'</span><span>'+b[2]+(i===j&&copias&&copias.length?'<ul>'+copias.map(x=>'<li>'+x+'</li>').join('')+'</ul>':'')+'</span></li>').join('')+'</ul>'};
  /* Pregunta bisagra. OPT=[['A',html,correcta,motivo],…]; con r≥1 se marcan la correcta y los motivos */
  const opciones=(OPT,r)=>'<div class="ud4-opc">'+OPT.map(o=>'<div class="ud4-op'+(r>=1?(o[2]?' si':' no'):'')+'"><span class="ud4-let">'+o[0]+'</span><div><div>'+o[1]+'</div>'+
    (o[3]?'<p class="ud4-mot"'+(r>=1?'':' style="visibility:hidden"')+'>'+(o[2]?'✓ ':'✗ ')+o[3]+'</p>':'')+'</div></div>').join('')+'</div>';
  /* Tabla de productos parciales: filas × columnas (textos de monomio). o.vis = casillas visibles (orden de lectura); o.diag = resalta semejantes; o.col */
  const caja=(filas,cols,o)=>{o=o||{};const v=visF(o.vis),C=[];
    filas.forEach(f=>cols.forEach(c=>C.push(UDH.A.txt(UDH.A.parse('('+f+')*('+c+')')))));
    const grado=t=>{const P=UDH.A.parse(t);return[...P.keys()][0]},n={};C.forEach(t=>{const k=grado(t);n[k]=(n[k]||0)+1});
    const rep=Object.keys(n).filter(k=>n[k]>1);
    return'<div class="scroll"><table class="t ud4-caja"><tr><th>·</th>'+cols.map(c=>'<th>'+X(c,o)+'</th>').join('')+'</tr>'+
      filas.map((f,i)=>'<tr><th>'+X(f,o)+'</th>'+cols.map((c,j)=>{const k=i*cols.length+j,t=C[k],g=o.diag?rep.indexOf(grado(t)):-1,h=X(t,o.diag?null:o);
        return'<td>'+oculto(v(k),g>=0?fam(g,h):h)+'</td>'}).join('')+'</tr>').join('')+'</table></div>'};
  /* Texto SVG de una expresión: exponentes con dy (baseline-shift no va en todos los navegadores) */
  const svgT=t=>{const h=UDH.A.parse(t)?String(t).replace(/\*/g,' · ').replace(/-/g,'−').replace(/\+/g,' + ').replace(/(.)−/g,'$1 − ').replace(/\( − /g,'(−'):String(t);
    return h.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/\^(\d+)/g,'<tspan dy="-.45em" font-size="70%">$1</tspan><tspan dy=".315em">&#8203;</tspan>')};
  /* Rectángulo partido. bases (izq→der) y alturas (arriba→abajo): textos; las longitudes se dibujan con letra = 3. o.vis = piezas visibles (orden de lectura) */
  const area=(bases,alturas,o)=>{o=o||{};const v=visF(o.vis);
    const largo=t=>{const P=UDH.A.parse(t);if(!P)return 3;const at={};for(const k of P.keys())k.split('*').forEach(z=>{if(z)at[z.split('^')[0]]=3});const q=UDH.A.val(t,at);return q?Math.max(1,Math.abs(q[0]/q[1])):3};
    const reparte=(L,tot,min)=>{const l=L.map(largo),s=l.reduce((a,b)=>a+b,0),w=l.map(x=>Math.max(min,tot*x/s)),sw=w.reduce((a,b)=>a+b,0);return w.map(x=>x*tot/sw)};
    const W=reparte(bases,500,110),H=reparte(alturas,Math.min(320,110*alturas.length+30),80),x0=90,y0=50,tw=500,th=H.reduce((a,b)=>a+b,0),cc=['#1d4ed8','#c2410c','#7e22ce','#0e7490'];
    let s='',x=x0,y=y0,k=0;
    H.forEach((h,i)=>{x=x0;W.forEach((w,j)=>{const t=UDH.A.txt(UDH.A.parse('('+alturas[i]+')*('+bases[j]+')'))||'';
      s+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+cc[(i*W.length+j)%4]+'" fill-opacity="'+(v(k)?'.14':'0')+'" stroke="currentColor" stroke-width="2"/>'+
        (v(k)?'<text x="'+(x+w/2)+'" y="'+(y+h/2)+'" text-anchor="middle" dominant-baseline="central">'+svgT(t)+'</text>':'');x+=w;k++});y+=h});
    x=x0;bases.forEach((b,j)=>{s+='<text x="'+(x+W[j]/2)+'" y="'+(y0-16)+'" text-anchor="middle" font-weight="700">'+svgT(b)+'</text>';x+=W[j]});
    y=y0;alturas.forEach((a,i)=>{s+='<text x="'+(x0-12)+'" y="'+(y+H[i]/2)+'" text-anchor="end" dominant-baseline="central" font-weight="700">'+svgT(a)+'</text>';y+=H[i]});
    return'<svg class="ud4-area" viewBox="0 0 '+(x0+tw+6)+' '+(y0+th+6)+'" role="img" aria-label="Rectángulo de base '+bases.join(' + ')+' y altura '+alturas.join(' + ')+', partido en piezas" fill="currentColor" font-size="28">'+s+'</svg>'};
  /* Programa de cálculo. pasos=[['Súmale 4','9','x+4'],…] (rótulo y un valor por columna); cols=['Con 5','Con x']; o.vis = filas visibles; o.col */
  const prog=(pasos,cols,o)=>{o=o||{};const v=visF(o.vis);
    return'<div class="scroll"><table class="t wrap ud4-prog"><tr><th class="l">Paso</th>'+cols.map(c=>'<th>'+c+'</th>').join('')+'</tr>'+
      pasos.map((p,i)=>'<tr><td class="l">'+p[0]+'</td>'+cols.map((c,j)=>{const t=p[j+1];return'<td>'+(t==null||t===''?'':oculto(v(i),tx(t,o)))+'</td>'}).join('')+'</tr>').join('')+'</table></div>'};
  return{X,idxU,opciones,caja,area,prog,fam};
})());

/* Respuesta «poly» (una expresión algebraica): casilla de texto, teclas y vista previa */
CAJA.poly=()=>'<span class="cj cj-poly" data-cjp><input type="text" class="cj-p" inputmode="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done" aria-label="Tu respuesta (una expresión)">'+
  '<span class="cj-teclas">'+['x','y','²','³','^','(',')','·','/','−','+'].map(k=>'<button type="button" class="btn cj-k" data-cjk="'+k+'" aria-label="Escribir '+({'²':'al cuadrado','³':'al cubo','^':'exponente','(':'abrir paréntesis',')':'cerrar paréntesis','·':'por','/':'entre','−':'menos','+':'más'}[k]||k)+'">'+k+'</button>').join('')+'</span></span>'+
  '<span class="cj-ver cj-vp" aria-live="polite"></span>';
CAJA.bindPoly=root=>root.querySelectorAll('[data-cjp]').forEach(w=>{const i=$('.cj-p',w),ver=w.parentNode.querySelector('.cj-vp');
  const pinta=()=>{if(ver)ver.innerHTML=i.value.trim()&&UDH.A.parse(i.value)?'Se lee: '+UDH.A.fmt(i.value):''};
  w.querySelectorAll('[data-cjk]').forEach(b=>{b.onpointerdown=ev=>ev.preventDefault();b.onclick=()=>{if(i.disabled)return;
    const a=i.selectionStart==null?i.value.length:i.selectionStart,z=i.selectionEnd==null?a:i.selectionEnd,k=b.dataset.cjk;
    i.value=i.value.slice(0,a)+k+i.value.slice(z);i.focus();i.setSelectionRange(a+k.length,a+k.length);i.dispatchEvent(new Event('input',{bubbles:true}))}});
  i.addEventListener('input',pinta);pinta()});

Object.assign(UDH,{$,AP,C,CAJA,CP,Controls,DEBERES,EJ,EXT,F,FA,FB,Fc,M,MN,Player,Q,SESIONES,b3k,b3l,b3p,b3t,b3w,b3wl,b3y,b3z,bars,decTab,ejIrr,erres,ev,ex8Fan,exErrs,exFit,exGenComb,exGenComb2,exGenMcm,exGenProb,exGenProbResto,exGenProbTotal,exGenProd,exGenSig,exGenSimp,exGenSuma,exLn,exN,exPasos,exPick,exR,exStepsTxt,exprVal,fila,infoPant,ladder,leeFr,lista,nP,nT,nf,primosGrid,prod,pw,razon,sextos,shell,sob,tablaDiv,vf});UDH.vars={get MODO(){return MODO},set MODO(x){MODO=x},get activo(){return activo},set activo(x){activo=x},get exRnd(){return exRnd},set exRnd(x){exRnd=x}};
})();
