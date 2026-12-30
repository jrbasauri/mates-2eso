/* UD6 Mt · banco.js: práctica por tipo de la unidad, con números nuevos cada vez, y al final el simulacro con tres niveles. Todavía vacío. */
(function(){'use strict';
const H=window.UDH,A=H.A;
const m=t=>U6.m(t);
const ent=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=L=>L[ent(0,L.length-1)];
const shuf=L=>{L=L.slice();for(let i=L.length-1;i>0;i--){const j=ent(0,i),t=L[i];L[i]=L[j];L[j]=t}return L};
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a};
const nz=(a,b)=>{let v;do{v=ent(a,b)}while(!v);return v};
const sg=v=>String(v).replace('-','−');
const fr=(n,d)=>{if(d<0){n=-n;d=-d}const g=gcd(n,d)||1;n/=g;d/=g;return d===1?String(n):n+'/'+d};

/* ---------- escritura ---------- */
/* término a término: T([[2,'x'],[-1,'y'],[5,'']]) → '2x-y+5' (el 1 no se escribe) */
const T=L=>L.filter(t=>t[0]).map((t,i)=>{const c=t[0],l=t[1]||'',a=Math.abs(c);return(c<0?'-':i?'+':'')+(a===1&&l?'':a)+l}).join('')||'0';
/* ecuación ax + by = c, en texto */
const EC=(a,b,c)=>T([[a,'x'],[b,'y']])+' = '+c;
/* sistema de dos textos */
const SIS=(e1,e2)=>U6.sis(e1,e2,{});
const p=h=>'<p>'+h+'</p>';
/* pasos: [[etiqueta, texto de la ecuación (o html si empieza por «<»)], …] */
const PS=L=>L.map(x=>(x[0]?'<span class="muted">'+x[0]+(x[1]?':':'.')+'</span> ':'')+(x[1]?(x[1][0]==='<'?x[1]:m(x[1])):''));
const txt=v=>sg(v);

/* ---------- constructores de ejercicio ---------- */
/* L = [[texto, es la correcta, mensaje si se elige], …]; se barajan salvo que fijo */
function opc(q,L,pasos,dat,fijo){const O=fijo?L:shuf(L),sol=O.findIndex(o=>o[1]);
  return{kind:'opc',sol,ops:O.map(o=>o[0]),opM:O.map(o=>o[1]?'':o[2]),solTxt:O[sol][0],errs:[],noeq:'Vuelve a mirarlo.',q:()=>q,pasos:PS(pasos),dat}}
/* un número. errs = [[valor, mensaje]] */
function num(q,sol,errs,pasos,dat){const E=[];errs.forEach(([v,msg])=>{if(Number.isFinite(v)&&v!==sol&&!E.some(e=>e.v===v))E.push({v,m:msg})});
  return{kind:'num',sol,solTxt:sg(sol),errs:E,noeq:'Sustituye tu número y comprueba.',q:()=>q,pasos:PS(pasos),dat}}
/* la pareja [x, y]. errs = [[[x, y], mensaje]] (se quitan las que coinciden con la solución o no son números); rot = rótulos opcionales */
function par(q,sol,errs,pasos,dat,rot){const S=sol.map(String),E=[];
  errs.forEach(([v,msg])=>{if(v&&v.every(Number.isFinite)&&!(v[0]===sol[0]&&v[1]===sol[1]))E.push({v:v.map(String),m:msg})});
  return{kind:'par',sol:S,rot,solTxt:rot?rot[0]+': '+sg(sol[0])+', '+rot[1]+': '+sg(sol[1]):'x = '+sg(sol[0])+', y = '+sg(sol[1]),errs:E,q:()=>q,pasos:PS(pasos),dat}}
/* varias casillas: cas = [{rot:'x = −1', v:3}, …] */
const casillas=(q,cas,pasos,dat)=>({kind:'casillas',cas:cas.map(c=>({rot:c.rot,v:String(c.v)})),sol:'',solTxt:cas.map(c=>c.rot+' → '+sg(c.v)).join(', '),errs:[],q:()=>q,pasos:PS(pasos),dat});
/* plantear: sol = [ec1, ec2] en texto, xy = [x, y], errs = [[[ec1, ec2], mensaje]] */
const sis=(q,sol,xy,errs,pasos,dat)=>({kind:'sis',sol,xy:xy.map(String),solTxt:SIS(sol[0],sol[1]),errs:errs.map(([v,m])=>({v,m})),q:()=>q,pasos:PS(pasos),dat});
/* explicación en el cuaderno: modelo (html) y lista de comprobaciones */
const escribe=(q,solTxt,modelo,checks,dat)=>({kind:'escribe',sol:'',solTxt,errs:[],modelo,checks,q:()=>q,pasos:[],dat});

const G={};

/* ---- sistemas reservados: solo se guarda la huella [longitud, hash de 16 bits] ---- */
const HU=[[12,11515],[12,16941],[12,32365],[12,38693],[12,49499],[12,49764],[13,13047],[13,22848],[13,31947],[13,39711],[13,54274],[14,1295],[14,15980],[14,54821]];
const h16=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return(h>>>0)&65535};
const HS=new Set(HU.map(x=>x[0]+':'+x[1]));
/* ax + by = c reducida: entre el máximo común divisor y con el primer coeficiente positivo */
const canon=e=>{const g=gcd(gcd(e[0],e[1]),e[2])||1,s=e[0]>0||(e[0]===0&&e[1]>0)?1:-1;return e.map(v=>v*s/g||0).join(',')};
/* e1, e2 = [a, b, c] */
const reservado=(e1,e2)=>{const k=[canon(e1),canon(e2)].sort().join(';');return HS.has(k.length+':'+h16(k))};
/* cada generador marca su sistema en dat.sis = [[a,b,c],[a,b,c]] */
function dibuja(id,a,b){for(let i=0;i<500;i++){const it=G[id](a,b);if(it&&!(it.dat&&it.dat.sis&&reservado(it.dat.sis[0],it.dat.sis[1])))return it}throw new Error('banco UD6: sin ejercicio libre en '+id)}
window.UD6BANCO={G,dibuja,reservado};
})();
