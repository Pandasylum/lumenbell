// Épreuve de la terre (Chapitre III) : mêmes règles que les Épreuves du feu et de l'eau. Usage : node tests/ch3-trial.js (python3 build/build_site.py avant). Sortie attendue : errs []
//  - sous-menu : nom, note (4 lignes), Normal / Difficile, frise des phases masquée, aide verrouillée (la forme du menu est aussi contrôlée par tests/trial.js menu) ;
//  - 4 PV au départ, tous les PV rendus entre les phases, temps / coups / parfaits portés d'une phase à l'autre ;
//  - une chute = « Recommencer » à la phase I, 4 PV, temps remis à zéro ; la fin affiche le tableau et enregistre le record (lb-ch3-best-tn) ;
//  - hauts faits : 3-trialE, L-trials, L-cloak, L-lantern seulement en Épreuve (une partie Normale n'allume pas Passé par la terre).
const path=require('path');const launch=require('./launch'),{horloge,avance}=require('./horloge');
(async()=>{const b=await launch(),errs=[],ck=(c,m)=>{if(!c)errs.push(m)};
for(const lang of ['fr','en']){
 const ctx=await b.newContext({viewport:{width:1100,height:760},locale:lang==='fr'?'fr-FR':'en-US'});
 await ctx.addInitScript(()=>{if(!sessionStorage.getItem('__i')){sessionStorage.setItem('__i','1');for(const k of ['intro','cine-p1in','cine-p1out','cine-p2in','cine-p2out','cine-p3in','cine-p3out'])localStorage.setItem('lb-ch3-'+k,'1')}window.__lbTest={skip:6}});
 await horloge(ctx);const pg=await ctx.newPage();pg.on('pageerror',e=>errs.push(lang+' pageerror: '+e.message));
 await pg.goto('file://'+path.resolve(__dirname,'../site/ch3/index.html'));await avance(pg,500);
 const T=await pg.evaluate(()=>{const t=document.querySelector('#mphM [data-diff=trial]');return{b:t.querySelector('b').textContent,dis:t.getAttribute('aria-disabled')}});
 ck(T.b===(lang==='fr'?"Épreuve de la terre":'Trial by Earth')&&T.dis!=='true',lang+': bouton de l\'Épreuve '+JSON.stringify(T));
 await pg.click('#mphM [data-diff=trial]');await avance(pg,100);
 const N=await pg.evaluate(()=>({lines:[...document.querySelectorAll('#trialNote li')].map(x=>x.textContent),sub:[...document.querySelectorAll('#mphT button')].map(x=>x.textContent)}));
 ck(N.lines.length===4&&N.lines[1]===(lang==='fr'?'Tu récupères toute ta vie entre les phases.':'You get all your health back between phases.'),lang+': note '+JSON.stringify(N.lines));
 ck(N.sub.length===3&&N.sub[0].endsWith(lang==='fr'?'Pas encore de record':'No record yet'),lang+': sous-menu '+JSON.stringify(N.sub));
 if(lang!=='fr'){await ctx.close();continue}
 const R=async()=>pg.evaluate(()=>{const c=window.__lbTest.c3,S=c.S();return{ph:S.ph,key:S.key,dk:S.dk,trial:!!S.d.trial,hp:S.hp,max:S.hpMax,runT:S.runT,hits:S.hits,mode:S.mode,perf:S.perfects,track:getComputedStyle(document.getElementById('phases')).display}});
 const feats=()=>pg.evaluate(()=>{const s=window.__lbTest.c3.LB.feats.state();return{got:s.got,n:s.n}});
 await pg.evaluate(()=>{window.__lbTest.c3.LB.feats.reset();});
 // Épreuve · Normal
 await pg.click('#mphT [data-diff=tn]');await avance(pg,300);   /* Épreuve : ni scène ni carte, le combat part tout de suite */
 let r=await R();console.log('départ',JSON.stringify(r));
 ck(r.trial&&r.key==='tn'&&r.dk==='normal'&&r.ph===1&&r.max===4&&r.hp===4&&r.track==='none',"départ de l'Épreuve : "+JSON.stringify(r));
 // PV et compteurs portés d'une phase à l'autre, PV rendus en entier
 await pg.evaluate(()=>{const c=window.__lbTest.c3,S=c.S();S.hp=1;S.runT=100;S.hits=3;S.perfects=5;c.enterPhase(2)});await avance(pg,300);
 r=await R();ck(r.ph===2&&r.hp===4&&r.runT>=100&&r.runT<101&&r.hits===3&&r.perf===5&&r.trial,'phase II : PV pleins et compteurs portés '+JSON.stringify(r));
 // chute : « Recommencer » à la phase I
 await pg.evaluate(()=>{const c=window.__lbTest.c3;c.S().hp=0;c.die()});await avance(pg,3000);
 const D=await pg.evaluate(()=>({eye:document.getElementById('ovEye').textContent,desc:document.getElementById('ovDesc').textContent,go:document.getElementById('go')&&document.getElementById('go').textContent,help:!!document.getElementById('go2')&&!document.getElementById('go2').hidden}));
 ck(/Recommencer/.test(D.go||'')&&/Épreuve : une mort te renvoie à la phase I\./.test(D.desc)&&!D.help,'carte de défaite '+JSON.stringify(D));
 await pg.click('#go');await avance(pg,300);
 r=await R();ck(r.ph===1&&r.hp===4&&r.runT<20&&r.hits===0&&r.key==='tn','chute : retour phase I, 4 PV, compteurs à zéro '+JSON.stringify(r));
 // fin : tableau et record
 await pg.evaluate(()=>{const c=window.__lbTest.c3,S=c.S();S.runT=312.4;S.hits=2;S.perfects=9;c.enterPhase(3);c.S().runT=312.4;c.victory()});await avance(pg,500);
 const V=await pg.evaluate(()=>({eye:document.getElementById('ovEye').textContent,tbl:document.getElementById('ovTable').innerText.replace(/\n+/g,' | '),best:localStorage.getItem('lb-ch3-best-tn')}));
 ck(/Victoire · Épreuve · Normal/.test(V.eye)&&/Temps/.test(V.tbl)&&/5:12/.test(V.tbl)&&Math.abs(+V.best-312.4)<30,'carte de fin '+JSON.stringify(V));
 // hauts faits : l'Épreuve réussie (chute du cerf = won final)
 await pg.evaluate(()=>{const c=window.__lbTest.c3;c.startRun('tn',true)});await avance(pg,100);
 await pg.evaluate(()=>window.__lbTest.c3.LB.feats.won(3,3,{hp:4,final:true}));
 let F=await feats();console.log('hauts faits Épreuve',JSON.stringify(F.got));
 ck(F.got['3-trialE']&&F.got['L-trials']&&F.got['L-cloak']&&F.got['L-lantern']&&F.got['3-antlers'],'Épreuve réussie : '+JSON.stringify(F.got));
 // une partie Normale n'allume pas l'Épreuve
 await pg.evaluate(()=>{window.__lbTest.c3.LB.feats.reset();const c=window.__lbTest.c3;c.startRun('normal')});await avance(pg,100);
 await pg.evaluate(()=>window.__lbTest.c3.LB.feats.won(3,3,{hp:4,final:true}));
 F=await feats();ck(F.got['3-antlers']&&!F.got['3-trialE']&&!F.got['L-trials'],'Normal : pas d\'Épreuve '+JSON.stringify(F.got));
 // Normal : retour phase par phase normal, PV pleins, frise visible
 r=await R();ck(!r.trial&&r.track!=='none','Normal : frise visible '+JSON.stringify(r));
 await ctx.close()}
console.log('errs',errs);await b.close();process.exitCode=errs.length?1:0})().catch(e=>{console.log('errs',['exception: '+e.message]);process.exit(1)});
