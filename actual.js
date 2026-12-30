/* Unidad que se está dando en clase. El número se cambia solo en actual.json; de ahí lo leen también la portada y la temporización.
   Portada: resalta su tarjeta. Página de una unidad posterior (udN/): avisa al entrar de que no se ha empezado. Si el archivo no se puede leer, no hace nada. */
(()=>{'use strict';
const base=document.currentScript.src,el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e};
const css=t=>document.head.appendChild(el('style','',t));
function portada(n){
  const u=[...document.querySelectorAll('.u')].find(x=>x.querySelector('.num').textContent===String(n));if(!u)return;
  css('.u.ahora{background:var(--soft);border:2px solid var(--band);padding:11px 15px}.u.ahora small{align-self:start;font-size:1rem;font-weight:700;color:var(--acc)}');
  u.classList.add('ahora');u.appendChild(el('small','','Ahora estamos en esta unidad'))}
function aviso(n,esta){
  css('.act-dlg{box-sizing:border-box;width:min(34rem,calc(100vw - 2rem));max-height:calc(100dvh - 2rem);padding:1.4rem;background:var(--bg);color:var(--fg);border:1px solid var(--rule);border-radius:.7rem}'+
    '.act-dlg::backdrop{background:rgba(0,0,0,.55)}.act-dlg h2{font-size:1.5rem;line-height:1.25;margin:0 0 .75rem}.act-dlg p{font-size:1.2rem;margin:0 0 1.4rem}'+
    '.act-dlg div{display:flex;flex-wrap:wrap;gap:.75rem}.act-dlg .btn{display:inline-flex;align-items:center;justify-content:center;flex:1 1 auto;min-height:44px;text-decoration:none}');
  const d=el('dialog','act-dlg'),h=el('h2','','La unidad '+esta+' todavía no la hemos empezado'),b=el('div'),ir=el('a','btn pri','Ir a la unidad '+n),sigue=el('button','btn','Entrar en la unidad '+esta);
  h.id='act-t';d.setAttribute('aria-labelledby',h.id);ir.href=new URL('ud'+n+'/',base).href;sigue.type='button';sigue.onclick=()=>d.close();
  b.append(ir,sigue);d.append(h,el('p','','Ahora estamos en la unidad '+n+'.'),b);
  // Las teclas no llegan a la app, que pasa de página con las flechas
  d.addEventListener('keydown',e=>e.stopPropagation());d.addEventListener('close',()=>d.remove());
  document.body.appendChild(d);d.showModal()}
fetch(new URL('actual.json',base),{cache:'no-cache'}).then(r=>r.json()).then(a=>{
  const n=a.unidad,m=location.pathname.match(/\/ud(\d+)\//);if(!Number.isInteger(n))return;
  if(!m)portada(n);else if(+m[1]>n)aviso(n,+m[1])}).catch(()=>{});
})();
