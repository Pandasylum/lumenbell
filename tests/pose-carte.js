// La soie posée à l'appui sur « Entrer » (docs/decisions/2026-12-30-attentes-hub-carte.md) : au Hub, pendant que la carte de la tour est lue, la première image de la soie est rendue à part ; à l'appui le zoom ne change pas
// (la page s'ouvre une seconde après), et la page de la tour montre la soie pliée et la lanterne dès son premier dessin, avant de lire son code ; la carte reprend de cette image, sans la rejouer, puis la soie posée s'efface.
// Usage : node tests/pose-carte.js (python3 build/build_site.py avant). Sortie attendue : errs []
const path=require('path'),{chromium}=require('playwright');
const SITE=path.resolve(__dirname,'..','site'),url=r=>'file://'+path.join(SITE,r),errs=[],ok=(v,m)=>{console.log((v?'ok ':'KO ')+m);if(!v)errs.push(m)};
(async()=>{const br=await chromium.launch({args:['--no-sandbox','--allow-file-access-from-files','--autoplay-policy=no-user-gesture-required']});
  const ctx=await br.newContext({viewport:{width:915,height:412},hasTouch:true,isMobile:true,locale:'fr-FR'}),p=await ctx.newPage();p.on('pageerror',e=>errs.push('pageerror '+String(e).slice(0,160)));
  await p.addInitScript(()=>{if(sessionStorage.x)return;sessionStorage.x=1;localStorage.setItem('lb-lang','fr')});
  await p.addInitScript(()=>{window.__ev=[];const t=()=>Math.round(performance.now());
    new MutationObserver(()=>{const s=document.getElementById('seuil');if(s&&!__ev.some(e=>e[0]==='pose'))__ev.push(['pose',t(),s.children.length,!!s.querySelector('.veille'),(s.firstElementChild&&s.firstElementChild.style.cssText||'').includes('data:image/webp')]);
      const c=document.querySelector('#lbCarte.pret');if(c&&!__ev.some(e=>e[0]==='pret'))__ev.push(['pret',t(),s?s.children.length:-1])}).observe(document,{subtree:true,childList:true,attributes:true})});
  await p.goto(url('index.html'));await p.waitForSelector('html.lb-ready #gateBtn',{state:'visible'});await p.click('#gateBtn');await p.waitForTimeout(1500);
  await p.locator('.tw[data-n="1"]').tap();await p.waitForSelector('#hcGo',{state:'visible'});await p.waitForTimeout(6000);   // la carte de la tour est lue : la soie se pose
  const t0=Date.now();await p.locator('#hcGo').tap();
  await p.waitForURL(/ch1\/index\.html/,{timeout:10000});const dt=Date.now()-t0;ok(dt>800&&dt<2600,"le zoom de l'appui ne change pas : la page s'ouvre après "+dt+' ms');
  await p.waitForFunction(()=>window.__ev&&__ev.some(e=>e[0]==='pret'),null,{timeout:60000});
  const ev=await p.evaluate(()=>({ev:window.__ev,due:sessionStorage.getItem('lb-carte-due'),pose:sessionStorage.getItem('lb-carte-pose')}));
  const po=ev.ev.find(e=>e[0]==='pose'),pr=ev.ev.find(e=>e[0]==='pret');
  ok(!!po&&po[2]===2&&po[3]&&po[4],"la page montre la soie posée et la lanterne dès son premier dessin ("+JSON.stringify(po)+')');
  ok(!!pr&&pr[1]>po[1]&&pr[2]===0,'la carte reprend de cette image, puis la soie posée s\'efface ('+JSON.stringify(pr)+')');
  ok(ev.pose==null,'la soie posée ne reste pas en mémoire de session');
  await p.waitForFunction(()=>!document.getElementById('seuil')&&!document.getElementById('lbCarte')&&document.documentElement.classList.contains('lb-go'),null,{timeout:90000});
  ok(true,'le menu paraît');
  await br.close();console.log('errs',errs);process.exit(errs.length?1:0)})();
