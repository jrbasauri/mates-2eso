/* UD3 Mt · Deberes con números propios.
   D1 · Bloques 1 y 2 (potencias de enteros y notación científica). Mandados mié 18/11/2026, plazo vie 20/11/2026.
   Diseño (docente, 18/11/2026): pocos apartados y muy eficaces (~12-15 min), intercalados B1/B2, cada uno ataca un error típico
   con mensaje propio; «Hacer otro similar» opcional. Evalúa 9.2 (entrega) y 9.1 (semáforo + frase). Sin referencias al examen.
   El alumnado de 2.ºA que no usa la app tiene deberes del libro, aparte.
   Cuentas verificadas por script (todas las semillas de prueba). Traducción al ucraniano generada por IA [VERIFICAR con una persona nativa]. */
(function(){
'use strict';
const {T}=window.UDH;
const {pot:P,potC:PC}=UDH.L;

/* Generador con semilla (mulberry32): mismo nombre y grupo → mismos números */
const rng=s=>()=>{s=(s+0x6D2B79F5)>>>0;let t=s;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296};
const ent=(r,a,b)=>a+Math.floor(r()*(b-a+1));
const pick=(r,L)=>L[Math.floor(r()*L.length)];
/* Números con espacio de miles (4 cifras sin espacio) y coma decimal; se construyen desde las cifras para no arrastrar decimales binarios */
const mil=s=>s.length<=4?s:s.replace(/\B(?=(\d{3})+(?!\d))/g,' ');
const N=n=>mil(String(n));
const pw=n=>Math.pow(10,n);
const M='−';

/* Un apartado de cada tipo. g = generador (r) → ítem sin id. Orden intercalado B1/B2 */
const TIPOS=[
 /* 1 · B1 · base negativa, exponente par */
 r=>{const[a,n]=pick(r,[[2,4],[2,6],[3,4],[5,4],[10,4],[4,4],[6,2],[9,2]]),v=Math.pow(a,n);
  return{tipo:'num',et:('Calcula: ')+P('('+M+a+')',n),sol:v,
   trn:[[-v,'signo'],[a*n,'axn'],[-a*n,'axn']],
   msg:{axn:('El exponente no multiplica a la base: dice cuántos factores iguales hay.')},
   pista:('Base negativa y exponente par: el resultado es positivo.'),
   proc:P('('+M+a+')',n)+' = '+Array(n).fill('('+M+a+')').join(' · ')+' = <b>'+N(v)+'</b>'+(' (exponente par → signo +)')}},
 /* 2 · B2 · número delante en notación científica (dos cifras) */
 r=>{const d1=ent(r,1,9),d2=ent(r,1,9),k=ent(r,4,6),num=(10*d1+d2)*pw(k-1);
  return{tipo:'num',et:N(num)+' = □ · '+PC('10',String(k))+('. ¿Qué número va en el hueco?'),sol:d1+d2/10,
   trn:[[10*d1+d2,'ncien'],[(10*d1+d2)/100,'nmenor']],
   msg:{ncien:('El número de delante tiene que ser 1 o más y menor que 10: pon la coma detrás de la 1.ª cifra.'),
    nmenor:('Ese número es menor que 1. La coma va detrás de la 1.ª cifra, no delante.')},
   pista:('Coma detrás de la 1.ª cifra. Escribe el número con coma (por ejemplo, 8,9).'),
   proc:N(num)+' → '+d1+','+d2+' · '+PC('10',String(k))+(' (la coma salta '+k+' lugares)')+' → <b>'+d1+','+d2+'</b>'}},
 /* 3 · B1 · signo menos delante sin paréntesis */
 r=>{const[a,n]=pick(r,[[2,4],[3,4],[2,6],[4,2],[6,2],[7,2],[9,2],[5,4]]),v=Math.pow(a,n);
  return{tipo:'num',et:('Calcula: ')+M+P(a,n),sol:-v,
   trn:[[v,'menos'],[-a*n,'axn'],[a*n,'axn']],
   msg:{menos:('Sin paréntesis, el exponente solo afecta al '+a+', no al signo: '+M+P(a,n)+' = '+M+'('+Array(n).fill(a).join(' · ')+').'),
    axn:('El exponente no multiplica a la base: dice cuántos factores iguales hay.')},
   pista:('¿Hay paréntesis? Si no, primero calcula '+P(a,n)+' y después pon el signo menos.'),
   proc:M+P(a,n)+' = '+M+'('+Array(n).fill(a).join(' · ')+') = <b>'+M+N(v)+'</b>'}},
 /* 4 · B2 · orden de magnitud de un número de tres cifras significativas */
 r=>{const d1=ent(r,1,9),d2=ent(r,0,9),d3=ent(r,1,9),k=ent(r,5,8),num=(100*d1+10*d2+d3)*pw(k-2);
  return{tipo:'num',et:('Escribe '+N(num)+' en notación científica. ¿Cuál es su orden de magnitud (el exponente de la potencia de 10)?'),sol:k,
   trn:[[k-2,'ceros'],[k+1,'cifras']],
   msg:{ceros:('Has contado solo los ceros del final. Cuenta todas las cifras que hay detrás de la 1.ª.'),
    cifras:('Has contado todas las cifras. El exponente son las cifras que quedan detrás de la 1.ª.')},
   pista:('Coma detrás de la 1.ª cifra y cuenta cuántos lugares salta.'),
   proc:N(num)+' = '+d1+','+d2+d3+' · '+PC('10',String(k))+(' → orden de magnitud <b>'+k+'</b>')}},
 /* 5 · B1 · exponente que falta (resultado negativo) */
 r=>{const[b,n]=pick(r,[[2,3],[2,5],[3,3],[5,3],[2,7],[4,3],[3,5]]),v=Math.pow(b,n);
  return{tipo:'num',et:P('('+M+b+')','□')+' = '+M+N(v)+('. ¿Qué exponente va en el hueco?'),sol:n,
   trn:[[n+1,'par'],[n-1,'par']],
   msg:{par:('El resultado es negativo: con base negativa, eso solo pasa si el exponente es impar.')},
   pista:('Multiplica ('+M+b+') por sí mismo y cuenta los factores hasta llegar a '+M+N(v)+'.'),
   proc:Array(n).fill('('+M+b+')').join(' · ')+' = '+M+N(v)+(' → '+n+' factores → exponente <b>'+n+'</b>')}},
 /* 6 · B2 · de notación científica al número con todas sus cifras */
 r=>{const d1=ent(r,1,9),d2=ent(r,1,9),k=ent(r,3,6),v=(10*d1+d2)*pw(k-1);
  return{tipo:'num',et:('Escribe con todas sus cifras: ')+d1+','+d2+' · '+PC('10',String(k)),sol:v,
   trn:[[(10*d1+d2)*pw(k),'coma'],[(10*d1+d2)*pw(k-2),'coma']],
   msg:{coma:('La coma salta '+k+' lugares a la derecha, y el primero ya lo ocupa el '+d2+': detrás de '+d1+d2+' van '+(k-1)+' ceros.')},
   pista:('Mueve la coma '+k+' lugares a la derecha; si faltan cifras, rellena con ceros.'),
   proc:d1+','+d2+' · '+PC('10',String(k))+' → '+d1+d2+' + '+(k-1)+(' ceros')+' = <b>'+N(v)+'</b>'}},
 /* 7 · B1 · de factores iguales a potencia y valor */
 r=>{const[b,n]=pick(r,[[3,5],[2,5],[2,7],[5,3],[4,3],[3,3],[10,5]]),v=Math.pow(b,n),nom=(['','','','tres','','cinco','','siete'][n]);
  return{tipo:'num',et:('Escribe como potencia y calcula su valor: '+nom+' factores iguales a '+M+b+'.'),sol:-v,
   trn:[[v,'signo'],[-b*n,'axn'],[b*n,'axn']],
   msg:{axn:('El exponente no multiplica a la base: dice cuántos factores iguales hay.')},
   pista:('Base negativa y exponente impar: el resultado es negativo.'),
   proc:P('('+M+b+')',n)+' = '+Array(n).fill('('+M+b+')').join(' · ')+' = <b>'+M+N(v)+'</b>'}},
 /* 8 · B2 · exponente cuando hay un cero en medio */
 r=>{const d1=ent(r,1,9),d3=ent(r,1,9),k=ent(r,4,7),num=(100*d1+d3)*pw(k-2);
  return{tipo:'num',et:N(num)+' = '+d1+',0'+d3+' · '+PC('10','□')+('. ¿Qué exponente va en el hueco?'),sol:k,
   trn:[[k-2,'ceros'],[k+1,'cifras']],
   msg:{ceros:('Has contado solo los ceros del final. El 0 de en medio y el '+d3+' también cuentan: cuenta todas las cifras detrás de la 1.ª.'),
    cifras:('Has contado todas las cifras. El exponente son las cifras que quedan detrás de la 1.ª.')},
   pista:('Cuenta los lugares que salta la coma desde el final del número hasta quedar detrás del '+d1+'.'),
   proc:N(num)+' → '+d1+',0'+d3+(': la coma salta '+k+' lugares → exponente <b>'+k+'</b>')}},
 /* 9 · B1 · comparar aᵇ y bᵃ (no es lo mismo cambiar base y exponente) */
 r=>{const[a,b]=pick(r,[[4,3],[2,5],[2,3],[3,5],[5,4],[2,4],[3,4]]),x=Math.pow(a,b),y=Math.pow(b,a),sol=x>y?0:x<y?1:2;
  return{tipo:'opc',et:('¿Cuál es mayor, ')+P(a,b)+(' o ')+P(b,a)+'?',
   ops:[P(a,b)+(' es mayor'),P(b,a)+(' es mayor'),('Son iguales')],sol,
   pista:('Calcula las dos potencias: no basta con mirar los números.'),
   proc:P(a,b)+' = '+Array(b).fill(a).join(' · ')+' = '+N(x)+' &nbsp;·&nbsp; '+P(b,a)+' = '+Array(a).fill(b).join(' · ')+' = '+N(y)+' → <b>'+[P(a,b)+(' es mayor'),P(b,a)+(' es mayor'),('son iguales')][sol]+'</b>'}},
 /* 10 · B2 · bisagra: cuál está en notación científica */
 r=>{const d1=ent(r,1,9),d2=ent(r,1,9),d3=ent(r,1,9),k=ent(r,4,7),num=(100*d1+10*d2+d3)*pw(k-2);
  const L=[[d1+','+d2+d3+' · '+PC('10',String(k)),'ok'],[''+d1+d2+','+d3+' · '+PC('10',String(k-1)),'nmay'],['0,'+d1+d2+d3+' · '+PC('10',String(k+1)),'nmenor'],[d1+','+d2+d3+' · '+PC('10',String(k-1)),'valor']];
  for(let i=L.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[L[i],L[j]]=[L[j],L[i]]}
  const oc={};L.forEach((x,i)=>{if(x[1]!=='ok')oc[i]=x[1]});
  return{tipo:'opc',et:('¿Cuál es '+N(num)+' escrito en notación científica?'),ops:L.map(x=>x[0]),sol:L.findIndex(x=>x[1]==='ok'),oc,
   msg:{nmay:('Vale lo mismo, pero el número de delante es mayor que 10: no está en notación científica.'),
    nmenor:('Vale lo mismo, pero el número de delante es menor que 1: no está en notación científica.'),
    valor:('El número de delante está bien, pero ese no vale '+N(num)+': revisa el exponente.')},
   pista:('Dos condiciones: el número de delante, 1 o más y menor que 10; y que valga lo mismo.'),
   proc:N(num)+' = <b>'+d1+','+d2+d3+' · '+PC('10',String(k))+'</b>'+(' (1 ≤ '+d1+','+d2+d3+' < 10)')}}
];

function gen(sd){
  const items=[],gems=[];
  TIPOS.forEach((g,i)=>{const id=String(i+1);
    items.push(Object.assign(g(rng((sd^(0x9E3779B1*(i+1)))>>>0)),{id,ayuda:1}));
    /* Un gemelo opcional por apartado («Hacer otro similar»), con números distintos */
    gems.push(Object.assign(g(rng((sd^(0x85EBCA6B*(i+11)))>>>0)),{id:id+'g',par:id,ayuda:1}))});
  return{items,gems}}

UDH.deber({id:'d1',titulo:('Bloques 1 y 2'),ref:('Potencias y notación científica · 10 apartados (unos 15 min)'),
  mandado:'2026-11-18',plazo:'2026-11-20T23:59',grupos:['2ºA','2ºB'],otro:1,sem:1,items:[],gen,
  limite:('Están mezclados a propósito: cuesta un poco más, pero se aprende más. Si fallas dos veces, sale el procedimiento: cópialo en tu cuaderno.'),
  semP:('Antes de entregar: ¿cómo llevas las potencias y la notación científica?'),
  sems:[[3,'🟢',('Lo tengo claro: sé hacerlo y explicar por qué.')],
        [2,'🟡',('Casi: a veces dudo (el signo, la coma…).')],
        [1,'🔴',('Todavía no: me pierdo.')]],
  semL:('Una frase: ¿qué te ha costado más y cómo te sientes después de intentarlo?')});
})();

/* D2 · Bloque 3 completo (3.1-3.5) y notación científica de números pequeños. Mandados mar 24/11/2026, plazo mié 25/11/2026 23:59.
   Diseño (docente, 24/11/2026): 13 apartados (~20 min con el volcado), intercalados; respuesta mínima que demuestra la regla
   (solo el exponente, mantisa o elección), sin teclear números largos. Errores de la RP del 23-24/11: potencia de potencia
   con exponentes sumados, (a+b)ⁿ = aⁿ + bⁿ, ceros mal contados y exponente positivo en números pequeños.
   Signo negativo: casillas «num» y «frac» con botón ± (el teclado numérico del iPhone no tiene «−»); ninguna casilla «pot».
   Fuera: fracciones (B4), raíces, combinadas y el reajuste 0,47 · 10⁻³ → 4,7 · 10⁻⁴ (no modelado). Evalúa 9.2 y 9.1.
   Solo en español por ahora: el ucraniano, pendiente de la señal del docente (T() cae al español). Cuentas verificadas por script. */
(function(){
'use strict';
const {T}=window.UDH;
const {pot:P,potC:PC}=UDH.L;
const rng=s=>()=>{s=(s+0x6D2B79F5)>>>0;let t=s;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296};
const ent=(r,a,b)=>a+Math.floor(r()*(b-a+1));
const pick=(r,L)=>L[Math.floor(r()*L.length)];
const shuf=(r,L)=>{for(let i=L.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[L[i],L[j]]=[L[j],L[i]]}return L};
const M='−';
const sg=n=>n<0?M+(-n):String(n);                 /* exponente con signo tipográfico */
const z=n=>'0'.repeat(Math.max(0,n));
const peq=(dig,k)=>'0,'+z(k-1)+dig;                 /* dig = cifras significativas; vale (d1,d2…)·10⁻ᵏ */
const mil=s=>s.length<=4?s:s.replace(/\B(?=(\d{3})+(?!\d))/g,' ');
/* Solo deja trampas distintas entre sí y de la solución */
const lim=(sol,L)=>{const v=[sol],o=[];L.forEach(x=>{if(!v.includes(x[0])){v.push(x[0]);o.push(x)}});return o};
const SUMEXP='Eso sería un producto de la misma base. En la potencia de una potencia, los exponentes se multiplican.';

const TIPOS=[
 /* 1 · 3.3 · potencia de una potencia (error de la RP: sumar exponentes) */
 r=>{const a=pick(r,[2,3,5,7]);let m,n;do{m=ent(r,2,5);n=ent(r,2,4)}while(m*n===m+n);
  return{tipo:'num',et:'('+PC(a,m)+')<sup>'+n+'</sup> = '+P(a,'□')+'. ¿Qué exponente va en el hueco?',sol:m*n,
   trn:lim(m*n,[[m+n,'sumaExp'],[Math.pow(m,n),'expPot']]),
   msg:{sumaExp:SUMEXP,expPot:'Has elevado un exponente al otro. Se multiplican: '+m+' · '+n+'.'},
   pista:'Escribe ('+P(a,m)+')<sup>'+n+'</sup> como '+n+' factores iguales a '+P(a,m)+' y suma sus exponentes.',
   proc:'('+P(a,m)+')<sup>'+n+'</sup> = '+Array(n).fill(P(a,m)).join(' · ')+' = '+P(a,Array(n).fill(m).join('+'))+' = '+P(a,m+' · '+n)+' = '+P(a,'<b>'+m*n+'</b>')}},
 /* 2 · 3.5 · exponente de un número pequeño en notación científica */
 r=>{const d1=ent(r,1,9),d2=ent(r,1,9),k=ent(r,3,6),num=peq(''+d1+d2,k);
  return{tipo:'num',et:num+' = '+d1+','+d2+' · '+PC('10','□')+'. ¿Qué exponente va en el hueco?',sol:-k,
   trn:lim(-k,[[k,'expPos'],[-(k-1),'ceros'],[-(k+1),'pasa']]),
   msg:{expPos:'El número es menor que 1: el exponente es negativo. Pulsa ± para ponerle el signo menos.',
    ceros:'Has contado solo los ceros que hay detrás de la coma. Cuenta los lugares que salta la coma hasta quedar detrás del '+d1+'.',
    pasa:'Te has pasado un lugar: la coma se queda detrás del '+d1+', no detrás del '+d2+'.'},
   pista:'Número menor que 1 → exponente negativo. Cuenta los lugares que salta la coma hacia la derecha hasta quedar detrás de la 1.ª cifra distinta de 0.',
   proc:num+' → '+d1+','+d2+': la coma salta '+k+' lugares a la derecha → '+d1+','+d2+' · '+PC('10','<b>'+M+k+'</b>')}},
 /* 3 · 3.1 · producto de la misma base con un factor sin exponente */
 r=>{const a=pick(r,[2,3,5,7,11]),m=ent(r,3,8),n=ent(r,2,6);
  return{tipo:'num',et:PC(a,m)+' · '+PC(a,n)+' · '+a+' = '+P(a,'□')+'. ¿Qué exponente va en el hueco?',sol:m+n+1,
   trn:lim(m+n+1,[[m+n,'olv1'],[m*n,'multExp']]),
   msg:{olv1:'Te has olvidado del último '+a+': un número sin exponente tiene exponente 1 y también cuenta.',
    multExp:'En un producto de la misma base, los exponentes se suman, no se multiplican.'},
   pista:'Un número sin exponente tiene exponente 1. Suma todos los exponentes.',
   proc:PC(a,m)+' · '+PC(a,n)+' · '+P(a,1)+' = '+P(a,m+'+'+n+'+1')+' = '+P(a,'<b>'+(m+n+1)+'</b>')}},
 /* 4 · 3.5 · exponente negativo como fracción */
 r=>{const[b,n]=pick(r,[[2,3],[2,4],[2,5],[3,2],[3,3],[4,2],[5,2],[5,3],[6,2],[10,3]]),v=Math.pow(b,n);
  return{tipo:'frac',neg:1,irr:1,et:'Escribe como fracción: '+PC(b,M+n),sol:[1,v],
   tr:[[-v,1,'negat'],[-b*n,1,'bxe'],[1,b*n,'bxe']],
   msg:{negat:'Un exponente negativo no da un número negativo: significa 1 entre la potencia con exponente positivo.',
    bxe:'El exponente no multiplica a la base: '+P(b,n)+' son '+n+' factores iguales a '+b+'.'},
   pista:'Exponente negativo → 1 entre la potencia con el exponente positivo: 1/'+P(b,n)+'.',
   proc:P(b,M+n)+' = 1/'+P(b,n)+' = <b>1/'+mil(String(v))+'</b>'}},
 /* 5 · 3.4 · trampa: el exponente no se reparte en una suma (error de la RP) */
 r=>{let a,b;do{a=ent(r,2,6);b=ent(r,2,7)}while(a===b);const s=a+b;
  return{tipo:'num',et:'Calcula: ('+a+' + '+b+')<sup>2</sup>',sol:s*s,
   trn:lim(s*s,[[a*a+b*b,'sumaPot'],[2*s,'bxe']]),
   msg:{sumaPot:'El exponente no se reparte en una suma (solo en un producto o en un cociente). Primero el paréntesis: '+a+' + '+b+' = '+s+'.',
    bxe:'El exponente no multiplica a la base: '+P(s,2)+' = '+s+' · '+s+'.'},
   pista:'Primero la operación del paréntesis; después, la potencia.',
   proc:'('+a+' + '+b+')<sup>2</sup> = '+P(s,2)+' = '+s+' · '+s+' = <b>'+s*s+'</b> &nbsp;(no es '+P(a,2)+' + '+P(b,2)+' = '+(a*a+b*b)+')'}},
 /* 6 · 2 y 3.5 · bisagra: cuál es la notación científica de un número pequeño */
 r=>{const d1=ent(r,1,9),d2=ent(r,1,9),k=ent(r,3,6),num=peq(''+d1+d2,k);
  const L=shuf(r,[[d1+','+d2+' · '+PC('10',M+k),'ok'],[''+d1+d2+' · '+PC('10',M+(k+1)),'nmay'],['0,'+d1+d2+' · '+PC('10',M+(k-1)),'nmenor'],[d1+','+d2+' · '+PC('10',String(k)),'expPos']]);
  const oc={};L.forEach((x,i)=>{if(x[1]!=='ok')oc[i]=x[1]});
  return{tipo:'opc',et:'¿Cuál es '+num+' escrito en notación científica?',ops:L.map(x=>x[0]),sol:L.findIndex(x=>x[1]==='ok'),oc,
   msg:{nmay:'Vale lo mismo, pero el número de delante es mayor que 10: no está en notación científica.',
    nmenor:'Vale lo mismo, pero el número de delante es menor que 1: no está en notación científica.',
    expPos:'El número de delante está bien, pero '+num+' es menor que 1: el exponente tiene que ser negativo.'},
   pista:'Dos condiciones: número de delante entre 1 y 10 (sin llegar a 10) y que valga lo mismo. Número menor que 1 → exponente negativo.',
   proc:num+' = <b>'+d1+','+d2+' · '+PC('10',M+k)+'</b> (1 ≤ '+d1+','+d2+' &lt; 10; la coma salta '+k+' lugares a la derecha)'}},
 /* 7 · 3.2 y 3.5 · cociente con resultado de exponente negativo */
 r=>{const a=pick(r,[2,3,5,7]),m=ent(r,2,5),n=m+ent(r,2,4);
  return{tipo:'num',et:PC(a,m)+' : '+PC(a,n)+' = '+P(a,'□')+'. ¿Qué exponente va en el hueco?',sol:m-n,
   trn:lim(m-n,[[n-m,'alrev'],[m+n,'sumaExp']]),
   msg:{alrev:'Se resta siempre el exponente del dividendo menos el del divisor: '+m+' − '+n+', aunque salga negativo. Pulsa ±.',
    sumaExp:'En un cociente de la misma base, los exponentes se restan, no se suman.'},
   pista:'Exponente de arriba menos exponente de abajo: '+m+' − '+n+'.',
   proc:PC(a,m)+' : '+PC(a,n)+' = '+P(a,m+' − '+n)+' = '+P(a,'<b>'+M+(n-m)+'</b>')}},
 /* 8 · 3.5 · producto con un exponente negativo */
 r=>{const a=pick(r,[2,3,5,7,10]);let m,n;do{m=ent(r,2,6);n=ent(r,3,9)}while(m===n);
  return{tipo:'num',et:PC(a,M+m)+' · '+PC(a,n)+' = '+P(a,'□')+'. ¿Qué exponente va en el hueco?',sol:n-m,
   trn:lim(n-m,[[n+m,'sinsig'],[-(n+m),'sinsig'],[m-n,'sinsig'],[-m*n,'multExp']]),
   msg:{sinsig:'Se suman los exponentes con su signo: ('+M+m+') + '+n+' = '+sg(n-m)+'.',
    multExp:'En un producto de la misma base, los exponentes se suman, no se multiplican.'},
   pista:'Producto de la misma base: suma los exponentes como números enteros, ('+M+m+') + '+n+'.',
   proc:PC(a,M+m)+' · '+PC(a,n)+' = '+P(a,'('+M+m+') + '+n)+' = '+P(a,'<b>'+sg(n-m)+'</b>')}},
 /* 9 · 3.5 · de notación científica a número decimal (elegir) */
 r=>{const d1=ent(r,1,9),d2=ent(r,1,9),k=ent(r,2,5),dig=''+d1+d2;
  const L=shuf(r,[[peq(dig,k),'ok'],[peq(dig,k-1),'corto'],[peq(dig,k+1),'largo'],[mil(dig+z(k-1)),'expPos']]);
  const oc={};L.forEach((x,i)=>{if(x[1]!=='ok')oc[i]=x[1]});
  return{tipo:'opc',et:'¿Qué número es '+d1+','+d2+' · '+PC('10',M+k)+'?',ops:L.map(x=>x[0]),sol:L.findIndex(x=>x[1]==='ok'),oc,
   msg:{corto:'La coma ha saltado un lugar de menos: tiene que saltar '+k+' lugares a la izquierda.',
    largo:'La coma ha saltado un lugar de más: tiene que saltar '+k+' lugares a la izquierda.',
    expPos:'Has movido la coma a la derecha. Con exponente negativo el número es menor que 1: la coma va a la izquierda.'},
   pista:'Exponente negativo → número menor que 1. Mueve la coma '+k+' lugares a la izquierda y rellena con ceros.',
   proc:d1+','+d2+' · '+PC('10',M+k)+' → la coma salta '+k+' lugares a la izquierda → <b>'+peq(dig,k)+'</b>'}},
 /* 10 · 3.4 · producto de potencias con el mismo exponente */
 r=>{const[a,b]=pick(r,[[2,5],[2,3],[3,5],[2,7],[4,5]]),n=ent(r,3,7);
  return{tipo:'num',et:PC(a,n)+' · '+PC(b,n)+' = '+P(a*b,'□')+'. ¿Qué exponente va en el hueco?',sol:n,
   trn:lim(n,[[2*n,'sumaExp'],[n*n,'multExp']]),
   msg:{sumaExp:'Las bases son distintas: no es un producto de la misma base. Con el mismo exponente, se multiplican las bases y el exponente se queda igual.',
    multExp:'El exponente se queda igual: se multiplican las bases, '+a+' · '+b+' = '+a*b+'.'},
   pista:'Mismo exponente y bases distintas: multiplica las bases y conserva el exponente.',
   proc:PC(a,n)+' · '+PC(b,n)+' = ('+a+' · '+b+')<sup>'+n+'</sup> = '+P(a*b,'<b>'+n+'</b>')}},
 /* 11 · 3.5 · trampa: suma de dos exponentes negativos */
 r=>{const a=pick(r,[2,3,5,10]),m=ent(r,2,5),n=ent(r,2,5);
  return{tipo:'num',et:PC(a,M+m)+' · '+PC(a,M+n)+' = '+P(a,'□')+'. ¿Qué exponente va en el hueco?',sol:-(m+n),
   trn:lim(-(m+n),[[m+n,'sinsig'],[m-n,'resta'],[n-m,'resta'],[m*n,'multExp']]),
   msg:{sinsig:'Los dos exponentes son negativos: ('+M+m+') + ('+M+n+') = '+M+(m+n)+'. Pulsa ± para el signo menos.',
    resta:'Se suman, no se restan: ('+M+m+') + ('+M+n+') = '+M+(m+n)+'. Dos números negativos sumados dan otro más negativo.',
    multExp:'En un producto de la misma base, los exponentes se suman, no se multiplican.'},
   pista:'Suma los exponentes como números enteros: ('+M+m+') + ('+M+n+').',
   proc:PC(a,M+m)+' · '+PC(a,M+n)+' = '+P(a,'('+M+m+') + ('+M+n+')')+' = '+P(a,'<b>'+M+(m+n)+'</b>')}},
 /* 12 · 1 y 3.5 · base negativa con exponente negativo: el signo lo deciden base y paridad */
 r=>{const[b,n]=pick(r,[[2,3],[2,5],[3,3],[2,2],[3,2],[4,3],[5,3],[2,4],[5,2],[4,2]]),a=Math.pow(b,n),s=n%2?-1:1;
  return{tipo:'frac',neg:1,irr:1,et:'Escribe como fracción: '+PC('('+M+b+')',M+n),sol:[s,a],
   tr:[[-s,a,'sigb'],[s*a,1,'noinv'],[-s*a,1,'noinv']],
   msg:{sigb:'El signo no lo decide el − del exponente, sino la base y la paridad: base negativa y exponente '+(s<0?'impar → negativo.':'par → positivo.'),
    noinv:'Falta dar la vuelta: el exponente negativo significa 1 entre la potencia.'},
   pista:'1 entre ('+M+b+')<sup>'+n+'</sup>. Para el signo: base negativa y exponente '+(s<0?'impar':'par')+'.',
   proc:'('+M+b+')<sup>'+M+n+'</sup> = 1/('+M+b+')<sup>'+n+'</sup> = 1/'+sg(s*a)+' = <b>'+(s<0?M:'')+'1/'+a+'</b>'}},
 /* 13 · 3.5 · número de delante de un número pequeño, con un cero en medio */
 r=>{const d1=ent(r,1,9),d3=ent(r,1,9),k=ent(r,3,5),num=peq(d1+'0'+d3,k);
  return{tipo:'num',et:num+' = □ · '+PC('10',M+k)+'. ¿Qué número va en el hueco?',sol:Number(d1+'.0'+d3),
   trn:lim(Number(d1+'.0'+d3),[[Number(d1+'0'+d3),'ncien'],[Number('0.'+d1+'0'+d3),'nmenor'],[Number(d1+'.'+d3),'cero']]),
   msg:{ncien:'El número de delante tiene que ser 1 o más y menor que 10: pon la coma detrás del '+d1+'.',
    nmenor:'Ese número es menor que 1. La coma va detrás del '+d1+', no delante.',
    cero:'Te has comido el 0 de en medio: ese 0 sí cuenta, va entre el '+d1+' y el '+d3+'.'},
   pista:'Coma detrás de la 1.ª cifra distinta de 0. Escríbelo con coma (por ejemplo, 5,07).',
   proc:num+' → coma detrás del '+d1+' → <b>'+d1+',0'+d3+'</b> · '+PC('10',M+k)}}
];

function gen(sd){
  const items=[],gems=[];
  TIPOS.forEach((g,i)=>{const id=String(i+1);
    items.push(Object.assign(g(rng((sd^(0x9E3779B1*(i+31)))>>>0)),{id,ayuda:1}));
    gems.push(Object.assign(g(rng((sd^(0x85EBCA6B*(i+51)))>>>0)),{id:id+'g',par:id,ayuda:1}))});
  return{items,gems}}

UDH.deber({id:'d2',titulo:('Bloque 3 y números pequeños'),ref:('Operaciones con potencias, exponente negativo y notación científica · 13 apartados (unos 20 min)'),
  mandado:'2026-11-24',plazo:'2026-11-26T23:59',grupos:['2ºA','2ºB'],otro:1,sem:1,items:[],gen,
  limite:('Están mezclados a propósito: cuesta un poco más, pero se aprende más. Haz cada uno en el cuaderno y escribe aquí solo lo que se pide. Si fallas dos veces, sale el procedimiento: cópialo en tu cuaderno.'),
  semP:('Antes de entregar: ¿cómo llevas las operaciones con potencias, el exponente negativo y la notación científica?'),
  sems:[[3,'🟢',('Lo tengo claro: sé qué regla toca y por qué.')],
        [2,'🟡',('Casi: a veces dudo (la regla, el signo, la coma…).')],
        [1,'🔴',('Todavía no: me pierdo.')]],
  semL:('Una frase: ¿qué te ha costado más y cómo te sientes después de intentarlo?')});
})();

/* D3 · Corrección de la RP del lunes 30/11/2026 (Retrieval practice · Potencias). Mandados mié 2/12/2026, plazo vie 4/12/2026 23:59.
   Diseño (docente, 2/12/2026): el alumnado vuelve a hacer en la app lo que no se corrigió en clase y recibe feedback inmediato.
   2.ºA (d3a): ejercicios 8 a 16 (el 1-7 se corrigió en clase). 2.ºB (d3b): la hoja entera, ejercicios 1 a 15. Las dos hojas no son iguales
   (2.ºB no lleva el error de Marta, tiene 7 reglas y cambian el 7 y el 8f), por eso son dos deberes con grupos distintos.
   Números FIJOS (la hoja es la misma para todo el grupo): sin «Hacer otro similar» y sin «Tu nombre». Casillas: «potn» (base y exponente con ±),
   «num» y «frac» con ±; las explicaciones escritas de la hoja pasan a elegir una opción (+ un cálculo). Sin etiquetas de criterio ni «tipo examen».
   Evalúa 9.2 (entrega) y 9.1 (semáforo + frase). Solo en español. El alumnado adaptado y el que no usa la app lo entregan en papel.
   Cuentas verificadas por script independiente (test_d3.js). */
(function(){
'use strict';
const {potC:PC,col}=UDH.L,F=UDH.F;
const M='−';
const sx=n=>n<0?M+(-n):String(n);
const bs=b=>b<0?'('+M+(-b)+')':String(b);
const W=(b,e)=>PC(bs(b),sx(e));                                   /* potencia coloreada con signo: base azul, exponente naranja */
const FW=(a,b,e)=>'('+F(a,b)+')<sup>'+col('exp',sx(e))+'</sup>';   /* potencia de una fracción */
const Fr=(a,b)=>b===1?sx(a):(a<0?M+F(-a,b):F(a,b));
const sp=(b,e)=>b+'<sup>'+e+'</sup>';                              /* potencia sin color (para las reglas con letras) */
const num=(id,et,sol,x)=>Object.assign({id,tipo:'num',et,sol},x);
const frc=(id,et,sol,x)=>Object.assign({id,tipo:'frac',neg:1,irr:1,et,sol},x);
const ptn=(id,et,sol,x)=>Object.assign({id,tipo:'potn',et,sol},x);
const opc=(id,et,ops,sol,x)=>Object.assign({id,tipo:'opc',et,ops,sol},x);
const info=(id,html)=>({id,tipo:'info',html});
const en=(n,t)=>'<b>Ejercicio '+n+'.</b> '+t;
const oc=(L)=>L;  /* código de error por opción ('' = la correcta) */

/* Mensajes que se repiten */
const MS={
 bxe:'El exponente no multiplica a la base: dice cuántos factores iguales hay.',
 sumaExp:'En un producto de la misma base se suman los exponentes; no se multiplican ni se restan.',
 divSuma:'En un cociente de la misma base se RESTAN los exponentes (dividendo menos divisor).',
 potPot:'En una potencia de potencia, (aᵐ)ⁿ = aᵐ·ⁿ: los exponentes se multiplican.',
 negat:'Un exponente negativo no hace negativo el resultado: invierte la fracción y el signo no cambia.',
 noInv:'Falta dar la vuelta a la fracción: el exponente negativo la invierte.',
 repite:'Ese es el resultado con el error. Corrígelo y vuelve a calcular.',
 sinError:'Sí hay un error. Vuelve a leer los pasos uno a uno.',
 ceros:'Has contado solo los ceros. Cuenta cuántos lugares salta la coma hasta quedar detrás de la primera cifra distinta de 0.',
 expPos:'El número es menor que 1: el exponente es negativo (pulsa ±).'
};

/* ============ EJERCICIOS (cada uno devuelve sus apartados) ============ */

/* 1 · 2.ºB */
const ej1=()=>[
 opc('1a',en(1,'¿Qué significa '+W(5,4)+'? Elige cómo se escribe como multiplicación.'),['5 · 4','5 · 5 · 5 · 5','4 · 4 · 4 · 4 · 4','5 + 5 + 5 + 5'],1,
  {oc:['bxe','','baseExp','suma'],msg:{bxe:MS.bxe,baseExp:'La base es el factor que se repite (5) y el exponente, cuántas veces (4). Los has cambiado.',suma:'Una potencia es un producto de factores iguales, no una suma.'},
   pista:'La base se repite como factor tantas veces como dice el exponente.',proc:W(5,4)+' = 5 · 5 · 5 · 5'}),
 num('1b','Calcula su valor: '+W(5,4),625,{ck:'5^4',trn:[[20,'bxe'],[1024,'baseExp']],
  msg:{bxe:MS.bxe,baseExp:'Has cambiado base y exponente: es 5 · 5 · 5 · 5, no 4 · 4 · 4 · 4 · 4.'},
  pista:'Multiplica 5 · 5 · 5 · 5 por pasos: 25, 125…',proc:'5 · 5 = 25 · 5 = 125 · 5 = <b>625</b>'})
];

/* 2 · 2.ºB · las reglas */
const R=(id,et,ops,sol,codes,msgs,proc)=>opc(id,et,ops,sol,{oc:codes,msg:msgs,pista:'Piensa un ejemplo con números pequeños y compruébalo, por ejemplo con 2 y 3.',proc});
const ej2=()=>[
 R('2a',en(2,'Completa las reglas: elige la correcta en cada una.')+'<br>'+sp('a','m')+' · '+sp('a','n')+' =',
  [sp('a','m+n'),sp('a','m·n'),'(a · a)<sup>m+n</sup>',sp('a','m−n')],0,['','multExp','multBases','restaExp'],
  {multExp:'Los exponentes se multiplican solo en una potencia de potencia. En un producto de la misma base se suman.',multBases:'La base no se multiplica por sí misma: se queda igual y se suman los exponentes.',restaExp:'Restar los exponentes es para el cociente. El producto los suma.'},
  sp('a','m')+' · '+sp('a','n')+' = '+sp('a','m+n')),
 R('2b',sp('a','m')+' : '+sp('a','n')+' =',[sp('a','m:n'),sp('a','m+n'),sp('a','m−n'),sp(1,'m−n')],2,['divExp','sumaExp','','divBases'],
  {divExp:'Los exponentes no se dividen: se restan.',sumaExp:'Sumar los exponentes es para el producto. El cociente los resta.',divBases:'La base no se divide: a : a no cambia la base, solo se restan los exponentes.'},
  sp('a','m')+' : '+sp('a','n')+' = '+sp('a','m−n')),
 R('2c','('+sp('a','m')+')<sup>n</sup> =',[sp('a','m+n'),sp('a','m·n'),sp('a','mⁿ'),'(a · n)<sup>m</sup>'],1,['sumaExp','','expExp','baseN'],
  {sumaExp:'Sumar los exponentes es para un producto de la misma base. En una potencia de potencia se multiplican.',expExp:'Los exponentes no se elevan uno al otro: se multiplican.',baseN:'La base se queda igual; solo cambia el exponente, que es m · n.'},
  '('+sp('a','m')+')<sup>n</sup> = '+sp('a','m·n')),
 R('2d',sp('a',0)+' y '+sp('a',1)+' valen…',[sp('a',0)+' = 1 y '+sp('a',1)+' = a',sp('a',0)+' = 0 y '+sp('a',1)+' = a',sp('a',0)+' = 1 y '+sp('a',1)+' = 1',sp('a',0)+' = 0 y '+sp('a',1)+' = 1'],0,['','cero','unoMal','cerouno'],
  {cero:'Cualquier número (distinto de 0) elevado a 0 vale 1, no 0.',unoMal:'Un número elevado a 1 es el propio número: a¹ = a.',cerouno:'Revisa las dos: a⁰ = 1 y a¹ = a.'},
  sp('a',0)+' = 1 y '+sp('a',1)+' = a'),
 R('2e','(a · b)<sup>n</sup> =',['a · '+sp('b','n'),sp('a','n')+' + '+sp('b','n'),sp('a','n')+' · '+sp('b','n'),sp('a','n')+' · b'],2,['soloUno','suma','','soloUno'],
  {soloUno:'El exponente afecta a cada factor: hay que elevar a y b.',suma:'Es un producto, no una suma: aⁿ · bⁿ.'},
  '(a · b)<sup>n</sup> = '+sp('a','n')+' · '+sp('b','n')),
 R('2f',sp('a','−n')+' =',['−'+sp('a','n'),F(1,sp('a','n')),'−'+F(1,sp('a','n')),F('n','a')],1,['negat','','negat','otra'],
  {negat:'Un exponente negativo no hace negativo el resultado: significa 1 entre la potencia con exponente positivo.',otra:'Es 1 entre aⁿ: el exponente negativo se pasa a positivo dando la vuelta.'},
  sp('a','−n')+' = '+F(1,sp('a','n'))),
 R('2g','('+F('a','b')+')<sup>n</sup> =',[F('a',sp('b','n')),F(sp('a','n'),'b'),F(sp('a','n'),sp('b','n')),F('a · n','b · n')],2,['soloDen','soloNum','','bxe'],
  {soloDen:'Hay que elevar también el numerador.',soloNum:'Hay que elevar también el denominador.',bxe:MS.bxe},
  '('+F('a','b')+')<sup>n</sup> = '+F(sp('a','n'),sp('b','n')))
];

/* 3 · 2.ºB */
const ej3=()=>[
 num('3a',en(3,'Calcula.')+'<br>a) '+W(-2,4),16,{ck:'(-2)^4',trn:[[-16,'signoMal'],[-8,'bxe'],[8,'bxe']],
  msg:{signoMal:'Con paréntesis la base es −2. Exponente par: los signos − se emparejan y el resultado es positivo.',bxe:MS.bxe},
  pista:'Multiplica (−2) por sí mismo 4 veces. ¿Cuántos signos − hay?',proc:'(−2) · (−2) · (−2) · (−2) = <b>16</b> (exponente par → +)'}),
 num('3b','b) '+M+PC(2,4),-16,{ck:'-(2^4)',trn:[[16,'menos'],[-8,'bxe'],[8,'bxe']],
  msg:{menos:'Sin paréntesis, el exponente solo afecta al 2: −2⁴ es el opuesto de 2⁴ = 16.',bxe:MS.bxe},
  pista:'¿Hay paréntesis? Si no, primero calcula 2⁴ y después pon el signo menos.',proc:M+'(2 · 2 · 2 · 2) = <b>'+M+'16</b>'}),
 num('3c','c) '+W(-3,3),-27,{ck:'(-3)^3',trn:[[27,'parImpar'],[-9,'bxe'],[9,'bxe']],
  msg:{parImpar:'Exponente impar: queda un − sin emparejar, así que el resultado es negativo.',bxe:MS.bxe},
  pista:'Base negativa y exponente impar: el resultado es negativo.',proc:'(−3) · (−3) · (−3) = 9 · (−3) = <b>'+M+'27</b>'}),
 num('3d','d) '+W(-1,7),-1,{ck:'(-1)^7',trn:[[1,'parImpar'],[-7,'bxe'],[7,'bxe']],
  msg:{parImpar:'Exponente impar: el resultado es negativo.',bxe:MS.bxe},
  pista:'Base negativa y exponente impar: el resultado es negativo.',proc:'(−1)<sup>7</sup> = <b>'+M+'1</b> (exponente impar → −)'})
];

/* 4 · 2.ºB */
const ej4=()=>[
 ptn('4a',en(4,'Escribe como una sola potencia (no hace falta calcular el valor).')+'<br>a) '+W(3,5)+' · '+W(3,2),[3,7],{ck:'3^5*3^2',trn:[[3,10,'multExp'],[9,7,'multBases']],
  msg:{multExp:'Los exponentes se suman (misma base), no se multiplican.',multBases:'La base no se multiplica: se queda igual y se suman los exponentes.'},
  pista:'Misma base: se suma el exponente de cada factor.',proc:'3<sup>5</sup> · 3<sup>2</sup> = 3<sup>5+2</sup> = <b>3<sup>7</sup></b>'}),
 ptn('4b','b) '+W(7,8)+' : '+W(7,6),[7,2],{ck:'7^8/7^6',trn:[[7,14,'sumaExp'],[1,2,'divBases'],[7,48,'multExp']],
  msg:{sumaExp:MS.divSuma,divBases:'La base no se divide: se queda 7 y se restan los exponentes.',multExp:MS.divSuma},
  pista:'Misma base: se resta el exponente del divisor al del dividendo.',proc:'7<sup>8</sup> : 7<sup>6</sup> = 7<sup>8−6</sup> = <b>7<sup>2</sup></b>'}),
 ptn('4c','c) ('+W(2,3)+')<sup>4</sup>',[2,12],{ck:'(2^3)^4',trn:[[2,7,'sumaExp'],[2,81,'expPot']],
  msg:{sumaExp:MS.potPot,expPot:'Los exponentes no se elevan uno al otro: se multiplican, 3 · 4.'},
  pista:'Potencia de una potencia: se multiplican los exponentes.',proc:'(2<sup>3</sup>)<sup>4</sup> = 2<sup>3 · 4</sup> = <b>2<sup>12</sup></b>'}),
 ptn('4d','d) 6 · '+W(6,3),[6,4],{ck:'6*6^3',trn:[[6,3,'sinUno'],[36,3,'multBases'],[36,4,'multBases']],
  msg:{sinUno:'El 6 de delante es 6¹: hay que sumar su exponente 1 al 3.',multBases:'La base no se multiplica: se queda 6 y se suman los exponentes.'},
  pista:'6 es lo mismo que 6¹.',proc:'6 · 6<sup>3</sup> = 6<sup>1</sup> · 6<sup>3</sup> = 6<sup>1+3</sup> = <b>6<sup>4</sup></b>'})
];

/* 5 · 2.ºB */
const ej5=()=>[
 frc('5a',en(5,'Exponente negativo. Calcula.')+'<br>a) '+W(2,-3),[1,8],{ck:'2^-3',tr:[[-1,8,'negat'],[-8,1,'negat'],[-6,1,'bxe'],[8,1,'noInv']],
  msg:{negat:MS.negat,bxe:MS.bxe,noInv:MS.noInv},pista:'Exponente negativo → 1 entre la potencia con el exponente positivo.',proc:'2<sup>−3</sup> = 1 / 2<sup>3</sup> = <b>1/8</b>'}),
 num('5b','b) '+W(10,-4)+' (escríbelo en decimal)',0.0001,{ck:'10^-4',trn:[[-0.0001,'negat'],[0.001,'ceros'],[0.00001,'ceros'],[10000,'noInv'],[-40,'bxe'],[40,'bxe']],
  msg:{negat:'Un exponente negativo no hace negativo el número: lo hace menor que 1.',ceros:'10⁻⁴ = 1/10 000: la cifra 1 queda en la 4.ª posición decimal (tres ceros después de la coma).',noInv:'Eso sería 10⁴. Con exponente negativo el número es menor que 1.',bxe:MS.bxe},
  pista:'10⁻⁴ = 1 / 10⁴ = 1 / 10 000.',proc:'10<sup>−4</sup> = 1 / 10 000 = <b>0,0001</b>'}),
 ptn('5c1','c) '+W(5,3)+' : '+W(5,5)+' → escríbelo como una sola potencia.',[5,-2],{ck:'5^3/5^5',trn:[[5,2,'alRev'],[5,8,'sumaExp'],[1,-2,'divBases']],
  msg:{alRev:'Se resta el exponente del dividendo menos el del divisor: 3 − 5, aunque salga negativo (pulsa ±).',sumaExp:MS.divSuma,divBases:'La base no se divide: se queda 5.'},
  pista:'Misma base: 3 − 5. Pulsa ± delante del exponente si sale negativo.',proc:'5<sup>3</sup> : 5<sup>5</sup> = 5<sup>3−5</sup> = <b>5<sup>−2</sup></b>'}),
 frc('5c2','c) …y su valor.',[1,25],{ck:'5^3/5^5',tr:[[-1,25,'negat'],[-25,1,'negat'],[25,1,'noInv'],[-10,1,'bxe']],
  msg:{negat:MS.negat,noInv:MS.noInv,bxe:MS.bxe},pista:'5⁻² = 1 / 5².',proc:'5<sup>−2</sup> = 1 / 5<sup>2</sup> = <b>1/25</b>'}),
 frc('5d','d) '+W(-3,-2),[1,9],{ck:'(-3)^-2',tr:[[-1,9,'signoMal'],[9,1,'noInv'],[-9,1,'bxe'],[-6,1,'bxe']],
  msg:{signoMal:'La base es −3 y el exponente (aunque sea −2) tiene paridad par: los signos − se emparejan y sale positivo.',noInv:MS.noInv,bxe:MS.bxe},
  pista:'Primero invierte: (−3)⁻² = 1 / (−3)². Después calcula (−3)².',proc:'(−3)<sup>−2</sup> = 1 / (−3)<sup>2</sup> = <b>1/9</b>'})
];

/* 6 · 2.ºB */
const ej6=()=>[
 opc('6a',en(6,'Notación científica.')+'<br>a) Escribe 4 500 000 en notación científica.',['4,5 · 10<sup>6</sup>','45 · 10<sup>5</sup>','0,45 · 10<sup>7</sup>','4,5 · 10<sup>5</sup>'],0,
  {oc:['','nmay','nmenor','ceros'],msg:{nmay:'Vale lo mismo, pero el número de delante es mayor que 10: no está en notación científica.',nmenor:'Vale lo mismo, pero el número de delante es menor que 1.',ceros:'Has contado solo los ceros: la coma salta 6 lugares, hasta quedar detrás del 4.'},
   pista:'Dos condiciones: el número de delante, 1 o más y menor que 10; y que valga lo mismo.',proc:'4 500 000 → coma detrás del 4, salta 6 lugares → <b>4,5 · 10<sup>6</sup></b>'}),
 opc('6b','b) Escribe 0,00072 en notación científica.',['7,2 · 10<sup>−3</sup>','7,2 · 10<sup>−4</sup>','7,2 · 10<sup>4</sup>','72 · 10<sup>−5</sup>'],1,
  {oc:['ceros','','expPos','nmay'],msg:{ceros:MS.ceros,expPos:MS.expPos,nmay:'Vale lo mismo, pero el número de delante es mayor que 10: no está en notación científica.'},
   pista:'Número menor que 1 → exponente negativo. Cuenta los lugares que salta la coma hasta quedar detrás del 7.',proc:'0,00072 → la coma salta 4 lugares a la derecha → <b>7,2 · 10<sup>−4</sup></b>'}),
 num('6c','c) 3,8 · 10<sup>5</sup> escrito sin potencia',380000,{ck:'3.8*10^5',trn:[[38000,'ceros'],[3800000,'ceros']],
  msg:{ceros:'La coma salta 5 lugares a la derecha: 3,8 → 380 000.'},pista:'Mueve la coma 5 lugares a la derecha; si faltan cifras, rellena con ceros.',proc:'3,8 · 10<sup>5</sup> → 3,8 con la coma 5 lugares a la derecha = <b>380 000</b>'}),
 num('6d','d) 6 · 10<sup>'+M+'3</sup> escrito sin potencia',0.006,{ck:'6*10^-3',trn:[[0.0006,'ceros'],[0.06,'ceros'],[6000,'expPos'],[-0.006,'negat']],
  msg:{ceros:'La coma salta 3 lugares a la izquierda desde el 6: 0,006.',expPos:'Con exponente negativo el número es menor que 1: la coma va a la izquierda.',negat:'Un exponente negativo no hace negativo el número: lo hace menor que 1.'},
  pista:'Exponente negativo → número menor que 1. Mueve la coma 3 lugares a la izquierda.',proc:'6 · 10<sup>−3</sup> = <b>0,006</b>'})
];

/* 7 · 2.ºB (tres apartados) */
const ej7B=()=>[
 frc('7a',en(7,'Potencias de fracciones. Calcula.')+'<br>a) '+FW(2,3,3),[8,27],{ck:'(2/3)^3',tr:[[2,27,'soloDen'],[8,3,'soloNum'],[6,9,'bxe']],
  msg:{soloDen:'También hay que elevar el numerador: 2³ = 8.',soloNum:'También hay que elevar el denominador: 3³ = 27.',bxe:MS.bxe},
  pista:'Se eleva el numerador y el denominador.',proc:'(2/3)<sup>3</sup> = 2<sup>3</sup> / 3<sup>3</sup> = <b>8/27</b>'}),
 frc('7b','b) '+FW(1,5,2),[1,25],{ck:'(1/5)^2',tr:[[1,5,'soloNum'],[1,10,'bxe']],
  msg:{soloNum:'También hay que elevar el denominador: 5² = 25.',bxe:MS.bxe},
  pista:'Se eleva el numerador y el denominador.',proc:'(1/5)<sup>2</sup> = 1<sup>2</sup> / 5<sup>2</sup> = <b>1/25</b>'}),
 frc('7c','c) '+FW(3,2,4),[81,16],{ck:'(3/2)^4',tr:[[81,2,'soloNum'],[3,16,'soloDen'],[12,8,'bxe']],
  msg:{soloNum:'También hay que elevar el denominador: 2⁴ = 16.',soloDen:'También hay que elevar el numerador: 3⁴ = 81.',bxe:MS.bxe},
  pista:'Se eleva el numerador y el denominador.',proc:'(3/2)<sup>4</sup> = 3<sup>4</sup> / 2<sup>4</sup> = <b>81/16</b>'})
];

/* 8 · apartados a-e comunes; f distinto en cada grupo. Cada apartado: la potencia y su valor. */
const ej8=(fGrupo)=>{
 const L=[
  ptn('8a1',en(8,'Simplifica hasta dejar una sola potencia y calcula su valor. Muestra los pasos en tu cuaderno.')+'<br>a) ('+W(2,5)+' · '+W(2,3)+') : ('+W(2,2)+')<sup>3</sup> = una sola potencia',[2,2],
   {ck:'(2^5*2^3)/(2^2)^3',trn:[[2,3,'potPot'],[2,14,'divSuma']],msg:{potPot:'Revisa ('+'2²)³: '+MS.potPot,divSuma:MS.divSuma},
    pista:'Primero el paréntesis (2⁵ · 2³) y la potencia de potencia (2²)³; después el cociente.',proc:'(2<sup>5</sup> · 2<sup>3</sup>) : (2<sup>2</sup>)<sup>3</sup> = 2<sup>8</sup> : 2<sup>6</sup> = <b>2<sup>2</sup></b>'}),
  num('8a2','a) …y su valor',4,{ck:'(2^5*2^3)/(2^2)^3',trn:[[-4,'signoMal'],[16,'bxe']],msg:{signoMal:'Resultado positivo: 2² = 4.',bxe:MS.bxe},pista:'2² = 2 · 2.',proc:'2<sup>2</sup> = <b>4</b>'}),
  ptn('8b1','b) ('+W(3,4)+')<sup>2</sup> : ('+W(3,3)+' · '+W(3,2)+') = una sola potencia',[3,3],
   {ck:'(3^4)^2/(3^3*3^2)',trn:[[3,1,'potPot'],[3,13,'divSuma']],msg:{potPot:'Revisa (3⁴)²: '+MS.potPot,divSuma:MS.divSuma},
    pista:'(3⁴)² se multiplica; el paréntesis de abajo se suma; después se resta.',proc:'(3<sup>4</sup>)<sup>2</sup> : (3<sup>3</sup> · 3<sup>2</sup>) = 3<sup>8</sup> : 3<sup>5</sup> = <b>3<sup>3</sup></b>'}),
  num('8b2','b) …y su valor',27,{ck:'(3^4)^2/(3^3*3^2)',trn:[[9,'bxe'],[81,'cuenta']],msg:{bxe:MS.bxe,cuenta:'3³ son 3 factores iguales a 3: 3 · 3 · 3.'},pista:'3³ = 3 · 3 · 3.',proc:'3<sup>3</sup> = 3 · 3 · 3 = <b>27</b>'}),
  ptn('8c1','c) '+W(5,-2)+' · '+W(5,6)+' : '+W(5,3)+' = una sola potencia',[5,1],
   {ck:'5^-2*5^6/5^3',trn:[[5,5,'signoExp'],[5,7,'divSuma']],msg:{signoExp:'El primer exponente es −2, no 2: cuenta el signo.',divSuma:MS.divSuma},
    pista:'Primero el producto (suma los exponentes: −2 + 6); después el cociente (resta 3).',proc:'5<sup>−2</sup> · 5<sup>6</sup> : 5<sup>3</sup> = 5<sup>4</sup> : 5<sup>3</sup> = <b>5<sup>1</sup></b>'}),
  num('8c2','c) …y su valor',5,{ck:'5^-2*5^6/5^3',trn:[[1,'exp0'],[25,'bxe']],msg:{exp0:'5¹ = 5, no 1.',bxe:'5¹ es el propio 5.'},pista:'5¹ = 5.',proc:'5<sup>1</sup> = <b>5</b>'}),
  ptn('8d1','d) '+W(-2,3)+' · '+W(-2,5)+' : '+W(-2,6)+' = una sola potencia',[-2,2],
   {ck:'(-2)^3*(-2)^5/(-2)^6',trn:[[2,2,'signoBase'],[-2,14,'divSuma']],msg:{signoBase:'La base es −2, con su signo: la potencia es (−2)². Pulsa ± delante de la base.',divSuma:MS.divSuma},
    pista:'La base se queda igual, (−2), con su signo. Suma 3 + 5 y resta 6.',proc:'(−2)<sup>3</sup> · (−2)<sup>5</sup> : (−2)<sup>6</sup> = (−2)<sup>8</sup> : (−2)<sup>6</sup> = <b>(−2)<sup>2</sup></b>'}),
  num('8d2','d) …y su valor',4,{ck:'(-2)^3*(-2)^5/(-2)^6',trn:[[-4,'signoVal'],[-2,'bxe']],msg:{signoVal:'Exponente par: los signos − se emparejan y el resultado es positivo.',bxe:MS.bxe},pista:'(−2)² = (−2) · (−2).',proc:'(−2)<sup>2</sup> = <b>4</b>'}),
  ptn('8e1','e) '+W(10,-3)+' · '+W(10,5)+' : '+W(10,-2)+' = una sola potencia',[10,4],
   {ck:'10^-3*10^5/10^-2',trn:[[10,0,'divNeg'],[10,6,'signoExp']],msg:{divNeg:'Restar un exponente negativo es sumarlo: 2 − (−2) = 2 + 2.',signoExp:'El primer exponente es −3, no 3: cuenta el signo.'},
    pista:'Producto: −3 + 5. Cociente: resta el exponente del divisor, que es −2.',proc:'10<sup>−3</sup> · 10<sup>5</sup> : 10<sup>−2</sup> = 10<sup>2</sup> : 10<sup>−2</sup> = 10<sup>2−(−2)</sup> = <b>10<sup>4</sup></b>'}),
  num('8e2','e) …y su valor',10000,{ck:'10^-3*10^5/10^-2',trn:[[1000,'ceros'],[100000,'ceros'],[40,'bxe']],msg:{ceros:'10⁴ es un 1 seguido de 4 ceros: 10 000.',bxe:MS.bxe},pista:'10⁴ = 1 y cuatro ceros.',proc:'10<sup>4</sup> = <b>10 000</b>'})
 ];
 if(fGrupo==='A')L.push(
  num('8f1','f) '+FW(2,3,5)+' · '+FW(2,3,-3)+' : '+FW(2,3,4)+' = '+'('+F(2,3)+')<sup>□</sup>. ¿Qué exponente va en el hueco?',-2,
   {ckh:['(2/3)^5*(2/3)^-3/(2/3)^4','(2/3)^X'],trn:[[4,'signoExp'],[6,'divSuma'],[2,'abs']],msg:{signoExp:'El segundo exponente es −3: sumarlo es restar 3, no sumar 3.',divSuma:MS.divSuma,abs:'Sale negativo: 5 − 3 − 4 = −2 (pulsa ±).'},
    pista:'Misma base: 5 + (−3) y después se resta 4.',proc:'(2/3)<sup>5</sup> · (2/3)<sup>−3</sup> : (2/3)<sup>4</sup> = (2/3)<sup>2</sup> : (2/3)<sup>4</sup> = (2/3)<sup><b>−2</b></sup>'}),
  frc('8f2','f) …y su valor',[9,4],{ck:'(2/3)^5*(2/3)^-3/(2/3)^4',tr:[[-4,9,'negat'],[4,9,'noInv'],[-9,4,'negat']],
   msg:{negat:MS.negat,noInv:MS.noInv},pista:'Invierte la fracción y pasa el exponente a positivo.',proc:'(2/3)<sup>−2</sup> = (3/2)<sup>2</sup> = <b>9/4</b>'}));
 else L.push(
  ptn('8f1','f) ('+W(7,2)+')<sup>3</sup> : ('+W(7,4)+' · '+W(7,3)+') = una sola potencia',[7,-1],
   {ck:'(7^2)^3/(7^4*7^3)',trn:[[7,1,'signoExp'],[7,13,'divSuma'],[7,-2,'potPot']],msg:{signoExp:'Sale negativo: 6 − 7 = −1 (pulsa ±).',divSuma:MS.divSuma,potPot:'Revisa (7²)³: '+MS.potPot},
    pista:'(7²)³ se multiplica (2 · 3); el paréntesis de abajo se suma (4 + 3); después se resta.',proc:'(7<sup>2</sup>)<sup>3</sup> : (7<sup>4</sup> · 7<sup>3</sup>) = 7<sup>6</sup> : 7<sup>7</sup> = <b>7<sup>−1</sup></b>'}),
  frc('8f2','f) …y su valor',[1,7],{ck:'(7^2)^3/(7^4*7^3)',tr:[[-1,7,'negat'],[7,1,'noInv'],[-7,1,'bxe']],
   msg:{negat:MS.negat,noInv:MS.noInv,bxe:MS.bxe},pista:'7⁻¹ = 1 / 7.',proc:'7<sup>−1</sup> = <b>1/7</b>'}));
 return L};

/* 9 */
const ej9=()=>[
 ptn('9a',en(9,'En un almacén hay 4 estanterías. Cada estantería tiene 4 baldas, en cada balda hay 4 cajas y en cada caja hay '+sp(4,2)+' tornillos.')+'<br>a) Escribe el número total de tornillos como una sola potencia de 4.',[4,5],
  {ck:'4*4*4*4^2',trn:[[4,2,'multExp'],[4,4,'cuentaMal']],msg:{multExp:'Los exponentes se suman (misma base), no se multiplican: 1 + 1 + 1 + 2.',cuentaMal:'Las cajas llevan 4² tornillos: son 2 factores 4, no 1. Suma 1 + 1 + 1 + 2.'},
   pista:'Total = 4 · 4 · 4 · 4². Cuenta los factores 4 que hay en total.',proc:'4 · 4 · 4 · 4<sup>2</sup> = 4<sup>1+1+1+2</sup> = <b>4<sup>5</sup></b>'}),
 num('9b','b) ¿Cuántos tornillos hay?',1024,{ck:'4^5',trn:[[20,'bxe'],[256,'cuentaMal'],[4096,'cuentaMal']],msg:{bxe:MS.bxe,cuentaMal:'Revisa el exponente de la respuesta anterior: 4⁵ = 4 · 4 · 4 · 4 · 4.'},
  pista:'4⁵ = 4 · 4 · 4 · 4 · 4. Ve multiplicando: 16, 64, 256…',proc:'4<sup>5</sup> = 16 · 4 · 4 · 4 = <b>1 024</b>'})
];

/* 10 */
const ej10=()=>[
 num('10a1',en(10,'Una bacteria mide 0,000003 m y un grano de arena mide 0,0005 m.')+'<br>a) Escribe las dos medidas en notación científica.<br>0,000003 = 3 · 10<sup>□</sup>. ¿Qué exponente va en el hueco?',-6,
  {ckh:['0.000003','3*10^X'],trn:[[6,'expPos'],[-5,'ceros']],msg:{expPos:MS.expPos,ceros:'Has contado solo los ceros (5). La coma salta 6 lugares hasta quedar detrás del 3.'},
   pista:'Cuenta los lugares que salta la coma hacia la derecha hasta quedar detrás del 3.',proc:'0,000003 → la coma salta 6 lugares → 3 · 10<sup><b>−6</b></sup>'}),
 num('10a2','0,0005 = 5 · 10<sup>□</sup>. ¿Qué exponente va en el hueco?',-4,
  {ckh:['0.0005','5*10^X'],trn:[[4,'expPos'],[-3,'ceros']],msg:{expPos:MS.expPos,ceros:'Has contado solo los ceros (3). La coma salta 4 lugares hasta quedar detrás del 5.'},
   pista:'Cuenta los lugares que salta la coma hacia la derecha hasta quedar detrás del 5.',proc:'0,0005 → la coma salta 4 lugares → 5 · 10<sup><b>−4</b></sup>'}),
 opc('10b','b) ¿Cuál es más pequeña y por qué? Fíjate solo en el exponente.',
  ['La bacteria: su exponente (−6) es menor que el del grano (−4)','El grano de arena: su exponente (−4) es menor que el de la bacteria (−6)','La bacteria: 3 es menor que 5','El grano de arena: tiene menos ceros'],0,
  {oc:['','mayorNeg','mant','ceros'],msg:{mayorNeg:'−4 es mayor que −6: con exponentes negativos, cuanto más negativo, más pequeño es el número.',mant:'Con potencias de 10 se compara primero el exponente; el número de delante solo desempata si los exponentes son iguales.',ceros:'Tiene menos ceros, sí, pero eso lo hace más grande: 0,0005 > 0,000003. Compara los exponentes.'},
   pista:'Compara −6 y −4: ¿cuál es menor?',proc:'3 · 10<sup>−6</sup> y 5 · 10<sup>−4</sup>: −6 < −4, así que la bacteria es la más pequeña.'})
];

/* 11-15 · Busca el error (dos partes: dónde está el error + la respuesta correcta) */
const OPN='No hay error';
const err=(n,quien,expr,opts,ok,codes,msgs,id2)=>opc(n+'a',en(n,quien+' ha resuelto: <b>'+expr+'</b><br>Cada alumno se ha equivocado. Primero, ¿dónde está el error?'),opts,ok,{oc:codes,msg:Object.assign({sinError:MS.sinError},msgs),pista:'Repasa los pasos uno a uno, aplicando la regla de cada uno.',proc:'Busca el primer paso en el que no se aplica bien la regla.'});
const ej11=()=>[
 err(11,'Nerea','('+W(2,3)+')<sup>2</sup> · '+W(2,-4)+' = '+W(2,5)+' · '+W(2,-4)+' = '+W(2,1)+' = 2',
  ['En el primer paso: (2³)² no es 2⁵','En el segundo paso: 2⁵ · 2⁻⁴ no es 2¹','En el último paso: 2¹ no es 2',OPN],0,['','paso2','paso3','sinError'],
  {paso2:'Ese paso está bien: 5 + (−4) = 1. Mira el paso anterior.',paso3:'Ese paso está bien: 2¹ = 2. El error viene antes.'}),
 num('11b','Ahora escribe el resultado correcto.',4,{ck:'(2^3)^2*2^-4',trn:[[2,'repite']],msg:{repite:'Ese es el resultado con el error de Nerea. Corrige el primer paso: (2³)² = 2⁶.'},
  pista:'(2³)² = 2⁶. Después 2⁶ · 2⁻⁴ = 2⁶⁺⁽⁻⁴⁾.',proc:'(2<sup>3</sup>)<sup>2</sup> · 2<sup>−4</sup> = 2<sup>6</sup> · 2<sup>−4</sup> = 2<sup>2</sup> = <b>4</b>'})
];
const ej12=()=>[
 err(12,'Iván',W(5,-2)+' · '+W(5,-3)+' = '+W(5,6),
  ['Ha multiplicado los exponentes (−2 · −3 = 6) en vez de sumarlos','Ha restado los exponentes','Ha multiplicado las bases',OPN],0,['','resta','bases','sinError'],
  {resta:'Restar sería −2 − (−3) = 1, y no sale 6.',bases:'La base se queda igual: 5. No se multiplica.'}),
 ptn('12b','Escribe el resultado correcto como una sola potencia.',[5,-5],{ck:'5^-2*5^-3',trn:[[5,6,'repite'],[5,5,'signoMal'],[5,1,'resta']],
  msg:{repite:'Ese es el resultado con el error de Iván: los exponentes se suman.',signoMal:'Los dos exponentes son negativos: −2 + (−3) = −5. Pulsa ±.',resta:'Es un producto: se suman, −2 + (−3).'},
  pista:'Producto de la misma base: se suman los exponentes, −2 + (−3).',proc:'5<sup>−2</sup> · 5<sup>−3</sup> = 5<sup>−2+(−3)</sup> = <b>5<sup>−5</sup></b>'})
];
const ej13=()=>[
 err(13,'Lucas','0,00045 = 4,5 · 10<sup>'+M+'3</sup>',
  ['La mantisa: debería ser 4,05','El exponente: la coma salta 4 lugares, no 3','El signo del exponente: tendría que ser positivo',OPN],1,['mant','','signoExp','sinError'],
  {mant:'4,5 está bien: la coma va detrás de la primera cifra distinta de 0 (el 4).',signoExp:'El número es menor que 1: el exponente es negativo. El signo está bien.'}),
 num('13b','¿Cuál es el exponente correcto?',-4,{ckh:['0.00045','4.5*10^X'],trn:[[-3,'repite'],[4,'expPos'],[3,'expPos']],msg:{repite:'Ese es el exponente con el error de Lucas. Cuenta bien los lugares.',expPos:MS.expPos},
  pista:'Cuenta cuántos lugares salta la coma desde 0,00045 hasta quedar detrás del 4.',proc:'0,00045 → la coma salta 4 lugares → 4,5 · 10<sup><b>−4</b></sup>'})
];
const ej14=()=>[
 err(14,'Sergio','(2 + 3)<sup>2</sup> = 2<sup>2</sup> + 3<sup>2</sup> = 13',
  ['Ha repartido el exponente en la suma: (2+3)² no es 2²+3²','Se ha equivocado al calcular 2² + 3²','Cree que el exponente 2 significa multiplicar por 2',OPN],0,['','calc','bxe','sinError'],
  {calc:'2² + 3² = 4 + 9 = 13: esa cuenta está bien. El error está en el primer paso.',bxe:'Eso no aparece en su resolución: mira cómo pasa de (2+3)² a 2² + 3².'}),
 num('14b','Ahora escribe el resultado correcto.',25,{ck:'(2+3)^2',trn:[[13,'repite'],[10,'bxe']],msg:{repite:'Ese es el resultado con el error de Sergio.',bxe:'(2 + 3)² = 5 · 5, no 5 · 2.'},
  pista:'Primero la suma del paréntesis, después el exponente.',proc:'(2 + 3)<sup>2</sup> = 5<sup>2</sup> = <b>25</b>'})
];
const ej15A=()=>[
 err(15,'Marta',FW(2,3,-2)+' = '+M+F(4,9),
  ['El exponente negativo invierte la fracción; no cambia el signo del resultado','Se ha equivocado al elevar al cuadrado: 2² y 3² no son 4 y 9','Debía sumar los exponentes',OPN],0,['','cuad','suma','sinError'],
  {cuad:'2² = 4 y 3² = 9 están bien. El error es otro.',suma:'No hay dos potencias que sumar: es una sola potencia de una fracción.'}),
 frc('15b','Ahora escribe el resultado correcto.',[9,4],{ck:'(2/3)^-2',tr:[[-4,9,'negat'],[4,9,'noInv'],[-9,4,'negat']],msg:{negat:MS.negat,noInv:MS.noInv},
  pista:'Invierte la fracción y pasa el exponente a positivo; después eleva al cuadrado.',proc:'(2/3)<sup>−2</sup> = (3/2)<sup>2</sup> = <b>9/4</b>'})
];

/* Cierre: 16 en 2.ºA, 15 en 2.ºB */
const cierre=n=>[
 opc(n+'a',en(n,'¿Qué diferencia hay entre '+W(2,-3)+' y '+M+PC(2,3)+'? Elige la explicación correcta.'),
  ['2⁻³ es una fracción positiva (1/8); −2³ es el opuesto de 2³ (−8)','Son iguales: las dos valen −8','Son iguales: las dos valen 1/8','2⁻³ vale −8 y −2³ vale 1/8'],0,
  {oc:['','igualesNeg','igualesFrac','cruzado'],msg:{igualesNeg:'2⁻³ no es negativo: un exponente negativo invierte, no cambia el signo.',igualesFrac:'−2³ no es una fracción: es el opuesto de 2³ = 8.',cruzado:'Están cambiados: 2⁻³ = 1/8 y −2³ = −8.'},
   pista:'Calcula cada una por separado: el exponente negativo invierte; el − de delante cambia el signo.',proc:'2<sup>−3</sup> = 1/2<sup>3</sup> = 1/8 · −2<sup>3</sup> = −(2 · 2 · 2) = −8'}),
 frc(n+'b','…el valor de '+W(2,-3),[1,8],{ck:'2^-3',tr:[[-1,8,'negat'],[-8,1,'negat'],[8,1,'noInv'],[-6,1,'bxe']],msg:{negat:MS.negat,noInv:MS.noInv,bxe:MS.bxe},
  pista:'2⁻³ = 1 / 2³.',proc:'2<sup>−3</sup> = <b>1/8</b>'}),
 num(n+'c','…el valor de '+M+PC(2,3),-8,{ck:'-(2^3)',trn:[[8,'menos'],[-6,'bxe'],[6,'bxe']],msg:{menos:'Sin paréntesis, el exponente solo afecta al 2: −2³ es el opuesto de 2³ = 8.',bxe:MS.bxe},
  pista:'Primero 2³, después el signo menos.',proc:M+'2<sup>3</sup> = <b>'+M+'8</b>'})
];

/* ============ MONTAJE ============ */
const R1=info('r1','<h3>Ronda 1 · Recuerda</h3><p class="muted">Sin apuntes. Si te atascas, escribe lo que sepas y sigue.</p>');
const R2=info('r2','<h3>Ronda 2 · Calcula</h3>');
const R3=info('r3','<h3>Ronda 3 · Simplifica y resuelve</h3><p class="muted">Muestra los pasos en tu cuaderno: en el examen cuentan.</p>');
const R4=info('r4','<h3>Ronda 4 · Busca el error</h3><p class="muted">Cada alumno se ha equivocado. Primero elige dónde está el error y después escribe la respuesta correcta.</p>');
const RC=info('rc','<h3>Cierre</h3>');

const COMUN={
 mandado:'2026-12-02',plazo:'2026-12-04T23:59',fijo:1,sgn:1,sem:1,
 limite:'Usa tu hoja de la RP del lunes 30/11: escribe aquí cada resultado y pulsa «Comprobar». Si fallas, sale una pista; si fallas dos veces, sale el procedimiento: cópialo en tu cuaderno. Cajas de potencia: la base a la izquierda y el exponente a la derecha; si algo es negativo, pulsa ± delante de esa caja.',
 semP:'Antes de entregar: ¿cómo llevas las potencias y la notación científica?',
 sems:[[3,'🟢','Lo tengo claro: sé hacerlo y explicar por qué.'],[2,'🟡','Casi: a veces dudo (el signo, la coma…).'],[1,'🔴','Todavía no: me pierdo.']],
 semL:'Una frase: ¿qué te ha costado más y cómo te sientes después de intentarlo?'
};

UDH.deber(Object.assign({id:'d3a',grupos:['2ºA'],titulo:'Corregir la RP del lunes 30/11',ref:'Potencias · ejercicios 8 a 16 (los demás ya se corrigieron en clase)',
 items:[].concat([R3],ej8('A'),ej9(),ej10(),[R4],ej11(),ej12(),ej13(),ej14(),ej15A(),[RC],cierre(16))},COMUN));

UDH.deber(Object.assign({id:'d3b',grupos:['2ºB'],titulo:'Corregir la RP del lunes 30/11',ref:'Potencias · la hoja entera (ejercicios 1 a 15)',
 items:[].concat([R1],ej1(),ej2(),ej3(),[R2],ej4(),ej5(),ej6(),ej7B(),[R3],ej8('B'),ej9(),ej10(),[R4],ej11(),ej12(),ej13(),ej14(),[RC],cierre(15))},COMUN));
})();
/* D4 · Retrieval practice de B1-B4 + raíz cuadrada (5.1, 5.2 y, solo 2.ºA, 5.3). Mandados vie 11/12/2026, plazo dom 13/12/2026 23:59.
   Números propios por alumno (semilla del nombre) con «Hacer otro similar». Cada apartado ataca un error típico con mensaje propio.
   Criterio de cada tipo (interno, no se muestra): todos 1.2. Formativos: solo se registran 9.2 (entrega) y 9.1 (semáforo + frase).
   Valores evitados a propósito: radicandos 14, 20, 21; raíz exacta b∈{7,9,11-15}; raíz entera b 6-15 (solo en el apartado inverso b 6-9, que va al revés);
   (−b)ⁿ solo con n impar; sin raíz de fracción (no dada). Cuentas verificadas por script (d4_test.js). */
(function(){
'use strict';
const {pot:P,potC:PC,col}=UDH.L,F=UDH.F;
const rng=s=>()=>{s=(s+0x6D2B79F5)>>>0;let t=s;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296};
const ent=(r,a,b)=>a+Math.floor(r()*(b-a+1));
const pick=(r,L)=>L[Math.floor(r()*L.length)];
const shuf=(r,L)=>{L=L.slice();for(let i=L.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[L[i],L[j]]=[L[j],L[i]]}return L};
const M='−';
const sg=n=>n<0?M+(-n):String(n);
const lim=(sol,L)=>{const v=[sol],o=[];L.forEach(x=>{if(!v.includes(x[0])){v.push(x[0]);o.push(x)}});return o};
const limP=(sol,L)=>{const v=[sol[1]],o=[];L.forEach(x=>{if(!v.includes(x[1])){v.push(x[1]);o.push(x)}});return o};
const limF=(sol,L)=>L.filter(x=>x[0]*sol[1]!==x[1]*sol[0]);
const dec2=sq=>Math.floor(sq/100)+','+String(sq%100).padStart(2,'0');   /* sq/100 con coma, dos cifras */
const sq100=n=>{n=Math.round(n*100);return dec2(n)};

/* opción múltiple con orden barajado: L = [[texto, código ('' = correcta)],…] */
const opcS=(r,et,L,msg,pista,proc)=>{const o=shuf(r,L);
  return{tipo:'opc',et,ops:o.map(x=>x[0]),sol:o.findIndex(x=>x[1]===''),oc:o.map(x=>x[1]),msg,pista,proc}};

/* Pool de la raíz entera: [b, resto] con b 3-5 y radicando ∉ {14,20,21}; el resto queda cerca del cuadrado siguiente (tienta a subir) */
const POOL_E=[[3,4],[3,6],[4,6],[4,7],[4,8],[5,7],[5,8],[5,9],[5,10]];
/* Radicandos no cuadrados para la aproximación, 1 cifra decimal por defecto distinta del redondeo en la mayoría; ∉ {14,20,21} */
const POOL_A=[10,15,19,22,23,24,26,27,28];
const kdec=R=>{let k=0;while((k+1)*(k+1)<=100*R)k++;return k};   /* mayor k con (k/10)² ≤ R */

/* ===================== RONDA 1 · RECUERDA (B1-B4) ===================== */
const REC=[
 /* B1 · 1.2 · base negativa, exponente impar */
 r=>{const b=ent(r,2,6),n=b<=3?pick(r,[3,5]):3,v=Math.pow(b,n);
  return{tipo:'num',cr:'1.2',et:'Calcula: '+PC('('+M+b+')',n),sol:-v,ck:'(-'+b+')**'+n,
   trn:lim(-v,[[v,'signo'],[-b*n,'axn'],[b*n,'axn']]),
   msg:{signo:'Con exponente impar el resultado conserva el signo de la base: un número negativo multiplicado un número impar de veces sigue siendo negativo.',
    axn:'El exponente no multiplica a la base: dice cuántos factores iguales hay.'},
   pista:'Multiplica ('+M+b+') por sí mismo '+n+' veces y cuenta los signos menos: ¿par o impar?',
   proc:PC('('+M+b+')',n)+' = '+Array(n).fill('('+M+b+')').join(' · ')+' = <b>'+M+v+'</b> (exponente impar → signo −)'}},
 /* B2 · 1.2 · exponente de un número pequeño en notación científica */
 r=>{const d1=ent(r,1,9),d2=ent(r,1,9),d3=ent(r,1,9),k=ent(r,3,6),num='0,'+'0'.repeat(k-1)+d1+d2+d3;
  return{tipo:'num',cr:'1.2',et:num+' = '+d1+','+d2+d3+' · '+PC('10','□')+'. ¿Qué exponente va en el hueco? (pulsa ± si es negativo)',sol:-k,ck:'-'+k,
   trn:lim(-k,[[k,'sinsig'],[-(k-1),'ceros'],[-(k+1),'mas']]),
   msg:{sinsig:'El número es menor que 1: el exponente es negativo (pulsa ±).',
    ceros:'Has contado solo los ceros detrás de la coma. Cuenta también el lugar de la 1.ª cifra distinta de 0: la coma salta hasta quedar detrás del '+d1+'.',
    mas:'Te has pasado un lugar: la coma queda justo detrás del '+d1+'.'},
   pista:'Cuenta cuántos lugares salta la coma hasta quedar detrás del '+d1+'. Número pequeño → exponente negativo.',
   proc:num+' → coma detrás del '+d1+' ('+k+' lugares a la derecha) → '+d1+','+d2+d3+' · '+PC('10',M+k)+' → exponente <b>'+M+k+'</b>'}},
 /* B3 · 1.2 · producto y cociente de la misma base (mezcla) */
 r=>{const a=pick(r,[4,6,8,9]),m=ent(r,2,5),n=ent(r,2,5),tot=m+n,p=ent(r,2,Math.min(tot-2,6)),e=tot-p;
  return{tipo:'potn',cr:'1.2',et:'Escribe como una sola potencia: '+PC(a,m)+' · '+PC(a,n)+' : '+PC(a,p),sol:[a,e],ck:a+'^'+m+'*'+a+'^'+n+'/'+a+'^'+p,
   trn:limP([a,e],[[a,m*n-p,'mult'],[a,tot+p,'sumaDiv'],[a,m*n/p,'multDiv']].filter(x=>Number.isInteger(x[1]))),
   msg:{mult:'En un producto de la misma base los exponentes se SUMAN, no se multiplican.',
    sumaDiv:'En un cociente de la misma base los exponentes se RESTAN (dividendo menos divisor).',
    multDiv:'Los exponentes no se multiplican ni se dividen: suma en el producto, resta en el cociente.'},
   pista:'Primero el producto: suma los exponentes. Después el cociente: resta el del divisor.',
   proc:PC(a,m)+' · '+PC(a,n)+' = '+P(a,m+'+'+n)+' = '+P(a,tot)+' · '+P(a,tot)+' : '+P(a,p)+' = '+P(a,tot+'−'+p)+' = <b>'+P(a,e)+'</b>'}},
 /* B3 · 1.2 · exponente negativo */
 r=>{const a=pick(r,[2,3,5,10]),n=ent(r,2,4),v=Math.pow(a,n);
  return{tipo:'frac',neg:1,irr:1,cr:'1.2',et:'Escribe como fracción: '+PC(a,M+n),sol:[1,v],ck:a+'^-'+n,
   tr:limF([1,v],[[-1,v,'negat'],[-v,1,'noinv'],[v,1,'noinv'],[-a*n,1,'bxe']]),
   msg:{negat:'Un exponente negativo no hace negativo el resultado: invierte la fracción y el signo no cambia.',
    noinv:'Falta dar la vuelta: el exponente negativo significa 1 entre la potencia.',
    bxe:'El exponente no multiplica a la base: dice cuántos factores iguales hay.'},
   pista:'1 entre '+a+'<sup>'+n+'</sup>.',
   proc:PC(a,M+n)+' = 1/'+P(a,n)+' = <b>1/'+v+'</b>'}},
 /* B4 · 1.2 · potencia de una fracción */
 r=>{const[p,q]=pick(r,[[2,3],[3,4],[2,5],[3,5],[4,5],[5,6]]),n=pick(r,[2,3]),a=Math.pow(p,n),b=Math.pow(q,n);
  return{tipo:'frac',neg:1,irr:1,cr:'1.2',et:'Calcula: ('+F(p,q)+')<sup>'+col('exp',n)+'</sup>',sol:[a,b],ck:'('+p+'/'+q+')^'+n,
   tr:limF([a,b],[[a,q,'soloNum'],[p,b,'soloDen'],[p*n,q*n,'bxe']]),
   msg:{soloNum:'El exponente afecta a la fracción entera: también al denominador.',
    soloDen:'El exponente afecta a la fracción entera: también al numerador.',
    bxe:'El exponente no multiplica: dice cuántas veces se multiplica la fracción por sí misma.'},
   pista:'Eleva el numerador y el denominador al mismo exponente.',
   proc:'('+F(p,q)+')<sup>'+n+'</sup> = '+F(p+'<sup>'+n+'</sup>',q+'<sup>'+n+'</sup>')+' = <b>'+F(a,b)+'</b>'}}
];

/* ===================== RONDA 2 · RAÍZ CUADRADA (5.1 y 5.2), común ===================== */
const RAIZ=[
 /* 5.1 · 1.2 · las dos raíces */
 r=>{const b=pick(r,[4,5,6,8,10]),N=b*b;
  return opcS(r,'Elige cómo se escribe √'+N+' en este curso.',[['±'+b,''],[''+b,'solo+'],[M+b,'solo-'],[String(N/2).replace('.',','),'mitad']],
   {'solo+':'Falta la raíz negativa: '+b+'² = '+N+' y también ('+M+b+')² = '+N+'. Por eso se escribe ±'+b+'.','solo-':'Falta la raíz positiva: '+b+'² = '+N+' y también ('+M+b+')² = '+N+'. Por eso se escribe ±'+b+'.',
    mitad:'La raíz no es dividir entre 2: '+String(N/2).replace('.',',')+'² no da '+N+'. Busca el número que, al cuadrado, da '+N+'.'},
   'Busca un número que, multiplicado por sí mismo, dé '+N+'. ¿Hay uno solo?',
   '√'+N+' = ±'+b+' porque '+b+'² = '+N+' y ('+M+b+')² = '+N)},
 /* 5.1 · 1.2 · el lado */
 r=>{const b=pick(r,[5,6,8,10,16,17,18]),N=b*b;
  return{tipo:'num',cr:'1.2',et:'Un suelo cuadrado tiene '+N+' baldosas. ¿Cuántas baldosas mide el lado?',sol:b,ck:'sqrt('+N+')',
   trn:lim(b,[[N/2,'mitad'],[N,'area']]),
   msg:{mitad:'El lado no es la mitad del área: '+String(N/2).replace('.',',')+' · '+String(N/2).replace('.',',')+' no da '+N+'. Busca el número que, multiplicado por sí mismo, da '+N+'.',
    area:'Ese es el área (el número de baldosas). El lado es el número que, al cuadrado, da '+N+'.'},
   pista:'¿Qué número por sí mismo da '+N+'? Usa la calculadora si quieres.',
   proc:'Lado = √'+N+' = <b>'+b+'</b> (porque '+b+'² = '+N+')'}},
 /* 5.1 · 1.2 · raíz de un negativo */
 r=>{const b=pick(r,[3,4,5,6,8]),N=b*b;
  return opcS(r,'¿Cuánto vale √('+M+N+')?',[['No existe: ningún número al cuadrado da '+M+N,''],[M+b,'menos'],['±'+b,'pm'],[''+b,'pos']],
   {menos:'Ojo: ('+M+b+')² = '+N+', no '+M+N+'. Un cuadrado nunca es negativo.',pm:'±'+b+' elevado al cuadrado da '+N+', no '+M+N+'.',pos:b+'² = '+N+', no '+M+N+'. Un cuadrado nunca es negativo.'},
   'Piensa: ¿qué número, multiplicado por sí mismo, da un resultado negativo?',
   'Un número positivo al cuadrado es positivo y uno negativo al cuadrado también: √('+M+N+') <b>no existe</b>. La calculadora da MATH ERROR.')},
 /* 5.2 · 1.2 · raíz entera y resto (dos apartados con el mismo radicando) */
 r=>{const[b,s]=pick(r,POOL_E),R=b*b+s,B=b+1;
  return[
   {tipo:'num',cr:'1.2',et:'Calcula la raíz entera de '+R+'.',sol:b,ck:'floor(sqrt('+R+'))',
    trn:lim(b,[[B,'arriba'],[Math.floor(R/2),'mitad']]),
    msg:{arriba:B+'² = '+(B*B)+' se pasa de '+R+'. La raíz entera es el mayor número cuyo cuadrado NO pasa del radicando.',
     mitad:'La raíz no es dividir entre 2: '+Math.floor(R/2)+'² es muchísimo más que '+R+'.'},
    pista:'Prueba con cuadrados: ¿cuál es el mayor que no pasa de '+R+'?',
    proc:b+'² = '+(b*b)+' ≤ '+R+' < '+(B*B)+' = '+B+'² → raíz entera <b>'+b+'</b>'},
   {tipo:'num',cr:'1.2',et:'¿Cuál es el resto de la raíz entera de '+R+'?',sol:s,ck:R+'-'+(b*b),
    trn:lim(s,[[R-B*B,'neg'],[B*B-R,'neg'],[R-b,'resta']]),
    msg:{neg:'El resto no puede ser negativo: si sale negativo, la raíz entera elegida es demasiado grande.',resta:'El resto es radicando MENOS (raíz entera)², no menos la raíz.'},
    pista:'Resto = '+R+' − (raíz entera)².',
    proc:'Resto = '+R+' − '+b+'² = '+R+' − '+(b*b)+' = <b>'+s+'</b>'}]},
 /* 5.2 · 1.2 · de la raíz entera y el resto al radicando (camino inverso) */
 r=>{const b=ent(r,6,9),s=ent(r,3,b),R=b*b+s;
  return{tipo:'num',cr:'1.2',et:'La raíz entera de un número es '+b+' y su resto es '+s+'. ¿Cuál es el número?',sol:R,ck:b+'*'+b+'+'+s,
   trn:lim(R,[[b*b-s,'resta'],[b+s,'suma'],[b*s,'prod']]),
   msg:{resta:'El resto es lo que SOBRA, así que se suma: número = (raíz entera)² + resto.',suma:'Falta elevar al cuadrado la raíz entera: número = (raíz entera)² + resto.',prod:'No se multiplican: número = (raíz entera)² + resto.'},
   pista:'Piensa en las baldosas: '+b+' filas de '+b+' y te sobran '+s+'.',
   proc:'Número = '+b+'² + '+s+' = '+(b*b)+' + '+s+' = <b>'+R+'</b>'}},
 /* 5.2 · 1.2 · busca el error */
 r=>{const[b,s]=pick(r,POOL_E),R=b*b+s,B=b+1;
  return opcS(r,'Lucía dice: «la raíz entera de '+R+' es '+B+' y el resto es '+sg(R-B*B)+'». ¿Qué opinas?',
   [['Está mal: la raíz entera es '+b+', porque '+B+'² = '+(B*B)+' se pasa de '+R,''],['Está bien: el resto puede ser negativo','neg'],['Está mal: hay que dividir '+R+' entre 2','mitad'],['Está mal: falta poner ±','pm']],
   {neg:'Un resto negativo siempre avisa de que la raíz entera es demasiado grande: el resto es lo que sobra, nunca puede ser negativo.',mitad:'La raíz no es dividir entre 2.',pm:'El ± no cambia nada aquí: la raíz entera es un número natural.'},
   'Calcula '+B+'² y compáralo con '+R+'.',
   B+'² = '+(B*B)+' es mayor que '+R+': se pasa. Entonces la raíz entera es '+b+' (resto '+s+'). El resto negativo ('+sg(R-B*B)+') delata el error.')}
];

/* ===================== RONDA 3 · APROXIMACIÓN (solo 2.ºA, 5.3) ===================== */
const APROX=[
 /* 5.3 · 1.2 · una cifra decimal por defecto */
 r=>{const R=pick(r,POOL_A),k=kdec(R),x=k/10,B=k+1,e=Math.floor(k/10);
  return{tipo:'num',cr:'1.2',et:'Con una cifra decimal y por defecto (sin redondear), calcula √'+R+'. Usa la calculadora para probar.',sol:x,ck:'k'+R,
   trn:lim(x,[[B/10,'pasa'],[e,'entera']]),
   msg:{pasa:(B/10).toString().replace('.',',')+'² = '+dec2(B*B)+' se pasa de '+R+'. Por defecto es la cifra que NO se pasa.',entera:'Esa es la raíz entera. Se piden una cifra decimal: entre '+e+' y '+(e+1).toString()+' hay que ir probando décimas.'},
   pista:'Prueba décima a décima: ¿cuál es la mayor cuyo cuadrado no pasa de '+R+'?',
   proc:(k/10).toString().replace('.',',')+'² = '+dec2(k*k)+' ≤ '+R+' · '+(B/10).toString().replace('.',',')+'² = '+dec2(B*B)+' se pasa → <b>'+(k/10).toString().replace('.',',')+'</b>'}},
 /* 5.3 · 1.2 · lo que sobra */
 r=>{const R=pick(r,POOL_A),k=kdec(R),x=k/10,t=100*R-k*k;
  return{tipo:'num',cr:'1.2',et:'Un alumno dice que √'+R+' ≈ '+x.toString().replace('.',',')+' por defecto. Calcula lo que sobra: '+R+' − '+x.toString().replace('.',',')+'².',sol:t/100,ck:'t'+R,
   trn:lim(t/100,[[k*k/100,'cuadrado'],[(10*R-k)/10,'resta'],[-t/100,'alreves']]),
   msg:{cuadrado:'Ese es '+x.toString().replace('.',',')+'², lo que ocupa el cuadrado. Lo que sobra es '+R+' menos eso.',resta:'Falta elevar al cuadrado: lo que se resta es '+x.toString().replace('.',',')+'², no '+x.toString().replace('.',',')+'.',alreves:'Está al revés: el cuadrado '+x.toString().replace('.',',')+'² no pasa de '+R+', así que sobra una cantidad positiva (radicando − cuadrado).'},
   pista:'Primero '+x.toString().replace('.',',')+'² con la calculadora; después restas al '+R+'.',
   proc:R+' − '+x.toString().replace('.',',')+'² = '+R+' − '+dec2(k*k)+' = <b>'+dec2(t).replace(/,0+$/,'')+'</b>'}}
];

/* ===================== MONTAJE ===================== */
function mk(G){
  return function gen(sd){
    const items=[],gems=[];let n=0;
    const info=(id,html)=>{items.push({id,tipo:'info',html})};
    const add=(g,i)=>{const id0=String(++n);
      const a=[].concat(g(rng((sd^(0x9E3779B1*(i+71)))>>>0))),b=[].concat(g(rng((sd^(0x85EBCA6B*(i+91)))>>>0)));
      a.forEach((it,j)=>{const id=id0+(a.length>1?'abc'[j]:'');
        items.push(Object.assign(it,{id,ayuda:1}));
        gems.push(Object.assign(b[j],{id:id+'g',par:id,ayuda:1}))})};
    let i=0;
    info('r1','<h3>Ronda 1 · Recuerda</h3><p class="muted">Lo de las semanas anteriores. Sin apuntes: si te atascas, escribe lo que sepas y sigue.</p>');
    REC.forEach(g=>add(g,i++));
    info('r2','<h3>Ronda 2 · Raíz cuadrada</h3><p class="muted">Puedes usar la calculadora para comprobar. Cada apartado esconde un error típico: piensa antes de escribir.</p>');
    RAIZ.forEach(g=>add(g,i++));
    if(G==='A'){
      info('r3','<h3>Ronda 3 · Aproximación decimal</h3><p class="muted">Solo para 2.º A. Prueba décima a décima con la calculadora.</p>');
      APROX.forEach(g=>add(g,i++))}
    return{items,gems}}}

const COMUN={mandado:'2026-12-11',plazo:'2026-12-13T23:59',otro:1,sem:1,sgn:1,items:[],
 limite:'Los apartados están mezclados a propósito: cuesta un poco más, pero se aprende más. Hazlos en tu cuaderno y escribe aquí solo lo que se pide. Si fallas dos veces, sale el procedimiento: cópialo en tu cuaderno.',
 semP:'Antes de entregar: ¿cómo llevas las potencias y la raíz cuadrada?',
 sems:[[3,'🟢','Lo tengo claro: sé hacerlo y explicar por qué.'],[2,'🟡','Casi: a veces dudo (el signo, el resto, la coma…).'],[1,'🔴','Todavía no: me pierdo.']],
 semL:'Una frase: ¿qué te ha costado más y cómo te sientes después de intentarlo?'};

UDH.deber(Object.assign({id:'d4a',grupos:['2ºA'],titulo:'Repaso de potencias y raíz cuadrada',ref:'Potencias, raíz exacta, raíz entera y aproximación decimal · 14 apartados (unos 15 min)',gen:mk('A')},COMUN));
UDH.deber(Object.assign({id:'d4b',grupos:['2ºB'],titulo:'Repaso de potencias y raíz cuadrada',ref:'Potencias, raíz exacta y raíz entera · 12 apartados (unos 13 min)',gen:mk('B')},COMUN));
})();
