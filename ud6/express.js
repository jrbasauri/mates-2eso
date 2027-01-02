/* UD6 Mt · express.js: modo «Repaso exprés» (sesiones de 15/30/45/60 min en el cuaderno, rondas de 3 ejercicios + 1 reto).
   Se carga DESPUÉS de banco.js. No toca motor.js ni banco.js: usa los generadores de UDH.EXT (que ya vetan los valores reservados) y
   añade una tarjeta en «Preparar el examen» con un observador del DOM. Tiempos por tipo: [INFERENCIA], por verificar en clase. */
(function(){'use strict';
const H=window.UDH;if(!H||!H.EXT)return;
const $=(s,r)=>(r||document).querySelector(s);

/* ---------- datos del modo: tipo → [nivel 1-3, segundos de resolver, segundos de corregir] [VERIFICAR con clase real] ---------- */
const TIPOS={'lineal':[1,30,15],'solec':[1,40,20],'completapar':[1,50,20],'tabla':[1,60,25],'comprueba':[1,60,25],'despeja':[1,40,20],'tablas':[2,120,35],'cuantas':[2,60,25],'quequeda':[2,60,25],'metodo':[2,40,20],'plantea':[2,90,35],'error':[2,120,45],'sentido':[2,90,40],'sustitucion':[2,150,45],'igualacion':[2,150,45],'reduccion':[2,140,45],'reducciondoble':[3,180,50],'ordenar':[3,180,50],'problema':[3,180,50]};
const NUCLEO=[['comprueba','sustitucion','reduccion'],['igualacion','plantea','problema']];
/* 15 minutos: solo lo esencial; si sobra tiempo, se repite uno de estos con otros números */
const ESENCIAL=['comprueba','sustitucion','reduccion','plantea'];
const RONDAS=[[1,1,1,2],[1,2,1,3],[1,2,2,3],[2,2,3,3],[2,3,3,3]];
const DURS=[15,30,45,60];
const EXTRA_RETO=25,MIN_TRAB=120,MAX_RONDAS=12;

/* «Solo con lo dado»: hasta qué bloque se ha visto en clase (se recuerda en el dispositivo) */
const TOPE=((window.APP||{}).pre||'')+'xp-tope';
const BLQ=()=>(((window.APP||{}).indice)||[]).map(b=>b[0]);
const tope=()=>{try{return localStorage.getItem(TOPE)||''}catch(e){return''}};
const dado=k=>{const t=tope(),T=H.EXT.find(x=>x.id===k),B=BLQ();return!t||!T||!T.cq||B.indexOf(T.cq)<=B.indexOf(t)};
const TP=()=>Object.keys(TIPOS).filter(k=>H.EXT.some(t=>t.id===k)&&dado(k));
const rnd=()=>Math.random();
const sum=(a,i)=>a.reduce((s,k)=>s+TIPOS[k][i],0);
const costeRonda=(ex,reto)=>({trab:Math.max(MIN_TRAB,sum(ex,1)),corr:sum(ex,2)+(reto?EXTRA_RETO:0)});

/* ---------- plan por minutos: presupuesto B = min·60 + 90 s, hasta 12 rondas ---------- */
function plan(min){
  const B=min*60+90,L=[],usados=new Set(),ids=TP();let t=0;
  const pick=(lv,en)=>{for(const l of [lv,lv-1,lv+1,lv-2,lv+2]){
    let c=ids.filter(k=>TIPOS[k][0]===l&&!en.has(k));const nu=c.filter(k=>!usados.has(k));if(nu.length)c=nu;
    if(c.length)return c[Math.floor(rnd()*c.length)]}return null};
  if(min===15){const E=ESENCIAL.filter(k=>ids.includes(k));
    for(const ex of [E.slice(0,2),E.slice(2)]){if(!ex.length)continue;const c=costeRonda(ex,false);if(t+c.trab+c.corr>B)break;t+=c.trab+c.corr;L.push({ex,reto:null,nucleo:true,trab:c.trab,corr:c.corr})}
    const k=E[Math.floor(rnd()*E.length)];if(k){const c=costeRonda([k],false);if(t+c.trab+c.corr<=B){t+=c.trab+c.corr;L.push({ex:[k],reto:null,nucleo:true,trab:c.trab,corr:c.corr})}}
    return{min,B,rondas:L,seg:t}}
  for(let r=0;r<MAX_RONDAS;r++){
    let ex,reto=null,nucleo=r<2&&NUCLEO[r].some(k=>ids.includes(k));
    if(nucleo){ex=NUCLEO[r].filter(k=>ids.includes(k))}
    else{const niv=RONDAS[Math.min(r,RONDAS.length-1)],en=new Set();ex=[];
      for(let i=0;i<3;i++){const k=pick(niv[i],en);if(k){en.add(k);ex.push(k)}}
      reto=pick(niv[3],en)}
    let c=costeRonda(ex,!!reto),ok=t+c.trab+c.corr<=B;
    if(!ok&&reto){reto=null;c=costeRonda(ex,false);ok=t+c.trab+c.corr<=B}
    if(!ok&&ex.length>2){ex=ex.slice(0,2);c=costeRonda(ex,false);ok=t+c.trab+c.corr<=B}
    if(!ok)break;
    ex.forEach(k=>usados.add(k));if(reto)usados.add(reto);t+=c.trab+c.corr;
    L.push({ex,reto,nucleo,trab:c.trab,corr:c.corr})}
  return{min,B,rondas:L,seg:t}}

/* ---------- contenido de un ejercicio ---------- */
function gen(id){const T=H.EXT.find(t=>t.id===id);const ex=T.gen();return{id,nom:T.nom,ex,res:TIPOS[id][1],cor:TIPOS[id][2],marca:null}}
function enun(it){const ex=it.ex;let h=ex.q();
  if(ex.kind==='vf')h+='<ol class="xp-vf">'+ex.items.map(x=>'<li>'+x.t+'</li>').join('')+'</ol>';
  if(ex.ops)h+='<ol class="xp-ops" type="a">'+ex.ops.map(o=>'<li>'+o+'</li>').join('')+'</ol>';
  return h}
function resTxt(it){const ex=it.ex;let r=ex.solTxt==null?'':String(ex.solTxt);
  if(ex.ops)r='abcdefgh'[ex.sol]+') '+r;
  if(ex.unit&&r.indexOf(ex.unit)<0)r+=' '+ex.unit;return r}
function pasosHTML(it){const ex=it.ex;
  if(ex.kind==='vf'){return'<ul class="xp-pasos xp-vfs">'+ex.items.map(x=>'<li><b>'+(x.v?'Verdadera':'Falsa')+'.</b> '+x.t+'<br><span class="xp-e">'+x.e+'</span></li>').join('')+'</ul>'}
  const txt=Array.isArray(ex.pasos);let st=[];if(!txt)try{st=ex.pasos?ex.pasos():[]}catch(e){st=[]}
  const body='<ol class="xp-pasos">'+(txt?ex.pasos.map(x=>'<li>'+x+'</li>'):st.map(s=>'<li>'+(s.que?'<span class="xp-que">'+s.que+'</span>':'')+'<div class="xp-ln">'+(s.lines&&s.lines.length?s.lines[s.lines.length-1]:'')+'</div></li>')).join('')+'</ol>';
  return body+'<div class="xp-res"><span class="xp-et">Resultado</span> '+resTxt(it)+'</div>'+(ex.modelo?'<div class="xp-modelo">'+ex.modelo+'</div>':'')}

/* ---------- CSS ---------- */
const CSS=`
#xp{position:fixed;inset:0;z-index:9999;background:var(--bg);color:var(--fg);display:flex;flex-direction:column;font-size:clamp(15px,min(1.5vw,2.6vh),30px);line-height:1.4}
#xp *{box-sizing:border-box}
#xp .xp-top{display:flex;align-items:center;flex-wrap:wrap;gap:.5em;padding:.45em .9em;background:var(--surface);border-bottom:1px solid var(--line)}
#xp .xp-rl{font-weight:700;margin-right:.5em}
#xp .xp-fi{font-size:1em;min-width:48px;min-height:48px;border:2px solid var(--rule);border-radius:.6em;padding:.1em .7em;font-weight:700;background:var(--bg);cursor:pointer}
#xp .xp-fi.on{background:var(--band);color:var(--band-fg);border-color:var(--band)}
#xp .xp-fi.v{background:var(--ok-bg);border-color:var(--ok-line);color:var(--ok)}
#xp .xp-fi.reto{border-style:dashed}
#xp .xp-fi.si{background:var(--ok-bg);border-color:var(--ok)}#xp .xp-fi.no{background:var(--no-bg);border-color:var(--no)}
#xp .xp-hint{flex:1;text-align:right;color:var(--muted);font-size:.9em}
#xp .xp-main{flex:1;min-height:0;overflow:auto;display:flex;flex-direction:column;justify-content:center;padding:1em 3.5vw}
#xp .xp-main.top{justify-content:flex-start}
#xp .xp-enun{font-size:1.35em;line-height:1.5;max-width:60em}
#xp .xp-enun p{margin:.35em 0}
#xp .xp-enun .xp-vf,#xp .xp-enun .xp-ops{margin:.4em 0;padding-left:1.5em}
#xp .xp-nav{display:flex;justify-content:space-between;align-items:center;gap:.6em;padding:.4em 1em}
#xp .xp-btn{font-size:1em;min-height:48px;padding:.4em 1.1em;border:2px solid var(--rule);background:var(--bg);color:var(--fg);border-radius:.6em;cursor:pointer}
#xp .xp-btn.pri{background:var(--band);color:var(--band-fg);border-color:var(--band)}
#xp .xp-btn[disabled]{opacity:.35;cursor:default}
#xp .xp-bar{display:flex;align-items:center;gap:.8em;padding:.5em 1em;background:var(--surface);border-top:1px solid var(--line);flex-wrap:wrap}
#xp .xp-clk{font-size:1.9em;font-weight:700;font-variant-numeric:tabular-nums;min-width:3em}
#xp .xp-clk.fin{color:var(--no)}
#xp .xp-prog{flex:1;min-width:6em;height:.6em;background:var(--line);border-radius:1em;position:relative}
#xp .xp-prog i{position:absolute;inset:0 auto 0 0;background:var(--band);border-radius:1em}
#xp .xp-prog b{position:absolute;top:-.2em;bottom:-.2em;width:2px;background:var(--rule)}
#xp .xp-cols{flex:1;min-height:0;overflow:auto;display:grid;grid-template-columns:minmax(0,5fr) minmax(0,6fr);grid-template-rows:auto auto 1fr;grid-template-areas:"e d" "m d" ". d";gap:1em 2.5vw;padding:1em 3.5vw;align-content:start}
#xp .xp-e{grid-area:e}#xp .xp-d{grid-area:d}#xp .xp-m{grid-area:m;display:flex;flex-direction:column;gap:.6em}
#xp .xp-e .xp-enun{font-size:1.25em}
#xp .xp-ok,#xp .xp-ko{font-size:1.2em;min-height:48px;padding:.6em;border-radius:.7em;font-weight:700;cursor:pointer;color:var(--fg)}
#xp .xp-ok{border:3px solid var(--ok);background:var(--ok-bg)}#xp .xp-ko{border:3px solid var(--no);background:var(--no-bg)}
#xp .xp-ok small,#xp .xp-ko small{display:block;font-weight:400;font-size:.7em;color:var(--muted)}
#xp .xp-instr{font-size:.9em;color:var(--muted);margin:0}
#xp ol.xp-pasos,#xp ul.xp-pasos{margin:0;padding-left:1.5em}
#xp .xp-pasos li{margin:.5em 0;font-size:1.1em}
#xp .xp-que{display:block}
#xp .xp-ln .exn{display:inline;white-space:normal}#xp .xp-ln .exn .fr{display:inline-flex}
#xp .xp-vfs li{margin:.6em 0}#xp .xp-e{}
#xp .xp-vfs .xp-e{font-size:.85em;color:var(--muted)}
#xp .xp-res{margin-top:.8em;padding:.6em 1em;border:3px solid var(--ok);background:var(--ok-bg);border-radius:.7em;font-size:1.35em;font-weight:700}
#xp .xp-res>.xp-et{font-size:.65em;text-transform:uppercase;letter-spacing:.05em;color:var(--ok);margin-right:.5em}
#xp .xp-modelo{margin-top:.8em;font-size:.95em}
#xp .xp-ini,#xp .xp-fin{flex:1;overflow:auto;padding:1.5em 3.5vw;display:flex;flex-direction:column;gap:1em;justify-content:center;align-items:center;text-align:center}
#xp .xp-tope{display:flex;gap:.5em;align-items:center;flex-wrap:wrap;justify-content:center}#xp .xp-tope select{font-size:1em;min-height:48px;max-width:100%;background:var(--bg);color:var(--fg);border:2px solid var(--rule);border-radius:.5em}
#xp .xp-mal{display:flex;flex-wrap:wrap;gap:.6em;justify-content:center}
#xp .xp-durs{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:.8em;width:min(100%,50em)}
#xp .xp-dur{font-size:1em;min-height:48px;border:3px solid var(--rule);background:var(--surface);border-radius:.8em;padding:.7em .4em;cursor:pointer;color:var(--fg)}
#xp .xp-dur b{display:block;font-size:1.8em}#xp .xp-dur span{font-size:.8em;color:var(--muted)}
#xp .xp-pausa{position:absolute;inset:auto 0 50% 0;text-align:center;font-size:2em;font-weight:700;color:var(--band);pointer-events:none}
@media (max-width:900px){
 #xp .xp-cols{grid-template-columns:minmax(0,1fr);grid-template-rows:none;grid-template-areas:"e" "d" "m";align-content:start}
 #xp .xp-m{position:sticky;bottom:0;background:var(--bg);flex-direction:row;padding:.5em 0;border-top:1px solid var(--line);z-index:2}
 #xp .xp-m button{flex:1}
 #xp .xp-m .xp-instr{display:none}
}
@media (max-width:700px){#xp .xp-durs{grid-template-columns:repeat(2,minmax(0,1fr))}#xp .xp-main{padding:.8em 4vw}#xp .xp-cols{padding:.8em 4vw}#xp .xp-hint{display:none}}
`;

/* ---------- estado y reloj ---------- */
let S=null,wake=null,ticker=null;
const mmss=s=>{s=Math.max(0,Math.ceil(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
const speed=()=>window.__XPSPEED||1;
function wakeOn(){try{if(navigator.wakeLock&&!wake)navigator.wakeLock.request('screen').then(w=>{wake=w;w.addEventListener('release',()=>{wake=null})}).catch(()=>{})}catch(e){}}
function wakeOff(){try{if(wake)wake.release()}catch(e){}wake=null}

function cierra(){if(ticker){clearInterval(ticker);ticker=null}const o=$('#xp');if(o)o.remove();const st=$('#xps');if(st)st.remove();
  document.removeEventListener('keydown',tecla,true);document.removeEventListener('visibilitychange',vis);document.documentElement.style.overflow='';wakeOff();S=null}
function vis(){if(document.visibilityState==='visible'&&S)wakeOn()}
function abre(){
  if($('#xp'))cierra();
  const st=document.createElement('style');st.id='xps';st.textContent=CSS;document.head.appendChild(st);
  const o=document.createElement('div');o.id='xp';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label','Repaso exprés');document.body.appendChild(o);
  document.documentElement.style.overflow='hidden';document.addEventListener('keydown',tecla,true);document.addEventListener('visibilitychange',vis);wakeOn();
  pantallaIni()}

/* ---------- pantalla inicial ---------- */
function pantallaIni(){
  if(ticker){clearInterval(ticker);ticker=null}
  const P=DURS.map(plan);S={fase:'ini',P};
  const B=((window.APP||{}).indice)||[],sel=B.length?'<label class="xp-tope">¿Hasta dónde habéis llegado en clase? <select id="xp-tope"><option value="">Toda la unidad</option>'+B.slice(2,-1).map(b=>'<option value="'+b[0]+'"'+(tope()===b[0]?' selected':'')+'>Bloque '+b[1]+': '+b[2]+'</option>').join('')+'</select></label>':'';
  $('#xp').innerHTML='<div class="xp-top"><span class="xp-rl">Repaso exprés</span><span style="flex:1"></span><button class="xp-btn" id="xp-x">Salir</button></div>'+
   '<div class="xp-ini"><h1 style="margin:0">¿Cuánto tiempo tienes?</h1>'+
   '<p style="max-width:40em;margin:0">Rondas de 2 o 3 ejercicios mezclados y un reto. Se hace todo <b>en el cuaderno</b>: al acabar el tiempo sale la corrección paso a paso y la marcas con otro color.</p>'+
   sel+'<div class="xp-durs">'+P.map((p,i)=>'<button class="xp-dur" data-i="'+i+'"><b>'+p.min+' min</b><span>'+p.rondas.length+' rondas, ~'+Math.round(p.seg/60)+' min</span></button>').join('')+'</div>'+
   '<p class="xp-hint" style="text-align:center;margin:0">Espacio: pausa. N: siguiente fase. Esc: salir.</p></div>';
  $('#xp-x').onclick=cierra;
  if($('#xp-tope'))$('#xp-tope').onchange=e=>{try{localStorage.setItem(TOPE,e.target.value)}catch(_){}pantallaIni()};
  $('#xp').querySelectorAll('.xp-dur').forEach(b=>b.onclick=()=>empieza(P[+b.dataset.i]))}

function empieza(p){S={fase:'trab',plan:p,r:0,i:0,rondas:[],pausa:false,t:0,dur:0,marcas:0,instr:true,nuevaRonda:null};ronda(0)}

/* ---------- ronda: trabajo → corrección ---------- */
function ronda(r){
  const R=S.plan.rondas[r];
  /* los tipos marcados con ✗ vuelven en la ronda siguiente, con otros números */
  const ids=R.ex.slice(),pend=(S.pend||[]).filter(k=>ids.indexOf(k)<0).slice(0,2);pend.forEach((k,j)=>{ids[ids.length-1-j]=k});S.pend=(S.pend||[]).filter(k=>pend.indexOf(k)<0&&ids.indexOf(k)<0);
  const items=ids.map(gen);if(R.reto)items.push(Object.assign(gen(R.reto),{reto:true}));
  S.r=r;S.R=Object.assign({},R,{ex:ids,trab:Math.max(MIN_TRAB,sum(ids,1))});S.items=items;S.n=ids.length;S.fase='trab';S.i=0;S.vistos=new Set([0]);S.t=0;S.dur=S.R.trab;S.pausa=false;
  S.ticks=[];let ac=0;ids.forEach(k=>{ac+=TIPOS[k][1];S.ticks.push(ac/S.dur)});S.ticks.pop();
  pinta()}
function corrige(){
  S.fase='corr';S.i=0;S.t=0;S.dur=S.R.corr;S.pausa=false;S.ticks=[];let ac=0;S.items.forEach(it=>{ac+=it.cor});S.ticks=[];ac=0;S.items.forEach((it,k)=>{ac+=it.cor;if(k<S.items.length-1)S.ticks.push(ac/S.dur)});pinta()}
function siguienteRonda(){if(S.r+1<S.plan.rondas.length)ronda(S.r+1);else fin()}
function fin(){
  if(ticker){clearInterval(ticker);ticker=null}S.fase='fin';
  let ok=0,no=0;const mal=[];Object.values(S.hechos||{}).forEach(h=>{if(h.m==='ok')ok++;else{no++;if(mal.indexOf(h.id)<0)mal.push(h.id)}});
  const nom=k=>H.EXT.find(t=>t.id===k).nom;
  $('#xp').innerHTML='<div class="xp-top"><span class="xp-rl">Repaso exprés: terminado</span></div><div class="xp-fin"><h1 style="margin:0">'+(ok+no?'Has marcado '+ok+' ✓ y '+no+' ✗':'Cuenta tus ✓')+'</h1>'+
   '<p style="margin:0">'+S.plan.rondas.length+' rondas hechas.'+(mal.length?' Te ha costado esto: practícalo ahora.':'')+'</p>'+(mal.length?'<div class="xp-mal">'+mal.map(k=>'<button class="xp-btn" data-pr="'+k+'">'+nom(k)+'</button>').join('')+'</div>':'')+'<div style="display:flex;gap:.8em;flex-wrap:wrap;justify-content:center"><button class="xp-btn pri" id="xp-otra">Otra tanda</button><button class="xp-btn" id="xp-x">Salir</button></div></div>'+
   '<div class="xp-bar"><span class="xp-hint" style="text-align:center">Nada de esto cuenta para nota.</span></div>';
  $('#xp-x').onclick=cierra;$('#xp-otra').onclick=pantallaIni;
  $('#xp').querySelectorAll('[data-pr]').forEach(b=>b.onclick=()=>{const k=b.dataset.pr;cierra();const c=document.querySelector('#app [data-ex="'+k+'"]');if(c)c.click()})}

function marca(m){const it=S.items[S.i];it.marca=m;(S.hechos=S.hechos||{})[S.r+'-'+S.i]={m,id:it.id};
  S.pend=(S.pend||[]).filter(k=>k!==it.id);if(m==='no')S.pend.push(it.id);
  if(S.i<S.items.length-1){S.i++;pinta()}else siguienteRonda()}

function chips(){return S.items.map((it,k)=>{
  const sim=k<S.n?['①','②','③'][k]:'★';let c='xp-fi'+(it.reto?' reto':'')+(k===S.i?' on':'');
  if(S.fase==='trab'&&k!==S.i&&S.vistos.has(k))c+=' v';if(S.fase==='corr'&&it.marca)c+=it.marca==='ok'?' si':' no';
  return'<button class="'+c+'" data-k="'+k+'" aria-label="'+(it.reto?'Reto':'Ejercicio '+(k+1))+'">'+sim+(S.fase==='corr'&&it.marca?(it.marca==='ok'?' ✓':' ✗'):'')+'</button>'}).join('')}

function pinta(){
  const o=$('#xp'),it=S.items[S.i],trab=S.fase==='trab';
  const ult=S.i===S.items.length-1,hayReto=S.items.length>S.n;
  const ron='Ronda '+(S.r+1)+' de '+S.plan.rondas.length+(S.R.nucleo?' (lo básico)':'');
  const barra='<div class="xp-bar"><span class="xp-clk" id="xp-clk"></span><div class="xp-prog" aria-hidden="true"><i id="xp-pb"></i>'+S.ticks.map(t=>'<b style="left:'+(t*100).toFixed(1)+'%"></b>').join('')+'</div>'+
   (trab?'<button class="xp-btn" id="xp-mas">+1 min</button>':'')+'<button class="xp-btn" id="xp-pa">⏸ Pausa</button><button class="xp-btn pri" id="xp-nx">'+(trab?'Ir a corrección':(S.r+1<S.plan.rondas.length?'Siguiente ronda':'Terminar'))+'</button><button class="xp-btn" id="xp-x">Salir</button></div>';
  if(trab){
    o.innerHTML='<div class="xp-top"><span class="xp-rl">'+ron+'</span>'+chips()+'<span class="xp-hint">Hazlo en el cuaderno</span></div>'+
     '<div class="xp-main"><div class="xp-enun">'+enun(it)+'</div></div>'+
     '<div class="xp-nav"><button class="xp-btn" id="xp-pr"'+(S.i===0?' disabled':'')+'>◀ Anterior</button><span>'+(it.reto?'Reto ★ (si has terminado antes)':'Ejercicio '+(S.i+1)+' de '+S.n+(hayReto?' + reto':''))+'</span><button class="xp-btn pri" id="xp-sg"'+(ult?' disabled':'')+'>Siguiente ▶</button></div>'+barra;
    $('#xp-pr').onclick=()=>va(S.i-1);$('#xp-sg').onclick=()=>va(S.i+1)}
  else{
    const prim=S.r===0&&S.i===0;
    o.innerHTML='<div class="xp-top"><span class="xp-rl">Corrección: '+ron+'</span>'+chips()+'<span class="xp-hint">'+(it.reto?'Reto ★':'Ejercicio '+(S.i+1)+' de '+S.n)+'</span></div>'+
     '<div class="xp-cols"><div class="xp-e"><div class="xp-enun">'+enun(it)+'</div></div><div class="xp-d">'+pasosHTML(it)+'</div>'+
     '<div class="xp-m">'+(prim?'<p class="xp-instr">Con otro color: ✓ si está bien; ✗ y escribe el paso correcto.</p>':'')+
     '<button class="xp-ok" id="xp-ok">✓ Bien'+(ult?'<small>'+(S.r+1<S.plan.rondas.length?'→ siguiente ronda':'→ terminar')+'</small>':'')+'</button><button class="xp-ko" id="xp-ko">✗ Corrijo'+(ult?'<small>'+(S.r+1<S.plan.rondas.length?'→ siguiente ronda':'→ terminar')+'</small>':'')+'</button></div></div>'+barra;
    $('#xp-ok').onclick=()=>marca('ok');$('#xp-ko').onclick=()=>marca('no')}
  o.querySelectorAll('.xp-fi').forEach(b=>b.onclick=()=>va(+b.dataset.k));
  if($('#xp-mas'))$('#xp-mas').onclick=()=>{S.dur+=60;S.ticks=[];o.querySelectorAll('.xp-prog b').forEach(x=>x.remove());tic()};
  $('#xp-pa').onclick=pausa;$('#xp-nx').onclick=avanza;$('#xp-x').onclick=cierra;
  if(!trab){const c=$('.xp-cols',o);if(c)c.scrollTop=0}
  arranca();tic()}
function va(k){if(S.fase==='corr'){if(k<0||k>=S.items.length)return;S.i=k;pinta();return}
  if(k<0||k>=S.items.length)return;S.i=k;S.vistos.add(k);pinta()}
function avanza(){if(!S)return;if(S.fase==='trab')corrige();else if(S.fase==='corr')siguienteRonda()}
function pausa(){if(!S||!S.fase||S.fase==='ini'||S.fase==='fin')return;S.pausa=!S.pausa;const b=$('#xp-pa');if(b)b.textContent=S.pausa?'▶ Seguir':'⏸ Pausa';tic()}
function arranca(){if(ticker)clearInterval(ticker);S.last=performance.now();ticker=setInterval(()=>{if(!S||S.fase==='ini'||S.fase==='fin')return;const n=performance.now();if(!S.pausa)S.t+=(n-S.last)/1000*speed();S.last=n;tic()},250)}
function tic(){if(!S||(S.fase!=='trab'&&S.fase!=='corr'))return;
  const rest=S.dur-S.t,c=$('#xp-clk'),pb=$('#xp-pb');
  if(c){c.textContent=(rest<0?'+':'')+mmss(Math.abs(rest));c.className='xp-clk'+(rest<0?' fin':'')}
  if(pb)pb.style.width=Math.min(100,S.t/S.dur*100)+'%';
  if(S.fase==='trab'&&rest<=0&&!S.pausa)corrige()}
function tecla(e){if(!S)return;const k=e.key;
  if(k==='Escape'){e.preventDefault();cierra();return}
  if(S.fase!=='trab'&&S.fase!=='corr')return;
  if(k===' '||k==='Spacebar'){e.preventDefault();pausa()}
  else if(k==='n'||k==='N'){e.preventDefault();avanza()}
  else if(S.fase==='trab'&&k==='ArrowRight'){e.preventDefault();va(S.i+1)}
  else if(S.fase==='trab'&&k==='ArrowLeft'){e.preventDefault();va(S.i-1)}}

/* ---------- entrada: tarjeta en «Preparar el examen», antes de «Practica por tipo» ---------- */
function inserta(){
  const app=$('#app');if(!app||$('#xp-card',app))return;
  const h=$('#ex-sim-h',app)||[...app.querySelectorAll('h2')].find(x=>x.textContent.trim()==='Entender');if(!h||!app.querySelector('[data-ex]'))return;
  const w=document.createElement('div');w.id='xp-card';
  w.innerHTML='<h2>2. Repaso exprés</h2><div class="card stack"><p><b>Sesiones de 15, 30, 45 o 60 minutos</b> en el cuaderno: rondas de 2 o 3 ejercicios mezclados y un reto, con reloj; al acabar el tiempo sale la corrección paso a paso.</p><p class="presets"><button type="button" class="btn pri" id="xp-go">Empezar un repaso exprés</button></p></div>';
  h.parentNode.insertBefore(w,h);$('#xp-go',w).onclick=abre}
const obs=new MutationObserver(()=>{try{inserta()}catch(e){}});
function init(){const app=$('#app');if(!app)return;obs.observe(app,{childList:true,subtree:true});inserta()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
if(/[?&](extest|xptest)/.test(location.search))window.__XP={TIPOS,NUCLEO,RONDAS,DURS,plan,gen,enun,pasosHTML,resTxt,abre,cierra,state:()=>S,costeRonda};
})();
