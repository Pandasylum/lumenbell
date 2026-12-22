// Touches au PC (LB.touches, shared/js/37-touches.js ; Échap et menu : LB.menu.echap), aux trois chapitres, à la souris.
//  1. combat au PC : ni Menu, ni roue, ni Pause, ni Réessayer, ni bouton d'action à l'écran ; Échap ouvre le menu avec Reprendre et
//     Réessayer, Échap reprend ; menu ouvert, réglages ouverts : Échap ne ferme que les réglages ;
//  2. réglage : F pour l'action ; F agit, Espace n'agit plus, le clic agit toujours, la touche reste après rechargement ;
//     P donné à Réessayer : échange avec Pause ; Échap annule un choix ; Entrée et Ctrl refusées ; Par défaut rend Espace ;
//     (le geste compte même si le Veilleur n'est pas prêt : appel à LB.hero.press) ;
//  3. au doigt : pas de ligne Touches.
// Sortie attendue : errs []
const fs=require('fs'),path=require('path');const launch=require('./launch');const errs=[];
const F=ch=>'http://lumenbell.test/'+ch+'/index.html?from=hub';
/* copie servie avec LB exposé (window.LB), sous une adresse http : la page livrée n'est pas modifiée, et localStorage survit au rechargement (en file://, écriture différée) */
const ouvre=pg=>pg.route('**/*',r=>{const f=path.resolve(__dirname,'../site'+new URL(r.request().url()).pathname);r.fulfill({contentType:'text/html; charset=utf-8',body:fs.readFileSync(f,'utf8').replace('const LB={','const LB=window.LB={')})});
const CH=process.argv[2]?[process.argv[2]]:['ch1','ch2','ch3'];
(async()=>{const b=await launch();
 for(const ch of CH){const check=(c,m)=>{if(!c)errs.push(ch+' : '+m)};
  const n=+ch[2],ctx=await b.newContext({viewport:{width:1280,height:720},locale:'fr-FR'});
  await ctx.addInitScript(n=>{for(const k of ['intro','cine-p1in','cine-1in'])try{localStorage.setItem('lb-ch'+n+'-'+k,'1')}catch(e){}},n);
  const pg=await ctx.newPage();await ouvre(pg);pg.on('pageerror',e=>errs.push(ch+' : pageerror : '+e.message));
  const cache=id=>pg.evaluate(id=>{const e=document.getElementById(id);return !e||!e.offsetParent&&getComputedStyle(e).position!=='fixed'||getComputedStyle(e).display==='none'||!e.getClientRects().length},id);
  const attend=(f,m,...a)=>pg.waitForFunction(f,a[0],{timeout:20000}).catch(()=>check(false,m));
  const jeu=async()=>{await pg.click('#mphM [data-diff=normal]');
   await attend(()=>{const c=document.getElementById('cine'),o=document.getElementById('ov'),s=document.getElementById('skip');if(c&&!c.hidden)LB.cine.skip();else if(s&&!s.hidden)s.click();if(!o.hidden){document.getElementById('go').click();return true}return false},'carte de phase absente');
   await pg.waitForTimeout(200)};
  await pg.goto(F(ch));await pg.waitForTimeout(400);await jeu();
  for(const id of ['menuBtn','gearMenu','gearHead','pauseBtn','retryBtn','ward'])check(await cache(id),'#'+id+' visible en combat');
  const menu=()=>pg.evaluate(()=>({m:!document.getElementById('menu').hidden,r:!document.getElementById('mResume').hidden,e:!document.getElementById('mRetry').hidden,s:LB.settings.visible()}));
  await pg.keyboard.press('Escape');let m=await menu();check(m.m&&m.r&&m.e,'Échap en combat : menu avec Reprendre et Réessayer attendu '+JSON.stringify(m));
  await pg.click('#mGear');await pg.keyboard.press('Escape');m=await menu();check(m.m&&!m.s,'Échap dans les réglages ferme les réglages seuls '+JSON.stringify(m));
  await pg.keyboard.press('Escape');m=await menu();check(!m.m,'Échap au menu : combat repris '+JSON.stringify(m));
  // réglage
  await pg.keyboard.press('Escape');await pg.click('#mGear');
  const nom=t=>pg.textContent('#lbSet .hstouche[data-t='+t+']'),met=async(t,k)=>{await pg.click('#lbSet .hstouche[data-t='+t+']');await pg.keyboard.press(k)};
  check(await nom('act')==='Espace','action : Espace attendu');
  await met('act','f');check(await nom('act')==='F','action : F attendu, '+await nom('act'));
  await met('retry','p');check(await nom('retry')==='P'&&await nom('pause')==='R','échange P et R : '+await nom('retry')+' '+await nom('pause'));
  await met('pause','Escape');check(await nom('pause')==='R'&&(await menu()).s,'Échap annule le choix sans fermer');
  await met('pause','Enter');check(await nom('pause')==='…','Entrée refusée');await pg.keyboard.press('Control+k');check(await nom('pause')==='…','Ctrl refusée');await pg.keyboard.press('Escape');
  const est=()=>pg.evaluate(()=>{const e=(k,c)=>LB.touches.est('act',{key:k,code:c});return[e('f','KeyF'),e(' ','Space'),e('w','KeyW')].map(Number).join('')});
  check(await est()==='100','seul F agit : '+await est());
  await pg.keyboard.press('Escape');await pg.keyboard.press('Escape');check(!(await menu()).m,'combat repris');
  await pg.evaluate(()=>{window.__p=0;const P=LB.hero.press;LB.hero.press=function(){window.__p++;return P.apply(this,arguments)}});
  /* le Veilleur peut être en action, en récupération ou touché : on répète le geste jusqu'à ce qu'il compte (12 s au plus) */
  const compte=()=>pg.evaluate(()=>window.__p),agit=async f=>{const a=await compte();for(let i=0;i<40;i++){await f();await pg.waitForTimeout(100);if(await compte()>a)return true;await pg.waitForTimeout(200)}return false};
  check(await agit(()=>pg.keyboard.press('f')),'F sans effet');
  const a=await compte();for(let i=0;i<4;i++){await pg.keyboard.press(' ');await pg.waitForTimeout(100)}check(await compte()===a,'Espace agit encore');
  check(await agit(()=>pg.mouse.click(640,300)),'clic sans effet');
  await pg.reload();await pg.waitForTimeout(400);check(await est()==='100','touche perdue au rechargement');
  await pg.click('#mGear');await pg.click('#lbSet .hsdef');check(await est()==='011'&&await nom('act')==='Espace','Par défaut : '+await est());
  await ctx.close();
  const t=await b.newContext({viewport:{width:915,height:412},hasTouch:true,isMobile:true,locale:'fr-FR'}),q=await t.newPage();await ouvre(q);await q.goto(F(ch));await q.waitForTimeout(300);
  check(await q.evaluate(()=>!document.querySelector('.hstouches')),'ligne Touches présente au doigt');await t.close();console.log(ch,'fini')}
 console.log('errs',errs);await b.close();process.exitCode=errs.length?1:0})().catch(e=>{console.log('errs',errs.concat('exception : '+e.message));process.exit(1)});
