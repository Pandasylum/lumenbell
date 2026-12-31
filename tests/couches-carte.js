// Les couches brodées de la carte (08-carte.js, couches/sauve) : au Hub, dès « Commencer », la broderie de la tour se prépare par petits bouts et chaque couche prête est gardée sur l'appareil (IndexedDB) ;
// la page de la tour les reprend. Une version plus ancienne est jetée ; sans stockage, ou à un appui très rapide, la carte s'ouvre comme avant, sans erreur.
// Usage : node tests/couches-carte.js (python3 build/build_site.py avant). Sortie attendue : errs []
const path=require('path'),{chromium}=require('playwright');
const SITE=path.resolve(__dirname,'..','site'),url=r=>'file://'+path.join(SITE,r),errs=[],ok=(v,m)=>{console.log((v?'ok ':'KO ')+m);if(!v)errs.push(m)};
const cles=p=>p.evaluate(()=>new Promise(ok=>{const r=indexedDB.open('lb-carte-couches',1);r.onupgradeneeded=()=>r.result.createObjectStore('c');r.onsuccess=()=>{const q=r.result.transaction('c').objectStore('c').getAllKeys();q.onsuccess=()=>{r.result.close();ok(q.result)}};r.onerror=()=>ok(null)}));
async function ouvre(br,{sans,attente,ancienne}){const ctx=await br.newContext({viewport:{width:915,height:412},hasTouch:true,isMobile:true,locale:'fr-FR'}),p=await ctx.newPage();p.on('pageerror',e=>errs.push('pageerror '+String(e).slice(0,160)));
  await p.addInitScript(()=>{if(sessionStorage.x)return;sessionStorage.x=1;localStorage.setItem('lb-lang','fr')});
  if(sans)await p.addInitScript(()=>{Object.defineProperty(window,'indexedDB',{value:undefined,configurable:true})});
  await p.goto(url('index.html'));
  if(ancienne)await p.evaluate(()=>new Promise(ok=>{const r=indexedDB.open('lb-carte-couches',1);r.onupgradeneeded=()=>r.result.createObjectStore('c');r.onsuccess=()=>{const t=r.result.transaction('c','readwrite');t.objectStore('c').put({b:new Blob(['x']),m:{}},'0000000000|fond|1');t.oncomplete=()=>{r.result.close();ok()}}}));
  await p.waitForSelector('html.lb-ready #gateBtn',{state:'visible'});await p.click('#gateBtn');await p.waitForTimeout(attente*1000);return{ctx,p}}
(async()=>{const br=await chromium.launch({args:['--no-sandbox','--allow-file-access-from-files','--autoplay-policy=no-user-gesture-required']});
  // 1. stockage vide, une version ancienne dedans : le Hub prépare et garde, jette l'ancienne ; la tour reprend et ouvre sa carte
  {const {ctx,p}=await ouvre(br,{attente:6,ancienne:true});const K=await cles(p);
    ok(Array.isArray(K)&&K.some(k=>/\|fond\|1$/.test(k))&&K.some(k=>/\|titre\|fr$/.test(k))&&K.some(k=>/\|trajet\|[\d.]+\|1$/.test(k))&&K.filter(k=>/\|brd\|/.test(k)).length===4,'le Hub a gardé le fond, le titre, le trajet et les quatre bordures ('+(K||[]).length+' pièces)');
    ok(Array.isArray(K)&&!K.some(k=>k.startsWith('0000000000|')),"la version plus ancienne est jetée");
    await p.locator('.tw[data-n="1"]').tap();await p.waitForSelector('#hcGo',{state:'visible'});await p.waitForTimeout(300);await p.locator('#hcGo').tap();
    await p.waitForURL(/ch1\/index\.html/,{timeout:10000});await p.waitForSelector('#lbCarte.pret',{timeout:60000,state:'attached'});ok(true,'la tour reprend les couches et ouvre sa carte');await ctx.close()}
  // 2. appui très rapide (1 s), stockage vide : ce qui est prêt part, le reste se refait ; la carte s'ouvre
  {const {ctx,p}=await ouvre(br,{attente:1});await p.locator('.tw[data-n="1"]').tap();await p.waitForSelector('#hcGo',{state:'visible'});await p.locator('#hcGo').tap();
    await p.waitForURL(/ch1\/index\.html/,{timeout:10000});await p.waitForSelector('#lbCarte.pret',{timeout:60000,state:'attached'});ok(true,"appui à 1 s, stockage vide : la carte s'ouvre");await ctx.close()}
  // 3. stockage refusé : comme avant, sans erreur
  {const {ctx,p}=await ouvre(br,{attente:3,sans:true});await p.locator('.tw[data-n="1"]').tap();await p.waitForSelector('#hcGo',{state:'visible'});await p.waitForTimeout(2500);await p.locator('#hcGo').tap();
    await p.waitForURL(/ch1\/index\.html/,{timeout:10000});await p.waitForSelector('#lbCarte.pret',{timeout:60000,state:'attached'});ok(true,"sans stockage : la carte s'ouvre comme avant");await ctx.close()}
  await br.close();console.log('errs',errs);process.exit(errs.length?1:0)})();
