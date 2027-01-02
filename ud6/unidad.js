/* UD6 Mt · piezas comunes de las pantallas (se carga tras fuera.js y antes de figuras.js y los bloques).
   U6.m escribe matemáticas desde texto plano; U6.cadena hace un ejercicio resuelto por pasos; U6.portada, U6.bisagra, U6.tu, U6.hueco. */
(function(){
'use strict';
const F6=window.F6=window.F6||{};
const U6=window.U6={};
const L=()=>UDH.L;

/* ---------- Matemáticas desde texto ----------
   '2(x+3)-(x-1)/4 = x^2 + 5x'. Multiplicación: «·» o pegado (2x). «/» dibuja la fracción en vertical (todo el término anterior arriba).
   o.col: términos con x en morado, con y en naranja y números en turquesa. Si algo no se entiende, sale el texto tal cual. */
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
const tiene=(n,v)=>n.t==='v'?n.v===v:n.t==='p'?tiene(n.e,v):n.t==='e'?n.T.some(t=>tiene(t.x,v)):n.t==='*'?n.f.some(f=>f.t&&tiene(f,v)):n.t==='/'?tiene(n.n,v)||tiene(n.d,v):n.t==='^'?tiene(n.b,v)||tiene(n.e,v):n.t==='r'?tiene(n.e,v):false;
/* quita los paréntesis de un numerador o denominador: la raya ya agrupa */
const sinPar=n=>n.t==='*'&&n.f.length===1&&n.f[0].t==='p'?n.f[0].e:n;
function pinta(n){
  if(n.t==='n'||n.t==='v')return n.t==='v'?'<i class="u6-v">'+n.v+'</i>':n.v;
  if(n.t==='p')return'('+pinta(n.e)+')';
  if(n.t==='r')return L().RZ(pinta(sinPar({t:'*',f:[n.e]})));
  if(n.t==='^')return pinta(n.b)+'<sup>'+pinta(n.e.t==='p'?n.e.e:n.e)+'</sup>';
  if(n.t==='/')return UDH.F(pinta(sinPar(n.n)),pinta(sinPar(n.d)));
  if(n.t==='*')return n.f.map((f,k)=>f.s?(f.s==='−'?'−':' '+f.s+' '):(k&&!n.f[k-1].s&&f.t==='n'?' · ':'')+pinta(f)).join('');
  return n.T.map((t,k)=>termSig(t,k)+pinta(t.x)).join('')}
const termSig=(t,k)=>{const s=t.s==='-'?'−':t.s;return!s?'':k?' '+s+' ':s};
const lado=(s,o)=>{const tk=lex(s);if(!tk.length)return'';let e;try{e=parse(tk)}catch(x){return String(s).replace(/-/g,'−')}
  if(!o.col)return pinta(e);
  return e.T.map((t,k)=>{const c='<span class="'+(tiene(t.x,'y')?'u6-y':tiene(t.x,'x')?'u6-inc':'u6-ind')+'">';return k?' '+(t.s==='-'?'−':t.s)+' '+c+pinta(t.x)+'</span>':c+termSig(t,k)+pinta(t.x)+'</span>'}).join('')};
const m=U6.m=(t,o)=>{o=o||{};return'<span class="u6-m">'+String(t).split('=').map(s=>lado(s.trim(),o)).join(' = ')+'</span>'};
U6.fr=(a,b)=>UDH.F(a,b);

/* ---------- Sistema: dos ecuaciones alineadas por el = y una llave a la izquierda ----------
   U6.sis('x + y = 10', 'x − y = 2', o) · o.col: colorea · o.num: rotula ① y ② · o.act: 0 o 1, ecuación destacada */
U6.sis=(a,b,o)=>{o=o||{};const fila=(e,k)=>{const q=String(e).split('='),c=o.act===k?' class="u6-act"':'';
    return'<span'+c+'>'+m(q[0].trim(),o)+'</span><span'+c+'>=</span><span'+c+'>'+m((q[1]||'').trim(),o)+'</span>'+(o.num?'<span class="u6-num">'+'①②'[k]+'</span>':'')};
  return'<span class="u6-sis"><svg class="u6-llave" viewBox="0 0 12 100" preserveAspectRatio="none" aria-hidden="true"><path d="M11 1C4 1 7 8 7 25S7 47 1 50C7 53 7 58 7 75S4 99 11 99"/></svg>'+
    '<span class="u6-sisg'+(o.num?' num':'')+'">'+fila(a,0)+fila(b,1)+'</span></span>'};

/* ---------- Textos de pantalla ---------- */
U6.preg=h=>'<p class="preg">'+h+'</p>';
U6.linea=(h,cls)=>'<p class="xl u6-ln'+(cls?' '+cls:'')+'">'+h+'</p>';
U6.clave=h=>'<span class="u6-clave">'+h+'</span>';           /* palabra clave */
U6.si=h=>'<span class="u6-ok">✓ '+h+'</span>';
U6.no=h=>'<span class="u6-no">✗ '+h+'</span>';
U6.si_=(v,h)=>v?h:'<span style="visibility:hidden">'+h+'</span>';   /* ocupa su sitio aunque no se vea */

/* ---------- Cadena de ecuaciones alineada por el = ----------
   pasos: [['2x+3 = 11',''],['2x = 8','− 3 en los dos'],['x = 4',': 2 en los dos']] (la primera es el enunciado; sin «=» la línea sale entera).
   o.n: cuántas líneas se ven (todas por defecto) · o.act: índice de la línea en curso (negrita; las anteriores atenuadas) · o.col · o.mal: índice de una línea falsa (✗) */
F6.lineas=(pasos,o)=>{o=o||{};const n=o.n==null?pasos.length:o.n,act=o.act;
  return'<div class="u6-lineas">'+pasos.map((p,k)=>{const q=String(p[0]).split('='),c=(k<n?'':' u6-oc')+(act!=null&&k===act?' u6-act':act!=null&&k<act?' u6-ya':'')+(o.mal===k?' u6-mal':'');
    const izq=q.length===2?m(q[0].trim(),o):m(p[0],o),der=q.length===2?m(q[1].trim(),o):'';
    return'<div class="u6-l'+c+'"><span class="u6-et">'+(p[1]||'')+'</span><span class="u6-izq">'+izq+'</span><span class="u6-ig">'+(q.length===2?'=':'')+'</span><span class="u6-der">'+der+(o.mal===k?' <b class="u6-no">✗</b>':'')+'</span></div>'}).join('')+'</div>'};

/* ---------- Ejercicio resuelto: uno por página, un paso por «Paso ▶» ----------
   U6.cadena({ …campos de pantalla (id, sub, ep, kick, titulo, min, g, nota…),
     pasos:[[ec, etiqueta],…]            (o cadenas:[pasos, pasos] para dos seguidas),
     enun:'texto de la pregunta' (opcional), concl:html o r=>html (franja final, sale al pulsar «Siguiente»),
     rev: n.º de pulsaciones de «Siguiente» además de P1 (1 por defecto; sin contar la copia),
     todo: pulsación a partir de la cual se ve la cadena entera (1 por defecto),
     antes:r=>html, despues:r=>html, col:false para no colorear, mal:índice de línea falsa })
   «Paso ▶» solo está disponible mientras r < todo. */
U6.cadena=o=>{const C=o.cadenas||[o.pasos],nr=o.rev==null?1:o.rev,todo=o.todo==null?1:o.todo,col=o.col!==false;
  const ej=C.map(p=>({q:m(p[0][0]),pasos:p.slice(1).map(x=>x[1]||'')}));
  const p=Object.assign({solo:1,parte:1},o,{ej,ejHasta:todo-1,rev:Array(nr).fill(''),
    cuerpo:(r,st)=>(o.enun?U6.preg(o.enun):'')+(o.antes?o.antes(r):'')+'<div class="u6-cadenas">'+C.map((pp,k)=>{const ver=r>=todo,v=ver?pp.length:1+(st?st.n[k]:0);
        return'<div class="u6-cad" data-ek="'+k+'">'+F6.lineas(pp,{n:v,act:ver||v===1?null:v-1,col,mal:o.mal})+'</div>'}).join('')+'</div>'+
      (o.concl?U6.si_(r>=(o.conclEn==null?todo:o.conclEn),'<p class="box u6-concl">'+(typeof o.concl==='function'?o.concl(r):o.concl)+'</p>'):'')+(o.despues?o.despues(r):'')});
  ['pasos','cadenas','concl','enun','antes','despues','todo','col','mal','conclEn'].forEach(k=>delete p[k]);
  return p};

/* ---------- Pregunta bisagra: opc = [['A', html, correcta, motivo],…] ---------- */
U6.bisagra=o=>{const opc=o.opc,p=Object.assign({solo:1,parte:1,titulo:'Pregunta bisagra',min:2,
    cuerpo:r=>U6.preg(o.preg)+L().opciones(opc,r),rev:['']},o);delete p.opc;delete p.preg;return p};

/* ---------- «Ahora tú»: ejercicios = ['3x-5 = 10', …] (o html si o.html); sols = ['x = 5', …] salen en la segunda pulsación ---------- */
U6.tu=o=>{const E=o.ejercicios,S=o.sols,p=Object.assign({solo:1,parte:1,titulo:'Ahora tú',min:8,rev:[''],
    cuerpo:r=>U6.preg(o.enun||'Resuelve en tu cuaderno y comprueba.')+'<ol class="u6-tu" type="a">'+E.map((e,k)=>'<li><span class="u6-enun">'+(o.html?e:m(e))+'</span>'+
      (S?U6.si_(r>=1,'<span class="u6-sep"></span><span class="u6-sol">'+S[k]+'</span>'):'')+'</li>').join('')+'</ol>'},o);
  ['ejercicios','sols','enun','html'].forEach(k=>delete p[k]);return p};

/* ---------- Portada de bloque: índice de la unidad, copias y deberes del libro ---------- */
U6.portada=o=>{const p=Object.assign({sub:'portada',parte:1,min:1,kick:'UD6: Sistemas de ecuaciones',
    cuerpo:L().idxU(o.bloque,o.copias)+(o.libro?L().MU('En el libro: '+o.libro+'.'):'')+(o.deberes?'<p class="box"><b>Deberes</b> (libro): '+o.deberes+'</p>':'')},o);
  ['bloque','copias','libro','deberes'].forEach(k=>delete p[k]);return p};

/* ---------- Hueco de animación o de juego (lo rellena ud6/animaciones/ o ud6/juegos.js) ----------
   U6.hueco({id,…, anim:'balanza', cuerpo:r=>html}) · Mientras no haya nada registrado en U6.ANIM[id] o U6.JUEGO[id], se ve el dibujo quieto de «cuerpo». */
U6.ANIM={};U6.JUEGO={};
U6.hueco=o=>{const base=o.cuerpo||'',reg=()=>U6.ANIM[o.id]||U6.JUEGO[o.id];
  return Object.assign({solo:1,parte:1},o,{cuerpo:r=>reg()?reg()(r):(typeof base==='function'?base(r):base)})};
})();

/* UD6 Mt · piezas compartidas por los bloques 3 a 5: ejercicio resuelto con el sistema a la vista. */
(function(){
'use strict';
const m=U6.m,S=U6.sis;
/* «[ec1; ec2]» dibuja un sistema; lo demás, una línea de la cadena */
const sis=(t,o)=>{const p=t.replace(/^\[|\]$/g,'').split(';');return S(p[0].trim(),p[1].trim(),o)};
const linea=(t,o)=>t.charAt(0)==='['?sis(t,o):m(t,o);
/* Cadena fija, sin «Paso ▶»: se ven las n primeras líneas. pasos = [[texto, etiqueta]] */
const cadena=(pasos,n)=>'<ol class="u6-pasos">'+pasos.map((p,k)=>'<li class="'+(k<n?'':'u6-oc')+'"><span class="u6-et">'+(p[1]||'')+'</span><span class="u6-der">'+linea(p[0])+'</span></li>').join('')+'</ol>';
/* Comprobaciones finales */
const comps=(c,v)=>U6.si_(v,'<p class="u6-comp">'+c.map(x=>U6.si(m(x))).join(' <span class="u6-sep"></span> ')+'</p>');
/* Ejercicio con «Paso ▶»: o.sist = sistema fijo, o.pasos = cadena, o.comp = comprobaciones.
   o.plantea: el sistema no se ve hasta el primer paso (en los problemas, escribirlo es el ejercicio) · o.fig: html o v=>html (v, pasos vistos) */
U6.res=o=>{const e=o.plantea?1:0,n=o.pasos.length+e,p=Object.assign({solo:1,parte:1},o,{
    ej:[{q:sis(o.sist),pasos:(e?['planteo']:[]).concat(o.pasos.map(x=>x[1]||''))}],ejHasta:0,rev:[''],
    cuerpo:(r,st)=>{const v=r>=1?n:(st?st.n[0]:0);
      return(o.preg?(o.preg.length>90?'<p class="u6-largo">'+o.preg+'</p>':U6.preg(o.preg)):'')+'<div class="u6-res"><div class="u6-fijo">'+U6.si_(v>=e,sis(o.sist))+(o.fig?'<div>'+(typeof o.fig==='function'?o.fig(v):o.fig)+'</div>':'')+'</div><div class="u6-cad" data-ek="0">'+cadena(o.pasos,v-e)+'</div></div>'+
        comps(o.comp||[],r>=1)+(o.concl?U6.si_(r>=1,'<p class="box u6-concl">'+o.concl+'</p>'):'')}});
  ['sist','pasos','comp','concl','preg','fig','plantea'].forEach(k=>delete p[k]);return p};
U6.cad=cadena;U6.comps=comps;U6.s=sis;
})();
