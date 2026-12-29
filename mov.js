const MOV=(()=>{
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,mem={},N=()=>document.getElementById('nav');
const el=(c,h,s)=>{const e=document.createElement('div');e.className=c;e.innerHTML=h||'';if(s)e.style.cssText=s;e.setAttribute('aria-hidden','true');document.body.append(e);return e};
const W=(y,a)=>`M0 ${y}q100-${a} 200 0t200 0 200 0 200 0V400H0z`;
// maré: enche o cartão conforme o dia é feito
function mare(id,p,novo){const n=Math.round((1-(.12+.62*Math.min(1,p)))*100),a=novo?100:mem[id]??100;mem[id]=n;return `<svg class="mare" viewBox="0 0 400 200" preserveAspectRatio="none" style="--a:${a}%;--b:${n}%"><path class="o1" d="${W(16,26)}" fill="#5eead4" opacity=".3"/><path class="o2" d="${W(20,30)}" fill="#3f93ff" opacity=".5"/><path class="o1 o3" d="${W(28,24)}" fill="#1550b8" opacity=".85"/></svg>`}
// o que está fora da tela espera para animar
let io;const go=new WeakMap();
function espera(m){io?.disconnect();if(calm||!('IntersectionObserver'in window))return;io=new IntersectionObserver(L=>L.forEach(x=>{if(x.isIntersecting){x.target.classList.replace('fora','ja');io.unobserve(x.target);go.get(x.target)?.forEach(f=>f());go.delete(x.target)}}),{rootMargin:'0px 0px 6% 0px'});
  const H=innerHeight;[...m.children].forEach(c=>{if(c.getBoundingClientRect().top>H*1.04){c.classList.add('fora');io.observe(c)}})}
function quando(e,f){const c=e.closest('.fora');if(!c)return f();go.set(c,[...(go.get(c)||[]),f])}
// respingo ao concluir uma série
function jato(x,y,t){if(calm)return;const e=el('jato',[...Array(12)].map((_,i)=>{const a=i/12*6.283+Math.random()*.4,r=44+Math.random()*46;return `<i style="--x:${(Math.cos(a)*r).toFixed(0)}px;--y:${(Math.sin(a)*r-22).toFixed(0)}px;background:${['#3f93ff','#a9d4ff','#5eead4'][i%3]};scale:${(.6+Math.random()).toFixed(2)}"></i>`}).join('')+(t?`<b>${t}</b>`:''),`left:${Math.min(innerWidth-62,x)}px;top:${y}px`);setTimeout(()=>e.remove(),1300)}
// onda que cobre a tela
function onda(f,d){if(calm){f();d?.();return}const e=el('vaga',`<svg viewBox="0 0 400 400" preserveAspectRatio="none"><path class="o2" d="${W(28,40)}" fill="#5eead4"/><path class="o1" d="${W(44,44)}" fill="#3f93ff"/><path class="o2" d="${W(64,38)}" fill="#0e2f78"/></svg>`);let ok=0;const meio=()=>{if(ok)return;ok=1;f();e.classList.add('sai');d?.()};setTimeout(meio,620);setTimeout(()=>e.remove(),1500)}
// troca de tela: a velha sai e a nova entra ao mesmo tempo. dir: fwd, bwd, entra, sai
const H=document.documentElement;let vez=0,pend=null;
function vai(dir,f,dia){pend?.();const m=document.getElementById('main'),limpa=()=>{m.style.transition=m.style.transform=m.style.opacity=''},cls=()=>m.classList.add('lado',...(dir==='bwd'||dir==='sai'?['esq']:[]));
  if(calm||!dir){limpa();return f()}
  const n=++vez;
  if(!document.startViewTransition){const x=dir==='bwd'||dir==='sai'?60:-60;let ok=0;const p=pend=()=>{if(ok)return;ok=1;pend=null;a?.cancel();limpa();f();cls()};let a;try{a=m.animate([{},{opacity:0,transform:`translateX(${x}px)`}],{duration:140,easing:'ease-in',fill:'forwards'});a.onfinish=p}catch{}setTimeout(p,170);return}
  H.dataset.vt=dir;H.toggleAttribute('data-dia',!!dia);let feito=0;const troca=pend=()=>{if(feito)return;feito=1;pend=null;limpa();f();cls()};
  let t;try{t=document.startViewTransition(troca)}catch{delete H.dataset.vt;return troca()}
  const fim=()=>{if(n===vez){delete H.dataset.vt;H.removeAttribute('data-dia')}};t.ready.catch(()=>{});t.updateCallbackDone.catch(()=>{});t.finished.then(fim,fim)}
// um elemento vira o outro na tela seguinte
function morf(de,para,f){pend?.();if(calm||!document.startViewTransition||!de)return f();const v=++vez;H.dataset.vt='foco';de.style.viewTransitionName='foco';let t;try{t=document.startViewTransition(()=>{f();const n=document.querySelector(para);if(n){n.style.viewTransitionName='foco'}})}catch{delete H.dataset.vt;return f()}
  const fim=()=>{if(v===vez)delete H.dataset.vt;document.querySelectorAll('[style*="view-transition"]').forEach(n=>n.style.viewTransitionName='')};t.ready.catch(()=>{});t.updateCallbackDone.catch(()=>{});t.finished.then(fim,fim)}
// menu com marcador que desliza
let nro;function menu(){const nav=N(),b=nav.querySelector('[aria-pressed=true]');if(!b)return;const p=()=>{const a=nav.querySelector('[aria-pressed=true]');nav.style.setProperty('--px',a.offsetLeft+'px');nav.style.setProperty('--pw',a.offsetWidth+'px')};p();if(!nro&&window.ResizeObserver){nro=new ResizeObserver(p);[...nav.children].forEach(c=>nro.observe(c));nro.observe(nav)}}
// gota no toque
if(!calm)addEventListener('pointerdown',e=>{if(!e.target.closest?.('button')||e.target.closest('button').disabled)return;const h=e.target.closest('dialog')||document.body,g=document.createElement('i');g.className='gota';g.style.cssText=`left:${e.clientX}px;top:${e.clientY}px`;if(h!==document.body)return;h.append(g);setTimeout(()=>g.remove(),600)},{passive:true});
// paralaxe do cartão grande
let r=0;if(!calm)addEventListener('scroll',()=>{if(r)return;r=requestAnimationFrame(()=>{r=0;const h=document.querySelector('.hero .scene');if(h)h.style.setProperty('--sc',Math.max(-30,Math.min(70,-h.parentNode.getBoundingClientRect().top*.22))+'px')})},{passive:true});
// deslizar o dedo
function dedo(m,f){let x,y,on=0,t0;const solta=()=>{m.style.transition='transform .25s,opacity .25s';m.style.transform=m.style.opacity='';setTimeout(()=>m.style.transition='',260);on=0};
  m.addEventListener('touchstart',e=>{on=0;if(e.touches.length>1||e.target.closest('.rail,input,select,textarea,.phone'))return;const t=e.touches[0];if(t.clientX<26||t.clientX>innerWidth-26)return;x=t.clientX;y=t.clientY;t0=Date.now();on=1},{passive:true});
  m.addEventListener('touchmove',e=>{if(!on)return;const t=e.touches[0],a=t.clientX-x,b=t.clientY-y;if(on===1){if(Math.abs(b)>12&&Math.abs(b)>Math.abs(a)){on=0;return}if(Math.abs(a)>14&&Math.abs(a)>1.6*Math.abs(b))on=2;else return}if(!calm){m.style.transform=`translateX(${a*.4}px)`;m.style.opacity=1-Math.min(.5,Math.abs(a)/500)}},{passive:true});
  m.addEventListener('touchend',e=>{if(on!==2){on=0;return}const a=e.changedTouches[0].clientX-x,ok=Math.abs(a)>70||Math.abs(a)>36&&Date.now()-t0<260;if(ok){on=0;vai(a<0?'fwd':'bwd',()=>f(a<0?1:-1),!document.getElementById('days').hidden)}else solta()},{passive:true});
  m.addEventListener('touchcancel',()=>on&&solta(),{passive:true})}
el('fundo',`<svg viewBox="0 0 400 200" preserveAspectRatio="none"><path class="o1" d="${W(30,40)}" fill="#1c4aa0"/><path class="o2" d="${W(60,36)}" fill="#123a86"/></svg>`);
return{vai,mare,espera,quando,jato,onda,morf,menu,dedo}})();
