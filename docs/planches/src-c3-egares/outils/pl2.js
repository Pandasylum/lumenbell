// captures d'une planche : node pl2.js prefix id "t1,t2,..." [clics data-m séparés par ,]
const {chromium}=require('playwright');(async()=>{const [,,out,id,ts,cl]=process.argv;
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:720}});
p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>{if(/rror/.test(m.text()))console.log(m.text())});
await p.goto('file:///tmp/w/planche.html');await p.waitForTimeout(1200);
for(const c of (cl||'').split(',').filter(Boolean))await p.click(`[data-m=${c}]`);
await p.evaluate(i=>window.__pl.jouer(i),id);let t0=Date.now(),n=0;
for(const t of ts.split(',')){await p.waitForTimeout(Math.max(0,+t-(Date.now()-t0)));await p.screenshot({path:`${out}-${n++}.jpg`,type:'jpeg',quality:75})}
console.log(id,JSON.stringify(await p.evaluate(()=>window.__pl.etat())));await b.close()})();
