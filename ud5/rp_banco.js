/* Banco de RP de inicio · UD5 Matemáticas «Ecuaciones» (2.º ESO). Se carga después de banco.js y antes de rp_motor.js.
   Formato de ítem: {ep, tp, q, o:[{h,p,c,w,ok}×3], pasos, k}
     h = html mostrado · p = texto plano · c = código del error · w = por qué está mal · «Regla» es TEO y ✔ es pasos. */
(function(root){
'use strict';
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[rnd(0,a.length-1)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(0,i),t=a[i];a[i]=a[j];a[j]=t}return a};
const nz=(a,b)=>{let v;do{v=rnd(a,b)}while(!v);return v};
const sg=n=>String(n).replace('-','−');
const par=n=>n<0?'(−'+(-n)+')':String(n);
/* término con su signo y suma de términos */
const t_=(c,l)=>(c>0?'+ ':'− ')+(Math.abs(c)===1&&l?'':Math.abs(c))+(l||'');
const e=(...ts)=>{const o=ts.filter(x=>x[0]).map(x=>t_(x[0],x[1])).join(' ');return o.startsWith('+ ')?o.slice(2):o?'−'+o.slice(2):'0'};
/* fracciones escritas en vertical */
const fr=(n,d)=>window.U5?U5.fr(n,d):n+'/'+d;

if(typeof document!=='undefined'&&document.head){const st=document.createElement('style');
  st.textContent='@media (max-width:600px){.rp-ov .rp-os{grid-template-columns:minmax(0,1fr)}.rp-ov .rp-oh .tx{font-size:1.6em}}';document.head.appendChild(st)}


const GEN={};
const fuera=(root.UDH&&root.UDH.fuera)||(()=>false);
const reg=(ep,tp,f)=>{if(!fuera(ep))(GEN[ep]=GEN[ep]||[]).push({tp,f:()=>{const d=f();return mk(ep,tp,d[0],d[1],d[2],d[3])}})};
/* mk: enunciado, correcta, por qué y dos [opción, código, por qué no]. Se descarta si repite una opción o trae un valor reservado. */
function mk(ep,tp,q,ok,pq,ds){
  const O=[[ok,'ok','']].concat(ds),plano=s=>String(s).replace(/<[^>]+>/g,'');
  for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)if(String(O[i][0])===String(O[j][0]))return null;
  const B=window.UD5BANCO;if(B&&[q,pq].concat(O.map(o=>o[0]),O.map(o=>o[2])).some(x=>B.reservado(x)))return null;
  return{ep,tp,q,o:shuf(O.map((o,i)=>({p:plano(o[0]),h:String(o[0]),c:o[1],w:o[2],ok:i===0}))),pasos:pq,k:{k:'txt'}}}

/* ===== 1.1 ===== */
reg('1.1','que',()=>{const a=rnd(2,6),b=rnd(2,8),c=a*b;
  if(rnd(0,1))return[a+'(x + '+b+') = '+a+'x + '+c+'. ¿Qué es?','Una identidad','Al quitar el paréntesis, los dos miembros son '+a+'x + '+c+'. Se cumple con todos los números.',[['Una ecuación','E11','Una ecuación no se cumple con todos los números, y esta sí.'],['No es una igualdad','txt','Lleva el signo = y dos miembros: es una igualdad.']]];
  return[a+'(x + '+b+') = '+(a+1)+'x + '+c+'. ¿Qué es?','Una ecuación','Queda '+a+'x + '+c+' = '+(a+1)+'x + '+c+': solo se cumple con x = 0.',[['Una identidad','E11','Con x = 1 un miembro vale '+(a+c)+' y el otro, '+(a+1+c)+'. No se cumple con todos.'],['No es una igualdad','txt','Lleva el signo = y dos miembros: es una igualdad.']]]});
reg('1.1','distingue',()=>['¿Cómo sabes si una igualdad es una identidad?','Reduzco los dos miembros y miro si quedan iguales','Si quedan iguales, se cumple con cualquier número: es una identidad.',[['Pruebo con un número y, si se cumple, lo es','txt','Un número no basta: una ecuación también se cumple con su solución.'],['Miro si tiene x en los dos miembros','txt','Muchas ecuaciones también la tienen, como 5x = 2x + 6.']]]);
reg('1.1','numero',()=>{const a=rnd(3,7),v=rnd(2,6),d=(a-1)*v;
  return[a+'x = x + '+d+' se cumple con x = '+v+'. ¿Qué puedes asegurar?','Que '+v+' es una solución',a+' · '+v+' = '+a*v+' y '+v+' + '+d+' = '+(v+d)+': con '+v+', los dos miembros valen lo mismo.',[['Que es una identidad','txt','Un solo número no basta. Con x = 0 sale 0 = '+d+', que es falso.'],['Que se cumple con todos','txt','Con x = 0 sale 0 = '+d+', que es falso. Basta un número que falle.']]]});
/* ===== 2.1 ===== */
reg('2.1','grado',()=>{const a=rnd(2,9),b=rnd(1,20);return['¿De qué grado es x(x + '+a+') = x² + '+b+'?','Grado 1','Al quitar el paréntesis hay x² en los dos miembros y se va. Queda '+a+'x = '+b+'.',[['Grado 2','txt','El x² está en los dos miembros. El grado se mira después de reducir.'],['Grado 3','txt','Los exponentes de los dos miembros no se suman.']]]});
reg('2.1','terminos',()=>{const a=rnd(2,9),b=rnd(2,9),c=rnd(2,9);return['En '+a+'x − '+b+' = x + '+c+', ¿cuáles son los términos del primer miembro?',a+'x y −'+b,'Cada término lleva el signo que tiene delante. El primer miembro es lo que está antes del =.',[[a+'x y '+b,'txt','Falta el signo: el término es −'+b+'.'],[a+'x y x','txt','La x suelta está en el segundo miembro.']]]});
reg('2.1','escondido',()=>{const a=rnd(1,6),b=rnd(1,6);return['¿De qué grado es (x + '+a+')(x − '+b+') = 0?','Grado 2','Al multiplicar x por x sale x². El grado es el exponente mayor cuando ya está todo operado.',[['Grado 1','txt','No se ve ningún cuadrado, pero aparece al multiplicar los paréntesis.'],['Grado 0','txt','El 0 es el segundo miembro, no el grado.']]]});
/* ===== 2.2 ===== */
reg('2.2','solucion',()=>{const a=rnd(2,5),v=rnd(2,6),b=rnd(1,9),c=-a*v+b;return['¿Qué número es solución de '+e([a,'x'],[b,''])+' = '+sg(c)+'?',sg(-v),a+' · '+par(-v)+' + '+b+' = '+sg(-a*v)+' + '+b+' = '+sg(c)+'. Los dos miembros valen lo mismo.',[[sg(v),'E3','Con '+v+', el primer miembro vale '+(a*v+b)+', no '+sg(c)+'.'],[sg(c),'txt',sg(c)+' es el segundo miembro. La solución es el valor de la x.']]]});
reg('2.2','cuadrado',()=>{const v=rnd(2,7),b=rnd(2,9);return['¿Cuánto vale x² + '+b+'x cuando x = −'+v+'?',sg(v*v-b*v),'(−'+v+')² = '+v*v+' y '+b+' · (−'+v+') = −'+b*v+'. En total, '+v*v+' − '+b*v+' = '+sg(v*v-b*v)+'.',[[sg(-v*v-b*v),'txt','Falta el paréntesis: (−'+v+')² es '+v*v+', positivo.'],[sg(v*v+b*v),'txt',b+' · (−'+v+') es negativo: hay que restar '+b*v+'.']]]});
reg('2.2','equivalentes',()=>{const a=rnd(2,5),v=rnd(2,9);return['¿Cuál es equivalente a '+a+'x = '+a*v+'?','x + 1 = '+(v+1),'Las dos tienen la misma solución: x = '+v+'. Eso es ser equivalentes.',[['x + 1 = '+v,'txt','Su solución es '+(v-1)+', no '+v+'.'],['x² = '+v*v,'txt','También la cumple −'+v+'. Tienen que coincidir todas las soluciones.']]]});
/* ===== 3.1 ===== */
reg('3.1','coeficiente',()=>{const a=rnd(2,9),v=nz(-9,9);return['−'+a+'x = '+sg(-a*v)+'. ¿Cuánto vale x?',sg(v),'Divido los dos miembros entre −'+a+', con su signo: '+sg(-a*v)+' entre −'+a+' es '+sg(v)+'.',[[sg(-v),'E3','Se divide entre −'+a+', no entre '+a+'. El signo acompaña al número.'],[sg(-a*v+a),'E2','El −'+a+' multiplica a la x. Lo contrario de multiplicar es dividir, no sumar.']]]});
reg('3.1','sumando',()=>{const b=rnd(2,12),v=nz(-9,9);return['x + '+b+' = '+sg(v+b)+'. ¿Cuánto vale x?',sg(v),'Resto '+b+' en los dos miembros: '+par(v+b)+' − '+b+' = '+sg(v)+'.',[[sg(v+2*b),'E4','Has sumado '+b+'. Hay que restarlo en los dos miembros.'],[sg(-v),'txt','Comprueba: '+par(-v)+' + '+b+' no da '+sg(v+b)+'.']]]});
reg('3.1','division',()=>{const a=rnd(2,6),k=rnd(2,9);return['La x dividida entre '+a+' da '+a*k+'. ¿Cuánto vale x?',String(a*a*k),'Lo contrario de dividir es multiplicar: '+a+' · '+a*k+' = '+a*a*k+'.',[[String(k),'txt','Has dividido otra vez. Hay que multiplicar por '+a+'.'],[String(a*k+a),'E2','El '+a+' divide. Lo contrario es multiplicar, no sumar.']]]});
/* ===== 3.2 ===== */
reg('3.2','resolver',()=>{const c=rnd(1,5),k=rnd(2,5),v=nz(-7,7),a=c+k,b=nz(-9,9),d=k*v+b;return['¿Solución de '+e([a,'x'],[b,''])+' = '+e([c,'x'],[d,''])+'?',sg(v),'Resto '+(c===1?'x':c+'x')+' y '+par(b)+' en los dos miembros: '+k+'x = '+sg(k*v)+'. Divido entre '+k+'.',[[sg(k*v),'txt','Eso es lo que valen '+k+' x. Falta dividir entre '+k+'.'],[sg(-v),'txt','El signo está cambiado: '+k+'x = '+sg(k*v)+', y '+sg(k*v)+' entre '+k+' es '+sg(v)+'.']]]});
reg('3.2','paso',()=>{const a=rnd(5,9),c=rnd(2,4),b=rnd(1,9),d=rnd(10,20);return[a+'x − '+b+' = '+c+'x + '+d+'. ¿Qué línea va después?',a+'x − '+c+'x = '+d+' + '+b,'Resto '+c+'x en los dos miembros y sumo '+b+' en los dos miembros.',[[a+'x + '+c+'x = '+d+' − '+b,'E4','Al pasar no se ha hecho lo contrario: hay que restar las x y sumar el número.'],[a+'x − '+c+'x = '+d+' − '+b,'E4','El '+b+' está restando. Para quitarlo hay que sumarlo en los dos miembros.']]]});
reg('3.2','enteros',()=>{const a=rnd(2,6),k=rnd(1,4),c=a+k,v=nz(-6,6),d=-k*v;return['Queda '+e([a,'x'],[-c,'x'])+' = '+sg(d)+'. ¿Cuánto vale x?',sg(v),a+'x − '+c+'x = '+e([-k,'x'])+'. Divido entre '+sg(-k)+': x = '+sg(v)+'.',[[sg(-v),'E3',a+'x − '+c+'x es '+e([-k,'x'])+', negativo. Se divide con su signo.'],[sg(d+k),'E2','El '+sg(-k)+' multiplica a la x: se divide, no se suma.']]]});
/* ===== 3.3 ===== */
reg('3.3','menos',()=>{const a=rnd(2,7),b=rnd(2,9);return['¿Qué es −('+a+'x − '+b+')?','−'+a+'x + '+b,'El menos de delante cambia el signo de todos los términos del paréntesis.',[['−'+a+'x − '+b,'E7','Solo ha cambiado el primero. El −'+b+' también cambia, a +'+b+'.'],[a+'x − '+b,'E7','Has borrado el paréntesis sin aplicar el menos.']]]});
reg('3.3','numero',()=>{const a=rnd(2,6),b=rnd(1,8),v=rnd(2,9),m=a*v+b;return['¿Solución de '+a+'(x − '+b+') = '+a*v+'?',String(v+b),'El '+a+' multiplica a todo el paréntesis: '+a+'x − '+a*b+' = '+a*v+'. Queda '+a+'x = '+a*(v+b)+'.',[[m%a===0?String(m/a):fr(m,a),'E8','El '+a+' también multiplica al '+b+', no solo a la x.'],[sg(v-b),'E4','Queda x − '+b+' = '+v+': el '+b+' se suma, no se resta.']]]});
reg('3.3','menosnumero',()=>{const n=rnd(5,15),a=rnd(2,5),b=rnd(2,6),j=n-a>1;return['¿Qué es '+n+' − '+a+'(x − '+b+')?',n+' − '+a+'x + '+a*b,'−'+a+' por x es −'+a+'x, y −'+a+' por −'+b+' es +'+a*b+'.',[[n+' − '+a+'x − '+a*b,'E7','−'+a+' por −'+b+' es positivo: +'+a*b+'.'],[j?(n-a)+'x − '+(n-a)*b:n+' − '+a+'x − '+b,j?'txt':'E8',j?'Primero se multiplica. El '+n+' no se junta con el '+a+'.':'El '+a+' también multiplica al '+b+'.']]]});
/* ===== 3.4 ===== */
reg('3.4','mcm',()=>{const[m,n,k]=pick([[2,3,6],[4,6,12],[3,4,12],[6,9,18],[6,8,24]]);return['Una ecuación tiene denominadores '+m+' y '+n+'. ¿Por qué número multiplico todos los términos?',String(k),k+' es el menor número que es múltiplo de '+m+' y de '+n+'. Así desaparecen los dos denominadores.',[[String(m+n),'txt',(m+n)+' no es múltiplo de los dos: quedaría alguna fracción.'],[String(n),'txt',n+' quita un denominador, pero no es múltiplo de '+m+'.']]]});
reg('3.4','sindenominador',()=>{const[m,n,k]=pick([[2,3,6],[4,6,12],[2,5,10],[3,4,12]]),r=rnd(2,9),a=k/m,b=k/n;return[fr('x',m)+' + '+fr('x',n)+' = '+r+', multiplicada por '+k+'. ¿Qué queda?',a+'x + '+b+'x = '+k*r,'Se multiplican los tres términos: '+k+' entre '+m+' son '+a+', '+k+' entre '+n+' son '+b+', y '+k+' · '+r+' = '+k*r+'.',[[a+'x + '+b+'x = '+r,'E9','El '+r+' también se multiplica por '+k+', aunque no tenga denominador.'],['x + x = '+k*r,'txt','No se borran los denominadores: '+k+' entre '+m+' son '+a+' y '+k+' entre '+n+' son '+b+'.']]]});
reg('3.4','menosnumerador',()=>{const b=rnd(1,6),r=rnd(2,5);return[fr('x',2)+' − '+fr('x − '+b,3)+' = '+r+', multiplicada por 6. ¿Qué queda?','3x − 2x + '+2*b+' = '+6*r,'La raya hace de paréntesis: −2(x − '+b+') = −2x + '+2*b+'.',[['3x − 2x − '+2*b+' = '+6*r,'E10','El menos afecta a todo el numerador. Escribe el paréntesis antes de multiplicar.'],['3x − 2x + '+2*b+' = '+r,'E9','El '+r+' también se multiplica por 6.']]]});
/* ===== 3.5 ===== */
reg('3.5','sin',()=>{const n=nz(-9,9);return['Queda 0x = '+sg(n)+'. ¿Qué significa?','No tiene solución','Cualquier número por 0 da 0, nunca '+sg(n)+'.',[['x = 0','E11','Con x = 0 sale 0 = '+sg(n)+', que es falso.'],['x = '+sg(n),'E11','0 · '+par(n)+' da 0, no '+sg(n)+'.']]]});
reg('3.5','todas',()=>['Queda 0x = 0. ¿Qué significa?','Se cumple con todos los números','Cualquier número por 0 da 0. Es una identidad.',[['Solo vale x = 0','E11','x = 0 la cumple, pero x = 5 también: 0 · 5 = 0.'],['No tiene solución','E11','Al revés: todos los números la cumplen.']]]);
reg('3.5','sinresolver',()=>{const a=rnd(2,7),b=rnd(1,6),d=a*b+rnd(2,9);return['¿Cuántas soluciones tiene '+a+'(x + '+b+') = '+a+'x + '+d+'?','Ninguna','Queda '+a+'x + '+a*b+' = '+a+'x + '+d+'. Las x se van y '+a*b+' no es igual a '+d+'.',[['Una','E11','Al quitar las x no queda nada que despejar.'],['Todos los números','E11','Haría falta que los dos miembros fueran iguales, y '+a*b+' y '+d+' no lo son.']]]});
/* ===== 4.1 ===== */
reg('4.1','abc',()=>{const b=rnd(2,9),c=rnd(2,9),a=rnd(2,5);return['En '+a+'x² − '+b+'x − '+c+' = 0, ¿cuánto valen b y c?','b = −'+b+'; c = −'+c,'Cada número se toma con el signo que lleva delante.',[['b = '+b+'; c = '+c,'E17','Faltan los signos: los dos están restando.'],['b = −'+c+'; c = −'+b,'txt','b acompaña a la x y c es el número solo.']]]});
reg('4.1','discriminante',()=>{const b=rnd(1,6),c=rnd(1,6);return['Calcula b² − 4ac en x² − '+(b>1?b:'')+'x − '+c+' = 0.',String(b*b+4*c),'b² = (−'+b+')² = '+b*b+' y −4 · 1 · (−'+c+') = +'+4*c+'. Suman '+(b*b+4*c)+'.',[[sg(b*b-4*c),'E18','c es −'+c+': −4 por −'+c+' es +'+4*c+'.'],[sg(-b*b+4*c),'E17','(−'+b+')² es '+b*b+', positivo.']]]});
reg('4.1','cuantas',()=>{const k=rnd(0,2),v=rnd(1,60);
  if(k===0)return['b² − 4ac vale '+v+'. ¿Cuántas soluciones hay?','Dos','Es positivo: sumar y restar su raíz da dos resultados distintos.',[['Una','txt','Hay una sola cuando vale 0.'],['Ninguna','E20','No hay ninguna cuando es negativo.']]];
  if(k===1)return['b² − 4ac vale 0. ¿Cuántas soluciones hay?','Una','Sumar 0 y restar 0 da el mismo resultado.',[['Ninguna','E20','La raíz de 0 existe y vale 0. No hay ninguna cuando es negativo.'],['Dos','txt','Sería así si fuera positivo.']]];
  return['b² − 4ac vale −'+v+'. ¿Cuántas soluciones hay?','Ninguna','Ningún número al cuadrado da negativo: esa raíz no existe.',[['Una, y es negativa','E20','El signo de b² − 4ac no es el signo de la x.'],['Dos','txt','Hay dos cuando es positivo.']]]});
/* ===== 4.2 ===== */
reg('4.2','faltax',()=>{const a=rnd(2,4),v=rnd(2,9);return['¿Soluciones de '+a+'x² − '+a*v*v+' = 0?',v+' y −'+v,'Despejo: x² = '+v*v+'. Hay dos números cuyo cuadrado es '+v*v+'.',[['Solo '+v,'E13','Falta otra: (−'+v+')² también es '+v*v+'.'],[v*v+' y −'+v*v,'txt','Eso es lo que vale x², no x. Falta la raíz.']]]});
reg('4.2','faltanumero',()=>{const v=rnd(2,12);return['¿Soluciones de x² = '+v+'x?','0 y '+v,'Llevo todo a un miembro: x(x − '+v+') = 0. O x = 0, o x − '+v+' = 0.',[['Solo '+v,'E14','Al dividir entre x se pierde el 0, que también la cumple.'],['0 y −'+v,'E15','Si x − '+v+' = 0, x es '+v+', positivo.']]]});
reg('4.2','producto',()=>{const a=rnd(1,9);let b;do{b=rnd(1,9)}while(b===a);return['¿Soluciones de (x − '+a+')(x + '+b+') = 0?',a+' y −'+b,'Un producto da 0 si algún factor es 0: x − '+a+' = 0 o x + '+b+' = 0.',[['−'+a+' y '+b,'E15','Con x = −'+a+', el factor x − '+a+' vale −'+2*a+', no 0.'],['Solo '+a,'txt','Falta la del otro factor: con −'+b+', x + '+b+' vale 0.']]]});
/* ===== 5.1 ===== */
reg('5.1','escribir',()=>{const d=rnd(3,9);return['Una silla cuesta '+d+' € menos que una mesa. Si x son los euros de la silla, ¿cuánto cuesta la mesa?','x + '+d,'La mesa es la más cara. Si la silla cuesta 10 €, la mesa cuesta '+(10+d)+' €.',[['x − '+d,'E21','Así la mesa sería más barata que la silla.'],[d+'x','txt','Eso es '+d+' veces el precio, no '+d+' € más.']]]});
reg('5.1','primero',()=>['En un problema, ¿qué escribes antes que la ecuación?','Qué es la x, con su unidad','La x es un número: de euros, de años, de metros. Si no está claro, la ecuación tampoco.',[['Los números del enunciado, en orden','E21','El orden de la frase engaña muchas veces.'],['La operación que creo que es','txt','Sin saber qué es la x no puedes saber qué se opera.']]]);
reg('5.1','responder',()=>{const v=rnd(4,12);return['Dos números consecutivos suman '+(2*v+1)+'. Con x el menor, sale x = '+v+'. ¿Cuáles son los números?',v+' y '+(v+1),'x es solo el menor. El otro es x + 1 = '+(v+1)+'. Comprobación: '+v+' + '+(v+1)+' = '+(2*v+1)+'.',[['Solo '+v,'E22','Preguntan por los dos números. La x no siempre es toda la respuesta.'],[v+' y '+(2*v+1),'txt',(2*v+1)+' es la suma, no el otro número.']]]});

/* ================= registro ================= */
const EPS=['1.1','2.1','2.2','3.1','3.2','3.3','3.4','3.5','4.1','4.2','5.1'].filter(ep=>!fuera(ep));
const ETQ={'1.1':'identidades y ecuaciones','2.1':'partes y grado','2.2':'soluciones y equivalentes','3.1':'un solo paso','3.2':'términos en los dos miembros','3.3':'paréntesis','3.4':'denominadores','3.5':'cuántas soluciones','4.1':'la fórmula','4.2':'ecuaciones incompletas','5.1':'problemas'};
const TCLS={'1.1|que':'rec','1.1|distingue':'rec','1.1|numero':'rec','2.1|grado':'c1','2.1|terminos':'rec','2.1|escondido':'rec','2.2|cuadrado':'c2','2.2|equivalentes':'c1',
  '3.2|resolver':'c2','3.3|menos':'rec','3.3|numero':'c2','3.4|mcm':'rec','3.5|sin':'rec','3.5|todas':'rec','3.5|sinresolver':'c2','4.1|abc':'rec','4.1|discriminante':'c2','4.1|cuantas':'rec',
  '4.2|faltax':'c2','4.2|faltanumero':'c2','5.1|escribir':'rec','5.1|primero':'rec'};
const TEO={
  "1.1|que":"una <b>identidad</b> se cumple con todos los números; una <b>ecuación</b>, no.",
  "1.1|distingue":"reduce los dos miembros. Si quedan iguales, es una identidad; si no, es una ecuación.",
  "1.1|numero":"un número que la cumple es <b>una</b> solución. Para ser identidad tienen que cumplirla todos.",
  "2.1|grado":"primero se opera y se reduce; después se mira el <b>exponente más alto</b> de la x.",
  "2.1|terminos":"el primer miembro está antes del = y el segundo, después. Cada término lleva <b>su signo</b>.",
  "2.1|escondido":"primero se opera y se reduce; después se mira el <b>exponente más alto</b> de la x.",
  "2.2|solucion":"una solución es un número que, puesto en lugar de la x, hace <b>iguales</b> los dos miembros.",
  "2.2|cuadrado":"el número se sustituye <b>entre paréntesis</b>. Un negativo al cuadrado es positivo.",
  "2.2|equivalentes":"dos ecuaciones son equivalentes si tienen <b>las mismas soluciones</b>, todas.",
  "3.1|coeficiente":"si un número multiplica a la x, se dividen los dos miembros entre él, <b>con su signo</b>.",
  "3.1|sumando":"si un número suma, se resta en los dos miembros; si resta, se suma.",
  "3.1|division":"si un número divide a la x, se multiplican los dos miembros por él.",
  "3.2|resolver":"las x a un miembro y los números al otro; se reduce y se divide entre el número de la x.",
  "3.2|paso":"para quitar un término de un miembro se hace <b>la operación contraria en los dos</b>.",
  "3.2|enteros":"se restan los coeficientes con su signo y se divide entre el resultado, también con su signo.",
  "3.3|menos":"un menos delante del paréntesis cambia el signo de <b>todos</b> los términos de dentro.",
  "3.3|numero":"el número de fuera multiplica a <b>todos</b> los términos del paréntesis.",
  "3.3|menosnumero":"el número de fuera, <b>con su signo</b>, multiplica a todos los términos del paréntesis.",
  "3.4|mcm":"se multiplican todos los términos por el <b>mínimo común múltiplo</b> de los denominadores.",
  "3.4|sindenominador":"se multiplican <b>todos</b> los términos, también los que no tienen denominador.",
  "3.4|menosnumerador":"la raya hace de paréntesis: un menos delante de la fracción afecta a <b>todo</b> el numerador.",
  "3.5|sin":"si la x desaparece y queda algo <b>falso</b>, la ecuación no tiene solución.",
  "3.5|todas":"si la x desaparece y queda algo <b>verdadero</b>, se cumple con todos los números.",
  "3.5|sinresolver":"si la x desaparece, mira lo que queda: falso, sin solución; verdadero, todos los números.",
  "4.1|abc":"en ax² + bx + c = 0, a acompaña a x², b acompaña a x y c va solo. Cada uno, <b>con su signo</b>.",
  "4.1|discriminante":"b² − 4ac se calcula aparte, con b y c <b>entre paréntesis</b> si son negativos.",
  "4.1|cuantas":"b² − 4ac positivo, dos soluciones; cero, una; negativo, ninguna.",
  "4.2|faltax":"se despeja x². Si queda un número positivo, hay dos soluciones: su raíz <b>y la opuesta</b>.",
  "4.2|faltanumero":"todo a un miembro y factor común la x. <b>No se divide entre x</b>: podría valer 0.",
  "4.2|producto":"si un producto da 0, al menos uno de los factores es 0. Se iguala a 0 <b>cada uno</b>.",
  "5.1|escribir":"primero mira cuál es mayor. Prueba con un número antes de escribir la x.",
  "5.1|primero":"primero, qué es la x, <b>con su unidad</b>. Después, lo demás escrito con esa x.",
  "5.1|responder":"al acabar, vuelve al enunciado: comprueba y contesta <b>lo que preguntan</b>."};
const API={EPS,ETQ,GEN,TCLS,TEO,pick,shuf};
root.RPREG=Object.assign(root.RPREG||{},API);
if(typeof module!=='undefined'&&module.exports)module.exports=API;
})(typeof window!=='undefined'?window:globalThis);
