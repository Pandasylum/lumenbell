// Verrou des phases et menu des phases (LB.phases, shared/js/19-phases.js ; docs/decisions/2026-12-24-choix-phase.md), sur chaque chapitre (argument : ch1 … ch5 ; sans : tous).
// - une difficulté ouvre le menu des phases, Retour et Échap ramènent aux difficultés, une phase fermée ne se lance pas ;
// - battre une phase ouvre la suivante dans cette difficulté et les plus faciles, jamais les plus dures ; les boutons de combat suivent ;
// - une sauvegarde d'avant le verrou garde ouvert tout ce qui a été atteint ;
// - la version normale (site/) ne contient rien de la version d'essai ; avec shared/essai/essai.js, tout s'ouvre et « Tout ouvert » sur Non rend les verrous, sans toucher à la progression.
const fs=require('fs'),path=require('path'),launch=require('./launch');
const errs=[],R=path.resolve(__dirname,'..'),CHS=process.argv[2]?[process.argv[2]]:['ch1','ch2','ch3','ch4','ch5','ch6','ch7'];
const page=ch=>path.join(R,'site',ch,'index.html'),ESSAI=fs.readFileSync(path.join(R,'shared/essai/essai.js'),'utf8');
for(const ch of [...CHS,''])if(/LB\.ESSAI|lb-essai|Tout ouvert|Everything unlocked/.test(fs.readFileSync(page(ch),'utf8')))errs.push((ch||'hub')+' : la version normale contient la version d\'essai');
/* état lu à l'écran : menu (o ouverte, x fermée), combat, et ce que la page montre */
const lit=()=>{const q=s=>document.querySelector(s),L=s=>[...document.querySelectorAll(s)];
  return{menu:L('#mphP [data-ph]').map(b=>b.getAttribute('aria-disabled')==='true'?'x':'o').join(''),combat:L('#phases button').map(b=>b.disabled?'x':'o').join(''),
    vue:q('#menu').hidden?'jeu':!q('#mphP').hidden?'phases':!q('#mphT').hidden?'epreuve':'difficultes',ph:L('#phases li').findIndex(l=>l.classList.contains('on'))+1,cle:localStorage.getItem('lb-'+window.__ch+'-phases')}};
(async()=>{const b=await launch();
  const ouvre=async(ch,cles,essai)=>{const ctx=await b.newContext({viewport:{width:915,height:412},locale:'fr-FR'}),pg=await ctx.newPage();pg.on('pageerror',e=>errs.push(ch+' : '+e.message));
    await pg.addInitScript(([ch,c])=>{window.__ch=ch;if(localStorage.getItem('__i'))return;localStorage.setItem('__i','1');for(const k in c)localStorage.setItem(k,c[k])},[ch,cles]);
    /* LB rendu visible pour gagner une phase sans la jouer ; essai.js glissé avant le premier usage du menu, comme le fait le build */
    await pg.route('**/index.html*',r=>{let h=fs.readFileSync(page(ch),'utf8');h=h.replace('const LB={};','const LB=window.LB={};');
      if(essai){const i=h.indexOf('LB.setup({id:');h=h.slice(0,i)+ESSAI+h.slice(i)}r.fulfill({body:h,contentType:'text/html'})});
    await pg.goto('file://'+page(ch));await pg.waitForTimeout(250);
    const clic=s=>pg.evaluate(s=>document.querySelector(s).click(),s),etat=()=>pg.evaluate(lit);
    
    const depart=async()=>{await pg.waitForFunction(()=>document.querySelector('#menu').hidden,null,{timeout:4000}).catch(()=>{});
      /* son texte d'abord, sur le fond à la lanterne : « Commencer », puis la phase dès qu'elle est prête */if(await pg.evaluate(()=>!!document.querySelector('.fondt:not([hidden])'))){await pg.waitForFunction(()=>!document.querySelector('#ov').hidden,null,{timeout:4000}).catch(()=>{});await require('./lis').bouton(pg);await clic('#go');await pg.waitForFunction(()=>document.querySelector('#ov').hidden&&document.querySelector('.fondt').hidden,null,{timeout:9000}).catch(()=>errs.push(ch+' : le texte de la phase ne part pas'))}};
    return{pg,ctx,clic,etat,depart,verrous:async()=>{const r=[];for(const d of ['easy','normal','hard']){await clic('#mphM [data-diff='+d+']');r.push((await etat()).menu);await clic('#mBackP')}return r.join(' ')}}};
  const veut=(ch,quoi,a,x)=>{if(a!==x)errs.push(ch+' : '+quoi+' = '+a+' au lieu de '+x)};
  for(const ch of CHS){const n=ch.slice(2),I='lb-'+ch+'-',vues={[I+'intro']:'1',[I+'lecon']:'1'};
    {const p=await ouvre(ch,vues);   /* joueur neuf, puis phase I battue en Normal */
      veut(ch,'rien de battu',await p.verrous(),'oxx oxx oxx');
      await p.clic('#mphM [data-diff=normal]');veut(ch,'vue après Normal',(await p.etat()).vue,'phases');
      await p.clic('#mphP [data-ph="2"]');veut(ch,'phase fermée touchée',(await p.etat()).vue,'phases');
      await p.pg.keyboard.press('Escape');veut(ch,'Échap',(await p.etat()).vue,'difficultes');
      await p.pg.keyboard.press('Enter');veut(ch,'Entrée sur Normal',(await p.etat()).vue,'phases');
      await p.pg.keyboard.press('Enter');await p.depart();let e=await p.etat();veut(ch,'Entrée sur la phase I',e.vue+e.ph,'jeu1');veut(ch,'combat, rien de battu',e.combat,'oxx');
      await p.pg.evaluate(n=>LB.feats.won(+n,1,{hp:2}),n);e=await p.etat();veut(ch,'combat, phase I battue',e.combat,'oox');veut(ch,'clé',e.cle,'{"easy":0,"normal":1,"hard":0}');
      await p.clic('#menuBtn');await p.pg.waitForTimeout(250);   /* sans recharger : une clé tout juste écrite peut manquer à la page rechargée (file://) */
      veut(ch,'phase I battue en Normal',await p.verrous(),'oox oox oxx');
      await p.clic('#mphM [data-diff=easy]');await p.clic('#mphP [data-ph="2"]');await p.depart();e=await p.etat();veut(ch,'phase II lancée du menu',e.vue+e.ph,'jeu2');
      await p.ctx.close()}
    {const p=await ouvre(ch,{...vues,[I+'phases']:'{"hard":2}'});veut(ch,'phase II battue en Difficile',await p.verrous(),'ooo ooo ooo');await p.ctx.close()}
    for(const [nom,cles,x] of [['fin vue',{[I+'end']:'1'},'ooo'],['phase II débloquée',{[I+'unl']:'2'},'oox'],['entrée de la phase III vue',{[I+(ch==='ch2'?'cine-3in':'cine-p3in')]:'1'},'ooo'],['défaite en phase II',{'lb-feats':JSON.stringify({got:{},n:{['def-'+n+'-2']:1}})},'oox'],['clé abîmée',{[I+'phases']:'{'},'oxx']]){
      const p=await ouvre(ch,{...vues,...cles});veut(ch,'ancienne sauvegarde, '+nom,await p.verrous(),[x,x,x].join(' '));await p.ctx.close()}
    {const p=await ouvre(ch,vues,true);veut(ch,'essai',await p.verrous(),'ooo ooo ooo');veut(ch,'essai, clé',(await p.etat()).cle||'null','{"easy":0,"normal":0,"hard":0}');
      await p.clic('#mGear');await p.clic('#lbSet [data-id=essai] [data-v=false]');await p.clic('#mGear');veut(ch,'essai, Tout ouvert sur Non',await p.verrous(),'oxx oxx oxx');await p.ctx.close()}
    console.log(ch,'vu')}
  await b.close();console.log('errs',errs);process.exit(errs.length?1:0)})().catch(e=>{console.log('errs',errs.concat('exception : '+e.message));process.exit(1)});
