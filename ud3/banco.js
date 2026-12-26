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
const vetado=(tp,txt)=>EXS.has(h14(tp+'|'+norm(txt)));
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
function simAps(S){const A=[];S.secs.forEach(sec=>sec.items.forEach(it=>A.push({id:it.id,ej:sec.id,max:sec.pts/sec.items.length,pr:it.pr,k:it.k,it:it.it,ex:it.ex})));return A}

/* ============ SIMULACRO: 9 ejercicios del examen real, en tres niveles ============
   1 = Con ayudas · 2 = Tipo examen · 3 = Reto. El nivel viaja en el código: 10 cifras = la primera cifra es el nivel (1 o 3);
   9 cifras o menos = Tipo examen. Los valores de los exámenes reales del 16 y del 18/12 no salen nunca (EXK). */
const NVC=sd=>{const v=sd>=1e9?Math.floor(sd/1e9):2;return v===1||v===3?v:2};
const EXK=new Set(['pr|5|3|2','pr|4|3|2','pr|6|3|2','pr|3|2|2','sg|3|5','sg|2|6','sg|4|5','sg|3|6','sg|2|8','fn|3|5|3','fn|3|4|3','fn|4|5|3',
 'c1|3|5|2|3|2','c1|4|4|3|3|2','c1|5|7|2|4|2','c2|2|3|8|3','c2|3|2|7|3','c2|3|5|9|2','c3|2|5|4|6','c3|3|5|4|6','c3|3|4|5|7',
 'v|362|7','v|56|-4','v|584|7','v|73|-4','v|418|8','v|93|-6','v|7|-6','v|1|-7','v|6|-6','v|2|-7','v|7|-5','v|1|-6','v|45|-5','v|27|-5','v|38|-3','v|62|-3','v|84|-3','v|39|-3',
 'rx|30','rx|26','rx|40','rn|300','rn|265','rn|280','rc|59','rc|46','rc|31','rf|10|11','rf|11|12','rf|9|14','rv|7|5','rv|9|7','rv|8|6','hu|5|13','hu|7|16','hu|7|15',
 'ca|1|5|5|3|2|3','ca|1|6|6|7|3|7','ca|1|4|4|5|2|5','ca|i|5|6|2|5','cb|3|3|5|2|3|4|7|2','cb|5|5|3|2|1|4|5|2','cb|2|2|3|2|1|4|5|2','cb|i|2|4|3|3|5',
 'er1|3|2|4|5','er1|2|2|5|6','er1|5|2|3|4','er3|3','er3|9','er3|8']);
function rf(f){let r;for(let t=0;t<800;t++){r=f();if(r&&![].concat(r.key).some(k=>EXK.has(k)))return r.o}if(r)return r.o;throw new Error('sin candidato')}
const vk=(D,e)=>'v|'+String(D).replace(/0+$/,'')+'|'+e;
const frt2=(n,d)=>d===1?sg(n):sg(n)+'/'+d;
const mkQ=(n,d,txt,errs,pasos,noeq)=>{[n,d]=red(n,d);return{kind:d===1?'num':'frac',sol:d===1?n:[n,d],solTxt:frt2(n,d),txt,errs:(errs||[]).filter(x=>x.v!==undefined&&(d===1?x.v!==n:!(x.v[0]===n&&x.v[1]===d))),q:function(){return'<p>'+this.txt+'</p>'},pasos,noeq:noeq||'Revisa los pasos: potencias y raíces primero, luego multiplicaciones y divisiones, y al final sumas y restas.'}};
const mkN=(sol,txt,errs,pasos,unit)=>({kind:'num',sol,solTxt:mil(sol)+(unit?' '+unit:''),unit:unit||'',txt,errs:errs.filter(x=>x.v!==sol),q:function(){return'<p>'+this.txt+'</p>'},pasos});
const mkNC=(m,e,txt,pasos)=>({kind:'nc',sol:{m:m,e:e},solTxt:cm(m)+' · 10<sup>'+sg(e)+'</sup>',txt,errs:[],q:function(){return'<p>'+this.txt+'</p>'},pasos,noeq:'Un número en notación científica es «número entre 1 y 10 · 10 elevado a algo».'});
const mkP=(b,e,txt,errs,pasos)=>({kind:'pot',sol:[b,e],solTxt:b+'<sup>'+sg(e)+'</sup>',txt,errs:errs.filter(x=>x.e!==e),base:b,noeq:'Revisa la propiedad que toca: producto → se suman los exponentes, cociente → se restan, potencia de potencia → se multiplican.',q:function(){return'<p>'+this.txt+'</p>'},pasos});
const sup=(b,e)=>b+'<sup>'+sg(e)+'</sup>';
const dig=(g,n)=>{let D;do{D=g.ent(pw(10,n-1)+(n>1?1:0),pw(10,n)-1)}while(n>1&&D%10===0);return D};
const mstr=(D,dec)=>{const s=String(D);return dec?s[0]+','+s.slice(1):s};
const coprime=(a,b)=>gcd(a,b)===1;

/* 1 · Problema con producto de potencias */
const CTX=[{r:'Una empresa',lv:[['almacenes','almacén'],['estanterías','estantería'],['cajas','caja'],['bolsas','bolsa']],fin:'tornillos',cu:'Cuántos'},
 {r:'Un colegio',lv:[['edificios','edificio'],['plantas','planta'],['aulas','aula'],['mesas','mesa']],fin:'cuadernos',cu:'Cuántos'},
 {r:'Una fábrica',lv:[['naves','nave'],['líneas','línea'],['máquinas','máquina'],['cajas','caja']],fin:'tuercas',cu:'Cuántas'}];
function sec1(g,nv){return[rf(()=>{const b=nv===1?g.ent(2,4):nv===2?g.ent(3,6):g.ent(3,7),k=nv===1?2:nv===2?3:4,m=nv===3?g.pick([2,3]):2,c=g.pick(CTX),lv=c.lv;
  const P=[c.r+' tiene '+b+' '+lv[0][0]];for(let j=1;j<k;j++)P.push('cada '+lv[j-1][1]+(j===1?' tiene ':', ')+b+' '+lv[j][0]);
  const dis=nv===3?' '+g.pick(['Trabajan 12 personas en total.','Se fundó en 1998.','Abre seis días a la semana.']):'';
  const t=P.join('; ')+', y en cada '+lv[k-1][1]+' hay '+b+'<sup>'+m+'</sup> '+c.fin+'.'+dis+' ¿'+c.cu+' '+c.fin+' hay?';
  const v=pw(b,k+m);
  return{key:'pr|'+b+'|'+k+'|'+m,o:Object.assign(mkN(v,t,[{v:b*(k+m),m:'No es una suma ni un producto de números sueltos: son '+(k+m)+' factores iguales a '+b+', una potencia.'},{v:pw(b,k)*m,m:'Los '+m+' del exponente de la última cantidad también son factores '+b+': se suman los exponentes.'},{v:pw(b,k)+pw(b,m),m:'Se multiplican, no se suman: cada nivel multiplica por '+b+'.'}],
    PS([['Cada nivel multiplica por '+b+': '+k+' niveles y, en el último, '+sup(b,m)+'.',Array(k).fill(b).join(' · ')+' · '+sup(b,m)],['Misma base: se suman los exponentes y se calcula.',sup(b,k)+' · '+sup(b,m)+' = '+sup(b,k+m)+' = <b>'+mil(v)+'</b>']])),{})}})]}

/* 2 · Signo de una potencia */
function sec2(g,nv){const it=[];
  for(let i=0;i<2;i++){const odd=i===0;it.push(rf(()=>{let b,e;
    if(nv===1){b=g.ent(2,4);e=odd?3:g.pick([2,4])}else if(nv===2){b=g.ent(2,6);e=odd?g.pick([3,5]):g.pick([4,6])}else{b=g.ent(3,9);e=odd?g.pick([5,7]):g.pick([4,6])}
    if(pw(b,e)>150000)return null;
    return{key:'sg|'+b+'|'+e,o:bPot({b,e,tp:'potdef',sub:'sinParen',kind:'num',sol:-pw(b,e),solTxt:sg(-pw(b,e)),txt:'Calcula '+M+b+'<sup>'+e+'</sup>.'})}}))}
  it.push(rf(()=>{const L=nv===1?[[1,2],[1,3],[2,3]]:nv===2?[[2,3],[3,4],[2,5],[3,5],[4,5],[1,2],[5,6]]:[[2,3],[3,4],[5,6],[3,7],[4,7],[5,7],[2,9]];const q=g.pick(L),e=nv===3?g.pick([3,4,5]):3;
    const s=e%2?-1:1,N=s*pw(q[0],e),D=pw(q[1],e);
    return{key:'fn|'+q[0]+'|'+q[1]+'|'+e,o:mkQ(N,D,'Calcula ('+F(sg(-q[0]),q[1])+')<sup>'+e+'</sup>.',[{v:[-N,D],m:'Fíjate en el signo: la base es negativa y el exponente '+(e%2?'es impar, así que el resultado es negativo.':'es par, así que el resultado es positivo.')},{v:[N,q[1]],m:'El exponente afecta también al denominador.'}],
      PS([['Se eleva el numerador y el denominador al exponente.','('+F(sg(-q[0]),q[1])+')<sup>'+e+'</sup> = '+F('('+sg(-q[0])+')<sup>'+e+'</sup>',q[1]+'<sup>'+e+'</sup>')],['Signo: '+(e%2?'exponente impar, resultado negativo.':'exponente par, resultado positivo.'),'= <b>'+frH(red(N,D))+'</b>']]))}}));
  return it}

/* 3 · Una sola potencia */
function sec3(g,nv){return[
 rf(()=>{const R=nv===1?[[2,4],[2,4],[2,3],[2,2],[2,2]]:nv===2?[[2,6],[3,7],[2,3],[2,3],[2,2]]:[[2,9],[4,9],[3,6],[2,4],[2,3]];
   const b=g.ent(R[0][0],R[0][1]),a=g.ent(R[1][0],R[1][1]),c=g.ent(R[2][0],R[2][1]),d=g.ent(R[3][0],R[3][1]),e=g.ent(R[4][0],R[4][1]),x=a+c-d*e;
   if(x===0||x<-3||x>12)return null;
   return{key:'c1|'+b+'|'+a+'|'+c+'|'+d+'|'+e,o:mkP(b,x,'Escribe como una sola potencia: '+sup(b,a)+' · '+sup(b,c)+' : ('+sup(b,d)+')<sup>'+e+'</sup>.',[{b,e:a+c-(d+e),m:'En una potencia de potencia se <b>multiplican</b> los exponentes: '+d+' · '+e+' = '+d*e+'.'},{b,e:a+c-d,m:'Falta el exponente de fuera: ('+sup(b,d)+')<sup>'+e+'</sup> = '+sup(b,d*e)+'.'}],
     PS([['Producto de la misma base: se suman los exponentes.',sup(b,a)+' · '+sup(b,c)+' = '+sup(b,a+c)],['Potencia de potencia: se multiplican los exponentes.','('+sup(b,d)+')<sup>'+e+'</sup> = '+sup(b,d*e)],['Cociente: se restan los exponentes.',sup(b,a+c)+' : '+sup(b,d*e)+' = <b>'+sup(b,x)+'</b>']]))}}),
 rf(()=>{const R=nv===1?[[1,3],[4,6],[1,2]]:nv===2?[[2,5],[7,9],[2,4]]:[[3,7],[2,9],[3,7]];
   const b=g.ent(2,nv===1?4:nv===2?6:9),a=g.ent(R[0][0],R[0][1]),c=g.ent(R[1][0],R[1][1]),d=g.ent(R[2][0],R[2][1]),x=-a+c-d;
   if(x===0||x<-6||x>10)return null;
   return{key:'c2|'+b+'|'+a+'|'+c+'|'+d,o:mkP(b,x,'Escribe como una sola potencia: '+sup(b,-a)+' · '+sup(b,c)+' : '+sup(b,d)+'.',[{b,e:a+c-d,m:'El exponente '+sg(-a)+' se suma tal cual, con su signo.'},{b,e:-a+c+d,m:'En un cociente se restan los exponentes.'}],
     PS([['Producto de la misma base: se suman los exponentes.',sup(b,-a)+' · '+sup(b,c)+' = '+sup(b,c-a)],['Cociente: se restan los exponentes.',sup(b,c-a)+' : '+sup(b,d)+' = <b>'+sup(b,x)+'</b>']]))}}),
 rf(()=>{const L=nv===1?[[1,2],[2,3],[1,3]]:nv===2?[[2,5],[3,5],[3,4],[2,3],[4,5],[1,4]]:[[2,3],[3,4],[2,5],[3,5],[4,5],[5,6],[3,7]];const q=g.pick(L),a=g.ent(nv===1?2:nv===2?3:2,nv===3?4:5),k=nv===3?3:2,c=a+k;
   return{key:'c3|'+q[0]+'|'+q[1]+'|'+a+'|'+c,o:mkQ(pw(q[1],k),pw(q[0],k),'Calcula ('+F(q[0],q[1])+')<sup>'+a+'</sup> : ('+F(q[0],q[1])+')<sup>'+c+'</sup>.',[{v:[pw(q[0],k),pw(q[1],k)],m:'En el cociente se resta el exponente del dividendo menos el del divisor: sale exponente negativo, que invierte la fracción.'}],
     PS([['Misma base: se restan los exponentes.','('+F(q[0],q[1])+')<sup>'+a+'</sup> : ('+F(q[0],q[1])+')<sup>'+c+'</sup> = ('+F(q[0],q[1])+')<sup>'+sg(a-c)+'</sup>'],['Exponente negativo: se da la vuelta a la fracción.','= ('+F(q[1],q[0])+')<sup>'+k+'</sup> = <b>'+frH([pw(q[1],k),pw(q[0],k)])+'</b>']]))}})]}

/* 4 · Notación científica */
function sec4(g,nv){return[
 rf(()=>{const n=nv===1?2:nv===2?3:4,D=dig(g,n),k=nv===1?g.ent(4,6):nv===2?g.ent(6,9):g.ent(8,12),dec=n-1,m=mstr(D,dec),ent=String(D)+'0'.repeat(k-dec);
   return{key:vk(D,k),o:bNc({sub:'grande',tp:'nc',txt:'Escribe en notación científica '+mil(+ent)+'.',kind:'txt',check:{val:ent,m,k}})}}),
 rf(()=>{const n=nv===1?1:nv===2?2:3,D=dig(g,n),k2=nv===1?g.ent(3,4):nv===2?g.ent(4,6):g.ent(6,9),m=mstr(D,n-1),dd='0,'+'0'.repeat(k2-1)+D;
   return{key:vk(D,-k2),o:bNc({sub:'pequeno',tp:'nc',txt:'Escribe en notación científica '+dd+'.',kind:'txt',check:{dec:dd,m,k:-k2}})}}),
 rf(()=>{let A,x,txt,m,e;const menor=nv===3&&g.ent(0,1)===1;
   if(menor){A=dig(g,2);x=g.ent(2,8);txt='0,'+A+' · 10<sup>'+x+'</sup>';m=A/10;e=x-1}
   else{const n=nv===3?3:2;A=dig(g,n);x=nv===1?g.ent(-6,-3):nv===2?g.ent(-8,-3):g.pick([-9,-7,-5,5,7,9]);txt=mil(A)+' · 10<sup>'+sg(x)+'</sup>';m=A/pw(10,n-1);e=x+n-1}
   return{key:vk(A,e),o:mkNC(m,e,'Escribe correctamente en notación científica '+txt+'.',PS([['Delante tiene que haber un número entre 1 y 10: se mueve la coma y el exponente se ajusta.',txt+' = <b>'+cm(m)+' · 10<sup>'+sg(e)+'</sup></b>']]))}})]}

/* 5 · Medidas pequeñas con unidad */
/* nombres neutros: con exponentes al azar, un objeto real (glóbulo, virus…) saldría con un tamaño imposible */
const OBJ=['una partícula P','una partícula Q','una partícula R','una partícula S','una partícula T'];
function sec5(g,nv){return rf(()=>{const o=shuf(g,OBJ);let e1=-(nv===1?g.ent(4,6):g.ent(5,7)),e2=e1+g.pick([-1,1]);
  const dm=()=>nv===3?[g.ent(11,99),1]:[g.ent(1,9),0];let a=dm(),b=dm();
  if(nv===3&&e2<e1&&(b[0]/10)<=(a[0]/10))b=[Math.min(99,a[0]+g.ent(5,40)),1];
  if(EXK.has(vk(b[0],e2)))return null;
  const ms=x=>x[1]?mstr(x[0],1):String(x[0]),dec=(x,e)=>'0,'+'0'.repeat(-e-1)+String(x[0]);
  const v1=a[0]/pw(10,a[1])*pw(10,e1),v2=b[0]/pw(10,b[1])*pw(10,e2);if(Math.abs(v1-v2)<1e-18)return null;
  const mk=(x,e,obj)=>mkNC(x[0]/pw(10,x[1]),e,obj[0].toUpperCase()+obj.slice(1)+' mide '+dec(x,e)+' m. Escribe su medida en notación científica (en metros).',PS([['Se mueve la coma hasta tener un número entre 1 y 10 y se cuentan los lugares.',dec(x,e)+' m = <b>'+ms(x)+' · 10<sup>'+sg(e)+'</sup> m</b>']]));
  const p1=mk(a,e1,o[0]),p2=mk(b,e2,o[1]),sm=v1<v2?0:1,lab=['A) '+o[0],'B) '+o[1]];
  const c={kind:'opc',sol:sm,solTxt:lab[sm],ops:lab,opM:lab.map((_,j)=>j===sm?'':'Mira el exponente: cuanto más negativo, más pequeño; si el exponente es el mismo, se compara el número de delante.'),noeq:'Compara los exponentes.',errs:[],txt:'¿Cuál es más pequeño: '+o[0]+' o '+o[1]+'?',q:function(){return'<p>'+this.txt+'</p>'},pasos:PS([['Se comparan las dos medidas.',ms(a)+' · 10<sup>'+sg(e1)+'</sup> y '+ms(b)+' · 10<sup>'+sg(e2)+'</sup>'],['El más pequeño es:','<b>'+lab[sm]+'</b>']])};
  return{key:vk(a[0],e1),o:[p1,p2,c]}})}

/* 6 · Raíz cuadrada */
function sec6(g,nv){return[
 rf(()=>{const b=nv===1?g.ent(6,15):nv===2?g.ent(20,40):g.ent(41,70);return{key:'rx|'+b,o:bRaiz({tp:'raiz',sub:'exacta',txt:'Calcula √'+(b*b)+' (con las dos soluciones).',kind:'txt',sol:'±'+b,solTxt:'±'+b,check:{rad:b*b,r:b}})}}),
 rf(()=>{const b=nv===1?g.ent(6,10):nv===2?g.ent(12,20):g.ent(21,35),rest=g.ent(1,2*b),rad=b*b+rest;return{key:'rn|'+rad,o:bRaiz({tp:'raiz',sub:'entera',txt:'Calcula la raíz entera de '+rad+' y su resto.',kind:'txt',sol:b+' y resto '+rest,solTxt:'raíz '+b+', resto '+rest,check:{rad,r:b,rest}})}}),
 rf(()=>{const rad=nv===1?g.ent(20,60):nv===2?g.ent(30,120):g.ent(200,900);if(Number.isInteger(Math.sqrt(rad)))return null;const dec=Math.floor(Math.sqrt(rad)*10)/10;
   return{key:'rc|'+rad,o:bRaiz({tp:'raiz',sub:'aprox',txt:'Con la calculadora, calcula √'+rad+' con una cifra decimal, por defecto.',kind:'num',sol:dec,solTxt:cm(dec),check:{rad,dec}})}}),
 rf(()=>{const n=nv===1?g.ent(1,4):nv===2?g.ent(3,12):g.ent(5,14),d=nv===1?g.ent(2,5):nv===2?g.ent(4,13):g.ent(7,16);if(!coprime(n,d)||n===d)return null;
   return{key:'rf|'+n+'|'+d,o:bRaiz({tp:'raiz',sub:'fraccion',txt:'Calcula √('+F(n*n,d*d)+') (solución positiva).',kind:'frac',sol:[n,d],solTxt:frt2(n,d)})}})]}

/* 7 · Al revés */
function sec7(g,nv){return[
 rf(()=>{const R=nv===1?g.ent(3,6):nv===2?g.ent(5,12):g.ent(13,25),S=g.ent(1,2*R),v=R*R+S;
   return{key:'rv|'+R+'|'+S,o:mkN(v,'La raíz entera de un número es '+R+' y el resto es '+S+'. ¿Qué número es?',[{v:R*S,m:'El número es el cuadrado de la raíz entera más el resto.'},{v:R+S,m:'Hay que elevar la raíz al cuadrado antes de sumar el resto.'},{v:R*R,m:'Falta sumar el resto.'}],PS([['Deshacer la raíz: se eleva al cuadrado.',R+'<sup>2</sup> = '+R*R],['Se suma el resto.',R*R+' + '+S+' = <b>'+v+'</b>']]))}}),
 nv===3?rf(()=>{const R=g.ent(13,25);return{key:'rv|m|'+R,o:mkN((R+1)*(R+1)-1,'¿Cuál es el mayor número cuya raíz entera es '+R+'?',[{v:R*R+R,m:'El resto más grande es 2·'+R+' = '+2*R+', no '+R+'.'},{v:(R+1)*(R+1),m:'Ese número tiene raíz entera '+(R+1)+'. Tiene que quedarse una unidad por debajo.'}],PS([['El siguiente cuadrado es '+(R+1)+'<sup>2</sup>.',(R+1)+'<sup>2</sup> = '+(R+1)*(R+1)],['El mayor número con raíz entera '+R+' es el anterior.',(R+1)*(R+1)+' − 1 = <b>'+((R+1)*(R+1)-1)+'</b>']]))}}):
 rf(()=>{const N=nv===1?g.ent(2,8):g.ent(3,12),D=nv===1?g.ent(N+1,10):g.ent(N+1,16);if(!coprime(N,D))return null;
   return{key:'hu|'+N+'|'+D,o:mkN(N*N,'¿Qué número va en el hueco? √(<span class="fr"><span>□</span><span>'+D*D+'</span></span>) = '+F(N,D),[{v:N,m:'El hueco es lo que hay dentro de la raíz: el cuadrado de '+N+', no '+N+'.'},{v:N*D,m:'Se eleva al cuadrado solo el numerador: '+N+'<sup>2</sup>.'}],PS([['Deshacer la raíz: se eleva al cuadrado.','('+F(N,D)+')<sup>2</sup> = '+F(N+'<sup>2</sup>',D+'<sup>2</sup>')],['El numerador es el hueco.','= '+F(N*N,D*D)+' → hueco <b>'+N*N+'</b>']]))}})]}

/* 8 · Combinadas */
const rq=(g,L)=>g.pick(L);
function sec8(g,nv){return[
 rf(()=>{if(nv===1){const p=g.ent(2,6),n=g.ent(3,8),c=g.ent(2,3),e1=g.pick([5,3]),e2=3===e1?2:3,v=p*n+pw(-c,e1-e2);
     return{key:'ca|i|'+p+'|'+n+'|'+c+'|'+e1,o:mkN(v,'Calcula '+p+' · √'+n*n+' + (−'+c+')<sup>'+e1+'</sup> : (−'+c+')<sup>'+e2+'</sup> (raíz positiva).',[{v:p*n-pw(c,e1-e2)},{v:p*n+pw(c,e1-e2)}],PS([['Raíz y potencias primero.',p+' · '+n+' + (−'+c+')<sup>'+(e1-e2)+'</sup>'],['Producto y suma.',p*n+' '+sg(pw(-c,e1-e2))+' = <b>'+sg(v)+'</b>']]))}}
   const Pq=nv===2?[[1,5],[1,6],[1,4],[1,3],[2,5],[1,2]]:[[2,5],[3,4],[2,3],[3,5]];let a,b,c,d;const p=rq(g,Pq);
   a=g.ent(2,nv===2?8:9);b=g.ent(2,9);c=g.ent(1,4);d=g.ent(c+1,7);if(!coprime(a,b)||!coprime(c,d))return null;
   if(nv===2){const v=[p[0]*a,p[1]*b],w=[-c,d],r=red(v[0]*d-c*v[1],v[1]*d);
     return{key:'ca|'+p[0]+'|'+p[1]+'|'+a+'|'+b+'|'+c+'|'+d,o:mkQ(r[0],r[1],'Calcula '+F(p[0],p[1])+' · √('+F(a*a,b*b)+') + ('+F(sg(-c),d)+')<sup>3</sup> : ('+F(sg(-c),d)+')<sup>2</sup> (raíz positiva).',[],PS([['Raíz y potencias primero: el cociente de potencias resta los exponentes.','√('+F(a*a,b*b)+') = '+F(a,b)+' · ('+F(sg(-c),d)+')<sup>3</sup> : ('+F(sg(-c),d)+')<sup>2</sup> = ('+F(sg(-c),d)+')<sup>1</sup>'],['Producto y suma de fracciones.',F(p[0],p[1])+' · '+F(a,b)+' + ('+F(sg(-c),d)+') = <b>'+frH(r)+'</b>']]))}}
   const t1=red(p[0]*p[0]*a,p[1]*p[1]*b),t2=[c*c,d*d],r=red(t1[0]*t2[1]-t2[0]*t1[1],t1[1]*t2[1]);if(r[1]>200)return null;
   return{key:'ca|'+p[0]+'|'+p[1]+'|'+a+'|'+b,o:mkQ(r[0],r[1],'Calcula ('+F(p[0],p[1])+')<sup>2</sup> · √('+F(a*a,b*b)+') − ('+F(sg(-c),d)+')<sup>4</sup> : ('+F(sg(-c),d)+')<sup>2</sup> (raíz positiva).',[],PS([['Raíz y potencias primero.','('+F(p[0],p[1])+')<sup>2</sup> = '+F(p[0]*p[0],p[1]*p[1])+'; √ = '+F(a,b)+'; ('+F(sg(-c),d)+')<sup>4</sup> : ('+F(sg(-c),d)+')<sup>2</sup> = ('+F(sg(-c),d)+')<sup>2</sup> = '+F(c*c,d*d)],['Producto y resta.',F(t1[0],t1[1])+' − '+F(c*c,d*d)+' = <b>'+frH(r)+'</b>']]))}}),
 rf(()=>{if(nv===1){const b0=g.ent(2,4),r=g.ent(3,6),t=g.ent(1,3),B=(r-1)*t,n=g.ent(2,4),m=g.ent(1,5),k=m+n*n-B;if(k<=0||k>9)return null;const v=pw(b0,3)-t;
     return{key:'cb|i|'+b0+'|'+r+'|'+t+'|'+n+'|'+m,o:mkN(v,'Calcula '+b0+'<sup>3</sup> − ['+m+' + '+n+'<sup>2</sup> − '+k+'] : (√'+r*r+' − 1).',[{v:pw(b0,3)-B},{v:pw(b0,3)-(B/(r*r)-1)}],PS([['Dentro del corchete: potencia, suma y resta. En el paréntesis, la raíz.','['+m+' + '+n*n+' − '+k+'] = '+B+'; (√'+r*r+' − 1) = '+(r-1)],['Se divide y se resta.',pw(b0,3)+' − '+B+' : '+(r-1)+' = <b>'+v+'</b>']]))}}
   const b0=g.ent(2,nv===2?5:6),m=g.ent(2,5),q=g.pick(nv===2?[[3,2],[5,2],[1,2],[3,3]]:[[3,2],[5,2],[2,3],[4,3],[7,2]]),f=g.pick(nv===2?[[1,4],[3,4],[1,2]]:[[1,4],[3,4],[1,3],[2,5]]),xy=g.pick(nv===2?[[7,2],[5,2],[9,2],[4,3],[5,3]]:[[7,2],[5,2],[9,2],[7,3],[8,3],[11,4]]);
   if(!coprime(q[0],q[1])||!coprime(xy[0],xy[1]))return null;
   const cu=[pw(q[0],3),pw(q[1],3)];let S=red(m*cu[1]+cu[0],cu[1]);S=red(S[0]*f[1]+f[0]*S[1],S[1]*f[1]);const den=red(xy[0]-xy[1],xy[1]);if(den[0]===0)return null;
   const T=red(S[0]*den[1],S[1]*den[0]),r=red(b0*b0*T[1]-T[0],T[1]);if(r[1]>60||Math.abs(r[0])>500)return null;
   return{key:'cb|'+b0+'|'+m+'|'+q[0]+'|'+q[1]+'|'+f[0]+'|'+f[1]+'|'+xy[0]+'|'+xy[1],o:mkQ(r[0],r[1],'Calcula '+b0+'<sup>2</sup> − ['+m+' + ('+F(q[0],q[1])+')<sup>3</sup> + '+F(f[0],f[1])+'] : (√('+F(xy[0]*xy[0],xy[1]*xy[1])+') − 1) (raíz positiva).',[],
     PS([['Potencias y raíz primero.',b0+'<sup>2</sup> = '+b0*b0+'; ('+F(q[0],q[1])+')<sup>3</sup> = '+F(cu[0],cu[1])+'; √ = '+F(xy[0],xy[1])],['Corchete y paréntesis.','['+frH(S)+'] : ('+frH(den)+')'],['Se divide y se resta.',b0*b0+' − '+frH(T)+' = <b>'+frH(r)+'</b>']]))}})]}

/* 9 · Encuentra el error */
function sec9(g,nv){return[
 rf(()=>{const b=g.ent(2,nv===3?6:5),p=nv===1?2:g.pick([2,3]),q=nv===1?3:g.pick([3,4]),r=nv===1?4:g.ent(4,6+(nv===3?2:0)),x=p*q-r;if(x<1)return null;const w=p+q-r;
   return{key:'er1|'+b+'|'+p+'|'+q+'|'+r,o:mkN(pw(b,x),'Nerea ha escrito: ('+sup(b,p)+')<sup>'+q+'</sup> : '+sup(b,r)+' = '+sup(b,p+q)+' : '+sup(b,r)+' = '+sup(b,w)+'. Hay un error. ¿Cuál es el resultado correcto (el valor)?',[{v:pw(b,w),m:'Ese es el resultado de Nerea: el error está en la potencia de una potencia.'}],PS([['En una potencia de potencia se multiplican los exponentes, no se suman.','('+sup(b,p)+')<sup>'+q+'</sup> = '+sup(b,p*q)],['Cociente: se restan los exponentes y se calcula.',sup(b,p*q)+' : '+sup(b,r)+' = '+sup(b,x)+' = <b>'+pw(b,x)+'</b>']]))}}),
 rf(()=>{const n=nv===1?1:nv===2?2:3,D=dig(g,n),k=nv===1?g.ent(2,3):nv===2?g.ent(2,4):g.ent(3,6),dd='0,'+'0'.repeat(k-1)+D,wrong=k-1,m=D/pw(10,n-1);
   return{key:vk(D,-k),o:mkNC(m,-k,'Lucas ha escrito: '+dd+' = '+cm(m)+' · 10<sup>'+sg(-wrong)+'</sup>. Hay un error. Escribe la notación científica correcta.',PS([['Se cuentan los lugares que salta la coma hasta dejar una cifra delante: '+k+', no '+wrong+'.',dd+' = <b>'+cm(m)+' · 10<sup>'+sg(-k)+'</sup></b>']]))}}),
 rf(()=>{const b=nv===1?g.ent(2,5):nv===2?g.ent(3,9):g.ent(2,6),B=nv<3?String(b):'('+M+b+')',
   t1='Calcula '+(nv<3?sup(b,-2):'('+M+b+')<sup>'+M+'2</sup>')+'.',t2='Calcula '+(nv<3?M+sup(b,2):M+b+'<sup>'+M+'2</sup>')+'.';
   const A1=mkQ(1,b*b,t1,nv<3?[{v:[-1,b*b],m:'El exponente negativo invierte la base; no cambia el signo.'},{v:-b*b,m:'El exponente negativo no da un número negativo: da una fracción.'}]:[{v:[-1,b*b],m:'El exponente es par: el signo de la base desaparece.'}],PS([['Exponente negativo: se invierte la base.',B+'<sup>'+M+'2</sup> = '+F('1',B+'<sup>2</sup>')],['Se calcula.','= <b>'+frH([1,b*b])+'</b>']]));
   const A2=nv<3?mkN(-b*b,t2,[{v:b*b,m:'Sin paréntesis, el signo menos no se eleva: −'+b+'² = −('+b+'·'+b+').'}],PS([['El exponente solo afecta al '+b+'; el signo menos se queda.',M+sup(b,2)+' = '+M+'('+b+' · '+b+') = <b>'+sg(-b*b)+'</b>']])):
     mkQ(-1,b*b,t2,[{v:[1,b*b],m:'El signo menos de delante no se eleva: −'+b+'⁻² es negativo.'}],PS([['El menos de delante se queda; el exponente solo afecta al '+b+'.',M+sup(b,-2)+' = '+M+F('1',b+'<sup>2</sup>')+' = <b>'+frH([-1,b*b])+'</b>']]));
   return{key:'er3|'+b,o:[A1,A2]}})]}

/* ---- Esqueleto y reparto de puntos (peso de cada criterio en el examen real, sobre 10) ---- */
const PIST={1:['Cada nivel multiplica por el mismo número. Agrúpalo todo en una sola potencia (se suman los exponentes) y calcula.'],
 2:['Sin paréntesis, el signo menos se queda y solo se eleva el número. Calcula la potencia y pon el signo.','Sin paréntesis, el signo menos se queda y solo se eleva el número. Calcula la potencia y pon el signo.','Eleva el numerador y el denominador. El signo depende de si el exponente es par o impar.'],
 3:['Producto: se suman los exponentes. Potencia de potencia: se multiplican. Cociente: se restan.','Producto: se suman los exponentes. Cociente: se restan (primero menos segundo).','Misma base: se restan los exponentes y el exponente negativo invierte la fracción.'],
 4:['Pon la coma detrás de la primera cifra y cuenta los lugares que se mueve.','Mueve la coma a la derecha hasta una sola cifra distinta de 0 delante: el exponente es negativo.','Delante del 10 tiene que haber un número entre 1 y 10. Mueve la coma y ajusta el exponente.'],
 5:['Mueve la coma a la derecha hasta una sola cifra distinta de 0 delante; el exponente es negativo.','Mueve la coma a la derecha hasta una sola cifra distinta de 0 delante; el exponente es negativo.','Compara primero los exponentes: cuanto más negativo, más pequeño.'],
 6:['Busca un número que, elevado al cuadrado, dé el de la raíz. Hay dos soluciones.','Busca el mayor número cuyo cuadrado no se pasa de él. El resto es lo que sobra.','Con la calculadora, y corta las cifras que sobran sin redondear.','La raíz de una fracción es la raíz del numerador entre la raíz del denominador.'],
 7:['Deshacer la raíz es elevar al cuadrado: raíz² + resto = número.','Deshacer la raíz es elevar al cuadrado. El hueco es lo que va dentro de la raíz.'],
 8:['Primero potencias y raíces, luego multiplicaciones y divisiones, y al final sumas y restas. Una operación por línea en el cuaderno.','Resuelve primero lo de dentro del corchete y del paréntesis. Después, la división y la resta.'],
 9:['Fíjate en qué regla se ha aplicado mal y vuelve a hacerlo bien.','Cuenta cuántos lugares salta la coma hasta dejar una cifra delante.','Exponente negativo: se invierte la base. No cambia el signo.','Sin paréntesis, el signo menos se queda y solo se eleva el número.']};
const ESTR=[
 {id:1,k:'s1',t:'Problema con potencias',pts:2.67,tp:'prob-crec',nota:'Escribe en el cuaderno los datos, la operación como una sola potencia y la frase de respuesta. Aquí solo se corrige el resultado.'},
 {id:2,k:'s2',t:'Signo de una potencia',pts:.73,tp:'pot-signo',nota:'Calcula. Escribe primero el valor sin signo y después el signo y por qué (en el cuaderno).'},
 {id:3,k:'s3',t:'Una sola potencia',pts:1.1,tp:'prop',nota:'Escribe cada paso en el cuaderno con las operaciones de los exponentes. Aquí solo se corrige el resultado.'},
 {id:4,k:'s4',t:'Notación científica',pts:.73,tp:'nc',nota:'Escribe en el cuaderno cuántos lugares salta la coma.'},
 {id:5,k:'s5',t:'Medidas pequeñas',pts:.89,tp:'nc'},
 {id:6,k:'s6',t:'Raíz cuadrada',pts:.98,nota:'Escribe la comprobación en el cuaderno.'},
 {id:7,k:'s7',t:'Al revés',pts:.67,tp:'raiz-resto'},
 {id:8,k:'s8',t:'Operaciones combinadas',pts:1.34,tp:'comb',nota:'Escribe una operación en cada línea, en orden, en el cuaderno.'},
 {id:9,k:'s9',t:'Encuentra el error',pts:.89,nota:'Explica el error en el cuaderno. Aquí solo se corrige el resultado correcto.'}];
const PRS={1:['prob-crec'],2:['pot-signo','pot-signo','pot-frac'],3:['prop','prop','prop'],4:['nc','nc','nc'],5:['nc','nc','nc'],6:['raiz-exacta','raiz-resto','raiz-aprox','raiz-frac'],7:['raiz-resto','raiz-frac'],8:['comb','comb'],9:['prop','nc','pot-neg','pot-signo']};
const kOf=ex=>ex.kind==='frac'?'frac':ex.kind==='num'?'num':'x';
const GS={s1:sec1,s2:sec2,s3:sec3,s4:sec4,s5:sec5,s6:sec6,s7:sec7,s8:sec8,s9:sec9};
function simGen(sd){const nv=NVC(sd),g=U.mk((Math.imul(sd>>>0,2654435761)^0x9E3779B9)>>>0,{wide:true}),secs=[];
  ESTR.forEach(s=>{let L=GS[s.k](g,nv);
    L=[].concat.apply([],L.map(x=>Array.isArray(x)?x:[x]));
    const its=L.map((ex,i)=>{const o={id:s.id+'abcdefgh'[i],k:kOf(ex),enun:ex.txt,ex:ex,pr:(PRS[s.id]||[s.tp])[i]};if(nv===1)o.pista=(PIST[s.id]||[])[i];return o});
    secs.push({id:s.id,n:s.id,t:s.t,pts:s.pts,nota:s.nota,items:its})});
  return{secs:secs,seed:sd,niv:nv}}

H.simulacro({simGen:simGen,simAps:simAps,simEstructura:ESTR,simTot:ESTR.reduce((s,x)=>s+x.pts,0),
  simTitulo:'Simulacro · UD3 Potencias y raíz cuadrada',
  simCorto:'<b>Simulacro de 45 minutos</b> con los 9 ejercicios del examen de la unidad. Cada vez salen números distintos. Eliges nivel: Con ayudas, Tipo examen o Reto.',
  simNiveles:{1:{nom:'Con ayudas',desc:'Pistas 💡 en cada ejercicio y números más sencillos. No da nota.'},2:{nom:'Tipo examen',desc:'Los 9 ejercicios del examen real, con nota sobre 10. Es el nivel del examen.'},3:{nom:'Reto',desc:'Más difícil que el examen a propósito: números más grandes, signos y datos trampa.'},
   aviso:'El examen real será como Tipo examen.',sube:'Vas bien: ya puedes probar el nivel Tipo examen, sin pistas.',repite:'Repite el simulacro fijándote en tus fallos.',practica:'Practica por tipo los ejercicios en rojo y vuelve a intentarlo.',
   aReto:'Buen resultado. ¿Quieres probar el Reto? Es más difícil que el examen a propósito.',avisoReto:'Más difícil que el examen a propósito: no compares esta nota con la del examen, úsala para ver qué te falta.',sinNota:'Con ayudas no da nota: sirve para practicar con apoyo.'},
  simDesc:'Un simulacro con los 9 ejercicios del examen de la unidad: 45 minutos.',
  simIntro:'<ul class="uso"><li>Hazlo en el cuaderno o en un folio, <b>sin apuntes</b>. Puedes usar calculadora.</li><li>Cuando termines, o se acabe el tiempo, pulsa «He terminado» y escribe tus resultados.</li><li>Solo cuenta el resultado: bien o mal. Una fracción bien calculada pero <b>sin simplificar</b> vale el 75 % de ese apartado.</li><li>El reloj sigue en marcha aunque cambies de pantalla. Al llegar a 0 te avisa, pero puedes seguir: se anota el tiempo extra.</li><li>La nota es orientativa: el examen real puntúa también el procedimiento y las explicaciones, que aquí no se corrigen.</li></ul>',
  simAviso:'Aquí solo se corrigen resultados. Los pasos, las explicaciones y los planteamientos se miran en el cuaderno, y en el examen real también puntúan, así que esta nota es solo una orientación.'});
})();
