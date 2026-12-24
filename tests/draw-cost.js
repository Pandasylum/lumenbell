// Coût de dessin par image : node tests/draw-cost.js <ch1|ch2|ch3> <menu|1|2|3> [secondes] [--shot=dir]
// Compte, par image, les Mpx copiés par drawImage et les appels, et le temps de script par image (sans GPU : ordre de grandeur, à comparer entre chapitres).
const path=require('path');const launch=require('./launch');
const [ch='ch2',scr='menu',sec='6']=process.argv.slice(2).filter(a=>!a.startsWith('--'));
const shot=(process.argv.find(a=>a.startsWith('--shot='))||'').slice(7);
const KEYS={ch1:{'lb-ch1-unl':'3'},ch2:{'db-unl':'3'},ch3:{'lb-ch3-unl':'3'}}[ch];
const inst=()=>{const P=CanvasRenderingContext2D.prototype,d=P.drawImage;let px=0,n=0;
  P.drawImage=function(img,...a){try{let w,h;if(a.length>=8||a.length===4){w=a[a.length-2];h=a[a.length-1]}else{w=img.width||img.videoWidth;h=img.height||img.videoHeight}
    if(a.length===2||a.length===0){w=img.width;h=img.height}px+=Math.abs(w*h);n++}catch(e){}return d.call(this,img,...a)};
  let fr=0,t0=0,tot=0;const raf=window.requestAnimationFrame.bind(window);
  window.__c={reset(){px=0;n=0;fr=0},get(){return{px,n,fr}}};
  const loop=()=>{fr++;raf(loop)};raf(loop)};
(async()=>{const b=await launch();const ctx=await b.newContext({viewport:{width:1100,height:760}});const pg=await ctx.newPage();
  await pg.addInitScript(k=>{try{for(const a in k)localStorage.setItem(a,k[a])}catch(e){}},KEYS);await pg.addInitScript(inst);
  const cdp=await ctx.newCDPSession(pg);await cdp.send('Performance.enable');
  await pg.goto('file://'+path.resolve(__dirname,'../site/'+ch+'/index.html'));await pg.waitForTimeout(1500);
  if(scr!=='menu'){
    await pg.evaluate(()=>{const d=document.querySelector('#menu [data-diff=normal]');if(d){d.click();document.querySelector('#mphP [data-ph="1"]').click()}});await pg.waitForTimeout(300);
    await pg.evaluate(p=>{const b=document.querySelector('#phases button[data-ph="'+p+'"]');b&&b.click()},scr);await pg.waitForTimeout(400);
    for(let i=0;i<40;i++){const s=await pg.evaluate(()=>{const g=document.getElementById('go'),k=document.getElementById('skip');return{card:!!g&&g.offsetParent!==null,skip:!!k&&!k.hidden&&k.offsetParent!==null}});
      if(s.card)break;if(s.skip){await pg.keyboard.press('Enter');await pg.evaluate(()=>{const k=document.getElementById('skip');k&&!k.hidden&&k.click()})}await pg.waitForTimeout(300)}
    await pg.evaluate(()=>{const g=document.getElementById('go');g&&g.offsetParent!==null&&g.click()});await pg.waitForTimeout(1500)}
  const m=async()=>{const r=(await cdp.send('Performance.getMetrics')).metrics;const g=n=>(r.find(x=>x.name===n)||{}).value||0;return{s:g('ScriptDuration'),t:g('Timestamp')}};
  await pg.evaluate(()=>window.__c.reset());const a=await m();
  const t0=Date.now();while(Date.now()-t0<sec*1000){if(scr!=='menu'){await pg.keyboard.down('Space');await pg.waitForTimeout(90);await pg.keyboard.up('Space')}await pg.waitForTimeout(300)}
  const z=await m(),c=await pg.evaluate(()=>window.__c.get());
  if(shot)await pg.screenshot({path:shot});
  console.log(ch,scr,'| Mpx/image',(c.px/c.fr/1e6).toFixed(2),'| drawImage/image',(c.n/c.fr).toFixed(0),'| script ms/image',((z.s-a.s)/c.fr*1000).toFixed(2),'| images',c.fr);
  await b.close()})();
