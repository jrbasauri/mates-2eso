/* UD6 Mt · deberes con números propios, hechos con los generadores de banco.js.
   No hay fechas en este archivo: cada tarea se abre por grupo desde apertura.js.
   En modo prueba (#test) salen las tareas previstas, para revisarlas. */
(function(){
'use strict';
const B=window.UD6BANCO;
const rng=s=>()=>{s=(s+0x6D2B79F5)>>>0;let t=s;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296};

/* tarea: epígrafe hasta el que llega y [tipo, cuántos] */
const TAREAS={
 1:['2.1',[['completapar',1],['tabla',1],['comprueba',2]]],
 2:['3.1',[['comprueba',1],['tablas',1],['dibujo',1]]],
 3:['4.2',[['sustitucion',2],['igualacion',1]]],
 4:['4.4',[['sustitucion',1],['reduccion',2],['ordenar',1]]],
 5:['5.1',[['plantea',1],['problema',1],['sentido',1],['reducciondoble',1]]]};

const PISTA={completapar:'Sustituye la letra que te dan y despeja la otra.',tabla:'Sustituye cada x, con paréntesis si es negativa.',comprueba:'Sustituye las dos letras en las dos ecuaciones.',
 tablas:'Despeja la misma letra en las dos y busca la columna que coincide.',dibujo:'Haz una tabla de cada ecuación y mira dónde se cruzan las rectas.',sustitucion:'Despeja una letra y métela, con paréntesis, en la otra ecuación.',
 igualacion:'Despeja la misma letra en las dos e iguala.',reduccion:'Opuestos, sumo; iguales, resto. Si no lo son, multiplica antes.',ordenar:'Primero quita paréntesis y junta cada letra.',
 plantea:'Escribe qué es x y qué es y, y una ecuación por cada dato.',problema:'Escribe las dos ecuaciones y contesta a lo que se pregunta.',sentido:'Mira qué mide cada letra.',reducciondoble:'Multiplica cada ecuación por el número que iguala una letra.'};

/* del ejercicio del banco al de deberes */
function conv(tipo,x){const proc=Array.isArray(x.pasos)&&x.pasos.length?'<ol><li>'+x.pasos.join('</li><li>')+'</li></ol>':'<p>'+x.solTxt+'</p>';
  const base={et:x.q(),pista:PISTA[tipo],proc},msg={};
  if(tipo==='dibujo'&&x.kind==='escribe')return conv('dibujo',{kind:'par',sol:x.xy.map(String),solTxt:x.solTxt,errs:[],q:()=>x.q(),pasos:[x.modelo]});
  if(x.kind==='escribe'){const si=/^Sí/.test(x.solTxt);msg.u_no='Piensa qué mide cada letra en esa situación.';
    return Object.assign(base,{tipo:'opc',ops:['Sí','No'],sol:si?0:1,oc:{[si?1:0]:'u_no'},msg,proc:x.modelo})}
  if(x.kind==='opc'){const oc={};x.ops.forEach((o,i)=>{if(i!==x.sol){oc[i]='u_'+i;msg['u_'+i]=x.opM[i]}});return Object.assign(base,{tipo:'opc',ops:x.ops,sol:x.sol,oc,msg})}
  if(x.kind==='sols'){msg.solsmal='Sustituye tus soluciones en la ecuación y compruébalas.';return Object.assign(base,{tipo:'sols',sol:x.sol,errs:x.errs,msg})}
  if(x.kind==='ecu'){msg.ecumal='Esa ecuación no dice lo mismo que el enunciado. Vuelve a leerlo frase a frase.';return Object.assign(base,{tipo:'ecu',sol:x.sol,msg})}
  if(x.kind==='par')return Object.assign(base,{tipo:'par',sol:x.sol,rot:x.rot,errs:x.errs,msg:Object.assign(msg,{parcambia:x.rot?'Has cambiado un número por el otro.':'Has cambiado x por y.',
    parx:x.rot?'«'+x.rot[0]+'» está bien. Revisa «'+x.rot[1]+'».':'La x está bien. Revisa la y.',pary:x.rot?'«'+x.rot[1]+'» está bien. Revisa «'+x.rot[0]+'».':'La y está bien. Revisa la x.',
    parmal:'Sustituye tus dos números en las dos ecuaciones.'},Object.fromEntries(x.errs.map((e,i)=>['u_'+i,e.m])))})
  if(x.kind==='casillas')return Object.assign(base,{tipo:'casillas',cas:x.cas,msg:{casmal:'Hay alguna casilla mal. Repite esas cuentas.'}});
  if(x.kind==='sis')return Object.assign(base,{tipo:'sis',sol:x.sol,xy:x.xy,errs:x.errs,msg:Object.assign({sissol:'Esa es la solución. Escribe lo que dice el enunciado.',sismal:'Comprueba cada ecuación con una frase del enunciado.',
    siscambia:'Has cambiado las letras: mira qué es x.',sisigual:'Las dos dicen lo mismo: falta un dato.',sisdato:'Escribe una ecuación por cada dato del enunciado.'},Object.fromEntries(x.errs.map((e,i)=>['u_'+i,e.m])))});
  const trn=x.errs.map((e,i)=>{msg['u_'+i]=e.m;return[e.v,'u_'+i]});return Object.assign(base,{tipo:'num',sol:x.sol,trn,msg})}

/* un apartado y un gemelo por cada ejercicio; los mismos para la misma semilla */
function gen(L){return sd=>{const R0=Math.random;Math.random=rng(sd||1);
  try{const items=[],gems=[];L.forEach(([tipo,n])=>{for(let k=0;k<n;k++){const id='e'+(items.length+1),uno=Object.assign(conv(tipo,B.dibuja(tipo,'',tipo==='sentido')),{id});let dos,i=0;
      do{dos=conv(tipo,B.dibuja(tipo,'',tipo==='sentido'))}while(dos.et===uno.et&&++i<20);items.push(uno);gems.push(Object.assign(dos,{id:id+'g',par:id,ayuda:1}))}});
    return{items,gems}}finally{Math.random=R0}}}

function tarea(grupos,t){const D=TAREAS[t.n];if(!D)return;const n=D[1].reduce((s,x)=>s+x[1],0);
  UDH.deber({id:'t'+t.n,titulo:'Tarea '+t.n,ref:'Hasta el epígrafe '+D[0],limite:n+' apartados, en el cuaderno.',grupos,mandado:t.mandado,plazo:t.plazo,
  otro:1,sem:1,sgn:1,semP:'Antes de entregar: ¿cómo te ha ido?',sems:[[3,'🟢','Lo sé hacer sin mirar.'],[2,'🟡','Casi: a veces dudo.'],[1,'🔴','Todavía no sé por dónde empezar.']],
  semL:'Una frase (opcional): ¿qué ha sido lo más difícil?',items:[],gen:gen(D[1])})}

let prueba=false;try{prueba=sessionStorage.getItem(APP.pre+'test')==='1'}catch(_){}
/* fechas solo para ver las tareas en modo prueba */
const DIAS=['03-01','03-02','03-03','03-05','03-08','03-09'].map(x=>'2027-'+x);
if(prueba)Object.keys(TAREAS).forEach((n,i)=>tarea(['2ºA','2ºB'],{n:+n,mandado:DIAS[i],plazo:DIAS[i+1]+'T23:59'}));
else Object.keys(window.APERTURA||{}).forEach(g=>window.APERTURA[g].forEach(t=>tarea([g],t)));
UDH.DEBERES_UD6={TAREAS,gen};
})();
