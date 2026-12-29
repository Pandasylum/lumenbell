// Sauvegardes : chaque page (hub, chapitres) s'ouvre et lance un combat avec des données abîmées (chaque clé à la même valeur fausse) et avec la partie
// d'une ancienne version (22 déc. 2026 : sans phases, journal ni choix ajoutés depuis). Aucune erreur, ni levée ni avalée (LB.journal). Verrou des phases : tests/phases.js.
const path=require('path'),launch=require('./launch'),leger=require('./leger');
const R=path.resolve(__dirname,'..'),CHS=['ch1','ch2','ch3','ch4','ch5','ch6','ch7'],errs=[];
const NOMS=['lang','snd','mus','genv','help','tuto','feats','feats-tours','feats-suite','touches','ecran','bg','shake','flash','deux','dalton','veilleur','hub-lit','hub-sept','scene'];
const PAR=['phases','unl','end','intro','lecon','best-tn','best-th','cine-p2in','cine-p3in','cine-1in','fin','fins','hub','choix','carte','carte-du','salles'];
const CLES=[...NOMS.map(n=>'lb-'+n),...CHS.flatMap(c=>PAR.map(n=>'lb-'+c+'-'+n))];
const JUNK=['{','null','5','"x"','[]','{"n":null,"got":5}','NaN','-1e999'];
const ANCIENNE={'lb-lang':'fr','lb-snd':'1','lb-mus':'0','lb-tuto':'["block"]','lb-hub-lit':'[1]','lb-ch1-end':'1','lb-ch1-intro':'1','lb-ch2-unl':'2','lb-ch2-best-tn':'412.5',
  'lb-feats':'{"got":{"k-fall":1},"n":{"def-1-2":3,"perfects":12}}','db-unl':'2','eb-intro':'1'};
const PAGES=[...CHS,''];
(async()=>{const b=await launch();
  async function essaie(ch,nom,cles){const ctx=await b.newContext({viewport:{width:873,height:393},locale:'fr-FR'});await leger(ctx);const pg=await ctx.newPage(),qui=(ch||'hub')+' · '+nom;
    pg.on('pageerror',e=>errs.push(qui+' : '+e.message));
    await pg.addInitScript(c=>{for(const k in c)localStorage.setItem(k,c[k])},cles);
    await pg.goto('file://'+path.join(R,'site',ch,'index.html'));await pg.waitForTimeout(300);
    const clic=s=>pg.evaluate(s=>{const e=document.querySelector(s);if(e)e.click();return!!e},s);
    if(ch){await clic('#mGear');await clic('#lbSetX');await clic('#mphM [data-diff=normal]');await clic('#mphP [data-ph="1"]')}
    else{await clic('#gateLang .btn');await clic('#gateBtn');await pg.waitForTimeout(300);await clic('#setBtn');await clic('#hsClose');await clic('#featBtn');await clic('#hfClose')}
    await pg.waitForTimeout(500);
    const j=await pg.evaluate(()=>localStorage.getItem('lb-journal'));if(j&&j!=='[]')errs.push(qui+' : journal '+j.slice(0,300));
    await ctx.close()}
  for(const ch of PAGES){await essaie(ch,'ancienne partie',ANCIENNE);for(const v of JUNK)await essaie(ch,'abîmée '+v,Object.fromEntries(CLES.map(k=>[k,v])));console.log(ch||'hub','vu')}
  await b.close();console.log('errs',errs);process.exit(errs.length?1:0)})();
