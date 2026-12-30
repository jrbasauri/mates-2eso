/* UD5 Mt · deberes con números propios, hechos con los generadores de banco.js.
   No hay fechas en este archivo: cada tarea se abre por grupo desde apertura.js.
   En modo prueba (#test) salen las 8 tareas previstas, para revisarlas. */
(function(){
'use strict';
const B=window.UD5BANCO;
const rng=s=>()=>{s=(s+0x6D2B79F5)>>>0;let t=s;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296};

/* tarea: epígrafe hasta el que llega y [tipo, cuántos] */
const TAREAS={
 1:['2.1',[['clasif',2],['grado',2]]],
 2:['3.1',[['comprueba',2],['unpaso',3]]],
 3:['3.2',[['unpaso',1],['dosmiembros',3]]],
 4:['3.3',[['dosmiembros',1],['parentesis',3]]],
 5:['3.5',[['parentesis',1],['denominadores',2],['cuantas',1]]],
 6:['4.1',[['discriminante',2],['completa',2]]],
 7:['4.2',[['metodo',1],['incompleta',2],['factores',1],['desordenada',1]]],
 8:['5.1',[['plantea',2],['problema',1],['sentido',1]]]};

const PISTA={clasif:'Reduce cada miembro y compara.',grado:'Primero opera y reduce; después mira el exponente mayor.',comprueba:'Sustituye la x por el número, entre paréntesis, y calcula cada miembro.',
 unpaso:'Haz en los dos miembros la operación contraria.',dosmiembros:'Las x a un miembro y los números al otro.',parentesis:'Empieza quitando los paréntesis.',
 denominadores:'Multiplica todos los términos por el mínimo común múltiplo.',cuantas:'Quita paréntesis y junta las x: mira si desaparecen.',discriminante:'Calcula b² − 4ac y mira su signo.',
 completa:'Identifica a, b y c con su signo y aplica la fórmula.',metodo:'Mira qué término falta.',incompleta:'Sin término con x, despeja x²; sin número, saca factor común x.',
 factores:'Iguala cada factor a cero.',desordenada:'Deja un cero en un miembro y ordena.',plantea:'Escribe cada cantidad usando la x.',problema:'Escribe primero la ecuación y contesta a lo que se pregunta.',sentido:'Piensa qué cosa representa la x.'};

/* del ejercicio del banco al de deberes */
function conv(tipo,x){const proc=Array.isArray(x.pasos)&&x.pasos.length?'<ol><li>'+x.pasos.join('</li><li>')+'</li></ol>':'<p>'+x.solTxt+'</p>';
  const base={et:x.q(),pista:PISTA[tipo],proc},msg={};
  if(x.kind==='escribe'){const si=x.solTxt==='Sí';msg.u_no='Piensa qué representa la x en la situación.';
    return Object.assign(base,{tipo:'opc',ops:['Sí','No'],sol:si?0:1,oc:{[si?1:0]:'u_no'},msg,proc:x.modelo})}
  if(x.kind==='opc'){const oc={};x.ops.forEach((o,i)=>{if(i!==x.sol){oc[i]='u_'+i;msg['u_'+i]=x.opM[i]}});return Object.assign(base,{tipo:'opc',ops:x.ops,sol:x.sol,oc,msg})}
  if(x.kind==='sols'){msg.solsmal='Sustituye tus soluciones en la ecuación y compruébalas.';return Object.assign(base,{tipo:'sols',sol:x.sol,errs:x.errs,msg})}
  if(x.kind==='ecu'){msg.ecumal='Esa ecuación no dice lo mismo que el enunciado. Vuelve a leerlo frase a frase.';return Object.assign(base,{tipo:'ecu',sol:x.sol,msg})}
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
const DIAS=['02-05','02-08','02-10','02-12','02-15','02-17','02-22','02-24','02-26'].map(x=>'2027-'+x);
if(prueba)Object.keys(TAREAS).forEach((n,i)=>tarea(['2ºA','2ºB'],{n:+n,mandado:DIAS[i],plazo:DIAS[i+1]+'T23:59'}));
else Object.keys(window.APERTURA||{}).forEach(g=>window.APERTURA[g].forEach(t=>tarea([g],t)));
UDH.DEBERES_UD5={TAREAS,gen};
})();
