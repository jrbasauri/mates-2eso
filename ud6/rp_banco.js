/* Banco de RP de inicio · UD6 Matemáticas «Sistemas de ecuaciones» (2.º ESO). Se carga después de banco.js y antes de rp_motor.js.
   Formato de ítem: {ep, tp, q, o:[{h,p,c,w,ok}×3], pasos, k}
     h = html mostrado · p = texto plano · c = código del error · w = por qué está mal · «Regla» es TEO y ✔ es pasos. */
(function(root){
'use strict';
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[rnd(0,a.length-1)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(0,i),t=a[i];a[i]=a[j];a[j]=t}return a};
const nz=(a,b)=>{let v;do{v=rnd(a,b)}while(!v);return v};
const sg=n=>String(n).replace('-','−');
const par=n=>n<0?'(−'+(-n)+')':String(n);
/* término con su signo y suma de términos */
const t_=(c,l)=>(c>0?'+ ':'− ')+(Math.abs(c)===1&&l?'':Math.abs(c))+(l||'');
const e=(...ts)=>{const o=ts.filter(x=>x[0]).map(x=>t_(x[0],x[1])).join(' ');return o.startsWith('+ ')?o.slice(2):o?'−'+o.slice(2):'0'};
/* fracciones escritas en vertical */
const fr=(n,d)=>window.U6?U6.fr(n,d):n+'/'+d;

if(typeof document!=='undefined'&&document.head){const st=document.createElement('style');
  st.textContent='@media (max-width:600px){.rp-ov .rp-os{grid-template-columns:minmax(0,1fr)}.rp-ov .rp-oh .tx{font-size:1.6em}}';document.head.appendChild(st)}


const GEN={};
const fuera=(root.UDH&&root.UDH.fuera)||(()=>false);
const reg=(ep,tp,f)=>{if(!fuera(ep))(GEN[ep]=GEN[ep]||[]).push({tp,f:()=>{const d=f();return mk(ep,tp,d[0],d[1],d[2],d[3])}})};
/* mk: enunciado, correcta, por qué y dos [opción, código, por qué no]. Se descarta si repite una opción o trae un valor reservado. */
function mk(ep,tp,q,ok,pq,ds){
  const O=[[ok,'ok','']].concat(ds),plano=s=>String(s).replace(/<[^>]+>/g,'');
  for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)if(String(O[i][0])===String(O[j][0]))return null;
  const B=window.UD6BANCO;if(B&&[q,pq].concat(O.map(o=>o[0]),O.map(o=>o[2])).some(x=>B.reservado(x)))return null;
  return{ep,tp,q,o:shuf(O.map((o,i)=>({p:plano(o[0]),h:String(o[0]),c:o[1],w:o[2],ok:i===0}))),pasos:pq,k:{k:'txt'}}}

/* ================= registro ================= */
const EPS=[];
const ETQ={},TCLS={},TEO={};
const API={EPS,ETQ,GEN,TCLS,TEO,pick,shuf};
root.RPREG=Object.assign(root.RPREG||{},API);
if(typeof module!=='undefined'&&module.exports)module.exports=API;
})(typeof window!=='undefined'?window:globalThis);
