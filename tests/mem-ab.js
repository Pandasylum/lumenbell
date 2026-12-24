// Comparaison avant/après d'un parcours déterministe : node tests/mem-ab.js <dossier site A> <fichier sortie>
// Horloge, hasard et son figés (méthode de visual-shots.js). Pour chaque chapitre : menu, puis phases I, III, II, III, I (retours par le menu), carte, 150 images de jeu et un appui ;
// empreinte du canevas du jeu à chaque étape. Lancer sur l'ancien site (git worktree) et sur le nouveau, puis comparer les deux fichiers : toute empreinte différente = rendu changé.
const fs=require('fs'),crypto=require('crypto');const launch=require('./launch');
const CLOCK=seed=>{let now=0,id=0;const q=new Map();
 performance.now=()=>now;const D0=Date.UTC(2026,9,28);Date.now=()=>D0+now;
 window.requestAnimationFrame=cb=>{q.set(++id,cb);return id};window.cancelAnimationFrame=i=>q.delete(i);
 window.__adv=n=>{for(let k=0;k<n;k++){now+=1000/60;const cbs=[...q.values()];q.clear();for(const cb of cbs)try{cb(now)}catch(e){setTimeout(()=>{throw e})}}};
 let s=seed>>>0;Math.random=()=>{s=(s+0x6D2B79F5)>>>0;let t=s;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296};
 window.AudioContext=undefined;window.webkitAudioContext=undefined};
const KEYS={ch1:{'lb-ch1-unl':'3'},ch2:{'db-unl':'3'},ch3:{'lb-ch3-unl':'3'}};
(async()=>{const [dir,out]=process.argv.slice(2);const b=await launch();const res={};const errs=[];
for(const ch of ['ch1','ch2','ch3']){
 const ctx=await b.newContext({viewport:{width:1100,height:760},reducedMotion:'reduce'});await ctx.addInitScript(CLOCK,1234);
 await ctx.addInitScript(k=>{try{for(const a in k)localStorage.setItem(a,k[a])}catch(e){}},KEYS[ch]);
 const pg=await ctx.newPage();pg.on('pageerror',e=>errs.push(ch+': '+e.message));
 await pg.goto('file://'+dir+'/'+ch+'/index.html');
 const adv=n=>pg.evaluate(n=>window.__adv(n),n);
 const click=sel=>pg.evaluate(s=>{const e=document.querySelector(s);if(e&&!e.disabled&&e.offsetParent!==null){e.click();return true}return false},sel);
 const shot=async lbl=>{const d=await pg.evaluate(()=>{const c=document.getElementById('c');return c?c.toDataURL('image/png'):''});res[ch+' '+lbl]=crypto.createHash('md5').update(d).digest('hex').slice(0,10)};
 const skip=async()=>{for(let i=0;i<80;i++){const s=await pg.evaluate(()=>{const g=document.getElementById('go'),k=document.getElementById('skip');return{card:!!g&&g.offsetParent!==null,skip:!!k&&!k.hidden&&k.offsetParent!==null}});
   if(s.card)return;if(s.skip){await pg.keyboard.press('Enter');await click('#skip')}await adv(30)}};
 await adv(90);await shot('menu');
 let first=true;
 for(const ph of [1,3,2,3,1]){
  if(!first){await click('#menuBtn');await adv(40)}
  await click('#menu [data-diff=normal]');await click('#mphP [data-ph="1"]');await adv(30);
  await click('#phases button[data-ph="'+ph+'"]');await adv(20);await skip();await shot('carte p'+ph);
  await click('#go');await adv(150);await shot('jeu p'+ph);
  await pg.keyboard.down('Space');await adv(20);await pg.keyboard.up('Space');await adv(100);await shot('jeu p'+ph+' +appui');
  first=false}
 await click('#menuBtn');await adv(90);await shot('menu après');
 await ctx.close()}
await b.close();fs.writeFileSync(out,JSON.stringify({res,errs},null,1))})();
