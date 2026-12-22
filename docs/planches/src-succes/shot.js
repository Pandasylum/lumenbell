const {chromium}=require('playwright');const pages=(process.argv[2]||'k,1,4').split(','),ec=(process.argv[3]||'pc,tel').split(','),lang=process.argv[4]||'fr';(async()=>{const b=await chromium.launch();
await Promise.all(ec.map(async n=>{const [w,h]=n==='pc'?[1920,1080]:n==='s'?[667,375]:[915,412];const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:n==='pc'?1:2});p.on('pageerror',e=>console.log('ERR',e.message,e.stack.split('\n')[1]));
await p.addInitScript(l=>{window.__lang=l},lang);await p.goto('file:///tmp/w/hub-proto.html');await p.waitForTimeout(500);await p.click('#gateBtn');await p.waitForTimeout(500);await p.click('#featBtn');
for(const g of pages){const t=await p.evaluate(g=>{const t=performance.now();document.querySelector('.ft [data-g="'+g+'"]').click();return Math.round(performance.now()-t)},g);await p.waitForTimeout(2900);console.log(n,g,t+' ms');await p.screenshot({path:`/tmp/w/s-${n}-${g}.png`})}}));
await b.close()})()
