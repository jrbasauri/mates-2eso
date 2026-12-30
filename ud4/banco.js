/* UD4 Mt · banco.js: práctica por tipo de la unidad. Los ejercicios se generan con números nuevos cada vez. Al final, el simulacro de examen. */
(function(){'use strict';
const H=window.UDH,A=H.A;
const X=t=>A.fmt(t);
const M='−',sg=n=>String(n).replace('-',M),par=n=>n<0?'('+sg(n)+')':String(n);
const ent=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=L=>L[ent(0,L.length-1)];
const shuf=L=>{L=L.slice();for(let i=L.length-1;i>0;i--){const j=ent(0,i),t=L[i];L[i]=L[j];L[j]=t}return L};
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a};
const nz=(a,b)=>pick([-1,1])*ent(a,b);
/* nivel del simulacro: 1 Con ayudas, 2 Tipo examen (también la práctica), 3 Reto */
let NV=2;const N3=(f,n,r)=>NV===1?f:NV===3?r:n;

/* ---------- expresiones en texto plano: listas de términos [coeficiente, grado] ---------- */
const mono=(c,d,v)=>{v=v||'x';const l=d===0?'':d===1?v:v+'^'+d,a=Math.abs(c);return(c<0?'-':'')+(a===1&&l?'':String(a))+l};
const P=(T,v)=>T.filter(t=>t[0]).map((t,i)=>{const s=mono(t[0],t[1],v);return i&&t[0]>0?'+'+s:s}).join('')||'0';
const junta=T=>{const m={};T.forEach(([c,d])=>m[d]=(m[d]||0)+c);return Object.keys(m).map(Number).sort((a,b)=>b-a).filter(d=>m[d]).map(d=>[m[d],d])};
const neg=T=>T.map(([c,d])=>[-c,d]);
const por=(S,T)=>{const r=[];S.forEach(a=>T.forEach(b=>r.push([a[0]*b[0],a[1]+b[1]])));return r};
const factor=(c,d,dentro)=>mono(c,d)+'('+dentro+')';

/* ---------- ayudas de montaje ---------- */
/* errores típicos: fuera los que coinciden con la solución o entre sí */
function EP(sol,L){const r=[];L.forEach(([v,m])=>{if(!A.eq(v,sol)&&!r.some(x=>A.eq(x.v,v)))r.push({v,m})});return r}
function EN(sol,L){const r=[];L.forEach(([v,m])=>{if(Number.isFinite(v)&&v!==sol&&!r.some(x=>x.v===v))r.push({v,m})});return r}
const poly=(q,sol,forma,errs,pasos,dat)=>({kind:'poly',sol,solTxt:X(sol),forma,errs:EP(sol,errs),q:()=>q,pasos,dat});
/* pasos de las respuestas numéricas y de opción: [qué, línea, por qué?] */
const PS=L=>()=>H.exStepsTxt(L.map(x=>({que:x[0],ln:H.exLn(x[1]),por:x[2]})));
const num=(q,sol,errs,pasos,dat)=>({kind:'num',sol,solTxt:sg(sol),errs:EN(sol,errs),q:()=>q,pasos:PS(pasos),dat});
/* L = [[texto, es la correcta, mensaje si se elige], …]; se barajan salvo que fijo */
function opc(q,L,pasos,dat,fijo){const O=fijo?L:shuf(L),sol=O.findIndex(o=>o[1]);
  return{kind:'opc',sol,ops:O.map(o=>o[0]),opM:O.map(o=>o[1]?'':o[2]),solTxt:O[sol][0],errs:[],noeq:'Vuelve a mirarlo.',q:()=>q,pasos:PS(pasos),dat}}
const p=h=>'<p>'+h+'</p>';
/* respuesta escrita: se compara con un modelo y el alumnado marca lo que ha puesto */
const escribe=(q,solTxt,modelo,checks,dat)=>({kind:'escribe',sol:'',solTxt,errs:[],modelo,checks,q:()=>q,pasos:[],dat});

const G={};

/* ================= del texto a la expresión ================= */
const PARTE={2:'La mitad',3:'La tercera parte',4:'La cuarta parte',5:'La quinta parte'};
const M_PAR='Falta el paréntesis: primero se hace la suma y después la operación sobre toda ella.';
const M_SOBRA='Sobra el paréntesis: la operación afecta solo al número pensado, y después se suma o se resta.';
const M_JUNTA='Has juntado dos términos que no son semejantes.';
const M_ORDEN='La resta está al revés: fíjate en qué se quita a qué.';
const TR={
 doblemas:()=>{const a=ent(2,19);return['El doble de un número, más '+a+'.','x','2x+'+a,[['2(x+'+a+')',M_SOBRA],[(2+a)+'x',M_JUNTA]],'Primero el doble del número y después se suma '+a+'.']},
 doblesuma:()=>{const a=ent(2,19);return['El doble de la suma de un número y '+a+'.','x','2(x+'+a+')',[['2x+'+a,M_PAR]],'La suma va entre paréntesis y todo ello se multiplica por 2.']},
 parte:()=>{const n=ent(2,5),a=ent(1,12);return[PARTE[n]+' de un número, menos '+a+'.','x','x/'+n+'-'+a,[['(x-'+a+')/'+n,M_SOBRA],[n+'x-'+a,'La parte de un número se calcula dividiendo, no multiplicando.']],'Primero se divide el número entre '+n+' y después se resta '+a+'.']},
 entradas:()=>{const a=ent(4,12),b=ent(2,15);return['El precio, en euros, de x entradas de '+a+' € con un descuento total de '+b+' €.','x',a+'x-'+b,[[a+'(x-'+b+')','El descuento es uno solo, sobre el total: no se quita a cada entrada.'],[a+'x+'+b,'Un descuento se resta.'],[(a-b)+'x','Has juntado dos términos que no son semejantes: el descuento no va con la x.']],'x entradas cuestan '+a+' · x; al total se le quita '+b+'.']},
 horas:()=>{const b=ent(5,55);return['Los minutos que hay en h horas y '+b+' minutos.','h','60h+'+b,[['h+'+b,'La h cuenta horas, no minutos: cada hora son 60 minutos.'],[(60+b)+'h',M_JUNTA]],'h horas son 60 · h minutos, y se añaden '+b+'.']},
 triple:()=>{const a=ent(2,19);return['El triple de un número, menos '+a+'.','x','3x-'+a,[['3(x-'+a+')',M_SOBRA],[a+'-3x',M_ORDEN],['x^3-'+a,'El triple es multiplicar por 3, no elevar al cubo.']],'Primero el triple del número y después se resta '+a+'.']},
 mitadsuma:()=>{const n=ent(2,5),a=ent(2,15);return[PARTE[n]+' de la suma de un número y '+a+'.','x','(x+'+a+')/'+n,[['x+'+a+'/'+n,M_PAR]],'La suma va entre paréntesis y todo ello se divide entre '+n+'.']},
 cuadmas:()=>{const a=ent(2,15);return['El cuadrado de un número, más '+a+'.','x','x^2+'+a,[['2x+'+a,'El cuadrado es x · x, no el doble.'],['(x+'+a+')^2',M_SOBRA]],'Primero el cuadrado del número y después se suma '+a+'.']},
 cuadsuma:()=>{const a=ent(2,12);return['El cuadrado de la suma de un número y '+a+'.','x','(x+'+a+')^2',[['x^2+'+a,M_PAR],['x^2+'+(a*a),'El cuadrado de una suma no es la suma de los cuadrados.'],['2(x+'+a+')','El cuadrado es multiplicar por sí mismo, no por 2.']],'La suma va entre paréntesis y todo el paréntesis se eleva al cuadrado.']},
 cromos:()=>{const a=ent(3,19);return['Nora tiene x cromos. Hugo tiene '+a+' más que el doble de los de Nora. ¿Cuántos cromos tiene Hugo?','x','2x+'+a,[['2(x+'+a+')',M_SOBRA],[(2+a)+'x',M_JUNTA]],'El doble de los de Nora es 2 · x, y se añaden '+a+'.']},
 ahorro:()=>{const a=ent(3,12),b=ent(10,60);return['Alma tenía '+b+' € y ahorra '+a+' € cada semana. ¿Cuántos euros tendrá dentro de s semanas?','s',a+'s+'+b,[[b+'s+'+a,'Lo que se repite cada semana es el ahorro, no lo que ya tenía.'],[(a+b)+'s',M_JUNTA]],'En s semanas ahorra '+a+' · s, y ya tenía '+b+'.']},
 rect:()=>{const a=ent(2,9);return['La base de un rectángulo mide b cm y la altura, '+a+' cm menos que la base. Escribe su perímetro.','b','2b+2(b-'+a+')',[['2b+2b-'+a,M_PAR],['b+b-'+a,'El perímetro suma los cuatro lados, no solo dos.'],['b(b-'+a+')','Eso es el área. El perímetro es la suma de los lados.']],'Dos lados miden b y los otros dos, b − '+a+'.']},
 edad:()=>{const a=ent(2,6),b=ent(7,15);return['Bruno tiene x años. Alma tiene '+a+' años menos que Bruno. ¿Cuántos años tendrá Alma dentro de '+b+' años?','x','x-'+a+'+'+b,[['x-'+(a+b),'Dentro de '+b+' años se suman, no se restan.'],['x+'+a+'+'+b,'Alma tiene menos años que Bruno: se resta.'],['x-'+a,'Falta que pasen los '+b+' años.']],'Ahora Alma tiene x − '+a+'; dentro de '+b+' años, '+b+' más.']},
 siguiente:()=>{const a=ent(2,4);return['La suma de un número y '+(a===2?'su doble':a===3?'su triple':'su cuádruple')+'.','x','x+'+a+'x',[['x+'+a,'El '+(a===2?'doble':a===3?'triple':'cuádruple')+' del número es '+a+' · x.'],['x^'+(a+1),'Sumar no es multiplicar: los exponentes no cambian.'],['x+x^'+a,'El doble, triple o cuádruple multiplica; no es un exponente.']],'El número es x y se le suma '+a+' · x.']},
 reparto:()=>{const n=ent(3,8),b=ent(2,9);return['Un premio de p euros se reparte a partes iguales entre '+n+' personas y cada una gasta después '+b+' €. ¿Cuánto le queda a cada una?','p','p/'+n+'-'+b,[['(p-'+b+')/'+n,'El gasto es de cada persona, después del reparto.'],[n+'p-'+b,'Repartir es dividir.']],'Primero se divide el premio entre '+n+' y después se resta '+b+'.']}
};
G.trad=k=>{k=k||pick(Object.keys(TR));const[t,v,sol,errs,como]=TR[k]();
  const it=poly(p(t)+'<p class="muted">Escribe la expresión algebraica'+(v==='x'&&!/\bx\b/.test(t)?' (llama x al número)':'')+'.</p>',sol,'expr',errs,[como,'Expresión: '+X(sol)],{k,t});return it};

/* ================= valor numérico ================= */
G.valor=()=>{const n=ent(1,3),x=-n,g3=Math.random()<.7,a=g3?ent(1,3):0,b=ent(1,4),c=ent(1,5),d=nz(1,8);
  const T=[[a,3],[-b,2],[c,1],[d,0]].filter(t=>t[0]),ex=P(T);
  const ev=(f)=>T.reduce((s,[k,g])=>s+k*f(g),0),pw=g=>Math.pow(x,g);
  const sol=ev(pw);
  const errs=[[ev(g=>g===2?-n*n:pw(g)),'Al sustituir hay que poner paréntesis: ('+sg(x)+')<sup>2</sup> es positivo.'],
    [ev(g=>g===3?n*n*n:pw(g)),'Una base negativa elevada a un número impar da negativo.'],
    [ev(g=>Math.pow(n,g)),'x vale '+sg(x)+', con el signo menos.'],
    [ev(g=>g?x*g:1),'El cuadrado o el cubo no es multiplicar la base por el exponente.']];
  const sus=T.map(([k,g],i)=>{const s=(k<0?(i?' '+M+' ':M):i?' + ':''),m=Math.abs(k);return s+(g===0?m:(m===1?'':m+' · ')+'('+sg(x)+')'+(g>1?'<sup>'+g+'</sup>':''))}).join('');
  const pot=T.map(([k,g],i)=>{const s=(k<0?(i?' '+M+' ':M):i?' + ':''),m=Math.abs(k);return s+(g===0?m:m===1?par(pw(g)):m+' · '+par(pw(g)))}).join('');
  const prod=T.map(([k,g],i)=>{const v=k*pw(g);return i?(v<0?' '+M+' ':' + ')+Math.abs(v):sg(v)}).join('');
  return num(p('Calcula el valor de '+X(ex)+' para x = '+sg(x)+'.'),sol,errs,
    [['Sustituye la x por '+sg(x)+', con paréntesis.',sus],['Primero las potencias.','= '+pot],['Después los productos, con su signo.','= '+prod],['Por último, sumas y restas.','= <b>'+sg(sol)+'</b>']],{ex,x})};

/* ================= reducir y ordenar ================= */
const fams=(T,g)=>T.filter(t=>t[1]===g);
G.reduce=()=>{let T,R,i=0;do{
    const a=ent(2,4),b=nz(2,7),c=nz(2,7),d=Math.random()<.25?1:nz(2,7),e=nz(2,7),k=nz(2,9);
    T=shuf([[a,3],[b,2],[d,2],[c,1],[e,1],[k,0]]);R=junta(T);
  }while((T[5][1]===0||R.length<4)&&++i<200);
  const sol=P(R),ex=P(T);
  const cambia=(g,f)=>P(R.map(t=>t[1]===g?f(t):t));
  const s2=fams(T,2),s1=fams(T,1);
  const errs=[[cambia(2,t=>[t[0],4]),'Al sumar términos semejantes el exponente no cambia: solo se suman los coeficientes.'],
    [cambia(1,t=>[t[0],2]),'Al sumar términos semejantes el exponente no cambia.'],
    [P(junta(R.filter(t=>t[1]===3).concat([[R.filter(t=>t[1]===2||t[1]===1).reduce((s,t)=>s+t[0],0),2]],R.filter(t=>t[1]===0)))),'Has juntado términos con distinto exponente: x² y x no son semejantes.'],
    [cambia(2,t=>[s2.reduce((s,y)=>s+Math.abs(y[0]),0),2]),'Cada término lleva su signo delante: no se suman todos como positivos.'],
    [cambia(1,t=>[s1.reduce((s,y)=>s+Math.abs(y[0]),0),1]),'Cada término lleva su signo delante: no se suman todos como positivos.']];
  const linea=g=>X(P(fams(T,g)))+' = '+X(P(junta(fams(T,g))));
  return poly(p('Reduce los términos semejantes y ordena de mayor a menor grado:')+p(X(ex)),sol,'red',errs,
    ['Semejantes de grado 2: '+linea(2),'Semejantes de grado 1: '+linea(1),'Grado 3 y término independiente no tienen pareja.','Ordenado: '+X(sol)],{ex})};

/* ================= operaciones con monomios ================= */
const NOSE='No se puede reducir: se queda como está';
const vx=t=>X(t);
G.mono=sub=>{sub=sub||pick(['juntar','juntar','prod','coc']);
  if(sub==='juntar'){const a=ent(2,9),b=ent(2,9),n=ent(1,3),si=Math.random()<.45,m=si?n:pick([0,1,2,3].filter(z=>z!==n)),op=a===b?1:pick([1,-1]);
    const ex=P([[a,n],[op*b,m]]),c=a+op*b;
    const L=[[si?vx(mono(c,n)):NOSE,true,''],
      [si?NOSE:vx(mono(c,n+m)),false,si?'Los dos tienen la misma parte literal: son semejantes y sí se pueden juntar.':'No son semejantes: la parte literal es distinta.'],
      [vx(mono(c,si?2*n:Math.max(n,m))),false,si?'Al sumar o restar semejantes el exponente no cambia.':'No son semejantes: la parte literal es distinta.'],
      [vx(mono(a*b,n+m)),false,'Eso sería multiplicar. Aquí se suma o se resta.']];
    const u=L.filter((o,i)=>L.findIndex(q=>q[0]===o[0])===i);
    return opc(p('¿Cuál es el resultado de '+X(ex)+'?'),u,
      [['Mira la parte literal de los dos términos.',X(mono(a,n))+' y '+X(mono(op*b,m))],
       si?['Son semejantes: se operan los coeficientes y se deja la parte literal.',X(ex)+' = <b>'+X(mono(c,n))+'</b>']:['No son semejantes.',X(ex)+' <b>se queda así</b>']],{sub,ex,si})}
  if(sub==='prod'){const a=nz(2,7),b=nz(2,7),n=ent(1,4),m=ent(1,3),ex=mono(a,n)+'*'+(b<0?'('+mono(b,m)+')':mono(b,m)),sol=mono(a*b,n+m);
    return poly(p('Multiplica: '+X(ex)),sol,'red',[[mono(a+b,n+m),'Los coeficientes se multiplican, no se suman.'],[mono(a*b,n*m),'Al multiplicar, los exponentes se suman, no se multiplican.'],[mono(a*b,Math.max(n,m)),'Al multiplicar, los exponentes se suman.'],[mono(-a*b,n+m),'Revisa el signo del producto.']],
      ['Coeficientes: '+par(a)+' · '+par(b)+' = '+sg(a*b),'Parte literal: '+X(mono(1,n)+'*'+mono(1,m))+' = '+X(mono(1,n+m)),'Resultado: '+X(sol)],{sub,ex})}
  const b=ent(2,6),q=nz(2,8),a=b*q,m=ent(1,3),n=m+ent(1,3),ex='('+mono(a,n)+'):('+mono(b,m)+')',sol=mono(q,n-m);
  const er=[[mono(a-b,n-m),'Los coeficientes se dividen, no se restan.'],[mono(q,n+m),'Al dividir, los exponentes se restan.'],[mono(q,n),'La parte literal también se divide: se restan los exponentes.'],[mono(-q,n-m),'Revisa el signo del cociente.']];
  if(n%m===0&&n/m!==n-m)er.push([mono(q,n/m),'Al dividir, los exponentes se restan, no se dividen.']);
  return poly(p('Divide: '+X(ex)),sol,'red',er,['Coeficientes: '+sg(a)+' : '+b+' = '+sg(q),'Parte literal: '+X('('+mono(1,n)+'):('+mono(1,m)+')')+' = '+X(mono(1,n-m)),'Resultado: '+X(sol)],{sub,ex})};

/* ================= restar polinomios ================= */
G.resta=()=>{let S,T,R,i=0;do{
    S=[[ent(2,5),3],[nz(1,6),2],[nz(1,6),1],[nz(1,9),0]];
    const s=pick([[1,-1,1],[-1,1,1],[1,-1,-1],[-1,1,-1]]);T=[[ent(1,6)*s[0],2],[ent(1,6)*s[1],1],[ent(1,9)*s[2],0]];
    if(Math.random()<.4)T=[[ent(1,3),3]].concat(T);
    R=junta(S.concat(neg(T)));}while(R.length<2&&++i<200);
  const sol=P(R),a=P(S),b=P(T),ex='('+a+')-('+b+')';
  const solo=T.map((t,j)=>j?t:[-t[0],t[1]]),ult=T.map((t,j)=>j===T.length-1?t:[-t[0],t[1]]);
  const errs=[[P(junta(S.concat(solo))),'Solo has cambiado el primer signo: el menos cambia todos los términos del paréntesis.'],
    [P(junta(S.concat(T))),'Has sumado los polinomios: el menos cambia el signo de todos los términos del segundo.'],
    [P(junta(S.concat(ult))),'Falta cambiar el signo del último término.'],
    [P(R.map(t=>[t[0],t[1]===1?2:t[1]===2?4:t[1]])),'Al juntar semejantes el exponente no cambia.']];
  const quitado=a+P(neg(T)).replace(/^(?!-)/,'+');
  return poly(p('Resta y reduce:')+p(X(ex)),sol,'red',errs,
    ['Se quita el primer paréntesis sin cambios y se cambian todos los signos del segundo: '+X(quitado)].concat(R.map(([c,d])=>{const L=fams(S.concat(neg(T)),d);return L.length>1?(d?'Grado '+d:'Términos independientes')+': '+X(P(L))+' = '+X(mono(c,d)):null}).filter(Boolean),['Resultado: '+X(sol)]),{ex})};

/* ================= multiplicar polinomios ================= */
G.prod=sub=>{sub=sub||pick(['bt','bt','mp']);
  if(sub==='mp'){const c=Math.random()<.3?nz(2,4):ent(2,6),d=ent(0,2),T=d||Math.random()<.5?[[ent(1,5),1],[nz(1,6),0]]:[[ent(1,4),2],[nz(1,5),1],[nz(1,6),0]];
    const R=junta(por([[c,d]],T)),sol=P(R),ex=mono(c,d)+'*('+P(T)+')';
    const primero=P([[c*T[0][0],d+T[0][1]]].concat(T.slice(1)));
    return poly(p('Multiplica: '+X(ex)),sol,'red',
      [[primero,'Solo has multiplicado el primer término: el factor de fuera multiplica a todos.'],
       [P(T.map(t=>[c*t[0],d*t[1]||t[1]])),'Al multiplicar, los exponentes se suman.'],
       [P(R.map((t,j)=>j===R.length-1?[-t[0],t[1]]:t)),'Revisa el signo del último producto.']],
      T.map(t=>X(mono(c,d)+'*'+(t[0]<0?'('+mono(t[0],t[1])+')':mono(t[0],t[1])))+' = '+X(mono(c*t[0],d+t[1]))).concat(['Resultado: '+X(sol)]),{sub,ex})}
  let S,T,R,i=0;do{S=[[ent(1,5),1],[-ent(1,5),0]];T=[[ent(1,3),2],[nz(1,4),1],[nz(1,6),0]];R=junta(por(S,T))}while(R.length<3&&++i<200);
  const sol=P(R),a=P(S),b=P(T),ex='('+a+')*('+b+')',f1=por([S[0]],T),f2=por([S[1]],T);
  const errs=[[P(junta(f1.concat([f2[0]],T.slice(1).map(t=>[t[0],t[1]])))),'El segundo término del binomio tiene que multiplicar a los tres del trinomio.'],
    [P(junta(f1.concat(neg(f2)))),'El segundo término del binomio es negativo: cambia los signos de sus productos.'],
    [P(junta([f1[0],f2[2]].concat([[S[0][0]*T[1][0],2]]))),'Faltan productos: cada término del primero multiplica a todos los del segundo.'],
    [P(junta(f1)),'Falta multiplicar por el segundo término del binomio.']];
  return poly(p('Multiplica y reduce:')+p(X(ex)),sol,'red',errs,
    [X(mono(S[0][0],1))+' por el trinomio: '+X(P(f1)),X(mono(S[1][0],0))+' por el trinomio: '+X(P(f2)),'Se juntan los semejantes: '+X(sol)],{sub,ex})};

/* ================= dividir un polinomio entre un monomio ================= */
G.divide=()=>{const b=ent(2,6),m=ent(1,2),f=mono(b,m),Q=[[ent(1,5),2],[nz(1,6),1],[Math.random()<.5?pick([1,-1]):nz(2,6),0]],D=por([[b,m]],Q),sol=P(Q),ex='('+P(D)+'):('+f+')';
  const errs=[[P([Q[0]].concat(D.slice(1))),'Solo has dividido el primer término: se dividen los tres.'],
    [P(Q.slice(0,2)),'Falta el último término: al dividirlo queda un número, no desaparece.'],
    [P(Q.map((t,j)=>[t[0],D[j][1]])),'Al dividir, los exponentes se restan.'],
    [P(Q.map((t,j)=>[D[j][0],t[1]])),'Los coeficientes también se dividen.'],
    [P([Q[0],Q[1],[-Q[2][0],0]]),'Revisa el signo del último término.'],
    [P([Q[0],[-Q[1][0],1],Q[2]]),'Revisa el signo del segundo término.']];
  return poly(p('Divide cada término entre el monomio:')+p(X(ex)),sol,'red',errs,
    D.map((t,j)=>X('('+mono(t[0],t[1])+'):('+f+')')+' = '+X(mono(Q[j][0],Q[j][1]))).concat(['Resultado: '+X(sol),'Comprueba: al multiplicar por '+X(f)+' tiene que salir '+X(P(D))]),{ex})};

/* ================= factor común ================= */
G.fcomun=sub=>{sub=sub||pick(['x','x','xy']);if(sub==='xy')return fcxy();const n=ent(...N3([2,3],[2,6],[4,12])),g=ent(...N3([1,1],[1,2],[2,3])),m=pick([1,-1]);let a,b,i=0;
  do{a=ent(...N3([2,3],[2,5],[3,9]));b=nz(...N3([2,3],[2,5],[3,9]))}while(i++<50&&gcd(a,b)>1&&Math.random()<.5);
  const D=[[a,2],[b,1],[m,0]],E=por([[n,g]],D),ex=P(E),sol=factor(n,g,P(D)),f=mono(n,g);
  const errs=[[factor(n,g,P(D.slice(0,2))),'Falta el 1 dentro del paréntesis: ese término también se divide entre el factor común.'],
    [factor(n,g,P([D[0],D[1],[-m,0]])),'Revisa el signo del último término de dentro.'],
    [factor(n,g,P(E)),'Has copiado los términos sin dividirlos entre el factor común.'],
    [factor(n,g,P([[a,2+g],[b,1+g],[m,g]])),'Al dividir entre el factor común, también se restan los exponentes.']];
  return poly(p('Saca el mayor factor común:')+p(X(ex)),sol,'prod',errs,
    ['El mayor número que divide a los tres coeficientes es '+n+'.','La letra que está en los tres, con el menor exponente: '+X(mono(1,g))+'. Factor común: '+X(f)]
    .concat(E.map(t=>X('('+mono(t[0],t[1])+'):('+f+')')+' = '+X(mono(t[0]/n,t[1]-g))),['Resultado: '+X(sol),'Comprueba: al multiplicar tiene que salir '+X(ex)]),{ex})};

function fcxy(){const n=ent(...N3([2,3],[2,6],[4,12])),m=pick([1,-1]),a=ent(...N3([2,4],[2,7],[5,11]));let b,i=0;do{b=ent(...N3([2,4],[2,7],[5,11]))*pick([1,-1])}while(gcd(a,b)>1&&i++<50);
  const co=(c,l)=>(c<0?'-':'+')+Math.abs(c)+l,uno=m>0?'+1':'-1',f=n+'xy',ex=n*a+'x^2*y'+co(n*b,'x*y^2')+co(m*n,'x*y'),sol=f+'('+a+'x'+co(b,'y')+uno+')';
  return poly(p('Saca el mayor factor común:')+p(X(ex)),sol,'prod',
    [[f+'('+a+'x'+co(b,'y')+')','Falta el 1 dentro del paréntesis: ese término también se divide entre el factor común.'],
     [f+'('+a+'x'+co(b,'y')+(m>0?'-1':'+1')+')','Revisa el signo del último término de dentro.'],
     [f+'('+ex+')','Has copiado los términos sin dividirlos entre el factor común.']],
    ['El mayor número que divide a los tres coeficientes es '+n+'.','Las letras que están en los tres, con su menor exponente: x, y. Factor común: '+X(f),'Cada término entre '+X(f)+' da: '+X(a+'x')+', '+X(co(b,'y').replace(/^\+/,''))+' y '+(m>0?'1':'−1'),'Resultado: '+X(sol),'Comprueba: al multiplicar tiene que salir '+X(ex)],{ex})}

/* ================= grado y término independiente ================= */
const grado=R=>R.length?R[0][1]:0,indep=R=>(R.find(t=>t[1]===0)||[0])[0];
function restaMulti(S,T,R,intro,pre){const sol=P(R);
  return{kind:'multi',sol:'',solTxt:(pre||'P(x) − Q(x)')+' = '+X(sol)+'; grado '+grado(R)+'; término independiente '+sg(indep(R)),errs:[],q:()=>intro,
    fields:[{lab:'Resultado reducido',kind:'poly',sol,forma:'red'},{lab:'Grado',sol:grado(R)},{lab:'Término independiente',sol:indep(R)}],
    pasos:['Cambia el signo de todos los términos del segundo polinomio: '+X(P(neg(T))),'Junta los semejantes: '+X(sol),'Grado (mayor exponente): '+grado(R),'Término independiente (el que no lleva x): '+sg(indep(R))],dat:{}}}
const dosPol=()=>{let S,T,R,i=0;do{S=[[ent(2,6),3],[nz(1,7),2],[nz(1,7),1],[nz(1,9),0]];T=[[ent(1,5),2],[nz(1,6),1],[nz(1,9),0]];R=junta(S.concat(neg(T)))}while(R.length<3&&++i<200);return{S,T,R}};
G.partes=()=>{const{S,T,R}=dosPol(),ex='('+P(S)+')-('+P(T)+')';
  return restaMulti(S,T,R,p('Resta y reduce. Escribe también el grado y el término independiente del resultado:')+p(X(ex)),'Resultado')};

/* ================= igualdades notables ================= */
const LADO=(a,b,s,g)=>'('+mono(a,g||1)+(s<0?'-':'+')+b+')';
const ALCUAD=(a,g)=>'El coeficiente también va al cuadrado: ('+a+(g>1?'x²)² = '+a*a+'x⁴.':'x)² = '+a*a+'x².');
G.notables=sub=>{sub=sub||pick(['suma','dif','sxd']);const a=ent(...N3([1,2],[1,7],[3,9])),b=ent(...N3([1,5],[1,9],[5,12])),g=N3(1,1,2),ax=mono(a,g),A2=a*a,B2=b*b,T2=2*a*b;
  if(sub==='sxd'){const ex=LADO(a,b,1,g)+'*'+LADO(a,b,-1,g),sol=P([[A2,2*g],[-B2,0]]);
    return poly(p('Desarrolla: '+X(ex)),sol,'red',[[P([[A2,2*g],[B2,0]]),'Suma por diferencia da la diferencia de los cuadrados: el segundo cuadrado se resta.'],[P([[a,2*g],[-B2,0]]),ALCUAD(a,g)],[P([[A2,2*g],[-T2,g],[-B2,0]]),'Los dos términos con x se anulan.'],[P([[A2,2*g],[-b,0]]),'El segundo término también va al cuadrado.']],
      ['Es suma por diferencia: cuadrado del primero menos cuadrado del segundo.','Primero al cuadrado: '+X('('+ax+')^2')+' = '+X(mono(A2,2*g)),'Segundo al cuadrado: '+b+'² = '+B2,'Resultado: '+X(sol)],{sub,ex})}
  const s=sub==='suma'?1:-1,ex=LADO(a,b,s,g)+'^2',sol=P([[A2,2*g],[s*T2,g],[B2,0]]);
  const errs=[[P([[A2,2*g],[s*B2,0]]),'Falta el doble del producto: el cuadrado no se reparte entre los dos términos.'],
    [P([[a,2*g],[s*T2,g],[B2,0]]),ALCUAD(a,g)],
    [P([[A2,2*g],[s*a*b,g],[B2,0]]),'El término central es el doble del producto.'],
    [P([[A2,2*g],[s*T2,g],[-B2,0]]),'El último término es un cuadrado: no puede ser negativo.']];
  if(s<0)errs.push([P([[A2,2*g],[-B2,0]]),'Falta el doble del producto; además, el cuadrado del segundo se suma.']);
  return poly(p('Desarrolla: '+X(ex)),sol,'red',errs,
    ['Cuadrado del primero: '+X('('+ax+')^2')+' = '+X(mono(A2,2*g)),'Doble del primero por el segundo: 2 · '+X(ax)+' · '+b+' = '+X(mono(T2,g))+(s<0?', que aquí se resta.':'.'),'Cuadrado del segundo: '+b+'² = '+B2,'Resultado: '+X(sol)],{sub,ex})};

/* ================= ¿qué patrón es? ================= */
const PAT=['Cuadrado de una suma','Cuadrado de una diferencia','Suma por diferencia','Ninguno de los tres'];
G.patron=sub=>{sub=sub||(Math.random()<1/3?pick(['medio','sumacuad']):pick(['suma','dif','sxd']));
  let a,b;do{a=ent(...N3([2,3],[2,7],[5,9]));b=ent(...N3([2,5],[2,9],[7,12]))}while(gcd(a,b)>1);const g=N3(1,1,2),A2=a*a,B2=b*b,ax=mono(a,g);let ex,sol,por_,fin;
  if(sub==='suma'||sub==='dif'){const s=sub==='suma'?1:-1;ex=P([[A2,2*g],[s*2*a*b,g],[B2,0]]);sol=s>0?0:1;fin=X(LADO(a,b,s,g)+'^2');por_=['El doble del producto es 2 · '+X(ax)+' · '+b+' = '+X(mono(2*a*b,g))+': coincide con el término central.']}
  else if(sub==='sxd'){ex=P([[A2,2*g],[-B2,0]]);sol=2;fin=X(LADO(a,b,1,g)+'*'+LADO(a,b,-1,g));por_=['Son dos cuadrados que se restan, sin término central.']}
  else if(sub==='medio'){const s=pick([1,-1]);ex=P([[A2,2*g],[s*a*b,g],[B2,0]]);sol=3;fin='No es ninguno';por_=['El término central tendría que ser '+X(mono(2*a*b,g))+' (en positivo o en negativo), y es '+X(mono(s*a*b,g))+'.']}
  else{ex=P([[A2,2*g],[B2,0]]);sol=3;fin='No es ninguno';por_=['Es una suma de cuadrados: falta el término central y no hay resta.']}
  const nom=PAT[sol]+(sol<3?': '+fin:'');
  return escribe(p('¿Qué patrón es '+X(ex)+'?')+p('En el cuaderno: escribe el nombre del patrón (o «ninguno de los tres») y el motivo. Si es un patrón, escríbelo como cuadrado o como producto.'),nom,
    '<p><b>'+PAT[sol]+'</b></p><p>'+X(mono(A2,2*g))+' = '+X('('+ax+')^2')+' y '+B2+' = '+b+'². '+por_[0]+'</p>'+(sol<3?'<p>'+X(ex)+' = <b>'+fin+'</b></p>':''),
    ['El nombre del patrón, o «ninguno de los tres»','El motivo: qué has mirado en los extremos y en el centro',sol<3?'La expresión escrita como cuadrado o como producto':'Qué le falta o le sobra para ser un patrón'],{sub,ex})};

/* ================= programas de cálculo ================= */
let turno=0;
const progPar=()=>{const a=ent(...N3([2,5],[2,9],[7,15])),m=ent(...N3([2,3],[2,6],[6,9])),c=Math.random()<N3(.8,.5,.1)?0:ent(1,m*a-1);let k;do{k=ent(1,m*a-1)}while(k===c);
  return{quien:pick(['Nora','Hugo','Alma','Bruno']),a,m,c,k,N:ent(...N3([2,5],[3,9],[12,25])),r:m*a-c}};
const progTxt=d=>'<p>'+d.quien+' propone este programa de cálculo:</p><ol><li>Piensa un número.</li><li>Súmale '+d.a+'.</li><li>Multiplica por '+d.m+'.</li><li>Réstale '+d.r+'.</li></ol>';
const progSol=d=>d.c?d.m+'x+'+d.c:d.m+'x';
const progPasos=d=>['Piensa un número: '+X('x'),'Súmale '+d.a+': '+X('x+'+d.a),'Multiplica por '+d.m+', con paréntesis: '+X(d.m+'(x+'+d.a+')'),'Quita el paréntesis: '+X(d.m+'x+'+d.m*d.a),'Réstale '+d.r+': '+X(progSol(d))];
function progExpr(d){const{a,m,r}=d;
  return poly(progTxt(d)+p('Escribe la expresión del resultado, reducida (llama x al número pensado).'),progSol(d),'red',
    [['x+'+a+'*'+m+'-'+r,'Falta el paréntesis: se multiplica todo lo que llevas, no solo el '+a+'.'],
     [m+'x+'+a+'-'+r,'Al multiplicar el paréntesis, el '+m+' multiplica también al '+a+'.'],
     [m+'x+'+m*a,'Falta el último paso.'],[m+'x+'+(m*a+r),'El último paso resta.']],progPasos(d),{sub:'expr',a,m,r})}
function progPorPasos(d){const{a,m,r}=d;
  return{kind:'multi',sol:'',solTxt:X('x+'+a)+'; '+X(m+'(x+'+a+')')+'; '+X(progSol(d)),errs:[],q:()=>progTxt(d)+p('Llama x al número pensado. Escribe la expresión que llevas después de los pasos 2, 3 y 4 (la del 4, reducida).'),
    fields:[{lab:'Tras el paso 2',kind:'poly',sol:'x+'+a,forma:'expr'},{lab:'Tras el paso 3',kind:'poly',sol:m+'(x+'+a+')',forma:'expr'},{lab:'Tras el paso 4, reducida',kind:'poly',sol:progSol(d),forma:'red'}],
    pasos:progPasos(d),dat:{sub:'pasos',a,m,r}}}
function progCambia(d){const{a,m,k,N,r}=d,nuevo=m*a-k,obj=X(m+'x+'+k);
  return{kind:'multi',sol:'',solTxt:'Réstale '+nuevo+'; con '+N+' sale '+(m*N+k),errs:[],
    q:()=>progTxt(d)+p('Cambia solo el paso 4 para que el resultado sea '+obj+'. Después compruébalo: si piensas el '+N+', ¿qué sale con el programa cambiado?'),
    fields:[{lab:'El paso 4 pasa a ser «Réstale»',sol:nuevo},{lab:'Si piensas el '+N+', sale',sol:m*N+k}],
    pasos:['Antes del paso 4 llevas '+X(m+'(x+'+a+')')+' = '+X(m+'x+'+m*a),'Tiene que quedar '+obj+': hay que restar '+m*a+' − '+k+' = <b>'+nuevo+'</b>','Comprueba con '+N+': ('+N+' + '+a+') · '+m+' − '+nuevo+' = '+(m*N+k),'Coincide con '+m+' · '+N+' + '+k+' = '+(m*N+k)],dat:{sub:'cambia',a,m,r,k}}}
G.prog=sub=>{sub=sub||['expr','pasos','cambia'][turno++%3];return({expr:progExpr,pasos:progPorPasos,cambia:progCambia})[sub](progPar())};

/* ================= encuentra el error ================= */
const DESC={doble:'Falta el doble del producto',signo:'No ha cambiado el signo de todos los términos del paréntesis',junta:'Ha juntado términos que no son semejantes',
  reparte:'No ha multiplicado todos los términos del paréntesis',uno:'Falta un 1 dentro del paréntesis',expmul:'Ha multiplicado los exponentes en lugar de sumarlos',
  expsum:'Ha cambiado el exponente al sumar términos semejantes',grados:'Ha juntado términos con distinta parte literal: no son semejantes',coef:'No ha elevado al cuadrado el número'};
const ERRO={
 doble:()=>{const a=ent(...N3([1,2],[1,7],[3,9])),b=ent(...N3([2,5],[2,9],[5,12]));return['('+mono(a,1)+'+'+b+')^2',P([[a*a,2],[b*b,0]]),P([[a*a,2],[2*a*b,1],[b*b,0]])]},
 signo:()=>{const p_=ent(5,9),q=ent(2,4),r=ent(2,9);return[mono(p_,1)+'-('+mono(q,1)+'-'+r+')',mono(p_-q,1)+'-'+r,mono(p_-q,1)+'+'+r]},
 junta:()=>{const a=ent(2,9),b=ent(2,9);return[a+'x+'+b,(a+b)+'x',a+'x+'+b]},
 reparte:()=>{const m=ent(2,7),a=ent(2,6),b=ent(2,9);return[m+'('+a+'x+'+b+')',m*a+'x+'+b,m*a+'x+'+m*b]},
 uno:()=>{const n=ent(2,6),a=ent(2,5),b=ent(2,5);return[P([[n*a,3],[n*b,2],[n,1]]),factor(n,1,P([[a,2],[b,1]])),factor(n,1,P([[a,2],[b,1],[1,0]]))]},
 expmul:()=>{const n=ent(2,3),m=ent(3,4),a=ent(2,6),b=ent(2,6);return[mono(a,n)+'*'+mono(b,m),mono(a*b,n*m),mono(a*b,n+m)]},
 expsum:()=>{const a=ent(...N3([2,5],[2,9],[2,9])),b=ent(...N3([2,5],[2,9],[2,9])),n=ent(2,3);return[mono(a,n)+'+'+mono(b,n),mono(a+b,2*n),mono(a+b,n)]},
 grados:()=>{const a=ent(...N3([2,5],[2,9],[2,9])),b=ent(...N3([2,5],[2,9],[2,9]));return[a+'x^2+'+b+'x',(a+b)+'x^3',a+'x^2+'+b+'x']},
 coef:()=>{const a=ent(2,9);return['('+mono(a,1)+')^2',mono(a,2),mono(a*a,2)]}
};
G.error=sub=>{sub=sub||pick(Object.keys(ERRO));const[izq,mal,bien]=ERRO[sub]();
  const quien=pick(['Nora','Hugo','Alma','Bruno']),igual=sub==='junta'||sub==='grados';
  const bienTxt=igual?X(izq)+' se queda así: no se puede reducir':X(izq)+' = '+X(bien);
  return escribe(p(quien+' ha escrito: '+X(izq)+' = '+X(mal))+p('En el cuaderno: explica con una frase qué ha hecho mal y escribe la igualdad correcta.'),DESC[sub]+'. '+bienTxt,
    '<p><b>El error:</b> '+DESC[sub].charAt(0).toLowerCase()+DESC[sub].slice(1)+'.</p><p><b>Lo correcto:</b> '+bienTxt+'.</p><p><b>Comprobación con x = 3:</b> '+X(izq)+' vale '+A.val(izq,{x:3})[0]+' y '+X(mal)+' vale '+A.val(mal,{x:3})[0]+'.</p>',
    ['Qué ha hecho mal (la misma idea que el modelo, con tus palabras)','La igualdad correcta (o que no se puede reducir)'],{sub,izq,mal})};

/* ================= ¿tiene sentido? ================= */
const dec=x=>String(x).replace('.',',').replace('-',M);
/* cada situación: [enunciado, pregunta, [[opción, correcta, mensaje]], cuenta, lectura] */
const SIT={
 deposito:si=>{const r=ent(3,9),t=ent(4,7),L=r*t,h=si?ent(1,t-2)+.5:t+ent(1,3),v=L-r*h;
  return{h,L,r,v,si,en:'Un depósito tiene '+L+' litros y pierde '+r+' litros cada hora. Quedan '+X(L+'-'+r+'h')+' litros al cabo de h horas.',pr:'¿Tiene sentido usar h = '+dec(h)+'?',
   ok:si?'Sí: el tiempo puede ser un número decimal y todavía queda agua':'No: saldría una cantidad negativa de agua, el depósito ya está vacío',
   mal:si?['No: las horas tienen que ser un número entero','No: saldría una cantidad negativa de agua','Sí: una cantidad negativa de agua también es posible']:['Sí: '+h+' horas es un tiempo normal','No: las horas tienen que ser un número entero','Sí: una cantidad negativa de agua también es posible'],
   cu:L+' − '+r+' · '+dec(h)+' = '+dec(v)}},
 cromos:si=>{const n=pick([4,5,6,8]),q=ent(3,9),C=n*q+(si?0:n/2|0||1),v=C/n;
  return{C,n,v,si:C%n===0,en:'Se reparten '+C+' cromos a partes iguales entre n personas. A cada una le tocan '+X(C+'/n')+' cromos.',pr:'¿Tiene sentido el resultado para n = '+n+'?',
   ok:C%n===0?'Sí: sale un número entero de cromos':'No: la cuenta está bien, pero no se puede repartir un trozo de cromo',
   mal:C%n===0?['No: un reparto siempre deja cromos sueltos','No: la n no puede valer '+n,'No: sale una cantidad negativa']:['Sí: la división se puede hacer','No: la n solo puede ser un número par','No: sale una cantidad negativa'],
   cu:C+' : '+n+' = '+dec(Math.round(v*1000)/1000)}},
 rectangulo:si=>{const d=ent(3,6),b=si?d+ent(1,6):ent(2,d-1),h=b-d,v=4*b-2*d;
  return{b,d,v,si,en:'La base de un rectángulo mide b cm y la altura, '+d+' cm menos que la base. Su perímetro es '+X('4b-'+2*d)+'.',pr:'¿Tiene sentido usar b = '+b+'?',
   ok:si?'Sí: la base y la altura son longitudes positivas':'No: la altura saldría '+(h===0?'cero':'negativa')+(v>0?', aunque el perímetro dé positivo':''),
   mal:si?['No: la altura saldría negativa','No: el perímetro tiene que ser un número impar','No: la base no puede ser mayor que '+d+' cm']:(v>0?['Sí: el perímetro sale positivo','No: el perímetro sale negativo','Sí: la base es un número positivo']:['Sí: la cuenta se puede hacer','No: la base tiene que ser un número par','Sí: la base es un número positivo']),
   cu:'Perímetro: 4 · '+b+' − '+2*d+' = '+dec(v)+'; altura: '+b+' − '+d+' = '+dec(h)}},
 taller:si=>{const v=ent(3,6),n=ent(3,6),g=v*n,p_=si?ent(1,n-1):ent(1,n-1)+.5,res=v*p_-g;
  return{p:p_,precio:v,g,v:res,si,en:'Un taller gasta '+g+' € en material y vende cada pulsera a '+v+' €. Si vende p pulseras, gana '+X(v+'p-'+g)+' euros.',pr:'¿Tiene sentido usar p = '+dec(p_)+'?',
   ok:si?'Sí: el resultado negativo quiere decir que de momento pierde dinero':'No: no se puede vender una fracción de pulsera',
   mal:si?['No: un resultado negativo nunca tiene sentido','No: no se puede vender una fracción de pulsera','Sí: gana dinero con cualquier número de pulseras']:['Sí: la cuenta se puede hacer','No: un resultado negativo nunca tiene sentido','Sí: el número de pulseras puede ser cualquiera'],
   cu:v+' · '+dec(p_)+' − '+g+' = '+dec(res)}},
 temperatura:()=>{const t=ent(4,10),r=ent(2,4),h=ent(Math.floor(t/r)+1,Math.floor(t/r)+3),v=t-r*h;
  return{t,r,h,v,si:true,en:'Una noche de invierno hay '+t+' °C y la temperatura baja '+r+' grados cada hora. Al cabo de h horas hay '+X(t+'-'+r+'h')+' °C.',pr:'¿Tiene sentido el resultado para h = '+h+'?',
   ok:'Sí: una temperatura bajo cero es posible',
   mal:['No: una temperatura no puede ser negativa','No: las horas no pueden ser más que los grados iniciales','No: la temperatura no puede cambiar'],
   cu:t+' − '+r+' · '+h+' = '+dec(v)}},
 autocar:()=>{const c=pick([30,40,50]),q=ent(2,5),N=c*q+pick([c/2,c/5]),v=N/c;
  return{N,c,v,si:false,en:'Van de excursión '+N+' personas en autocares de '+c+' plazas. La cuenta '+X('n/'+c)+' con n personas dice cuántos autocares se llenan.',pr:'¿Cuántos autocares hay que contratar para n = '+N+'?',
   ok:(q+1)+' autocares: el último no va lleno',
   mal:[dec(v)+' autocares: es lo que da la cuenta',q+' autocares: se quita la parte decimal',(q+2)+' autocares: conviene que sobre uno'],
   pi:'No se puede contratar un trozo de autocar, y con '+q+' no caben todos.',
   cu:N+' : '+c+' = '+dec(v)}}
};
G.sentido=sub=>{sub=sub||pick(Object.keys(SIT));const s=SIT[sub](Math.random()<.5);
  return escribe(p(s.en)+p(s.pr)+p('En el cuaderno: haz la cuenta, responde sí o no y explica por qué, hablando de la situación.'),s.ok,
    '<p><b>Cuenta:</b> '+s.cu+'</p>'+(s.pi?'<p>'+s.pi+'</p>':'')+'<p><b>'+s.ok+'.</b></p>',
    ['La cuenta, con su resultado','«Sí» o «no», igual que en el modelo','El porqué, explicado con la situación (no solo con números)'],{sub,d:s})};

/* ---- valores reservados: solo se guarda la huella [longitud, hash de 16 bits] ---- */
const HU=[[4,5137],[5,50092],[6,45838],[7,27362],[7,30968],[7,40356],[7,52989],[7,55461],[8,18107],[8,18941],[8,38022],[8,54311],[9,31602],[9,40566],[10,7345],[11,18957],[12,14793],[12,15984],[12,16267],[12,20675],[12,46151],[12,50075],[13,15675],[13,58831],[14,16929],[16,33743],[16,61230]];
const norm=s=>String(s).replace(/&nbsp;/g,' ').replace(/<sup>\s*(?:<[^>]+>)*([^<]*)(?:<\/[^>]+>)*?\s*<\/sup>/g,'^$1').replace(/<[^>]+>/g,'').replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g,m=>'^'+[...m].map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c)).join('')).replace(/[\s·*]/g,'').replace(/−/g,'-');
const h16=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return(h>>>0)&65535};
const HS=new Set(HU.map(x=>x[0]+':'+x[1])),LN=[...new Set(HU.map(x=>x[0]))];
function reservado(s){const n=norm(s);for(const L of LN)for(let i=0;i+L<=n.length;i++){
    if(i&&/[\d^,]/.test(n[i-1]))continue;if(/[\dx^]/.test(n[i+L]||''))continue;if(HS.has(L+':'+h16(n.substr(i,L))))return true}return false}
/* todo lo que puede llegar a verse de un ejercicio */
function textos(it){const r=[it.q(),it.solTxt,String(it.sol)].concat(it.ops||[],it.opM||[]);
  it.errs.forEach(e=>r.push(String(e.v),e.m));
  if(Array.isArray(it.pasos))r.push(...it.pasos);else it.pasos().forEach(s=>r.push(s.que,...s.lines));
  return r.filter(x=>x!=null)}
function dibuja(id,sub){for(let i=0;i<300;i++){const it=G[id](sub);if(!textos(it).some(reservado))return it}throw new Error('banco UD4: sin ejercicio libre en '+id)}
window.UD4BANCO={G,dibuja,textos,reservado};

/* ================= tipos de práctica ================= */
[['trad','Del texto a la expresión','b1','1.1'],['valor','Valor numérico','b1','1.2'],['reduce','Reducir y ordenar','b4','4.1'],['mono','Operaciones con monomios','b3','3'],
 ['resta','Restar polinomios','b5','5.1'],['prod','Multiplicar polinomios','b5','5.3'],['divide','Dividir entre un monomio','b5b','5.4'],['fcomun','Sacar factor común','b5b','5.5'],['partes','Grado y término independiente','b5','5.1'],['notables','Igualdades notables','b6','6'],
 ['patron','¿Qué patrón es?','b6b','6.4'],['prog','Programas de cálculo','b7','7.1'],['error','Encuentra el error','b6'],['sentido','¿Tiene sentido?','b7']]
 .forEach(([id,nom,cq,ep])=>H.tipo({id,nom,cq,ep,gen:()=>dibuja(id)}));

/* ================= simulacro: los mismos 8 ejercicios y 21 apartados que el examen, con otros números ================= */
const libre=f=>{for(let i=0;i<300;i++){const r=f();if(![].concat(r).some(it=>textos(it).some(reservado)))return r}throw new Error('banco UD4: simulacro sin ejercicio libre')};
const semilla=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
function ej2(){const{S,T,R}=NV===2?dosPol():polNivel(),x=pick(N3([-2],[-3,-2],[-5,-4])),s=[[ent(...N3([2,3],[2,4],[2,4])),N3(1,1,2)],[-ent(...N3([1,3],[1,5],[4,9])),0]],M2=junta(por(s,T)),val=S.reduce((v,[c,g])=>v+c*Math.pow(x,g),0),q=p('');
  const a=restaMulti(S,T,R,'Calcula P(x) − Q(x). Escribe también su grado y su término independiente.');
  const b=poly('Multiplica y reduce: '+X('('+P(s)+')')+' · Q(x).',P(M2),'red',[[P(junta(por([s[0]],T))),'Falta multiplicar por el segundo término del paréntesis.'],[P(junta(por([s[0]],T).concat(neg(por([s[1]],T))))),'El segundo término es negativo: cambia los signos de sus productos.']],
    [X(mono(s[0][0],s[0][1]))+' por Q(x): '+X(P(por([s[0]],T))),X(mono(s[1][0],0))+' por Q(x): '+X(P(por([s[1]],T))),'Se juntan los semejantes: '+X(P(M2))],{});
  const c=num('Calcula P('+sg(x)+'). Escribe en el cuaderno la sustitución con paréntesis.',val,[[S.reduce((v,[k,g])=>v+k*Math.pow(-x,g),0),'x vale '+sg(x)+', con el signo menos.']],
    [['Sustituye la x por '+sg(x)+', con paréntesis.',S.map(([k,g],i)=>(k<0?' − ':i?' + ':'')+(g?Math.abs(k)+' · ('+sg(x)+')'+(g>1?'<sup>'+g+'</sup>':''):Math.abs(k))).join('')],['Calcula.','= <b>'+sg(val)+'</b>']],{});
  return{dado:'P(x) = '+X(P(S))+'<br>Q(x) = '+X(P(T)),items:[a,b,c]}}
function polNivel(){let S,T,R,i=0;do{
  if(NV===1){S=[[ent(1,4),2],[nz(1,5),1],[nz(1,6),0]];T=[[ent(1,3),1],[nz(1,5),0]]}
  else{S=[[ent(3,7),4],[nz(2,9),2],[nz(2,9),1],[nz(3,12),0]];T=[[ent(2,6),3],[nz(2,8),2],[nz(2,9),0]]}
  R=junta(S.concat(neg(T)))}while((R.length<(NV===1?2:3)||R[0][1]===0)&&++i<200);return{S,T,R}}
const distintos=(n,L)=>shuf(L).slice(0,n);
const EST=[{id:1,t:'Del texto a la expresión'},{id:2,t:'Operaciones con polinomios'},{id:3,t:'Igualdades notables'},{id:4,t:'Factor común'},{id:5,t:'¿Qué patrón es?'},{id:6,t:'Programa de cálculo'},{id:7,t:'Encuentra el error'},{id:8,t:'¿Tiene sentido?'}];
const enunDe=it=>it.q().replace(/En el cuaderno: (\S)/,(z,c)=>c.toUpperCase());
const TRN={1:['doblemas','triple','cuadmas','parte','horas','ahorro','cromos','entradas'],3:['doblesuma','mitadsuma','cuadsuma','rect','edad','siguiente','reparto','parte','entradas']};
const PISTA={trad:'Lee por partes: primero qué número es la letra y después qué le hacen, en orden. «De la suma» o «del conjunto» pide paréntesis.',
  partes:'El menos de delante del paréntesis cambia el signo de todos sus términos. Después junta solo los semejantes.',
  prod:'Cada término del primer factor multiplica a todos los de Q(x). Los coeficientes se multiplican y los exponentes se suman.',
  valor:'Sustituye cada x por el número entre paréntesis. Primero las potencias, después los productos y al final sumas y restas.',
  notables:'(a + b)² = a² + 2ab + b²; (a − b)² = a² − 2ab + b²; (a + b)(a − b) = a² − b².',
  fcomun:'Busca el mayor número que divide a todos los coeficientes y las letras que se repiten, con el menor exponente. Comprueba multiplicando.',
  patron:'Mira si los extremos son cuadrados. Si hay término central, compáralo con el doble del producto.',
  prog:'Escribe la expresión paso a paso, empezando por x. Antes de multiplicar, pon paréntesis.',
  error:'Prueba con x = 3 los dos lados. Después busca en qué paso deja de ser igual.',
  sentido:'Haz la cuenta y pregúntate si ese número puede pasar en la situación.'};
const simNiv=seed=>{const v=seed>=1e9?Math.floor(seed/1e9):2;return v===1||v===3?v:2};
function simGen(seed){const R0=Math.random;Math.random=semilla(seed);NV=simNiv(seed);
  try{
    const it=(k,pr,ex)=>({k,pr,ex}),x=(pr,ex)=>it(ex.kind==='escribe'?'esc':ex.kind==='num'?'num':'x',pr,ex),lib=(id,sub)=>dibuja(id,sub);
    const dos=libre(()=>{const e=ej2();e.items.dado=e.dado;return e.items});
    const pd=libre(()=>{const d=progPar();return[progPorPasos(d),progCambia(d)]});
    const G8b=Math.random()<.5?['taller',false]:['deposito',true];
    const sentido=(sub,si)=>libre(()=>{const s=SIT[sub](si);return escribe(p(s.en)+p(s.pr)+p('En el cuaderno: haz la cuenta, responde sí o no y explica por qué, hablando de la situación.'),s.ok,'<p><b>Cuenta:</b> '+s.cu+'</p>'+(s.pi?'<p>'+s.pi+'</p>':'')+'<p><b>'+s.ok+'.</b></p>',['La cuenta, con su resultado','«Sí» o «no», igual que en el modelo','El porqué, explicado con la situación'],{sub})});
    const cont=[
      distintos(4,TRN[NV]||['doblemas','doblesuma','parte','entradas','horas','triple','mitadsuma','cuadmas','cuadsuma','cromos','ahorro','rect','edad','siguiente','reparto']).map(k=>x('trad',lib('trad',k))),
      [x('partes',dos[0]),x('prod',dos[1]),x('valor',dos[2])],
      ['suma','dif','sxd'].map(k=>x('notables',lib('notables',k))),
      ['x','xy'].map(k=>x('fcomun',lib('fcomun',k))),
      shuf([pick(['suma','dif']),'sxd',NV===3?'medio':pick(['medio','sumacuad'])]).map(k=>x('patron',lib('patron',k))),
      pd.map(e=>x('prog',e)),
      (NV===3?[pick(['signo','uno','reparte']),pick(['coef','expmul'])]:['doble',pick(['grados','expsum'])]).map(k=>x('error',lib('error',k))),
      NV===1?[x('sentido',sentido('temperatura',true)),x('sentido',sentido('cromos',true))]:
      NV===3?[x('sentido',sentido('autocar',false)),x('sentido',sentido(pick(['rectangulo','deposito','taller']),false))]:
      [x('sentido',sentido('temperatura',true)),x('sentido',sentido(G8b[0],G8b[1]))]];
    const secs=EST.map((e,i)=>({id:e.id,n:e.id,t:e.t,pts:cont[i].length,nota:i===1?'<b class="ud4-dado">'+dos.dado+'</b>':'',
      items:cont[i].map((o,j)=>Object.assign(o,{id:e.id+'abcd'[j],enun:enunDe(o.ex)},NV===1?{pista:PISTA[o.pr]}:{}))}));
    return{secs,niv:NV}
  }finally{Math.random=R0;NV=2}}
const simAps=S=>{const L=[];S.secs.forEach(s=>s.items.forEach(it=>L.push({id:it.id,ej:s.id,max:1,pr:it.pr,k:it.k,ex:it.ex})));return L};
if(H.simulacro)H.simulacro({simGen,simAps,simEstructura:EST,simTot:21,simTitulo:'Simulacro de la unidad 4',
  simCorto:'<b>Simulacro de 45 minutos</b> con los 8 ejercicios y 21 apartados del examen de la unidad. Cada vez salen números distintos. Eliges nivel: Con ayudas, Tipo examen o Reto.',
  simNiveles:{1:{nom:'Con ayudas',desc:'Una pista 💡 en cada apartado y números más sencillos. No da nota.'},2:{nom:'Tipo examen',desc:'Los 8 ejercicios del examen, con nota sobre 10. Es el nivel del examen.'},3:{nom:'Reto',desc:'Más difícil que el examen a propósito: números más grandes, exponentes más altos y errores más escondidos.'},
   aviso:'El examen real será como Tipo examen.',sube:'Vas bien: ya puedes probar el nivel Tipo examen, sin pistas.',repite:'Repite el simulacro fijándote en tus fallos.',practica:'Practica por tipo los ejercicios que has fallado y vuelve a intentarlo.',
   aReto:'Buen resultado. ¿Quieres probar el Reto? Es más difícil que el examen a propósito.',avisoReto:'Más difícil que el examen a propósito: no compares esta nota con la del examen, úsala para ver qué te falta.',sinNota:'Con ayudas no da nota: sirve para practicar con apoyo.'},
  simDesc:'Los mismos ejercicios que tendrá el examen (8 ejercicios, 21 apartados), con otros números. 45 minutos.',
  simIntro:'<ul class="uso"><li>Haz las operaciones en el cuaderno, <b>sin apuntes</b> y con calculadora, como en el examen.</li><li>Puedes escribir cada respuesta <b>sobre la marcha o al final</b>, como prefieras. Se guardan solas.</li><li>Cuando termines, o se acabe el tiempo, pulsa «He terminado»: se para el reloj y puedes completar lo que falte.</li><li>Las explicaciones las comparas con una respuesta modelo y marcas lo que has puesto.</li><li>El reloj sigue aunque cambies de pantalla. Al llegar a 0 te avisa, pero puedes seguir: se anota el tiempo extra.</li></ul>',
  simAviso:'La nota es orientativa: las explicaciones las marcas tú, y en el examen también puntúa el desarrollo (un resultado sin desarrollo vale 0).'});
})();
