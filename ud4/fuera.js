/* UD4 Mt · fuera.js: quitar epígrafes desde la configuración (APP.fuera). Se carga tras motor.js y antes de b1.js.
   Quitar '4' quita también '4.1'. Con [] no cambia nada. */
(function(){
'use strict';
const L=APP.fuera||[];
const fuera=UDH.fuera=ep=>L.some(x=>ep===x||String(ep).indexOf(x+'.')===0);
if(!L.length)return;
/* epígrafes de cada bloque: un bloque sin ninguno no sale en el índice de las portadas */
const EPS={b1:['1.1','1.2','1.3'],b2:['2.1','2.2'],b3:['3.1','3.2'],b4:['4.1','4.2'],b5:['5.1','5.2','5.3','5.4'],b5b:['5.5'],b6:['6.1','6.2','6.3'],b6b:['6.4'],b7:['7.1','7.2']};
APP.indice=(APP.indice||[]).filter(b=>!(EPS[b[0]]&&EPS[b[0]].every(fuera)));
const idxU=UDH.L.idxU,bloque=UDH.bloque,tipo=UDH.tipo;
/* copias de la portada: su número empieza por el epígrafe ('3.1.1 …') */
UDH.L.idxU=(id,copias)=>idxU(id,copias&&[].concat(copias).filter(c=>!fuera(String(c).split(' ')[0])));
UDH.bloque=o=>{
  o.pantallas=o.pantallas.filter(p=>p.sub==='portada'||!fuera(p.ep));
  const resto=o.pantallas.filter(p=>p.sub!=='portada');
  if(!resto.length)return o;
  o.pantallas.forEach(p=>{if(p.sub==='portada'&&fuera(p.ep))p.ep=resto[0].ep});
  if(o.subs)Object.keys(o.subs).forEach(k=>{if(fuera(k))delete o.subs[k]});
  return bloque(o)};
UDH.tipo=o=>fuera(o.ep)?null:tipo(o);
})();
