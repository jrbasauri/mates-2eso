/* UD3 Mt · banco.js: práctica por tipo y simulacro de la unidad. Los ejercicios se generan con números nuevos cada vez. */
const EXH=[10,97,344,408,551,560,902,961,1605,1983,2020,2025,2342,3042,3051,3181,3306,3545,3569,3629,3630,3794,4059,4882,4898,5461,5642,5655,5851,5884,6171,6219,6364,6592,6763,6800,6897,6929,6991,7164,7301,7306,7362,7941,7952,8203,8737,8757,9047,9127,9153,9182,9185,9420,9431,9488,9563,9844,9852,9858,9879,9914,9962,10387,10440,10548,10607,10720,10736,10883,10886,11596,11853,11869,11891,11936,11940,12050,12124,12178,12254,12272,12697,13070,13076,13173,13365,13424,13431,13475,13508,13844,14240,14261,14270,14418,14421,14519,14719,14807,14955,15069,15228,15475,15865,16064,16185,16352];
/* UD3 Mt · generadores de la práctica por tipo (ejercicios con números nuevos cada vez). */
(function(root){
'use strict';
const rng=s=>()=>{s=(s+0x6D2B79F5)>>>0;let t=s;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296};
const mk=(seed,o)=>{const r=rng(seed>>>0);return{wide:true,r,ent:(a,b)=>a+Math.floor(r()*(b-a+1)),pick:L=>L[Math.floor(r()*L.length)]}};
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a};
const M='−';const sg=n=>String(n).replace('-',M);
const par=n=>n<0?'('+sg(n)+')':String(n);
const pot=(b,e)=>par(b)+'<sup>'+sg(e)+'</sup>';
const fr=(n,d)=>d===1?String(n):'<span class="fr"><span>'+sg(n)+'</span><span>'+d+'</span></span>';
const frt=(n,d)=>d===1?sg(n):sg(n)+'/'+d;
const mil=n=>{const s=String(Math.abs(n));return(n<0?M:'')+(s.length>4?s.replace(/\B(?=(\d{3})+(?!\d))/g,' '):s)};
const cm=x=>String(x).replace('.',',');
const red=(n,d)=>{if(d<0){n=-n;d=-d}const g=gcd(n,d)||1;return[n/g,d/g]};
const powN=(b,e)=>Math.pow(b,e);
/* potencia racional exacta (n/d)^e, e entero (≥0 o <0) */
const prat=(n,d,e)=>e>=0?red(powN(n,e),powN(d,e)):red(powN(d,-e),powN(n,-e));

const G={};const reg=(tp,f)=>{G[tp]=f};

/* ---------- 1.2 · potencias por la definición ---------- */
const POTDEF=['negPar','sinParen','expNeg','fracPot','fracExpNeg','negExpNeg'];
reg('potdef',(g,sub)=>{sub=sub||g.pick(POTDEF);let n,d,txt,expr,b,e,qq=null;
  if(sub==='negPar'){b=g.pick(([2,3,4,5,6]));e=g.pick(([2,3,4]));n=powN(-b,e);d=1;txt=pot(-b,e);expr='(-'+b+')^'+e}
  else if(sub==='sinParen'){b=g.pick([2,3,4,5,6]);e=g.pick(([2,3,4]));n=-powN(b,e);d=1;txt=M+b+'<sup>'+e+'</sup>';expr='-'+b+'^'+e}
  else if(sub==='expNeg'){b=g.pick(([2,3,4,5,10,6,7]));e=g.pick(([2,3,4]));if(b>5&&e>2)e=2;if(b>3&&e>3)e=3;[n,d]=prat(b,1,-e);txt=pot(b,-e);expr=b+'^(-'+e+')'}
  else if(sub==='fracPot'){const q=qq=g.pick(([[1,2],[2,3],[3,4],[1,3],[2,5],[3,5],[1,4],[3,2],[4,3],[5,2],[2,7],[4,5]]));e=g.pick([2,3]);[n,d]=prat(q[0],q[1],e);txt='('+fr(q[0],q[1])+')<sup>'+e+'</sup>';expr='('+q[0]+'/'+q[1]+')^'+e}
  else if(sub==='fracExpNeg'){const q=qq=g.pick(([[1,2],[2,3],[3,2],[3,4],[2,5],[1,3],[4,3],[5,2],[1,4],[3,5]]));e=g.pick([2,3]);[n,d]=prat(q[0],q[1],-e);txt='('+fr(q[0],q[1])+')<sup>'+M+e+'</sup>';expr='('+q[0]+'/'+q[1]+')^(-'+e+')'}
  else{b=g.pick(([2,3,4,5,6]));e=g.pick([2,3]);const x=-b;[n,d]=prat(x,1,-e);txt=pot(-b,-e);expr='(-'+b+')^(-'+e+')'}
  return{b,e,q:qq,tp:'potdef',sub,crit:'1.2',ep:sub==='fracPot'||sub==='fracExpNeg'?'4':'1',txt:'Calcula '+txt+'.',html:txt,kind:d===1?'num':'frac',sol:d===1?n:[n,d],solTxt:frt(n,d),expr,
    errs:sub==='sinParen'?[{v:powN(Number(txt.match(/\d+/)[0]),e),m:'Sin paréntesis, el signo menos no se eleva: −a² = −(a·a).'}]:[],
    pasos:sub==='expNeg'||sub==='fracExpNeg'||sub==='negExpNeg'?'Exponente negativo: se invierte la base y el exponente pasa a positivo.':'Se multiplica la base por sí misma tantas veces como indica el exponente; con base negativa, el signo depende de que el exponente sea par o impar.'}});

/* ---------- 1.2 · notación científica ---------- */
reg('nc',(g,sub)=>{sub=sub||g.pick(['grande','pequeno','deNC']);
  const m=g.pick(['2,5','4,8','3,6','7,2','1,9','6,4','8,1','5,5']),k=g.ent(3,8);
  if(sub==='grande'){const D=m.replace(',','');const entero=D+'0'.repeat(k-(m.length-2));return{tp:'nc',sub,crit:'1.2',ep:'2',txt:'Escribe en notación científica '+mil(+entero)+'.',kind:'txt',sol:m+' · 10^'+k,solTxt:m+' · 10<sup>'+k+'</sup>',expr:null,check:{val:entero,m,k}}}
  if(sub==='pequeno'){const k2=g.ent(3,6),D=m.replace(',','');const dec='0,'+'0'.repeat(k2-1)+D;return{tp:'nc',sub,crit:'1.2',ep:'3.5',txt:'Escribe en notación científica '+dec+'.',kind:'txt',sol:m+' · 10^-'+(k2+(m.length>1?0:0)),solTxt:m+' · 10<sup>'+M+k2+'</sup>',check:{dec,m,k:-k2}}}
  const entero=m.replace(',','')+'0'.repeat(k-(m.length-2));return{tp:'nc',sub,crit:'1.2',ep:'2',txt:'Escribe con todas sus cifras '+m+' · 10<sup>'+k+'</sup>.',kind:'num',sol:+entero,solTxt:mil(+entero),check:{val:entero,m,k}}});

/* ---------- 1.2 · propiedades: una sola potencia ---------- */
reg('prop',(g,sub)=>{sub=sub||g.pick(['prod','coc','potpot','mixta']);const b=g.pick(([2,3,4,5,6,7]));let a,c,txt,e,expr,dd=null;
  if(sub==='prod'){a=g.ent(2,6);c=g.ent(2,6);txt=b+'<sup>'+a+'</sup> · '+b+'<sup>'+c+'</sup>';e=a+c;expr=b+'^'+a+'*'+b+'^'+c}
  else if(sub==='coc'){a=g.ent(6,11);c=g.ent(2,5);txt=b+'<sup>'+a+'</sup> : '+b+'<sup>'+c+'</sup>';e=a-c;expr=b+'^'+a+':'+b+'^'+c}
  else if(sub==='potpot'){a=g.ent(2,4);c=g.ent(2,4);txt='('+b+'<sup>'+a+'</sup>)<sup>'+c+'</sup>';e=a*c;expr='('+b+'^'+a+')^'+c}
  else{a=g.ent(2,4);c=g.ent(6,9);const d=dd=g.ent(2,5);txt='('+b+'<sup>'+a+'</sup> · '+b+'<sup>'+M+d+'</sup>) : '+b+'<sup>'+(c)+'</sup>';e=a-d-c;expr='('+b+'^'+a+'*'+b+'^(-'+d+')):'+b+'^'+c}
  return{a,c,dd,tp:'prop',sub,crit:'1.2',ep:sub==='prod'?'3.1':sub==='coc'?'3.2':sub==='potpot'?'3.3':'3.5',txt:'Escribe como una sola potencia: '+txt+'.',kind:'txt',sol:b+'^'+e,solTxt:b+'<sup>'+sg(e)+'</sup>',expr:expr,exprSol:b+'^('+e+')',base:b,exp:e}});

/* ---------- 1.2 · raíz cuadrada (notación del libro: √a = ±b) ---------- */
reg('raiz',(g,sub)=>{sub=sub||g.pick(['exacta','fraccion','entera','aprox']);
  if(sub==='exacta'){const b=g.pick(([5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25]));return{tp:'raiz',sub,crit:'1.2',ep:'5.1',txt:'Calcula √'+(b*b)+' (con las dos soluciones).',kind:'txt',sol:'±'+b,solTxt:'±'+b,check:{rad:b*b,r:b}}}
  if(sub==='fraccion'){const q=g.pick(([[2,3],[3,5],[4,7],[5,6],[3,4],[2,5],[5,9],[1,2],[1,3],[3,7],[2,7],[5,8],[7,8],[3,8],[4,9],[1,4],[7,9],[6,7],[1,5],[2,9],[4,5],[5,7],[7,10],[3,10],[9,10],[1,6],[5,12],[7,12],[8,9],[9,11],[2,11],[6,11],[8,11]]));return{tp:'raiz',sub,crit:'1.2',ep:'6',txt:'Calcula √('+fr(q[0]*q[0],q[1]*q[1])+') (solución positiva).',kind:'frac',sol:q,solTxt:frt(q[0],q[1]),expr:'sqrt('+q[0]*q[0]+'/'+q[1]*q[1]+')'}}
  if(sub==='entera'){const b=g.ent(6,15),rest=g.ent(1,2*b),rad=b*b+rest;return{tp:'raiz',sub,crit:'1.2',ep:'5.2',txt:'Calcula la raíz entera de '+rad+' y su resto.',kind:'txt',sol:b+' y resto '+rest,solTxt:'raíz '+b+', resto '+rest,check:{rad,r:b,rest}}}
  const b=(g.ent(7,25)),rest=g.ent(2*b-3,2*b),rad=b*b+rest;const dec=Math.floor(Math.sqrt(rad)*10)/10;
  return{tp:'raiz',sub,crit:'1.2',ep:'5.3',txt:'Con la calculadora, calcula √'+rad+' con una cifra decimal, por defecto.',kind:'num',sol:dec,solTxt:cm(dec),check:{rad,dec}}});

/* ---------- 1.2 · operaciones combinadas ---------- */
reg('comb',(g,sub)=>{sub=sub||g.pick(['ent','raiz','frac']);
  if(sub==='ent'){const c=g.pick([2,3,4]),b=g.pick([2,3,5]),a=g.ent(15,60),d=g.ent(1,9),v=a-b*c*c+d;return{par:{a,b,c,d},tp:'comb',sub,crit:'1.2',ep:'7.1',txt:'Calcula '+a+' − '+b+' · '+c+'<sup>2</sup> + '+d+'.',kind:'num',sol:v,solTxt:sg(v),expr:a+'-'+b+'*'+c+'^2+'+d}}
  if(sub==='raiz'){const n=g.ent(3,9),b=g.pick([2,3,4]),c=g.pick([3,4,5]),a=g.ent(10,40),v=a-b*n+c*c;return{par:{a,b,n,c},tp:'comb',sub,crit:'1.2',ep:'7.1',txt:'Calcula '+a+' − '+b+' · √'+(n*n)+' + '+c+'<sup>2</sup> (raíz positiva).',kind:'num',sol:v,solTxt:sg(v),expr:a+'-'+b+'*sqrt('+n*n+')+'+c+'^2'}}
  let a,b,m;do{a=g.ent(2,(4));b=g.ent(3,(7));m=g.ent(2,(6))}while(a>=b||gcd(a,b)!==1||a*m===b||m===b);
  const num=a*m-b,den=b*m,[n,d]=red(num,den);if(d===1)return G.comb(g,'frac');
  return{par:{a,b,m},tp:'comb',sub,crit:'1.2',ep:'7.1',txt:'Calcula ('+fr(a,b)+')<sup>2</sup> · √('+fr(b*b,a*a)+') − '+fr(1,m)+' (raíz positiva).',kind:'frac',sol:[n,d],solTxt:frt(n,d),expr:'('+a+'/'+b+')^2*sqrt('+b*b+'/'+a*a+')-1/'+m}});

/* ---------- 1.1 / 1.3 · problemas ---------- */
reg('probCrec',(g)=>{const f=g.pick([2,3]),per=g.pick([20,30,15]),h=f===2?g.pick([2,3]):g.pick([1,2]),n=h*60/per,s=g.pick(([20,30,50,100,200,250,500]));if(!Number.isInteger(n)||n>6||(f===3&&n>4))return G.probCrec(g);
  const v=s*powN(f,n),nom=f===2?'se duplica':'se triplica';
  return{tp:'probCrec',crit:'1.1+1.3',ep:'7.2',txt:'Un cultivo de bacterias '+nom+' cada '+per+' minutos. Ahora hay '+s+'. ¿Cuántas habrá dentro de '+h+' '+(h===1?'hora':'horas')+'?',kind:'num',sol:v,solTxt:mil(v),
    plan:s+' · '+f+'<sup>'+n+'</sup>',expr:s+'*'+f+'^'+n,datos:{periodos:n,factor:f,inicial:s,h,per},
    pasos:h+' h = '+(h*60)+' min; '+(h*60)+' : '+per+' = '+n+' periodos. Cada periodo se multiplica por '+f+': '+s+' · '+f+'<sup>'+n+'</sup> = '+mil(v)+'.'}});
reg('probCuad',(g)=>{const k=g.ent(12,25),A=k*k,p=g.pick([8,12,15,25]),L=4*k;return{tp:'probCuad',crit:'1.1+1.3',ep:'7.2',txt:'Una parcela cuadrada tiene '+mil(A)+' m². Se quiere vallar todo su borde y la valla cuesta '+p+' € el metro. ¿Cuánto cuesta la valla?',kind:'num',sol:L*p,solTxt:mil(L*p)+' €',
    plan:'4 · √'+A+' · '+p,expr:'4*sqrt('+A+')*'+p,datos:{lado:k,perimetro:L,A,p},pasos:'Lado = √'+A+' = '+k+' m (se toma la solución positiva). Perímetro = 4 · '+k+' = '+L+' m. Coste = '+L+' · '+p+' = '+mil(L*p)+' €.'}});

/* ---------- 8.1 · verdadero o falso con corrección ---------- */
const VF=[
 {t:'(−2)⁴ es positivo.',v:true,c:'',tag:'par'},
 {t:'El número 7,2 · 10⁵ está en notación científica.',v:true,c:'',tag:'nc'},
 {t:'5⁰ = 0.',v:false,c:'Todo número distinto de 0 elevado a 0 vale 1.',tag:'cero'},
 {t:'√(a²+b²) = a+b siempre.',v:false,c:'No: por ejemplo √(9+16)=5 y 3+4=7.',tag:'raizsuma'}];

/* ---------- 8.2 · lenguaje cotidiano ↔ matemático ---------- */
reg('lang',(g)=>{const k=g.pick(([2,3,4,5,6,7,8,9])),G2=g.pick(([2,3,4,5,6,7,8,9]));return{tp:'lang',crit:'8.2',ep:'2',items:[
 {txt:'La deuda de un país es de '+k+' billones de euros. Escríbela en notación científica (1 billón = un millón de millones).',solTxt:k+' · 10<sup>12</sup> €',chk:{m:k,e:12}},
 {txt:'Un archivo ocupa '+G2+' GB. Sabiendo que 1 GB = 10<sup>9</sup> bytes, escribe en notación científica cuántos bytes son.',solTxt:G2+' · 10<sup>9</sup> bytes',chk:{m:G2,e:9}}],txt:'Del lenguaje cotidiano al matemático'}});

/* ---------- 5.2 · relacionar problema y operación ---------- */
reg('rel',(g)=>{const l=(g.ent(5,24)),k=(g.ent(6,24)),s=g.pick([3,5,7]),n=g.ent(3,5),f=g.pick([2,3]);return{tp:'rel',crit:'5.2',ep:'5-7',
 ops:['A) '+l+'<sup>2</sup>','B) √'+(k*k),'C) '+s+' · '+f+'<sup>'+n+'</sup>','D) '+f+' · '+n],
 items:[{txt:'Área de un cuadrado de lado '+l+' m.',sol:'A'},{txt:'Lado de un cuadrado cuya área es '+(k*k)+' m².',sol:'B'},{txt:'Hay '+s+' bacterias y cada hora se multiplican por '+f+'. ¿Cuántas habrá a las '+n+' horas?',sol:'C'}],
 extra:'D es una operación que no corresponde a ninguno.',txt:'Une cada problema con la operación que lo resuelve'}});

root.UD3EX={G:G,mk:mk,POTDEF:POTDEF,VF:VF};
if(typeof module!=='undefined'&&module.exports)module.exports=root.UD3EX;
})(typeof window!=='undefined'?window:globalThis);

/* ===================== PRÁCTICA POR TIPO Y SIMULACRO (se carga entre b7.js y deberes.js) ===================== */
(function(){'use strict';
const U=window.UD3EX,H=window.UDH,REG=H.REG,ST=H.exStepsTxt,LN=H.exLn;
const M='−',sg=n=>String(n).replace('-',M),cm=x=>String(x).replace('.',',');
const mil=n=>{const s=String(Math.abs(n));return(n<0?M:'')+(s.length>4?s.replace(/\B(?=(\d{3})+(?!\d))/g,' '):s)};
const F=(a,b)=>H.F(a,b),frH=v=>v[1]===1?sg(v[0]):F(sg(v[0]),v[1]);
const parH=n=>n<0?'('+sg(n)+')':String(n);
const POW=(b,e)=>parH(b)+'<sup>'+sg(e)+'</sup>';
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a};
const red=(n,d)=>{if(d<0){n=-n;d=-d}const g=gcd(n,d)||1;return[n/g,d/g]};
const pw=(b,e)=>Math.pow(b,e);
/* ---- ejercicios vetados (por hash) ---- */
const norm=s=>String(s).replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
const h14=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return(h>>>0)&16383};
const EXS=new Set(EXH);
/* Valores de los exámenes reales del 16/12 y del 18/12: solo los vetan los niveles 1 y 3 (VX), para que los códigos antiguos den el mismo simulacro */
const EXS2=new Set([648,868,1912,2479,3458,4022,4072,5409,5803,6152,6412,8271,8549,10688,11569,13092,13290,13722,14617,14912,14925,15242,15483,15687]);let VX=false;
const vetado=(tp,txt)=>{const h=h14(tp+'|'+norm(txt));return EXS.has(h)||(VX&&EXS2.has(h))};
const seed=()=>(Date.now()+Math.floor(Math.random()*1e6))>>>0;
const mkg=s=>U.mk(s,{wide:true});
function dibuja(tp,sub,g){let it;for(let i=0;i<120;i++){it=U.G[tp](g,sub);if(!vetado(it.tp,it.txt))return it}return it}
const shuf=(g,a)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=g.ent(0,i),t=a[i];a[i]=a[j];a[j]=t}return a};
/* pasos: [[qué, línea, por qué?, ojo?], …] → función para el motor */
const PS=a=>()=>ST(a.map(x=>({que:x[0],ln:LN(x[1]),por:x[2],ojo:x[3]})));
const ex2=(it,o)=>Object.assign({kind:it.kind,sol:it.sol,solTxt:it.solTxt,txt:it.txt,errs:[],q:function(){return'<p>'+this.txt+'</p>'}},o);

/* ================= 1.2 · potencias por la definición ================= */
function bPot(it){const b=it.b,e=it.e,s=it.sub,errs=[],hay=(v)=>v;let pasos,noeq;
  const frs=it.kind==='frac'?it.sol:[it.sol,1];
  if(s==='negPar'){const fs=Array(e).fill('('+sg(-b)+')').join(' · ');
    errs.push({v:-pw(b,e),m:'Con paréntesis, el signo también se eleva: (−'+b+')<sup>'+e+'</sup> multiplica −'+b+' por sí mismo.'});
    errs.push({v:-b*e,m:'El exponente no es un factor: dice cuántas veces se multiplica la base por sí misma.'});
    pasos=PS([['El paréntesis dice que la base es <b>'+sg(-b)+'</b>: se multiplica por sí misma '+e+' veces.',POW(-b,e)+' = '+fs],
      ['Signo: '+(e%2===0?'un número par de factores negativos da resultado positivo.':'un número impar de factores negativos da resultado negativo.'),'= <b>'+sg(it.sol)+'</b>']])}
  else if(s==='sinParen'){const v=pw(b,e);
    errs.push({v:v,m:'Sin paréntesis, el exponente solo afecta al número, no al signo menos: −'+b+'<sup>'+e+'</sup> = −('+b+'<sup>'+e+'</sup>).'});
    errs.push({v:-b*e,m:'El exponente no es un factor: dice cuántas veces se multiplica la base por sí misma.'});
    pasos=PS([['Sin paréntesis, el exponente solo afecta al <b>'+b+'</b>. Primero se calcula la potencia.',M+b+'<sup>'+e+'</sup> = '+M+'('+Array(e).fill(b).join(' · ')+') = '+M+'('+v+')'],['Después se deja el signo menos.','= <b>'+sg(it.sol)+'</b>']])}
  else if(s==='expNeg'){const v=pw(b,e);
    errs.push({v:[-1,v],m:'El exponente negativo no cambia el signo: invierte la base. a<sup>−n</sup> = 1/a<sup>n</sup>.'});
    errs.push({v:[v,1],m:'Con exponente negativo no sale '+b+'<sup>'+e+'</sup>: hay que invertir (poner la potencia en el denominador).'});
    errs.push({v:[-b*e,1],m:'El exponente no es un factor ni cambia el signo: invierte la base.'});
    pasos=PS([['Exponente negativo: se invierte y el exponente pasa a positivo.',b+'<sup>'+M+e+'</sup> = '+F('1',b+'<sup>'+e+'</sup>')],['Se calcula la potencia de abajo.','= '+F('1',v)+' = <b>'+frH(it.sol)+'</b>']])}
  else if(s==='fracPot'){const[n,d]=it.q;
    errs.push({v:[n,d],m:'No se multiplica por el exponente: se eleva cada número, el de arriba y el de abajo, al exponente.'});
    errs.push({v:red(pw(n,e),d),m:'El exponente afecta al numerador y también al denominador.'});
    errs.push({v:red(n,pw(d,e)),m:'El exponente afecta al denominador y también al numerador.'});
    pasos=PS([['Se eleva el numerador y el denominador al exponente.','('+F(n,d)+')<sup>'+e+'</sup> = '+F(n+'<sup>'+e+'</sup>',d+'<sup>'+e+'</sup>')],['Se calculan las dos potencias.','= '+F(pw(n,e),pw(d,e))+(gcd(pw(n,e),pw(d,e))>1?' = <b>'+frH(it.sol)+'</b>':'')]])}
  else if(s==='fracExpNeg'){const[n,d]=it.q;
    errs.push({v:red(pw(n,e),pw(d,e)),m:'Con exponente negativo la fracción se da la vuelta antes de elevar.'});
    errs.push({v:red(-pw(d,e),pw(n,e)),m:'El exponente negativo no cambia el signo: invierte la fracción.'});
    pasos=PS([['Exponente negativo en una fracción: se da la vuelta a la fracción y el exponente pasa a positivo.','('+F(n,d)+')<sup>'+M+e+'</sup> = ('+F(d,n)+')<sup>'+e+'</sup>'],['Se eleva el numerador y el denominador.','= '+F(d+'<sup>'+e+'</sup>',n+'<sup>'+e+'</sup>')+' = '+F(pw(d,e),pw(n,e))+(gcd(pw(d,e),pw(n,e))>1?' = <b>'+frH(it.sol)+'</b>':'')]])}
  else{/* negExpNeg */const v=pw(b,e),sgn=e%2===0?1:-1;
    errs.push({v:[-sgn,v],m:'Fíjate en el signo: la base es negativa y el exponente '+(e%2===0?'es par, así que el resultado es positivo':'es impar, así que el resultado es negativo')+'. El exponente negativo solo invierte.'});
    errs.push({v:[sgn*v,1],m:'El exponente negativo invierte: el resultado es una fracción, no un número entero.'});
    pasos=PS([['Exponente negativo: se invierte la base.',POW(-b,-e)+' = '+F('1',POW(-b,e))],['Se calcula la potencia de abajo: '+(e%2===0?'exponente par, resultado positivo.':'exponente impar, resultado negativo.'),'= '+F('1',sg(sgn*v))+' = <b>'+frH(it.sol)+'</b>']])}
  return ex2(it,{errs:errs.filter(x=>Array.isArray(x.v)?!(x.v[0]===(it.kind==='frac'?it.sol[0]:it.sol)&&x.v[1]===(it.kind==='frac'?it.sol[1]:1)):x.v!==it.sol),pasos,txt:it.txt})}

/* ================= 1.2 · notación científica ================= */
function bNc(it){const c=it.check,mant=parseFloat(c.m.replace(',','.'));
  if(it.sub==='deNC'){const k=c.k;return ex2(it,{kind:'num',sol:Number(c.val),solTxt:mil(Number(c.val)),
    errs:[{v:Number(c.val)*10,m:'Cuenta los lugares que se mueve la coma: el exponente es '+k+'.'},{v:Number(c.val)/10,m:'Cuenta los lugares que se mueve la coma: el exponente es '+k+'.'}],
    pasos:PS([['El exponente '+k+' dice cuántos lugares se mueve la coma hacia la derecha; si faltan cifras, se rellenan con ceros.',c.m+' · 10<sup>'+k+'</sup>'],['Resultado:','= <b>'+mil(Number(c.val))+'</b>']])})}
  const gr=it.sub==='grande',e=c.k;
  return ex2(it,{kind:'nc',sol:{m:mant,e:e},solTxt:c.m+' · 10<sup>'+sg(e)+'</sup>',
    pasos:PS([[gr?'Se pone la coma detrás de la primera cifra, para que el número de delante esté entre 1 y 10.':'Se mueve la coma a la derecha hasta dejar una sola cifra distinta de 0 delante (entre 1 y 10).','Queda <b>'+c.m+'</b>'],
      ['Se cuentan los lugares que se ha movido la coma: <b>'+Math.abs(e)+'</b>. '+(gr?'El número era grande, así que el exponente es positivo.':'El número era pequeño, así que el exponente es negativo.'),'= <b>'+c.m+' · 10<sup>'+sg(e)+'</sup></b>']])})}

/* ================= 1.2 · propiedades ================= */
function bProp(it){const b=it.base,e=it.exp,a=it.a,c=it.c,s=it.sub,errs=[];let pasos,noeq;
  const E=(x)=>b+'<sup>'+sg(x)+'</sup>';
  if(s==='prod'){errs.push({b:b,e:a*c,m:'En un producto de potencias de la misma base se <b>suman</b> los exponentes, no se multiplican.'});
    pasos=PS([['Misma base: se suman los exponentes.',E(a)+' · '+E(c)+' = '+b+'<sup>'+a+' + '+c+'</sup>'],['','= <b>'+E(e)+'</b>']])}
  else if(s==='coc'){errs.push({b:b,e:a+c,m:'En un cociente de potencias de la misma base se <b>restan</b> los exponentes.'});errs.push({b:b,e:c-a,m:'Se resta el exponente del dividendo (el primero) menos el del divisor.'});errs.push({b:b,e:a*c,m:'En un cociente se restan los exponentes, no se multiplican.'});
    pasos=PS([['Misma base: se restan los exponentes (el primero menos el segundo).',E(a)+' : '+E(c)+' = '+b+'<sup>'+a+' − '+c+'</sup>'],['','= <b>'+E(e)+'</b>']])}
  else if(s==='potpot'){errs.push({b:b,e:a+c,m:'En una potencia de una potencia se <b>multiplican</b> los exponentes.'});
    pasos=PS([['Potencia de una potencia: se multiplican los exponentes.','('+E(a)+')<sup>'+c+'</sup> = '+b+'<sup>'+a+' · '+c+'</sup>'],['','= <b>'+E(e)+'</b>']])}
  else{const d=it.dd;errs.push({b:b,e:a+d-c,m:'El exponente <b>'+sg(-d)+'</b> se suma tal cual: '+a+' + ('+sg(-d)+') = '+sg(a-d)+'.'});errs.push({b:b,e:a-d+c,m:'El paréntesis se divide entre '+b+'<sup>'+c+'</sup>: se resta el exponente '+c+'.'});errs.push({b:b,e:a-d,m:'Falta dividir entre '+E(c)+': se resta ese exponente.'});
    pasos=PS([['Primero el paréntesis: es un producto, se suman los exponentes.','('+E(a)+' · '+E(-d)+') = '+E(a-d)],['Después el cociente: se resta el exponente del divisor.',E(a-d)+' : '+E(c)+' = '+b+'<sup>'+(a-d)+' − '+c+'</sup> = <b>'+E(e)+'</b>']])}
  return{kind:'pot',sol:[b,e],solTxt:E(e),txt:it.txt,errs:errs.filter(x=>!(x.b===b&&x.e===e)),base:b,noeq:'Revisa la propiedad que toca: producto → se suman los exponentes, cociente → se restan, potencia de potencia → se multiplican.',q:function(){return'<p>'+this.txt+'</p>'},pasos}}

/* ================= 1.2 · raíces ================= */
function bRaiz(it){const c=it.check||{};
  if(it.sub==='exacta'){const b=c.r;return{kind:'pm',sol:b,solTxt:'±'+b,txt:it.txt,errs:[],q:function(){return'<p>'+this.txt+'</p>'},
    pasos:PS([['Busco un número que, elevado al cuadrado, dé <b>'+c.rad+'</b>.',b+'<sup>2</sup> = '+b+' · '+b+' = '+c.rad],['Un número positivo tiene dos raíces cuadradas: una positiva y otra negativa.','√'+c.rad+' = <b>±'+b+'</b>']])}}
  if(it.sub==='fraccion'){const q=it.sol,n=q[0],d=q[1];return ex2(it,{pasos:PS([['La raíz de una fracción es la raíz del numerador entre la raíz del denominador.','√('+F(n*n,d*d)+') = '+F('√'+n*n,'√'+d*d)],['Se calculan las dos raíces (la positiva).','= <b>'+F(n,d)+'</b>']])})}
  if(it.sub==='entera'){const r=c.r,rad=c.rad,rest=c.rest;return{kind:'rr',sol:{r:r,rest:rest},solTxt:'raíz '+r+', resto '+rest,txt:it.txt,errs:[],q:function(){return'<p>'+this.txt+'</p>'},
    noeq:'Busca el mayor número cuyo cuadrado no se pasa del número de la raíz; el resto es lo que sobra.',
    pasos:PS([['La raíz entera es el mayor número cuyo cuadrado no se pasa de '+rad+'.',r+'<sup>2</sup> = '+r*r+' (no se pasa) · '+(r+1)+'<sup>2</sup> = '+(r+1)*(r+1)+' (se pasa)'],['El resto es lo que sobra: el número menos el cuadrado de la raíz.',rad+' − '+r*r+' = <b>'+rest+'</b> → raíz <b>'+r+'</b>, resto <b>'+rest+'</b>']])}}
  const rad=c.rad,s=Math.sqrt(rad),dec=c.dec,red1=Math.round(s*10)/10;
  return ex2(it,{unit:'',errs:red1!==dec?[{v:red1,m:'«Por defecto» significa cortar las cifras que sobran, sin redondear.'}]:[],
    pasos:PS([['Con la calculadora se obtiene la raíz con todas sus cifras.','√'+rad+' = '+cm(s.toFixed(4))+'…'],['«Por defecto» con una cifra decimal: se cortan las demás, sin redondear.','= <b>'+cm(dec)+'</b>']])})}

/* ================= 1.2 · combinadas ================= */
function bComb(it){const p=it.par,errs=[];let pasos;
  if(it.sub==='ent'){const{a,b,c,d}=p;errs.push({v:(a-b)*c*c+d,m:'Primero la potencia y la multiplicación; las sumas y restas, al final.'});errs.push({v:a-b*c*c-d,m:'Revisa el signo del último término.'});
    pasos=PS([['Primero la potencia.',a+' − '+b+' · '+c+'<sup>2</sup> + '+d+' = '+a+' − '+b+' · '+c*c+' + '+d],['Después la multiplicación.','= '+a+' − '+b*c*c+' + '+d],['Por último, sumas y restas de izquierda a derecha.','= <b>'+sg(it.sol)+'</b>']])}
  else if(it.sub==='raiz'){const{a,b,n,c}=p;errs.push({v:(a-b)*n+c*c,m:'Primero la raíz y la potencia, luego la multiplicación; las restas y sumas, al final.'});
    pasos=PS([['Primero la raíz y la potencia.',a+' − '+b+' · √'+n*n+' + '+c+'<sup>2</sup> = '+a+' − '+b+' · '+n+' + '+c*c],['Después la multiplicación.','= '+a+' − '+b*n+' + '+c*c],['Por último, sumas y restas.','= <b>'+sg(it.sol)+'</b>']])}
  else{const{a,b,m}=p;
    pasos=PS([['Primero la potencia y la raíz.','('+F(a,b)+')<sup>2</sup> · √('+F(b*b,a*a)+') − '+F(1,m)+' = '+F(a*a,b*b)+' · '+F(b,a)+' − '+F(1,m)],
      ['Se multiplica y se simplifica.','= '+F(a,b)+' − '+F(1,m)],['Se restan con denominador común.','= '+F(a*m,b*m)+' − '+F(b,b*m)+' = <b>'+frH(it.sol)+'</b>']])}
  return ex2(it,{errs:errs.filter(x=>x.v!==it.sol),pasos})}

/* ================= 1.1 / 1.3 · problemas ================= */
function bProb(it){const d=it.datos,v=it.sol;
  if(it.tp==='probCrec'){const{periodos:n,factor:f,inicial:s,h,per}=d;
    return ex2(it,{unit:'bacterias',solTxt:mil(v)+' bacterias',errs:[{v:s*f*n,m:'No es '+f+' · '+n+': en cada periodo se multiplica por '+f+', así que son '+n+' factores '+f+' (potencia).'},{v:s*pw(f,h),m:'Los periodos no son las horas: cuenta cuántas veces cabe el periodo ('+per+' min) en el tiempo.'}].filter(x=>x.v!==v),
      modelo:'<p><b>Compara con lo que has escrito en el cuaderno</b></p><p>Planteamiento: '+it.plan+'</p><p>Frase: «Dentro de '+h+' '+(h===1?'hora':'horas')+' habrá '+mil(v)+' bacterias.»</p>',
      pasos:PS([['Datos: se parte de '+s+', cada '+per+' minutos se multiplica por '+f+' y pasan '+h*60+' minutos.','Periodos: '+h*60+' : '+per+' = '+n],['Plantea la operación: '+n+' veces ×'+f+', es una potencia.',s+' · '+f+'<sup>'+n+'</sup> = '+s+' · '+pw(f,n)+' = <b>'+mil(v)+'</b>'],['Escribe la respuesta con unidad.','Habrá <b>'+mil(v)+' bacterias</b>.']])})}
  const{lado:k,perimetro:L,A,p}=d;
  return ex2(it,{unit:'€',solTxt:mil(v)+' €',errs:[{v:A*p,m:'El área no es el perímetro: primero hay que hallar el lado con la raíz.'},{v:L,m:'Falta multiplicar por el precio de cada metro.'},{v:k*p,m:'Vallar todo el borde es el perímetro: 4 lados, no uno solo.'}].filter(x=>x.v!==v),
    modelo:'<p><b>Compara con lo que has escrito en el cuaderno</b></p><p>Planteamiento: '+it.plan+'</p><p>Frase: «La valla cuesta '+mil(v)+' €.»</p>',
    pasos:PS([['Lado del cuadrado: la raíz cuadrada del área (solución positiva).','√'+mil(A)+' = '+k+' m'],['Borde: 4 lados.','4 · '+k+' = '+L+' m'],['Coste: metros por precio.',L+' · '+p+' = <b>'+mil(v)+' €</b>'],['Escribe la respuesta con unidad.','La valla cuesta <b>'+mil(v)+' €</b>.']])})}

/* ================= 8.1 · verdadero o falso ================= */
const VFN=[
 {t:'(−2)³ es un número negativo.',v:true,e:'Es verdadera: (−2)³ = −8. Base negativa y exponente impar: resultado negativo.'},
 {t:'−2⁴ = 16.',v:false,e:'−2⁴ = −(2·2·2·2) = −16: el signo menos no se eleva.'},
 {t:'3⁻² = 1/9.',v:true,e:'Es verdadera: 3⁻² = 1/3² = 1/9.'},
 {t:'4⁻¹ = −4.',v:false,e:'4⁻¹ = 1/4: el exponente negativo invierte, no cambia el signo.'},
 {t:'7⁰ = 1.',v:true,e:'Es verdadera: todo número distinto de 0 elevado a 0 vale 1.'},
 {t:'Las raíces cuadradas de 49 son 7 y −7.',v:true,e:'Es verdadera: 7² = 49 y (−7)² = 49.'},
 {t:'0,35 · 10⁴ está en notación científica.',v:false,e:'El número de delante debe ser ≥ 1 y < 10: 0,35 · 10⁴ = 3,5 · 10³.'},
 {t:'4,5 · 10⁻³ es un número menor que 1.',v:true,e:'Es verdadera: 4,5 · 10⁻³ = 0,0045.'},
 {t:'2³ · 2² = 2⁶.',v:false,e:'Al multiplicar potencias de la misma base se suman los exponentes: 2³ · 2² = 2⁵.'},
 {t:'(2³)² = 2⁶.',v:true,e:'Es verdadera: en una potencia de potencia se multiplican los exponentes, 3 · 2 = 6.'},
 {t:'5⁶ : 5² = 5³.',v:false,e:'Al dividir potencias de la misma base se restan los exponentes: 5⁶ : 5² = 5⁴.'},
 {t:'(−1)⁹ = −1.',v:true,e:'Es verdadera: base negativa y exponente impar.'},
 {t:'5² = 10.',v:false,e:'5² = 5 · 5 = 25: el exponente no multiplica, indica cuántas veces se repite la base.'},
 {t:'La raíz entera de 30 es 5 y el resto es 5.',v:true,e:'Es verdadera: 5² = 25 y 30 − 25 = 5.'},
 {t:'(−3)² = −9.',v:false,e:'(−3)² = (−3) · (−3) = 9.'},
 {t:'10⁻² = 0,01.',v:true,e:'Es verdadera: 10⁻² = 1/100 = 0,01.'}];
/* y las del banco original */
const VFP=VFN.concat(U.VF.map(x=>({t:x.t,v:x.v,e:x.v?'Es verdadera.':(x.c||'Es falsa.')}))).filter(x=>!vetado('vf',x.t));
function vfSel(g,n){const T=shuf(g,VFP.filter(x=>x.v)),Fl=shuf(g,VFP.filter(x=>!x.v));const nt=Math.max(1,Math.min(n-1,Math.round(n/2)));
  return shuf(g,T.slice(0,nt).concat(Fl.slice(0,n-nt)))}

/* ================= 8.2 · lenguaje cotidiano ================= */
function bLang(g){const l=U.G.lang(g);for(let i=0;i<60&&l.items.some(x=>vetado('lang',x.txt));i++)Object.assign(l,U.G.lang(g));
  const ok=l.items.filter(x=>!vetado('lang',x.txt)),pool=ok.length?ok:l.items;return pool}
function exLang(x,i){const m=x.chk.m,e=x.chk.e,bil=/billones/.test(x.txt);
  return{kind:'nc',sol:{m:m,e:e},solTxt:x.solTxt.replace(/ (€|bytes)$/,''),unit:bil?'€':'bytes',txt:x.txt,errs:[],q:function(){return'<p>'+this.txt+'</p>'},
    noeq:bil?'Un billón es un millón de millones: 10<sup>6</sup> · 10<sup>6</sup> = 10<sup>12</sup>.':'1 GB son 10<sup>9</sup> bytes: se multiplica el número de GB por 10<sup>9</sup>.',
    pasos:PS(bil?[['1 billón = un millón de millones.','10<sup>6</sup> · 10<sup>6</sup> = 10<sup>12</sup>'],['Se multiplica por el número de billones.',m+' · 10<sup>12</sup> = <b>'+m+' · 10<sup>12</sup> €</b>']]:[['1 GB = 10<sup>9</sup> bytes.','1 GB = 10<sup>9</sup> bytes'],['Se multiplica por el número de GB.',m+' · 10<sup>9</sup> = <b>'+m+' · 10<sup>9</sup> bytes</b>']])}}

/* ================= 5.2 · problema ↔ operación ================= */
const RELM={A:['Aquí se conoce el lado y se pide el área: se eleva el lado al cuadrado. La raíz se usa al revés.','Eso es un crecimiento (multiplicar varias veces por lo mismo). Aquí piden un área.'],
 B:['Aquí se conoce el área y se pide el lado: es lo contrario de elevar al cuadrado, la raíz cuadrada.','Eso es un crecimiento: aquí piden el lado de un cuadrado.'],
 C:['Cada hora se multiplica por lo mismo varias veces: es una potencia, no un cuadrado ni una raíz.','Cada hora se multiplica por lo mismo varias veces: es una potencia.']};
function relEx(g,r,i){const letras='ABCD',ops=r.ops.map(o=>o.replace(/^[A-D]\) /,'')),orden=shuf(g,[0,1,2,3]);
  const it=r.items[i],solOrig=letras.indexOf(it.sol);const nuevo=orden.map(k=>ops[k]);const sol=orden.indexOf(solOrig);
  const lab=nuevo.map((o,j)=>letras[j]+') '+o);const M0=RELM[it.sol]||[];
  const opM=lab.map((_,j)=>{const orig=orden[j];if(j===sol)return'';if(orig===3)return'Esa operación no corresponde a ningún problema: multiplicar la base por el exponente no describe esta situación.';
    return(M0[0]&&orig!==solOrig?(orig===(it.sol==='A'?1:0)?M0[0]:M0[1]):'')||'Esa operación corresponde a otro problema.'});
  return{kind:'opc',sol:sol,solTxt:lab[sol],ops:lab,opM:opM,txt:it.txt,noeq:'Esa no es la operación que resuelve este problema.',errs:[],q:function(){return'<p>'+this.txt+'</p><p class="muted">¿Qué operación lo resuelve?</p>'},
    pasos:PS([['Piensa qué te dan y qué te piden.',it.txt],['La operación que lo resuelve es:','<b>'+lab[sol]+'</b>']])}}

/* ================= tipos de práctica ================= */
const T=(id,nom,gen,cq)=>H.tipo({id,nom,gen,cq});
const potT=(subs)=>()=>{const g=mkg(seed());return bPot(dibuja('potdef',g.pick(subs),g))};
T('vf-81','Verdadero o falso: decide y corrige',()=>{const g=mkg(seed());const L=vfSel(g,4);return{kind:'vf',items:L.map(x=>({t:x.t,v:x.v,e:x.e})),q:()=>'<p>Decide si cada frase es verdadera o falsa. Si es falsa, escribe en el cuaderno cómo la corregirías.</p>'}});
T('pot-signo','Potencias: el signo y el paréntesis',potT(['negPar','sinParen']),'b1');
T('pot-neg','Potencias con exponente negativo',potT(['expNeg','negExpNeg']),'b4x');
T('pot-frac','Potencias de fracciones',potT(['fracPot','fracExpNeg']),'b3');
T('nc','Notación científica',()=>{const g=mkg(seed());return bNc(dibuja('nc',g.pick(['grande','pequeno','deNC']),g))},'b2');
T('prop','Propiedades: escribe una sola potencia',()=>{const g=mkg(seed());return bProp(dibuja('prop',null,g))},'b4');
const raizT=(sub)=>()=>{const g=mkg(seed());return bRaiz(dibuja('raiz',sub,g))};
T('raiz-exacta','Raíz cuadrada exacta: las dos soluciones',raizT('exacta'),'b5');
T('raiz-frac','Raíz cuadrada de una fracción',raizT('fraccion'),'b5');
T('raiz-resto','Raíz entera y resto',raizT('entera'),'b5');
T('raiz-aprox','Raíz aproximada con calculadora',raizT('aprox'),'b5');
T('comb','Operaciones combinadas',()=>{const g=mkg(seed());return bComb(dibuja('comb',null,g))},'b7');
T('prob-crec','Problemas de crecimiento con potencias',()=>{const g=mkg(seed());return bProb(dibuja('probCrec',null,g))},'b7');
T('prob-cuad','Problemas de cuadrados y raíces',()=>{const g=mkg(seed());return bProb(dibuja('probCuad',null,g))},'b7');
T('lang','Del lenguaje cotidiano a la notación científica',()=>{const g=mkg(seed());const p=bLang(g);return exLang(p[g.ent(0,p.length-1)])},'b2');
T('rel','¿Potencia o raíz? Une el problema con su operación',()=>{const g=mkg(seed());const j=g.ent(0,2);let r;for(let i=0;i<200;i++){r=U.G.rel(g);if(!vetado('rel',r.items[j].txt))break}return relEx(g,r,j)},'b5');

/* ================= simulacro ================= */
/* Estructura por defecto: la de la «versión C» del borrador. Para cambiar de versión se edita SIM_VERSION. */
const SIM_VERSION='C';
const SIM_N={A:{vf:4,pot:6,nc:3,prop:4,raiz:4,comb:3,prob:2,lang:2,rel:3},B:{vf:3,pot:4,nc:2,prop:3,raiz:3,comb:2,prob:2,lang:2,rel:3},C:{vf:3,pot:3,nc:2,prop:2,raiz:2,comb:1,prob:2,lang:1,rel:3},D:{vf:3,pot:3,nc:1,prop:2,raiz:2,comb:1,prob:1,lang:1,rel:3}}[SIM_VERSION];
const ESTR=[
 {id:1,k:'vf',t:'Verdadero o falso',pts:1,tp:'vf-81',nota:'Decide si cada frase es verdadera o falsa. Si es falsa, escribe en tu cuaderno cómo la corregirías; aquí solo se corrige tu decisión.'},
 {id:2,k:'pot',t:'Potencias',pts:1.5,nota:'Calcula. Las fracciones, en forma de fracción irreducible.'},
 {id:3,k:'nc',t:'Notación científica',pts:1},
 {id:4,k:'prop',t:'Propiedades de las potencias',pts:1,tp:'prop',nota:'Escribe cada resultado como una sola potencia.'},
 {id:5,k:'raiz',t:'Raíces cuadradas',pts:1.5},
 {id:6,k:'comb',t:'Operaciones combinadas',pts:1,tp:'comb'},
 {id:7,k:'prob',t:'Problemas',pts:2,nota:'Escribe en el cuaderno el planteamiento, la operación y la frase de respuesta. Aquí solo se corrige el resultado; al final verás un modelo para que lo compares con el tuyo.'},
 {id:8,k:'lang',t:'Del lenguaje cotidiano a la notación científica',pts:.5,tp:'lang'},
 {id:9,k:'rel',t:'Une cada problema con su operación',pts:.5,tp:'rel'}].map(s=>Object.assign(s,{nIt:SIM_N[s.k]}));
const PRP={negPar:'pot-signo',sinParen:'pot-signo',expNeg:'pot-neg',negExpNeg:'pot-neg',fracPot:'pot-frac',fracExpNeg:'pot-frac'};
const PRR={exacta:'raiz-exacta',fraccion:'raiz-frac',entera:'raiz-resto',aprox:'raiz-aprox'};
const kOf=ex=>ex.kind==='frac'?'frac':ex.kind==='num'?'num':'x';
function simGen2(sd){const g=U.mk((Math.imul(sd>>>0,2654435761)^0x9E3779B9)>>>0,{wide:true});const secs=[];
  ESTR.forEach(s=>{const n=s.nIt,its=[];const id=i=>s.id+'abcdefgh'[i];
    if(s.k==='vf'){vfSel(g,n).forEach((x,i)=>its.push({id:id(i),k:'vf',enun:x.t,it:{v:x.v,e:x.e},pr:'vf-81'}))}
    else if(s.k==='pot'){const fam=[['negPar','sinParen'],['expNeg','negExpNeg'],['fracPot','fracExpNeg']];for(let i=0;i<n;i++){const sub=g.pick(fam[i%3]);const ex=bPot(dibuja('potdef',sub,g));its.push({id:id(i),k:kOf(ex),enun:ex.txt,ex:ex,pr:PRP[sub]})}}
    else if(s.k==='nc'){const L=shuf(g,['grande','pequeno','deNC']);for(let i=0;i<n;i++){const ex=bNc(dibuja('nc',L[i%3],g));its.push({id:id(i),k:kOf(ex),enun:ex.txt,ex:ex,pr:'nc'})}}
    else if(s.k==='prop'){const L=shuf(g,['prod','coc','potpot','mixta']);for(let i=0;i<n;i++){const ex=bProp(dibuja('prop',L[i%4],g));its.push({id:id(i),k:'x',enun:ex.txt,ex:ex,pr:'prop'})}}
    else if(s.k==='raiz'){const L=shuf(g,['exacta','fraccion','entera','aprox']);for(let i=0;i<n;i++){const sub=L[i%4];const ex=bRaiz(dibuja('raiz',sub,g));its.push({id:id(i),k:kOf(ex),enun:ex.txt,ex:ex,pr:PRR[sub]})}}
    else if(s.k==='comb'){const L=shuf(g,['ent','raiz','frac']);for(let i=0;i<n;i++){const ex=bComb(dibuja('comb',L[i%3],g));its.push({id:id(i),k:kOf(ex),enun:ex.txt,ex:ex,pr:'comb'})}}
    else if(s.k==='prob'){const f=['probCrec','probCuad'];for(let i=0;i<n;i++){const tp=f[i%2];const ex=bProb(dibuja(tp,null,g));its.push({id:id(i),k:'num',enun:ex.txt,ex:ex,pr:tp==='probCrec'?'prob-crec':'prob-cuad'})}}
    else if(s.k==='lang'){const p=shuf(g,bLang(g));for(let i=0;i<n;i++){const ex=exLang(p[i%p.length]);its.push({id:id(i),k:'x',enun:ex.txt,ex:ex,pr:'lang'})}}
    else if(s.k==='rel'){let r;for(let t=0;t<200;t++){r=U.G.rel(g);if(!r.items.some(x=>vetado('rel',x.txt)))break}
      const orden=shuf(g,[0,1,2,3]);const letras='ABCD',ops=r.ops.map(o=>o.replace(/^[A-D]\) /,''));
      for(let i=0;i<n;i++){const it=r.items[i%3],solOrig=letras.indexOf(it.sol),sol=orden.indexOf(solOrig),lab=orden.map((k,j)=>letras[j]+') '+ops[k]);
        const ex={kind:'opc',sol:sol,solTxt:lab[sol],ops:lab,opM:lab.map((_,j)=>j===sol?'':'Esa operación no resuelve este problema.'),noeq:'Esa no es la operación que resuelve este problema.',errs:[]};
        its.push({id:id(i),k:'x',enun:it.txt,ex:ex,pr:'rel'})}}
    secs.push({id:s.id,n:s.id,t:s.t,pts:s.pts,nota:s.nota,items:its})});
  return{secs:secs,seed:sd}}
function simAps(S){const A=[];S.secs.forEach(sec=>sec.items.forEach(it=>A.push({id:it.id,ej:sec.id,max:sec.pts/sec.items.length,pr:it.pr,k:it.k,it:it.it,ex:it.ex})));return A}

/* ============ NIVELES DEL SIMULACRO ============
   1 = Con ayudas · 2 = Tipo examen (el simulacro de siempre, simGen2 sin tocar) · 3 = Reto.
   El nivel viaja en el código: 10 cifras = primera cifra es el nivel (1 o 3); 9 cifras o menos = Tipo examen. */
const NVC=sd=>{const v=sd>=1e9?Math.floor(sd/1e9):2;return v===1||v===3?v:2};
function dibF(tp,sub,g,pred){for(let i=0;i<400;i++){const it=U.G[tp](g,sub);if(!vetado(it.tp,it.txt)&&(!pred||pred(it)))return it}return dibuja(tp,sub,g)}
function dibR(f,g,sub){let it;for(let i=0;i<200;i++){it=f(g,sub);if(!vetado(it.tp,it.txt))return it}return it}
const frt2=(n,d)=>d===1?sg(n):sg(n)+'/'+d;
const prat2=(n,d,e)=>e>=0?red(pw(n,e),pw(d,e)):red(pw(d,-e),pw(n,-e));
const PIS={
 negPar:'Con paréntesis, el signo menos también se multiplica. Cuenta cuántos factores negativos hay: ¿par o impar?',
 sinParen:'Sin paréntesis, el exponente solo afecta al número. Calcula la potencia y después pon el signo.',
 expNeg:'Exponente negativo: se invierte la base (1 dividido entre la potencia con exponente positivo).',
 negExpNeg:'Primero invierte por el exponente negativo; después mira si el signo sale + o −.',
 fracPot:'Eleva el numerador y el denominador al exponente.',
 fracExpNeg:'Da la vuelta a la fracción y pasa el exponente a positivo.',
 grande:'Pon la coma detrás de la primera cifra y cuenta cuántos lugares la has movido.',
 pequeno:'Mueve la coma a la derecha hasta dejar una sola cifra distinta de 0 delante; el exponente es negativo.',
 deNC:'El exponente dice cuántos lugares se mueve la coma a la derecha; rellena con ceros.',
 prod:'Misma base: se suman los exponentes.',coc:'Misma base: se restan los exponentes (primero menos segundo).',
 potpot:'Potencia de una potencia: se multiplican los exponentes.',mixta:'Primero el paréntesis (es un producto) y después el cociente.',
 exacta:'Busca un número que, elevado al cuadrado, dé el de la raíz. Recuerda que hay dos soluciones.',
 fraccion:'La raíz de una fracción es la raíz del numerador entre la raíz del denominador.',
 entera:'Busca el mayor número cuyo cuadrado no se pasa; el resto es lo que sobra.',
 aprox:'Con la calculadora, y corta las cifras que sobran sin redondear.',
 comb:'Primero potencias y raíces, luego multiplicaciones, y al final sumas y restas.',
 probCrec:'Cuenta cuántos periodos caben en el tiempo y multiplica por el factor ese número de veces (potencia).',
 probCuad:'Primero el lado con la raíz, luego el perímetro (4 lados) y al final el precio.',
 lang:'Escribe «número · 10 elevado a algo» con la equivalencia que te dan en el enunciado.',
 rel:'Piensa qué te dan y qué te piden: ¿el lado, el área o repetir una multiplicación?'};
const VF1P={'7⁰ = 1.':'Un número distinto de 0 elevado a 0.','3⁻² = 1/9.':'Un exponente negativo invierte la base.','5² = 10.':'Escribe 5² como producto: ¿cuántas veces se escribe el 5?','(−3)² = −9.':'Con paréntesis la base es −3: multiplica −3 por −3.','(−1)⁹ = −1.':'Cuenta los factores negativos: ¿par o impar?','Las raíces cuadradas de 49 son 7 y −7.':'Busca números que, elevados al cuadrado, den 49.','2³ · 2² = 2⁶.':'Misma base: ¿se suman o se multiplican los exponentes?','10⁻² = 0,01.':'Exponente negativo: 1 dividido entre 10².','4⁻¹ = −4.':'¿Qué hace un exponente negativo: cambia el signo o invierte?'};
const VF1=VFP.filter(x=>VF1P[x.t]).map(x=>Object.assign({pista:VF1P[x.t]},x));
const VFR=[
 {t:'(−2)⁻³ es un número negativo.',v:true,e:'Es verdadera: (−2)⁻³ = 1/(−2)³ = 1/(−8) = −1/8.'},
 {t:'−3⁻² = 1/9.',v:false,e:'Sin paréntesis el signo menos no se eleva: −3⁻² = −(1/3²) = −1/9.'},
 {t:'(2/3)⁻² = 9/4.',v:true,e:'Es verdadera: se da la vuelta a la fracción, (3/2)² = 9/4.'},
 {t:'5³ : 5³ = 0.',v:false,e:'5³ : 5³ = 5⁰ = 1: al dividir se restan los exponentes y 3 − 3 = 0, no el resultado.'},
 {t:'(3²)⁴ = 3⁶.',v:false,e:'En una potencia de potencia se multiplican los exponentes: 2 · 4 = 8, así que (3²)⁴ = 3⁸.'},
 {t:'2,5 · 10⁻⁴ = 25 000.',v:false,e:'Un exponente negativo da un número pequeño: 2,5 · 10⁻⁴ = 0,00025.'},
 {t:'12,5 · 10³ está en notación científica.',v:false,e:'El número de delante debe ser ≥ 1 y < 10: 12,5 · 10³ = 1,25 · 10⁴.'},
 {t:'La raíz entera de 50 es 7 y el resto es 1.',v:true,e:'Es verdadera: 7² = 49 y 50 − 49 = 1.'},
 {t:'La raíz entera de 80 es 9 y el resto es −1.',v:false,e:'El resto no puede ser negativo: 9² = 81 se pasa de 80. La raíz entera es 8 (8² = 64) y el resto, 16.'},
 {t:'√(25/16) = 5/4 (solución positiva).',v:true,e:'Es verdadera: √25 = 5 y √16 = 4.'},
 {t:'(−5)⁰ = −1.',v:false,e:'Todo número distinto de 0 elevado a 0 vale 1, también si es negativo.'},
 {t:'(−10)⁻² = 0,01.',v:true,e:'Es verdadera: (−10)⁻² = 1/(−10)² = 1/100 = 0,01.'}].filter(x=>!vetado('vf',x.t));
function vfSelP(g,n,P){const T=shuf(g,P.filter(x=>x.v)),Fl=shuf(g,P.filter(x=>!x.v));const nt=Math.max(1,Math.min(n-1,Math.round(n/2)));
  return shuf(g,T.slice(0,nt).concat(Fl.slice(0,n-nt)))}

/* ---- Reto: generadores con números más duros (mismas formas de objeto que los originales) ---- */
function potR(g,sub){let n,d,txt,b,e,qq=null;
  if(sub==='negPar'){b=g.pick([2,3,4,5,6,7,8,9]);e=g.pick([2,3,4,5]);if(pw(b,e)>20000)e=3;n=pw(-b,e);d=1;txt=POW(-b,e)}
  else if(sub==='sinParen'){b=g.pick([2,3,4,5,6,7,8,9]);e=g.pick([2,3,4,5]);if(pw(b,e)>20000)e=3;n=-pw(b,e);d=1;txt=M+b+'<sup>'+e+'</sup>'}
  else if(sub==='expNeg'){b=g.pick([2,3,4,5,6,7,8,9,10]);e=g.pick([2,3,4]);if(b>5&&e>3)e=3;[n,d]=prat2(b,1,-e);txt=POW(b,-e)}
  else if(sub==='fracPot'){const q=qq=g.pick([[2,3],[3,4],[2,5],[3,5],[4,3],[5,2],[5,3],[2,7],[4,5],[3,7],[5,4],[7,2],[1,6],[5,6]]);e=g.pick([2,3]);[n,d]=prat2(q[0],q[1],e);txt='('+F(q[0],q[1])+')<sup>'+e+'</sup>'}
  else if(sub==='fracExpNeg'){const q=qq=g.pick([[2,3],[3,4],[2,5],[3,5],[4,3],[5,2],[5,3],[1,6],[4,5],[2,7],[5,4]]);e=g.pick([2,3]);[n,d]=prat2(q[0],q[1],-e);txt='('+F(q[0],q[1])+')<sup>'+M+e+'</sup>'}
  else{b=g.pick([2,3,4,5,6,7,8,9]);e=g.pick([2,3,4]);const x=-b;[n,d]=prat2(x,1,-e);txt=POW(-b,-e)}
  return{b,e,q:qq,tp:'potdef',sub,crit:'1.2',ep:'1',txt:'Calcula '+txt+'.',html:txt,kind:d===1?'num':'frac',sol:d===1?n:[n,d],solTxt:frt2(n,d),errs:[],pasos:''}}
function ncR(g,sub){const m=g.pick(['2,75','4,08','3,64','7,205','1,93','6,48','8,15','5,05']),dec=m.length-2,k=g.ent(Math.max(dec+1,4),11);
  const D=m.replace(',','');
  if(sub==='grande'){const entero=D+'0'.repeat(k-dec);return{tp:'nc',sub,crit:'1.2',ep:'2',txt:'Escribe en notación científica '+mil(+entero)+'.',kind:'txt',check:{val:entero,m,k}}}
  if(sub==='pequeno'){const k2=g.ent(4,7),dd='0,'+'0'.repeat(k2-1)+D;return{tp:'nc',sub,crit:'1.2',ep:'3.5',txt:'Escribe en notación científica '+dd+'.',kind:'txt',check:{dec:dd,m,k:-k2}}}
  const entero=D+'0'.repeat(k-dec);return{tp:'nc',sub,crit:'1.2',ep:'2',txt:'Escribe con todas sus cifras '+m+' · 10<sup>'+k+'</sup>.',kind:'num',sol:+entero,solTxt:mil(+entero),check:{val:entero,m,k}}}
function propR(g,sub){const b=g.pick([2,3,4,5,6,7,8,9]);let a,c,txt,e,dd=null;
  if(sub==='prod'){a=g.ent(3,9);c=g.ent(3,9);txt=b+'<sup>'+a+'</sup> · '+b+'<sup>'+c+'</sup>';e=a+c}
  else if(sub==='coc'){do{a=g.ent(3,12);c=g.ent(3,12)}while(a===c);txt=b+'<sup>'+a+'</sup> : '+b+'<sup>'+c+'</sup>';e=a-c}
  else if(sub==='potpot'){a=g.ent(2,5);c=g.ent(3,6);txt='('+b+'<sup>'+a+'</sup>)<sup>'+c+'</sup>';e=a*c}
  else{do{a=g.ent(2,6);c=g.ent(4,11);dd=g.ent(2,6)}while(a-dd-c===0);txt='('+b+'<sup>'+a+'</sup> · '+b+'<sup>'+M+dd+'</sup>) : '+b+'<sup>'+c+'</sup>';e=a-dd-c}
  return{a,c,dd,tp:'prop',sub,crit:'1.2',ep:'3.1',txt:'Escribe como una sola potencia: '+txt+'.',kind:'txt',sol:b+'^'+e,solTxt:b+'<sup>'+sg(e)+'</sup>',base:b,exp:e}}
function raizR(g,sub){
  if(sub==='exacta'){const b=g.ent(26,40);return{tp:'raiz',sub,crit:'1.2',ep:'5.1',txt:'Calcula √'+(b*b)+' (con las dos soluciones).',kind:'txt',sol:'±'+b,solTxt:'±'+b,check:{rad:b*b,r:b}}}
  if(sub==='fraccion'){let n,d;do{n=g.ent(3,13);d=g.ent(4,15)}while(gcd(n,d)!==1||n===d);return{tp:'raiz',sub,crit:'1.2',ep:'6',txt:'Calcula √('+F(n*n,d*d)+') (solución positiva).',kind:'frac',sol:[n,d],solTxt:frt2(n,d)}}
  if(sub==='entera'){const b=g.ent(16,30),rest=g.ent(1,2*b),rad=b*b+rest;return{tp:'raiz',sub,crit:'1.2',ep:'5.2',txt:'Calcula la raíz entera de '+rad+' y su resto.',kind:'txt',sol:b+' y resto '+rest,solTxt:'raíz '+b+', resto '+rest,check:{rad,r:b,rest}}}
  const b=g.ent(26,60),rest=g.ent(2*b-3,2*b),rad=b*b+rest;const dec=Math.floor(Math.sqrt(rad)*10)/10;
  return{tp:'raiz',sub,crit:'1.2',ep:'5.3',txt:'Con la calculadora, calcula √'+rad+' con una cifra decimal, por defecto.',kind:'num',sol:dec,solTxt:cm(dec),check:{rad,dec}}}
function combR(g,sub){
  if(sub==='ent'){const c=g.pick([3,4,5]),b=g.pick([3,4,5]),a=g.ent(10,40),d=g.ent(1,9),v=a-b*c*c+d;return{par:{a,b,c,d},tp:'comb',sub,crit:'1.2',ep:'7.1',txt:'Calcula '+a+' − '+b+' · '+c+'<sup>2</sup> + '+d+'.',kind:'num',sol:v,solTxt:sg(v)}}
  let a,b,m,n,d;do{a=g.ent(2,5);b=g.ent(3,9);m=g.ent(2,8);const num=a*m-b,den=b*m;[n,d]=red(num,den)}while(a>=b||gcd(a,b)!==1||a*m===b||m===b||d===1);
  return{par:{a,b,m},tp:'comb',sub,crit:'1.2',ep:'7.1',txt:'Calcula ('+F(a,b)+')<sup>2</sup> · √('+F(b*b,a*a)+') − '+F(1,m)+' (raíz positiva).',kind:'frac',sol:[n,d],solTxt:frt2(n,d)}}
/* Problemas del Reto: dos de crecimiento y cuadrado con datos más duros, y uno nuevo (perímetro → área → precio) */
function probCrecR(g){const f=g.pick([2,3,4]),per=g.pick([10,15,20,30]),h=g.pick([1,2,3]),n=h*60/per;
  if(!Number.isInteger(n)||n>8||(f===3&&n>5)||(f===4&&n>4)||n<3)return probCrecR(g);
  const s=g.pick([15,25,40,60,150,250,300,600]),v=s*pw(f,n),nom=f===2?'se duplica':f===3?'se triplica':'se cuadruplica';
  const dist=g.pick(['La placa donde crece tiene 9 cm de diámetro. ','El cultivo se guarda a 37 grados. ','Lo observa un equipo de 3 personas. ']);
  return{tp:'probCrec',crit:'1.1+1.3',ep:'7.2',txt:dist+'Un cultivo de bacterias '+nom+' cada '+per+' minutos. Ahora hay '+s+'. ¿Cuántas habrá dentro de '+h+' '+(h===1?'hora':'horas')+'?',kind:'num',sol:v,solTxt:mil(v),
    plan:s+' · '+f+'<sup>'+n+'</sup>',datos:{periodos:n,factor:f,inicial:s,h,per}}}
function probCuadR(g){const k=g.ent(26,45),A=k*k,p=g.pick([8,12,15,25,35]),L=4*k;
  const dist=g.pick(['El terreno vecino mide 2 hectáreas. ','El vallado lo hacen 3 operarios. ','La valla se compra en rollos. ']);
  return{tp:'probCuad',crit:'1.1+1.3',ep:'7.2',txt:dist+'Una parcela cuadrada tiene '+mil(A)+' m². Se quiere vallar todo su borde y la valla cuesta '+p+' € el metro. ¿Cuánto cuesta la valla?',kind:'num',sol:L*p,solTxt:mil(L*p)+' €',plan:'4 · √'+A+' · '+p,datos:{lado:k,perimetro:L,A,p}}}
function probCuad2R(g){const k=g.ent(12,30),L=4*k,p=g.pick([3,4,5,6,8]),A=k*k,v=A*p;
  return{tp:'probCuad2',crit:'1.1+1.3',ep:'7.2',txt:'Un campo cuadrado tiene un perímetro de '+mil(L)+' m. Se cubre de césped y cada metro cuadrado cuesta '+p+' €. ¿Cuánto cuesta el césped?',kind:'num',sol:v,solTxt:mil(v)+' €',plan:'('+L+' : 4)<sup>2</sup> · '+p,datos:{lado:k,perimetro:L,A,p}}}
function bProbN(it){const d=it.datos,v=it.sol;
  if(it.tp==='probCuad2'){const{lado:k,perimetro:L,A,p}=d;
    return ex2(it,{unit:'€',solTxt:mil(v)+' €',errs:[{v:L*p,m:'El perímetro no es el área: primero hay que hallar el lado (el perímetro entre 4) y luego elevarlo al cuadrado.'},{v:k*p,m:'Falta elevar el lado al cuadrado para tener los metros cuadrados.'},{v:L*L*p,m:'El lado es el perímetro entre 4, no el perímetro entero.'}].filter(x=>x.v!==v),
      modelo:'<p><b>Compara con lo que has escrito en el cuaderno</b></p><p>Planteamiento: '+it.plan+'</p><p>Frase: «El césped cuesta '+mil(v)+' €.»</p>',
      pasos:PS([['Lado del cuadrado: el perímetro entre 4.',L+' : 4 = '+k+' m'],['Área: lado al cuadrado.',k+'<sup>2</sup> = '+A+' m²'],['Coste: metros cuadrados por precio.',A+' · '+p+' = <b>'+mil(v)+' €</b>'],['Escribe la respuesta con unidad.','El césped cuesta <b>'+mil(v)+' €</b>.']])})}
  return bProb(it)}
function langR(g){const E=[
  ()=>{const m=g.pick([1.5,2.4,3.6,4.8,7.2,6.5]);return{txt:'La deuda de un país es de '+cm(m)+' billones de euros. Escríbela en notación científica (1 billón = un millón de millones).',m,e:12,unit:'€',noeq:'Un billón es un millón de millones: 10<sup>6</sup> · 10<sup>6</sup> = 10<sup>12</sup>.',eq:'1 billón = 10<sup>12</sup>'}},
  ()=>{const m=g.pick([2,4,6,8,3,5]);return{txt:'Un disco duro tiene una capacidad de '+m+' TB. Sabiendo que 1 TB = 10<sup>12</sup> bytes, escribe en notación científica cuántos bytes son.',m,e:12,unit:'bytes',noeq:'1 TB son 10<sup>12</sup> bytes: se multiplica el número de TB por 10<sup>12</sup>.',eq:'1 TB = 10<sup>12</sup> bytes'}},
  ()=>{const m=g.pick([2.5,3,4.2,6,7.5,9]);return{txt:'Una bacteria mide '+cm(m)+' micras. Sabiendo que 1 micra = 10<sup>'+M+'6</sup> m, escribe su longitud en metros en notación científica.',m,e:-6,unit:'m',noeq:'Una micra es una millonésima de metro: 10<sup>'+M+'6</sup> m. El exponente es negativo porque el resultado es muy pequeño.',eq:'1 micra = 10<sup>'+M+'6</sup> m'}}];
  const x=g.pick(E)();return{kind:'nc',sol:{m:x.m,e:x.e},solTxt:cm(x.m)+' · 10<sup>'+sg(x.e)+'</sup>',unit:x.unit,txt:x.txt,errs:[],q:function(){return'<p>'+this.txt+'</p>'},noeq:x.noeq,
    pasos:PS([[x.eq+'.',x.eq],['Se multiplica por la cantidad.',cm(x.m)+' · 10<sup>'+sg(x.e)+'</sup> = <b>'+cm(x.m)+' · 10<sup>'+sg(x.e)+'</sup> '+x.unit+'</b>']])}}
function relR(g){const l=g.ent(11,30),k=g.ent(11,30),s=g.pick([3,5,7,9]),n=g.ent(3,6),f=g.pick([2,3]);
  const TA=['Una baldosa cuadrada mide '+l+' cm de lado. ¿Cuántos cm² tiene?','Una pantalla cuadrada tiene '+l+' cm de lado. ¿Cuál es su área en cm²?','Se cubre un patio cuadrado de '+l+' m de lado con césped. ¿Cuántos m² hay que cubrir?'],
    TB=['Un mantel cuadrado tiene un área de '+(k*k)+' cm². ¿Cuánto mide su lado?','Una parcela cuadrada ocupa '+(k*k)+' m². ¿Cuántos metros mide cada lado?','Un cartel cuadrado tiene '+(k*k)+' cm² de superficie. ¿Cuánto mide de lado?'],
    TC=['Una noticia la conocen '+s+' personas y cada hora el número de personas que la conocen se multiplica por '+f+'. ¿Cuántas la conocen a las '+n+' horas?','Hay '+s+' enfermos y cada día el número se multiplica por '+f+'. ¿Cuántos habrá a los '+n+' días?','Una app tiene '+s+' usuarios y cada mes el número se multiplica por '+f+'. ¿Cuántos tendrá a los '+n+' meses?'];
  return{tp:'rel',crit:'5.2',ep:'5-7',ops:['A) '+l+'<sup>2</sup>','B) √'+(k*k),'C) '+s+' · '+f+'<sup>'+n+'</sup>','D) '+f+' · '+n],
    items:[{txt:g.pick(TA),sol:'A'},{txt:g.pick(TB),sol:'B'},{txt:g.pick(TC),sol:'C'}]}}

/* ---- Generación de los niveles 1 y 3 (el 2 es simGen2, el de siempre) ---- */
const P1={negPar:it=>it.b<=4&&it.e<=3,sinParen:it=>it.b<=4&&it.e<=3,expNeg:it=>it.b<=5&&it.e<=3,fracPot:it=>it.q[0]<=3&&it.q[1]<=4&&it.e===2,fracExpNeg:it=>it.q[0]<=3&&it.q[1]<=3&&it.e===2,negExpNeg:it=>it.b<=4};
const N1={grande:it=>it.check.k<=5,pequeno:it=>-it.check.k<=5,deNC:it=>it.check.k<=5};
const R1={exacta:it=>it.check.r<=15,fraccion:it=>it.sol[1]<=5,entera:it=>it.check.r<=10,aprox:it=>it.check.rad<=160};
function simGenN(sd,nv){const g=U.mk((Math.imul(sd>>>0,2654435761)^0x9E3779B9)>>>0,{wide:true});const secs=[];const A1=nv===1;
  ESTR.forEach(s=>{const n=s.nIt,its=[];const id=i=>s.id+'abcdefgh'[i];
    const add=(i,k,enun,ex,pr,pista)=>{const o={id:id(i),k:k,enun:enun,ex:ex,pr:pr};if(A1)o.pista=pista;its.push(o)};
    if(s.k==='vf'){vfSelP(g,n,A1?VF1:VFR).forEach((x,i)=>{const o={id:id(i),k:'vf',enun:x.t,it:{v:x.v,e:x.e},pr:'vf-81'};if(A1)o.pista=x.pista;its.push(o)})}
    else if(s.k==='pot'){const fam=[['negPar','sinParen'],['expNeg','negExpNeg'],['fracPot','fracExpNeg']];for(let i=0;i<n;i++){const sub=g.pick(fam[i%3]);const ex=bPot(A1?dibF('potdef',sub,g,P1[sub]):dibR(potR,g,sub));add(i,kOf(ex),ex.txt,ex,PRP[sub],PIS[sub])}}
    else if(s.k==='nc'){const L=shuf(g,['grande','pequeno','deNC']);for(let i=0;i<n;i++){const sb=L[i%3];const ex=bNc(A1?dibF('nc',sb,g,N1[sb]):dibR(ncR,g,sb));add(i,kOf(ex),ex.txt,ex,'nc',PIS[sb])}}
    else if(s.k==='prop'){const L=shuf(g,A1?['prod','coc','potpot']:['prod','coc','potpot','mixta']);for(let i=0;i<n;i++){const sb=L[i%L.length];const ex=bProp(A1?dibF('prop',sb,g,it=>it.base<=5&&Math.abs(it.exp)<=8):dibR(propR,g,sb));add(i,'x',ex.txt,ex,'prop',PIS[sb])}}
    else if(s.k==='raiz'){const L=shuf(g,['exacta','fraccion','entera','aprox']);for(let i=0;i<n;i++){const sb=L[i%4];const ex=bRaiz(A1?dibF('raiz',sb,g,R1[sb]):dibR(raizR,g,sb));add(i,kOf(ex),ex.txt,ex,PRR[sb],PIS[sb])}}
    else if(s.k==='comb'){const L=shuf(g,A1?['ent','raiz']:['ent','frac']);for(let i=0;i<n;i++){const sb=L[i%L.length];const ex=bComb(A1?dibF('comb',sb,g):dibR(combR,g,sb));add(i,kOf(ex),ex.txt,ex,'comb',PIS.comb)}}
    else if(s.k==='prob'){for(let i=0;i<n;i++){let ex,pr,pi;
      if(A1){const tp=['probCrec','probCuad'][i%2];ex=bProb(dibF(tp,null,g,tp==='probCrec'?it=>it.datos.periodos<=3&&it.datos.factor===2:it=>it.datos.lado<=16));pr=tp==='probCrec'?'prob-crec':'prob-cuad';pi=PIS[tp]}
      else{const f=i===0?probCrecR:g.pick([probCuadR,probCuad2R]);const raw=dibR(f,g);ex=bProbN(raw);pr=raw.tp==='probCrec'?'prob-crec':'prob-cuad';pi=''}
      add(i,'num',ex.txt,ex,pr,pi)}}
    else if(s.k==='lang'){if(A1){const p=shuf(g,bLang(g));for(let i=0;i<n;i++){const ex=exLang(p[i%p.length]);add(i,'x',ex.txt,ex,'lang',PIS.lang)}}
      else{for(let i=0;i<n;i++){let ex;for(let t=0;t<60;t++){ex=langR(g);if(!vetado('lang',ex.txt))break}add(i,'x',ex.txt,ex,'lang','')}}}
    else if(s.k==='rel'){let r;for(let t=0;t<200;t++){r=A1?U.G.rel(g):relR(g);if(!r.items.some(x=>vetado('rel',x.txt)))break}
      const orden=shuf(g,[0,1,2,3]);const letras='ABCD',ops=r.ops.map(o=>o.replace(/^[A-D]\) /,''));
      for(let i=0;i<n;i++){const it=r.items[i%3],solOrig=letras.indexOf(it.sol),sol=orden.indexOf(solOrig),lab=orden.map((k,j)=>letras[j]+') '+ops[k]);
        const ex={kind:'opc',sol:sol,solTxt:lab[sol],ops:lab,opM:lab.map((_,j)=>j===sol?'':'Esa operación no resuelve este problema.'),noeq:'Esa no es la operación que resuelve este problema.',errs:[]};
        add(i,'x',it.txt,ex,'rel',PIS.rel)}}
    secs.push({id:s.id,n:s.id,t:s.t,pts:s.pts,nota:s.nota,items:its})});
  return{secs:secs,seed:sd}}
function simGen(sd){const nv=NVC(sd);let S;if(nv===2)S=simGen2(sd);else{VX=true;try{S=simGenN(sd,nv)}finally{VX=false}}S.niv=nv;return S}

H.simulacro({simGen:simGen,simAps:simAps,simEstructura:ESTR,simTot:ESTR.reduce((s,x)=>s+x.pts,0),
  simTitulo:'Simulacro · UD3 Potencias y raíz cuadrada',
  simCorto:'<b>Simulacro de 45 minutos</b> con ejercicios de todos los tipos de la unidad. Cada vez sale uno distinto. Eliges nivel: Con ayudas, Tipo examen o Reto.',
  simNiveles:{1:{nom:'Con ayudas',desc:'Pistas 💡 en cada ejercicio y números más sencillos. No da nota.'},2:{nom:'Tipo examen',desc:'El simulacro de siempre, con nota sobre 10. Es el nivel del examen real.'},3:{nom:'Reto',desc:'Más difícil que el examen a propósito: números más grandes, signos y datos trampa.'},
   aviso:'El examen real será como Tipo examen.',sube:'Vas bien: ya puedes probar el nivel Tipo examen, sin pistas.',repite:'Repite el simulacro fijándote en tus fallos.',practica:'Practica por tipo los ejercicios en rojo y vuelve a intentarlo.',
   aReto:'Buen resultado. ¿Quieres probar el Reto? Es más difícil que el examen a propósito.',avisoReto:'Más difícil que el examen a propósito: no compares esta nota con la del examen, úsala para ver qué te falta.',sinNota:'Con ayudas no da nota: sirve para practicar con apoyo.'},
  simDesc:'Un simulacro de la unidad con ejercicios de todos los tipos: 45 minutos.',
  simIntro:'<ul class="uso"><li>Hazlo en el cuaderno o en un folio, <b>sin apuntes</b>. Puedes usar calculadora.</li><li>Cuando termines, o se acabe el tiempo, pulsa «He terminado» y escribe tus resultados.</li><li>Solo cuenta el resultado: bien o mal. Una fracción bien calculada pero <b>sin simplificar</b> vale el 75 % de ese apartado.</li><li>El reloj sigue en marcha aunque cambies de pantalla. Al llegar a 0 te avisa, pero puedes seguir: se anota el tiempo extra.</li><li>La nota es orientativa: aquí no se corrige el procedimiento, ni las correcciones de las frases falsas, ni el planteamiento de los problemas.</li></ul>',
  simAviso:'Aquí solo se corrigen resultados. Los pasos, las correcciones y los planteamientos se miran en el cuaderno, así que esta nota es solo una orientación.'});
})();
