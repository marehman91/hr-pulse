// Keeps everything on this device. Same shape as the storage the planner was written for,
// so an online account can be added here later without touching the app.
{
const PRE='myday:',subs=[];
const read=()=>{const o={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k.startsWith(PRE))try{o[k.slice(PRE.length)]=JSON.parse(localStorage.getItem(k))}catch(e){}}return o};
const fire=()=>{const all=read();for(const[c,f]of subs)f({docs:Object.keys(all).filter(p=>p.startsWith(c+'/')).map(p=>({id:p.slice(c.length+1),exists:true,data:()=>all[p]}))})};
const db={doc:p=>({set:async v=>{localStorage.setItem(PRE+p,JSON.stringify(v));fire()},delete:async()=>{localStorage.removeItem(PRE+p);fire()}}),collection:c=>({onSnapshot:f=>{subs.push([c,f]);setTimeout(fire,0)}})};
window.claude={use:async k=>k==='db'?db:k==='user'?{id:async()=>'me'}:null};
addEventListener('storage',e=>{if(!e.key||e.key.startsWith(PRE))fire()});
navigator.storage?.persist?.().catch(()=>{});
const OK=/^data\/users\/me\/lists\/(tasks|habits|notes|focus|settings)\/[\w-]{1,60}$/;
window.Backup={
 make:()=>new Blob([JSON.stringify({app:'my-day',v:1,at:new Date().toISOString(),items:read()})],{type:'application/json'}),
 load:t=>{const j=JSON.parse(t);if(j?.app!=='my-day'||!j.items||typeof j.items!=='object')throw new Error('not a backup');let n=0;for(const[k,v]of Object.entries(j.items))if(OK.test(k)&&v&&typeof v==='object'){localStorage.setItem(PRE+k,JSON.stringify(v));n++}fire();return n}};
}
