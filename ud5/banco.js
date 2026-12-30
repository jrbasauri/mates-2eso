/* UD5 Mt · banco.js: práctica por tipo de la unidad, con números nuevos cada vez, y al final el simulacro con tres niveles. */
(function(){'use strict';
const H=window.UDH,A=H.A;
const m=t=>U5.m(t);
const ent=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=L=>L[ent(0,L.length-1)];
const shuf=L=>{L=L.slice();for(let i=L.length-1;i>0;i--){const j=ent(0,i),t=L[i];L[i]=L[j];L[j]=t}return L};
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a};
const nz=(a,b)=>{let v;do{v=ent(a,b)}while(!v);return v};
const sg=v=>String(v).replace('-','−');
const fr=(n,d)=>{if(d<0){n=-n;d=-d}const g=gcd(n,d)||1;n/=g;d/=g;return d===1?String(n):n+'/'+d};
/* nivel del simulacro: 1 Con ayudas, 2 Tipo examen (también la práctica), 3 Reto */
let NV=2;const N3=(f,n,r)=>NV===1?f:NV===3?r:n;

/* ---------- texto de expresiones: términos [coeficiente, 'x' | 'x^2' | ''] ---------- */
const T=L=>L.filter(t=>t[0]).map((t,i)=>{const c=t[0],l=t[1]||'',a=Math.abs(c);return(c<0?'-':i?'+':'')+(a===1&&l?'':a)+l}).join('')||'0';
const lin=(a,b)=>T([[a,'x'],[b,'']]);
const cuad=(a,b,c)=>T([[a,'x^2'],[b,'x'],[c,'']]);
const par=(b,v)=>(v||'x')+(b<0?'-':'+')+Math.abs(b);
const fuera=a=>a===1?'':a===-1?'-':String(a);
const mas=(t)=>/^-/.test(t)?t:'+'+t;

/* ---------- montaje ---------- */
const p=h=>'<p>'+h+'</p>';
const eqp=t=>'<p class="xl">'+m(t)+'</p>';
/* pasos: [etiqueta, ecuación en texto (o html si empieza por «<»)] */
const PS=L=>L.filter((x,i)=>!i||!x[1]||x[1]!==L[i-1][1]).map(x=>(x[0]?'<span class="muted">'+x[0]+(x[1]?':':'.')+'</span> ':'')+(x[1]?(x[1][0]==='<'?x[1]:m(x[1])):''));
function EN(sol,L){const r=[];L.forEach(([v,msg])=>{if(Number.isFinite(v)&&v!==sol&&!r.some(x=>x.v===v))r.push({v,m:msg})});return r}
const num=(q,sol,errs,pasos,dat)=>({kind:'num',sol,solTxt:sg(sol),errs:EN(sol,errs),q:()=>q,pasos:PS(pasos),dat});
/* L = [[texto, es la correcta, mensaje si se elige], …]; se barajan salvo que fijo */
function opc(q,L,pasos,dat,fijo){const O=fijo?L:shuf(L),sol=O.findIndex(o=>o[1]);
  return{kind:'opc',sol,ops:O.map(o=>o[0]),opM:O.map(o=>o[1]?'':o[2]),solTxt:O[sol][0],errs:[],noeq:'Vuelve a mirarlo.',q:()=>q,pasos:PS(pasos),dat}}
const txtSols=S=>S.length?S.map(v=>'x = '+sg(v)).join(' y '):'ninguna solución';
/* sol = lista de textos; errs = [[lista, mensaje]] */
function sols(q,sol,errs,pasos,dat){const eq=(a,b)=>a.length===b.length&&a.every(x=>b.includes(x)),E=[];
  errs.forEach(([v,msg])=>{v=[...new Set(v)];if(!eq(v,sol)&&!E.some(e=>eq(e.v,v)))E.push({v,m:msg})});
  return{kind:'sols',sol,solTxt:txtSols(sol),errs:E,noeq:'Sustituye tu respuesta en la ecuación y compruébalo.',q:()=>q,pasos:PS(pasos),dat}}
/* sol: una ecuación, o varias si el alumno elige qué es la x (la primera es la que se enseña) */
const ecu=(q,sol,pasos,dat)=>({kind:'ecu',sol,solTxt:m([].concat(sol)[0]),errs:[],q:()=>q,pasos:PS(pasos),dat});
const escribe=(q,solTxt,modelo,checks,dat)=>({kind:'escribe',sol:'',solTxt,errs:[],modelo,checks,q:()=>q,pasos:[],dat});

/* ---------- mensajes de los errores típicos ---------- */
const E_OP='Has hecho la misma operación que había, no la contraria.';
const E_SIGNO='Al pasar un término al otro miembro cambia de signo.';
const E_SIGX='Un término con x ha cambiado de miembro sin cambiar de signo.';
const E_PAR='El número de fuera multiplica a todos los términos del paréntesis, no solo al primero.';
const E_MENOS='El menos de delante del paréntesis cambia el signo de todos sus términos.';
const E_DEN='Has quitado los denominadores sin multiplicar todos los términos.';
const E_RAYA='La raya de fracción funciona como un paréntesis: el menos afecta a todo el numerador.';
const E_DOS='Falta una solución: x² tiene la positiva y la negativa.';
const E_COMUN='Falta la solución x = 0: no se puede dividir entre x.';
const E_FAC='Cada factor se iguala a cero: la solución es el número que lo anula, con su signo.';

const G={};

G.clasif=()=>{const a=ent(2,7),b=nz(-8,8),id=Math.random()<.5;let ec,por;
  if(id){if(Math.random()<.5){ec=a+'('+par(b)+') = '+lin(a,a*b);por=[['quito el paréntesis',lin(a,a*b)+' = '+lin(a,a*b)]]}
    else{let c;do{c=ent(2,9)}while(c===a);ec=T([[a,'x'],[b,''],[-c,'x']])+' = '+lin(a-c,b);por=[['reduzco',lin(a-c,b)+' = '+lin(a-c,b)]]}}
  else if(Math.random()<.5){ec=a+'('+par(b)+') = '+lin(a,b);por=[['quito el paréntesis',lin(a,a*b)+' = '+lin(a,b)]]}
  else{let c,d;do{c=ent(2,9);d=nz(-9,9)}while(c===a);ec=lin(a,b)+' = '+lin(c,d);por=[['los dos miembros son distintos','']]}
  const M='Reduce cada miembro y compara: ';
  return opc(p('¿Es una identidad o una ecuación?')+eqp(ec),
    [['Identidad',id,M+'no queda la misma expresión en los dos lados.'],['Ecuación',!id,M+'queda la misma expresión en los dos lados.']],por,{ec},true)};

G.grado=()=>{const a=nz(-6,6),b=nz(-9,9),k=ent(0,3);let ec,sol,paso,mal;
  if(k===0){ec='x('+par(a)+') = '+T([[1,'x^2'],[b,'']]);sol=1;mal=2;paso=[['quito el paréntesis',cuad(1,a,0)+' = '+T([[1,'x^2'],[b,'']])],['los x² se anulan',T([[a,'x']])+' = '+b]]}
  else if(k===1){let c;do{c=nz(-6,6)}while(c===-a);ec='('+par(a)+')('+par(c)+') = 0';sol=2;mal=1;paso=[['quito los paréntesis',cuad(1,a+c,a*c)+' = 0']]}
  else if(k===2){let c,d;do{c=nz(-7,7);d=nz(-7,7)}while(c===Math.abs(a)||c===a);ec=lin(a,b)+' = '+lin(c,d);sol=1;mal=0;paso=[['la x solo está elevada a 1','']]}
  else{ec='x^2('+par(a)+') = '+T([[1,'x^3'],[nz(-6,6),'x'],[b,'']]);sol=2;mal=3;paso=[['quito el paréntesis y los x³ se anulan','']]}
  return num(p('¿De qué grado es esta ecuación? Escribe el número.')+eqp(ec),sol,[[mal,k===2?'Es el exponente de la x, no la cantidad de términos.':'Primero opera y reduce; después mira el exponente mayor.']],paso,{ec})};

G.comprueba=(sub,neg)=>{let s,ec,izq,der;const seg=sub==='seg'||(!sub&&Math.random()<.5);
  if(seg){const b=nz(-5,5);s=neg?-ent(2,6):NV===1?ent(2,6):nz(-6,6);const c=s*s+b*s;ec=cuad(1,b,0)+' = '+c;izq=v=>v*v+b*v;der=()=>c}
  else{const a=ent(2,6),b=nz(-6,6),d=ent(1,a-1),c=nz(-9,9);s=NV===1?ent(2,8):nz(-8,8);const e=a*(s-b)+c-d*s;ec=fuera(a)+'('+par(-b)+')'+mas(String(c))+' = '+lin(d,e);izq=v=>a*(v-b)+c;der=v=>d*v+e}
  const si=Math.random()<.5;let v=s;
  if(!si){const L=[-s,s+1,s-1].filter(x=>izq(x)!==der(x)&&(NV!==1||x>0));v=L.length?L[0]:s+1;if(neg&&v>0)v=s-1}
  const vi=izq(v),vd=der(v),ok=vi===vd,msg='Sustituye x por '+sg(v)+', entre paréntesis: el primer miembro vale '+sg(vi)+' y el segundo, '+sg(vd)+'.';
  return opc(p('¿Es x = '+sg(v)+' solución de esta ecuación?')+eqp(ec),[['Sí',ok,msg],['No',!ok,msg]],
    [['primer miembro','<span>'+sg(vi)+'</span>'],['segundo miembro','<span>'+sg(vd)+'</span>']],{ec,v},true)};

G.unpaso=()=>{const k=ent(0,3),s=nz(-12,12);let a,b,ec,errs,pas;
  if(k===0){a=nz(2,12);b=s+a;ec='x+'+a+' = '+b;errs=[[b+a,E_OP]];pas=[['− '+a+' en los dos','x = '+b+'-'+a],['','x = '+s]]}
  else if(k===1){a=ent(2,12);b=s-a;ec='x-'+a+' = '+b;errs=[[b-a,E_OP]];pas=[['+ '+a+' en los dos','x = '+b+'+'+a],['','x = '+s]]}
  else if(k===2){a=pick([-1,1])*ent(2,9);b=a*s;ec=a+'x = '+b;errs=[[b-a,'La x está multiplicada: se deshace dividiendo, no restando.'],[-s,'Revisa el signo: se divide entre el número con su signo.'],[b*a,E_OP]];pas=[[': '+(a<0?'('+sg(a)+')':a)+' en los dos','x = '+fr(b,a)]]}
  else{a=ent(2,9);const q=nz(-9,9);ec='x/'+a+' = '+q;return num(p('Resuelve:')+eqp(ec),q*a,[[q/a,E_OP],[q+a,'La x está dividida: se deshace multiplicando.'],[q-a,'La x está dividida: se deshace multiplicando.']],[['· '+a+' en los dos','x = '+(q*a)]],{ec})}
  return num(p('Resuelve:')+eqp(ec),s,errs,pas,{ec})};

/* ax+b = cx+d con solución entera s */
function datosDos(){let a,b,c,d,s,i=0;do{s=N3(ent(1,6),nz(-10,10),-ent(1,12));a=nz(N3(3,-9,-12),N3(9,9,12));c=nz(N3(1,-9,-12),N3(6,9,12));b=nz(N3(-9,-20,-30),N3(9,20,30));d=b+(a-c)*s}while((a===c||Math.abs(d)>40||!d||(NV===1&&a<=c))&&++i<500);return{a,b,c,d,s}}
G.dosmiembros=()=>{const{a,b,c,d,s}=datosDos(),otro=Math.random()<.25?nz(-6,6):0;
  const ec=(otro?T([[a,'x'],[b-otro,''],[otro,'']]):lin(a,b))+' = '+lin(c,d);
  const P=[];if(otro)P.push(['reduzco',lin(a,b)+' = '+lin(c,d)]);
  P.push(['x a un lado, números al otro',T([[a,'x'],[-c,'x']])+' = '+T([[d,''],[-b,'']])],['reduzco',lin(a-c,0)+' = '+(d-b)],['divido entre '+sg(a-c),'x = '+s]);
  return num(p('Resuelve:')+eqp(ec),s,[[(d-b)/(a+c),E_SIGX],[(d+b)/(a-c),E_SIGNO],[b-d===0?NaN:(b-d)/(a-c),'Revisa el orden de la resta: lo que cambia de miembro cambia de signo.'],[(d-b)-(a-c),'La x está multiplicada: se deshace dividiendo.']],P,{ec})};

G.parentesis=sub=>{const dos=sub==='dos'||NV!==1;let a,b,c,d,e,f,s,i=0;
  do{s=N3(ent(1,6),nz(-9,9),-ent(1,9));a=ent(2,N3(4,6,8));b=nz(N3(1,-7,-9),N3(6,7,9));c=dos?ent(1,N3(2,4,6)):0;d=nz(N3(1,-7,-9),N3(6,7,9));f=nz(-6,6);if(NV===1){c=0;d=0}e=a*(s+b)-(c*s+(dos?d:0))-f*s}
  while((a-c-f===0||Math.abs(e)>40||!e||(NV===3&&!c))&&++i<900);
  const q=dos&&c?'-('+lin(c,d)+')':(NV===1?'':mas(String(-d))),dd=dos&&c?d:(NV===1?0:d);if(!(dos&&c))e=a*(s+b)-dd-f*s;
  const ec=a+'('+par(b)+')'+q+' = '+lin(f,e),cc=dos&&c?c:0;
  const izq=lin(a-cc,a*b-dd);
  const P=[['quito el paréntesis',T([[a,'x'],[a*b,''],[-cc,'x'],[-dd,'']])+' = '+lin(f,e)],['reduzco',izq+' = '+lin(f,e)],['x a un lado, números al otro',T([[a-cc,'x'],[-f,'x']])+' = '+T([[e,''],[-(a*b-dd),'']])],['reduzco y despejo','x = '+s]];
  const r=(k,n)=>(n)/(k);
  return num(p('Resuelve:')+eqp(ec),s,[[r(a-cc-f,e-b+dd),E_PAR],[cc?r(a-cc-f,e-a*b-d):NaN,E_MENOS],[r(a-cc+f,e-a*b+dd),E_SIGX]],P,{ec})};

const PARES={1:[[2,4],[3,6]],2:[[2,3],[2,4],[3,6],[4,6],[2,5]],3:[[4,6],[2,5]]};
G.denominadores=sub=>{if(sub==='uno'||(!sub&&Math.random()<1/3)){
    let a,b,n,c,d,s,i=0;do{n=ent(2,6);s=N3(ent(1,6),nz(-9,9),-ent(1,9));c=nz(1,5);a=nz(N3(1,1,-7),7);d=nz(-9,9);b=n*(c*s+d)-a*s}while((a===n*c||d===b||Math.abs(b)>30||!b)&&++i<900);
    const ec='('+lin(a,b)+')/'+n+' = '+lin(c,d);
    return num(p('Resuelve:')+eqp(ec),s,[[(d-b)/(a-c),E_DEN]],[['· '+n+' en los dos',lin(a,b)+' = '+n+'('+lin(c,d)+')'],['quito el paréntesis',lin(a,b)+' = '+lin(n*c,n*d)],['junto y reduzco',lin(a-n*c,0)+' = '+(n*d-b)],['despejo','x = '+s]],{ec})}
  let a,b,M,N,k,s,menos,L,i=0;
  do{const P=pick(PARES[NV]);M=P[0];N=P[1];L=M*N/gcd(M,N);menos=NV===3||Math.random()<2/3;s=N3(ent(1,6),nz(-12,12),-ent(1,12));a=nz(-7,7);b=nz(-7,7);const v=(s+a)/M+(menos?-1:1)*(s+b)/N;k=v}
  while((!Number.isInteger(k)||!k||Math.abs(k)>12||(menos?L/M-L/N:L/M+L/N)===0)&&++i<3000);
  const u=L/M,w=L/N,sig=menos?-1:1,ec='('+par(a)+')/'+M+(menos?'-':'+')+'('+par(b)+')/'+N+' = '+k;
  const cx=u+sig*w,ci=u*a+sig*w*b;
  const P=[['· '+L+' en los dos',fuera(u)+'('+par(a)+')'+(menos?'-':'+')+fuera(w)+'('+par(b)+')'+' = '+(L*k)],['quito los paréntesis',T([[u,'x'],[u*a,''],[sig*w,'x'],[sig*w*b,'']])+' = '+(L*k)],['reduzco',lin(cx,ci)+' = '+(L*k)],['despejo','x = '+s]];
  return num(p('Resuelve:')+eqp(ec),s,[[(k-ci)/cx,E_DEN],[menos?(L*k-u*a-w*b)/cx:NaN,E_RAYA]],P,{ec,L})};

G.cuantas=()=>{const k=ent(0,2),a=ent(2,6),b=nz(-7,7);let c=a,d;
  if(k===0){do{d=nz(-20,20)}while(d===a*b)}else if(k===2)d=a*b;else{do{c=ent(1,9)}while(c===a);d=a*b+(a-c)*nz(-6,6)}
  const ec=a+'('+par(b)+') = '+lin(c,d),R=k===0?'Ninguna':k===1?'Una':'Todos los números';
  const M=['Las x se van y queda una igualdad falsa: no la cumple ningún número.','La x no se va: se puede despejar.','Las x se van y queda una igualdad cierta: la cumple cualquier número.'][k];
  return opc(p('¿Cuántas soluciones tiene?')+eqp(ec),['Ninguna','Una','Todos los números'].map((t,i)=>[t,i===(k===0?0:k===1?1:2),M]),
    [['quito el paréntesis',lin(a,a*b)+' = '+lin(c,d)],['junto las x',(a===c?'0x':lin(a-c,0))+' = '+(d-a*b)],['soluciones','<b>'+R+'</b>']],{ec},true)};

/* ax²+bx+c=0 a partir de dos raíces (o sin ninguna) */
function datosSeg(tipo){const a=N3(1,pick([1,1,2,-1]),pick([2,-1]));let r,s,b,c,i=0;
  if(tipo==='nada'){do{b=nz(-6,6);c=nz(1,12)*(a<0?-1:1)}while(b*b-4*a*c>=0&&++i<500);return{a,b,c,S:[]}}
  if(tipo==='una'){r=nz(-6,6);return{a,b:-2*a*r,c:a*r*r,S:[r]}}
  do{r=N3(nz(-5,5),nz(-7,8),nz(-7,8));s=N3(nz(-5,5),nz(-7,8),nz(-7,8))}while((r===s||r===-s)&&++i<500);
  return{a,b:-a*(r+s),c:a*r*s,S:[r,s]}}
const pasosFormula=(a,b,c,S)=>{const D=b*b-4*a*c,P=[['a, b, c','<span>a = '+sg(a)+', b = '+sg(b)+', c = '+sg(c)+'</span>'],['discriminante','<span>Δ = b² − 4ac = '+sg(D)+'</span>']];
  if(D<0)P.push(['','<span>Δ es negativo: no hay solución</span>']);else P.push(['fórmula','x = ('+(-b)+(D?'±√'+D:'')+')/('+(2*a)+')'],['soluciones','<b>'+txtSols(S.map(String))+'</b>']);return P};
G.discriminante=()=>{const tipo=pick(['dos','una','nada']),d=datosSeg(tipo==='dos'?'':tipo),{a,b,c}=d,D=b*b-4*a*c,n=D>0?2:D===0?1:0,ec=cuad(a,b,c)+' = 0';
  const M='Calcula el discriminante, b² − 4ac, con los signos de a, b y c: da '+sg(D)+'.';
  return opc(p('Calcula el discriminante y di cuántas soluciones tiene.')+eqp(ec),[['Dos',n===2,M],['Una',n===1,M],['Ninguna',n===0,M]],pasosFormula(a,b,c,d.S),{ec},true)};

G.completa=sub=>{const z=Math.random(),tipo=sub||(z<.15?'nada':z<.3?'una':''),d=datosSeg(tipo),{a,b,c}=d,ec=cuad(a,b,c)+' = 0',S=d.S.map(String);
  const errs=[[d.S.map(v=>String(-v)),'Comprueba los signos: la fórmula empieza por −b.']];
  if(S.length===2){errs.push([[S[0]],'Falta una solución: el ± da dos.'],[[S[1]],'Falta una solución: el ± da dos.']);
    const D=b*b-4*a*c,q=Math.sqrt(D);errs.push([[fr(-b+q,2),fr(-b-q,2)],'Has dividido entre 2 en lugar de entre 2a.'])}
  return sols(p('Resuelve con la fórmula:')+eqp(ec),S,errs,pasosFormula(a,b,c,d.S),{ec})};

G.incompleta=sub=>{sub=sub||(Math.random()<.1?'cero':pick(['nob','nada','noc','iguala']));const a=N3(1,ent(1,5),pick([-3,-2,2,3])),k=ent(2,N3(6,9,12));
  if(sub==='cero'){const ec=a===1?'x^2 = 0':sg(a)+'x^2 = 0';return sols(p('Resuelve:')+eqp(ec.replace('−','-')),['0'],[[[],'x = 0 la cumple: cero al cuadrado es cero.']],[['despejo x²','x^2 = 0'],['','x = 0']],{ec})}
  if(sub==='nob'||sub==='nada'){const no=sub==='nada',ec=cuad(a,0,(no?1:-1)*a*k*k)+' = 0',S=no?[]:[String(k),String(-k)];
    return sols(p('Resuelve:')+eqp(ec),S,no?[[k],[-k],[k,-k]].map(v=>[v.map(String),'x² no puede ser negativo: ningún número la cumple.']):[[[String(k)],E_DOS],[[String(k*k),String(-k*k)],'Falta la raíz cuadrada.']],
      [['despejo x²','x^2 = '+(no?-k*k:k*k)],['',no?'<span>no hay ningún número con cuadrado negativo</span>':'<b>x = '+k+' y x = −'+k+'</b>']],{ec})}
  const r=pick([-1,1])*k;
  const ec=sub==='noc'?cuad(a,-a*r,0)+' = 0':T([[a,'x^2']])+' = '+T([[a*r,'x']]),S=['0',String(r)];
  return sols(p('Resuelve:')+eqp(ec),S,[[[String(r)],E_COMUN],[['0',String(-r)],E_FAC],[['0'],'Falta la otra: el paréntesis también puede valer cero.']],
    [sub==='iguala'?['todo a un miembro',cuad(a,-a*r,0)+' = 0']:['',ec],['factor común',(a===1?'':fuera(a))+'x('+par(-r)+') = 0'],['cada factor a 0','<b>x = 0 y x = '+sg(r)+'</b>']],{ec})};

G.metodo=()=>{const k=ent(0,3),a=ent(2,6),b=nz(-9,9),c=nz(-9,9),N=['Con la fórmula','Despejar x²','Sacar factor común x','Igualar a cero cada factor'];
  const ec=[cuad(1,b,c)+' = 0',cuad(a,0,-a*b*b)+' = 0',cuad(a,b,0)+' = 0','('+par(b)+')('+par(c)+') = 0'][k];
  const por=['Tiene los tres términos.','Falta el término con x.','Falta el número: todos los términos tienen x.','Ya es un producto igual a cero.'][k];
  return opc(p('¿Cuál es el camino más corto para resolverla?')+eqp(ec),N.map((t,i)=>[t,i===k,por]),[['motivo','<span>'+por+'</span>']],{ec},true)};

G.factores=()=>{const r=nz(-9,9),q=ent(1,3);let s,i=0;do{s=nz(-9,9)}while((s===r||s===-r)&&++i<99);const ec='('+par(-r)+')('+lin(q,-q*s)+') = 0';
  return sols(p('Resuelve:')+eqp(ec),[String(r),String(s)],[[[String(-r),String(-s)],E_FAC],[[String(r)],'Falta una: cada factor da una solución.'],[[String(s)],'Falta una: cada factor da una solución.']],
    [['primer factor',par(-r)+' = 0'],['segundo factor',lin(q,-q*s)+' = 0'],['soluciones','<b>'+txtSols([String(r),String(s)])+'</b>']],{ec})};

G.desordenada=()=>{let r,s,P,q,t,i=0;do{r=nz(-6,8);s=nz(-6,8);q=nz(-6,6);P=q-(r+s);t=-r*s}while((r===s||r===-s||!P||Math.abs(P)>12)&&++i<500);
  const ec='x('+par(P)+') = '+lin(q,t),S=[String(r),String(s)];
  return sols(p('Ordena y resuelve:')+eqp(ec),S,[[[String(-r),String(-s)],'Comprueba los signos: al pasar un término cambia de signo.'],[[S[0]],'Falta una solución.'],[[S[1]],'Falta una solución.']],
    [['quito el paréntesis',cuad(1,P,0)+' = '+lin(q,t)],['todo a un miembro',cuad(1,P-q,-t)+' = 0']].concat(pasosFormula(1,P-q,-t,[r,s]).slice(1)),{ec})};

/* ---------- problemas: 12 plantillas. Cada una: texto, incógnita, ecuación, pregunta y valor pedido ---------- */
const NOM=()=>shuf(['Nora','Hugo','Alma','Bruno']);
const VECES={2:'el doble de',3:'el triple de',4:'el cuádruple de',5:'cinco veces el número de'};
const llama=x=>('Llama x a '+x).replace(' a el ',' al ');
const PL={
 1:()=>{const s=ent(3,14),d=ent(1,6),M=ent(2,5),n=ent(2,5),t=M*(s+d)+n*s;return{s,en:'Una libreta cuesta '+d+' € más que un bolígrafo. '+M+' libretas y '+n+' bolígrafos cuestan '+t+' €.',x:'el precio de un bolígrafo',ec:M+'(x+'+d+')+'+n+'x = '+t,al:[M+'x+'+n+'(x-'+d+') = '+t],pr:'¿Cuánto cuesta una libreta?',v:s+d,mal:[[M+'x+'+d+'+'+n+'x',0]],u:'€'}},
 2:()=>{const s=ent(5,20),d=ent(2,9),t=2*s+d;return{s,en:'Dos hermanas se llevan '+d+' años y entre las dos suman '+t+' años.',x:'la edad de la menor',ec:'x+(x+'+d+') = '+t,al:['x+(x-'+d+') = '+t],pr:'¿Cuántos años tiene la mayor?',v:s+d,u:'años'}},
 3:()=>{let a,b,k,s,i=0;do{k=ent(2,3);s=ent(3,15);b=ent(5,30);a=k*(b+s)-s}while((a<30||a>75)&&++i<500);const[n1,n2]=NOM();return{s,en:n1+' tiene '+a+' años y '+n2+', '+b+'. Dentro de unos años, '+n1+' tendrá '+k+' veces la edad de '+n2+'.',x:'los años que tienen que pasar',ec:a+'+x = '+k+'('+b+'+x)',pr:'¿Cuántos años tienen que pasar?',v:s,u:'años'}},
 4:()=>{const s=ent(2,9),f=ent(10,45),q=ent(12,35),t=f+q*s;return{s,en:'Un taller cobra '+f+' € por la visita y '+q+' € por cada hora de trabajo. Una reparación ha costado '+t+' €.',x:'las horas de trabajo',ec:f+'+'+q+'x = '+t,pr:'¿Cuántas horas han trabajado?',v:s,u:'horas'}},
 5:()=>{const s=ent(5,30),k=ent(2,5),t=(k+1)*s;return{s,en:'En un refugio hay '+t+' animales entre perros y gatos. El número de gatos es '+VECES[k]+(k<5?'l':'')+(k<5?' de perros':' perros')+'.',x:'el número de perros',ec:'x+'+k+'x = '+t,al:['x+x/'+k+' = '+t],pr:'¿Cuántos gatos hay?',v:k*s,u:'gatos'}},
 6:()=>{const s=ent(8,40),t=3*s+3;return{s,en:'Tres números consecutivos suman '+t+'.',x:'el menor de los tres',ec:'x+(x+1)+(x+2) = '+t,al:['(x-1)+x+(x+1) = '+t,'(x-2)+(x-1)+x = '+t],pr:'¿Cuál es el mayor?',v:s+2,u:''}},
 7:()=>{const s=ent(8,30),d=ent(3,15),q=4*s+2*d;return{s,en:'Un marco rectangular mide '+d+' cm más de largo que de ancho y su perímetro es de '+q+' cm.',x:'el ancho, en cm',ec:'2x+2(x+'+d+') = '+q,al:['2x+2(x-'+d+') = '+q],pr:'¿Cuánto mide el largo?',v:s+d,u:'cm'}},
 8:()=>{const s=ent(3,12),d=ent(2,7),Ar=s*(s+d);return{s,en:'Un cartel rectangular mide '+d+' dm más de largo que de ancho y su área es de '+Ar+' dm².',x:'el ancho, en dm',ec:'x(x+'+d+') = '+Ar,al:['x(x-'+d+') = '+Ar],pr:'¿Cuánto mide el largo?',v:s+d,u:'dm'}},
 9:()=>{const s=ent(4,15),q=s*(s+1);return{s,en:'El producto de dos números naturales consecutivos es '+q+'.',x:'el menor de los dos',ec:'x(x+1) = '+q,pr:'¿Cuál es el mayor?',v:s+1,u:''}},
 10:()=>{const k=ent(2,6),s=ent(k+2,15),c=s*s-k*s;return{s,en:'Si al cuadrado de un número positivo le restas '+k+' veces ese número, quedan '+c+'.',x:'el número',ec:'x^2-'+k+'x = '+c,pr:'¿Qué número es?',v:s,u:''}},
 11:()=>{const n=ent(2,9),s=6*n;return{s,en:'En una caja, la mitad de las cosas son lápices, un tercio son ceras y el resto son '+n+' gomas.',x:'el número de cosas de la caja',ec:'x/2+x/3+'+n+' = x',pr:'¿Cuántos lápices hay?',v:s/2,u:'lápices'}},
 12:()=>{const P=pick([10,20,25,40,50]),s=20*ent(2,15),q=s-P*s/100;return{s,en:'Tras una rebaja del '+P+' %, unas zapatillas cuestan '+q+' €.',x:'el precio antes de la rebaja',ec:'x-('+P+'/100)x = '+q,pr:'¿Cuánto se ha rebajado, en euros?',v:s-q,u:'€'}}
};
const pl=k=>PL[k||pick(Object.keys(PL))]();
G.plantea=(sub,sinx)=>{const d=pl(sub);return ecu(p(d.en)+p(sinx?'Elige tú qué es la x y escribe la ecuación. No la resuelvas.':llama(d.x)+'. Escribe la ecuación, sin resolverla.'),sinx?[d.ec].concat(d.al||[]):d.ec,[['la incógnita','<span>x es '+d.x+'</span>'],['ecuación',d.ec]],{t:d.en})};
G.problema=(sub,ayuda)=>{const d=pl(sub),it=num(p(d.en)+p(d.pr)+(ayuda?p(llama(d.x)+'.'):''),d.v,d.v!==d.s?[[d.s,'Ese es el valor de x ('+d.x+'), pero te preguntan otra cantidad.']]:[],
  [['x es','<span>'+d.x+'</span>'],['ecuación',d.ec],['resuelvo','x = '+d.s],['respuesta','<b>'+d.v+(d.u?' '+d.u:'')+'</b>']],{t:d.en});it.unit=d.u;return it};

/* ---------- encuentra el error ---------- */
const lineas=L=>'<ol class="ud4-pasos">'+L.map(x=>'<li>'+m(x)+'</li>').join('')+'</ol>';
const ERRO={
 E2:()=>{const s=ent(2,9),a=ent(2,9),b=ent(2,12),c=a*s+b;return{L:[lin(a,b)+' = '+c,a+'x = '+c+'+'+b,a+'x = '+(c+b),'x = '+fr(c+b,a)],i:2,b:a+'x = '+c+'-'+b,por:E_SIGNO,bien:['x = '+s]}},
 E7:()=>{const s=ent(2,9),a=ent(2,6),b=ent(2,8),c=a*(s+b);return{L:[a+'(x+'+b+') = '+c,a+'x+'+b+' = '+c,a+'x = '+(c-b),'x = '+fr(c-b,a)],i:2,b:a+'x+'+a*b+' = '+c,por:E_PAR,bien:['x = '+s]}},
 E8:()=>{const s=ent(3,9),a=ent(4,9),b=ent(2,3),c=ent(1,8),r=a*s-(b*s-c);return{L:[a+'x-('+lin(b,-c)+') = '+r,a+'x-'+b+'x-'+c+' = '+r,lin(a-b,0)+' = '+(r+c),'x = '+fr(r+c,a-b)],i:2,b:a+'x-'+b+'x+'+c+' = '+r,por:E_MENOS,bien:['x = '+s]}},
 E9:()=>{const n=ent(2,6),v=ent(2,7),b=ent(2,6);return{L:['x/'+n+'+'+b+' = '+(v+b),'x+'+b+' = '+(n*(v+b)),'x = '+(n*(v+b)-b)],i:2,b:'x+'+n*b+' = '+n*(v+b),por:E_DEN,bien:['x = '+(n*v)]}},
 E10:()=>{const s=ent(2,9),b=ent(1,7);let x=2*s+b;const k=(x-b)/2;return{L:['x-(x-'+b+')/2 = '+(x-k),'2x-x-'+b+' = '+(2*(x-k)),'x = '+(2*(x-k)+b)],i:2,b:'2x-x+'+b+' = '+2*(x-k),por:E_RAYA,bien:['x = '+x]}},
 E13:()=>{const k=ent(2,9);return{L:['x^2 = '+(k*k),'x = '+k],i:2,b:'x = ±'+k,por:'Falta la solución negativa: (−'+k+')² también vale '+(k*k)+'.',bien:['x = '+k+' y x = −'+k]}},
 E14:()=>{const k=ent(2,9),a=NV===3?-ent(2,5):ent(2,4),r=NV===3?-k:k;return{L:[T([[a,'x^2']])+' = '+T([[a*r,'x']]),(a===1?'x':fuera(a)+'x')+' = '+(a*r),'x = '+r],i:2,b:T([[a,'x^2'],[-a*r,'x']])+' = 0',por:'Ha dividido entre x y se ha perdido la solución x = 0.',bien:['x = 0 y x = '+r]}}
};
G.error=(sub,dice)=>{sub=sub||pick(Object.keys(ERRO));const e=ERRO[sub](),bien=e.bien[0];
  return escribe(p('Esta resolución tiene un error'+(dice?' en la línea '+e.i:'')+'. Encuéntralo, explícalo y escribe la solución correcta.')+lineas(e.L),'',
    '<p>El error está en la línea '+e.i+'. '+e.por+'</p><p>Bien escrita: '+m(e.b)+'</p><p>Correcto: <b>'+m(bien.split(' y ')[0])+(bien.includes(' y ')?' y '+m(bien.split(' y ')[1]):'')+'</b></p>',
    [dice?'El motivo del error, con tus palabras':'La línea del error',dice?'La línea bien escrita':'El motivo del error, con tus palabras','La solución correcta'],{sub,L:e.L})};

/* ---------- ¿vale la solución? ---------- */
const SIT={
 longitud:()=>{const s=ent(3,9),d=ent(2,7),Ar=s*(s+d);return{en:'El ancho de un rectángulo es x metros y el largo, x + '+d+'. Su área es de '+Ar+' m². La ecuación '+m('x(x+'+d+') = '+Ar)+' tiene las soluciones x = '+s+' y x = −'+(s+d)+'.',pr:'¿Puede el ancho medir −'+(s+d)+' m?',duda:'¿Valen las dos soluciones en el problema? Explícalo.',si:false,por:'Una longitud no puede ser negativa: solo vale x = '+s+'.'}},
 entero:()=>{const c=pick([4,5,8]),q=ent(3,9),N=c*q+ent(1,c-1);return{en:'En cada caja caben '+c+' libros y hay '+N+' libros. La ecuación '+m(c+'x = '+N)+' tiene la solución x = '+String(N/c).replace('.',',')+'.',pr:'¿Vale esa solución como número de cajas?',si:false,por:'Las cajas no se parten: hacen falta '+(q+1)+' cajas.'}},
 negativo:()=>{const a=ent(2,7),b=a+ent(3,9);return{en:'Hace '+m('x')+' grados de temperatura. Si sube '+b+' grados, habrá '+a+'. La ecuación '+m('x+'+b+' = '+a)+' tiene la solución x = −'+(b-a)+'.',pr:'¿Puede ser esa la temperatura?',si:true,por:'Una temperatura sí puede ser negativa: había '+(b-a)+' grados bajo cero.'}}
};
G.sentido=(sub,pregunta)=>{sub=sub||pick(Object.keys(SIT));const s=SIT[sub]();
  return escribe(p(s.en)+p(pregunta?s.pr:s.duda||'¿Vale esa solución en el problema? Explícalo.'),s.si?'Sí':'No','<p><b>'+(s.si?'Sí':'No')+'.</b> '+s.por+'</p>',['«Sí» o «no», igual que en el modelo','El porqué, explicado con la situación'],{sub})};

/* ---- valores reservados: solo se guarda la huella [longitud, hash de 16 bits] ---- */
const HU=[[5,30629],[6,58668],[9,2013],[9,11381],[9,18502],[9,34878],[9,58629],[10,10557],[10,42128],[10,56172],[10,61821],[11,26832],[11,35496],[11,62557],[12,21629],[17,9392],[18,7842]];
const norm=s=>String(s).replace(/&nbsp;/g,' ').replace(/<sup>\s*(?:<[^>]+>)*([^<]*)(?:<\/[^>]+>)*?\s*<\/sup>/g,'^$1').replace(/<[^>]+>/g,'').replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g,z=>'^'+[...z].map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c)).join('')).replace(/[\s·*]/g,'').replace(/−/g,'-');
const h16=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return(h>>>0)&65535};
const HS=new Set(HU.map(x=>x[0]+':'+x[1])),LN=[...new Set(HU.map(x=>x[0]))];
function reservado(s){const n=norm(s);for(const L of LN)for(let i=0;i+L<=n.length;i++){
    if(i&&/[\d^,]/.test(n[i-1]))continue;if(/[\dx^]/.test(n[i+L]||''))continue;if(HS.has(L+':'+h16(n.substr(i,L))))return true}return false}
const textos=it=>[it.q(),it.solTxt,String(it.sol),it.modelo].concat(it.ops||[],it.opM||[],it.pasos,it.errs.map(e=>String(e.v))).filter(x=>x!=null);
function dibuja(id,a,b){for(let i=0;i<300;i++){const it=G[id](a,b);if(!textos(it).some(reservado))return it}throw new Error('banco UD5: sin ejercicio libre en '+id)}
window.UD5BANCO={G,dibuja,textos,reservado,PL};

/* ================= tipos de práctica ================= */
[['clasif','Identidad o ecuación','b1','1.1'],['grado','Grado de una ecuación','b2','2.1'],['comprueba','¿Es solución?','b2','2.2'],['unpaso','Un solo paso','b3','3.1'],['dosmiembros','Términos en los dos miembros','b3','3.2'],
 ['parentesis','Con paréntesis','b3b','3.3'],['denominadores','Con denominadores','b3c','3.4'],['cuantas','¿Cuántas soluciones?','b3c','3.5'],['discriminante','Número de soluciones','b4','4.1'],['completa','Segundo grado con la fórmula','b4','4.1'],
 ['incompleta','Falta un término','b4b','4.2'],['metodo','¿Qué camino es más corto?','b4b','4.2'],['factores','Producto igual a cero','b4b','4.2'],['desordenada','Antes hay que ordenar','b4b','4.2'],['plantea','Escribe la ecuación','b5','5.1'],
 ['problema','Resuelve el problema','b5','5.1'],['error','Encuentra el error','b3b','3.3'],['sentido','¿Vale la solución?','b5','5.1']]
 .forEach(([id,nom,cq,ep])=>H.tipo({id,nom,cq,ep,gen:()=>dibuja(id)}));

/* ================= simulacro: 7 ejercicios y 17 apartados, con nota sobre 10 ================= */
const EST=[{id:1,t:'Comprueba soluciones'},{id:2,t:'Ecuaciones de primer grado'},{id:3,t:'Ecuaciones de segundo grado'},{id:4,t:'Encuentra el error'},{id:5,t:'Plantea sin resolver'},{id:6,t:'Resuelve el problema'},{id:7,t:'¿Vale la solución?'}];
/* puntos de cada ejercicio (suman 46): la nota es su media ponderada sobre 10 */
const PESO=[4,11,11,4,6,6,4];
const PISTA={comprueba:'Sustituye la x por el número, entre paréntesis, y calcula cada miembro por separado.',dosmiembros:'Junta las x en un miembro y los números en el otro, haciendo lo mismo en los dos.',
  parentesis:'Empieza quitando los paréntesis: el número de fuera, con su signo, multiplica a todo lo de dentro.',denominadores:'Multiplica todos los términos por el mínimo común múltiplo de los denominadores.',
  completa:'Ordena, identifica a, b y c con su signo y aplica la fórmula.',incompleta:'Mira qué falta: sin término con x, despeja x²; sin número, saca factor común x.',desordenada:'Primero deja un cero en un miembro y ordena.',
  error:'Comprueba cada línea con la anterior: ¿se ha hecho lo mismo en los dos miembros?',plantea:'Escribe cada cantidad usando la x y busca la frase que dice qué dos cosas son iguales.',problema:'Escribe primero la ecuación, resuélvela y contesta a lo que se pregunta.',sentido:'Piensa qué cosa representa la x: ¿puede tomar ese valor?'};
const semilla=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const simNiv=seed=>{const v=seed>=1e9?Math.floor(seed/1e9):2;return v===1||v===3?v:2};
function simGen(seed){const R0=Math.random;Math.random=semilla(seed);NV=simNiv(seed);
  try{
    const it=(pr,ex)=>({k:ex.kind==='escribe'?'esc':ex.kind==='num'?'num':'x',pr,ex}),x=(pr,a,b)=>it(pr,dibuja(pr,a,b));
    const cont=[
      [x('comprueba','pri'),x('comprueba','seg',NV===3)],
      [x('dosmiembros'),x('parentesis',NV===3?'dos':''),x('denominadores','frac')],
      [x('completa','dos'),x('incompleta',NV===3&&Math.random()<.4?'nada':'nob'),x('incompleta','noc'),x('desordenada')],
      [x('error','E7',NV===1),x('error','E14',NV===1)],
      [x('plantea',String(pick([1,2,4,5,6,7])),NV===3),x('plantea','8',NV===3)],
      NV===3?[x('problema','1'),x('problema','10')]:[x('problema','4',NV===1),x('problema','9',NV===1)],
      [x('sentido','longitud',NV===1),x('sentido',NV===3?'negativo':'entero',NV===1)]];
    const secs=EST.map((e,i)=>({id:e.id,n:e.id,t:e.t,pts:PESO[i],nota:'',
      items:cont[i].map((o,j)=>Object.assign(o,{id:e.id+'abcd'[j],enun:o.ex.q()},NV===1?{pista:PISTA[o.pr]}:{}))}));
    return{secs,niv:NV}
  }finally{Math.random=R0;NV=2}}
const simAps=S=>{const L=[];S.secs.forEach(s=>s.items.forEach(it=>L.push({id:it.id,ej:s.id,max:s.pts/s.items.length,pr:it.pr,k:it.k,ex:it.ex})));return L};
Object.assign(window.UD5BANCO,{simGen,simAps});
if(H.simulacro)H.simulacro({simGen,simAps,simEstructura:EST,simTot:46,simNota1:true,simTitulo:'Simulacro de la unidad 5',
  simCorto:'<b>Simulacro de 45 minutos</b> con 7 ejercicios y 17 apartados. Cada vez salen números distintos. Eliges nivel: Con ayudas, Tipo examen o Reto.',
  simNiveles:{1:{nom:'Con ayudas',desc:'Una pista 💡 en cada apartado y números más sencillos.'},2:{nom:'Tipo examen',desc:'7 ejercicios sin ayudas, con nota sobre 10.'},3:{nom:'Reto',desc:'Más difícil a propósito: soluciones negativas, denominadores más grandes y la incógnita la eliges tú.'},
    sube:'Vas bien: ya puedes probar el nivel Tipo examen, sin pistas.',repite:'Repite el simulacro fijándote en tus fallos.',practica:'Practica por tipo los ejercicios que has fallado y vuelve a intentarlo.',
    aReto:'Buen resultado. ¿Quieres probar el Reto? Es más difícil a propósito.',avisoReto:'El Reto es más difícil a propósito: úsalo para ver qué te falta.',aviso:'Si dudas, empieza por Con ayudas.',sinNota:'Nota con ayudas: sirve para practicar con apoyo, no para saber cómo irías sin él.'},
  simDesc:'7 ejercicios y 17 apartados. 45 minutos.',
  simIntro:'<ul class="uso"><li>Haz las operaciones en el cuaderno, <b>sin apuntes</b> y con calculadora.</li><li>Puedes escribir cada respuesta <b>sobre la marcha o al final</b>, como prefieras. Se guardan solas.</li><li>Cuando termines, o se acabe el tiempo, pulsa «He terminado»: se para el reloj y puedes completar lo que falte.</li><li>Las explicaciones las comparas con una respuesta modelo y marcas lo que has puesto.</li><li>El reloj sigue aunque cambies de pantalla. Al llegar a 0 te avisa, pero puedes seguir: se anota el tiempo extra.</li></ul>',
  simAviso:'La nota es orientativa y no se registra: las explicaciones las marcas tú.'});
})();
