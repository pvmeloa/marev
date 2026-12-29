/* Banco de dados no próprio aparelho (IndexedDB). O app usa como se fosse um servidor. */
window.SOLO=true;
const NUVEM=(()=>{
const D=new Map(),subs=[],ouv=[];let idb=null;
const abre=()=>new Promise((ok,no)=>{const r=indexedDB.open('marev',1);r.onupgradeneeded=()=>r.result.createObjectStore('d');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error);r.onblocked=()=>no(new Error('bloqueado'))});
const fim=t=>new Promise((ok,no)=>{t.oncomplete=()=>ok();t.onerror=t.onabort=()=>no(t.error||new Error('falha'))});
const copia=v=>JSON.parse(JSON.stringify(v));
const pronto=(async()=>{idb=await abre();const t=idb.transaction('d'),s=t.objectStore('d'),k=s.getAllKeys(),v=s.getAll();await fim(t);k.result.forEach((x,i)=>D.set(x,v.result[i]));try{navigator.storage?.persist?.()}catch{}})();
const foto=c=>({docs:[...D].filter(([k])=>k.startsWith(c+'/')).map(([k,v])=>({id:k.slice(c.length+1),data:()=>copia(v)})),metadata:{fromCache:false}});
const avisa=cs=>subs.forEach(([c,f])=>cs.has(c)&&f(foto(c)));
async function grava(L,limpa){await pronto;const t=idb.transaction('d','readwrite'),s=t.objectStore('d'),f=fim(t);if(limpa)s.clear();for(const[k,v]of L)v==null?s.delete(k):s.put(v,k);await f;const cs=new Set(limpa?[...D.keys()].map(k=>k.split('/')[0]):[]);if(limpa)D.clear();for(const[k,v]of L){v==null?D.delete(k):D.set(k,v);cs.add(k.split('/')[0])}avisa(cs);ouv.forEach(f=>f())}
const Q=c=>{const q={where:()=>q,orderBy:()=>q,limit:()=>q,onSnapshot:(f,e)=>{pronto.then(()=>{subs.push([c,f]);f(foto(c))},e)}};return q};
const db={collection:Q,doc:p=>({set:async v=>grava([[p,copia(v)]]),delete:async()=>grava([[p,null]])})};
// salvar arquivo: no iPhone abre a folha de compartilhar
const downloads={async save({filename,data}){const f=new File([data],filename,{type:data.type||'application/octet-stream'});if(navigator.canShare?.({files:[f]})){try{await navigator.share({files:[f]});return}catch(e){if(e.name==='AbortError')throw e}}const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),9000)}};
const COL=['days','ex','logs','diets','meals','checks','body','swaps','notes','settings','games','extras','ready','capas','med','agua','cardio'];
window.claude={use:async n=>n==='db'?pronto.then(()=>db,()=>null):n==='downloads'?downloads:null};
// ao importar, o plano vem do arquivo, mas nada do que já foi registrado no celular se perde
const HIST=['logs','games','body','checks','extras','ready','swaps','notes','capas','med','agua','cardio'],nm=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
function junta(L){const M=new Map(L),ex=L.filter(([k])=>k.startsWith('ex/')).map(([k,v])=>({id:k.slice(3),...v}));for(const[k,v]of D){const c=k.split('/')[0];if(!HIST.includes(c))continue;if(c==='logs'&&!ex.some(e=>e.id===v.ex)){const w=new Date(v.date+'T12:00').getDay(),A=ex.filter(e=>nm(e.name)===nm(v.name)),e=A.find(e=>e.day===w)||A[0];if(e){M.set('logs/'+v.date+'_'+e.id,{...v,ex:e.id});continue}}M.set(k,v)}for(const[k,v]of D)if(k.startsWith('settings/')&&!M.has(k))M.set(k,v);L.splice(0,L.length,...M)}
// cópia guardada antes de cada importação, para poder voltar
const cop=(m,f)=>new Promise((ok,no)=>{const r=indexedDB.open('marev-copia',1);r.onupgradeneeded=()=>r.result.createObjectStore('c');r.onerror=()=>no(r.error);r.onsuccess=()=>{const t=r.result.transaction('c',m),q=f(t.objectStore('c'));t.oncomplete=()=>{r.result.close();ok(q.result)};t.onerror=()=>no(t.error)}});
return{
 ouve:f=>ouv.push(f),
 async guarda(){await pronto;if(!D.size)return;const em=new Date().toISOString();try{await cop('readwrite',s=>s.put({em,txt:JSON.stringify({app:'marev',v:1,em,dados:Object.fromEntries(D)})},'u'));localStorage.setItem('copia',em)}catch{}},
 copia:()=>cop('readonly',s=>s.get('u')),
 // tudo em memória, para o compartilhar funcionar no mesmo toque
 backup:()=>new Blob([JSON.stringify({app:'marev',v:1,em:new Date().toISOString(),dados:Object.fromEntries(D)})],{type:'application/json'}),
 async restaura(txt,exato){let j;try{j=JSON.parse(txt.replace(/^\ufeff/,''))}catch{throw new Error('Esse arquivo não é um backup do Marev.')}const d=j?.dados;if(j?.app!=='marev'||!d||typeof d!=='object')throw new Error('Esse arquivo não é um backup do Marev.');const L=Object.entries(d).filter(([k,v])=>{const p=k.split('/');return p.length===2&&COL.includes(p[0])&&p[1]&&v&&typeof v==='object'&&!Array.isArray(v)});if(!L.length)throw new Error('O backup está vazio.');if(!exato){await pronto;junta(L)}await grava(L,true);return L.length},
 async ehBackup(f){try{const j=JSON.parse((await f.text()).replace(/^\ufeff/,''));return!!j&&typeof j==='object'}catch{return/\.json$/i.test(f.name)}},
 varios:L=>grava(L.map(([k,v])=>[k,v==null?null:copia(v)])),
 zero:()=>grava(['Descanso','Treino A','Livre','Treino B','Livre','Treino C','Treino D'].map((t,i)=>['days/'+i,{title:t,when:'',info:'',diet:''}]).concat([['settings/perfil',{inicio:(d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'))(new Date())}]])),
 salva:downloads.save}})();
if('serviceWorker'in navigator&&/^https?:/.test(location.protocol)){const N=navigator.serviceWorker,tinha=!!N.controller;let foi=false;
 // versão nova: recarrega logo na abertura; no meio do uso, espera a próxima
 N.addEventListener('controllerchange',()=>{if(tinha&&!foi&&performance.now()<20000&&!document.querySelector('dialog[open]')){foi=true;location.reload()}});
 addEventListener('load',()=>N.register('sw.js',{updateViaCache:'none'}).then(r=>document.addEventListener('visibilitychange',()=>document.hidden||r.update().catch(()=>{})),()=>{}))}

