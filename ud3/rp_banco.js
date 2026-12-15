/* Banco de RP de inicio · UD3 Matemáticas «Potencias y raíz cuadrada» (2.º ESO)
   Solo contenido de UD3 (epígrafes de la app: 1, 2, 3.1-3.5, 4, 5.1-5.3, 6, 7.1, 7.2). Nada de UD1 ni UD2 (sin R*).
   Se carga ANTES de rp_motor.js (común, v1). Formato de ítem: {ep, tp, q, o:[{h,p,c,w,ok}×3], pasos}
     h = html mostrado · p = texto plano (verificable por el test) · c = código del error · w = por qué está mal (≤25 palabras) · ok = correcta.
   Colores de config.js: base #1d4ed8, exponente #c2410c. Los resultados salen siempre limpios (enteros o fracciones irreducibles). */
(function(root){
'use strict';

/* ================= utilidades ================= */
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[rnd(0,a.length-1)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(0,i),t=a[i];a[i]=a[j];a[j]=t}return a};
const CFG=(typeof window!=='undefined'&&window.APP&&window.APP.colores)||{};
const CB=CFG.base||'#1d4ed8',CE=CFG.exp||'#c2410c';

/* aritmética racional exacta (BigInt) para comprobar que las tres opciones valen cosas distintas */
function ev(s){s=String(s).replace(/\s+/g,'');let i=0;
  const ab=a=>a<0n?-a:a,gc=(a,b)=>{a=ab(a);b=ab(b);while(b){const t=a%b;a=b;b=t}return a};
  const R=(n,d)=>{if(d===0n)throw new Error('div0');if(d<0n){n=-n;d=-d}const k=gc(n,d)||1n;return{n:n/k,d:d/k}};
  const add=(x,y)=>R(x.n*y.d+y.n*x.d,x.d*y.d),mul=(x,y)=>R(x.n*y.n,x.d*y.d),inv=x=>R(x.d,x.n);
  const pw=(x,e)=>{let r=R(1n,1n),b=e<0?inv(x):x,k=Math.abs(e);while(k-->0)r=mul(r,b);return r};
  function num(){const m=/^\d+(\.\d+)?/.exec(s.slice(i));if(!m)throw new Error('num '+s.slice(i));i+=m[0].length;
    const p=m[0].split('.');return p[1]?R(BigInt(p[0]+p[1]),10n**BigInt(p[1].length)):R(BigInt(p[0]),1n)}
  function atom(){if(s[i]==='('){i++;const v=expr();if(s[i++]!==')')throw new Error(')');return v}return num()}
  function unary(){if(s[i]==='-'){i++;const v=unary();return R(-v.n,v.d)}return power()}
  function power(){const b=atom();if(s[i]==='^'){i++;const e=unary();if(e.d!==1n||ab(e.n)>400n)throw new Error('exp');return pw(b,Number(e.n))}return b}
  function term(){let v=unary();while(s[i]==='*'||s[i]===':'||s[i]==='/'){const o=s[i++],w=unary();v=o==='*'?mul(v,w):mul(v,inv(w))}return v}
  function expr(){let v=term();while(s[i]==='+'||s[i]==='-'){const o=s[i++],w=term();v=add(v,o==='+'?w:R(-w.n,w.d))}return v}
  const v=expr();if(i!==s.length)throw new Error('resto '+s.slice(i));return v}
const val=p=>{const r=ev(p);return r.n+'/'+r.d};

/* ================= formato (html con colores; texto plano p) ================= */
const sg=n=>String(n).replace('-','−');
const nf=n=>{const a=Math.abs(n);let s=String(a);if(s.length>4)s=s.replace(/\B(?=(\d{3})+(?!\d))/g,' ');return(n<0?'−':'')+s};
const cm=x=>String(x).replace('.',',');
const B=s=>'<span style="color:'+CB+'">'+s+'</span>';
const E=e=>'<sup style="color:'+CE+'">'+sg(e)+'</sup>';
const ex=e=>e<0?'('+e+')':String(e);
const fh=(n,d)=>(n<0?'−':'')+'<span class="rpf"><i>'+Math.abs(n)+'</i><i>'+d+'</i></span>';
const fp=(n,d)=>n+'/'+d;
/* potencia de un entero (negativo → entre paréntesis) y de una fracción */
const PW=(b,e)=>({h:B(b<0?'('+sg(b)+')':String(b))+E(e),p:(b<0?'('+b+')':String(b))+'^'+ex(e)});
const PF=(n,d,e)=>({h:B('('+fh(n,d)+')')+E(e),p:'('+n+'/'+d+')^'+ex(e)});
const V=n=>({h:nf(n),p:String(n)});                      /* número entero */
const FR=(n,d)=>({h:fh(n,d),p:fp(n,d)});                 /* fracción (n con signo) */
const SN=(D,k)=>({h:cm(D[0]+(D.length>1?'.'+D.slice(1):''))+' · '+B('10')+E(k),p:D[0]+(D.length>1?'.'+D.slice(1):'')+'*10^'+ex(k)});
const MH=D=>cm(D[0]+(D.length>1?'.'+D.slice(1):''));
const dot=(a,b)=>a+' · '+b;
const O=(o,c,w)=>Object.assign({c:c,w:w},o);
const O2=o=>o;

/* Crea el ítem: ok = opción correcta, ds = dos distractores. null si las tres opciones no son distintas (en texto y, salvo opt.mismo, en valor). */
function mk(ep,tp,q,ok,ds,pasos,chk,opt){
  opt=opt||{};const all=[ok].concat(ds);
  if(all.length!==3||all.some(x=>!x))return null;
  if(new Set(all.map(x=>x.p)).size!==3)return null;
  if(!opt.mismo){try{if(new Set(all.map(x=>val(x.p))).size!==3)return null}catch(e){return null}}
  const o=shuf(all.map((x,i)=>({h:x.h,p:x.p,c:i===0?'ok':x.c,w:i===0?'':x.w,ok:i===0})));
  return{ep:ep,tp:tp,q:q,o:o,pasos:pasos,chk:chk}}

const GEN={};
/* reg: el generador se reintenta hasta 25 veces si mk devuelve null; raw = sin reintentos (para medir el % de null) */
const reg=(ep,tp,f)=>{(GEN[ep]=GEN[ep]||[]).push({tp:tp,raw:f,f:()=>{for(let t=0;t<25;t++){const it=f();if(it)return it}return null}})};

/* mantisas: D = cifras sin coma, la última distinta de 0 (2-3 cifras) */
const mant=()=>Math.random()<.6?String(rnd(1,9))+rnd(1,9):String(rnd(1,9))+rnd(0,9)+rnd(1,9);
const dm=D=>D.length-1;                                  /* decimales de la mantisa */
const entero=(D,k)=>D+'0'.repeat(k-dm(D));               /* D·10^k como entero (k ≥ dm) */
const peque=(D,k)=>'0.'+'0'.repeat(k-1)+D;               /* D·10^-k como decimal (punto) */
const x10=D=>D.length===2?D:D.slice(0,2)+'.'+D.slice(2); /* mantisa ×10 en texto con punto: '83' o '32.4' */

/* ===================================================================== 1 · Potencias de enteros */
reg('1','prod',()=>{const b=pick([2,3,4,5,6,7,9,10]),n=pick([3,4,5,6].filter(x=>x!==b&&!(b===2&&x===4)));
  return mk('1','prod','¿Qué potencia es <b>'+Array(n).fill(b).join(' · ')+'</b>?',PW(b,n),
    [O(PW(n,b),'baseExp','La base es el factor que se repite ('+b+') y el exponente cuántas veces aparece ('+n+'). Los has cambiado.'),
     O(PW(b,n-1),'cuentaMult','Has contado las multiplicaciones ('+(n-1)+'), no los factores ('+n+'). El exponente cuenta factores.')],
    'Se repite el '+b+', '+n+' veces: base '+b+', exponente '+n+'.',{k:'eq',e:b+'^'+n})});

reg('1','valor',()=>{const be=pick([[2,3],[3,2],[3,4],[4,3],[5,2],[5,3],[5,4],[6,2],[6,3],[6,4],[2,5],[3,5]]),b=be[0],e=be[1];
  return mk('1','valor','Calcula <b>'+PW(b,e).h+'</b>.',V(Math.pow(b,e)),
    [O(V(b*e),'bxe','Has multiplicado base por exponente. '+PW(b,e).h+' son '+e+' factores '+b+' multiplicados entre sí, no una suma de '+e+' veces '+b+'.'),
     O(V(Math.pow(e,b)),'inv','Has intercambiado base y exponente. La base es '+b+': hay que multiplicar '+b+' por sí mismo '+e+' veces.')],
    Array(e).fill(b).join(' · ')+' = '+nf(Math.pow(b,e))+'.',{k:'eq',e:b+'^'+e})});

reg('1','signo',()=>{const f=pick(['A','B','C']),b=rnd(2,5);let e,q,ok,d1,d2,w1,c1,st,e0;
  if(f==='A'){e=pick([2,3,4]);e0='-'+b+'^'+e;q='Calcula <b>−'+B(b)+E(e)+'</b>.';ok=V(-Math.pow(b,e));
    d1=O(V(Math.pow(b,e)),'ignoraMenos','El − no está dentro de un paréntesis: la base es '+b+' y el − es el opuesto de todo el resultado.');
    d2=O(V(-b*e),'bxe','Has multiplicado base por exponente. Primero se calcula '+b+'<sup>'+e+'</sup> y después se cambia el signo.');
    st='−'+b+'<sup>'+e+'</sup> es el opuesto de '+b+'<sup>'+e+'</sup> = '+Math.pow(b,e)+'; luego vale −'+Math.pow(b,e)+'.'}
  else if(f==='B'){e=pick([2,4]);e0='(-'+b+')^'+e;q='Calcula <b>'+PW(-b,e).h+'</b>.';ok=V(Math.pow(b,e));
    d1=O(V(-Math.pow(b,e)),'signoFuera','Con paréntesis la base es −'+b+'. Exponente par: los signos − se emparejan y el resultado es positivo.');
    d2=O(V(-b*e),'bxe','Has multiplicado base por exponente. Hay que multiplicar la base (−'+b+') '+e+' veces por sí misma.');
    st='Exponente par → positivo: '+b+'<sup>'+e+'</sup> = '+Math.pow(b,e)+'.'}
  else{e=pick([3,5]);e0='(-'+b+')^'+e;q='Calcula <b>'+PW(-b,e).h+'</b>.';ok=V(-Math.pow(b,e));
    d1=O(V(Math.pow(b,e)),'parImpar','Exponente impar: queda un − sin emparejar, así que el resultado es negativo.');
    d2=O(V(-b*e),'bxe','Has multiplicado base por exponente. Hay que multiplicar la base (−'+b+') '+e+' veces por sí misma.');
    st='Exponente impar → negativo: −'+b+'<sup>'+e+'</sup> = −'+Math.pow(b,e)+'.'}
  return mk('1','signo',q,ok,[d1,d2],st,{k:'eq',e:e0})});

reg('1','negativa',()=>{const b=rnd(2,6),e1=pick([3,5]),e2=pick([2,4,6]),c=b===2?3:b-1;
  return mk('1','negativa','¿Cuál de estas potencias es <b>negativa</b>?',O2(PW(-b,e1)),
    [O(PW(-c,e2),'parNeg','Exponente par: los signos − se emparejan y el resultado sale positivo.'),
     O(PW(c,e1),'basePos','La base es positiva: no hay ningún signo − que cambie el resultado.')],
    'Base negativa y exponente impar: queda un − sin emparejar.',{k:'neg1'})});

/* ===================================================================== 2 · Notación científica */
reg('2','esnc',()=>{const D=mant(),k=rnd(3,9);
  return mk('2','esnc','¿Cuál de estos números está escrito en <b>notación científica</b>?',SN(D,k),
    [O({h:cm(x10(D))+' · '+B('10')+E(k-1),p:x10(D)+'*10^'+ex(k-1)},'mayor10',cm(x10(D))+' no está entre 1 y 10: el factor delante tiene que ser mayor o igual que 1 y menor que 10.'),
     O({h:'0,'+D+' · '+B('10')+E(k+1),p:'0.'+D+'*10^'+ex(k+1)},'menor1','0,'+D+' es menor que 1: el factor delante tiene que ser mayor o igual que 1 y menor que 10.')],
    'Una sola cifra entera distinta de 0 delante de la coma: '+MH(D)+' · 10<sup>'+k+'</sup>.',{k:'nc'},{mismo:true})});

reg('2','aSN',()=>{const D=mant(),k=rnd(Math.max(3,dm(D)+1),9);
  return mk('2','aSN','Escribe <b>'+nf(Number(entero(D,k)))+'</b> en notación científica.',SN(D,k),
    [O(SN(D,k+1),'saltos','La coma pasa del final a detrás de la primera cifra: son '+k+' saltos, no '+(k+1)+'.'),
     O({h:cm(x10(D))+' · '+B('10')+E(k-1),p:x10(D)+'*10^'+ex(k-1)},'noNC',cm(x10(D))+' · 10<sup>'+(k-1)+'</sup> vale lo mismo, pero el factor delante debe estar entre 1 y 10.')],
    'Coma detrás de la primera cifra: '+MH(D)+'. Se ha movido '+k+' lugares: 10<sup>'+k+'</sup>.',{k:'toSN',e:entero(D,k)},{mismo:true})});

reg('2','deSN',()=>{const D=mant().slice(0,2),k=rnd(3,8),m=parseFloat(D[0]+'.'+D[1]);
  return mk('2','deSN','Escribe <b>'+SN(D,k).h+'</b> como número sin potencia.',V(Number(entero(D,k))),
    [O(V(Number(entero(D,k))*10),'cerosDeMas','El exponente '+k+' mueve la coma '+k+' lugares: '+MH(D)+' pasa a '+nf(Number(entero(D,k)))+', sin un cero más.'),
     O({h:cm(parseFloat((m*k).toFixed(6))),p:String(parseFloat((m*k).toFixed(6)))},'mult','Has multiplicado '+MH(D)+' por el exponente. 10<sup>'+k+'</sup> es un 1 seguido de '+k+' ceros.')],
    'Se corre la coma '+k+' lugares a la derecha: '+nf(Number(entero(D,k)))+'.',{k:'eq',e:D[0]+'.'+D[1]+'*10^'+k})});

/* ===================================================================== 3.1 · Producto de la misma base */
reg('3.1','rec',()=>{const a=rnd(2,9),c=pick([2,3,5,7].filter(x=>x!==a)),m=rnd(2,5),n=rnd(2,5);
  const ok=PW(a,m).h+' · '+PW(a,n).h;
  return mk('3.1','rec','¿Cuál se puede escribir como <b>una sola potencia</b> con la regla del producto?',
    {h:ok,p:a+'^'+m+'*'+a+'^'+n},
    [O({h:PW(a,m).h+' · '+PW(c,n).h,p:a+'^'+m+'*'+c+'^'+n},'basesDist','Las bases son distintas ('+a+' y '+c+'). La regla de sumar exponentes exige la misma base.'),
     O({h:PW(a,m).h+' + '+PW(a,n).h,p:a+'^'+m+'+'+a+'^'+n},'suma','Es una suma, no un producto. Sumar exponentes solo vale al multiplicar potencias.')],
    'Producto + misma base: '+a+'<sup>'+m+'</sup> · '+a+'<sup>'+n+'</sup> = '+a+'<sup>'+(m+n)+'</sup>.',{k:'regla31'},{mismo:true})});

reg('3.1','prod',()=>{const f=pick(['n','n','n','n','neg','uno']);let a=rnd(2,9),m=rnd(2,6),n=rnd(2,6),q,ok,d1,d2,st,e0;
  if(f==='uno'){a=rnd(2,9);n=rnd(2,5);q='Escribe como una sola potencia: <b>'+a+' · '+PW(a,n).h+'</b>.';ok=PW(a,n+1);
    d1=O(PW(a,n),'ignoraUno','El '+a+' suelto es '+a+'<sup>1</sup>: hay que sumar también ese exponente 1.');
    d2=O(PW(a*a,n),'multBases','No se multiplican las bases: la base se queda y se suman los exponentes.');
    st=a+' = '+a+'<sup>1</sup>; 1 + '+n+' = '+(n+1)+'.';e0=a+'*'+a+'^'+n}
  else{const b=f==='neg'?-a:a;q='Escribe como una sola potencia: <b>'+PW(b,m).h+' · '+PW(b,n).h+'</b>.';ok=PW(b,m+n);
    d1=O(PW(b,m*n),'multExp','Has multiplicado los exponentes. En un producto de potencias de la misma base se suman.');
    d2=O(PW(a*a,m+n),'multBases','No se multiplican las bases: la base se queda y se suman los exponentes.');
    st='Misma base, se suman exponentes: '+m+' + '+n+' = '+(m+n)+'.';e0=ex(b)+'^'+m+'*'+ex(b)+'^'+n}
  return mk('3.1','prod',q,ok,[d1,d2],st,{k:'eq',e:e0})});

reg('3.1','suma',()=>{const a=pick([2,3,5]),m=rnd(2,4),n=rnd(2,4);
  return mk('3.1','suma','Calcula <b>'+PW(a,m).h+' + '+PW(a,n).h+'</b>.',V(Math.pow(a,m)+Math.pow(a,n)),
    [O(PW(a,m+n),'sumaExp','Los exponentes se suman solo al multiplicar. Aquí hay una suma: se calcula cada potencia y luego se suman.'),
     O(V(a*(m+n)),'bxe','Has multiplicado la base por la suma de exponentes. Cada potencia se calcula por separado.')],
    nf(Math.pow(a,m))+' + '+nf(Math.pow(a,n))+' = '+nf(Math.pow(a,m)+Math.pow(a,n))+'.',{k:'eq',e:a+'^'+m+'+'+a+'^'+n})});

/* ===================================================================== 3.2 · Cociente de la misma base, exponentes 0 y 1 */
reg('3.2','cero1',()=>{const f=pick(['cero','cero','uno']),a=rnd(2,12);
  if(f==='uno')return mk('3.2','cero1','¿Cuánto vale <b>'+PW(a,1).h+'</b>?',V(a),
    [O(V(1),'unoEs1','Es '+a+'<sup>1</sup> = '+a+': un solo factor. El que vale 1 es el exponente 0, no el 1.'),
     O(V(0),'cero','Un solo factor '+a+' no se anula: '+a+'<sup>1</sup> = '+a+'.')],
    'Exponente 1: un solo factor, la propia base.',{k:'eq',e:a+'^1'});
  const b=pick([a,-a]);
  return mk('3.2','cero1','¿Cuánto vale <b>'+PW(b,0).h+'</b>?',V(1),
    [O(V(0),'cero','Cualquier base distinta de 0 elevada a 0 vale 1: '+a+'<sup>4</sup> : '+a+'<sup>4</sup> = 1, no 0.'),
     O(V(b),'base','El exponente 0 no deja la base: el resultado es 1.')],
    'Una potencia dividida entre sí misma da 1: a<sup>0</sup> = 1.',{k:'eq',e:ex(b)+'^0'})});

reg('3.2','coc',()=>{const f=pick(['n','n','n','neg','uno']);let a=rnd(2,9),n=rnd(2,4),kk=rnd(2,4),m=n*kk,q,ok,d1,d2,st,e0;
  if(f==='uno'){m=rnd(3,8);q='Escribe como una sola potencia: <b>'+PW(a,m).h+' : '+a+'</b>.';ok=PW(a,m-1);
    d1=O(PW(a,m),'ignoraUno','El '+a+' que divide es '+a+'<sup>1</sup>: hay que restar también ese exponente 1.');
    d2=O(PW(a,m+1),'sumaExp','En la división se restan los exponentes, no se suman.');
    st=a+' = '+a+'<sup>1</sup>; '+m+' − 1 = '+(m-1)+'.';e0=a+'^'+m+':'+a}
  else{const b=f==='neg'?-a:a;q='Escribe como una sola potencia: <b>'+PW(b,m).h+' : '+PW(b,n).h+'</b>.';ok=PW(b,m-n);
    d1=O(PW(b,kk),'divExp','Has dividido los exponentes. En un cociente de la misma base se restan: '+m+' − '+n+'.');
    d2=O(PW(b,m+n),'sumaExp','En la división se restan los exponentes, no se suman.');
    st='Misma base, se restan exponentes: '+m+' − '+n+' = '+(m-n)+'.';e0=ex(b)+'^'+m+':'+ex(b)+'^'+n}
  return mk('3.2','coc',q,ok,[d1,d2],st,{k:'eq',e:e0})});

/* ===================================================================== 3.3 · Potencia de una potencia */
reg('3.3','pot',()=>{const a=rnd(2,9),mn=pick([[2,3],[3,2],[3,3],[2,4],[4,2]]),m=mn[0],n=mn[1];
  return mk('3.3','pot','<b>('+PW(a,m).h+')'+E(n)+'</b> es igual a…',PW(a,m*n),
    [O(PW(a,m+n),'sumaExp','Sumar exponentes es para multiplicar potencias. En una potencia de potencia se multiplican: '+m+' · '+n+'.'),
     O(PW(a,Math.pow(m,n)),'expPot','Has calculado '+m+'<sup>'+n+'</sup> en lugar de multiplicar los exponentes '+m+' · '+n+'.')],
    'Se multiplican los exponentes: '+m+' · '+n+' = '+(m*n)+'.',{k:'eq',e:'('+a+'^'+m+')^'+n},{})});

reg('3.3','val',()=>{const a=pick([2,3,10]),mn=pick([[2,3],[3,2]]),m=mn[0],n=mn[1];
  return mk('3.3','val','Calcula <b>('+PW(a,m).h+')'+E(n)+'</b>.',V(Math.pow(a,m*n)),
    [O(V(Math.pow(a,m+n)),'sumaExp','Has sumado los exponentes. Se multiplican: '+m+' · '+n+' = '+(m*n)+'.'),
     O(V(Math.pow(a,Math.pow(m,n))),'expPot','Has hecho '+m+'<sup>'+n+'</sup> con los exponentes. Se multiplican: '+m+' · '+n+' = '+(m*n)+'.')],
    a+'<sup>'+m+'</sup> elevado a '+n+' = '+a+'<sup>'+(m*n)+'</sup> = '+nf(Math.pow(a,m*n))+'.',{k:'eq',e:'('+a+'^'+m+')^'+n})});

/* ===================================================================== 3.4 · Potencia de un producto o de un cociente */
reg('3.4','rec',()=>{const f=pick(['prod','coc']);
  if(f==='prod'){const a=rnd(2,5),b=pick([2,3,5,7].filter(x=>x!==a)),n=rnd(2,4);
    return mk('3.4','rec','¿Cuál es igual a <b>'+B('('+a+' · '+b+')')+E(n)+'</b>?',{h:PW(a,n).h+' · '+PW(b,n).h,p:a+'^'+n+'*'+b+'^'+n},
      [O({h:PW(a,n).h+' · '+b,p:a+'^'+n+'*'+b},'soloUno','El exponente afecta a cada factor del producto, no solo al primero.'),
       O({h:PW(a,n).h+' + '+PW(b,n).h,p:a+'^'+n+'+'+b+'^'+n},'suma','Es un producto, no una suma: se eleva cada factor y se multiplican.')],
      'Cada factor lleva el exponente: ('+a+' · '+b+')<sup>'+n+'</sup> = '+a+'<sup>'+n+'</sup> · '+b+'<sup>'+n+'</sup>.',{k:'eq',e:'('+a+'*'+b+')^'+n})}
  const b=rnd(2,4),k=rnd(2,4),a=b*k,n=rnd(2,3);
  return mk('3.4','rec','¿Cuál es igual a <b>'+B('('+a+' : '+b+')')+E(n)+'</b>?',{h:PW(a,n).h+' : '+PW(b,n).h,p:a+'^'+n+':'+b+'^'+n},
    [O({h:PW(a,n).h+' : '+b,p:a+'^'+n+':'+b},'soloUno','El exponente afecta al dividendo y al divisor, no solo al primero.'),
     O({h:PW(a,n).h+' − '+PW(b,n).h,p:a+'^'+n+'-'+b+'^'+n},'resta','Es un cociente, no una resta: se eleva cada término y se dividen.')],
    'Cada término lleva el exponente: ('+a+' : '+b+')<sup>'+n+'</sup> = '+a+'<sup>'+n+'</sup> : '+b+'<sup>'+n+'</sup>.',{k:'eq',e:'('+a+':'+b+')^'+n})});

reg('3.4','junta',()=>{const a=rnd(2,6),b=pick([2,3,4,5,6].filter(x=>x!==a)),n=rnd(2,4);
  return mk('3.4','junta','Escribe como una sola potencia: <b>'+PW(a,n).h+' · '+PW(b,n).h+'</b>.',PW(a*b,n),
    [O(PW(a*b,2*n),'sumaExp','Los exponentes iguales no se suman: pasan al producto de las bases, '+a+' · '+b+' = '+(a*b)+'.'),
     O(PW(a+b,n),'sumaBases','Se multiplican las bases, no se suman: '+a+' · '+b+' = '+(a*b)+'.')],
    'Mismo exponente: se multiplican las bases. '+a+' · '+b+' = '+(a*b)+' → '+(a*b)+'<sup>'+n+'</sup>.',{k:'eq',e:a+'^'+n+'*'+b+'^'+n})});

reg('3.4','suma',()=>{const a=rnd(1,5),b=rnd(1,5),n=pick([2,3]);
  return mk('3.4','suma','Calcula <b>'+B('('+a+' + '+b+')')+E(n)+'</b>.',V(Math.pow(a+b,n)),
    [O(V(Math.pow(a,n)+Math.pow(b,n)),'sumaPot','La regla del exponente vale para productos y cocientes, no para sumas: primero se suma ('+(a+b)+') y luego se eleva.'),
     O(V(n*(a+b)),'bxe','El exponente '+n+' no multiplica: indica que '+(a+b)+' se multiplica por sí mismo '+n+' veces.')],
    '('+a+' + '+b+')<sup>'+n+'</sup> = '+(a+b)+'<sup>'+n+'</sup> = '+nf(Math.pow(a+b,n))+'.',{k:'eq',e:'('+a+'+'+b+')^'+n})});

/* ===================================================================== 3.5 · Exponente negativo */
reg('3.5','pot10',()=>{const e=rnd(2,5),z='0.'+'0'.repeat(e-1)+'1',z2='0.'+'0'.repeat(e)+'1';
  return mk('3.5','pot10','¿Cuál es el valor de <b>'+PW(10,-e).h+'</b>?',{h:cm(z),p:z},
    [O({h:cm(z2),p:z2},'cerosDeMas','10<sup>−'+e+'</sup> = 1/10<sup>'+e+'</sup>: el 1 ocupa el lugar '+e+' tras la coma, con '+(e-1)+' ceros antes.'),
     O(V(-Math.pow(10,e)),'negativo','Un exponente negativo no hace negativo el número: da un número pequeño, 1 dividido entre 10<sup>'+e+'</sup>.')],
    '10<sup>−'+e+'</sup> = 1/10<sup>'+e+'</sup> = '+cm(z)+' (el 1 en el lugar '+e+').',{k:'eq',e:'10^'+ex(-e)})});

reg('3.5','neg',()=>{const b=pick([2,3,4,5]),e=rnd(2,3);
  return mk('3.5','neg','Calcula <b>'+PW(b,-e).h+'</b>.',FR(1,Math.pow(b,e)),
    [O(V(-Math.pow(b,e)),'negativo','Un exponente negativo no hace negativo el número: '+b+'<sup>−'+e+'</sup> = 1/'+b+'<sup>'+e+'</sup>.'),
     O(FR(1,b*e),'bxe','Has multiplicado base por exponente. Hay que calcular '+b+'<sup>'+e+'</sup> y poner 1 dividido entre eso.')],
    b+'<sup>−'+e+'</sup> = 1/'+b+'<sup>'+e+'</sup> = 1/'+Math.pow(b,e)+'.',{k:'eq',e:b+'^'+ex(-e)})});

reg('3.5','negBase',()=>{const b=pick([2,3]),impar=Math.random()<.5;
  const ee=impar?3:2,s=impar?-1:1,r=Math.pow(b,ee);
  return mk('3.5','negBase','Calcula <b>'+PW(-b,-ee).h+'</b>.',FR(s,r),
    [O(FR(-s,r),'signo',impar?'Exponente impar: el resultado es negativo. El signo del exponente no cambia el signo del resultado.':'Exponente par: el resultado es positivo. El − del exponente no vuelve negativo el número.'),
     O(V(s*r),'noInv','Falta el 1/…: el exponente negativo pide 1 dividido entre la potencia, no la potencia sola.')],
    '(−'+b+')<sup>−'+ee+'</sup> = 1/(−'+b+')<sup>'+ee+'</sup> = '+(s<0?'−':'')+'1/'+r+'.',{k:'eq',e:'(-'+b+')^'+ex(-ee)})});

reg('3.5','sn',()=>{const D=mant(),k=rnd(3,7);
  return mk('3.5','sn','Escribe <b>'+cm(peque(D,k))+'</b> en notación científica.',SN(D,-k),
    [O(SN(D,-(k-1)),'cuentaCeros','Hay que contar los saltos de la coma hasta detrás de la primera cifra distinta de 0 ('+k+'), no los ceros ('+(k-1)+').'),
     O(SN(D,k),'expPositivo','Un número menor que 1 lleva exponente negativo; el exponente positivo da números grandes.')],
    'La coma salta '+k+' lugares hacia la derecha: '+MH(D)+' · 10<sup>−'+k+'</sup>.',{k:'toSN',e:peque(D,k)})});

reg('3.5','coc',()=>{const a=pick([2,3,5,10]),m=rnd(2,5),n=m+rnd(1,4);
  return mk('3.5','coc','Escribe como una sola potencia: <b>'+PW(a,m).h+' : '+PW(a,n).h+'</b>.',PW(a,m-n),
    [O(PW(a,n-m),'alReves','Has restado al revés ('+n+' − '+m+'). Se resta exponente del dividendo menos el del divisor: '+m+' − '+n+'.'),
     O(PW(a,m+n),'sumaExp','En la división se restan los exponentes, no se suman.')],
    m+' − '+n+' = '+(m-n)+': '+a+'<sup>'+(m-n)+'</sup> (exponente negativo).',{k:'eq',e:a+'^'+m+':'+a+'^'+n})});

reg('3.5','prodNeg',()=>{const a=pick([2,3,10]),n=rnd(1,3),m=n+rnd(1,2);
  return mk('3.5','prodNeg','Escribe como una sola potencia: <b>'+PW(a,-m).h+' · '+PW(a,-n).h+'</b>.',PW(a,-(m+n)),
    [O(PW(a,-(m-n)),'restaExp','Se suman los exponentes con su signo: −'+m+' + (−'+n+') = −'+(m+n)+', no −'+(m-n)+'.'),
     O(PW(a,m*n),'multExp','Los exponentes se multiplican solo en potencia de potencia. Aquí se suman: −'+m+' + (−'+n+').')],
    'Misma base: se suman exponentes. −'+m+' + (−'+n+') = −'+(m+n)+'.',{k:'eq',e:a+'^'+ex(-m)+'*'+a+'^'+ex(-n)})});

/* ===================================================================== 4 · Potencias de fracciones */
const FP=[[1,2],[2,3],[3,4],[2,5],[3,5],[1,3],[3,2],[5,2],[4,3],[1,4],[3,7],[2,7]];
reg('4','rec',()=>{const [a,b]=pick(FP.filter(x=>x[0]>1)),e=pick([2,3]),A=Math.pow(a,e),Bd=Math.pow(b,e);
  return mk('4','rec','<b>'+PF(a,b,e).h+'</b> es igual a…',FR(A,Bd),
    [O(FR(A,b),'soloNum','También hay que elevar el denominador: (a/b)<sup>n</sup> = a<sup>n</sup>/b<sup>n</sup>.'),
     O(FR(a,Bd),'soloDen','También hay que elevar el numerador: (a/b)<sup>n</sup> = a<sup>n</sup>/b<sup>n</sup>.')],
    'Se eleva numerador y denominador: '+a+'<sup>'+e+'</sup>/'+b+'<sup>'+e+'</sup> = '+A+'/'+Bd+'.',{k:'eq',e:'('+a+'/'+b+')^'+e})});

reg('4','signo',()=>{const [a,b]=pick(FP.filter(x=>x[0]>1)),e=pick([2,3,4]),A=Math.pow(a,e),Bd=Math.pow(b,e),f=pick(['A','B']);
  if(f==='A'){const s=e%2?-1:1;
    return mk('4','signo','Calcula <b>'+PF(-a,b,e).h+'</b>.',FR(s*A,Bd),
      [O(FR(-s*A,Bd),'signo','El signo sale de la base −'+a+'/'+b+' y del exponente: par → +, impar → −. Aquí el exponente es '+(e%2?'impar':'par')+'.'),
       O(FR(s*A,b),'soloNum','También hay que elevar el denominador: '+b+'<sup>'+e+'</sup> = '+Bd+'.')],
      'Exponente '+(e%2?'impar → −':'par → +')+'. '+a+'<sup>'+e+'</sup>/'+b+'<sup>'+e+'</sup> = '+A+'/'+Bd+'.',{k:'eq',e:'(-'+a+'/'+b+')^'+e})}
  return mk('4','signo','Calcula <b>−'+PF(a,b,e).h+'</b>.',FR(-A,Bd),
    [O(FR(A,Bd),'ignoraMenos','El − de fuera no está dentro del paréntesis: es el opuesto de todo el resultado, y queda negativo.'),
     O(FR(-A,b),'soloNum','También hay que elevar el denominador: '+b+'<sup>'+e+'</sup> = '+Bd+'.')],
    '−('+a+'/'+b+')<sup>'+e+'</sup> es el opuesto de '+A+'/'+Bd+': −'+A+'/'+Bd+'.',{k:'eq',e:'-('+a+'/'+b+')^'+e})});

reg('4','reglas',()=>{const [a,b]=pick(FP.filter(x=>x[0]>1)),mn=pick([[2,3],[3,2],[3,3],[2,4],[4,2],[3,4],[4,3]]),m=mn[0],n=mn[1];
  return mk('4','reglas','Escribe como una sola potencia: <b>'+PF(a,b,m).h+' · '+PF(a,b,n).h+'</b>.',PF(a,b,m+n),
    [O(PF(a,b,m*n),'multExp','Has multiplicado los exponentes. En un producto con la misma base se suman: '+m+' + '+n+'.'),
     O(PF(a*a,b*b,m+n),'multBases','No se multiplican las bases: la base '+a+'/'+b+' se queda y se suman los exponentes.')],
    'Misma base ('+a+'/'+b+'): se suman exponentes, '+m+' + '+n+' = '+(m+n)+'.',{k:'eq',e:'('+a+'/'+b+')^'+m+'*('+a+'/'+b+')^'+n})});

reg('4','neg',()=>{const [a,b]=pick(FP),e=pick([2,3]),A=Math.pow(a,e),Bd=Math.pow(b,e);
  return mk('4','neg','Calcula <b>'+PF(a,b,-e).h+'</b>.',FR(Bd,A),
    [O(FR(A,Bd),'noInv','Falta dar la vuelta a la fracción: el exponente negativo la invierte.'),
     O(FR(-A,Bd),'negativo','Un exponente negativo no hace negativo el resultado: invierte la fracción y el signo no cambia.')],
    'Se invierte la fracción y el exponente pasa a positivo: ('+b+'/'+a+')<sup>'+e+'</sup> = '+Bd+'/'+A+'.',{k:'eq',e:'('+a+'/'+b+')^'+ex(-e)})});

/* ===================================================================== 5.1 · Raíz cuadrada exacta (notación del libro: √49 = ±7) */
const RZ=x=>'√<span style="border-top:.08em solid currentColor;padding:0 .08em">'+x+'</span>';
const isq=n=>{if(n<0)return false;const r=Math.round(Math.sqrt(n));return r*r===n};
const NOEX={h:'no existe',p:'noexiste'};
const PM=n=>({h:'±'+n,p:'±'+n});
reg('5.1','cp',()=>{const n=rnd(4,12),k=pick([3,4,5,6,7,9]);
  return mk('5.1','cp','¿Cuál de estos números es un <b>cuadrado perfecto</b>?',V(n*n),
    [O(V(n*n+1),'casi',(n*n+1)+' está entre '+n+'² = '+(n*n)+' y '+(n+1)+'² = '+((n+1)*(n+1))+': no es el cuadrado de ningún entero.'),
     O(V(2*k),'doble',(2*k)+' es '+k+' · 2, no '+k+' · '+k+'. Un cuadrado perfecto es un número multiplicado por sí mismo.')],
    n*n+' = '+n+' · '+n+' = '+n+'².',{k:'rz',t:'cp'})});

reg('5.1','calc',()=>{const n=rnd(3,15),m=n*n,mi=m%2?cm(String(m/2)):String(m/2);
  return mk('5.1','calc','Calcula <b>'+RZ(m)+'</b>.',PM(n),
    [O({h:String(n),p:'+'+n},'soloPos','Falta la raíz negativa: (−'+n+')² también da '+m+'. Con la notación del libro se escribe ±'+n+'.'),
     O({h:'±'+mi,p:'±'+(m/2)},'mitad','La raíz no es la mitad: '+mi+' al cuadrado no da '+m+'. Busca el número que, al cuadrado, da '+m+'.')],
    n+'² = '+m+' y (−'+n+')² = '+m+': '+RZ(m)+' = ±'+n+'.',{k:'rz',t:'calc',m:m},{mismo:true})});

reg('5.1','signo',()=>{const n=rnd(2,10),m=n*n;
  if(Math.random()<.5)return mk('5.1','signo','Calcula <b>'+RZ('−'+m)+'</b>.',NOEX,
    [O({h:'−'+n,p:'-'+n},'dentro','El − está dentro de la raíz: (−'+n+')² = '+m+', no −'+m+'. Ningún número al cuadrado es negativo.'),
     O(PM(n),'ignora','No se puede quitar el − de dentro: ningún número al cuadrado da −'+m+'.')],
    'Ningún número al cuadrado es negativo: '+RZ('−'+m)+' no existe.',{k:'rz',t:'signo',m:-m},{mismo:true});
  return mk('5.1','signo','Calcula <b>−'+RZ(m)+'</b>.',{h:'−'+n,p:'-'+n},
    [O(NOEX,'fuera','El − está fuera de la raíz: primero '+RZ(m)+' (la positiva, '+n+') y después el signo.'),
     O({h:String(n),p:'+'+n},'ignoraMenos','Falta el − de delante: es el opuesto de la raíz positiva, '+n+'.')],
    'El − está fuera: '+RZ(m)+' → '+n+' y queda −'+n+'.',{k:'rz',t:'signoF',m:m},{mismo:true})});

/* ===================================================================== 5.2 · Raíz entera y resto */
const noCuad=(a,b)=>{let m;do{m=rnd(a,b)}while(isq(m));return m};
reg('5.2','entre',()=>{const m=noCuad(11,150),b=Math.floor(Math.sqrt(m));
  const par=(x,y)=>({h:PW(x,2).h+' &lt; '+m+' &lt; '+PW(y,2).h,p:x+'|'+y});
  return mk('5.2','entre','¿Entre qué dos cuadrados está <b>'+m+'</b>?',par(b,b+1),
    [O(par(b-1,b),'bajo',(b-1)+'² = '+((b-1)*(b-1))+' y '+b+'² = '+(b*b)+': los dos son menores que '+m+'.'),
     O(par(b+1,b+2),'alto',(b+1)+'² = '+((b+1)*(b+1))+' ya pasa de '+m+': hay que buscar un cuadrado que no pase.')],
    b+'² = '+(b*b)+' &lt; '+m+' &lt; '+((b+1)*(b+1))+' = '+(b+1)+'².',{k:'rz',t:'entre',m:m},{mismo:true})});

reg('5.2','resto',()=>{let m,b;do{m=noCuad(11,150);b=Math.floor(Math.sqrt(m))}while(m-b===m-b*b||b===(b+1)*(b+1)-m);
  const RR=(x,r)=>({h:x+', resto '+r,p:x+'|'+r});
  return mk('5.2','resto','Raíz entera y resto de <b>'+RZ(m)+'</b>.',RR(b,m-b*b),
    [O(RR(b+1,(b+1)*(b+1)-m),'arriba',(b+1)+'² = '+((b+1)*(b+1))+' pasa de '+m+'. La raíz entera es el mayor número cuyo cuadrado no pasa.'),
     O(RR(b,m-b),'restaRaiz','El resto es '+m+' − '+b+'² = '+m+' − '+(b*b)+', no '+m+' − '+b+'.')],
    b+'² = '+(b*b)+' &lt; '+m+' &lt; '+((b+1)*(b+1))+'; resto '+m+' − '+(b*b)+' = '+(m-b*b)+'.',{k:'rz',t:'resto',m:m},{mismo:true})});

/* ===================================================================== 5.3 · Aproximación por defecto (una cifra tras la coma) */
/* t = mayor entero con t² ≤ 100m → √m ≈ t/10 por defecto */
const def1=m=>{let t=Math.floor(Math.sqrt(100*m));while(t*t>100*m)t--;while((t+1)*(t+1)<=100*m)t++;return t};
const d1=t=>cm((t/10).toFixed(1));
reg('5.3','pordef',()=>{let m,t;do{m=noCuad(5,99);t=def1(m)}while(!((2*t+1)*(2*t+1)<=400*m)||t%10===9);
  const s=Math.sqrt(m),cal=cm(String(Math.floor(s*1000)/1000).padEnd(String(Math.floor(s)).length+4,'0'));
  return mk('5.3','pordef','La calculadora da <b>'+RZ(m)+' = '+cal+'…</b> ¿Cuál es la aproximación por defecto con una cifra tras la coma?',{h:d1(t),p:(t/10).toFixed(1)},
    [O({h:d1(t+1),p:((t+1)/10).toFixed(1)},'redondeo','Eso es redondear. Por defecto no se redondea: '+d1(t+1)+'² ya pasa de '+m+'.'),
     O(V(Math.floor(t/10)),'entera',Math.floor(t/10)+' es la raíz entera. Se pide una cifra más tras la coma.')],
    'Por defecto, sin redondear: '+d1(t)+'² ≤ '+m+' &lt; '+d1(t+1)+'².',{k:'rz',t:'pordef',m:m})});

reg('5.3','resto',()=>{let m,t;do{m=noCuad(5,99);t=def1(m)}while(t%10===0);
  const sq=t*t,r=100*m-sq,F2=x=>cm((x/100).toFixed(2));
  return mk('5.3','resto','Por defecto, <b>'+RZ(m)+' ≈ '+d1(t)+'</b>. ¿Cuál es el resto?',{h:F2(r),p:(r/100).toFixed(2)},
    [O({h:F2(sq),p:(sq/100).toFixed(2)},'cuadrado','Eso es '+d1(t)+'². El resto es lo que falta hasta '+m+': '+m+' − '+F2(sq)+'.'),
     O({h:cm(((10*m-t)/10).toFixed(1)),p:((10*m-t)/10).toFixed(1)},'sinCuadrado','Has restado '+d1(t)+' sin elevarlo. Resto = radicando − raíz², es decir, '+m+' − '+d1(t)+'².')],
    'Resto = '+m+' − '+d1(t)+'² = '+m+' − '+F2(sq)+' = '+F2(r)+'.',{k:'rz',t:'restoDec',m:m,r:d1(t)})});

/* ===================================================================== 6 · Raíz cuadrada de una fracción (solo exactas) */
const gcd=(a,b)=>b?gcd(b,a%b):a;
const parFr=()=>{let a,b;do{a=rnd(1,11);b=rnd(2,12)}while(gcd(a,b)!==1||a===b);return[a,b]};
reg('6','calc',()=>{const [a,b]=parFr(),A=a*a,Bd=b*b;
  return mk('6','calc','Calcula <b>'+RZ(fh(A,Bd))+'</b>.',{h:'±'+fh(a,b),p:'±'+a+'/'+b},
    [O({h:'±'+fh(a,Bd),p:'±'+a+'/'+Bd},'soloNum','También hay que hacer la raíz del denominador: '+RZ(Bd)+' = '+b+'.'),
     O({h:'±'+fh(A,b),p:'±'+A+'/'+b},'soloDen','También hay que hacer la raíz del numerador: '+RZ(A)+' = '+a+'.')],
    RZ(A)+' = '+a+' y '+RZ(Bd)+' = '+b+': ±'+a+'/'+b+'.',{k:'rz',t:'frac',n:A,d:Bd},{mismo:true})});

reg('6','exacta',()=>{const [a,b]=parFr(),A=a*a,Bd=b*b;let c=Bd+1;while(isq(c))c++;
  return mk('6','exacta','¿Qué fracción tiene <b>raíz cuadrada exacta</b>?',{h:fh(A,Bd),p:A+'/'+Bd},
    [O({h:fh(A,c),p:A+'/'+c},'unaSola',A+' es cuadrado perfecto, pero '+c+' no: deben serlo el numerador y el denominador.'),
     O(FR(-A,Bd),'negativa','Una fracción negativa no tiene raíz cuadrada: ningún número al cuadrado es negativo.')],
    A+' = '+a+'² y '+Bd+' = '+b+'²: '+RZ(fh(A,Bd))+' = ±'+a+'/'+b+'.',{k:'rz',t:'exacta'},{mismo:true})});

/* ===================================================================== 7.1 · Operaciones combinadas (orden con potencias y raíz positiva) */
reg('7.1','orden',()=>{const c=pick([2,3,4]),b=pick([2,3,4,5]),a=rnd(2,20),par=Math.random()<.4;
  if(!par)return mk('7.1','orden','¿Qué se hace <b>primero</b> en <b>'+a+' + '+b+' · '+PW(c,2).h+'</b>?',{h:'la potencia '+PW(c,2).h,p:'pot'},
    [O({h:'el producto '+b+' · '+c,p:'prod'},'prodAntes','Las potencias van antes que el producto: primero '+c+'² = '+(c*c)+'.'),
     O({h:'la suma '+a+' + '+b,p:'suma'},'sumaAntes','La suma se deja para el final: va después de potencias y productos.')],
    'Orden: potencias, luego productos y divisiones, y al final sumas y restas. Primero '+c+'² = '+(c*c)+'.',{k:'ord'},{mismo:true});
  return mk('7.1','orden','¿Qué se hace <b>primero</b> en <b>('+a+' + '+b+') · '+PW(c,2).h+'</b>?',{h:'el paréntesis ('+a+' + '+b+')',p:'par'},
    [O({h:'la potencia '+PW(c,2).h,p:'pot'},'potAntes','Lo que hay dentro del paréntesis se hace antes que las potencias de fuera.'),
     O({h:'el producto',p:'prod'},'prodAntes','El producto va después: primero el paréntesis y después la potencia.')],
    'Paréntesis primero: '+a+' + '+b+' = '+(a+b)+'. Después '+c+'² y por último el producto.',{k:'ord'},{mismo:true})});

reg('7.1','ent',()=>{const c=pick([2,3,4]),b=pick([2,3,5]),a=rnd(15,60),d=rnd(1,9),r=a-b*c*c+d,w1=(a-b)*c*c+d,w2=a-(b*c)*(b*c)+d;
  return mk('7.1','ent','Calcula <b>'+a+' − '+b+' · '+PW(c,2).h+' + '+d+'</b>.',V(r),
    [O(V(w1),'restaAntes','Has restado '+a+' − '+b+' antes de multiplicar. El producto va antes que la resta, y la potencia antes que el producto.'),
     O(V(w2),'prodAntesPot','Has multiplicado '+b+' · '+c+' antes de elevar. La potencia solo afecta a '+c+', no al producto.')],
    c+'² = '+(c*c)+'; '+b+' · '+(c*c)+' = '+(b*c*c)+'; '+a+' − '+(b*c*c)+' + '+d+' = '+sg(r)+'.',{k:'eq',e:a+'-'+b+'*'+c+'^2+'+d,d:[(a-b)+'*'+c+'^2+'+d,a+'-('+b+'*'+c+')^2+'+d]})});

reg('7.1','raiz',()=>{const n=rnd(3,9),m=n*n,b=pick([2,3,4]),c=pick([3,4,5]),a=rnd(10,40),r=a-b*n+c*c,w1=(a-b)*n+c*c,w2=a-b*n+2*c;
  return mk('7.1','raiz','Calcula <b>'+a+' − '+b+' · '+RZ(m)+' + '+PW(c,2).h+'</b> (raíz positiva).',V(r),
    [O(V(w1),'restaAntes','Has restado '+a+' − '+b+' antes de multiplicar. El producto va antes que la resta.'),
     O(V(w2),'potMult','Has calculado '+c+'² como 2 · '+c+'. Elevar al cuadrado es '+c+' · '+c+' = '+(c*c)+'.')],
    RZ(m)+' = '+n+' y '+c+'² = '+(c*c)+'; '+b+' · '+n+' = '+(b*n)+'; '+a+' − '+(b*n)+' + '+(c*c)+' = '+sg(r)+'.',{k:'eq',e:a+'-'+b+'*sqrt('+m+')+'+c+'^2',d:[(a-b)+'*sqrt('+m+')+'+c+'^2',a+'-'+b+'*sqrt('+m+')+2*'+c]})});

const frR=(n,d)=>{const g=gcd(Math.abs(n),d)||1;return[n/g,d/g]};
reg('7.1','frac',()=>{let a,b,m;do{a=rnd(1,3);b=rnd(2,5);m=rnd(2,5)}while(a>=b||gcd(a,b)!==1||a*m===b||m===b);
  const c=frR(a*m-b,b*m),w1=frR(a*m+b,b*m),w2=frR(m-1,m);if(c[1]===1||w1[1]===1||w2[1]===1)return null;
  return mk('7.1','frac','Calcula <b>'+PF(a,b,2).h+' · '+RZ(fh(b*b,a*a))+' − '+fh(1,m)+'</b> (raíz positiva).',FR(c[0],c[1]),
    [O(FR(w1[0],w1[1]),'signo','Has sumado en vez de restar: la resta va al final y se mantiene.'),
     O(FR(w2[0],w2[1]),'raizPotencia','Has hecho la raíz como si fuera elevar al cuadrado: el producto da 1, pero la raíz lo deja en '+a+'/'+b+'.')],
    '('+a+'/'+b+')² · '+b+'/'+a+' = '+a+'/'+b+'; luego '+a+'/'+b+' − 1/'+m+' = '+c[0]+'/'+c[1]+'.',{k:'eq',e:'('+a+'/'+b+')^2*sqrt('+(b*b)+'/'+(a*a)+')-1/'+m,d:[a+'/'+b+'+1/'+m,'1-1/'+m]})});

/* ===================================================================== 7.2 · Problemas con potencias y raíces */
const FAC={2:'se duplica',3:'se triplica',4:'se cuadruplica',5:'se quintuplica'},COSA=['bacterias','algas','hongos'];
reg('7.2','plan',()=>{const fn=pick([[2,3],[2,5],[3,4],[3,5],[4,3],[4,5],[5,3],[5,4]]),f=fn[0],n=fn[1],s=pick([100,200,500]);
  return mk('7.2','plan','Una población de '+pick(COSA)+' '+FAC[f]+' cada día. Hoy hay <b>'+s+'</b>. ¿Qué operación da la población dentro de <b>'+n+' días</b>?',{h:s+' · '+PW(f,n).h,p:s+'*'+f+'^'+n},
    [O({h:s+' · '+PW(n,f).h,p:s+'*'+n+'^'+f},'baseExp','Has cambiado base y exponente. Se repite el factor '+f+' (base), tantas veces como días ('+n+').'),
     O({h:B('('+s+' · '+f+')')+E(n),p:'('+s+'*'+f+')^'+n},'elevaTodo','El exponente afecta solo al factor que se repite ('+f+'), no a la cantidad inicial ('+s+').')],
    'Se repite ×'+f+', '+n+' veces: '+s+' · '+f+'<sup>'+n+'</sup>.',{k:'eq',e:s+'*'+f+'^'+n,d:[s+'*'+n+'^'+f,'('+s+'*'+f+')^'+n]})});

reg('7.2','calc',()=>{const fn=pick([[2,3],[3,4],[4,3]]),f=fn[0],n=fn[1],s=pick([10,100,200]),r=s*Math.pow(f,n);
  return mk('7.2','calc','Una población de '+pick(COSA)+' '+FAC[f]+' cada día. Hoy hay <b>'+s+'</b>. ¿Cuántas habrá dentro de <b>'+n+' días</b>?',V(r),
    [O(V(s*f*n),'multDias','Has multiplicado por '+f+' y por '+n+'. Hay que multiplicar por '+f+' una vez cada día: '+f+'<sup>'+n+'</sup>.'),
     O(V(s*Math.pow(n,f)),'baseExp','Has cambiado base y exponente: el factor que se repite es '+f+', '+n+' veces.')],
    f+'<sup>'+n+'</sup> = '+Math.pow(f,n)+'; '+s+' · '+Math.pow(f,n)+' = '+nf(r)+'.',{k:'eq',e:s+'*'+f+'^'+n,d:[s+'*'+f+'*'+n,s+'*'+n+'^'+f]})});

reg('7.2','lado',()=>{const k=rnd(6,15),A=k*k;
  return mk('7.2','lado','Un huerto cuadrado tiene <b>'+nf(A)+' m²</b> de área. ¿Cuántos metros de valla rodean todo el borde?',{h:4*k+' m',p:String(4*k)},
    [O({h:k+' m',p:String(k)},'soloLado','Esa es la medida de un lado ('+RZ(A)+' = '+k+'). La valla rodea los cuatro lados.'),
     O({h:2*k+' m',p:String(2*k)},'dosLados','Un cuadrado tiene cuatro lados, no dos: perímetro = 4 · '+k+'.')],
    'Lado = '+RZ(A)+' = '+k+' m. Perímetro = 4 · '+k+' = '+4*k+' m.',{k:'eq',e:'4*sqrt('+A+')',d:['sqrt('+A+')','2*sqrt('+A+')']})});

reg('7.2','periodos',()=>{const p=pick([15,20,30]),t=pick([2,3,4,5]),n=t*60/p;
  return mk('7.2','periodos','Una bacteria se duplica cada <b>'+p+' min</b>. ¿Cuántos periodos de duplicación hay en <b>'+t+' horas</b>?',V(n),
    [O(V(t),'cuentaHoras','Has contado horas. Hay que contar periodos de '+p+' min: '+t+' h = '+(t*60)+' min.'),
     O(V(t*60),'minutos','Eso son los minutos. Hay que dividirlos entre la duración del periodo ('+p+' min).')],
    t+' h = '+(t*60)+' min; '+(t*60)+' : '+p+' = '+n+' periodos.',{k:'eq',e:t+'*60/'+p,d:[String(t),t+'*60']})});

/* ================= registro ================= */
/* Epígrafes reales de la app (campo ep de las pantallas de b1, b2, b4, b4x, b3), en orden, sin '-' y sin R*. */
const EPS=['1','2','3.1','3.2','3.3','3.4','3.5','4','5.1','5.2','5.3','6','7.1','7.2'];
const ETQ={'1':'potencias de enteros','2':'notación científica','3.1':'producto, misma base','3.2':'cociente y exponentes 0 y 1','3.3':'potencia de una potencia','3.4':'producto y cociente','3.5':'exponente negativo','4':'potencias de fracciones','5.1':'raíz exacta','5.2':'raíz entera y resto','5.3':'aproximación por defecto','6':'raíz de una fracción','7.1':'operaciones combinadas','7.2':'problemas con potencias y raíces'};
/* Clase de tiempo por tipo (rec = reconocer · c1 = cálculo de 1 paso · c2 = 2 o más pasos). Lo no listado es c1. */
const TCLS={'1|prod':'rec','1|negativa':'rec','2|esnc':'rec','3.1|rec':'rec','3.2|cero1':'rec','3.3|pot':'rec','3.4|rec':'rec','3.5|pot10':'rec','4|rec':'rec',
  '3.5|negBase':'c2','3.5|prodNeg':'c2','4|neg':'c2','5.1|cp':'rec','5.2|entre':'rec','5.3|pordef':'rec','6|exacta':'rec','5.2|resto':'c2','5.3|resto':'c2','7.1|orden':'rec','7.2|plan':'rec','7.1|ent':'c2','7.1|raiz':'c2','7.1|frac':'c2','7.2|calc':'c2','7.2|lado':'c2'};

const API={EPS:EPS,ETQ:ETQ,GEN:GEN,TCLS:TCLS,pick:pick,shuf:shuf};
root.RPREG=Object.assign(root.RPREG||{},API);
if(typeof module!=='undefined'&&module.exports)module.exports=Object.assign({ev:ev,val:val,mk:mk},API);
})(typeof window!=='undefined'?window:globalThis);
