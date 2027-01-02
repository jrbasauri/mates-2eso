/* Banco de RP de inicio · UD6 Matemáticas «Sistemas de ecuaciones» (2.º ESO). Se carga después de banco.js y antes de rp_motor.js.
   Formato de ítem: {ep, tp, q, o:[{h,p,c,w,ok}×3], pasos, k}
     h = html mostrado · p = texto plano · c = código del error · w = por qué está mal · «Regla» es TEO y ✔ es pasos. */
(function(root){
'use strict';
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[rnd(0,a.length-1)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(0,i),t=a[i];a[i]=a[j];a[j]=t}return a};
const nz=(a,b)=>{let v;do{v=rnd(a,b)}while(!v);return v};
const s=n=>String(n).replace('-','−');
/* suma de términos [coeficiente, letra] */
const e=(...ts)=>{let o='';ts.forEach(([c,l])=>{if(c)o+=(c>0?' + ':' − ')+(Math.abs(c)===1&&l?'':Math.abs(c))+l});return!o?'0':o.startsWith(' + ')?o.slice(3):'−'+o.slice(3)};
const P_=(a,b)=>'x = '+s(a)+', y = '+s(b);
const xy=(a,b,c)=>e([a,'x'],[b,'y'])+' = '+s(c);
/* «[ec1; ec2]» dentro de un texto se dibuja como sistema */
const dib=t=>String(t).replace(/\[([^\];]+);\s*([^\]]+)\]/g,(z,a,b)=>window.U6&&U6.sis?U6.sis(a.trim(),b.trim()):z);
/* [a, b, c] de una ecuación lineal escrita, para no sacar ningún sistema reservado */
const coef=t=>{const r=[0,0,0];t.split('=').forEach((lado,k)=>{(lado.replace(/−/g,'-').replace(/\s/g,'').match(/[+-]?\d*[xy]?/g)||[]).forEach(z=>{if(!z||z==='+'||z==='-')return;
  const v=/[xy]$/.test(z)?z.slice(-1):'',n=v?z.slice(0,-1):z,c=(n===''||n==='+'?1:n==='-'?-1:+n)*(k?-1:1);if(v==='x')r[0]+=c;else if(v==='y')r[1]+=c;else r[2]-=c})});return r};
const vetado=t=>{const B=window.UD6BANCO,z=String(t).match(/\[[^\]]*;[^\]]*\]/g);return!!(B&&z&&z.some(q=>{const p=q.slice(1,-1).split(';');return B.reservado(coef(p[0]),coef(p[1]))}))};

if(typeof document!=='undefined'&&document.head){const st=document.createElement('style');
  st.textContent='@media (max-width:600px){.rp-ov .rp-os{grid-template-columns:minmax(0,1fr)}.rp-ov .rp-oh .tx{font-size:1.6em}}.rp-ov .u6-sis{font-size:1em}';document.head.appendChild(st)}

const GEN={};
const fuera=(root.UDH&&root.UDH.fuera)||(()=>false);
/* f() → [enunciado, correcta, por qué, [[opción, código, por qué no]×2]] o null (se saca otra) */
const reg=(ep,tp,f)=>{if(!fuera(ep))(GEN[ep]=GEN[ep]||[]).push({tp,f:()=>{const d=f();return d?mk(ep,tp,d[0],d[1],d[2],d[3]):null}})};
function mk(ep,tp,q,ok,pq,ds){
  const O=[[ok,'ok','']].concat(ds);
  for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)if(String(O[i][0])===String(O[j][0]))return null;
  if([q].concat(O.map(o=>o[0])).some(vetado))return null;
  return{ep,tp,q:dib(q),o:shuf(O.map((o,i)=>({p:String(o[0]),h:dib(o[0]),c:o[1],w:o[2],ok:i===0}))),pasos:pq,k:{k:'txt'}}}

/* ---------- 1.1 y 1.2 ---------- */
reg('1.1','solución',()=>{const a=rnd(2,5),b=rnd(1,4),u=rnd(1,5);let v=nz(-4,5);if(u===v)v=-v;const c=a*u+b*v;if(a===b)return null;
  return['¿Qué pareja cumple '+xy(a,b,c)+'?',P_(u,v),a+' · '+u+(v>0?' + ':' − ')+b*Math.abs(v)+' = '+s(c)+'. Los dos miembros valen lo mismo.',
    [[P_(v,u),'S2','Los números están cambiados de letra.'],[P_(u,v+1),'txt','La x está bien, pero con esa y sale '+s(c+b)+'.']]]});
reg('1.1','cuántas',()=>['¿Cuántas soluciones tiene '+xy(rnd(2,6),rnd(2,6),rnd(5,30))+'?','Infinitas','Por cada x que elijas sale una y. Cada pareja es una solución.',
  [['Una','S11','Prueba con x = 0 y con x = 1: salen dos parejas distintas.'],['Dos: la x y la y','S11','x e y juntas forman una sola solución. Y hay muchas más parejas.']]]);
reg('1.1','la otra letra',()=>{const a=rnd(2,6),u=rnd(1,6),v=nz(-6,9),c=a*u+v;
  return['En '+a+'x + y = '+s(c)+', si x = '+u+', ¿cuánto vale y?',s(v),a+' · '+u+' = '+a*u+'. Y '+s(c)+' − '+a*u+' = '+s(v)+'.',
    [[s(c+a*u),'S5','Has sumado '+a*u+'. Hay que restarlo.'],[s(c-a-u),'txt',a+'x es '+a+' por '+u+', no '+a+' más '+u+'.']]]});
reg('1.2','punto',()=>{const m=nz(-3,4),n=nz(-5,6),u=rnd(-2,4),v=m*u+n;if(m*v+n===u)return null;
  return['¿Por qué punto pasa la recta y = '+e([m,'x'],[n,''])+'?','('+s(u)+', '+s(v)+')','Con x = '+s(u)+' sale y = '+s(v)+'. Primero se escribe la x.',
    [['('+s(v)+', '+s(u)+')','S2','Está al revés: primero va la x.'],['('+s(u)+', '+s(v+1)+')','txt','Con x = '+s(u)+' sale '+s(v)+', no '+s(v+1)+'.']]]});
reg('1.2','negativo',()=>{const m=rnd(2,5),n=rnd(1,9),u=rnd(1,4),t=pick([1,-1]),v=t<0?n+m*u:-m*u+n,q=t<0?n+' − '+m+'x':m+'x + '+n;
  return['En y = '+q+', si x = −'+u+', ¿cuánto vale y?',s(v),t<0?'−'+m+' · (−'+u+') = '+m*u+'. Y '+n+' + '+m*u+' = '+s(v)+'.':m+' · (−'+u+') = −'+m*u+'. Y −'+m*u+' + '+n+' = '+s(v)+'.',
    [[s(t<0?n-m*u:m*u+n),'txt','Falta el signo de −'+u+': ponlo entre paréntesis.'],[s(-v),'txt','Tiene el signo cambiado. Repite la cuenta línea a línea.']]]});
reg('1.2','alineados',()=>['Dibujas cuatro soluciones de una ecuación lineal. ¿Cómo quedan los puntos?','En línea recta','Cada vez que x sube 1, y cambia siempre lo mismo.',
  [['En una curva','txt','Eso pasa si hay un cuadrado, como en y = x². Aquí no lo hay.'],['Sin ningún orden','txt','Si uno se sale de la fila, hay una cuenta mal.']]]);
/* ---------- 2.1 ---------- */
reg('2.1','solución',()=>{const u=rnd(1,6),v=nz(-4,5),a=rnd(2,4),b=pick([1,-1]),d=b===1?-1:1;
  const sol=(p,q)=>p+d*q===u+d*v&&a*p+b*q===a*u+b*v;if(sol(v,u)||sol(u+1,v-d))return null;
  return['¿Cuál es la solución de ['+xy(1,d,u+d*v)+'; '+xy(a,b,a*u+b*v)+']?',P_(u,v),'Cumple la primera y también la segunda.',
    [[P_(u+1,v-d),'S1','Cumple la primera, pero falla la segunda.'],[P_(v,u),'S2','Los números están cambiados de letra.']]]});
reg('2.1','qué es',()=>['¿Qué es la solución de un sistema?','La pareja que cumple las dos ecuaciones','Tiene que cumplir las dos a la vez, con la misma x y la misma y.',
  [['La pareja que cumple la primera','S1','Falta comprobar la segunda.'],['Un número para cada ecuación','S2','Es un número para cada letra, y los dos sirven en las dos ecuaciones.']]]);
reg('2.1','comprobar',()=>{const u=rnd(1,5),v=rnd(1,5),a=rnd(2,4),k=nz(-3,3);
  return['¿Es x = '+u+', y = '+v+' solución de ['+xy(1,1,u+v)+'; '+xy(a,-1,a*u-v+k)+']?','No: falla la segunda',u+' + '+v+' = '+(u+v)+', bien. Pero '+a+' · '+u+' − '+v+' = '+s(a*u-v)+', y no '+s(a*u-v+k)+'.',
    [['Sí: cumple la primera','S1','Cumplir una no basta.'],['No: falla la primera','txt',u+' + '+v+' = '+(u+v)+': esa se cumple.']]]});
/* ---------- 3.1 y 3.2 ---------- */
reg('3.1','columna',()=>{const X=rnd(1,3),m=rnd(1,2),k=-rnd(1,2),Y=rnd(3,7),f=p=>[0,1,2,3,4].map(i=>s(Y+p*(i-X))).join(', ');
  return['Tabla. x: 0, 1, 2, 3, 4. Primera: '+f(m)+'. Segunda: '+f(k)+'. ¿Solución?',P_(X,Y),'En la columna x = '+X+', las dos filas dan '+s(Y)+'.',
    [[P_(Y,X),'S2','La x está en la cabecera de la tabla; la y, dentro.'],['No tiene','txt','Mira la columna x = '+X+': coinciden.']]]});
reg('3.1','primer paso',()=>['Vas a resolver un sistema con tablas. ¿Qué haces primero?','Despejar la misma letra en las dos','Así las dos tablas usan las mismas x y se pueden comparar.',
  [['Despejar x en una e y en la otra','txt','No podrías comparar columna con columna.'],['Dar a x valores distintos en cada tabla','txt','Con x distintas no podrías comparar las columnas.']]]);
reg('3.1','cruce',()=>{const u=rnd(-3,5),v=nz(-3,5);return['Dos rectas se cruzan en ('+s(u)+', '+s(v)+'). ¿Cuál es la solución del sistema?',P_(u,v),'El punto del cruce cumple las dos ecuaciones. Primero va la x.',
  [[P_(v,u),'S2','En un punto, el primer número es la x.'],['Hay dos soluciones','S3','Los dos números forman una sola solución.']]]});
const clase=inf=>{const a=rnd(1,4),b=nz(-4,4),k=rnd(2,3),c=nz(-6,9),d=k*c+(inf?0:nz(-5,5));return{k,c,d,q:'['+xy(a,b,c)+'; '+xy(k*a,k*b,d)+']'}};
reg('3.2','ninguna',()=>{const z=clase(false);return['¿Cuántas soluciones tiene '+z.q+'?','Ninguna','La primera por '+z.k+' da '+s(z.k*z.c)+' a la derecha, y la segunda dice '+s(z.d)+'. No puede valer las dos cosas.',
  [['Una','txt','El primer miembro de la segunda es el de la primera por '+z.k+': las rectas son paralelas.'],['Infinitas','S13','Harían falta los mismos números a la derecha: '+s(z.k*z.c)+' y '+s(z.d)+' no lo son.']]]});
reg('3.2','infinitas',()=>{const z=clase(true);return['¿Cuántas soluciones tiene '+z.q+'?','Infinitas','La segunda es la primera multiplicada por '+z.k+': dicen lo mismo.',
  [['Ninguna','S13','No se contradicen: es la misma recta dos veces.'],['Una','txt','Para tener una hacen falta dos rectas que se crucen.']]]});
reg('3.2','paralelas',()=>['Dibujas las dos ecuaciones de un sistema y salen dos rectas paralelas. ¿Cuántas soluciones tiene?','Ninguna','No se cruzan: ningún punto está en las dos.',
  [['Una','S12','Tendrían que cruzarse en un punto.'],['Infinitas','S13','Eso pasa si las dos ecuaciones dan la misma recta.']]]);
/* ---------- 4.1 a 4.4 ---------- */
reg('4.1','despejar',()=>{let b=nz(-6,6);const c=nz(-9,9);if(Math.abs(b)===1)b*=2;
  return['De '+xy(1,b,c)+', ¿cuánto vale x?','x = '+e([c,''],[-b,'y']),s(b)+'y cambia de signo al quitarlo del primer miembro.',
    [['x = '+e([c,''],[b,'y']),'S5',s(b)+'y ha cambiado de sitio sin cambiar de signo.'],['x = '+e([-c,''],[-b,'y']),'S5','El '+s(c)+' ya estaba a la derecha: no cambia.']]]});
reg('4.1','paréntesis',()=>{const n=rnd(1,6),b=rnd(2,4),a=rnd(2,5),c=rnd(1,30);
  return['¿Qué queda al sustituir en [x = '+n+' + '+b+'y; '+xy(a,1,c)+']?',a+'('+n+' + '+b+'y) + y = '+c,'El '+a+' multiplica a todo lo que vale x. Por eso va entre paréntesis.',
    [[a*n+' + '+b+'y + y = '+c,'S4','El '+a+' solo ha multiplicado al '+n+'.'],[n+' + '+b+'y + y = '+c,'S4','Ha desaparecido el '+a+' que llevaba la x.']]]});
reg('4.1','no he acabado',()=>{const n=rnd(1,6),b=rnd(2,4),v=rnd(1,5),u=n+b*v;
  return['Sabes que x = '+n+' + '+b+'y, y te ha salido y = '+v+'. ¿Cuál es la solución?',P_(u,v),'x = '+n+' + '+b+' · '+v+' = '+u+'. Son dos números, uno por letra.',
    [['y = '+v,'S3','Falta la x: la solución es una pareja.'],[P_((n+b)*v,v),'txt','Primero se multiplica '+b+' · '+v+', y después se suma '+n+'.']]]});
reg('4.2','igualar',()=>{const a=rnd(2,6),b=rnd(1,9),c=rnd(2,6),d=rnd(1,12),x=(d-b)/(a+c);if(Math.abs((a-c)*x+b+d)<1e-9||Math.abs((a-c)*x+b+d)===0)return null;
  return['¿Qué escribes para resolver [y = '+a+'x + '+b+'; y = '+d+' − '+c+'x]?',a+'x + '+b+' = '+d+' − '+c+'x','Las dos expresiones valen y: son iguales entre sí.',
    [[a+'x + '+b+' + '+d+' − '+c+'x = 0','txt','Se igualan, no se suman.'],[a+'x + '+b+' = '+c+'x − '+d,'S5','Has cambiado los signos de la segunda. Se copia como está.']]]});
reg('4.2','misma letra',()=>['¿Qué hay que despejar para usar igualación?','La misma letra en las dos ecuaciones','Solo se pueden igualar dos expresiones que valgan lo mismo.',
  [['La x en una y la y en la otra','txt','Nadie ha dicho que x e y valgan lo mismo.'],['Una letra en una sola ecuación','txt','Eso es sustitución.']]]);
reg('4.2','denominador',()=>{const k=rnd(2,5),n=rnd(1,9),d=rnd(2,9);
  return['(y + '+n+')/'+k+' = '+d+' − y, multiplicada por '+k+'. ¿Qué queda?','y + '+n+' = '+k*d+' − '+k+'y','El '+k+' multiplica a los dos miembros enteros.',
    [['y + '+n+' = '+k*d+' − y','S18','Falta multiplicar la y del segundo miembro.'],['y + '+n+' = '+d+' − y','S18','El segundo miembro también se multiplica por '+k+'.']]]});
reg('4.3','sumar o restar',()=>{const a=rnd(2,7),b=rnd(2,7),d=rnd(2,7),c=rnd(1,20),f=rnd(1,20),op=pick([1,-1]);if(a===d)return null;
  return['¿Qué haces para que se vaya la y en ['+xy(a,b,c)+'; '+xy(d,op>0?-b:b,f)+']?',op>0?'Sumar':'Restar',op>0?'+'+b+'y y −'+b+'y son opuestos: al sumar se van.':b+'y está igual en las dos: al restar se va.',
    [[op>0?'Restar':'Sumar','S9','Quedaría '+2*b+'y: la letra sigue ahí.'],['Multiplicar por 2','txt','No hace falta: los números de la y ya son '+(op>0?'opuestos':'iguales')+'.']]]});
reg('4.3','multiplicar',()=>{const a=rnd(2,5),b=nz(-5,5),c=nz(-9,9),k=rnd(2,4);
  return[xy(a,b,c)+', multiplicada por '+k+'. ¿Qué queda?',xy(k*a,k*b,k*c),'Se multiplican los tres términos por '+k+'.',
    [[xy(k*a,k*b,c),'S7','Falta multiplicar el '+s(c)+'.'],[xy(k*a,b,k*c),'txt','Falta multiplicar el término con y.']]]});
reg('4.3','restar',()=>{const a=rnd(2,6),b=rnd(2,7),d=rnd(2,6),u=rnd(1,4),v=rnd(1,4),c=a*u+b*v,f=a*u-d*v;if(!f)return null;
  return['Primera menos segunda, en ['+xy(a,b,c)+'; '+xy(a,-d,f)+']. ¿Qué queda?',(b+d)+'y = '+s(c-f),b+'y − (−'+d+'y) = '+(b+d)+'y, y '+c+' − '+(f<0?'(−'+-f+')':f)+' = '+s(c-f)+'.',
    [[(b!==d?e([b-d,'y']):'0')+' = '+s(c-f),'S8','Menos −'+d+'y es más '+d+'y.'],[(b+d)+'y = '+s(c+f),'S8','A la derecha también se resta.']]]});
reg('4.4','qué método',()=>{const t=rnd(0,2),a=rnd(2,6),b=rnd(2,6),c=rnd(2,6),n=rnd(1,9),m=rnd(5,30);if(a===c||(a===b&&t===0))return null;
  const[q,ok,pq]=[['[y = '+a+'x + '+n+'; '+xy(b,c,m)+']','Sustitución','La y ya está despejada en una ecuación.'],['[y = '+a+'x + '+n+'; y = '+m+' − '+c+'x]','Igualación','La y está despejada en las dos.'],['['+xy(a,b,m)+'; '+xy(c,-b,n)+']','Reducción','+'+b+'y y −'+b+'y se van al sumar.']][t];
  const w={'Sustitución':'También llega, pero aquí hay un camino con menos pasos.','Igualación':'También llega, pero antes habría que despejar.','Reducción':'También llega, pero antes habría que ordenar las ecuaciones.'};
  if(t===1){delete w['Sustitución'];w.Tablas='Hay que hacer más cuentas y la solución puede no salir en la tabla.'}
  return['¿Qué método es más corto en '+q+'?',ok,pq,Object.keys(w).filter(k=>k!==ok).map(k=>[k,'txt',w[k]])]});
reg('4.4','ordenar',()=>{const a=rnd(3,8),b=rnd(1,9),c=rnd(1,2),cx=(c>1?c:'')+'x';
  return[a+'x − '+b+' = '+cx+' − y. ¿Cómo queda ordenada?',e([a-c,'x'],[1,'y'])+' = '+b,'Las letras, a la izquierda; los números, a la derecha. Lo que cambia de miembro, cambia de signo.',
    [[e([a+c,'x'],[-1,'y'])+' = '+b,'S5','Las letras han cambiado de miembro sin cambiar de signo.'],[e([a-c,'x'],[1,'y'])+' = −'+b,'S5','El −'+b+', al pasar a la derecha, es +'+b+'.']]]});
reg('4.4','misma solución',()=>['Resuelves un sistema por sustitución y tu pareja, por reducción. ¿Qué pasa si está bien?','Sale la misma solución','La solución es del sistema, no del método.',
  [['Puede salir otra solución','txt','Si salen distintas, alguien se ha equivocado: comprobad las dos.'],['Solo vale uno de los métodos','txt','Los tres sirven siempre; cambia el trabajo.']]]);
/* ---------- 5.1 ---------- */
reg('5.1','dos ecuaciones',()=>{const n=rnd(6,20),p=rnd(2,5),q=rnd(6,9),u=rnd(1,n-1),t=p*u+q*(n-u),sis=(a,b,c,d)=>'[x + y = '+a+'; '+b+'x + '+c+'y = '+d+']';
  return[n+' entradas: x de '+p+' € e y de '+q+' €. Cuestan '+t+' €. ¿Qué sistema es?',sis(n,p,q,t),'Una ecuación cuenta entradas y la otra, euros.',
    [[sis(t,p,q,n),'S16','Las entradas son '+n+' y los euros, '+t+': están cambiados.'],[sis(n,q,p,t),'txt','x es el número de entradas de '+p+' €: el '+p+' va con la x.']]]});
reg('5.1','relación',()=>{const[k,w]=pick([[2,'el doble'],[3,'el triple'],[4,'el cuádruple']]),[a,b]=pick([['Una mesa','una silla'],['Un balón','una red'],['Un abrigo','una bufanda']]);
  return[a+' cuesta '+w+' que '+b+'. x, precio de lo primero; y, de lo segundo. ¿Qué ecuación es?','x = '+k+'y','Prueba: si lo segundo cuesta 10 €, lo primero cuesta '+10*k+' €.',
    [[k+'x = y','S14','Así sería más caro lo segundo.'],['x = y + '+k,'txt','Eso es '+k+' € más, no '+w+'.']]]});
reg('5.1','sentido',()=>{if(rnd(0,1)){const v=rnd(2,8);return['x es el número de cajas grandes. Sale x = '+v+',5. ¿Qué concluyes?','Que algún dato no puede ser','No hay media caja: con esos datos, el problema no tiene solución.',
    [['Que hay '+v+' cajas','txt','No se redondea: las cuentas del enunciado no saldrían.'],['Que hay '+(v+1)+' cajas','txt','No se redondea: las cuentas del enunciado no saldrían.']]]}
  const v=rnd(1,9);return['x son los metros de un buzo respecto al nivel del mar. Sale x = −'+v+'. ¿Qué concluyes?','Que está a '+v+' m de profundidad','Bajo el nivel del mar, la altura es negativa. Tiene sentido.',
    [['Que está mal resuelto','S19','Un negativo no siempre es un error: mira qué mide.'],['Que está a '+v+' m de altura','txt','El signo menos indica que está por debajo.']]]});

/* ================= registro ================= */
const EPS=['1.1','1.2','2.1','3.1','3.2','4.1','4.2','4.3','4.4','5.1'].filter(ep=>!fuera(ep));
const ETQ={'1.1':'ecuaciones con dos incógnitas','1.2':'tabla y dibujo','2.1':'sistemas','3.1':'tablas','3.2':'cuántas soluciones','4.1':'sustitución','4.2':'igualación','4.3':'reducción','4.4':'elegir método','5.1':'problemas'};
const TCLS={'1.1|cuántas':'rec','1.1|la otra letra':'c2','1.2|alineados':'rec','2.1|qué es':'rec','2.1|comprobar':'c2','3.1|primer paso':'rec','3.2|paralelas':'rec','4.1|despejar':'c2','4.2|misma letra':'rec','4.3|multiplicar':'c2','4.3|restar':'c2','4.4|misma solución':'rec','4.4|qué método':'rec','5.1|sentido':'rec'};
const TEO={
 '1.1|solución': 'una solución es una <b>pareja</b>, x e y, que cumple la ecuación.', '1.1|cuántas': 'una ecuación lineal con dos incógnitas tiene <b>infinitas</b> soluciones, pero no vale cualquier pareja.',
 '1.1|la otra letra': 'se sustituye la letra que se conoce y se <b>despeja la otra</b>.', '1.2|punto': 'un punto (x, y) está en la recta si <b>cumple la ecuación</b>.',
 '1.2|negativo': 'un número negativo se sustituye <b>entre paréntesis</b>.', '1.2|alineados': 'los puntos de una ecuación lineal están <b>en línea recta</b>.',
 '2.1|solución': 'la solución de un sistema cumple <b>las dos</b> ecuaciones.', '2.1|qué es': 'un sistema son dos ecuaciones que se cumplen <b>a la vez</b>.', '2.1|comprobar': 'se comprueba siempre en <b>las dos</b> ecuaciones.',
 '3.1|columna': 'la solución está en la <b>columna donde las dos filas coinciden</b>.', '3.1|primer paso': 'se despeja <b>la misma letra</b> en las dos y se usan las mismas x.', '3.1|cruce': 'la solución es el <b>punto donde se cruzan</b> las dos rectas.',
 '3.2|ninguna': 'si al multiplicar una ecuación quedan iguales los primeros miembros, pero no los números de la derecha, <b>ninguna</b> solución.', '3.2|infinitas': 'si una ecuación es la otra multiplicada por un número, hay <b>infinitas</b> soluciones.', '3.2|paralelas': 'rectas paralelas, <b>ninguna</b> solución; la misma recta, <b>infinitas</b>.',
 '4.1|despejar': 'para dejar sola una letra, se hace <b>lo contrario en los dos miembros</b>.', '4.1|paréntesis': 'lo que vale la letra se sustituye <b>entre paréntesis</b>.', '4.1|no he acabado': 'cuando tienes una letra, <b>calcula la otra</b> en la ecuación despejada.',
 '4.2|igualar': 'si dos expresiones valen lo mismo que una letra, son <b>iguales entre sí</b>.', '4.2|misma letra': 'se despeja <b>la misma letra</b> en las dos ecuaciones.', '4.2|denominador': 'para quitar un denominador se multiplican <b>los dos miembros enteros</b>.',
 '4.3|sumar o restar': 'opuestos, <b>sumo</b>; iguales, <b>resto</b>.', '4.3|multiplicar': 'se multiplican <b>todos</b> los términos, también el número solo.', '4.3|restar': 'al restar cambian <b>todos los signos</b> de la segunda ecuación.',
 '4.4|qué método': 'la misma letra despejada en las dos, igualación; números iguales u opuestos, reducción; una letra despejada, sustitución.', '4.4|ordenar': 'ordenada: <b>las letras a la izquierda</b>, una vez cada una, y el número a la derecha.', '4.4|misma solución': 'los tres métodos dan <b>la misma solución</b>.',
 '5.1|dos ecuaciones': 'una ecuación por cada dato, y en cada una, <b>una sola clase de cosa</b>.', '5.1|relación': 'antes de escribir la relación, <b>prueba con números</b>.', '5.1|sentido': 'al acabar, mira <b>qué mide cada letra</b> y si el resultado puede ser.'};
const API={EPS,ETQ,GEN,TCLS,TEO,pick,shuf};
root.RPREG=Object.assign(root.RPREG||{},API);
if(typeof module!=='undefined'&&module.exports)module.exports=API;
})(typeof window!=='undefined'?window:globalThis);
