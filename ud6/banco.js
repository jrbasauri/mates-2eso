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
/* nivel del simulacro: 1 Con ayudas, 2 Tipo examen (también la práctica), 3 Reto */
let NV=2;const N3=(f,n,r)=>NV===1?f:NV===3?r:n;

const G={};

/* ---- valores reservados: solo se guarda la huella [longitud, hash de 16 bits] ---- */
const HU=[];
const norm=s=>String(s).replace(/&nbsp;/g,' ').replace(/<sup>\s*(?:<[^>]+>)*([^<]*)(?:<\/[^>]+>)*?\s*<\/sup>/g,'^$1').replace(/<[^>]+>/g,'').replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g,z=>'^'+[...z].map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c)).join('')).replace(/[\s·*]/g,'').replace(/−/g,'-');
const h16=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return(h>>>0)&65535};
const HS=new Set(HU.map(x=>x[0]+':'+x[1])),LN=[...new Set(HU.map(x=>x[0]))];
function reservado(s){const n=norm(s);for(const L of LN)for(let i=0;i+L<=n.length;i++){
    if(i&&/[\d^,]/.test(n[i-1]))continue;if(/[\dx^]/.test(n[i+L]||''))continue;if(HS.has(L+':'+h16(n.substr(i,L))))return true}return false}
const textos=it=>[it.q(),it.solTxt,String(it.sol),it.modelo].concat(it.ops||[],it.opM||[],it.pasos,it.errs.map(e=>String(e.v))).filter(x=>x!=null);
function dibuja(id,a,b){for(let i=0;i<300;i++){const it=G[id](a,b);if(!textos(it).some(reservado))return it}throw new Error('banco UD6: sin ejercicio libre en '+id)}
window.UD6BANCO={G,dibuja,textos,reservado};
})();
