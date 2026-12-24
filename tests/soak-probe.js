// Sonde de longue durée : node tests/soak-probe.js <ch1|ch2|ch3> <phase|menu> [secondes]
// Reste dans UN seul écran (une phase jouée en continu, ou le menu laissé ouvert) et relève toutes les 15 s, ramasse-miettes forcé :
// tas JS, nœuds DOM, canvas vivants, nœuds audio vivants, intervalles, écouteurs, et la charge CPU de la page (ms de tâche par seconde, sans GC).
// Une dérive (tas qui monte, CPU qui monte) = fuite ou structure qui grossit. Sans console ni DevTools.
const path=require('path');const launch=require('./launch');
const [ch='ch3',scr='1',sec='90']=process.argv.slice(2);const SEC=+sec;
const KEYS={ch1:{'lb-ch1-unl':'3'},ch2:{'db-unl':'3'},ch3:{'lb-ch3-unl':'3'}}[ch];
const inst=()=>{const live=new Set(),ce=document.createElement.bind(document);
  document.createElement=function(t){const e=ce.apply(document,arguments);if(String(t).toLowerCase()==='canvas')live.add(new WeakRef(e));return e};
  const nodes=new Set();for(const C of [window.AudioContext,window.webkitAudioContext]){if(!C)continue;
    for(const m of ['createBufferSource','createOscillator','createGain','createBiquadFilter','createStereoPanner','createDynamicsCompressor','createConvolver','createDelay','createWaveShaper']){
      const f=C.prototype[m];if(!f)continue;C.prototype[m]=function(){const n=f.apply(this,arguments);try{nodes.add(new WeakRef(n))}catch(e){}return n}}}
  const iv=new Set(),SI=window.setInterval,CI=window.clearInterval;
  window.setInterval=function(){const id=SI.apply(this,arguments);iv.add(id);return id};window.clearInterval=function(id){iv.delete(id);return CI.call(this,id)};
  const AL=EventTarget.prototype.addEventListener,RL=EventTarget.prototype.removeEventListener;let L=0;
  EventTarget.prototype.addEventListener=function(){L++;return AL.apply(this,arguments)};EventTarget.prototype.removeEventListener=function(){L--;return RL.apply(this,arguments)};
  window.__m=()=>{let c=0,px=0;for(const r of [...live]){const e=r.deref();if(!e){live.delete(r);continue}c++;px+=(e.width||0)*(e.height||0)*4}
    let a=0;for(const r of [...nodes]){if(r.deref())a++;else nodes.delete(r)}
    return{dom:document.getElementsByTagName('*').length,canvas:c,canvasMB:+(px/1048576).toFixed(1),audio:a,iv:iv.size,lst:L}}};
(async()=>{const b=await launch();const ctx=await b.newContext({viewport:{width:1100,height:760}});const pg=await ctx.newPage();
  const errs=[];pg.on('pageerror',e=>errs.push(e.message));
  await pg.addInitScript(k=>{try{for(const a in k)localStorage.setItem(a,k[a])}catch(e){}},KEYS);await pg.addInitScript(inst);
  const cdp=await ctx.newCDPSession(pg);await cdp.send('HeapProfiler.enable');await cdp.send('Performance.enable');
  await pg.goto('file://'+path.resolve(__dirname,'../site/'+ch+'/index.html'));await pg.waitForTimeout(1500);
  const skip=async()=>{for(let i=0;i<40;i++){const s=await pg.evaluate(()=>{const g=document.getElementById('go'),k=document.getElementById('skip');return{card:!!g&&g.offsetParent!==null,skip:!!k&&!k.hidden&&k.offsetParent!==null}});
    if(s.card)return;if(s.skip){await pg.keyboard.press('Enter');await pg.evaluate(()=>{const k=document.getElementById('skip');k&&!k.hidden&&k.click()})}await pg.waitForTimeout(300)}};
  if(scr!=='menu'){
    await pg.evaluate(()=>{const d=document.querySelector('#menu [data-diff=normal]');if(d){d.click();document.querySelector('#mphP [data-ph="1"]').click()}});await pg.waitForTimeout(300);
    await pg.evaluate(p=>{const b=document.querySelector('#phases button[data-ph="'+p+'"]');b&&b.click()},scr);await pg.waitForTimeout(400);
    await skip();await pg.evaluate(()=>{const g=document.getElementById('go');g&&g.offsetParent!==null&&g.click()});await pg.waitForTimeout(400)}
  const cpu=async()=>{const m=(await cdp.send('Performance.getMetrics')).metrics;const g=n=>(m.find(x=>x.name===n)||{}).value||0;return{task:g('TaskDuration'),script:g('ScriptDuration'),t:g('Timestamp')}};
  let last=await cpu();console.log('t(s)  tasMo  dom canvas(Mo) audio iv lst | CPU page % (tâche / script) | mode');
  for(let t=15;t<=SEC;t+=15){
    const t0=Date.now();
    while(Date.now()-t0<15000){if(scr!=='menu'){await pg.keyboard.down('Space');await pg.waitForTimeout(90);await pg.keyboard.up('Space')}await pg.waitForTimeout(scr==='menu'?1000:410)}
    const now=await cpu();const dt=now.t-last.t;const cp=((now.task-last.task)/dt*100).toFixed(1),sc=((now.script-last.script)/dt*100).toFixed(1);last=now;
    await cdp.send('HeapProfiler.collectGarbage');await cdp.send('HeapProfiler.collectGarbage');const h=await cdp.send('Runtime.getHeapUsage');const m=await pg.evaluate(()=>window.__m());
    const mode=await pg.evaluate(()=>{try{return (typeof S!=='undefined'&&S.mode)||''}catch(e){return ''}});
    console.log(String(t).padStart(4),(h.usedSize/1048576).toFixed(1).padStart(6),String(m.dom).padStart(5),String(m.canvas).padStart(3)+'('+m.canvasMB+')',String(m.audio).padStart(4),m.iv,m.lst,'|',cp+' / '+sc,'|',mode)}
  console.log('erreurs',JSON.stringify(errs));await b.close()})();
