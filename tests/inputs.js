// Entrees communes des deux chapitres (LB.input, shared/js/28-ui.js, session menu/common).
// Copies de test a crochets (build/out/test.html : python3 build/build_test.py ; Chapitre II : ch2-lib.js), contexte tactile :
//  1. action : Espace, fleche haut, w, W, z, Z, toucher l'arene, toucher le bouton d'action -> un appel a LB.hero.press chacun ;
//     une autre touche (a) -> aucun ;
//  2. relachement : touche relachee, doigt leve -> LB.hero.release (Chapitre II : garde tenue de la phase III, S.held, aussi par
//     Entree sur le bouton d'action focalise) ;
//  3. pause : P ouvre, Echap ferme, Echap ouvre, Entree reprend, P ouvre, Espace reprend (sans appui sur le Veilleur) ;
//  4. R relance la phase (Chapitre I : nouvelle partie ; Chapitre II : PV rendus) ; carte : Espace = bouton principal ;
//     menu : Entree (focus hors du menu) = Normal ; Chapitre II : Entree passe une cinematique de phase ;
//  5. dist : sous l'ecran de demarrage, P, fleche haut et Espace ne font rien (seul son bouton agit).
// Sortie attendue : errs []
const path=require('path');const launch=require('./launch');const {testPage}=require('./ch2-lib');
const ROOT=path.resolve(__dirname,'..');
const errs=[],check=(c,m)=>{if(!c)errs.push(m)};
const SPY=()=>{const L=window.__t.LB;window.__n={p:0,r:0};const P=L.hero.press,R=L.hero.release;
 L.hero.press=function(){window.__n.p++;return P.apply(this,arguments)};L.hero.release=function(){window.__n.r++;return R.apply(this,arguments)}};
async function keys(pg,tag,step){
 const n=()=>pg.evaluate(()=>({...window.__n}));
 for(const k of [' ','ArrowUp','w','W','z','Z','a']){const a=await n();await pg.keyboard.press(k);await step();const c=await n();
  check(c.p-a.p===(k==='a'?0:1),tag+': touche '+JSON.stringify(k)+' -> '+(c.p-a.p)+' appui(s)');check(c.r-a.r===(k==='a'?0:1),tag+': touche '+JSON.stringify(k)+' -> '+(c.r-a.r)+' relachement(s)');
  await step(1.2)}
 for(const sel of ['#c','#ward']){const a=await n();await pg.tap(sel);await step();const c=await n();
  check(c.p-a.p===1&&c.r-a.r>=1,tag+': toucher '+sel+' -> '+JSON.stringify([c.p-a.p,c.r-a.r]));await step(1.2)}}
async function pause(pg,tag,step){
 const vis=()=>pg.evaluate(()=>!document.getElementById('pause').hidden);const seq=[['p',true],['Escape',false],['Escape',true],['Enter',false],['P',true],[' ',false]];
 const a=await pg.evaluate(()=>window.__n.p);
 for(const [k,v] of seq){await pg.keyboard.press(k);await step();check(await vis()===v,tag+': pause apres '+JSON.stringify(k)+' : '+!v)}
 check(await pg.evaluate(()=>window.__n.p)===a,tag+': un appui sur le Veilleur pendant la pause')
 // « Menu » en jeu : le menu porte la roue (seule en combat) ; il met la partie en pause, le panneau s'y ouvre, « Reprendre » rend le combat
 check(await pg.evaluate(()=>!document.querySelector('.top .gear')),tag+': plus de roue dans l\'en-tete');
 await pg.evaluate(()=>document.getElementById('menuBtn').click());await step();
 await pg.evaluate(()=>document.getElementById('mGear').click());await step();
 check(await pg.evaluate(()=>!document.getElementById('menu').hidden&&!document.getElementById('mResume').hidden&&!document.getElementById('lbSet').hidden),tag+': Menu puis roue : menu (Reprendre) + panneau attendus');
 await pg.keyboard.press('Escape');await step();
 check(await pg.evaluate(()=>!document.getElementById('menu').hidden&&document.getElementById('lbSet').hidden),tag+': fermer le panneau reste au menu');
 await pg.evaluate(()=>document.getElementById('mResume').click());await step();
 check(await pg.evaluate(()=>document.getElementById('menu').hidden),tag+': Reprendre apres les reglages')}
(async()=>{const b=await launch();
 // Chapitre I
 {const ctx=await b.newContext({viewport:{width:1100,height:760},hasTouch:true,locale:'fr-FR'});const pg=await ctx.newPage();pg.on('pageerror',e=>errs.push('ch1: pageerror: '+e.message));
  await pg.goto('file://'+path.join(ROOT,'build/out/test.html'));await pg.waitForTimeout(300);
  const step=s=>pg.waitForTimeout(s?Math.round(s*1000):60);
  // menu : Entree, focus hors du menu -> Normal (intro vue dans la copie de test : scene d'entree de la phase I)
  // Entrée ouvre le menu des phases, puis lance la phase choisie
  await pg.evaluate(()=>document.activeElement&&document.activeElement.blur());await pg.keyboard.press('Enter');await pg.keyboard.press('Enter');await step(.3);
  // le texte ; Espace = Commencer : la scene d'entree
  check(await pg.evaluate(()=>document.getElementById('menu').hidden&&!document.getElementById('ov').hidden),'ch1: Entree au menu ne lance pas Normal');
  await pg.keyboard.press(' ');await step(.2);check(await pg.evaluate(()=>document.getElementById('ov').hidden&&!window.__t.getPaused()&&window.__t.getG().mode==='intro'),'ch1: Espace sur le texte ne lance pas la phase');
  // scene finie : le combat, sans carte
  await pg.evaluate(()=>{for(let i=0;i<540;i++)window.__t.adv(1/60)});check(await pg.evaluate(()=>document.getElementById('ov').hidden&&window.__t.getG().mode==='play'),'ch1: la scene d\'entree ne mene pas droit au combat');
  await pg.evaluate(()=>{window.__t.getG().php=99});await pg.evaluate(SPY);   // PV hors d'atteinte : le test ne doit pas finir en defaite
  check(await pg.evaluate(()=>window.__t.getG().mode)==='play','ch1: phase I pas en jeu');
  await keys(pg,'ch1',step);await pause(pg,'ch1',step);
  const r=await pg.evaluate(()=>{const g=window.__t.getG();g.__m=1;return 1});await pg.keyboard.press('r');await step();
  check(await pg.evaluate(()=>!window.__t.getG().__m&&window.__t.getG().mode==='play'),'ch1: R ne relance pas la phase');
  console.log('ch1',JSON.stringify(await pg.evaluate(()=>window.__n)));await ctx.close()}
 // Chapitre II
 {const ctx=await b.newContext({viewport:{width:1100,height:760},hasTouch:true,locale:'fr-FR'});const pg=await ctx.newPage();pg.on('pageerror',e=>errs.push('ch2: pageerror: '+e.message));
  await pg.goto('file://'+testPage());await pg.waitForTimeout(300);
  const step=s=>pg.evaluate(s=>{for(let i=0;i<Math.round((s||1/60)*60);i++)window.__t.step(1/60,false)},s||0);
  await pg.evaluate(()=>document.activeElement&&document.activeElement.blur());await pg.keyboard.press('Enter');await pg.keyboard.press('Enter');await step(.3);
  check(await pg.evaluate(()=>document.getElementById('menu').hidden),'ch2: Entree au menu ne lance pas Normal');
  if(await pg.evaluate(()=>!document.getElementById('cine').hidden))await pg.evaluate(()=>window.__t.LB.cine.skip());await step(.2);   // prologue (premiere partie) : passe
  const mode=()=>pg.evaluate(()=>window.__t.S.mode);
  /* le texte de la phase : Espace le passe, sa scene suit */
  const texte=async tag=>{check(await mode()==='card',tag+': texte de phase absent');await pg.keyboard.press(' ');await step();check(await mode()==='cine',tag+': Espace sur le texte ne lance pas la scene')};
  const toPlay=async tag=>{for(let i=0;i<80&&await mode()==='cine';i++)await step(.5);check(await mode()==='play',tag+': la scene d\'entree ne mene pas au combat')};
  await texte('ch2 phase I');
  // cinematique de phase : Entree passe
  check(await pg.evaluate(()=>window.__t.S.mode)==='cine','ch2: pas de cinematique d\'entree');await pg.keyboard.press('p');await step();
  check(await pg.evaluate(()=>window.__t.S.mode==='cine'&&document.getElementById('pause').hidden),'ch2: P agit pendant la cinematique');
  // premiere fois : obligatoire (Entree sans effet, bouton Passer cache) ; une fois vue (drapeau lb-ch2-cine-2in) : Entree la passe
  await pg.keyboard.press('Enter');await step();check(await pg.evaluate(()=>window.__t.S.mode==='cine'&&document.getElementById('skip').hidden),'ch2: la cinematique d\'entree doit etre obligatoire la premiere fois');
  await pg.evaluate(()=>window.__t.LB.store.set(window.__t.LB.key('cine-2in'),'1'));
  await pg.keyboard.press('Enter');await step();check(await pg.evaluate(()=>window.__t.S.mode)==='play','ch2: Entree ne passe pas la cinematique deja vue');
  await toPlay('ch2 phase I');await pg.evaluate(()=>{const S=window.__t.S;S.hp=S.hpMax=99;S.threats=[];S.nextAt=window.__t.gt+600});await pg.evaluate(SPY);   // plus d'attaque : le test ne doit pas finir en defaite
  await keys(pg,'ch2',step);await pause(pg,'ch2',step);
  await pg.evaluate(()=>{window.__t.S.hpMax=4;window.__t.S.hp=1});await pg.keyboard.press('r');await step();
  check(await pg.evaluate(()=>window.__t.S.mode==='play'&&window.__t.S.hp===window.__t.S.hpMax),'ch2: R ne relance pas la phase');
  // phase III : garde tenue tant que la touche (ou le doigt) l'est
  await pg.evaluate(()=>window.__t.jumpPhase(3));await texte('ch2 phase III');await toPlay('ch2 phase III');await step(1);
  for(const k of [' ','w']){await pg.evaluate(()=>{const S=window.__t.S;S.threats=[];S.nextAt=window.__t.gt+600});for(let i=0;i<20&&await pg.evaluate(()=>window.__t.S.pl.s)!=='ready';i++)await step(.25);
   await pg.keyboard.down(k);await step(.2);const d=await pg.evaluate(()=>({held:window.__t.S.held,s:window.__t.S.pl.s,down:document.getElementById('ward').classList.contains('down')}));
   await pg.keyboard.up(k);await step(.05);const u=await pg.evaluate(()=>({held:window.__t.S.held,down:document.getElementById('ward').classList.contains('down')}));
   check(d.held&&d.s==='act'&&d.down&&!u.held&&!u.down,'ch2 phase III: garde tenue par '+JSON.stringify(k)+' '+JSON.stringify([d,u]));await step(1.5)}
  // Entree sur le bouton d'action focalise (clic clavier) : appui, puis relachement a la touche relevee
  {await pg.evaluate(()=>{const S=window.__t.S;S.threats=[];S.nextAt=window.__t.gt+600});for(let i=0;i<20&&await pg.evaluate(()=>window.__t.S.pl.s)!=='ready';i++)await step(.25);
   await pg.focus('#ward');await pg.keyboard.down('Enter');await step(.2);const d=await pg.evaluate(()=>window.__t.S.held);await pg.keyboard.up('Enter');await step(.05);const u=await pg.evaluate(()=>window.__t.S.held);
   check(d&&!u,'ch2 phase III: Entree sur le bouton d\'action '+JSON.stringify([d,u]))}
  console.log('ch2',JSON.stringify(await pg.evaluate(()=>window.__n)));await ctx.close()}
 // ecran de demarrage (dist)
 for(const [ch,f] of [['ch1','site/ch1/index.html'],['ch2','site/ch2/index.html']]){
  const ctx=await b.newContext({viewport:{width:1100,height:760}});const pg=await ctx.newPage();pg.on('pageerror',e=>errs.push(ch+' gate: pageerror: '+e.message));
  await pg.goto('file://'+path.join(ROOT,f));await pg.waitForTimeout(300);
  await pg.evaluate(()=>document.activeElement&&document.activeElement.blur());
  for(const k of ['p','ArrowUp'])await pg.keyboard.press(k);await pg.waitForTimeout(300);
  const s=await pg.evaluate(()=>({gate:!!document.getElementById('gate'),menu:!document.getElementById('menu').hidden,pause:!document.getElementById('pause').hidden,ov:!document.getElementById('ov').hidden,cine:!!document.getElementById('cine')&&!document.getElementById('cine').hidden}));
  check(!s.gate&&s.menu&&!s.pause&&!s.ov&&!s.cine,ch+': P et fleche haut sans effet au menu direct '+JSON.stringify(s));console.log(ch,'ecran de demarrage',JSON.stringify(s));await ctx.close()}
 console.log('errs',errs);await b.close();process.exitCode=errs.length?1:0})().catch(e=>{console.log('errs',errs.concat('exception: '+e.message));process.exit(1)});
