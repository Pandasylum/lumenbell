// Lancement repete du hub (site/index.html) : « Commencer » clique 20 fois dans le meme run, le hub doit etre visible a chaque fois
// (ecran de demarrage masque, voile leve, canvas dessine). Variantes en rotation : normal, CPU ralenti x6, son qui echoue
// (AudioContext et decodeAudioData en erreur), ressources lentes (polices et sons retardes). Usage : node tests/hub-launch.js [n]. Sortie attendue : errs []
const path=require('path');const {chromium}=require('playwright');
const URL='file://'+path.resolve(__dirname,'..','site','index.html');
const N=+process.argv[2]||20,errs=[];
const VAR=['normal','cpu','son-casse','lent'];
(async()=>{
  const br=await chromium.launch({args:['--no-sandbox','--autoplay-policy=no-user-gesture-required']});
  for(let i=0;i<N;i++){
    const v=VAR[i%VAR.length],ctx=await br.newContext({viewport:{width:1280,height:720}}),p=await ctx.newPage();await p.addInitScript(()=>{window.LB_SANS_CARTE=true;localStorage.setItem('lb-lang','en')});
    p.on('pageerror',e=>{if(v!=='son-casse')errs.push(i+' '+v+' pageerror '+String(e).slice(0,160))});
    if(v==='son-casse')await p.addInitScript(()=>{const A=function(){throw new Error('audio')};window.AudioContext=A;window.webkitAudioContext=A;
      if(window.OfflineAudioContext)window.OfflineAudioContext=A});
    if(v==='lent')await p.route('**/*',async r=>{const u=r.request().url();if(/\.(woff2?|mp3|png|jpg)(\?|$)/.test(u))await new Promise(s=>setTimeout(s,800));r.continue()});
    if(v==='cpu'){const c=await ctx.newCDPSession(p);await c.send('Emulation.setCPUThrottlingRate',{rate:6})}
    try{
      await p.goto(URL,{waitUntil:'domcontentloaded'});
      await p.waitForSelector('html.lb-ready #gateBtn',{state:'visible',timeout:15000});
      await p.click('#gateBtn');
      await p.waitForTimeout(500);   // moins que le filet (HUB_T.safe) : l'affichage normal doit deja etre la
      const r=await p.evaluate(()=>{const g=document.getElementById('gate'),cv=document.getElementById('hcv'),h=document.getElementById('hub'),q=h.getBoundingClientRect();
        let cols=0;try{const d=cv.getContext('2d').getImageData(0,0,cv.width,cv.height).data,s=new Set();for(let k=0;k<d.length;k+=4*997)s.add(d[k]+','+d[k+1]+','+d[k+2]);cols=s.size}catch(e){}
        return{gate:g.hidden,go:document.documentElement.classList.contains('lb-go'),box:q.width*q.height>0,cols}});
      const ok=r.gate&&r.go&&r.box&&r.cols>8;
      console.log((ok?'OK  ':'KO  ')+i+' '+v+' '+JSON.stringify(r));
      if(!ok)errs.push(i+' '+v+' hub non visible '+JSON.stringify(r));
    }catch(e){errs.push(i+' '+v+' exception '+String(e).slice(0,160))}
    await ctx.close();
  }
  // Script du hub interrompu avant la fin (getContext echoue en haut du script) : le bouton est visible des le chargement et son clic masque l'ecran de demarrage
  {const ctx=await br.newContext({viewport:{width:1280,height:720}}),p=await ctx.newPage();await p.addInitScript(()=>localStorage.setItem('lb-lang','en'));
    await p.addInitScript(()=>{HTMLCanvasElement.prototype.getContext=function(){throw new Error('script coupe')}});
    try{await p.goto(URL,{waitUntil:'domcontentloaded'});
      await p.waitForSelector('#gateBtn',{state:'visible',timeout:15000});
      await p.click('#gateBtn');await p.waitForTimeout(300);
      const r=await p.evaluate(()=>({gate:document.getElementById('gate').hidden,go:document.documentElement.classList.contains('lb-go')}));
      console.log((r.gate&&r.go?'OK  ':'KO  ')+'script-coupe '+JSON.stringify(r));
      if(!(r.gate&&r.go))errs.push('script-coupe bouton inutilisable '+JSON.stringify(r));
    }catch(e){errs.push('script-coupe exception '+String(e).slice(0,160))}
    await ctx.close()}
  await br.close();
  console.log('errs',errs);process.exit(errs.length?1:0);
})();
