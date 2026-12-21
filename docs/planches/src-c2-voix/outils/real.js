// planche livrée, temps réel, téléphone paysage : clique les boutons et prend des vues
const {chromium}=require('playwright');(async()=>{const L=process.argv.slice(2),b=await chromium.launch();
 const c=await b.newContext({viewport:{width:915,height:412},deviceScaleFactor:2,hasTouch:true,isMobile:true,locale:'fr-FR'});const p=await c.newPage();
 p.on('pageerror',e=>console.log('ERR',(e.stack||e.message).slice(0,500)));p.on('console',m=>{if(!/ERR_FILE|AudioContext|ERR_/.test(m.text()))console.log('C',m.text().slice(0,300))});
 await p.goto('file:///tmp/voix/page.html');await p.waitForTimeout(1500);
 for(const s of L){const[n,sel,t]=s.split('|');for(const q of sel.split(' '))if(q)await p.tap(q);await p.waitForTimeout(+t);await p.screenshot({path:'shots/r_'+n+'.jpg',type:'jpeg',quality:88});console.log(n)}await b.close()})()
