// vif.js planche sortie 'bouton' ... : joue la vraie page, clique, rend une capture
const {chromium}=require('playwright');const [,,pg,out,...B]=process.argv;(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:915,height:412}});p.on('pageerror',e=>console.log('ERR',e.message.slice(0,300)));await p.goto('file://'+pg);await p.waitForTimeout(1200);
for(const t of B){await p.click(`#pl button:text-is("${t}")`);await p.waitForTimeout(700)}await p.screenshot({path:out,type:'jpeg'});await b.close()})()
