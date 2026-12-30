// Les chemins vers une phase, en temps réel : lancement direct depuis le menu, appuis trop tôt, puis bouton pressé dès qu'il paraît, scène passée tout de suite, puis défaite et reprise (après python3 build/build_site.py).
//   node tools/scenes-chemins.js ch4 [2 3]     -> par phase : attente sous la lanterne, plus long arrêt une fois l'image visible (entrée, combat), vie perdue avant 1,5 s de combat
//   IMAGES=dossier : une image à chaque jointure ; TEL=1 : 915 x 412, tactile. Une machine à la fois : deux mesures en parallèle se faussent.
const R=require('path').resolve(__dirname,'..'),launch=require(R+'/tests/launch'),{copie,espion,FINS}=require(R+'/tests/squelette-page');
const [id,...ph]=process.argv.slice(2),phases=ph.length?ph.map(Number):[1,2,3],I=process.env.IMAGES,TEL=!!process.env.TEL;
(async()=>{const b=await launch(),page=copie(R+'/site/'+id+'/index.html',id);
  for(const n of phases){const c=await b.newContext({viewport:TEL?{width:915,height:412}:{width:1280,height:720},hasTouch:TEL,isMobile:TEL,deviceScaleFactor:TEL?2:1,locale:'fr-FR'});
    await c.addInitScript(id=>{const p=n=>localStorage.setItem(n,'1');localStorage.setItem('lb-lang','fr');localStorage.setItem('lb-'+id+'-unl','3');localStorage.setItem('db-unl','3');p('lb-'+id+'-intro');for(const k of ['p1in','p2in','p3in','1in','2in','3in'])p('lb-'+id+'-cine-'+k)},id);await c.addInitScript(espion);
    const p=await c.newPage();p.on('pageerror',e=>console.log('ERREUR',id,n,e.message));await p.goto('file://'+page);await p.waitForTimeout(2200);
    await p.evaluate(()=>{const vis=s=>{const e=document.querySelector(s);return!!e&&!e.hidden&&e.offsetParent!==null},Q=window.__q={L:[],vis};let l=0;const f=t=>{const e=document.querySelector('.fondt'),o=e&&!e.hidden?+getComputedStyle(e).opacity:0;if(l)Q.L.push([t,t-l,o>.97?'couvert':document.documentElement.classList.contains('lb-scene')?'scene':'jeu']);l=t;requestAnimationFrame(f)};requestAnimationFrame(f)});
    const im=async k=>{if(I)await p.screenshot({path:`${I}/${id}-${n}-${k}.jpg`,quality:80})},jusqu=async(f,ms)=>{const t=Date.now();while(Date.now()-t<ms){if(await p.evaluate(f))return Date.now()-t;await p.waitForTimeout(30)}return-1},pire=(de)=>p.evaluate(de=>{const o={};for(const [t,d,k] of __q.L)if(t>de)o[k]=Math.max(o[k]||0,Math.round(d));return o},de),h=()=>p.evaluate(()=>performance.now());
    await p.evaluate(()=>document.querySelector('#menu [data-diff=normal]').click());await p.waitForTimeout(250);
    const t0=await h();await p.evaluate(n=>document.querySelector('#mphP [data-ph="'+n+'"]').click(),n);
    await jusqu(()=>{const o=document.getElementById('ov');return o.classList.contains('plein')&&!o.hidden},4000);const tx=Math.round(await h()-t0);await im('texte');
    /* appuis trop tôt (bouton, Entrée, Espace) : rien ne doit partir, ni être retenu */
    const la=()=>p.evaluate(()=>!document.getElementById('ov').classList.contains('attend')),deja=await la(),h0=await p.evaluate(()=>document.getElementById('ov').getBoundingClientRect().height+'/'+document.querySelector('#ov .card').getBoundingClientRect().height);
    if(!deja){await p.evaluate(()=>document.getElementById('go').click());await p.keyboard.press('Enter');await p.keyboard.press('Space')}
    const bt=await jusqu(()=>!document.getElementById('ov').classList.contains('attend'),20000),btn=Math.round(await h()-t0);await p.waitForTimeout(400);
    const E=await p.evaluate(()=>({tot:document.getElementById('ov').hidden,foc:(document.activeElement||{}).id,vu:getComputedStyle(document.getElementById('go')).visibility,k:document.querySelector('.fondt .veille').dataset.k,h:document.getElementById('ov').getBoundingClientRect().height+'/'+document.querySelector('#ov .card').getBoundingClientRect().height}));
    console.log(id,'phase',n,'| bouton à',bt<0?'JAMAIS':btn+' ms',deja?'(déjà là)':'| appui trop tôt',E.tot?'PASSÉ : ERREUR':'ignoré','| focus',E.foc,'| lanterne',E.k,E.h===h0?'':'| LA CARTE BOUGE '+h0+' > '+E.h);
    const ta=await p.evaluate(()=>{const t=performance.now();document.getElementById('go').click();return t});                                  // dès qu'il est là
    const att=await jusqu(()=>{const e=document.querySelector('.fondt');return e&&e.hidden},15000);await im('entree');const P1=await pire(t0+250),dep=await p.evaluate(ta=>{const L=__q.L.filter(x=>x[0]>ta),i=L.findIndex(x=>x[2]!=='couvert'),C=i<0?L:L.slice(0,i);return Math.round((i<0?0:L[i][0])-ta)+' ms, pire image dessous '+Math.max(0,...C.map(x=>Math.round(x[1])))},ta);
    const t1=await h(),sc=await p.evaluate(()=>document.documentElement.classList.contains('lb-scene'));
    await p.evaluate(()=>{const s=document.getElementById('skip');if(s&&!s.hidden)s.click()});                 // scène passée tout de suite
    const vie=()=>p.evaluate(()=>[...document.querySelectorAll('.bars .bar:not(.boss) .pips span')].filter(e=>/on|full|\bf\b/.test(e.className)||getComputedStyle(e).opacity>.8).length);const v0=await vie();
    await p.waitForTimeout(150);await im('combat');await p.waitForTimeout(1350);const v1=await vie(),P2=await pire(t1),ov=await p.evaluate(()=>__q.vis('#ov')),pip=await p.evaluate(()=>(document.querySelector('.bars .bar:not(.boss)')||{}).innerHTML);
    console.log(id,'phase',n,'| texte',tx,'ms','| appui → le fond part',dep,'| parti',att,'ms | scène',sc,'| pire image',JSON.stringify(P1),'| après « Passer »',JSON.stringify(P2),'| vie',v0+' > '+v1,'| carte',ov);if(process.env.DIT)console.log(pip);
    await c.close()}
  await b.close()})();
