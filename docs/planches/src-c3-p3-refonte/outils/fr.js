// temps par image en direct (vraie boucle) : node fr.js id côté fond
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const [,,id,ap,fond]=process.argv;const pg=await b.newPage({viewport:{width:915,height:412},deviceScaleFactor:1.5});pg.on('pageerror',e=>console.log('ERR',e.message));
await pg.addInitScript(()=>{window.__d=[];const r=window.requestAnimationFrame.bind(window);window.requestAnimationFrame=f=>r(t=>{const a=performance.now();f(t);const c=document.getElementById('c');if(c&&c.width>400)c.getContext('2d').getImageData(0,0,1,1);window.__d.push(performance.now()-a)})});
await pg.goto('file:///tmp/w/final.html');await pg.waitForTimeout(1500);
await pg.evaluate(([id,ap,fond])=>{const q=s=>document.querySelector('#plBar '+s);if(fond==='0')q('[data-m=n]').click();if(ap==='0')q('[data-m=a]').click();q('[data-g='+id+']').click()},[id,ap,fond]);
await pg.waitForTimeout(2200);await pg.evaluate(()=>{__d.length=0});await pg.waitForTimeout(3000);
console.log(id,ap==='1'?'après':'avant',fond==='1'?'nouveau fond':'fond actuel',await pg.evaluate(()=>{const d=__d.filter(x=>x>3).sort((a,b)=>a-b);return'n '+d.length+' médiane '+d[d.length>>1].toFixed(1)+' p95 '+d[Math.floor(d.length*.95)].toFixed(1)}));await b.close()})()
