// Manette simulée (shared/js/39-manette.js), sur les trois chapitres et le hub.
// Menu : la croix choisit, A valide ; combat : A = appui puis relâchement de la touche Action, Start = pause puis reprise. Sortie attendue : errs []
const path=require('path');const launch=require('./launch'),{parti}=require('./lis');
const errs=[];
const PAD=()=>{const p={axes:[0,0],buttons:Array.from({length:17},()=>({pressed:false}))};window.__pad=p;navigator.getGamepads=()=>[p];
  window.__touches=[];for(const t of ['keydown','keyup'])addEventListener(t,e=>window.__touches.push(t+':'+e.code),true)};
(async()=>{const b=await launch();
  for(const ch of ['ch1','ch2','ch3','']){const nom=ch||'hub';
    const pg=await b.newPage({viewport:{width:1100,height:700}});pg.on('pageerror',e=>errs.push(nom+': '+e.message));
    await pg.addInitScript(PAD);await pg.goto('file://'+path.resolve(__dirname,'../site/'+ch+(ch?'/':'')+'index.html'));await pg.waitForTimeout(500);
    await pg.evaluate(()=>dispatchEvent(new Event('gamepadconnected')));
    const appuie=async(i,ms=80)=>{await pg.evaluate(i=>__pad.buttons[i].pressed=true,i);await pg.waitForTimeout(ms);await pg.evaluate(i=>__pad.buttons[i].pressed=false,i);await pg.waitForTimeout(200)};
    const choisi=()=>pg.evaluate(()=>{const a=document.activeElement;return a&&a.classList.contains('lb-pad')?a.id||a.dataset.diff||a.dataset.ph||a.dataset.n||a.textContent:null});
    const vis=s=>pg.evaluate(s=>{const e=document.querySelector(s);return !!e&&e.getClientRects().length>0},s);
    if(await vis('#gate')){/* langue, puis Veilleur ou Veilleuse, qui ignore un instant l'appui de la langue */await appuie(0);await pg.waitForTimeout(600);await appuie(0);await pg.waitForTimeout(800);if(await vis('#gate'))errs.push(nom+': A ne passe pas l’écran de démarrage')}
    await appuie(13);const c1=await choisi();await appuie(13);const c2=await choisi();
    if(!c1||c1===c2)errs.push(nom+': la croix ne choisit pas ('+c1+' puis '+c2+')');
    if(!ch){await pg.close();continue}
    await pg.evaluate(()=>document.querySelector('#mphM [data-diff=normal]').focus());await appuie(0);
    if(await choisi()!=='1')errs.push(nom+': menu des phases, la phase I n’est pas choisie d’avance ('+await choisi()+')');
    await appuie(1);if(!await vis('#mphM'))errs.push(nom+': B ne ramène pas aux difficultés');
    await appuie(0);await appuie(0);await parti(pg);
    for(let i=0;i<8&&(await vis('#cine')||await vis('#skip'));i++){await appuie(9);await pg.waitForTimeout(900)}   /* films et entrée du boss : Start passe */
    if(await vis('#menu'))errs.push(nom+': A ne lance pas le combat');
    /* jusqu'au combat : A passe les cartes, Start est réessayé tant que l'entrée du boss n'est pas finie */
    let pause=false;for(let i=0;i<25&&!pause;i++){await pg.waitForTimeout(700);if(await vis('#ov')){await appuie(0);continue}await appuie(9);pause=await vis('#pause')}
    if(!pause){errs.push(nom+': Start ne met pas en pause');await pg.close();continue}
    await appuie(9);if(await vis('#pause'))errs.push(nom+': Start ne reprend pas');
    await pg.evaluate(()=>window.__touches=[]);await appuie(0,300);const t=await pg.evaluate(()=>__touches.join());
    if(t!=='keydown:Space,keyup:Space')errs.push(nom+': A en combat = '+t);
    await pg.close()}
  await b.close();console.log('errs',errs);process.exit(errs.length?1:0)})();
