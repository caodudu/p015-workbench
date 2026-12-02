const BUILD='859830e8d761ac87',ITERATIONS=600000;
const ROOT=new URL('./',self.location.href),VAULT=ROOT.pathname+'vault/';
let entries=null,rawKey=null,loading=null;
const decode=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const encode=b=>btoa(String.fromCharCode(...new Uint8Array(b)));
self.addEventListener('install',()=>self.skipWaiting());self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
async function decrypt(input){
 const bytes=new Uint8Array(await(await fetch(new URL('vault.bin?build='+BUILD,ROOT),{cache:'no-cache'})).arrayBuffer());
 const salt=bytes.slice(6,22),iv=bytes.slice(22,34);let key;
 if(input.key){rawKey=decode(input.key);key=await crypto.subtle.importKey('raw',rawKey,'AES-GCM',false,['decrypt'])}
 else{const material=await crypto.subtle.importKey('raw',new TextEncoder().encode(input.password),'PBKDF2',false,['deriveBits']);rawKey=new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',salt,iterations:ITERATIONS,hash:'SHA-256'},material,256));key=await crypto.subtle.importKey('raw',rawKey,'AES-GCM',false,['decrypt'])}
 let plain;try{plain=await crypto.subtle.decrypt({name:'AES-GCM',iv},key,bytes.slice(34))}catch{rawKey=null;throw Error('密码不正确，请重新输入。')}
 const expanded=await new Response(new Blob([plain]).stream().pipeThrough(new DecompressionStream('gzip'))).text();
 entries=new Map(Object.entries(JSON.parse(expanded)));return encode(rawKey);
}
self.addEventListener('message',e=>{const port=e.ports[0];if(e.data?.type==='UNLOCK')e.waitUntil(decrypt(e.data).then(key=>port.postMessage({ok:true,key})).catch(err=>port.postMessage({ok:false,error:err.message})));if(e.data?.type==='LOCK'){entries=null;rawKey=null;port.postMessage({ok:true})}});
async function restore(){
 if(entries)return true;
 if(loading)return loading;
 loading=(async()=>{for(const client of await self.clients.matchAll({type:'window',includeUncontrolled:true})){if(!client.url.startsWith(ROOT.href)||client.url.includes('/vault/'))continue;const result=await new Promise(resolve=>{const ch=new MessageChannel();const timer=setTimeout(()=>resolve({}),1800);ch.port1.onmessage=e=>{clearTimeout(timer);resolve(e.data)};client.postMessage({type:'KEY_REQUEST'},[ch.port2])});if(result.key){try{await decrypt(result);return true}catch{}}}return false})().finally(()=>loading=null);
 return loading;
}
function keyFor(url){const pathname=decodeURIComponent(url.pathname.slice(VAULT.length-1));if(pathname==='/view'){return '/view?path='+(url.searchParams.get('path')||'')+'&offset='+(url.searchParams.get('offset')||'0')}return pathname}
self.addEventListener('fetch',e=>{const url=new URL(e.request.url);if(url.origin!==ROOT.origin||!url.pathname.startsWith(VAULT))return;e.respondWith((async()=>{
 if(!await restore())return new Response('<!doctype html><meta charset="utf-8"><p>内容已锁定，请回到工作台入口输入密码。</p>',{status:401,headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}});
 const item=entries.get(keyFor(url));if(!item)return new Response('<!doctype html><meta charset="utf-8"><p>此文件未包含在手机阅读快照中。请在本地工作台查看原始文件。</p>',{status:404,headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}});
 return new Response(decode(item.data),{headers:{'Content-Type':item.mime,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}});
})())});
