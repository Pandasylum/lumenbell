// Écran de texte d'une phase : « Commencer » ne paraît que quand la suite est prête (LB.fondTexte ; Kevin, 30 déc. 2026).
//   node tests/bouton-pret.js     Chapitre IV : 1. appuis trop tôt (bouton, Entrée, Espace) ignorés et pas retenus, puis le bouton paraît, prend le focus, et passe au premier appui ;
//   2. préparation en erreur, 3. préparation qui ne finit jamais (secours raccourci) : le bouton paraît quand même et mène au jeu.
const R=require('path').resolve(__dirname,'..'),launch=require('./launch'),lis=require('./lis'),{copie,espion}=require('./squelette-page');
(async()=>{const b=await launch(),page=copie(R+'/site/ch4/index.html','ch4-bouton'),errs=[];
  for(const [cas,avant] of [['prête',''],['erreur',"LB.prep.lance=()=>{throw new Error('essai')}"],['sans fin',"{LB.FONDT_T.secours=2;const f=LB.prep.lance;LB.prep.lance=e=>f(e,[function*(){for(;;)yield 'attend'}])}"]]){
    const c=await b.newContext({viewport:{width:960,height:540},locale:'fr-FR'}),veut=(ok,q)=>{console.log(cas,':',q,ok?'ok':'NON');if(!ok)errs.push(cas+' : '+q)};
    await c.addInitScript(()=>{for(const k of ['intro','unl'])localStorage.setItem('lb-ch4-'+k,'3');localStorage.setItem('lb-ch4-intro','1')});await c.addInitScript(espion);
    const p=await c.newPage();p.on('pageerror',e=>errs.push(cas+' : '+e.message));await p.goto('file://'+page);await p.waitForTimeout(1200);
    /* tenue ouverte tant que les appuis trop tôt n'ont pas été essayés : la vitesse de la machine ne compte pas */
    await p.evaluate(a=>{if(a)__dedans(a+';0');else __dedans("{const f=LB.prep.lance;LB.prep.lance=(e,t,...r)=>f(e,[function*(){while(!window.__ouvre)yield 'attend'},...t],...r)};0")},avant?'(()=>{'+avant+'})()':'');
    await p.evaluate(()=>document.querySelector('#menu [data-diff=normal]').click());await p.waitForTimeout(250);await p.evaluate(()=>document.querySelector('#mphP [data-ph="1"]').click());
    const E=()=>p.evaluate(()=>{const o=document.getElementById('ov'),g=document.getElementById('go');return{carte:!o.hidden,vu:getComputedStyle(g).visibility==='visible',foc:document.activeElement===g}});
    if(!avant){await p.waitForTimeout(700);let e=await E();veut(e.carte&&!e.vu&&!e.foc,'pas de bouton avant la fin');await p.evaluate(()=>document.getElementById('go').click());await p.keyboard.press('Enter');await p.keyboard.press('Space');await p.evaluate(()=>{window.__ouvre=true});
      await lis.bouton(p);await p.waitForTimeout(700);e=await E();veut(e.carte&&e.vu&&e.foc,'appuis trop tôt ignorés, bouton là avec le focus')}
    else{veut(await lis.bouton(p),'le bouton paraît quand même')}
    await p.keyboard.press('Enter');const va=await p.waitForFunction(()=>document.getElementById('ov').hidden&&document.querySelector('.fondt').hidden,null,{timeout:12000}).then(()=>true,()=>false);veut(va,'un appui mène au jeu');await c.close()}
  await b.close();console.log('errs',errs);process.exitCode=errs.length?1:0})();
