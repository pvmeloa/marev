/* Banco de dados no próprio aparelho (IndexedDB). O app usa como se fosse um servidor. */
window.SOLO=true;
const NUVEM=(()=>{
const D=new Map(),subs=[];let idb=null;
const abre=()=>new Promise((ok,no)=>{const r=indexedDB.open('marev',1);r.onupgradeneeded=()=>r.result.createObjectStore('d');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error);r.onblocked=()=>no(new Error('bloqueado'))});
const fim=t=>new Promise((ok,no)=>{t.oncomplete=()=>ok();t.onerror=t.onabort=()=>no(t.error||new Error('falha'))});
const copia=v=>JSON.parse(JSON.stringify(v));
const pronto=(async()=>{idb=await abre();const t=idb.transaction('d'),s=t.objectStore('d'),k=s.getAllKeys(),v=s.getAll();await fim(t);k.result.forEach((x,i)=>D.set(x,v.result[i]));try{navigator.storage?.persist?.()}catch{}})();
const foto=c=>({docs:[...D].filter(([k])=>k.startsWith(c+'/')).map(([k,v])=>({id:k.slice(c.length+1),data:()=>copia(v)})),metadata:{fromCache:false}});
const avisa=cs=>subs.forEach(([c,f])=>cs.has(c)&&f(foto(c)));
async function grava(L,limpa){await pronto;const t=idb.transaction('d','readwrite'),s=t.objectStore('d'),f=fim(t);if(limpa)s.clear();for(const[k,v]of L)v==null?s.delete(k):s.put(v,k);await f;const cs=new Set(limpa?[...D.keys()].map(k=>k.split('/')[0]):[]);if(limpa)D.clear();for(const[k,v]of L){v==null?D.delete(k):D.set(k,v);cs.add(k.split('/')[0])}avisa(cs)}
const Q=c=>{const q={where:()=>q,orderBy:()=>q,limit:()=>q,onSnapshot:(f,e)=>{pronto.then(()=>{subs.push([c,f]);f(foto(c))},e)}};return q};
const db={collection:Q,doc:p=>({set:async v=>grava([[p,copia(v)]]),delete:async()=>grava([[p,null]])})};
// salvar arquivo: no iPhone abre a folha de compartilhar
const downloads={async save({filename,data}){const f=new File([data],filename,{type:data.type||'application/octet-stream'});if(navigator.canShare?.({files:[f]})){try{await navigator.share({files:[f]});return}catch(e){if(e.name==='AbortError')throw e}}const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),9000)}};
const COL=['days','ex','logs','diets','meals','checks','body','swaps','notes','settings','games','extras','ready','capas'];
window.claude={use:async n=>n==='db'?pronto.then(()=>db,()=>null):n==='downloads'?downloads:null};
return{
 // tudo em memória, para o compartilhar funcionar no mesmo toque
 backup:()=>new Blob([JSON.stringify({app:'marev',v:1,em:new Date().toISOString(),dados:Object.fromEntries(D)})],{type:'application/json'}),
 async restaura(txt){let j;try{j=JSON.parse(txt)}catch{throw new Error('Esse arquivo não é um backup do Marev.')}const d=j?.dados;if(j?.app!=='marev'||!d||typeof d!=='object')throw new Error('Esse arquivo não é um backup do Marev.');const L=Object.entries(d).filter(([k,v])=>{const p=k.split('/');return p.length===2&&COL.includes(p[0])&&p[1]&&v&&typeof v==='object'&&!Array.isArray(v)});if(!L.length)throw new Error('O backup está vazio.');await grava(L,true);return L.length},
 varios:L=>grava(L.map(([k,v])=>[k,v==null?null:copia(v)])),
 zero:()=>grava(['Descanso','Treino A','Livre','Treino B','Livre','Treino C','Treino D'].map((t,i)=>['days/'+i,{title:t,when:'',info:'',diet:''}])),
 salva:downloads.save}})();
if('serviceWorker'in navigator&&/^https?:/.test(location.protocol))addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
