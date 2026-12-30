// Aide visuelle commune (LB.help, LB.cue, shared/js/28-ui.js ; decisions n° 3 et 8 du 28 octobre, session menu/common).
//  1. dist, sans cle : case decochee au chargement ; Facile ne la coche pas (Chapitre II : plus d'aide cochee d'office) ;
//     Difficile : case desactivee, decochee, Off, lb-help intact (comme l'Epreuve ; decision 2026-11-04-aide-difficile) ;
//  2. copies de test : chaque defaite sans aide, en Facile et en Normal -> la carte propose « Activer l'aide visuelle » (go2)
//     (decision 2026-12-20-facile-doux) ; le bouton coche la case, ecrit lb-help et relance la phase ; une fois l'aide active,
//     plus de proposition ; Epreuve : jamais ;
//  3. repere : avec l'aide, la frise (LB.cue.track, avec des marques) en Normal comme en Facile ; sans l'aide,
//     rien, y compris en Difficile meme si lb-help vaut oui (Chapitre I : trois secondes de la phase I en temps reel ; Chapitre II : phase I au pas fixe, dessin compris).
// Sortie attendue : errs []
const path=require('path');const launch=require('./launch');const {testPage}=require('./ch2-lib');
const ROOT=path.resolve(__dirname,'..');
const F={ch1:path.join(ROOT,'site/ch1/index.html'),ch2:path.join(ROOT,'site/ch2/index.html')};
const OFFER={fr:"Activer l'aide visuelle",en:'Turn on visual cues'};
const errs=[],check=(c,m)=>{if(!c)errs.push(m)};
const card=()=>({vis:!document.getElementById('ov').hidden,go2:document.getElementById('go2').hidden?null:document.getElementById('go2').textContent,desc:document.getElementById('ovDesc').textContent,
 help:window.__t.LB.help.on(),key:localStorage.getItem('lb-help')});
const SPY=()=>{const L=window.__t.LB;window.__c={track:0,marks:0};const K=L.cue.track;
 L.cue.track=function(ctx,x,y,m){window.__c.track++;window.__c.marks+=m.length;return K.apply(this,arguments)}};
(async()=>{const b=await launch();
 // 1. dist
 for(const ch of ['ch1','ch2']){const ctx=await b.newContext({viewport:{width:1100,height:760},locale:'fr-FR'});const pg=await ctx.newPage();pg.on('pageerror',e=>errs.push(ch+': pageerror: '+e.message));
  await pg.goto('file://'+F[ch]);await pg.waitForTimeout(300);const st=()=>pg.evaluate(()=>{const r=((id)=>{const g=document.getElementById('mGear');g.click();const q=s=>document.querySelector('#lbSet [data-id='+id+'] '+s),b=q('button[aria-pressed=true]'),d=q('button').disabled;g.click();return{on:!!b&&b.dataset.v==='true',dis:d}})('help');return{on:r.on,dis:r.dis,hid:false}   /* cases retirees : roue de reglages */});
  const s0=await st();
  const r={};for(const d of ['easy','hard']){await pg.evaluate(()=>{const m=document.getElementById('menuBtn');if(document.getElementById('menu').hidden)m.click()});
   await pg.evaluate(d=>{document.querySelector('#mphM [data-diff='+d+']').click();document.querySelector('#mphP [data-ph="1"]').click()},d);await pg.waitForTimeout(300);
   if(await pg.evaluate(()=>!!document.getElementById('cine')&&!document.getElementById('cine').hidden)){await pg.keyboard.press('Escape');await pg.waitForTimeout(200)}
   r[d]=await st()}
  check(!s0.on,ch+': aide cochee au chargement sans cle');check(!r.easy.on&&!r.easy.dis,ch+': Facile '+JSON.stringify(r.easy));check(!r.hard.on&&r.hard.dis&&!r.hard.hid,ch+': Difficile '+JSON.stringify(r.hard));
  console.log(ch,'case',JSON.stringify({chargement:s0,...r}));await ctx.close()}
 // 2. et 3. Chapitre I
 {const ctx=await b.newContext({viewport:{width:1100,height:760},locale:'fr-FR'});const pg=await ctx.newPage();pg.on('pageerror',e=>errs.push('ch1: pageerror: '+e.message));
  await pg.goto('file://'+path.join(ROOT,'build/out/test.html'));await pg.waitForTimeout(300);
  const lose=d=>pg.evaluate(()=>{const T=window.__t;T.getG().mode='lost';T.showEnd()});
  for(const d of ['easy','normal','tn']){
   await pg.evaluate(d=>{const T=window.__t;T.applyDiff(d);T.goPhase(1);T.start()},d);const seq=[];
   for(let i=0;i<4;i++){await lose();seq.push(await pg.evaluate(card))}
   const offers=seq.map(s=>s.go2===OFFER.fr);
   const want=d==='easy'?[1,1,1,1]:[0,0,1,1],n=d==='easy'?1:3;   // Facile : chaque défaite ; Normal : à partir de la 3e
   if(d==='easy'||d==='normal'){check(offers.every((x,i)=>x===!!want[i])&&/repères visuels/.test(seq[3].desc),'ch1 '+d+' : proposition '+JSON.stringify(seq));
    // on accepte des la 1re defaite
    await pg.evaluate(d=>{const T=window.__t;T.applyDiff(d);T.goPhase(1);T.start()},d);for(let i=0;i<n;i++)await lose();
    await pg.click('#go2');await pg.waitForTimeout(200);const s=await pg.evaluate(card);check(s.help&&s.key==='1'&&!s.vis,'ch1 Facile : « Activer l\'aide » '+JSON.stringify(s));
    for(let i=0;i<3;i++)await lose();check((await pg.evaluate(card)).go2===null,'ch1 Facile : proposition alors que l\'aide est active');
    await pg.evaluate(()=>{const T=window.__t;T.LB.settings.toggle(true);document.querySelector('#lbSet [data-id=help] [data-v=false]').click();T.LB.settings.toggle(false)})}
   else check(!offers.some(x=>x),'ch1 '+d+' : proposition en Epreuve '+JSON.stringify(offers));
   console.log('ch1',d,'propositions',JSON.stringify(offers))}
  // repere : Normal et Facile, aide cochee puis decochee
  await pg.evaluate(SPY);
  for(const [d,on] of [['normal',true],['easy',true],['normal',false],['hard',true]]){
   await pg.evaluate(([d,on])=>{const T=window.__t;T.applyDiff(d==='hard'?'normal':d);if(T.LB.help.on()!==on){T.LB.settings.toggle(true);document.querySelector('#lbSet [data-id=help] [data-v='+on+']').click();T.LB.settings.toggle(false)}if(d==='hard')T.applyDiff('hard');T.goPhase(1);T.start();T.adv(5.2);T.getG().php=99;window.__c={track:0,marks:0}},[d,on]);
   await pg.waitForTimeout(3500);const c=await pg.evaluate(()=>window.__c);
   if(!on||d==='hard')check(c.track===0,'ch1 '+(on?'Difficile (lb-help oui)':'sans aide')+' : repere dessine '+JSON.stringify(c));else check(c.marks>0,'ch1 '+d+' : '+JSON.stringify(c));
   console.log('ch1 repere',d,on?'aide':'sans aide',JSON.stringify(c))}
  await ctx.close()}
 // 2. et 3. Chapitre II
 {const ctx=await b.newContext({viewport:{width:1100,height:760},locale:'fr-FR'});const pg=await ctx.newPage();pg.on('pageerror',e=>errs.push('ch2: pageerror: '+e.message));
  await pg.goto('file://'+testPage());await pg.waitForTimeout(300);
  const step=(s,draw)=>pg.evaluate(([s,draw])=>{for(let i=0;i<Math.round(s*60);i++)window.__t.step(1/60,draw&&i%3===0)},[s,!!draw]);
  for(const d of ['easy','normal','tn']){
   await pg.evaluate(d=>{const T=window.__t;T.LB.help.use(T.DIFFS[d],d);T.startRun(d,true)},d);const seq=[];
   for(let i=0;i<4;i++){await pg.evaluate(()=>window.__t.deathCard());seq.push(await pg.evaluate(card))}
   const offers=seq.map(s=>s.go2===OFFER.fr);
   const want=d==='easy'?[1,1,1,1]:[0,0,1,1],n=d==='easy'?1:3;
   if(d==='easy'||d==='normal'){check(offers.every((x,i)=>x===!!want[i]),'ch2 '+d+' : proposition '+JSON.stringify(seq.map(s=>s.go2)));
    await pg.evaluate(d=>{const T=window.__t;T.LB.help.use(T.DIFFS[d],d);T.startRun(d,true);for(let i=0;i<(d==='easy'?1:3);i++)T.deathCard()},d);
    await pg.click('#go2');await pg.waitForTimeout(100);const s=await pg.evaluate(card);check(s.help&&s.key==='1'&&!s.vis&&await pg.evaluate(()=>window.__t.S.mode)==='play','ch2 Facile : « Activer l\'aide » '+JSON.stringify(s));
    await pg.evaluate(()=>{for(let i=0;i<3;i++)window.__t.deathCard()});check((await pg.evaluate(card)).go2!==OFFER.fr,'ch2 Facile : proposition alors que l\'aide est active');
    await pg.evaluate(()=>{const T=window.__t;T.LB.settings.toggle(true);document.querySelector('#lbSet [data-id=help] [data-v=false]').click();T.LB.settings.toggle(false)})}
   else check(!offers.some(x=>x),'ch2 '+d+' : proposition en Epreuve '+JSON.stringify(offers));
   console.log('ch2',d,'propositions',JSON.stringify(offers))}
  await pg.evaluate(SPY);
  for(const [d,on] of [['normal',true],['easy',true],['normal',false],['hard',true]]){
   await pg.evaluate(([d,on])=>{const T=window.__t;T.LB.help.use(T.DIFFS[d==='hard'?'normal':d],d==='hard'?'normal':d);if(T.LB.help.on()!==on){T.LB.settings.toggle(true);document.querySelector('#lbSet [data-id=help] [data-v='+on+']').click();T.LB.settings.toggle(false)}if(d==='hard')T.LB.help.use(T.DIFFS.hard);T.startRun(d,true)},[d,on]);
   for(let i=0;i<120&&await pg.evaluate(()=>window.__t.S.mode)!=='play';i++){await pg.evaluate(()=>{if(window.__t.S.mode==='card')window.__t.go()});await step(.5)}
   await pg.evaluate(()=>{const S=window.__t.S;S.hp=S.hpMax=99;window.__c={track:0,marks:0}});await step(12,true);const c=await pg.evaluate(()=>window.__c);
   if(!on||d==='hard')check(c.track===0,'ch2 '+(on?'Difficile (lb-help oui)':'sans aide')+' : repere dessine '+JSON.stringify(c));else check(c.marks>0,'ch2 '+d+' : '+JSON.stringify(c));
   console.log('ch2 repere',d,on?'aide':'sans aide',JSON.stringify(c))}
  await ctx.close()}
 console.log('errs',errs);await b.close();process.exitCode=errs.length?1:0})().catch(e=>{console.log('errs',errs.concat('exception: '+e.message));process.exit(1)});
