// Test de fumee, parametre : node smoke.js [ch1|ch2|all]  (defaut : all). Sortie attendue : errs []
// ch1 : controle statique de LB.BOSS_DIFF sur site/ch1/index.html, puis 3 phases x 3 difficultes (Facile, Normal, Difficile) sur build/out/test.html.
// ch2 (Silent Bells) sur site/ch2/index.html :
//  - syntaxe du script final, puis Normal et Difficile : prologue, phases I, II, III (deblocage via localStorage db-unl),
//    PV du Veilleur affiches (4 en Normal, 3 en Difficile) ;
//  - sans aucune cle de sauvegarde : phase I seule ouverte (LB.phases) ; les phases battues, II et III se lancent directement
//    depuis le menu des phases, sans le prologue, en Facile, Normal et Difficile ; l'Epreuve se lance depuis le menu (frise fermee) ;
//  - aucun appel reseau externe : controle statique du fichier (aucune URL http(s) ni API reseau), puis en jeu,
//    hors ligne, toute requete autre que file:/data:/blob: (page, sous-ressource, worker, WebSocket, appel d'API
//    reseau depuis le script) est interceptee et comptee comme erreur ;
//  - rythme uniforme et PV/seuils des boss (controles statiques, voir CLAUDE.md, « Difficulte et chapitres »).
// Commun aux deux chapitres : la liste d'erreurs, le lancement du navigateur, la sortie et le code de retour.
const fs=require('fs'),path=require('path');const launch=require('./launch');
const which=process.argv[2]||'all';
if(!['ch1','ch2','all'].includes(which)){console.log('usage : node smoke.js [ch1|ch2|all]');process.exit(2)}
const errs=[];

const ch1=async b=>{
const html=fs.readFileSync(path.resolve(__dirname,'../site/ch1/index.html'),'utf8');
{const n=errs.length;errs.push(...require('./boss-diff-static')(html,'ch1'));console.log('boss-diff (statique)',errs.length>n?'KO':'OK')}
const pg=await (await b.newContext({viewport:{width:1100,height:760}})).newPage();
pg.on('pageerror',e=>errs.push(e.message));
await pg.goto('file://'+path.resolve(__dirname,'../build/out/test.html'));await pg.waitForTimeout(300);
for(const d of ['easy','normal','hard']){
 await pg.evaluate(d=>window.__t.applyDiff(d),d);await pg.waitForTimeout(150);
 for(const ph of [1,2,3]){
  await pg.evaluate(p=>window.__t.goPhase(p),ph);await pg.waitForTimeout(250);
  await pg.evaluate(()=>{const g=document.getElementById('go');if(g.offsetParent)g.click()});await pg.waitForTimeout(1200);
  await pg.keyboard.press('Space');await pg.waitForTimeout(400);
 }
}
// texte de la phase fermé deux fois de suite (double appui) : on reste en phase III
{const r=await pg.evaluate(()=>{const W=window.__t,go=document.getElementById('go');for(const k of ['p1in','p3in'])localStorage.setItem('lb-ch1-cine-'+k,'1');W.applyDiff('normal');W.annonce(3);const carte=!W.LB.card.el.ov.hidden;go.click();go.click();W.LB.scene.passe();return{carte,p3:!!W.getR()}});
 if(!r.carte||!r.p3)errs.push('double appui sur « Commencer » en phase III : '+JSON.stringify(r))}
// souffle (phases I et III) : garde plus courte que la garde commune (T.flpart), sans grâce : bouclier levé = arrêté, bouclier retombé juste avant = touché, sans appui = touché (docs/decisions/2026-12-24-rythme-commun.md)
for(const d of ['easy','normal','hard'])for(const ph of [1,3])for(const marge of [.04,-.04,null]){
 const touche=await pg.evaluate(([d,ph,marge])=>{const W=window.__t,N=1/60;W.applyDiff(d);W.goPhase(ph);W.start();const S=()=>ph===1?W.getG():W.getR(),pv=o=>o.php;
  const o=S();o.mode='play';let K;if(ph===1){o.boss.s='fl_in';o.boss.t=0;K=W.T.fli+W.T.flo}else{W.rLaunch('breath');K=o.atk.hits[0].at-o.atk.t}
  W.LB.hero.part=1;const avant=pv(o),a=K-(W.LB.hero.dur('block').act*W.T.flpart-marge);let fait=marge==null;for(let t=0;t<K+.1;t+=N){if(!fait&&t>=a){fait=true;W.press();W.LB.hero.release(o.pl)}W.adv(N)}return avant-pv(S())},[d,ph,marge]);
 if(touche!==(marge>0?0:1))errs.push('souffle '+d+' phase '+ph+(marge==null?' : sans appui':marge>0?' : bouclier levé':' : bouclier retombé')+', '+touche+' PV perdu')}
// fin de la phase I : dernier rocher paré, le Colosse se redresse (fy_sol, T.fysol) puis la scène part (DEPART, 27-fins-kit.js)
{const suite=await pg.evaluate(()=>{const W=window.__t,N=1/60;W.applyDiff('normal');W.goPhase(1);W.start();const o=W.getG(),L=[];o.mode='play';o.bhp=1;o.fy={lvl:1,i:3,miss:0,seq:['j','j','j','r'],ok:[],rocks:1};o.boss.s='rk_j';o.boss.t=W.T.rkj-.1;W.press();
  for(let t=0;t<1.2;t+=N){W.adv(N);if(L[L.length-1]!==o.boss.s)L.push(o.boss.s)}return L.join()});
 if(suite!=='rk_j,fy_sol,fin')errs.push('fin de la phase I : '+suite)}
};

const ch2=async b=>{
const FILE=path.resolve(__dirname,'../site/ch2/index.html');
const html=fs.readFileSync(FILE,'utf8');let nScript=0;
for(const m of html.matchAll(/<script>([\s\S]*?)<\/script>/g)){nScript++;try{new Function(m[1])}catch(e){errs.push('syntaxe: '+e.message)}}
if(nScript!==1)errs.push('scripts: '+nScript+' au lieu de 1');
console.log('syntaxe',errs.length?'KO':'OK');
// statique : aucune URL externe ni API reseau dans le fichier publie
{const n=errs.length;
 for(const m of html.matchAll(/(?:https?:)?\/\/[a-z0-9-]+(?:\.[a-z0-9-]+)+(?=[\/"'\s)?:]|$)/gi))errs.push('URL externe: '+m[0]);
 for(const m of html.matchAll(/\b(?:fetch\s*\(|XMLHttpRequest|WebSocket|EventSource|sendBeacon|serviceWorker|importScripts|import\s*\(|window\.open\s*\()/g))errs.push('API reseau: '+m[0]);
 // seules ressources liees admises : les fichiers communs du site (polices, sons partages ; build_site.py, dedoublonne)
 const seuls=html.replace(/<link rel="stylesheet" href="\.\.\/fonts\.css">|<script src="\.\.\/sons\.js"><\/script>/g,'');
 for(const m of seuls.matchAll(/<(?:a|link|iframe|img|script|source|audio|video|embed|object|form)\b[^>]*\b(?:href|src|action|data)\s*=/gi))errs.push('ressource liee: '+m[0]);
 console.log('reseau (statique)',errs.length>n?'KO':'OK')}
// statique : rythme uniforme (CLAUDE.md, « Difficulte et chapitres ») : la vitesse de la difficulte (d.sp) ne doit plus entrer dans les durees
// internes des motifs, et f ne multiplie ni les planchers (VX.gap, SP.floor, gap) ni l'ecart de la pluie
{const n=errs.length;
 if(/\b(?:S\.d|d|D)\.sp\b/.test(html))errs.push('rythme: d.sp lu dans le script (la difficulte ne multiplie pas le rythme interne)');
 if(!/f=1\/\(RHY\.sp\*/.test(html))errs.push('rythme: f n\'est plus calcule depuis RHY.sp');
 for(const m of html.matchAll(/(?:(?<![.\w])gap|VX\.gap\[\w+\]|SP\.floor\[\w+\]|VX\.pe\.\w+|G\[[01]\])\s*\*\s*f\b/g))errs.push('rythme: plancher ou ecart multiplie par f: '+m[0]);
 {const m=html.match(/\bVOICE_SPEED\s*=\s*([\d.]+)/);
  if(!m)errs.push('rythme: VOICE_SPEED introuvable');
  else if(+m[1]!==1){const fs=require('fs'),dd=require('path').join(__dirname,'..','docs','decisions');
   const ok=fs.readdirSync(dd).some(x=>/\.md$/.test(x)&&fs.readFileSync(require('path').join(dd,x),'utf8').includes('VOICE_SPEED='+m[1]));
   if(!ok)errs.push('rythme: VOICE_SPEED='+m[1]+' sans entree dans docs/decisions (ecrire "VOICE_SPEED='+m[1]+'")')}}
 console.log('rythme uniforme (statique)',errs.length>n?'KO':'OK')}
// statique : PV et seuils des boss de LB.BOSS_DIFF (forme de la table, aucune copie locale)
{const n=errs.length;errs.push(...require('./boss-diff-static')(html,'ch2'));console.log('boss-diff (statique)',errs.length>n?'KO':'OK')}
const ctx=await b.newContext({viewport:{width:1100,height:760},offline:true});
await ctx.addInitScript(()=>{try{localStorage.setItem('db-unl','3');localStorage.setItem('lb-ch1-unl','3')}catch(e){}});
// toute requete HTTP(S) du contexte (page, workers) est interceptee et refusee
await ctx.route(u=>!/^(file|data|blob):/.test(u.href),r=>{errs.push('reseau: '+r.request().url());return r.abort()});
// appels d'API reseau depuis le script, meme s'ils echouaient en silence hors ligne
await ctx.addInitScript(()=>{const hit=(k,u)=>{try{console.error('reseau-api '+k+' '+u)}catch(e){}};
 const F=window.fetch;window.fetch=function(u){hit('fetch',u&&u.url||u);return F.apply(this,arguments)};
 const O=XMLHttpRequest.prototype.open;XMLHttpRequest.prototype.open=function(m,u){hit('xhr',u);return O.apply(this,arguments)};
 const W=window.WebSocket;window.WebSocket=function(u){hit('websocket',u);return new W(...arguments)};
 if(navigator.sendBeacon){const B=navigator.sendBeacon.bind(navigator);navigator.sendBeacon=(u,d)=>{hit('beacon',u);return B(u,d)}}
 const E=window.EventSource;if(E)window.EventSource=function(u){hit('eventsource',u);return new E(...arguments)};
 window.open=u=>{hit('window.open',u);return null}});
let pg=await ctx.newPage();
pg.on('websocket',w=>errs.push('websocket: '+w.url()));
pg.on('worker',w=>{if(!/^(file|data|blob):/.test(w.url()))errs.push('worker: '+w.url())});
pg.on('popup',p=>errs.push('popup: '+p.url()));
pg.on('pageerror',e=>errs.push('pageerror: '+e.message));
pg.on('console',m=>{if(m.type()==='error')errs.push('console: '+m.text())});
pg.on('requestfailed',r=>errs.push('requestfailed: '+r.url()));
await pg.goto('file://'+FILE);await pg.waitForTimeout(500);
const st=()=>pg.evaluate(()=>({ph:document.body.dataset.ph,eye:document.getElementById('hdEye').textContent,
 menu:!document.getElementById('menu').hidden,card:!document.getElementById('ov').hidden,skip:!document.getElementById('skip').hidden||!!document.getElementById('cine')&&!document.getElementById('cine').hidden,
 ward:document.getElementById('ward').textContent,boss:document.getElementById('nmB').textContent,hp:document.getElementById('hpPn').textContent,
 locked:[...document.querySelectorAll('#phases button')].map(x=>x.disabled?1:0).join('')}));
// passe prologue (cadre commun LB.cine, #cine) et cinematique (Entree) jusqu'a la carte de phase
const toCard=async lbl=>{for(let i=0;i<110;i++){const s=await st();if(s.card)return s;if(s.skip)await pg.keyboard.press('Enter');await pg.waitForTimeout(250)}errs.push(lbl+': carte de phase jamais affichee');return st()};
const play=async(lbl,ph,hp)=>{let s=await toCard(lbl);
 await pg.click('#go');await pg.waitForTimeout(300);
 for(let i=0;i<12;i++){await pg.keyboard.down('Space');await pg.waitForTimeout(120);await pg.keyboard.up('Space');await pg.waitForTimeout(380)}
 s=await st();console.log(lbl,JSON.stringify(s));
 if(s.ph!==String(ph))errs.push(lbl+': phase interne '+s.ph+' au lieu de '+ph);
 if(s.menu)errs.push(lbl+': menu affiche');
 if(!s.hp.endsWith('/'+hp))errs.push(lbl+': PV '+s.hp+' (max attendu '+hp+')')};
const closeCard=async()=>{for(let i=0;i<24;i++){const r=await pg.evaluate(()=>({dead:/^0\//.test(document.getElementById('hpPn').textContent),card:!document.getElementById('ov').hidden}));if(!r.dead||r.card)break;await pg.waitForTimeout(250)}   // PV a 0 : la carte de defaite arrive apres l'animation de mort ; on l'attend avant de la fermer (sinon elle intercepte le clic suivant)
 await pg.evaluate(()=>{const o=document.getElementById('ov');if(o&&!o.hidden)document.getElementById('go').click()});await pg.waitForTimeout(100)};
console.log('menu',JSON.stringify(await st()));
if(await pg.evaluate(()=>localStorage.getItem('db-unl'))!=='3')errs.push('db-unl non pose');
for(const [dk,hp] of [['normal',4],['hard',3]]){
 if(dk!=='normal'){await pg.evaluate(()=>{const o=document.getElementById('ov');if(o&&!o.hidden)document.getElementById('go').click()});await pg.waitForTimeout(100);await pg.evaluate(()=>document.getElementById('menuBtn').click());await pg.waitForTimeout(300)}
 await pg.click('[data-diff='+dk+']');await pg.click('#mphP [data-ph="1"]');await pg.waitForTimeout(300);
 await play(dk+' phase I',2,hp);
 // frise : boutons I, II, III ; ORDER=[2,1,3]
 const s0=await st();if(s0.locked!=='000')errs.push('phases verrouillees malgre db-unl=3: '+s0.locked);
 await closeCard();await pg.$eval('#phases button[data-ph="2"]',e=>e.click());await pg.waitForTimeout(300);   // hard : la carte de defaite (PV 0) est restee affichee
 await play(dk+' phase II',1,hp);
 await closeCard();await pg.$eval('#phases button[data-ph="3"]',e=>e.click());await pg.waitForTimeout(300);
 await play(dk+' phase III',3,hp)}
// sans cle : phase I seule (decision 2026-12-24-choix-phase), puis chapitre battu en Difficile : tout est ouvert
{const ctx2=await b.newContext({viewport:{width:1100,height:760},offline:true});
 await ctx2.route(u=>!/^(file|data|blob):/.test(u.href),r=>{errs.push('reseau: '+r.request().url());return r.abort()});
 pg=await ctx2.newPage();pg.on('pageerror',e=>errs.push('pageerror: '+e.message));
 await pg.goto('file://'+FILE);await pg.waitForTimeout(500);await pg.waitForTimeout(200);
 {const k=await pg.evaluate(()=>Object.keys(localStorage).join());if(k!=='lb-ch2-phases')errs.push('sans cle : localStorage contient '+k)}
 const s0=await st();console.log('sans cle, menu',JSON.stringify(s0));if(s0.locked!=='011')errs.push('sans cle : frise '+s0.locked+' au lieu de 011');
 await pg.addInitScript(()=>localStorage.setItem('lb-ch2-phases','{"hard":3}'));await pg.reload();await pg.waitForTimeout(700);
 for(const [dk,gp,ph,hp] of [['normal',3,3,4],['hard',2,1,3],['easy',3,3,6]]){
  await pg.click('[data-diff='+dk+']');await pg.click('#mphP [data-ph="'+gp+'"]');await pg.waitForTimeout(300);   // menu des phases -> la phase, sans finir la precedente
  if(await pg.evaluate(()=>!document.getElementById('cine').hidden))errs.push(dk+' phase '+gp+' choisie au menu : le prologue se joue');
  await play('menu '+dk+' phase '+['','I','II','III'][gp]+' directe',ph,hp);
  await pg.evaluate(()=>{const o=document.getElementById('ov');if(o&&!o.hidden)document.getElementById('go').click()});await pg.waitForTimeout(100);await pg.evaluate(()=>document.getElementById('menuBtn').click());await pg.waitForTimeout(300)}
 await pg.click('[data-diff=trial]');await pg.waitForTimeout(200);await pg.click('[data-diff=tn]');await pg.waitForTimeout(300);
 const t=await toCard('Epreuve');console.log('sans cle, Epreuve',JSON.stringify(t));
 if(t.ph!=='2'||!t.hp.endsWith('/4')||t.locked!=='111')errs.push('Epreuve : phase '+t.ph+', PV '+t.hp+', frise '+t.locked+' (attendu phase I, 4 PV, frise fermee)');
 await ctx2.close()}
// pages non file: ouvertes par la page (onglet, navigation) : aucune
for(const p of ctx.pages())if(!p.url().startsWith('file:'))errs.push('page externe: '+p.url());
};

(async()=>{const b=await launch();
try{if(which!=='ch2')await ch1(b);if(which!=='ch1')await ch2(b)}catch(e){errs.push('exception: '+e.message)}
console.log('errs',errs);await b.close();process.exitCode=errs.length?1:0})()
