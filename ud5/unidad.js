/* UD5 Mt · piezas comunes de las pantallas (se carga tras fuera.js y antes de figuras.js y los bloques).
   U5.m escribe matemáticas desde texto plano; U5.cadena hace un ejercicio resuelto por pasos; U5.portada, U5.bisagra, U5.tu, U5.hueco. */
(function(){
'use strict';
const F5=window.F5=window.F5||{};
const U5=window.U5={};
const L=()=>UDH.L;

/* ---------- Matemáticas desde texto ----------
   '2(x+3)-(x-1)/4 = x^2 + 5x'. Multiplicación: «·» o pegado (2x). «/» dibuja la fracción en vertical (todo el término anterior arriba).
   o.col: términos con x en morado y sin x en turquesa. Si algo no se entiende, sale el texto tal cual. */
const lex=s=>String(s).replace(/[−–]/g,'-').match(/\d+(?:[ \u00a0]\d{3})*(?:,\d+)?|[a-z]|√|[-+±·:\/^²³()=?□]|\S/g)||[];
function parse(tk){let i=0;const ve=()=>tk[i],no=()=>{throw 0};
  function atomo(){const t=tk[i++];if(t===undefined)no();
    if(/^\d/.test(t))return{t:'n',v:t};if(/^[a-z]$/.test(t))return{t:'v',v:t};if(t==='?'||t==='□')return{t:'n',v:t};
    if(t==='('){const e=expr();if(tk[i++]!==')')no();return{t:'p',e}}
    if(t==='√')return{t:'r',e:potencia()};no()}
  function potencia(){let a=atomo();for(;;){if(ve()==='²'||ve()==='³'){a={t:'^',b:a,e:{t:'n',v:tk[i++]==='²'?'2':'3'}}}else if(ve()==='^'){i++;a={t:'^',b:a,e:atomo()}}else return a}}
  const empieza=t=>t!==undefined&&/^(\d|[a-z(√?□])/.test(t);
  function producto(){const f=[];if(ve()==='-'){i++;f.push({s:'−'})}f.push(potencia());
    for(;;){if(ve()==='·'||ve()===':'){const op=tk[i++];f.push({s:op});if(ve()==='-'){i++;f.push({s:'−'})}f.push(potencia())}else if(empieza(ve()))f.push(potencia());else return{t:'*',f}}}
  function termino(){let a=producto();while(ve()==='/'){i++;a={t:'*',f:[{t:'/',n:a,d:producto()}]}}return a}
  function expr(){const T=[];let s='';if(/^[-+±]$/.test(ve()))s=tk[i++];T.push({s,x:termino()});while(/^[-+±]$/.test(ve())){s=tk[i++];T.push({s,x:termino()})}return{t:'e',T}}
  const r=expr();if(i<tk.length)no();return r}
const tieneX=n=>n.t==='v'?true:n.t==='p'?tieneX(n.e):n.t==='e'?n.T.some(t=>tieneX(t.x)):n.t==='*'?n.f.some(f=>f.t&&tieneX(f)):n.t==='/'?tieneX(n.n)||tieneX(n.d):n.t==='^'?tieneX(n.b)||tieneX(n.e):n.t==='r'?tieneX(n.e):false;
/* quita los paréntesis de un numerador o denominador: la raya ya agrupa */
const sinPar=n=>n.t==='*'&&n.f.length===1&&n.f[0].t==='p'?n.f[0].e:n;
function pinta(n){
  if(n.t==='n'||n.t==='v')return n.t==='v'?'<i class="u5-v">'+n.v+'</i>':n.v;
  if(n.t==='p')return'('+pinta(n.e)+')';
  if(n.t==='r')return L().RZ(pinta(sinPar({t:'*',f:[n.e]})));
  if(n.t==='^')return pinta(n.b)+'<sup>'+pinta(n.e.t==='p'?n.e.e:n.e)+'</sup>';
  if(n.t==='/')return UDH.F(pinta(sinPar(n.n)),pinta(sinPar(n.d)));
  if(n.t==='*')return n.f.map((f,k)=>f.s?(f.s==='−'?'−':' '+f.s+' '):(k&&!n.f[k-1].s&&f.t==='n'?' · ':'')+pinta(f)).join('');
  return n.T.map((t,k)=>termSig(t,k)+pinta(t.x)).join('')}
const termSig=(t,k)=>{const s=t.s==='-'?'−':t.s;return!s?'':k?' '+s+' ':s};
const lado=(s,o)=>{const tk=lex(s);if(!tk.length)return'';let e;try{e=parse(tk)}catch(x){return String(s).replace(/-/g,'−')}
  if(!o.col)return pinta(e);
  return e.T.map((t,k)=>{const c='<span class="'+(tieneX(t.x)?'u5-inc':'u5-ind')+'">';return k?' '+(t.s==='-'?'−':t.s)+' '+c+pinta(t.x)+'</span>':c+termSig(t,k)+pinta(t.x)+'</span>'}).join('')};
const m=U5.m=(t,o)=>{o=o||{};return'<span class="u5-m">'+String(t).split('=').map(s=>lado(s.trim(),o)).join(' = ')+'</span>'};
U5.fr=(a,b)=>UDH.F(a,b);

/* ---------- Textos de pantalla ---------- */
U5.preg=h=>'<p class="preg">'+h+'</p>';
U5.linea=(h,cls)=>'<p class="xl u5-ln'+(cls?' '+cls:'')+'">'+h+'</p>';
U5.clave=h=>'<span class="u5-clave">'+h+'</span>';           /* palabra clave */
U5.si=h=>'<span class="u5-ok">✓ '+h+'</span>';
U5.no=h=>'<span class="u5-no">✗ '+h+'</span>';
U5.si_=(v,h)=>v?h:'<span style="visibility:hidden">'+h+'</span>';   /* ocupa su sitio aunque no se vea */

/* ---------- Cadena de ecuaciones alineada por el = ----------
   pasos: [['2x+3 = 11',''],['2x = 8','− 3 en los dos'],['x = 4',': 2 en los dos']] (la primera es el enunciado; sin «=» la línea sale entera).
   o.n: cuántas líneas se ven (todas por defecto) · o.act: índice de la línea en curso (negrita; las anteriores atenuadas) · o.col · o.mal: índice de una línea falsa (✗) */
F5.lineas=(pasos,o)=>{o=o||{};const n=o.n==null?pasos.length:o.n,act=o.act;
  return'<div class="u5-lineas">'+pasos.map((p,k)=>{const q=String(p[0]).split('='),c=(k<n?'':' u5-oc')+(act!=null&&k===act?' u5-act':act!=null&&k<act?' u5-ya':'')+(o.mal===k?' u5-mal':'');
    const izq=q.length===2?m(q[0].trim(),o):m(p[0],o),der=q.length===2?m(q[1].trim(),o):'';
    return'<div class="u5-l'+c+'"><span class="u5-et">'+(p[1]||'')+'</span><span class="u5-izq">'+izq+'</span><span class="u5-ig">'+(q.length===2?'=':'')+'</span><span class="u5-der">'+der+(o.mal===k?' <b class="u5-no">✗</b>':'')+'</span></div>'}).join('')+'</div>'};

/* ---------- Ejercicio resuelto: uno por página, un paso por «Paso ▶» ----------
   U5.cadena({ …campos de pantalla (id, sub, ep, kick, titulo, min, g, nota…),
     pasos:[[ec, etiqueta],…]            (o cadenas:[pasos, pasos] para dos seguidas),
     enun:'texto de la pregunta' (opcional), concl:html o r=>html (franja final, sale al pulsar «Siguiente»),
     rev: n.º de pulsaciones de «Siguiente» además de P1 (1 por defecto; sin contar la copia),
     todo: pulsación a partir de la cual se ve la cadena entera (1 por defecto),
     antes:r=>html, despues:r=>html, col:false para no colorear, mal:índice de línea falsa })
   «Paso ▶» solo está disponible mientras r < todo. */
U5.cadena=o=>{const C=o.cadenas||[o.pasos],nr=o.rev==null?1:o.rev,todo=o.todo==null?1:o.todo,col=o.col!==false;
  const ej=C.map(p=>({q:m(p[0][0]),pasos:p.slice(1).map(x=>x[1]||'')}));
  const p=Object.assign({solo:1,parte:1},o,{ej,ejHasta:todo-1,rev:Array(nr).fill(''),
    cuerpo:(r,st)=>(o.enun?U5.preg(o.enun):'')+(o.antes?o.antes(r):'')+'<div class="u5-cadenas">'+C.map((pp,k)=>{const ver=r>=todo,v=ver?pp.length:1+(st?st.n[k]:0);
        return'<div class="u5-cad" data-ek="'+k+'">'+F5.lineas(pp,{n:v,act:ver||v===1?null:v-1,col,mal:o.mal})+'</div>'}).join('')+'</div>'+
      (o.concl?U5.si_(r>=(o.conclEn==null?todo:o.conclEn),'<p class="box u5-concl">'+(typeof o.concl==='function'?o.concl(r):o.concl)+'</p>'):'')+(o.despues?o.despues(r):'')});
  ['pasos','cadenas','concl','enun','antes','despues','todo','col','mal','conclEn'].forEach(k=>delete p[k]);
  return p};

/* ---------- Pregunta bisagra: opc = [['A', html, correcta, motivo],…] ---------- */
U5.bisagra=o=>{const opc=o.opc,p=Object.assign({solo:1,parte:1,titulo:'Pregunta bisagra',min:2,
    cuerpo:r=>U5.preg(o.preg)+L().opciones(opc,r),rev:['']},o);delete p.opc;delete p.preg;return p};

/* ---------- «Ahora tú»: ejercicios = ['3x-5 = 10', …] (o html si o.html); sols = ['x = 5', …] salen en la segunda pulsación ---------- */
U5.tu=o=>{const E=o.ejercicios,S=o.sols,p=Object.assign({solo:1,parte:1,titulo:'Ahora tú',min:8,rev:[''],
    cuerpo:r=>U5.preg(o.enun||'Resuelve en tu cuaderno y comprueba.')+'<ol class="u5-tu" type="a">'+E.map((e,k)=>'<li><span class="u5-enun">'+(o.html?e:m(e))+'</span>'+
      (S?U5.si_(r>=1,'<span class="u5-sep"></span><span class="u5-sol">'+S[k]+'</span>'):'')+'</li>').join('')+'</ol>'},o);
  ['ejercicios','sols','enun','html'].forEach(k=>delete p[k]);return p};

/* ---------- Portada de bloque: índice de la unidad, copias y deberes del libro ---------- */
U5.portada=o=>{const p=Object.assign({sub:'portada',parte:1,min:1,kick:'UD5: Ecuaciones',
    cuerpo:L().idxU(o.bloque,o.copias)+(o.libro?L().MU('En el libro: '+o.libro+'.'):'')+(o.deberes?'<p class="box"><b>Deberes</b> (libro): '+o.deberes+'</p>':'')},o);
  ['bloque','copias','libro','deberes'].forEach(k=>delete p[k]);return p};

/* ---------- Hueco de animación o de juego (lo rellena ud5/animaciones/ o ud5/juegos.js) ----------
   U5.hueco({id,…, anim:'balanza', cuerpo:r=>html}) · Mientras no haya nada registrado en U5.ANIM[id] o U5.JUEGO[id], se ve el dibujo quieto de «cuerpo». */
U5.ANIM={};U5.JUEGO={};
U5.hueco=o=>{const base=o.cuerpo||'',reg=()=>U5.ANIM[o.id]||U5.JUEGO[o.id];
  return Object.assign({solo:1,parte:1},o,{cuerpo:r=>reg()?reg()(r):(typeof base==='function'?base(r):base)})};
})();
