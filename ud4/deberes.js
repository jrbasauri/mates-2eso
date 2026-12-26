/* UD4 Mt · deberes con números propios (lunes, miércoles y viernes).
   No hay fechas en este archivo: cada tarea se abre por grupo desde apertura.js, con los epígrafes que consten como dados.
   En modo prueba (#test) salen las 8 tareas previstas, para revisarlas. */
(function(){
'use strict';
const A=UDH.A;
const rng=s=>()=>{s=(s+0x6D2B79F5)>>>0;let t=s;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296};

const EP={'1.1':'lenguaje algebraico','1.2':'valor numérico','1.3':'programas de cálculo','2.1':'partes y grado','2.2':'semejantes y opuestos',
  '3.1':'suma y resta de monomios','3.2':'producto y división de monomios','4.1':'reducir y ordenar','4.2':'valor numérico de un polinomio',
  '5.1':'suma y resta de polinomios','5.2':'monomio por polinomio','5.3':'producto de polinomios','5.4':'división entre un monomio','5.5':'factor común',
  '6.1':'cuadrado de una suma','6.2':'cuadrado de una diferencia','6.3':'suma por diferencia','6.4':'reconocer el patrón',
  '7.1':'programas de cálculo','7.2':'¿tiene sentido el resultado?'};

/* ---------- formato ---------- */
const sg=v=>String(v).replace('-','−');
const M=e=>'<b>'+A.fmt(e,{col:1})+'</b>';   /* bloques 1 a 5b, con colores */
const N=e=>'<b>'+A.fmt(e)+'</b>';           /* igualdades notables, sin color */
const T=(c,l)=>!l?String(c):c===1?l:c===-1?'-'+l:c+l;
const S=L=>L.filter(t=>t[0]!==0).map((t,i)=>{const s=T(t[0],t[1]);return i&&s[0]!=='-'?'+'+s:s}).join('')||'0';
const par=v=>v<0?'(−'+(-v)+')':String(v);

/* ---------- tipos de respuesta ---------- */
/* expresión: errs = [[expresión equivocada, mensaje]]; se descartan las que coinciden con la solución */
const expr=(et,sol,errs,pista,proc,forma)=>({tipo:'poly',et:et,sol:sol,forma:forma||'red',errs:errs.filter(x=>!A.eq(x[0],sol)).map(x=>({v:x[0],m:x[1]})),pista:pista,proc:proc});
const num=(et,sol,errs,pista,proc)=>{const msg={},trn=[];errs.forEach((x,i)=>{if(x[0]===sol||trn.some(t=>t[0]===x[0]))return;trn.push([x[0],'u_'+i]);msg['u_'+i]=x[1]});return{tipo:'num',et:et,sol:sol,trn:trn,msg:msg,pista:pista,proc:proc}};
/* opciones: la primera es la buena; se barajan */
const opc=(R,et,ops,pista,proc)=>{const o=ops.map((x,i)=>({t:x[0],m:x[1],ok:!i}));for(let i=o.length-1;i>0;i--){const j=Math.floor(R()*(i+1)),t=o[i];o[i]=o[j];o[j]=t}
  const oc={},msg={};o.forEach((x,i)=>{if(!x.ok){oc[i]='u_'+i;msg['u_'+i]=x.m}});return{tipo:'opc',et:et,ops:o.map(x=>x.t),sol:o.findIndex(x=>x.ok),oc:oc,msg:msg,pista:pista,proc:proc}};

/* ---------- un generador por epígrafe: f(R, ent, uno) ---------- */
const G={
'1.1':(R,ent,uno)=>{const k=ent(3,9),f=ent(0,3);
  const F=[['El doble de un número, más '+k,'2x+'+k,[['2(x+'+k+')','Eso es el doble de la suma. Aquí solo se dobla el número.'],['x^2+'+k,'El doble es multiplicar por 2; no es el cuadrado.']],'Primero el doble, 2x; después se suma '+k+'.'],
    ['El triple de la suma de un número y '+k,'3(x+'+k+')',[['3x+'+k,'Falta el paréntesis: el triple afecta a toda la suma.'],['x+'+3*k,'El triple afecta también a la x.']],'La última operación es triplicar: la suma va entre paréntesis.'],
    ['La mitad de un número, menos '+k,'x/2-'+k,[['(x-'+k+')/2','Así se divide toda la resta. Primero es la mitad y después se resta.'],['2x-'+k,'La mitad es dividir entre 2.']],'Primero x/2; después se resta '+k+'.'],
    ['El cuadrado de un número, menos su doble','x^2-2x',[['2x-2x','El cuadrado es x · x, no 2x.'],['x^2-2','El doble es el del número: 2x.']],'Cuadrado: x². Doble: 2x. Se restan.']][f];
  return expr('Escribe con x: «'+F[0]+'».',F[1],F[2],'Piensa cuál es la última operación que se hace.',F[3],'expr')},
'1.2':(R,ent)=>{const v=ent(2,6),a=ent(2,4),c=ent(2,9),r=a*v*v+c,e=S([[a,'x^2'],[c,'']]);
  return num('Calcula el valor de '+M(e)+' para x = −'+v+'.',r,[[-r+2*c,'Al sustituir, (−'+v+')² = '+v*v+', positivo. Pon el número entre paréntesis.'],[(a*v)*(a*v)+c,'El cuadrado es solo de la x, no de '+a+'x.'],[2*a*v+c,'El cuadrado no es multiplicar por 2.'],[-2*a*v+c,'El cuadrado no es multiplicar por 2.']],
    'Sustituye la x por (−'+v+'), con paréntesis.',a+' · (−'+v+')² + '+c+' = '+a+' · '+v*v+' + '+c+' = '+r+'.')},
'1.3':(R,ent)=>{const k=ent(4,9),m=ent(3,6),mas=R()<.5,op=mas?'+':'-';
  return expr('Piensa un número x, '+(mas?'súmale ':'réstale ')+k+' y multiplica el resultado por '+m+'. Escribe la expresión.',m+'(x'+op+k+')',
    [['x'+op+m*k,'Así solo se multiplica el '+k+'. Se multiplica todo lo anterior.'],[m+'x'+op+k,'Así solo se multiplica el número pensado. Falta multiplicar el '+k+'.']],
    'Lo que hay antes de multiplicar va entre paréntesis.','Primero x '+sg(op)+' '+k+'; después, todo por '+m+': '+m+'(x '+sg(op)+' '+k+').','expr')},
'2.1':(R,ent)=>{const c=(R()<.5?-1:1)*ent(2,9),m=ent(2,5);let p=ent(1,3);if(p===m)p=1;const e=T(c,'x^'+m+'y'+(p>1?'^'+p:'')),g=m+p;
  return num('¿Cuál es el grado de '+M(e)+'?',g,[[m,'Falta sumar el exponente de la y'+(p===1?', que es 1 aunque no se escriba.':'.')],[c,'Eso es el coeficiente. El grado sale de los exponentes.'],[m*p,'Los exponentes se suman, no se multiplican.']],
    'El grado es la suma de los exponentes de las letras.',m+' + '+p+' = '+g+'.')},
'2.2':(R,ent)=>{const c=ent(2,9),d=ent(2,9),v=[['a','b'],['x','y'],['m','n']][ent(0,2)],p=v[0],q=v[1],base=c+p+'^2'+q;
  return opc(R,'¿Cuál es semejante a '+M(base)+'?',[[A.fmt('-'+d+q+p+'^2'),''],[A.fmt(c+p+q+'^2'),'El cuadrado está en otra letra: la parte literal no es la misma.'],[A.fmt(c+p+'^2'),'Le falta la letra '+q+'. Tener el mismo coeficiente no basta.']],
    'Tapa los números y compara solo las letras con sus exponentes.','Misma parte literal: '+p+'²'+q+' y '+q+p+'². El orden de las letras no importa.')},
'3.1':(R,ent)=>{const a=ent(5,9),b=ent(2,4),c=ent(2,9),d=ent(2,9),e=a+'x^2+'+c+'x-'+b+'x^2+'+d+'x',sol=S([[a-b,'x^2'],[c+d,'x']]);
  return expr('Reduce: '+M(e),sol,[[S([[a+b,'x^2'],[c+d,'x']]),'El −'+b+'x² resta: lleva su signo.'],[S([[a-b+c+d,'x^3']]),'x² y x no son semejantes: no se juntan.'],[S([[a-b,'x^4'],[c+d,'x^2']]),'Al sumar, los exponentes no cambian.']],
    'Junta por un lado los x² y por otro los x.',a+'x² − '+b+'x² = '+(a-b)+'x² y '+c+'x + '+d+'x = '+(c+d)+'x.')},
'3.2':(R,ent)=>{const a=ent(2,6),b=ent(2,6),m=ent(2,4),p=ent(2,3);
  if(R()<.5){const e='('+a+'x^'+m+')*(-'+b+'x^'+p+')',sol=(-a*b)+'x^'+(m+p);
    return expr('Calcula: '+M(e),sol,[[a*b+'x^'+(m+p),'Falta el signo: positivo por negativo es negativo.'],[(-a*b)+'x^'+m*p,'Los exponentes se suman, no se multiplican.'],[(a-b)+'x^'+(m+p),'Los coeficientes se multiplican.']],
      'Signos, números y, después, exponentes.',a+' · (−'+b+') = '+(-a*b)+' y '+m+' + '+p+' = '+(m+p)+'.')}
  const t=m+p,e=a*b+'x^'+t+':('+b+'x^'+p+')',sol=a+'x^'+m;
  return expr('Calcula: '+M(e),sol,[[a+'x^'+(t+p),'Al dividir, los exponentes se restan.'],[(a*b-b)+'x^'+m,'Los coeficientes se dividen, no se restan.']],
    'Divide los números y resta los exponentes.',a*b+' : '+b+' = '+a+' y '+t+' − '+p+' = '+m+'.')},
'4.1':(R,ent)=>{const a=ent(2,6),b=ent(2,8),c=ent(2,8),f=ent(2,9);let d=ent(1,7);if(d===b)d=9;
  const e=S([[b,'x'],[-f,''],[a,'x^3'],[-(b+d),'x'],[c,'x^2']]),sol=S([[a,'x^3'],[c,'x^2'],[-d,'x'],[-f,'']]);
  return expr('Reduce y ordena: '+M(e),sol,[[S([[a,'x^3'],[c,'x^2'],[2*b+d,'x'],[-f,'']]),'El −'+(b+d)+'x lleva su signo.'],[S([[a+c,'x^5'],[-d,'x'],[-f,'']]),'x³ y x² no son semejantes.']],
    'Junta los semejantes, cada uno con su signo, y ordena de mayor a menor grado.',b+'x − '+(b+d)+'x = '+sg(-d)+'x. Resultado: '+A.fmt(sol)+'.')},
'4.2':(R,ent)=>{const v=ent(2,4),a=ent(2,5),b=ent(2,6),c=ent(2,9),e=S([[a,'x^3'],[-b,'x'],[c,'']]),r=-a*v*v*v+b*v+c;
  return num('P(x) = '+M(e)+'. Calcula P(−'+v+').',r,[[a*v*v*v+b*v+c,'(−'+v+')³ es negativo: tres signos menos dan menos.'],[-a*v*v*v-b*v+c,'−'+b+' · (−'+v+') es positivo.']],
    'Sustituye x por (−'+v+') y calcula primero la potencia.',a+' · (−'+v+')³ − '+b+' · (−'+v+') + '+c+' = '+sg(-a*v*v*v)+' + '+b*v+' + '+c+' = '+sg(r)+'.')},
'5.1':(R,ent)=>{const a=ent(6,9),b=ent(5,7),c=ent(6,9),d=ent(2,4),f=ent(2,4),g=ent(2,5),P=S([[a,'x^2'],[-b,'x'],[c,'']]),Q=S([[d,'x^2'],[-f,'x'],[-g,'']]),sol=S([[a-d,'x^2'],[f-b,'x'],[c+g,'']]);
  return expr('Calcula: '+M('('+P+')-('+Q+')'),sol,[[S([[a-d,'x^2'],[-b-f,'x'],[c-g,'']]),'Solo has cambiado el primer signo. El menos cambia todos los del segundo paréntesis.'],[S([[a+d,'x^2'],[-b-f,'x'],[c-g,'']]),'Has sumado. Hay que restar el segundo polinomio.']],
    'Quita el segundo paréntesis cambiando todos sus signos.',A.fmt(P)+' − '+d+'x² + '+f+'x + '+g+' = '+A.fmt(sol)+'.')},
'5.2':(R,ent)=>{const m=ent(2,5),a=ent(2,4),b=ent(2,6),c=ent(2,6),sol=S([[m*a,'x^3'],[-m*b,'x^2'],[m*c,'x']]);
  return expr('Calcula: '+M(m+'x('+S([[a,'x^2'],[-b,'x'],[c,'']])+')'),sol,[[S([[m*a,'x^3'],[-b,'x'],[c,'']]),'El monomio multiplica a los tres términos.'],[S([[m*a,'x^2'],[-m*b,'x'],[m*c,'x']]),'La x de fuera también multiplica: se suman los exponentes.']],
    'Multiplica '+m+'x por cada término.','Uno a uno: '+A.fmt(sol)+'.')},
'5.3':(R,ent)=>{const m=ent(2,3),a=ent(2,7);let b=ent(2,8);if(b===a)b=9;const e='('+m+'x+'+a+')(x-'+b+')',sol=S([[m,'x^2'],[a-m*b,'x'],[-a*b,'']]);
  return expr('Calcula: '+M(e),sol,[[S([[m,'x^2'],[-a*b,'']]),'Faltan los dos productos cruzados.'],[S([[m,'x^2'],[a+m*b,'x'],[-a*b,'']]),'Cuidado con los signos: el '+b+' va restando.']],
    'Cada término del primero por cada término del segundo: salen 4 productos.',m+'x² − '+m*b+'x + '+a+'x − '+a*b+' = '+A.fmt(sol)+'.')},
'5.4':(R,ent)=>{const k=ent(2,5),a=ent(2,6),b=ent(2,6),P=S([[a*k,'x^4'],[-b*k,'x^3'],[k,'x']]),sol=S([[a,'x^3'],[-b,'x^2'],[1,'']]);
  return expr('Calcula: '+M('('+P+'):('+k+'x)'),sol,[[S([[a,'x^3'],[-b,'x^2']]),'El último término entre sí mismo da 1, no desaparece.'],[S([[a,'x^4'],[-b,'x^3'],[1,'x']]),'También se divide la x: se resta 1 a cada exponente.']],
    'Divide cada término entre '+k+'x.','Término a término: '+A.fmt(sol)+'.')},
'5.5':(R,ent)=>{const g=[4,5,7][ent(0,2)],a=[3,5,7][ent(0,2)],b=[2,8][ent(0,1)],P=S([[g*a,'x^3'],[-g*b,'x^2'],[g,'x']]),sol=g+'x('+S([[a,'x^2'],[-b,'x'],[1,'']])+')';
  return expr('Saca factor común: '+M(P),sol,[[g+'x('+S([[a,'x^2'],[-b,'x']])+')','Hay tres términos y dentro deben quedar tres: el último deja un 1.']],
    'Busca el mayor número y la mayor potencia de x que están en los tres términos.','Factor común '+g+'x: '+A.fmt(sol)+'. Comprueba multiplicando.','prod')},
'6.1':(R,ent)=>{const m=ent(1,3),k=[1,2,3,6,7,8,9][ent(0,6)],x=T(m,'x'),sol=S([[m*m,'x^2'],[2*m*k,'x'],[k*k,'']]);
  return expr('Desarrolla: '+N('('+x+'+'+k+')^2'),sol,[[S([[m*m,'x^2'],[k*k,'']]),'Falta el doble producto.'],[S([[m*m,'x^2'],[m*k,'x'],[k*k,'']]),'Falta el 2 del doble producto.']],
    'Cuadrado del primero, más el doble producto, más el cuadrado del segundo.',(m>1?'('+x+')²':'x²')+' + 2 · '+x+' · '+k+' + '+k+'² = '+A.fmt(sol)+'.')},
'6.2':(R,ent)=>{const m=ent(1,3),k=[1,2,6,7,8,9][ent(0,5)],x=T(m,'x'),sol=S([[m*m,'x^2'],[-2*m*k,'x'],[k*k,'']]);
  return expr('Desarrolla: '+N('('+x+'-'+k+')^2'),sol,[[S([[m*m,'x^2'],[-2*m*k,'x'],[-k*k,'']]),'El último término es un cuadrado: es positivo.'],[S([[m*m,'x^2'],[-k*k,'']]),'Falta el doble producto.']],
    'Como el de la suma, con el doble producto restando.',(m>1?'('+x+')²':'x²')+' − 2 · '+x+' · '+k+' + '+k+'² = '+A.fmt(sol)+'.')},
'6.3':(R,ent)=>{const m=[1,2,4,6][ent(0,3)],k=[2,3,5,7,8,9][ent(0,5)],x=T(m,'x'),sol=S([[m*m,'x^2'],[-k*k,'']]);
  return expr('Calcula: '+N('('+x+'+'+k+')('+x+'-'+k+')'),sol,[[S([[m*m,'x^2'],[k*k,'']]),'+'+k+' por −'+k+' es negativo.'],[S([[m*m,'x^2'],[-2*m*k,'x'],[k*k,'']]),'Los términos con x se anulan: no es un cuadrado.']],
    'Suma por diferencia: diferencia de cuadrados.',(m>1?'('+x+')²':'x²')+' − '+k+'² = '+A.fmt(sol)+'.')},
'6.4':(R,ent)=>{const m=[2,4,6][ent(0,2)],k=[3,7][ent(0,1)],x=T(m,'x'),e=S([[m*m,'x^2'],[-k*k,'']]);
  return expr('Escribe como producto: '+N(e),'('+x+'+'+k+')('+x+'-'+k+')',[['('+x+'-'+k+')^2','Ese cuadrado tiene tres términos.'],['('+x+'+'+k+')^2','Ese cuadrado tiene tres términos.']],
    'Es una resta de dos cuadrados: busca qué está elevado al cuadrado en cada uno.',A.fmt(e)+' = ('+x+' + '+k+')('+x+' − '+k+').','prod')},
'7.1':(R,ent)=>{const k=ent(4,9),m=ent(3,6),sol=m+'x';
  return expr('Piensa un número x, súmale '+k+', multiplica por '+m+' y resta '+m*k+'. Simplifica lo que queda.',sol,[[S([[m,'x'],[k-m*k,'']]),'El '+m+' multiplica también al '+k+'.'],['x','El número pensado queda multiplicado por '+m+'.']],
    'Escríbelo con x paso a paso y después reduce.',m+'(x + '+k+') − '+m*k+' = '+m+'x + '+m*k+' − '+m*k+' = '+m+'x.')},
'7.2':(R,ent)=>{const q=ent(3,6),h=ent(4,8),L=q*h;
  return opc(R,'Un depósito de '+L+' litros pierde '+q+' litros por hora: quedan '+M(L+'-'+q+'h')+'. ¿Qué valor de h <u>no</u> tiene sentido?',
    [['h = '+(h+2),''],['h = '+h,'Quedan 0 litros: el depósito está justo vacío, y eso es posible.'],['h = '+(h-2)+',5','El tiempo puede ser decimal y todavía queda agua.']],
    'Calcula cuánta agua queda con cada valor.','Con h = '+(h+2)+' quedarían '+sg(L-q*(h+2))+' litros, y no puede haber agua negativa.')}
};

/* apartados a partir de la lista de epígrafes: ids con el epígrafe (11 = 1.1) y un gemelo por apartado */
function gen(eps){return sd=>{const R=rng(sd||1),ent=(a,b)=>a+Math.floor(R()*(b-a+1)),items=[],gems=[],veces={};
  eps.forEach(ep=>{const c=veces[ep]=(veces[ep]||0)+1,id=ep.replace('.','')+(c>1?'b':'');
    const uno=Object.assign(G[ep](R,ent),{id:id});let dos,n=0;do{dos=G[ep](R,ent)}while(dos.et===uno.et&&++n<20);
    items.push(uno);gems.push(Object.assign(dos,{id:id+'g',par:id,ayuda:1}))});
  return{items:items,gems:gems}}}

const lista=eps=>{const u=[...new Set(eps)];return(u.length>1?'Epígrafes '+u.slice(0,-1).join(', ')+' y ':'Epígrafe ')+u[u.length-1]};
function tarea(grupos,t){UDH.deber({id:'t'+t.n,titulo:'Tarea '+t.n,ref:lista(t.eps),limite:'Cinco apartados, unos 7 minutos.',grupos:grupos,mandado:t.mandado,plazo:t.plazo,
  otro:1,sem:1,sgn:1,semP:'Antes de entregar: ¿cómo te ha ido?',sems:[[3,'🟢','Lo sé hacer sin mirar.'],[2,'🟡','Casi: a veces dudo.'],[1,'🔴','Todavía no sé por dónde empezar.']],
  semL:'Una frase (opcional): ¿qué ha sido lo más difícil?',items:[],gen:gen(t.eps)})}

/* las 8 tareas si la clase va como está prevista (solo modo prueba) */
const PREVISTAS=[['1.1','1.2','1.3','1.1','1.2'],['2.1','2.2','1.1','1.2','1.3'],['3.1','3.2','4.1','1.1','1.2'],['4.2','5.1','5.2','1.3','2.1'],
  ['5.3','5.4','5.5','2.2','1.1'],['6.1','6.2','6.3','1.2','3.1'],['6.4','3.2','4.1','1.3','2.1'],['7.1','7.2','4.2','5.1','5.2']];

let prueba=false;try{prueba=sessionStorage.getItem(APP.pre+'test')==='1'}catch(_){}
const DIAS_PREV=['01-08','01-11','01-13','01-15','01-25','01-27','01-29','02-01','02-02'].map(x=>'2027-'+x);
if(prueba)PREVISTAS.forEach((eps,i)=>tarea(['2ºA','2ºB'],{n:i+1,eps:eps,mandado:DIAS_PREV[i],plazo:DIAS_PREV[i+1]+'T23:59'}));
else Object.keys(window.APERTURA||{}).forEach(g=>window.APERTURA[g].forEach(t=>tarea([g],t)));
UDH.DEBERES_UD4={G:G,gen:gen,EP:EP};
})();
