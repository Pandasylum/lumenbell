const {chromium}=require('playwright');
const [file,out,ph,mode]=process.argv.slice(2);
(async()=>{const b=await chromium.launch();
const p=await b.newPage({viewport:{width:873,height:393},deviceScaleFactor:+(process.env.DSF||1),isMobile:true,hasTouch:true});
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file://'+file);await p.waitForTimeout(1200);
const fr=await p.$('[data-lang="fr"]:visible');if(fr)await fr.click().catch(()=>{});
await (await p.$('[data-diff="normal"]')).click();await p.waitForTimeout(1500);
for(let i=0;i<10;i++){const s=await p.$('button:visible:text-matches("Skip|Passer|Start|Commencer","i")');if(!s)break;const t=await s.textContent();await s.click({timeout:2000}).catch(()=>{});await p.waitForTimeout(1500);if(/start|commencer/i.test(t))break;}
if(ph&&ph!=='1'){const bt=await p.$$('#phases button');if(bt[+ph-1])await bt[+ph-1].click().catch(e=>console.log(e.message));await p.waitForTimeout(2500);
 for(let i=0;i<6;i++){const s=await p.$('button:visible:text-matches("Skip|Passer|Start|Commencer|Continuer|Continue","i")');if(!s)break;await s.click({timeout:2000}).catch(()=>{});await p.waitForTimeout(1500)}}
if(mode==='off')await p.evaluate(()=>window.AIL&&AIL.set(false));
await p.waitForTimeout(+(process.env.WAIT||3000));
const g=await p.$('button:visible:text-matches("^\\s*(Commencer|Start)\\s*$","i")');if(g){await g.click().catch(()=>{});await p.waitForTimeout(4000)}
if(process.env.BOTH){await p.screenshot({path:out.replace('.png','-a.jpg'),quality:86});await p.evaluate(()=>AIL.set(false));await p.waitForTimeout(150);await p.screenshot({path:out.replace('.png','-b.jpg'),quality:86})}else await p.screenshot({path:out});await b.close()})();
