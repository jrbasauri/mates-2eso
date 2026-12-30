/* Banco de RP de inicio · UD4 Matemáticas «Expresiones algebraicas» (2.º ESO)
   Solo contenido de UD4, epígrafes 1.1 a 7.2 de la app. Se carga después de motor.js (usa UDH.A) y antes de rp_motor.js.
   Formato de ítem: {ep, tp, q, o:[{h,p,c,w,ok}×3], pasos, k}
     h = html mostrado · p = texto plano (verificable) · c = código del error · w = por qué está mal (≤25 palabras)
     k = datos del enunciado, para recalcular la respuesta por separado en las pruebas. */
(function(root){
'use strict';
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[rnd(0,a.length-1)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(0,i),t=a[i];a[i]=a[j];a[j]=t}return a};
const A=()=>root.UDH.A;

/* En pantallas estrechas las tres opciones van en columna (el motor de la RP no se toca) */
if(typeof document!=='undefined'&&document.head){const st=document.createElement('style');
  st.textContent='@media (max-width:600px){.rp-ov .rp-os{grid-template-columns:minmax(0,1fr)}.rp-ov .rp-oh .tx{font-size:1.6em}}';document.head.appendChild(st)}

/* ================= formato ================= */
const X=e=>A().fmt(e,{col:1});          /* con colores de coeficiente y letra (bloques 1 a 5b) */
const N=e=>A().fmt(e);                  /* sin color (igualdades notables) */
const sg=n=>String(n).replace('-','−');
const par=n=>n<0?'('+n+')':String(n);
/* término: coeficiente c y parte literal l, sin escribir el 1 */
const T=(c,l)=>!l?String(c):c===1?l:c===-1?'-'+l:c+l;
/* suma de términos [[c,l],…] en el orden dado */
const S=L=>L.filter(t=>t[0]!==0).map((t,i)=>{const s=T(t[0],t[1]);return i&&s[0]!=='-'?'+'+s:s}).join('')||'0';

/* ================= opciones ================= */
const O=(p,c,w,h)=>({p:String(p),h:h===undefined?X(String(p)):h,c:c,w:w});
const E=(p,c,w)=>O(p,c,w,N(p));                       /* expresión sin color */
const t=(s,c,w)=>({p:s,h:s,c:c,w:w,txt:1});           /* texto */
const n=(v,c,w)=>({p:String(v),h:sg(v),c:c,w:w});     /* número */
const igual=(a,b)=>a.p===b.p||(!a.txt&&!b.txt&&A().eq(a.p,b.p));
function mk(ep,tp,q,ok,ds,pasos,k){
  const o=[Object.assign({c:'ok',w:'',ok:true},ok,{c:'ok',w:''})].concat(ds.map(d=>Object.assign({},d,{ok:false})));
  for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)if(igual(o[i],o[j]))return null;
  o.forEach(x=>delete x.txt);
  return{ep:ep,tp:tp,q:q,o:shuf(o),pasos:pasos,k:k}}

const GEN={};
const fuera=(root.UDH&&root.UDH.fuera)||(()=>false); /* epígrafes quitados (APP.fuera, ver fuera.js) */
const reg=(ep,tp,f)=>{if(!fuera(ep))(GEN[ep]=GEN[ep]||[]).push({tp:tp,f:f})};
const Q=e=>'<b>'+X(e)+'</b>';
const QN=e=>'<b>'+N(e)+'</b>';

/* ===================================================================== 1.1 · Lenguaje algebraico */
reg('1.1','rec',()=>{const k=pick([4,6,8,12]),c=pick([['cajas','botellas'],['bolsas','canicas'],['paquetes','cromos']]);
  return mk('1.1','rec','«x = número de '+c[0]+' de '+k+' '+c[1]+'». ¿Qué representa la letra x?',
    t('Un número: la cantidad de '+c[0],'',''),
    [t('La palabra «'+c[0].replace(/s$/,'')+'»','letraObjeto','La letra no es un objeto ni una abreviatura: representa un número.'),
     t('Siempre el número '+k,'letraFija',k+' es lo que hay en cada una. La x puede cambiar: cuenta cuántas hay.')],
    'La x cuenta algo que puede cambiar: el número de '+c[0]+'.',{k:'txt'})});

reg('1.1','trad',()=>{const k=pick([4,5,7,8,9]),f=pick(['dobleMas','dobleSuma','mitadSuma','terceraMenos']);
  if(f==='dobleMas')return mk('1.1','trad','«El doble de un número, más '+k+'». ¿Qué expresión es?',O('2x+'+k),
    [O('2(x+'+k+')','parDeMas','Eso es el doble de la suma. Aquí solo se dobla el número y después se suma.'),
     O('x^2+'+k,'dobleCuad','El doble es multiplicar por 2; el cuadrado es multiplicar el número por sí mismo.')],
    'Primero el doble, 2x; la última operación es sumar.',{k:'eq',e:'2*x+'+k});
  if(f==='dobleSuma')return mk('1.1','trad','«El doble de la suma de un número y '+k+'». ¿Qué expresión es?',O('2(x+'+k+')'),
    [O('2x+'+k,'faltaPar','Falta el paréntesis: así solo se dobla el número, no la suma.'),
     O('x+'+2*k,'soloUno','Has doblado solo el '+k+'. El doble afecta a la suma entera.')],
    'La última operación es doblar: la suma va entre paréntesis.',{k:'eq',e:'2*(x+'+k+')'});
  if(f==='mitadSuma')return mk('1.1','trad','«La mitad de la suma de un número y '+2*k+'». ¿Qué expresión es?',O('(x+'+2*k+')/2'),
    [O('x/2+'+2*k,'faltaPar','Así solo se divide el número. La mitad afecta a la suma entera.'),
     O('2(x+'+2*k+')','dobleMitad','Eso es el doble. La mitad es dividir entre 2.')],
    'La última operación es dividir entre 2 toda la suma.',{k:'eq',e:'(x+'+2*k+')/2'});
  return mk('1.1','trad','«La tercera parte de un número, menos '+k+'». ¿Qué expresión es?',O('x/3-'+k),
    [O('(x-'+k+')/3','parDeMas','Así se divide toda la resta. Aquí primero es la tercera parte y luego se resta.'),
     O('3x-'+k,'triple','La tercera parte es dividir entre 3, no multiplicar por 3.')],
    'Primero x/3 y después se resta.',{k:'eq',e:'x/3-'+k})});

/* ===================================================================== 1.2 · Valor numérico */
reg('1.2','rec',()=>{const v=rnd(3,9),m=rnd(2,5);
  return mk('1.2','rec','Para calcular '+Q(m+'x^2')+' con x = −'+v+', ¿cómo se sustituye?',O(m+'*(-'+v+')^2'),
    [O(m+'*(-'+v+'^2)','sinPar','Sin paréntesis alrededor de −'+v+', el cuadrado no afecta al signo y sale negativo.'),
     O('('+m+'*(-'+v+'))^2','cuadTodo','El cuadrado afecta solo a la x, no también a '+m+'.')],
    'El número se sustituye entre paréntesis: '+m+' · (−'+v+')².',{k:'eq',e:m+'*(-'+v+')^2'})});

reg('1.2','val',()=>{const v=rnd(3,6),a=rnd(2,4),b=rnd(2,5),c=rnd(1,9),r=a*v*v+b*v+c,e=S([[a,'x^2'],[-b,'x'],[c,'']]);
  return mk('1.2','val','Calcula el valor de '+Q(e)+' para x = −'+v+'.',n(r),
    [n(-a*v*v+b*v+c,'sinPar','Al sustituir, (−'+v+')² = '+v*v+', positivo. El paréntesis es obligatorio.'),
     n(a*v*v-b*v+c,'signo','−'+b+' · (−'+v+') es +'+b*v+': el producto de dos negativos es positivo.')],
    a+' · (−'+v+')² − '+b+' · (−'+v+') + '+c+' = '+a*v*v+' + '+b*v+' + '+c+' = '+r+'.',{k:'val',e:e,x:-v})});

/* ===================================================================== 1.3 · Programas de cálculo */
reg('1.3','prog',()=>{const k=pick([4,5,7,8,9]),m=rnd(3,6);
  return mk('1.3','prog','Piensa un número x, súmale '+k+' y multiplica por '+m+'. ¿Qué expresión sale?',O(m+'(x+'+k+')'),
    [O('x+'+k+'*'+m,'faltaPar','Así solo se multiplica el '+k+'. Hay que multiplicar todo lo anterior: falta el paréntesis.'),
     O(m+'x+'+k,'soloX','Así solo se multiplica el número pensado. Se multiplica la suma entera.')],
    'Primero x + '+k+'; después, todo por '+m+'.',{k:'eq',e:m+'*(x+'+k+')'})});

/* ===================================================================== 2.1 · Partes y grado */
reg('2.1','rec',()=>{const l=pick(['x^2y','ab^2','x^3','a^2b^3']),neg=pick([true,false]),e=(neg?'-':'')+l,v=neg?-1:1;
  return mk('2.1','rec','¿Cuál es el coeficiente de '+Q(e)+'?',n(v),
    [n(0,'sinNum','Que no se vea ningún número no significa 0: el coeficiente es '+sg(v)+'.'),
     neg?n(1,'sinSigno','El signo forma parte del coeficiente: es −1.'):n(l==='x^3'?3:2,'expCoef','Eso es un exponente. El coeficiente es el número que multiplica: 1.')],
    'El 1 no se escribe, pero está: '+(neg?'−1':'1')+'.',{k:'coef',e:e})});

reg('2.1','grado',()=>{const a=pick([-1,1])*rnd(2,9),m=rnd(2,5),p=pick([1,2,3].filter(z=>z!==m)),e=T(a,'x^'+m+'y'+(p>1?'^'+p:'')),g=m+p;
  return mk('2.1','grado','¿Cuál es el grado de '+Q(e)+'?',n(g),
    p===1?[n(m,'olvidaUno','La y tiene exponente 1, aunque no se escriba: hay que sumarlo.'),
           n(Math.abs(a),'coef','Eso es el coeficiente. El grado sale de los exponentes de las letras.')]
         :[n(Math.max(m,p),'mayorExp','Con varias letras, el grado del monomio es la suma de los exponentes.'),
           n(m*p,'multExp','Los exponentes se suman, no se multiplican.')],
    'Se suman los exponentes: '+m+' + '+p+' = '+g+'.',{k:'grado',e:e})});

/* ===================================================================== 2.2 · Semejantes y opuestos */
reg('2.2','semej',()=>{const c=rnd(2,9),d=rnd(2,9),v=pick([['a','b'],['x','y'],['m','n']]),p=v[0],q=v[1],base=c+p+'^2'+q;
  return mk('2.2','semej','¿Cuál es semejante a '+Q(base)+'?',O('-'+d+q+p+'^2'),
    [O(c+p+q+'^2','cambiaExp','El cuadrado está en otra letra: la parte literal no es la misma.'),
     O(c+p+'^2','faltaLetra','Le falta la letra '+q+'. Tener el mismo coeficiente no basta.')],
    'Tapa los números: '+p+'²'+q+' y '+q+p+'² son la misma parte literal.',{k:'semej',e:base})});

reg('2.2','opuesto',()=>{const c=rnd(2,9),m=rnd(2,4),neg=pick([true,false]),e=(neg?'-':'')+c+'x^'+m,op=(neg?'':'-')+c+'x^'+m;
  return mk('2.2','opuesto','¿Cuál es el opuesto de '+Q(e)+'?',O(op),
    [O((neg?'-':'')+'x^'+m+'/'+c,'inverso','El opuesto solo cambia el signo; no se divide nada.'),
     O((neg?'':'-')+c+'x','quitaExp','El opuesto tiene la misma parte literal: el exponente no cambia.')],
    'Opuestos: misma parte literal y coeficientes de signo contrario.',{k:'eq',e:'-('+e+')'})});

/* ===================================================================== 3.1 · Suma y resta de monomios */
reg('3.1','rec',()=>{const c=rnd(2,9),d=rnd(2,9);
  return mk('3.1','rec','Para sumar '+Q(c+'x^2')+' y '+Q(d+'x^2')+', ¿qué se hace?',
    t('Sumar los coeficientes; la parte literal no cambia','',''),
    [t('Sumar los coeficientes y sumar los exponentes','sumaExp','Al sumar semejantes los exponentes no cambian.'),
     t('No se puede: hay que dejarlo así','noJunta','Son semejantes: tienen la misma parte literal y sí se suman.')],
    c+' veces una cantidad más '+d+' veces la misma: '+(c+d)+'x².',{k:'txt'})});

reg('3.1','suma',()=>{const a=rnd(2,9),b=rnd(2,9);
  if(pick([true,false]))return mk('3.1','suma','Reduce: '+Q(a+'x^2+'+b+'x^2'),O((a+b)+'x^2'),
    [O((a+b)+'x^4','sumaExp','Al sumar, el exponente no cambia: solo se suman los coeficientes.'),
     O(a*b+'x^4','comoProd','Has multiplicado. Es una suma: '+a+' veces x² más '+b+' veces x².')],
    a+'x² + '+b+'x² = '+(a+b)+'x².',{k:'eq',e:a+'*x^2+'+b+'*x^2'});
  const e=a+'x+'+b;
  return mk('3.1','suma','Reduce, si se puede: '+Q(e),O(e),
    [O((a+b)+'x','juntaNoSemej','x y un número no son semejantes: no se pueden juntar. Prueba con x = 3.'),
     O(a*b+'x','multiplica','Es una suma, y además no hay términos semejantes: ya está terminado.')],
    'No son semejantes: '+a+'x + '+b+' ya está terminado.',{k:'eq',e:e})});

/* ===================================================================== 3.2 · Producto y división de monomios */
reg('3.2','rec',()=>{const d=pick(['multiplicar','dividir']),m=d==='multiplicar';
  return mk('3.2','rec','Al '+d+' dos monomios con la misma letra, ¿qué se hace?',
    t((m?'Multiplicar':'Dividir')+' los coeficientes y '+(m?'sumar':'restar')+' los exponentes','',''),
    [t((m?'Multiplicar':'Dividir')+' los coeficientes y '+(m?'multiplicar':'dividir')+' los exponentes','opExp','Con la misma base, los exponentes se '+(m?'suman':'restan')+'.'),
     t((m?'Sumar':'Restar')+' los coeficientes y dejar la letra igual','comoSuma','Esa es la regla de la '+(m?'suma':'resta')+' de semejantes, no la de '+d+'.')],
    'Coeficientes entre sí; exponentes de la misma letra, se '+(m?'suman':'restan')+'.',{k:'txt'})});

reg('3.2','prod',()=>{const a=rnd(2,6),b=rnd(2,6),m=rnd(2,4),p=m===2?3:rnd(2,3);
  if(pick([true,false]))return mk('3.2','prod','Calcula: '+Q(a+'x^'+m+'*'+b+'x^'+p),O(a*b+'x^'+(m+p)),
    [O(a*b+'x^'+(m*p===m+p?m*p+1:m*p),'multExp','Los exponentes se suman, no se multiplican: '+m+' + '+p+'.'),
     O((a+b)+'x^'+(m+p),'sumaCoef','Los coeficientes se multiplican: '+a+' · '+b+'.')],
    a+' · '+b+' = '+a*b+' y '+m+' + '+p+' = '+(m+p)+'.',{k:'eq',e:'('+a+'*x^'+m+')*('+b+'*x^'+p+')'});
  const M=m+p;
  return mk('3.2','prod','Calcula: '+Q(a*b+'x^'+M+':('+b+'x^'+p+')'),O(a+'x^'+m),
    [O(a+'x^'+(M+p),'sumaExp','Al dividir, los exponentes se restan: '+M+' − '+p+'.'),
     O((a*b-b)+'x^'+m,'restaCoef','Los coeficientes se dividen, no se restan.')],
    a*b+' : '+b+' = '+a+' y '+M+' − '+p+' = '+m+'.',{k:'eq',e:'('+a*b+'*x^'+M+')/('+b+'*x^'+p+')'})});

/* ===================================================================== 4.1 · Reducir, ordenar y grado */
reg('4.1','rec',()=>mk('4.1','rec','Al ordenar un polinomio ya reducido, ¿qué término se escribe primero?',
    t('El de mayor grado','',''),
    [t('El de coeficiente más grande','porCoef','Se ordena por el grado, no por el tamaño del coeficiente.'),
     t('El término independiente','indep','El término independiente tiene grado 0: va el último.')],
    'Va delante el término con el exponente más alto.',{k:'txt'}));

reg('4.1','reduce',()=>{const a=rnd(2,6),b=rnd(2,8),c=rnd(2,8),d=pick([1,3,7,9].filter(z=>z!==b)),f=rnd(2,6);
  /* b·x − f + a·x³ − (b+d)·x + x² */
  const e=S([[b,'x'],[-f,''],[a,'x^3'],[-(b+d),'x'],[c,'x^2']]),r=S([[a,'x^3'],[c,'x^2'],[-d,'x'],[-f,'']]);
  return mk('4.1','reduce','Reduce y ordena: '+Q(e),O(r),
    [O(S([[a,'x^3'],[c,'x^2'],[2*b+d,'x'],[-f,'']]),'signo','El −'+(b+d)+'x lleva su signo: '+b+'x − '+(b+d)+'x es '+sg(-d)+'x.'),
     O(S([[a+c,'x^5'],[-d,'x'],[-f,'']]),'juntaNoSemej','x³ y x² no son semejantes: no se pueden juntar.')],
    'Familias: x³, x², x y números. De mayor a menor grado.',{k:'eq',e:e})});

/* ===================================================================== 4.2 · Valor numérico y sentido */
reg('4.2','rec',()=>{const v=rnd(3,9);
  return mk('4.2','rec','Si P(x) es un polinomio, ¿qué significa <b>P('+v+')</b>?',
    t('El valor de P cuando x = '+v,'',''),
    [t('P multiplicado por '+v,'porP','P(x) se lee «P de x»: no es un producto.'),
     t('El valor de x cuando P = '+v,'alReves','Es al revés: '+v+' es el valor de x y se calcula P.')],
    'P('+v+'): se sustituye x por '+v+'.',{k:'txt'})});

reg('4.2','val',()=>{const v=rnd(3,4),a=rnd(2,5),b=rnd(2,6),c=rnd(2,9),e=S([[a,'x^3'],[-b,'x'],[c,'']]),r=-a*v*v*v+b*v+c;
  return mk('4.2','val','P(x) = '+Q(e)+'. ¿Cuánto vale <b>P(−'+v+')</b>?',n(r),
    [n(a*v*v*v+b*v+c,'cubo','(−'+v+')³ es negativo: tres signos menos dan menos.'),
     n(-a*v*v*v-b*v+c,'signo','−'+b+' · (−'+v+') es +'+b*v+': dos negativos dan positivo.')],
    a+' · (−'+v+')³ − '+b+' · (−'+v+') + '+c+' = '+sg(r)+'.',{k:'val',e:e,x:-v})});

/* ===================================================================== 5.1 · Suma y resta de polinomios */
reg('5.1','rec',()=>mk('5.1','rec','Para restar un polinomio, ¿qué signos cambian?',
    t('Los de todos los términos del que se resta','',''),
    [t('Solo el del primer término del que se resta','soloPrimero','El menos afecta a todo el paréntesis, no solo al primer término.'),
     t('Los de todos los términos de los dos','losDos','El primer polinomio no cambia: solo el que se resta.')],
    'El menos está delante de todo el paréntesis.',{k:'txt'}));

reg('5.1','resta',()=>{const a=rnd(6,9),b=rnd(5,7),c=rnd(6,9),d=rnd(2,4),f=rnd(2,4);
  const P=S([[a,'x^2'],[-b,'x'],[c,'']]),R=S([[d,'x^2'],[-f,'x'],[1,'']]),e='('+P+')-('+R+')';
  return mk('5.1','resta','Calcula: '+Q(e),O(S([[a-d,'x^2'],[f-b,'x'],[c-1,'']])),
    [O(S([[a-d,'x^2'],[-b-f,'x'],[c+1,'']]),'soloPrimero','Solo has cambiado el primer signo. El menos cambia todos los del segundo paréntesis.'),
     O(S([[a+d,'x^2'],[-b-f,'x'],[c+1,'']]),'suma','Has sumado los dos polinomios. Hay que restar el segundo.')],
    'Cambia todos los signos del segundo y junta semejantes.',{k:'eq',e:e})});

/* ===================================================================== 5.2 · Monomio por polinomio */
reg('5.2','rec',()=>{const m=rnd(2,5),a=rnd(2,9),b=rnd(3,9);
  return mk('5.2','rec','En '+Q(m+'x(x^2-'+a+'x+'+b+')')+', ¿a qué términos del paréntesis multiplica '+Q(m+'x')+'?',
    t('A los tres','',''),
    [t('Solo al primero','soloPrimero','El monomio multiplica a todos los términos del paréntesis.'),
     t('Solo a los que tienen x','sinNumero','También multiplica al número: '+m+'x · '+b+' = '+m*b+'x.')],
    'Salen tantos términos como había dentro.',{k:'txt'})});

reg('5.2','mono',()=>{const m=rnd(2,5),a=rnd(2,4),b=rnd(2,6),c=rnd(2,6),e=m+'x('+S([[a,'x^2'],[-b,'x'],[c,'']])+')';
  return mk('5.2','mono','Calcula: '+Q(e),O(S([[m*a,'x^3'],[-m*b,'x^2'],[m*c,'x']])),
    [O(S([[m*a,'x^3'],[-b,'x'],[c,'']]),'soloPrimero','Solo has multiplicado el primer término. El monomio multiplica a todos.'),
     O(S([[m*a,'x^2'],[-m*b,'x'],[m*c,'x']]),'sinExp','La x de fuera también multiplica: hay que sumar exponentes.')],
    'Multiplica '+m+'x por cada término.',{k:'eq',e:e})});

/* ===================================================================== 5.3 · Producto de polinomios */
reg('5.3','rec',()=>{const a=rnd(2,9),b=rnd(2,9),c=rnd(3,9),p='x+'+a,q='x^2-'+b+'x+'+c;
  return mk('5.3','rec','En '+Q('('+p+')('+q+')')+', ¿cuántos productos salen antes de juntar semejantes?',n(6),
    [n(5,'sumaTerm','No se suman los términos: cada uno del primero multiplica a todos los del segundo.'),
     n(3,'soloUno','Faltan productos: el '+a+' también multiplica a los tres términos.')],
    '2 términos · 3 términos = 6 productos.',{k:'nprod',a:p,b:q})});

reg('5.3','prod',()=>{const a=rnd(2,9),b=pick([2,3,5,6,7,8,9].filter(z=>z!==a)),e='(x+'+a+')(x+'+b+')';
  return mk('5.3','prod','Calcula: '+Q(e),O(S([[1,'x^2'],[a+b,'x'],[a*b,'']])),
    [O('x^2+'+a*b,'soloExtremos','Faltan los productos cruzados: '+b+'x y '+a+'x.'),
     O(S([[1,'x^2'],[a+b,'x'],[a+b,'']]),'sumaNum','Los dos números se multiplican: '+a+' · '+b+', no se suman.')],
    'x² + '+b+'x + '+a+'x + '+a*b+'.',{k:'eq',e:e})});

/* ===================================================================== 5.4 · División entre un monomio */
reg('5.4','div',()=>{const k=rnd(2,5),a=rnd(2,6),b=rnd(2,6),P=S([[a*k,'x^4'],[-b*k,'x^3'],[k,'x']]),e='('+P+'):('+k+'x)';
  return mk('5.4','div','Calcula: '+Q(e),O(S([[a,'x^3'],[-b,'x^2'],[1,'']])),
    [O(S([[a,'x^3'],[-b,'x^2']]),'pierdeUno','El último término dividido entre sí mismo da 1, no desaparece.'),
     O(S([[a,'x^4'],[-b,'x^3'],[1,'x']]),'soloCoef','También se divide la letra: se resta 1 a cada exponente.')],
    'Cada término entre '+k+'x. El último da 1.',{k:'eq',e:e})});

/* ===================================================================== 5.5 · Factor común */
reg('5.5','rec',()=>{const g=pick([2,3]),a=rnd(2,5),b=pick([7,11]),P=S([[g*g*a,'x^3'],[-g*g*b,'x^2']]),R=g+'x('+S([[g*a,'x^2'],[-g*b,'x']])+')';
  return mk('5.5','rec','Alguien escribe '+Q(P)+' = '+Q(R)+'. ¿Qué pasa?',
    t('Vale lo mismo, pero dentro aún queda algo común','',''),
    [t('Está terminado','terminado','Dentro los dos términos aún comparten '+g+' y x.'),
     t('Está mal: al multiplicar no sale lo de la izquierda','mal','Al multiplicar sí sale. El fallo es que no se ha sacado todo.')],
    'Se saca el mayor número y la letra con el menor exponente: '+g*g+'x².',{k:'txt'})});

reg('5.5','saca',()=>{const g=pick([4,5,7]),a=pick([3,5,7]),b=pick([2,8].filter(z=>z!==a)),P=S([[g*a,'x^3'],[-g*b,'x^2'],[g,'x']]);
  const dentro=(l)=>g+'x('+S(l)+')';
  return mk('5.5','saca','Saca factor común: '+Q(P),O(dentro([[a,'x^2'],[-b,'x'],[1,'']])),
    [O(dentro([[a,'x^2'],[-b,'x']]),'pierdeUno','Había tres términos y deben quedar tres: el último deja un 1.'),
     O(dentro([[a,'x^3'],[-b,'x^2'],[1,'x']]),'sinExp','Al sacar x, cada exponente de dentro baja en 1. Multiplica para comprobarlo.')],
    'Factor común '+g+'x; comprueba multiplicando.',{k:'factor',e:P})});

/* ===================================================================== 6.1 · Cuadrado de una suma */
reg('6.1','rec',()=>{const v=pick([['a','b'],['m','n'],['p','q']]),a=v[0],b=v[1],e='('+a+'+'+b+')^2';
  return mk('6.1','rec','¿A qué es igual '+QN(e)+'?',E(a+'^2+2'+a+b+'+'+b+'^2'),
    [E(a+'^2+'+b+'^2','sinDoble','Falta el doble producto: son los dos rectángulos de la figura.'),
     E(a+'^2+'+a+b+'+'+b+'^2','sinDos','El producto aparece dos veces: 2'+a+b+'.')],
    'Cuadrado del primero, doble producto y cuadrado del segundo.',{k:'eq',e:e})});

/* m y n: coeficiente de x y número de un binomio */
const bin=()=>({m:pick([1,2,3]),n:pick([2,3,7,8,9])});
const xx=m=>T(m,'x');
reg('6.1','cuad',()=>{const{m,n:k}=bin(),e='('+xx(m)+'+'+k+')^2',M=m*m;
  return mk('6.1','cuad','Desarrolla: '+QN(e),E(S([[M,'x^2'],[2*m*k,'x'],[k*k,'']])),
    [E(S([[M,'x^2'],[k*k,'']]),'sinDoble','El cuadrado no se reparte: falta el doble producto.'),
     E(S([[M,'x^2'],[m*k,'x'],[k*k,'']]),'sinDos','Falta el 2: el doble producto es 2 · '+xx(m)+' · '+k+'.')],
    (m===1?'x²':'('+xx(m)+')²')+' + 2 · '+xx(m)+' · '+k+' + '+k+'².',{k:'eq',e:e})});

/* ===================================================================== 6.2 · Cuadrado de una diferencia */
reg('6.2','rec',()=>{const v=pick([['a','b'],['m','n'],['p','q']]),a=v[0],b=v[1],e='('+a+'-'+b+')^2';
  return mk('6.2','rec','¿A qué es igual '+QN(e)+'?',E(a+'^2-2'+a+b+'+'+b+'^2'),
    [E(a+'^2-2'+a+b+'-'+b+'^2','ultNeg','El último término es un cuadrado: es positivo.'),
     E(a+'^2-'+b+'^2','sinDoble','El cuadrado no se reparte: falta el doble producto.')],
    'Como la suma, con el doble producto restando. El último, positivo.',{k:'eq',e:e})});

reg('6.2','cuad',()=>{const{m,n:k}=bin(),e='('+xx(m)+'-'+k+')^2',M=m*m;
  return mk('6.2','cuad','Desarrolla: '+QN(e),E(S([[M,'x^2'],[-2*m*k,'x'],[k*k,'']])),
    [E(S([[M,'x^2'],[-2*m*k,'x'],[-k*k,'']]),'ultNeg','(−'+k+')² es positivo: el último término suma.'),
     E(S([[M,'x^2'],[-k*k,'']]),'sinDoble','El cuadrado no se reparte: falta el doble producto.')],
    (m===1?'x²':'('+xx(m)+')²')+' − 2 · '+xx(m)+' · '+k+' + '+k+'².',{k:'eq',e:e})});

/* ===================================================================== 6.3 · Suma por diferencia */
reg('6.3','rec',()=>{const v=pick([['a','b'],['m','n'],['p','q']]),a=v[0],b=v[1],e='('+a+'+'+b+')('+a+'-'+b+')';
  return mk('6.3','rec','¿A qué es igual '+QN(e)+'?',E(a+'^2-'+b+'^2'),
    [E(a+'^2+'+b+'^2','suma','+'+b+' por −'+b+' da −'+b+'²: es una resta.'),
     E(a+'^2-2'+a+b+'+'+b+'^2','cuadDif','Eso es ('+a+' − '+b+')². Aquí los productos del medio se anulan.')],
    'Suma por diferencia: diferencia de cuadrados.',{k:'eq',e:e})});

reg('6.3','spd',()=>{const m=pick([1,2,4,6]),k=pick([2,3,5,7,8,9]),e='('+xx(m)+'+'+k+')('+xx(m)+'-'+k+')',M=m*m;
  return mk('6.3','spd','Calcula: '+QN(e),E(S([[M,'x^2'],[-k*k,'']])),
    [E(S([[M,'x^2'],[k*k,'']]),'suma','+'+k+' por −'+k+' da −'+k*k+'.'),
     E(S([[M,'x^2'],[-2*m*k,'x'],[k*k,'']]),'cuadDif','Eso es un cuadrado de una diferencia. Aquí los términos con x se anulan.')],
    'Cuadrado del primero menos cuadrado del segundo.',{k:'eq',e:e})});

/* ===================================================================== 6.4 · Reconocer el patrón */
reg('6.4','rec',()=>mk('6.4','rec','Tres términos: ¿cuándo es un cuadrado de una suma o de una diferencia?',
    t('Si hay dos cuadrados y el otro término es ± el doble producto','',''),
    [t('Siempre que los dos extremos sean cuadrados','soloExtremos','Los extremos no bastan: hay que comprobar el doble producto.'),
     t('Siempre que tenga tres términos','tres','Tener tres términos no basta: hay que comprobar cuadrados y doble producto.')],
    'Busca los dos cuadrados, calcula 2 · a · b y compara.',{k:'txt'}));

reg('6.4','patron',()=>{const m=pick([2,4,6]),k=pick([3,5,7]),M=m*m,a=xx(m);
  if(pick([true,false])){const s=pick([1,-1]),e=S([[M,'x^2'],[2*s*m*k,'x'],[k*k,'']]),sig=s>0?'+':'-',otro=s>0?'-':'+';
    return mk('6.4','patron','Escribe como producto: '+QN(e),E('('+a+sig+k+')^2'),
      [E('('+a+otro+k+')^2','signo','El signo del término del medio decide: aquí es '+(s>0?'+':'−')+'.'),
       E('('+a+'+'+k+')('+a+'-'+k+')','spd','Suma por diferencia da solo dos términos, y aquí hay tres.')],
      'Cuadrados de '+a+' y '+k+'; doble producto '+2*m*k+'x.',{k:'eq',e:e})}
  const e=S([[M,'x^2'],[-k*k,'']]);
  return mk('6.4','patron','Escribe como producto: '+QN(e),E('('+a+'+'+k+')('+a+'-'+k+')'),
    [E('('+a+'-'+k+')^2','cuadDif','Ese cuadrado tiene tres términos: aparece el doble producto.'),
     E('('+a+'+'+k+')^2','cuadSuma','Ese cuadrado tiene tres términos y el último suma.')],
    'Resta de dos cuadrados: suma por diferencia.',{k:'eq',e:e})});

/* ===================================================================== 7.1 · Programas de cálculo */
reg('7.1','rec',()=>mk('7.1','rec','¿Cómo se sabe qué hace un programa de cálculo con cualquier número?',
    t('Escribiéndolo con x y simplificando','',''),
    [t('Probándolo con un solo número','unNumero','Un número solo da un caso: no dice qué pasa con todos.'),
     t('Sumando los números que aparecen en los pasos','sumaPasos','El orden y el tipo de operación importan: no basta sumar.')],
    'La x representa cualquier número: lo que salga vale para todos.',{k:'txt'}));

reg('7.1','prog',()=>{const k=pick([4,5,7,8,9]),m=rnd(3,6),e=m+'(x+'+k+')-'+m*k;
  return mk('7.1','prog','Piensa x, súmale '+k+', multiplica por '+m+' y réstale '+m*k+'. ¿Qué queda?',O(m+'x'),
    [O(S([[m,'x'],[k-m*k,'']]),'soloX','El '+m+' multiplica también al '+k+': salen '+m*k+', que se anulan.'),
     O('x','cancelaTodo','El número pensado queda multiplicado por '+m+': el producto no desaparece.')],
    m+'(x + '+k+') − '+m*k+' = '+m+'x.',{k:'eq',e:e})});

/* ===================================================================== 7.2 · ¿Tiene sentido el resultado? */
reg('7.2','rec',()=>{const c=pick([['el número de entradas vendidas','Un número entero, 0 o más','Cualquier número, también negativo','Cualquier número positivo, también 2,5'],
    ['la longitud del lado de un cuadrado','Un número mayor que 0','Cualquier número, también negativo','Solo un número entero']]);
  return mk('7.2','rec','Si x es '+c[0]+', ¿qué valores puede tomar?',
    t(c[1],'',''),
    [t(c[2],'sinContexto','La expresión admite cualquier número, pero la situación no.'),
     t(c[3],'malTipo','Piensa qué cantidad representa x: ese valor no encaja en la situación.')],
    'Es el único de los tres que puede darse de verdad en esa situación.',{k:'txt'})});

reg('7.2','dep',()=>{const q=pick([3,4,5,6]),h=rnd(4,8),L=q*h;
  return mk('7.2','dep','Un depósito de '+L+' litros pierde '+q+' por hora: quedan '+Q(L+'-'+q+'h')+'. ¿Qué valor de h NO tiene sentido?',n(h+rnd(1,3)),
    [n(h,'vacio','Con h = '+h+' quedan 0 litros: está justo vacío, y eso sí es posible.'),
     n(h-1.5,'decimal','El tiempo puede ser decimal: aún queda agua.')],
    'A las '+h+' horas se vacía; después saldrían litros negativos.',{k:'dep',L:L,q:q})});
/* números decimales con coma */
for(const g of GEN['7.2']||[]){if(g.tp!=='dep')continue;const f=g.f;g.f=()=>{const it=f();if(it)it.o.forEach(o=>{o.h=o.h.replace('.',',')});return it}}

/* ================= registro ================= */
const EPS=['1.1','1.2','1.3','2.1','2.2','3.1','3.2','4.1','4.2','5.1','5.2','5.3','5.4','5.5','6.1','6.2','6.3','6.4','7.1','7.2'].filter(ep=>!fuera(ep));
const ETQ={'1.1':'lenguaje algebraico','1.2':'valor numérico','1.3':'programas de cálculo: primeros pasos','2.1':'partes y grado','2.2':'semejantes y opuestos',
  '3.1':'suma y resta de monomios','3.2':'producto y división de monomios','4.1':'reducir, ordenar y grado','4.2':'valor numérico y sentido',
  '5.1':'suma y resta de polinomios','5.2':'monomio por polinomio','5.3':'producto de polinomios','5.4':'división entre un monomio','5.5':'factor común',
  '6.1':'cuadrado de una suma','6.2':'cuadrado de una diferencia','6.3':'suma por diferencia','6.4':'reconocer el patrón',
  '7.1':'programas de cálculo','7.2':'¿tiene sentido el resultado?'};
/* Clase de tiempo por tipo (rec = reconocer · c1 = cálculo de 1 paso · c2 = 2 o más pasos). Lo no listado es c1. */
const TCLS={'1.1|rec':'rec','1.2|rec':'rec','1.2|val':'c2','2.1|rec':'rec','2.2|semej':'rec','2.2|opuesto':'rec','3.1|rec':'rec','3.2|rec':'rec',
  '4.1|rec':'rec','4.1|reduce':'c2','4.2|rec':'rec','4.2|val':'c2','5.1|rec':'rec','5.1|resta':'c2','5.2|rec':'rec','5.3|rec':'rec','5.3|prod':'c2','5.4|div':'c2',
  '5.5|rec':'rec','5.5|saca':'c2','6.1|rec':'rec','6.1|cuad':'c2','6.2|rec':'rec','6.2|cuad':'c2','6.3|rec':'rec','6.4|rec':'rec','6.4|patron':'c2',
  '7.1|rec':'rec','7.1|prog':'c2','7.2|rec':'rec'};

/* La regla que se recuerda en el recuadro de la clave, por tipo. Es lo copiado en el cuaderno, en corto. */
const TEO={
  '1.1|rec':'en álgebra una letra es un <b>número</b> que no conocemos o que puede cambiar. No es un objeto ni una palabra abreviada.',
  '1.1|trad':'doble es 2 · n, triple 3 · n, mitad n/2, tercera parte n/3. «De la suma» o «de la resta» obliga a poner paréntesis.',
  '1.2|rec':'para sustituir, el número va <b>entre paréntesis</b>, y el exponente afecta solo a lo que tiene justo debajo.',
  '1.2|val':'sustituye entre paréntesis; primero potencias, después productos y al final sumas y restas.',
  '1.3|prog':'cada paso se aplica a <b>todo</b> lo anterior: si se multiplica una suma, va entre paréntesis.',
  '2.1|rec':'el coeficiente es el número que multiplica a las letras, con su signo. El 1 no se escribe.',
  '2.1|grado':'el grado de un monomio es la <b>suma</b> de los exponentes de sus letras. Una letra sin exponente tiene un 1.',
  '2.2|semej':'son semejantes si tienen la <b>misma parte literal</b>: mismas letras con los mismos exponentes, en cualquier orden.',
  '2.2|opuesto':'el opuesto tiene la misma parte literal y el coeficiente cambiado de signo. La suma de los dos es 0.',
  '3.1|rec':'solo se suman monomios semejantes: se suman los coeficientes y la parte literal se queda igual.',
  '3.1|suma':'solo se suman monomios semejantes: se suman los coeficientes y la parte literal se queda igual.',
  '3.2|rec':'al multiplicar, coeficientes por coeficientes y, en cada letra, se <b>suman</b> los exponentes.',
  '3.2|prod':'al multiplicar, coeficientes por coeficientes y, en cada letra, se <b>suman</b> los exponentes.',
  '4.1|rec':'reducir es juntar los términos semejantes; ordenar es escribirlos de mayor a menor grado.',
  '4.1|reduce':'junta solo los términos semejantes, cada uno con su signo, y ordena de mayor a menor grado.',
  '4.2|rec':'P(a) es el valor del polinomio cuando x = a.',
  '4.2|val':'sustituye x entre paréntesis. Un negativo al cubo es negativo; al cuadrado, positivo.',
  '5.1|rec':'restar un polinomio es sumar su opuesto: cambian <b>todos</b> sus signos.',
  '5.1|resta':'cambia <b>todos</b> los signos del segundo polinomio y después junta los semejantes.',
  '5.2|rec':'el monomio multiplica a <b>todos</b> los términos del paréntesis (propiedad distributiva).',
  '5.2|mono':'el monomio multiplica a <b>todos</b> los términos; en la misma letra se suman los exponentes.',
  '5.3|rec':'<b>cada</b> término del primer polinomio multiplica a <b>todos</b> los del segundo.',
  '5.3|prod':'<b>cada</b> término del primero multiplica a todos los del segundo y después se juntan los semejantes.',
  '5.4|div':'se divide <b>cada término</b>: coeficientes entre sí y exponentes restados. Salen tantos términos como había.',
  '5.5|rec':'sacar factor común del todo es sacar el mayor número y las letras comunes con el menor exponente.',
  '5.5|saca':'saca el mayor número y la letra con el menor exponente. Al multiplicar debe salir la expresión inicial.',
  '6.1|rec':'(a + b)² = a² + 2ab + b².',
  '6.1|cuad':'(a + b)² = a² + 2ab + b².',
  '6.2|rec':'(a − b)² = a² − 2ab + b².',
  '6.2|cuad':'(a − b)² = a² − 2ab + b².',
  '6.3|rec':'(a + b) · (a − b) = a² − b².',
  '6.3|spd':'(a + b) · (a − b) = a² − b².',
  '6.4|rec':'a² + 2ab + b² = (a + b)² y a² − 2ab + b² = (a − b)².',
  '6.4|patron':'a² ± 2ab + b² = (a ± b)² (tres términos); a² − b² = (a + b) · (a − b) (dos términos que se restan).',
  '7.1|rec':'para saber qué hace un programa con cualquier número, se escribe con x y se simplifica.',
  '7.1|prog':'escribe cada paso con x, con paréntesis al multiplicar, y simplifica.',
  '7.2|rec':'el valor de la letra tiene que poder existir en la situación: personas y objetos, solo enteros; longitudes, mayores que 0.',
  '7.2|dep':'un resultado solo vale si puede existir en la situación: no hay litros negativos.'};

const API={EPS:EPS,ETQ:ETQ,GEN:GEN,TCLS:TCLS,TEO:TEO,pick:pick,shuf:shuf};
root.RPREG=Object.assign(root.RPREG||{},API);
if(typeof module!=='undefined'&&module.exports)module.exports=API;
})(typeof window!=='undefined'?window:globalThis);
