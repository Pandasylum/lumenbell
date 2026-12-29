// Révélation de la septième tour au hub (site/src/js/09-hub-septieme.js ; planche docs/planches/hub-septieme.html). Usage : node hub-septieme.js (python3 build/build_site.py avant). Sortie attendue : errs []
// La VII est fermée dans site/ : le test sert le hub du site, puis une copie où HUB_ESSAI vaut true, avec un crochet (window.__h). Temps simulé : la boucle est figée, RV.pas avance la scène.
// 1. jeu public : rien d'une septième tour, même le Chapitre VI fini (ni dans la carte), et le hub se peint en entier (paysage, puis téléphone debout).   2. avant la fin du VI : fermée, cachée, sans nom, aucun haut fait du VII, la dernière cloche attend.
// 3. sauvegarde neuve : la scène se joue, ses sons partent dans l'ordre, rien ne se touche, puis la tour s'ouvre et la carte la montre (une seule fois) ; elle ne se rejoue pas ; coupée en route, elle se rejoue.
// 4. ancienne sauvegarde (VI déjà fêtée) ; « Passer » au bouton et à Échap ; choix du VI (cloche muette si sacrifiée) ; mouvement réduit.
// 5. hauts faits : sept tours sonnées par open() -> Carillon de nuit, puis Une cloche pour les gouverner toutes.
// 6. entrer, revenir une fois le VII fini ; réinitialiser : tour refermée, scène rendue, hauts faits gardés ; « Tout ouvert ».   7. tailles : chaque tour se touche, la carte ne couvre rien.
const path=require('path'),fs=require('fs'),launch=require('./launch');
const ROOT=path.resolve(__dirname,'..'),errs=[],ok=(c,m)=>{if(!c)errs.push(m)};
const change=(s,a,b)=>{if(s.split(a).length!==2)throw Error('repère du hub introuvable : '+a);return s.replace(a,()=>b)};
// la boucle du hub avale une image qui échoue (écran à moitié peint, sans erreur) : le test la signale
const PUB=change(fs.readFileSync(path.join(ROOT,'site/index.html'),'utf8'),'try{HB.draw()}catch(e){LB.journal.note(e)}',"try{HB.draw();window.__ok=1}catch(e){console.error('dessin du hub : '+e.message)}");
let ESSAI=change(PUB,'const HUB_ESSAI=false;','const HUB_ESSAI=true;');
ESSAI=change(ESSAI,'LB.hubStart=start;','LB.hubStart=start;window.__h={RV,RV_T,LB,HB,open,close,reset,states,vfx,sonnees,etats:()=>shown,geo:()=>geo,carte:()=>card,pas(s,d=.05){for(let i=0;i<s/d-1e-6&&RV.on;i++){T+=d;RV.pas(d)}},peint(){HB.draw()}};');
ESSAI=change(ESSAI,'function frame(now){const dt=','function frame(now){if(window.__fige)return;const dt=');
const srv=require('http').createServer((q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]),f=path.join(ROOT,u==='/site/essai.html'?'site/index.html':u);
  if(!f.startsWith(ROOT)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end()}
  r.writeHead(200,{'content-type':/\.html$/.test(f)?'text/html; charset=utf-8':'text/javascript'});r.end(u==='/site/essai.html'?ESSAI:u==='/site/index.html'?PUB:fs.readFileSync(f))});
const FINI=n=>Object.fromEntries(Array.from({length:n},(_,i)=>['lb-ch'+(i+1)+'-end','1']));
(async()=>{await new Promise(r=>srv.listen(0,'127.0.0.1',r));const B='http://127.0.0.1:'+srv.address().port+'/site/',b=await launch();
  const ouvre=async(tag,keys,o={})=>{const ctx=await b.newContext({viewport:o.vp||{width:915,height:412},locale:'fr-FR',reducedMotion:o.doux?'reduce':'no-preference'});
    await ctx.addInitScript(k=>{if(!localStorage.getItem('__i')){localStorage.setItem('lb-lang','fr');localStorage.setItem('__i','1');for(const a in k)localStorage.setItem(a,k[a])}},keys);
    const pg=await ctx.newPage();pg.on('pageerror',e=>errs.push(tag+' : '+e.message));pg.on('console',m=>{if(m.type()==='error')errs.push(tag+' : '+m.text())});
    await pg.goto(B+(o.page||'essai.html')+(o.q||''));if(!o.q&&!o.garde)await pg.click('#gateBtn');return{pg,ctx}};
  const scene=async(pg,tag)=>{const a=await pg.waitForFunction(()=>window.__h.RV.on,null,{timeout:15000}).then(()=>1,()=>0);ok(a,tag+' : la scène ne part pas');
    await pg.waitForFunction(()=>window.__h.LB.audio.has('grosse-cloche')&&window.__h.LB.audio.has('cloche'),null,{timeout:15000}).catch(()=>ok(0,tag+' : sons de la scène pas chargés'));
    await pg.evaluate(()=>{window.__fige=true;window.__s=[];const A=window.__h.LB.audio,p=A.play;A.play=function(k,o){window.__s.push([k,+((o&&o.rate)||1).toFixed(3),+window.__h.RV.t.toFixed(1)]);return p.apply(A,arguments)}})};
  const etat=pg=>pg.evaluate(()=>({t:Object.values(__h.etats()).join(' '),on:__h.RV.on,out:__h.RV.out,vu:localStorage.getItem('lb-hub-sept'),tours:localStorage.getItem('lb-feats-tours'),reste:localStorage.getItem('lb-feats-suite'),cache:document.querySelector('.tw[data-n="7"]').hidden,nom:document.querySelector('.tw[data-n="7"]').getAttribute('aria-label'),r7:document.documentElement.classList.contains('r7')}));
  const SIX='done done done done done done ',LIT6={'lb-hub-lit':'[1,2,3,4,5,6]'};

  // 1. jeu public
  for(const vp of [{width:915,height:412},{width:412,height:915}]){const {pg,ctx}=await ouvre('public '+vp.width,FINI(6),{page:'index.html',vp});await pg.waitForTimeout(1800);
    const r=await pg.evaluate(()=>({n:document.querySelectorAll('.tw').length,peint:window.__ok===1,r7:document.documentElement.classList.contains('r7'),p:!!document.getElementById('r7pass'),vu:localStorage.getItem('lb-hub-sept'),tours:localStorage.getItem('lb-feats-tours'),txt:document.body.innerHTML.replace(/<script[\s\S]*?<\/script>/g,'')}));
    ok(await pg.evaluate(()=>localStorage.getItem('lb-ch7-carte-du')===null&&!document.getElementById('lbCarte')),'public : une carte du VII');ok(r.n===6&&r.peint&&!r.r7&&!r.p&&r.vu===null&&r.tours==='3'&&!/First Bell/.test(r.txt),'public : '+JSON.stringify({...r,txt:0}));await ctx.close()}

  // 2. avant la fin du VI
  {const {pg,ctx}=await ouvre('avant',{...FINI(5),'lb-hub-lit':'[1,2,3,4,5]'});await pg.waitForTimeout(1500);const e=await etat(pg);
    ok(e.t==='done done done done done play closed'&&!e.on&&e.cache&&!e.nom&&e.tours==='6'&&e.reste==='1','avant : '+JSON.stringify(e));
    const f=await pg.evaluate(()=>{const F=__h.LB.feats,s={got:{},n:{}};for(const f of __h.LB.FEATS)if(!/^7-|^L-allbells|^V-chimes/.test(f.id))s.got[f.id]=f.tiers?f.tiers.length:1;localStorage.setItem('lb-feats',JSON.stringify(s));F.tours(6,true);const a=!!F.state().got['L-allbells'];__h.open(7);return{a,sept:F.liste().some(f=>String(f.grp)==='7'),carte:__h.carte()}});
    ok(await pg.evaluate(()=>localStorage.getItem('lb-ch7-carte-du')===null),'avant : la carte du VII est due');ok(!f.a&&!f.sept&&!f.carte,'avant : la dernière cloche sonne trop tôt, ou un haut fait du VII se voit '+JSON.stringify(f));await ctx.close()}

  // 3. sauvegarde neuve
  {const tag='neuve',{pg,ctx}=await ouvre(tag,{...FINI(6),'lb-hub-lit':'[1,2,3,4,5]'},{q:'?back=6'});await scene(pg,tag);
    let r=await pg.evaluate(()=>{const h=__h,o={frais:h.RV.frais};h.pas(8);h.open(1);o.carte=h.carte();o.inerte=document.getElementById('figwrap').inert;h.peint();h.pas(8);h.peint();o.up=h.RV.up();h.pas(7);h.peint();o.son=window.__s;return o});
    const quand=(k,rt)=>(r.son.find(s=>s[0]===k&&(!rt||s[1]===rt))||[])[2];
    ok(r.frais&&!r.carte&&r.inerte&&r.up>.1&&r.up<.9,tag+' : pendant la scène '+JSON.stringify({...r,son:0}));
    ok(quand('lampe-eteinte')<quand('sourd-profond')&&quand('sourd-profond')<quand('grondement')&&quand('grondement')<quand('grosse-cloche'),tag+' : ordre des sons '+JSON.stringify(r.son));
    ok(r.son.filter(s=>s[0]==='lampe-eteinte').length===6&&r.son.filter(s=>s[0]==='sourd-profond').length===3&&r.son.filter(s=>s[0]==='cloche'&&s[1]===.53).length>=2,tag+' : compte des sons '+JSON.stringify(r.son));
    ok((await etat(pg)).vu===null,tag+' : vue avant la fin');await pg.reload();await scene(pg,tag+' coupée');
    r=await pg.evaluate(()=>{const o={frais:__h.RV.frais,t:__h.RV.t};__h.pas(30);__h.peint();__h.peint();return o});ok(!r.frais&&r.t>2,tag+' coupée : la VI est fêtée deux fois '+JSON.stringify(r));
    // la tour sortie : sa carte s'ouvre seule, peinte avec elle ; un appui la passe
    await pg.waitForFunction(()=>{const c=document.querySelector('#lbCarte.pret canvas');return c&&c.width>300},null,{timeout:20000}).catch(()=>ok(0,tag+' : la carte du VII ne vient pas'));await pg.waitForTimeout(600);await pg.keyboard.press('Escape');await pg.waitForTimeout(900);
    ok(await pg.evaluate(()=>!document.getElementById('lbCarte')&&localStorage.getItem('lb-ch7-carte-du')==='0'),tag+' : la carte du VII ne passe pas');
    let e=await etat(pg);ok(e.t===SIX+'play'&&!e.on&&e.out&&e.vu==='1'&&e.tours==='7'&&e.reste==='0'&&!e.cache&&e.nom==='Chapitre VII · The First Bell'&&!e.r7,tag+' : après '+JSON.stringify(e));
    ok(await pg.evaluate(()=>!document.getElementById('figwrap').inert&&document.activeElement.dataset.n==='7'&&document.getElementById('r7pass').hidden),tag+' : le hub ne reprend pas la main');
    await pg.reload();await pg.waitForTimeout(1500);e=await etat(pg);ok(await pg.evaluate(()=>!document.getElementById('lbCarte')),tag+' : carte du VII rejouée');ok(!e.on&&e.out&&e.t===SIX+'play',tag+' : rejouée au rechargement '+JSON.stringify(e));await ctx.close()}

  // 4. ancienne sauvegarde, « Passer », choix du VI, mouvement réduit
  for(const [tag,moyen,choix] of [['ancienne, bouton','clic','sceller'],['ancienne, Échap','touche','sacrifier']]){const {pg,ctx}=await ouvre(tag,{...FINI(6),...LIT6,'lb-ch6-choix':choix});
    ok(await pg.waitForFunction(()=>window.__h.RV.on,null,{timeout:15000}).then(()=>1,()=>0),tag+' : la scène ne part pas');
    ok(!(await pg.evaluate(()=>__h.RV.frais)),tag+' : la VI est fêtée de nouveau');
    ok(await pg.evaluate(c=>__h.RV.garde(6)===(c==='sceller')&&__h.RV.garde(1)&&!__h.RV.garde(2),choix),tag+' : cloche de la VI');
    ok((await pg.textContent('#r7pass'))==='Passer ›',tag+' : bouton');
    if(moyen==='clic')await pg.click('#r7pass');else await pg.keyboard.press('Escape');
    ok(await pg.waitForFunction(()=>!window.__h.RV.on,null,{timeout:8000}).then(()=>1,()=>0),tag+' : ne passe pas');
    await pg.waitForTimeout(700);const e=await etat(pg);ok(e.out&&e.vu==='1'&&e.t===SIX+'play'&&await pg.evaluate(()=>__h.RV.noir===null),tag+' : après '+JSON.stringify(e));await ctx.close()}
  {const tag='mouvement réduit',{pg,ctx}=await ouvre(tag,{...FINI(6),...LIT6},{doux:1});await scene(pg,tag);
    const r=await pg.evaluate(()=>{const R=__h.RV,o=[];for(let i=0;i<4;i++){o.push([R.nuit(),R.up(),+R.fondu().toFixed(2),R.vue()]);__h.peint();__h.pas(1)}__h.pas(9);return o});
    ok(r.every(x=>x[0]===0&&x[1]===1&&x[3]===null)&&r[0][2]<.1&&r[3][2]===1,tag+' : '+JSON.stringify(r));const e=await etat(pg);ok(e.out&&e.vu==='1',tag+' : après '+JSON.stringify(e));
    ok(await pg.evaluate(()=>window.__s.some(s=>s[0]==='grosse-cloche')),tag+' : sa cloche');await ctx.close()}

  // 5 et 6
  const TOUT={...FINI(6),...LIT6,'lb-hub-sept':'1'};
  {const tag='succès',{pg,ctx}=await ouvre(tag,TOUT);await pg.waitForTimeout(1200);
    const r=await pg.evaluate(()=>{const F=__h.LB.feats,s={got:{},n:{}};for(const f of __h.LB.FEATS)if(!/^L-allbells|^V-chimes/.test(f.id))s.got[f.id]=f.tiers?f.tiers.length:1;localStorage.setItem('lb-feats',JSON.stringify(s));
      const o=[];for(const n of [7,1,2,3,4,5])__h.open(n);o.push(!!F.state().got['V-chimes']);__h.open(6);o.push(!!F.state().got['V-chimes'],!!F.state().got['L-allbells']);const c=F.compte();o.push(c.got===c.all,F.liste().some(f=>String(f.grp)==='7'));return o});
    ok(JSON.stringify(r)==='[false,true,true,true,true]',tag+' : '+JSON.stringify(r));
    await pg.evaluate(()=>__h.close());await pg.click('.tw[data-n="7"]');await pg.click('#hcGo');ok(await pg.waitForURL(/\/ch7\/index\.html\?from=hub$/,{timeout:15000}).then(()=>1,()=>0),tag+' : Entrer ne mène pas au VII '+pg.url());
    await pg.evaluate(()=>localStorage.setItem('lb-ch7-end','1'));await pg.goto(B+'essai.html?back=7');await pg.waitForTimeout(1800);
    const e=await etat(pg);ok(e.t===SIX+'done'&&await pg.evaluate(()=>!(7 in __h.vfx.wire)&&localStorage.getItem('lb-hub-lit')==='[1,2,3,4,5,6,7]'),tag+' : retour du VII fini '+JSON.stringify(e));
    const z=await pg.evaluate(()=>{__h.reset(true);const o={t:Object.values(__h.etats()).join(' '),vu:localStorage.getItem('lb-hub-sept'),tours:localStorage.getItem('lb-feats-tours'),all:!!__h.LB.feats.state().got['L-allbells']};
      for(let i=1;i<7;i++)localStorage.setItem('lb-ch'+i+'-end','1');o.du=Object.values(__h.states())[6];return o});
    ok(z.t==='play closed closed closed closed closed closed'&&z.vu===null&&z.tours==='7'&&z.all&&z.du==='closed',tag+' : réinitialisation '+JSON.stringify(z));
    const l=await pg.evaluate(()=>{const o=[];__h.LB.libre=()=>true;for(let i=1;i<7;i++)localStorage.removeItem('lb-ch'+i+'-end');o.push(__h.states()[7]);localStorage.setItem('lb-ch6-end','1');o.push(__h.states()[7]);return o});
    ok(l.join()==='play,closed','tout ouvert : '+l);await ctx.close()}

  // 7. tailles
  for(const [w,h] of [[667,375],[915,412],[390,844],[1280,720],[1920,1080]]){const tag=w+'x'+h,{pg,ctx}=await ouvre(tag,TOUT,{vp:{width:w,height:h}});await pg.waitForTimeout(900);
    const r=await pg.evaluate(async()=>{const o=[],q=e=>e.getBoundingClientRect();
      for(const b of document.querySelectorAll('.tw')){const g=__h.geo().towers[b.dataset.n-1],y=g.n===7?268:108,p=document.elementFromPoint(g.x,g.y-y*g.s),B=q(b);if(p!==b)o.push('tour '+b.dataset.n+' couverte');if(B.left<-1||B.right>innerWidth+1||B.top<-1||B.bottom>innerHeight+1)o.push('tour '+b.dataset.n+' hors écran '+[B.left,B.top,B.right,B.bottom].map(Math.round));
        __h.open(+b.dataset.n);await new Promise(r=>setTimeout(r,320));const c=q(document.getElementById('hcard'));if(c.left<0||c.top<0||c.right>innerWidth||c.bottom>innerHeight)o.push('carte '+b.dataset.n+' hors écran');
        for(const t of document.querySelectorAll('.tw')){const z=q(t);if(t.dataset.n==='7'&&innerHeight>innerWidth)continue;if(c.left<z.right-1&&c.right>z.left+1&&c.top<z.bottom-1&&c.bottom>z.top+1)o.push('carte '+b.dataset.n+' sur la tour '+t.dataset.n)}__h.close();await new Promise(r=>setTimeout(r,250))}return o});
    console.log(tag,r.length?r.join(' | '):'ok');r.forEach(m=>errs.push(tag+' : '+m));await ctx.close()}
  console.log('errs',errs);await b.close();srv.close();process.exit(errs.length?1:0)})().catch(e=>{console.log(e);process.exit(1)});
