// Sonde mémoire (mesure reproductible, sans console ni DevTools) : node tests/mem-probe.js [ch1|ch2|ch3|all]
// Joue un parcours fixe sur site/chN/index.html (menu, phases I→III, retours au menu) et relève après chaque étape, ramasse-miettes forcé :
// tas JS (Mo), canvas vivants (nombre, Mo de pixels), intervalles actifs, écouteurs ajoutés (net), nœuds audio vivants.
// Sortie : une ligne par étape + un verdict de dérive (tas et canvas après la 2e boucle comparés à la 1re). Code de retour 1 si dérive > seuils.
const path=require('path');const launch=require('./launch');
const which=process.argv[2]||'all',list=which==='all'?['ch1','ch2','ch3']:[which];
const CH={
  ch1:{dir:'ch1',keys:{},phases:[1,2,3]},
  ch2:{dir:'ch2',keys:{'db-unl':'3'},phases:[1,2,3]},
  ch3:{dir:'ch3',keys:{"lb-ch3-unl":"3"},phases:[1,2,3]}};
const LOOPS=+process.env.LOOPS||3,PLAY=+process.env.PLAY||4000;
const SEUIL={heap:12,canvas:10};   // Mo de dérive tolérés entre la 1re et la dernière boucle
const inst=()=>{
  const live=new Set(),mk=(o,t)=>{try{o.__st=(new Error().stack||'').split('\n').slice(2,5).map(x=>x.trim().replace(/^at /,'').replace(/\(.*[\\/]/,'(')).join(' < ');live.add(new WeakRef(o))}catch(e){}return o};
  const ce=document.createElement.bind(document);
  document.createElement=function(t){const e=ce.apply(document,arguments);if(String(t).toLowerCase()==='canvas')mk(e);return e};
  if(window.OffscreenCanvas){const O=window.OffscreenCanvas;window.OffscreenCanvas=class extends O{constructor(){super(...arguments);mk(this)}}}
  const iv=new Set(),SI=window.setInterval,CI=window.clearInterval;
  window.setInterval=function(){const id=SI.apply(this,arguments);iv.add(id);return id};
  window.clearInterval=function(id){iv.delete(id);return CI.call(this,id)};
  const AL=EventTarget.prototype.addEventListener,RL=EventTarget.prototype.removeEventListener;let L=0;
  EventTarget.prototype.addEventListener=function(){L++;return AL.apply(this,arguments)};
  EventTarget.prototype.removeEventListener=function(){L--;return RL.apply(this,arguments)};
  const nodes=new Set();
  for(const C of [window.AudioContext,window.webkitAudioContext]){if(!C)continue;
    for(const m of ['createBufferSource','createOscillator','createGain','createBiquadFilter','createStereoPanner','createDynamicsCompressor','createConvolver','createDelay','createWaveShaper']){
      const f=C.prototype[m];if(!f)continue;C.prototype[m]=function(){const n=f.apply(this,arguments);try{nodes.add(new WeakRef(n))}catch(e){}return n}}}
  window.__top=()=>{const g={};for(const r of live){const c=r.deref();if(!c)continue;const k=c.__st||'?';const e=g[k]||(g[k]={n:0,mb:0});e.n++;e.mb+=(c.width||0)*(c.height||0)*4/1048576}return Object.entries(g).sort((a,b)=>b[1].mb-a[1].mb).slice(0,12).map(([k,v])=>v.mb.toFixed(1)+' Mo x'+v.n+' '+k)};
  window.__mem=()=>{
    let n=0,px=0;for(const r of [...live]){const c=r.deref();if(!c){live.delete(r);continue}n++;px+=(c.width||0)*(c.height||0)*4}
    let an=0;for(const r of [...nodes]){if(r.deref())an++;else nodes.delete(r)}
    return{canvas:n,canvasMB:px/1048576,intervals:iv.size,listeners:L,audioNodes:an}};
};
(async()=>{const b=await launch();const rows={};let bad=0;
for(const id of list){
  const cfg=CH[id],ctx=await b.newContext({viewport:{width:1100,height:760},deviceScaleFactor:+process.env.DPR||1});
  const pg=await ctx.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message));
  await pg.addInitScript(k=>{try{for(const a in k)localStorage.setItem(a,k[a])}catch(e){}},cfg.keys);
  await pg.addInitScript(inst);
  const cdp=await ctx.newCDPSession(pg);await cdp.send('HeapProfiler.enable');
  const snap=async lbl=>{await cdp.send('HeapProfiler.collectGarbage');await cdp.send('HeapProfiler.collectGarbage');
    const h=await cdp.send('Runtime.getHeapUsage');const m=await pg.evaluate(()=>window.__mem());
    const r={step:lbl,heapMB:+(h.usedSize/1048576).toFixed(1),...m,canvasMB:+m.canvasMB.toFixed(1)};(rows[id]=rows[id]||[]).push(r);
    console.log(id.padEnd(4),lbl.padEnd(14),JSON.stringify(r).replace(/^\{"step":"[^"]*",/,'{'))};
  await pg.goto('file://'+path.resolve(__dirname,'../site/'+cfg.dir+'/index.html'));await pg.waitForTimeout(1500);
  await snap('chargé');
  const skip=async()=>{for(let i=0;i<30;i++){const s=await pg.evaluate(()=>{const o=document.getElementById('ov'),sk=document.getElementById('skip');return{card:!!o&&!o.hidden&&!!document.getElementById('go')&&document.getElementById('go').offsetParent!==null,skip:!!sk&&!sk.hidden}});
    if(s.card)return true;if(s.skip){await pg.keyboard.press('Enter');await pg.evaluate(()=>{const k=document.getElementById('skip');k&&!k.hidden&&k.click()})}await pg.waitForTimeout(300)}return false};
  const play=async()=>{await skip();await pg.evaluate(()=>{const g=document.getElementById('go');g&&g.offsetParent!==null&&g.click()});await pg.waitForTimeout(400);
    for(let i=0;i<PLAY/500;i++){await pg.keyboard.down('Space');await pg.waitForTimeout(100);await pg.keyboard.up('Space');await pg.waitForTimeout(400)}};
  for(let loop=1;loop<=LOOPS;loop++){
    // menu → difficulté Normal (la 1re fois) ; ensuite le menu se rouvre par #menuBtn
    if(loop>1)await pg.evaluate(()=>{const m=document.getElementById('menuBtn');m&&m.click()});
    await pg.waitForTimeout(300);
    await pg.evaluate(()=>{const d=document.querySelector('#menu [data-diff=normal]');if(d){d.click();document.querySelector('#mphP [data-ph="1"]').click()}});
    await pg.waitForTimeout(300);
    for(const ph of cfg.phases){
      if(ph!==cfg.phases[0]||loop>1){await pg.evaluate(()=>{const o=document.getElementById('ov');if(o&&!o.hidden)document.getElementById('go').click()}).catch(()=>{});
        await pg.evaluate(p=>{const b=document.querySelector('#phases button[data-ph="'+p+'"]');b&&!b.disabled&&b.click()},ph);await pg.waitForTimeout(300)}
      await play();await snap('b'+loop+' phase '+ph)}
    await pg.evaluate(()=>{const o=document.getElementById('ov');if(o&&!o.hidden){const g=document.getElementById('go');g&&g.click()}});
    await pg.evaluate(()=>{const m=document.getElementById('menuBtn');m&&m.click()});await pg.waitForTimeout(600);await snap('b'+loop+' menu');
  }
  const R=rows[id],f=R.find(r=>r.step==='b1 menu'),l=R[R.length-1];
  const dh=+(l.heapMB-f.heapMB).toFixed(1),dc=+(l.canvasMB-f.canvasMB).toFixed(1);
  const ko=dh>SEUIL.heap||dc>SEUIL.canvas;if(ko)bad++;
  console.log('>>',id,'dérive menu b1 → b'+LOOPS+' : tas',dh,'Mo, canvas',dc,'Mo, canvas',f.canvas+'→'+l.canvas,'intervalles',f.intervals+'→'+l.intervals,'écouteurs',f.listeners+'→'+l.listeners,'nœuds audio',f.audioNodes+'→'+l.audioNodes,ko?'KO':'OK','erreurs',JSON.stringify(errs));
  if(process.env.TOP)console.log((await pg.evaluate(()=>window.__top())).join('\n'));
  await ctx.close()}
await b.close();process.exit(bad?1:0)})();
