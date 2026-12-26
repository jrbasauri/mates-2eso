/* UD4 Mt · banco.js: práctica por tipo de la unidad. Los ejercicios se generan con números nuevos cada vez. Sin simulacro. */
(function(){'use strict';
const H=window.UDH,A=H.A;
const X=t=>A.fmt(t);
const M='−',sg=n=>String(n).replace('-',M),par=n=>n<0?'('+sg(n)+')':String(n);
const ent=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=L=>L[ent(0,L.length-1)];
const shuf=L=>{L=L.slice();for(let i=L.length-1;i>0;i--){const j=ent(0,i),t=L[i];L[i]=L[j];L[j]=t}return L};
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a};
const nz=(a,b)=>pick([-1,1])*ent(a,b);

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
G.fcomun=()=>{const n=ent(2,6),g=ent(1,2),m=pick([1,-1]);let a,b,i=0;
  do{a=ent(2,5);b=nz(2,5)}while(i++<50&&gcd(a,b)>1&&Math.random()<.5);
  const D=[[a,2],[b,1],[m,0]],E=por([[n,g]],D),ex=P(E),sol=factor(n,g,P(D)),f=mono(n,g);
  const errs=[[factor(n,g,P(D.slice(0,2))),'Falta el 1 dentro del paréntesis: ese término también se divide entre el factor común.'],
    [factor(n,g,P([D[0],D[1],[-m,0]])),'Revisa el signo del último término de dentro.'],
    [factor(n,g,P(E)),'Has copiado los términos sin dividirlos entre el factor común.'],
    [factor(n,g,P([[a,2+g],[b,1+g],[m,g]])),'Al dividir entre el factor común, también se restan los exponentes.']];
  return poly(p('Saca el mayor factor común:')+p(X(ex)),sol,'prod',errs,
    ['El mayor número que divide a los tres coeficientes es '+n+'.','La letra que está en los tres, con el menor exponente: '+X(mono(1,g))+'. Factor común: '+X(f)]
    .concat(E.map(t=>X('('+mono(t[0],t[1])+'):('+f+')')+' = '+X(mono(t[0]/n,t[1]-g))),['Resultado: '+X(sol),'Comprueba: al multiplicar tiene que salir '+X(ex)]),{ex})};

/* ================= igualdades notables ================= */
const LADO=(a,b,s)=>'('+mono(a,1)+(s<0?'-':'+')+b+')';
G.notables=sub=>{sub=sub||pick(['suma','dif','sxd']);const a=ent(1,7),b=ent(1,9),ax=mono(a,1),A2=a*a,B2=b*b,T2=2*a*b;
  if(sub==='sxd'){const ex=LADO(a,b,1)+'*'+LADO(a,b,-1),sol=P([[A2,2],[-B2,0]]);
    return poly(p('Desarrolla: '+X(ex)),sol,'red',[[P([[A2,2],[B2,0]]),'Suma por diferencia da la diferencia de los cuadrados: el segundo cuadrado se resta.'],[P([[a,2],[-B2,0]]),'El coeficiente también va al cuadrado: ('+a+'x)² = '+A2+'x².'],[P([[A2,2],[-T2,1],[-B2,0]]),'Los dos términos con x se anulan.'],[P([[A2,2],[-b,0]]),'El segundo término también va al cuadrado.']],
      ['Es suma por diferencia: cuadrado del primero menos cuadrado del segundo.','Primero al cuadrado: '+X('('+ax+')^2')+' = '+X(mono(A2,2)),'Segundo al cuadrado: '+b+'² = '+B2,'Resultado: '+X(sol)],{sub,ex})}
  const s=sub==='suma'?1:-1,ex=LADO(a,b,s)+'^2',sol=P([[A2,2],[s*T2,1],[B2,0]]);
  const errs=[[P([[A2,2],[s*B2,0]]),'Falta el doble del producto: el cuadrado no se reparte entre los dos términos.'],
    [P([[a,2],[s*T2,1],[B2,0]]),'El coeficiente también va al cuadrado: ('+a+'x)² = '+A2+'x².'],
    [P([[A2,2],[s*a*b,1],[B2,0]]),'El término central es el doble del producto.'],
    [P([[A2,2],[s*T2,1],[-B2,0]]),'El último término es un cuadrado: no puede ser negativo.']];
  if(s<0)errs.push([P([[A2,2],[-B2,0]]),'Falta el doble del producto; además, el cuadrado del segundo se suma.']);
  return poly(p('Desarrolla: '+X(ex)),sol,'red',errs,
    ['Cuadrado del primero: '+X('('+ax+')^2')+' = '+X(mono(A2,2)),'Doble del primero por el segundo: 2 · '+X(ax)+' · '+b+' = '+X(mono(T2,1))+(s<0?', que aquí se resta.':'.'),'Cuadrado del segundo: '+b+'² = '+B2,'Resultado: '+X(sol)],{sub,ex})};

/* ================= ¿qué patrón es? ================= */
const PAT=['Cuadrado de una suma','Cuadrado de una diferencia','Suma por diferencia','Ninguno de los tres'];
G.patron=sub=>{sub=sub||(Math.random()<1/3?pick(['medio','sumacuad']):pick(['suma','dif','sxd']));
  let a,b;do{a=ent(2,7);b=ent(2,9)}while(gcd(a,b)>1);const A2=a*a,B2=b*b,ax=mono(a,1);let ex,sol,por_,fin;
  if(sub==='suma'||sub==='dif'){const s=sub==='suma'?1:-1;ex=P([[A2,2],[s*2*a*b,1],[B2,0]]);sol=s>0?0:1;fin=X(LADO(a,b,s)+'^2');por_=['El doble del producto es 2 · '+X(ax)+' · '+b+' = '+X(mono(2*a*b,1))+': coincide con el término central.']}
  else if(sub==='sxd'){ex=P([[A2,2],[-B2,0]]);sol=2;fin=X(LADO(a,b,1)+'*'+LADO(a,b,-1));por_=['Son dos cuadrados que se restan, sin término central.']}
  else if(sub==='medio'){const s=pick([1,-1]);ex=P([[A2,2],[s*a*b,1],[B2,0]]);sol=3;fin='No es ninguno';por_=['El término central tendría que ser '+X(mono(2*a*b,1))+' (en positivo o en negativo), y es '+X(mono(s*a*b,1))+'.']}
  else{ex=P([[A2,2],[B2,0]]);sol=3;fin='No es ninguno';por_=['Es una suma de cuadrados: falta el término central y no hay resta.']}
  const msg=i=>sol===3?(sub==='medio'?'Calcula el doble del producto y compáralo con el término central.':'Para suma por diferencia los dos cuadrados tienen que restarse.')
    :i===3?'Sí cumple un patrón: comprueba los extremos y el término central.':sol===2?'No hay término central: no es el cuadrado de un binomio.':i===2?'Suma por diferencia solo tiene dos términos.':'Fíjate en el signo del término central.';
  return opc(p('¿Qué patrón es '+X(ex)+'?'),PAT.map((t,i)=>[t,i===sol,i===sol?'':msg(i)]),
    [['¿Son cuadrados los extremos?',X(mono(A2,2))+' = '+X('('+ax+')^2')+' y '+B2+' = '+b+'²'],['¿Y el centro?',por_[0]],['Conclusión.','<b>'+PAT[sol]+'</b>'+(sol<3?': '+fin:'')]],{sub,ex},true)};

/* ================= programas de cálculo ================= */
let turno=0;
G.prog=sub=>{sub=sub||(turno++%2?'cambia':'expr');const quien=pick(['Nora','Hugo','Alma','Bruno']),a=ent(2,9),m=ent(2,6),c=Math.random()<.5?0:ent(1,m*a-1),r=m*a-c,sol=c?m+'x+'+c:m+'x';
  const prog='<p>'+quien+' propone este programa de cálculo:</p><ol><li>Piensa un número.</li><li>Súmale '+a+'.</li><li>Multiplica por '+m+'.</li><li>Réstale '+r+'.</li></ol>';
  const pasos=['Piensa un número: '+X('x'),'Súmale '+a+': '+X('x+'+a),'Multiplica por '+m+', con paréntesis: '+X(m+'(x+'+a+')'),'Quita el paréntesis: '+X(m+'x+'+m*a),'Réstale '+r+': '+X(sol)];
  if(sub==='expr')return poly(prog+p('Escribe la expresión del resultado, reducida (llama x al número pensado).'),sol,'red',
    [['x+'+a+'*'+m+'-'+r,'Falta el paréntesis: se multiplica todo lo que llevas, no solo el '+a+'.'],
     [m+'x+'+a+'-'+r,'Al multiplicar el paréntesis, el '+m+' multiplica también al '+a+'.'],
     [m+'x+'+m*a,'Falta el último paso.'],[m+'x+'+(m*a+r),'El último paso resta.']],pasos,{sub,a,m,r});
  let k;do{k=ent(1,m*a-1)}while(k===c);const nuevo=m*a-k;
  return num(prog+p('Cambia solo el último paso para que el resultado sea '+X(m+'x+'+k)+'. El último paso pasa a ser «Réstale…». ¿Qué número va?'),nuevo,
    [[k,'Ese es el número que tiene que quedar, no el que se resta.'],[m*a+k,'Restar más deja menos: hay que restar lo que sobra hasta '+k+'.'],[r,'Con ese número sale el resultado del programa original.'],[a-k,'Antes de restar, el '+m+' multiplica también al '+a+'.']],
    [['Escribe lo que llevas antes del último paso.',X(m+'(x+'+a+')')+' = '+X(m+'x+'+m*a)],['Tiene que quedar '+X(m+'x+'+k)+'.',X(m*a+'')+' − ? = '+k],['Calcula el número que se resta.',m*a+' − '+k+' = <b>'+nuevo+'</b>']],{sub,a,m,r,k})};

/* ================= encuentra el error ================= */
const DESC={doble:'Falta el doble del producto',signo:'No ha cambiado el signo de todos los términos del paréntesis',junta:'Ha juntado términos que no son semejantes',
  reparte:'No ha multiplicado todos los términos del paréntesis',uno:'Falta un 1 dentro del paréntesis',expmul:'Ha multiplicado los exponentes en lugar de sumarlos',
  expsum:'Ha cambiado el exponente al sumar términos semejantes',coef:'No ha elevado al cuadrado el número'};
const ERRO={
 doble:()=>{const a=ent(1,7),b=ent(2,9);return['('+mono(a,1)+'+'+b+')^2',P([[a*a,2],[b*b,0]]),P([[a*a,2],[2*a*b,1],[b*b,0]])]},
 signo:()=>{const p_=ent(5,9),q=ent(2,4),r=ent(2,9);return[mono(p_,1)+'-('+mono(q,1)+'-'+r+')',mono(p_-q,1)+'-'+r,mono(p_-q,1)+'+'+r]},
 junta:()=>{const a=ent(2,9),b=ent(2,9);return[a+'x+'+b,(a+b)+'x',a+'x+'+b]},
 reparte:()=>{const m=ent(2,7),a=ent(2,6),b=ent(2,9);return[m+'('+a+'x+'+b+')',m*a+'x+'+b,m*a+'x+'+m*b]},
 uno:()=>{const n=ent(2,6),a=ent(2,5),b=ent(2,5);return[P([[n*a,3],[n*b,2],[n,1]]),factor(n,1,P([[a,2],[b,1]])),factor(n,1,P([[a,2],[b,1],[1,0]]))]},
 expmul:()=>{const n=ent(2,3),m=ent(3,4),a=ent(2,6),b=ent(2,6);return[mono(a,n)+'*'+mono(b,m),mono(a*b,n*m),mono(a*b,n+m)]},
 expsum:()=>{const a=ent(2,9),b=ent(2,9),n=ent(2,3);return[mono(a,n)+'+'+mono(b,n),mono(a+b,2*n),mono(a+b,n)]},
 coef:()=>{const a=ent(2,9);return['('+mono(a,1)+')^2',mono(a,2),mono(a*a,2)]}
};
G.error=sub=>{sub=sub||pick(Object.keys(ERRO));const[izq,mal,bien]=ERRO[sub]();
  const otros=shuf(Object.keys(DESC).filter(k=>k!==sub)).slice(0,3);
  const quien=pick(['Nora','Hugo','Alma','Bruno']);
  const L=[[DESC[sub],true,'']].concat(otros.map(k=>[DESC[k],false,'Eso no es lo que ha pasado aquí. Haz tú la operación y compara línea a línea.']));
  const igual=sub==='junta';
  return opc(p(quien+' ha escrito: '+X(izq)+' = '+X(mal))+p('¿Cuál es el error?'),L,
    [['El error.','<b>'+DESC[sub]+'</b>.'],['Lo correcto.',igual?X(izq)+' <b>se queda así</b>: no se puede reducir.':X(izq)+' = <b>'+X(bien)+'</b>'],['Comprueba con x = 3.',X(izq)+' vale '+A.val(izq,{x:3})[0]+' y '+X(mal)+' vale '+A.val(mal,{x:3})[0]+'.']],{sub,izq,mal})};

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
  const L=[[s.ok,true,'']].concat(s.mal.map(t=>[t,false,'Calcula el resultado y piensa qué significa en esta situación.']));
  return opc(p(s.en)+p(s.pr),L,[['Calcula.',s.cu],['Piensa qué significa en la situación.',s.pi||(s.si?'El valor y el resultado son posibles.':'Algo no es posible en la realidad.')],['Decide.','<b>'+s.ok+'</b>']],{sub,d:s})};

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
 ['resta','Restar polinomios','b5','5.1'],['prod','Multiplicar polinomios','b5','5.3'],['divide','Dividir entre un monomio','b5b','5.4'],['fcomun','Sacar factor común','b5b','5.5'],['notables','Igualdades notables','b6','6'],
 ['patron','¿Qué patrón es?','b6b','6.4'],['prog','Programas de cálculo','b7','7.1'],['error','Encuentra el error'],['sentido','¿Tiene sentido?']]
 .forEach(([id,nom,cq,ep])=>H.tipo({id,nom,cq,ep,gen:()=>dibuja(id)}));
})();
