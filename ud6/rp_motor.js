(function(root){
'use strict';
const REG=window.RPREG||{};
/* Epígrafes válidos: se ignora cualquier epígrafe que empiece por «R» (repaso de unidades anteriores) */
const eps=()=>(REG.EPS||[]).filter(e=>typeof e==='string'&&e.charAt(0)!=='R');
const clsDe=it=>REG.TCLS[it.ep+'|'+it.tp]||'c1';
const T0={rec:60,c1:100,c2:150},CL={rec:'Reconocer',c1:'Cálculo 1 paso',c2:'Cálculo 2+ pasos'};
const T_LEE=15,T_TRANS=30,T_REEX=90,T_MIN=20,N_CAL=5;

/* Genera un ítem del epígrafe ep evitando los tipos ya usados (cls: solo tipos de esa clase y sin repetir tipo) */
function gen(ep,usados,cls){const L=REG.GEN[ep];if(!L)return null;usados=usados||[];
  for(let pass=0;pass<(cls?1:2);pass++){const pool=(pass===0?L.filter(g=>usados.indexOf(g.tp)<0):L).filter(g=>!cls||clsDe({ep:ep,tp:g.tp})===cls);if(!pool.length)continue;
    for(let t=0;t<60;t++){const it=REG.pick(pool).f();if(it)return it}}
  return null}

/* El número de preguntas no se fija al empezar: se piden una a una mientras quede tiempo (ver «cabe»), hasta N_MAX.
   fuente(hasta): epígrafes desde el primero hasta «hasta», en este orden: último, penúltimo y resto barajado; al agotarse, vuelta a empezar.
   siguiente(soloRec) devuelve un ítem que no haya salido ya, o null si no quedan (soloRec: solo de la clase «reconocer»). */
const N_MAX=15;
function fuente(hasta){const el=eps(),i=el.indexOf(hasta),cand=el.slice(0,i<0?el.length:i+1),cola=[],tps=[],vistos={};
  if(cand.length){cola.push(cand[cand.length-1]);if(cand.length>1)cola.push(cand[cand.length-2]);
    REG.shuf(cand.slice(0,Math.max(0,cand.length-2))).forEach(e=>cola.push(e))}
  let k=0;
  return function(soloRec){
    for(let v=0;v<cola.length;v++){const ep=cola[k%cola.length];k++;
      for(let t=0;t<8;t++){const it=gen(ep,tps,soloRec?'rec':undefined)||(soloRec?gen(ep,[],'rec'):null);if(!it)break;
        const id=it.q+'|'+it.o.find(o=>o.ok).p;if(vistos[id])continue;vistos[id]=1;tps.push(it.tp);return it}}
    return null}}
/* Segundos previstos para una pregunta antes de saber el ritmo de la clase: leer, pensar, votar y corregir */
const coste=(cl,tr)=>T_LEE+(tr?tr(cl):T0[cl])+T_TRANS;
/* Ritmo de esta RP: lo que han tardado las preguntas hechas entre lo que estaba previsto para ellas */
const ritmo=(real,prev)=>prev>0?Math.min(1.5,Math.max(0.15,real/prev)):1;
/* ¿Cabe otra de la clase cl en los segundos que quedan? Se admite pasarse hasta un 20 % de esa pregunta */
const cabe=(cl,resto,r,tr)=>resto>0&&coste(cl,tr)*r*0.8<=resto;

const API={EPS:REG.EPS,ETQ:REG.ETQ,GEN:REG.GEN,gen:gen,fuente:fuente,coste:coste,ritmo:ritmo,cabe:cabe,N_MAX:N_MAX,clsDe:clsDe,T0:T0};
if(typeof module!=='undefined'&&module.exports)module.exports=API;
root.RPMOD=API;

/* ================= interfaz (solo si existe el puente de la app) ================= */
if(typeof window!=='undefined'&&window.__FPP_H&&typeof document!=='undefined')try{ui(window.__FPP_H)}catch(e){try{console.error('rp_mod',e)}catch(_){}}

function ui(H){
  const LS=H.LS,LET=['A','B','C'],PRE=(window.APP&&APP.pre)||((window.APP&&APP.id)+'-');
  const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const gid=g=>String(g||'sin').replace(/[^A-Za-z0-9]/g,'');
  const z2=x=>String(x).padStart(2,'0');
  const hoy=()=>{const d=new Date();return d.getFullYear()+'-'+z2(d.getMonth()+1)+'-'+z2(d.getDate())};
  const fmt=s=>{s=Math.max(0,Math.round(s));return Math.floor(s/60)+':'+z2(s%60)};
  const calGet=()=>{try{return LS.get(PRE+'rp-cal',{})||{}}catch(e){return{}}};
  const mediana=a=>{const b=a.slice().sort((x,y)=>x-y),m=b.length>>1;return b.length%2?b[m]:Math.round((b[m-1]+b[m])/2)};
  const calN=c=>(calGet()[c]||[]).length;
  const tResp=c=>{const a=(calGet()[c]||[]).slice(-15);return a.length>=N_CAL?mediana(a):T0[c]};
  /* solo cuenta si es una clase real (registro activo) y la pregunta duró al menos T_MIN s */
  const calibra=(c,s)=>{if(!H.getReg()||H.TEST||!(s>=T_MIN))return;try{const o=calGet();o[c]=(o[c]||[]).concat([Math.round(s)]).slice(-30);LS.set(PRE+'rp-cal',o)}catch(e){}};
  const css='.rp-ov{position:fixed;inset:0;z-index:9000;background:var(--bg);color:var(--fg);display:flex;flex-direction:column;font-family:var(--font);line-height:1.3;font-size:calc(clamp(16px,min(1.75vw,2.9vh),34px)*var(--rpk,1))}'+
  '.rp-top{flex:none;display:flex;align-items:center;justify-content:space-between;gap:1em;padding:.3em 1em;background:var(--band);color:var(--band-fg);font-size:.9em}'+
  '.rp-x{background:transparent;border:1px solid currentColor;color:inherit;border-radius:.4em;padding:.15em .7em}'+
  '.rp-body{flex:1;min-height:0;overflow:auto;padding:.7em 1.4em;display:flex;flex-direction:column;gap:.6em}'+
  '.rp-body h1{margin:0;font-size:1.5em}.rp-body p{margin:0}.rp-m{color:var(--muted);font-size:.9em}'+
  '.rp-row{display:flex;gap:.6em;flex-wrap:wrap;align-items:center}'+
  '.rp-b{background:var(--surface);border:1px solid var(--rule);border-radius:.5em;padding:.4em 1em;font-size:1.05em}'+
  '.rp-b.on{background:var(--band);color:var(--band-fg);border-color:var(--band)}'+
  '.rp-body input[type=number],.rp-body select{background:var(--surface);border:1px solid var(--rule);border-radius:.4em;padding:.25em .5em;font-size:1.05em;color:var(--fg)}'+
  '.rp-body input[type=number]{width:5em}'+
  '.rp-nav{flex:none;display:flex;gap:.8em;align-items:center;padding:.45em 1.2em;border-top:1px solid var(--line);background:var(--bg)}'+
  '.rp-main{background:var(--band);color:var(--band-fg);border:0;border-radius:.5em;padding:.45em 1.4em;font-size:1.15em;font-weight:600}'+
  '.rp-sec{background:transparent;border:1px solid var(--rule);border-radius:.5em;padding:.4em 1em;color:var(--fg);text-decoration:none}'+
  '.rp-sm{padding:.05em .5em;font-size:.85em}'+
  '.rp-q{font-size:2.2em;line-height:1.5;margin:auto 0;text-align:center}'+
  '.rp-qs{font-size:1.75em;line-height:1.4;text-align:center}'+
  '.rp-t{font-variant-numeric:tabular-nums;font-size:1.5em;color:var(--muted);text-align:center}'+
  '.rp-os{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.7em;align-items:stretch}'+
  '.rp-o{display:flex;flex-direction:column;gap:.35em;border:2px solid var(--line);border-radius:.6em;padding:.45em .7em;background:var(--surface);min-width:0}'+
  '.rp-oh{display:flex;align-items:center;gap:.6em;min-height:3em}'+
  '.rp-oh>b{flex:none;width:1.9em;height:1.9em;border-radius:50%;background:var(--band);color:var(--band-fg);display:flex;align-items:center;justify-content:center;font-size:1.15em}'+
  '.rp-oh .tx{flex:1;font-size:2.25em;line-height:1.25;overflow-wrap:anywhere;text-align:center}'+
  '.rp-o.ok{border-color:var(--ok);background:var(--ok-bg)}.rp-o.ok .rp-oh>b{background:var(--ok);color:var(--ok-bg)}'+
  '.rp-o.no{border-color:var(--no);background:var(--no-bg)}.rp-o.no .rp-oh>b{background:var(--no);color:var(--no-bg)}'+
  '.rp-ex{border:2px solid var(--rule);border-radius:.6em;padding:.45em .8em;background:var(--bg);font-size:1.05em}'+
  '.rp-ex ul{list-style:none;margin:.3em 0 0;padding:0;display:flex;flex-direction:column;gap:.2em}'+
  '.rp-ex li.ok b{color:var(--ok)}.rp-ex li.no b{color:var(--no)}'+
  '.rp-nn{font-size:.95em;font-variant-numeric:tabular-nums}'+
  '.rp-bar{height:.45em;background:var(--line);border-radius:.3em;overflow:hidden;margin-top:.15em}.rp-bar i{display:block;height:100%;background:var(--band)}'+
  '.rp-o.ok .rp-bar i{background:var(--ok)}.rp-o.no .rp-bar i{background:var(--no)}'+
  '.rp-in{display:flex;align-items:center;gap:.5em;margin-top:auto;font-size:.9em}.rp-in input{flex:1;width:auto!important;font-size:1.5em!important;text-align:center}'+
  '.rp-info{display:flex;flex-wrap:wrap;gap:.4em 1.4em;align-items:center;font-size:.95em}'+
  '.rp-qq{display:inline-block;min-width:2.2em;border:1px dashed var(--rule);border-radius:.4em;padding:.05em .4em;font-size:1.3em;text-align:center;background:var(--surface);font-weight:600}'+
  '.rp-warn{color:var(--no);font-weight:600}'+
  '.rp-re,.rp-ok2{border:2px solid var(--no);background:var(--no-bg);border-radius:.6em;padding:.45em .8em;font-size:1.05em}'+
  '.rp-ok2{border-color:var(--ok);background:var(--ok-bg)}'+
  '.rp-tb{border-collapse:collapse;width:100%;font-size:1em}.rp-tb th,.rp-tb td{border:1px solid var(--line);padding:.3em .55em;text-align:left}'+
  '.rp-tb tr.re td{background:var(--no-bg)}'+
  '.rpf{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.1;margin:0 .12em}'+
  '.rpf i{font-style:normal;padding:0 .2em}.rpf i:first-child{border-bottom:.07em solid currentColor}'+
  '.rpo{text-decoration:overline}'+
  '.rpb{margin-left:.7rem;padding:.12rem .7rem;border-radius:99px;border:1px solid currentColor;background:transparent;color:inherit;font-size:.85rem}'+
  '.rp-gc{font-variant-numeric:tabular-nums;font-weight:600;border:1px solid currentColor;border-radius:99px;padding:.05em .8em}'+
  '.rp-gc.amb{background:#f5b301;color:#000;border-color:#f5b301}.rp-gc.rojo{background:var(--no);color:var(--no-bg);border-color:var(--no)}'+
  '.rp-t.cd{font-size:2.8em;font-weight:600;color:var(--fg)}.rp-t.cd.amb{color:#b45309}.rp-t.cd.rojo{color:var(--no)}';

  let ov=null,st=null,tmr=null;
  const groups=()=>(window.APP&&Array.isArray(APP.grupos)?APP.grupos:[]).slice();
  const actual=()=>{try{return H.RG.grupo()}catch(e){return null}};
  const nDef=g=>22;   /* [VERIFICAR ratio] */
  const nGet=g=>{const v=LS.get(PRE+'rp-n-'+gid(g),null);return v>0?v:nDef(g)};
  /* Epígrafe hasta el que se ha dado: el guardado, o la pantalla más avanzada del registro de ese grupo */
  function hastaDef(g){let sug=null;
    try{const L=Object.values(LS.get(PRE+'reg',{})).filter(d=>d&&d.grupo===g).sort((a,b)=>(b.ini||0)-(a.ini||0));
      for(const d of L){const fr=H.RG.frontera(d);if(fr&&eps().indexOf(fr.ep)>=0){sug=fr.ep;break}}}catch(e){}
    const sv=LS.get(PRE+'rp-h-'+gid(g),null);
    return{sug:sug,val:sug||(eps().indexOf(sv)>=0?sv:eps()[0]),guardado:sv}}

  function stop(){if(tmr){clearInterval(tmr);tmr=null}}
  /* segundos de RP gastados sin contar la reexplicación (que va contra el colchón) */
  const ub=()=>{const n=Date.now();return(n-st.t0-st.tre-(st.step==='k'&&st.re?n-st.kt0:0))/1000};
  function tickAll(){if(!ov||!st||!st.t0)return;const n=Date.now(),gc=ov.querySelector('#rp-gc');
    if(gc&&st.pb){const rest=st.pb-ub(),cls=rest<=0?'rojo':rest<=st.pb*0.2?'amb':'';
      gc.className='rp-gc '+cls;
      gc.textContent='RP: '+(rest>=0?'quedan '+fmt(rest):'+'+fmt(-rest)+' sobre el presupuesto')}
    const nx=ov.querySelector('#rp-nx');
    if(nx&&st.step==='k'){const txt=hayOtra()?'Siguiente →':'Resumen';if(nx.textContent!==txt)nx.textContent=txt}
    const tt=ov.querySelector('#rp-tt');
    if(tt&&st.step==='q'){const el=st.acum+(st.pausa?0:n-st.last),tot=st.pvq+st.extra,rem=tot-el/1000;
      if(rem>0){tt.className='rp-t cd'+(rem<=Math.max(10,tot*0.2)?' amb':'');tt.textContent=(st.pausa?'En pausa: ':'Tiempo para pensar: ')+fmt(Math.ceil(rem))}
      else{tt.className='rp-t cd rojo';tt.textContent='Tiempo: +'+fmt(Math.floor(-rem));if(!st.beeped){st.beeped=true;try{H.exBeep()}catch(e){}}}}}
  /* ¿queda tiempo y sitio para otra? El ritmo incluye la pregunta en curso, con la lectura de la explicación */
  const ritmoAhora=()=>{const it=st.items[st.i],d=Math.max(0,ub()-st.ini);return ritmo(st.real+d,st.prev+coste(clsDe(it),tResp))};
  const hayOtra=()=>st.items.length<N_MAX&&cabe('rec',st.pb-ub(),ritmoAhora(),tResp);
  /* pide la siguiente pregunta; si la que toca es larga y ya no cabe, busca una de reconocer */
  function otra(){const r=ritmoAhora(),resto=st.pb-ub();if(!hayOtra())return false;
    let it=st.sig(false);if(!it||!cabe(clsDe(it),resto,r,tResp))it=st.sig(true);
    if(!it)return false;
    st.real+=Math.max(0,ub()-st.ini);st.prev+=coste(clsDe(st.items[st.i]),tResp);st.items.push(it);return true}
  function close(){stop();if(ov){ov.remove();ov=null}st=null;document.removeEventListener('keydown',key,true);window.removeEventListener('resize',encaja);
    if(location.hash==='#rp')try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}}
  function key(e){if(!ov)return;const t=e.target&&e.target.tagName;if(t==='INPUT'||t==='SELECT'||t==='TEXTAREA')return;
    const adv=e.code==='Space'||e.key==='ArrowRight'||e.key==='Enter',otras=e.key==='ArrowLeft'||e.key==='PageUp'||e.key==='PageDown';
    if(!adv&&!otras)return;e.stopPropagation();
    if(adv&&t!=='BUTTON'){const b=ov.querySelector('.rp-main');if(b){e.preventDefault();b.click()}}}
  function open(){
    if(ov)return;
    if(!document.getElementById('rp-css')){const s=document.createElement('style');s.id='rp-css';s.textContent=css;document.head.appendChild(s)}
    ov=document.createElement('div');ov.className='rp-ov';document.body.appendChild(ov);window.addEventListener('resize',encaja);
    const gs=groups(),g0=actual()||(gs.length===1?gs[0]:null);
    st={step:'setup',g:g0,items:[],i:0,res:[],rid:Date.now(),t0:null};
    document.addEventListener('keydown',key,true);pinta()}

  function cab(tit,sub){return'<div class="rp-top"><div><b>'+tit+'</b> <span>'+sub+'</span></div><span id="rp-gc" class="rp-gc"></span><button class="rp-x" type="button" id="rp-x">✕ Cerrar</button></div>'}
  function pinta(){stop();if(!ov)return;
    if(st.step==='setup')setup();else if(st.step==='q')paso_q();else if(st.step==='c')paso_c();else if(st.step==='k')paso_k();else if(st.step==='sum')resumen();
    if(st.step==='q'||st.step==='c'||st.step==='k'){tmr=setInterval(tickAll,250);tickAll()}
    encaja()}
  /* Si el contenido no cabe en la pantalla, reduce el tamaño de letra del panel hasta que quepa (mínimo 60 %) */
  function encaja(){if(!ov)return;let k=1;ov.style.setProperty('--rpk','1');const b=ov.querySelector('.rp-body');if(!b)return;
    while(b.scrollHeight>b.clientHeight+1&&k>0.6){k=Math.round((k-0.04)*100)/100;ov.style.setProperty('--rpk',String(k))}}
  function enlaza(){const x=ov.querySelector('#rp-x');if(x)x.onclick=close}

  function setup(){
    const gs=groups(),dsv=st.g?LS.get(PRE+'rp-d-'+gid(st.g),null):null,dur=dsv===10?10:5,hd=st.g?hastaDef(st.g):{val:eps()[0],sug:null};
    ov.innerHTML=cab('RP de inicio','Preparar')+
    '<div class="rp-body"><h1>Preparar la RP</h1>'+
    '<div><p class="rp-m">Grupo</p><div class="rp-row">'+gs.map(g=>'<button type="button" class="rp-b'+(g===st.g?' on':'')+'" data-g="'+esc(g)+'">'+esc(g)+'</button>').join('')+'</div></div>'+
    '<div><p class="rp-m">Alumnado presente que responde</p><div class="rp-row"><input type="number" id="rp-n" aria-label="Alumnado presente que responde" min="1" max="40" value="'+(st.g?nGet(st.g):'')+'"><span class="rp-m">Se usa para calcular los «sin respuesta» y el 25 %.</span></div></div>'+
    '<div><p class="rp-m">Contenido dado hasta (inclusive)</p><div class="rp-row"><select id="rp-h" aria-label="¿Hasta dónde habéis llegado?">'+eps().map(e=>'<option value="'+e+'"'+(e===hd.val?' selected':'')+'>'+e+' '+REG.ETQ[e]+'</option>').join('')+'</select>'+
    '<span class="rp-m" id="rp-hs">'+(hd.sug?'Propuesto por el registro de clase.':'Elígelo a mano.')+'</span></div></div>'+
    '<p class="rp-m">Tiempo por pregunta (inicial → medido): '+['rec','c1','c2'].map(c=>CL[c]+' '+T0[c]+' s → '+(calN(c)>=N_CAL?tResp(c)+' s (n='+calN(c)+')':'sin calibrar (n='+calN(c)+'/'+N_CAL+')')).join('; ')+'</p>'+(H.TEST||!H.getReg()?'<p class="rp-warn">Esta sesión no guarda en el registro (modo prueba o navegador sin marcar como docente).</p>':'')+
    '<p class="rp-m">Las preguntas no se fijan al empezar: salen de una en una mientras quede tiempo, hasta '+N_MAX+'. Cuanto antes se responda, más salen.</p>'+
    '</div><div class="rp-nav">'+[5,10].map(m=>'<button type="button" class="'+(m===dur?'rp-main':'rp-sec')+'" id="rp-go'+m+'"'+(st.g?'':' disabled style="opacity:.5"')+'>RP '+m+' min</button>').join('')+'</div>';
    enlaza();
    ov.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{st.g=b.dataset.g;setup()});
    const lanza=m=>{if(!st.g)return;const n=Math.max(1,Math.min(60,parseInt(ov.querySelector('#rp-n').value,10)||nDef(st.g))),h=ov.querySelector('#rp-h').value;
      LS.set(PRE+'rp-n-'+gid(st.g),n);LS.set(PRE+'rp-h-'+gid(st.g),h);LS.set(PRE+'rp-d-'+gid(st.g),m);
      st.pr=n;st.hasta=h;st.dur=m;st.sig=fuente(h);const p=st.sig(false);st.items=p?[p]:[];st.i=0;st.res=[];st.t0=Date.now();
      st.tre=0;st.salto=0;st.re=false;st.real=0;st.prev=0;st.pb=m*60;
      if(!st.items.length){ov.querySelector('#rp-hs').textContent='No se ha podido generar la RP; prueba con otro epígrafe.';return}
      st.step='q';pinta()};
    [5,10].forEach(m=>{const b=ov.querySelector('#rp-go'+m);if(b)b.onclick=()=>lanza(m)})}

  function cabq(sub){return cab('RP de inicio: '+esc(st.g),'Pregunta '+(st.i+1)+', ep. '+st.items[st.i].ep+(sub?', '+sub:''))}

  function paso_q(){const it=st.items[st.i],cl=clsDe(it);st.ini=ub();st.pvq=tResp(cl);st.extra=0;st.pausa=false;st.acum=0;st.last=Date.now();st.beeped=false;
    ov.innerHTML=cabq('')+'<div class="rp-body"><div class="rp-q">'+it.q+'</div><div class="rp-t cd" id="rp-tt"></div><div class="rp-row" style="justify-content:center"><button type="button" class="rp-sec rp-sm" id="rp-ps">Pausa</button><button type="button" class="rp-sec rp-sm" id="rp-p30">+30 s</button></div>'+'</div>'+
    '<div class="rp-nav"><button type="button" class="rp-main" id="rp-nx">Mostrar opciones</button><span class="rp-m">Espacio / → para avanzar</span></div>';
    enlaza();const tt=ov.querySelector('#rp-tt');
    const ps=ov.querySelector('#rp-ps'),p30=ov.querySelector('#rp-p30');
    ps.onclick=()=>{const n=Date.now();if(st.pausa){st.pausa=false;st.last=n;ps.textContent='Pausa'}else{st.acum+=n-st.last;st.pausa=true;ps.textContent='Seguir'}tickAll()};
    p30.onclick=()=>{st.extra+=30;st.beeped=false;tickAll()};
    ov.querySelector('#rp-nx').onclick=()=>{const n=Date.now();if(!st.pausa)st.acum+=n-st.last;st.pausa=true;st.sec=Math.round(st.acum/1000);calibra(cl,st.sec);st.cnt=[0,0,0];st.step='c';pinta()}}

  const opcs=(it,fn)=>'<div class="rp-os">'+it.o.map((o,j)=>fn(o,j)).join('')+'</div>';
  const cabO=(o,j)=>'<div class="rp-oh"><b>'+LET[j]+'</b><span class="tx">'+o.h+'</span></div>';
  function paso_c(){const it=st.items[st.i];
    ov.innerHTML=cabq('')+'<div class="rp-body"><div class="rp-qs">'+it.q+'</div>'+
    opcs(it,(o,j)=>'<div class="rp-o">'+cabO(o,j)+'<label class="rp-in">Eligen la '+LET[j]+' <input type="number" min="0" max="60" value="'+(st.cnt[j]||0)+'" data-j="'+j+'"></label></div>')+
    '<div class="rp-info"><span>Sin respuesta («?»): <span class="rp-qq" id="rp-q">'+st.pr+'</span></span>'+
    '<span>Presentes: <b id="rp-pr">'+st.pr+'</b> <button type="button" class="rp-sec rp-sm" id="rp-pm">−1</button> <button type="button" class="rp-sec rp-sm" id="rp-pp">+1</button></span>'+
    '<span class="rp-m">Tarjeta o dedos a la vez; puño o nada = «?»</span></div><p id="rp-w" class="rp-warn"></p></div>'+
    '<div class="rp-nav"><button type="button" class="rp-main" id="rp-nx">Ver clave</button><span class="rp-m">Intro en una casilla también pasa a la clave</span></div>';
    enlaza();
    const inp=[].slice.call(ov.querySelectorAll('input[data-j]')),q=ov.querySelector('#rp-q'),w=ov.querySelector('#rp-w'),pr=ov.querySelector('#rp-pr');
    const upd=()=>{inp.forEach((x,j)=>{st.cnt[j]=Math.max(0,parseInt(x.value,10)||0)});const s=st.cnt[0]+st.cnt[1]+st.cnt[2];q.textContent=Math.max(0,st.pr-s);pr.textContent=st.pr;
      w.textContent=s>st.pr?'La suma ('+s+') supera a los presentes ('+st.pr+'). Corrige los números o los presentes.':''};
    const sig=()=>{upd();if(st.cnt[0]+st.cnt[1]+st.cnt[2]>st.pr)return;st.step='k';guardaItem();pinta()};
    inp.forEach(x=>{x.oninput=upd;x.onfocus=()=>x.select();x.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();sig()}}});
    ov.querySelector('#rp-pm').onclick=()=>{st.pr=Math.max(1,st.pr-1);upd()};ov.querySelector('#rp-pp').onclick=()=>{st.pr=Math.min(60,st.pr+1);upd()};
    ov.querySelector('#rp-nx').onclick=sig;upd();inp[0].focus()}

  /* resultado del ítem actual */
  function resItem(){const it=st.items[st.i],ci=it.o.findIndex(o=>o.ok),n=st.cnt,s=n[0]+n[1]+n[2];
    return{ep:it.ep,tp:it.tp,c:LET[ci],n:[n[0],n[1],n[2],Math.max(0,st.pr-s)],pr:st.pr,s:st.sec,pv:st.pvq,rx:0,o:it.o.map(o=>o.c),ci:ci}}
  function guardaItem(){const r=resItem();st.res[st.i]=r;
    if(r.n[0]+r.n[1]+r.n[2]===0)return;   /* si no se ha anotado nada, no se registra */
    if(H.TEST||!H.getReg())return;
    try{const o=LS.get(PRE+'reg',{}),id=hoy()+'_'+gid(st.g),d=o[id]||{v:3,id:id,fecha:hoy(),grupo:st.g,blq:[],ini:Date.now(),fin:Date.now(),ag:{},dud:{},tm:{},mod:0,envAt:0,nEnv:0,rp:[],rps:[]};
      const k=st.rid+'_'+st.i;d.rp=(d.rp||[]).filter(x=>x.k!==k);d.rp.push({k:k,ep:r.ep,tp:r.tp,c:r.c,n:r.n,pr:r.pr,s:r.s,o:r.o,pv:r.pv,rx:r.rx||0});
      d.mod=Date.now();d.fin=Date.now();o[id]=d;LS.set(PRE+'reg',o);st.reg=id}catch(e){}}

  const pct=(a,b)=>b>0?Math.round(100*a/b):0;
  const fallan=r=>r.pr-r.n[r.ci];
  const reexp=r=>r.pr>0&&fallan(r)/r.pr>=0.25;
  const masElegido=(it,r)=>{let mx=-1;it.o.forEach((o,j)=>{if(!o.ok&&r.n[j]>0&&(mx<0||r.n[j]>r.n[mx]))mx=j});return mx};
  /* Recuadro que sale siempre al descubrir la clave, aunque acierten todos: la regla, por qué la correcta lo es y por qué no las otras */
  function explica(it){const ci=it.o.findIndex(o=>o.ok),teo=(REG.TEO||{})[it.ep+'|'+it.tp];
    const li=(j,cls,tit,tx)=>'<li class="'+cls+'"><b>'+LET[j]+' '+tit+'</b> '+tx+'</li>';
    return'<div class="rp-ex">'+(teo?'<p><b>Recuerda:</b> '+teo+'</p>':'')+'<ul>'+li(ci,'ok','sí.',it.pasos)+
      it.o.map((o,j)=>o.ok?'':li(j,'no','no.',o.w)).join('')+'</ul></div>'}
  function paso_k(){const it=st.items[st.i],r=st.res[st.i],tot=r.n[0]+r.n[1]+r.n[2],bad=fallan(r),re=reexp(r),mx=masElegido(it,r),sinMas=r.n[3]>(mx>=0?r.n[mx]:0);st.re=re&&tot>0;st.kt0=Date.now();
    const cifras='Aciertan <b>'+r.n[r.ci]+'</b> de '+r.pr+' ('+pct(r.n[r.ci],r.pr)+' %); sin respuesta <b>'+r.n[3]+'</b> ('+pct(r.n[3],r.pr)+' %)';
    ov.innerHTML=cabq('clave')+'<div class="rp-body"><div class="rp-qs">'+it.q+'</div>'+
    opcs(it,(o,j)=>'<div class="rp-o '+(o.ok?'ok':'no')+'">'+cabO(o,j)+
      '<div class="rp-nn">'+r.n[j]+' ('+pct(r.n[j],r.pr)+' %)<div class="rp-bar"><i style="width:'+pct(r.n[j],r.pr)+'%"></i></div></div>'+
      '</div>')+explica(it)+
    (tot===0?'<p class="rp-m">No has anotado respuestas: este ítem no se guarda.</p>':
     re?'<div class="rp-re"><b>Reexplicar</b>: '+cifras+'; fallan o no responden '+pct(bad,r.pr)+' % (umbral 25 %). Colchón previsto: '+fmt(T_REEX)+' (no cuenta contra el presupuesto de la RP).'+
       (mx>=0&&!sinMas?' Error más elegido: <b>'+LET[mx]+'</b>.':' La mayoría no responde: probablemente no saben por dónde empezar.')+'</div>':
     '<div class="rp-ok2"><b>Seguir</b>: '+cifras+'; fallan o no responden '+pct(bad,r.pr)+' % (por debajo del 25 %).</div>')+
    '</div><div class="rp-nav"><button type="button" class="rp-main" id="rp-nx">'+'Siguiente →</button><button type="button" class="rp-sec" id="rp-fin">Terminar la RP</button></div>';
    enlaza();
    const sale=sigue=>{if(st.re){const d=Date.now()-st.kt0;st.tre+=d;r.rx=Math.round(d/1000);guardaItem()}st.re=false;if(sigue&&otra()){st.i++;st.step='q'}else st.step='sum';pinta()};
    ov.querySelector('#rp-nx').onclick=()=>sale(true);
    ov.querySelector('#rp-fin').onclick=()=>{st.salto=hayOtra()?1:0;sale(false)}}

  function cierraRP(u,n){if(H.TEST||!H.getReg()||!st.reg)return;try{const o=LS.get(PRE+'reg',{}),d=o[st.reg];if(!d)return;d.rps=(d.rps||[]).filter(x=>x.k!==st.rid);d.rps.push({k:st.rid,pb:st.pb,t:u,rx:Math.round(st.tre/1000),sk:st.salto?1:0,n:n,d:st.dur});d.mod=Date.now();d.fin=Date.now();o[st.reg]=d;LS.set(PRE+'reg',o)}catch(e){}}
  function resumen(){const rs=st.res.filter(Boolean),min=Math.round((Date.now()-st.t0)/60000),ubs=Math.round(((Date.now()-st.t0)-st.tre)/1000);cierraRP(ubs,rs.length);
    let rec=null,link='';
    if(!H.TEST&&H.getReg()&&st.reg){try{rec=LS.get(PRE+'reg',{})[st.reg]}catch(e){}}
    if(rec&&H.RG){try{link=H.RG.enlace(rec)}catch(e){}}
    ov.innerHTML=cab('RP de inicio: '+esc(st.g),'Resumen')+'<div class="rp-body"><h1>Resumen: '+min+' min de aula</h1><p class="rp-m">Presupuesto '+fmt(st.pb)+', usado '+fmt(ubs)+(st.tre?', reexplicación '+fmt(st.tre/1000):'')+(st.salto?', terminada antes de tiempo':'')+'</p>'+
    '<table class="rp-tb"><tr><th>#</th><th>Epígrafe</th><th>Aciertan</th><th>Sin respuesta</th><th>Error más elegido</th><th>Decisión</th><th>Tiempo real / prev.</th></tr>'+
    rs.map((r,i)=>{const it=st.items[i],mx=masElegido(it,r),re=reexp(r)&&(r.n[0]+r.n[1]+r.n[2]>0);
      return'<tr class="'+(re?'re':'')+'"><td>'+(i+1)+'</td><td>'+r.ep+' '+REG.ETQ[r.ep]+'</td><td>'+pct(r.n[r.ci],r.pr)+' %</td><td>'+pct(r.n[3],r.pr)+' %</td><td>'+(mx>=0?esc(it.o[mx].c):'—')+'</td><td>'+(r.n[0]+r.n[1]+r.n[2]===0?'sin datos':re?'Reexplicar':'Seguir')+'</td><td>'+r.s+' s / '+(r.pv!=null?r.pv:'—')+' s</td></tr>'}).join('')+'</table>'+
    '<p class="rp-m">'+(H.TEST||!H.getReg()?'Modo prueba / navegador sin marcar como docente: no se ha guardado nada.':'Guardado en el registro del día ('+esc(st.g)+'), pendiente de enviar junto con el tiempo de la clase.')+'</p>'+
    '<div class="rp-row">'+(link?'<a class="rp-sec" id="rp-env" target="_blank" rel="noopener" href="'+esc(link)+'">Enviar ahora al registro</a><button type="button" class="rp-sec" id="rp-ya">Ya enviado ✓</button><button type="button" class="rp-sec" id="rp-cp">Copiar registro</button>':'')+'</div><p id="rp-msg" class="rp-m"></p></div>'+
    '<div class="rp-nav"><button type="button" class="rp-main" id="rp-new">Nueva RP</button><button type="button" class="rp-sec" id="rp-end">Cerrar</button></div>';
    enlaza();
    const msg=ov.querySelector('#rp-msg');
    ov.querySelector('#rp-new').onclick=()=>{st.step='setup';st.rid=Date.now();st.reg=null;pinta()};
    ov.querySelector('#rp-end').onclick=close;
    const ya=ov.querySelector('#rp-ya'),cp=ov.querySelector('#rp-cp');
    if(ya)ya.onclick=()=>{try{H.RG.marcaEnviado(st.reg);msg.textContent='Marcado como enviado.'}catch(e){msg.textContent='No se ha podido marcar.'}};
    if(cp)cp.onclick=()=>{try{navigator.clipboard.writeText(H.RG.texto(rec)).then(()=>{msg.textContent='Registro copiado.'},()=>{msg.textContent='No se ha podido copiar.'})}catch(e){msg.textContent='No se ha podido copiar.'}}}

  /* punto de entrada: botón en la banda superior (solo docente) y #rp */
  function pill(){const host=document.querySelector('.top .brand')||document.querySelector('.top'),b=document.getElementById('rp-btn'),on=!!(H.getReg()||H.TEST)&&eps().length>0;
    if(!host)return;if(on&&!b){const x=document.createElement('button');x.type='button';x.id='rp-btn';x.className='rpb';x.textContent='RP';x.title='RP de inicio';x.onclick=e=>{e.stopPropagation();open()};host.appendChild(x);
      if(!document.getElementById('rp-css')){const s=document.createElement('style');s.id='rp-css';s.textContent=css;document.head.appendChild(s)}}
    else if(!on&&b)b.remove()}
  pill();setInterval(pill,2000);
  const hh=()=>{if((location.hash||'')==='#rp'&&(H.getReg()||H.TEST)&&eps().length>0)open()};window.addEventListener('hashchange',hh);hh();
}
})(typeof window!=='undefined'?window:globalThis);
