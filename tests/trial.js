// L'Epreuve dans le menu commun, les deux chapitres (session menu/common ; decisions du 1er novembre et du 31 octobre).
// dist publies, FR et EN :
//  1. noms et sous-titres : Facile « Respire », Normal « À la loyale », Difficile « Sans pitié », Epreuve + element du chapitre
//     (« Épreuve du feu », « Épreuve de l'eau ») « Défi ultime » ; anglais provisoire (Breathe, Fair and square, No mercy,
//     Ultimate challenge, Trial by Fire, Trial by Water : a valider par le projet Lore) ;
//  2. sous-menu de l'Epreuve : Normal, Difficile (record ou « Pas encore de record »), Retour ; note identique dans les deux chapitres (quatre regles, texte du Chapitre I), avec « Tu récupères 1 PV entre
//     les phases. » / « You recover all your life between phases. » (14 decembre) ;
//  3. en Epreuve (Normal) : frise des phases masquee, case « Aide » desactivee et decochee, lb-help inchangee ; retour en Normal :
//     case rendue, valeur memorisee ;
//  4. ouverte pendant les tests (TRIAL_OPEN) ; copie avec TRIAL_OPEN=false : cadenas dessiné, « À débloquer », aria-disabled, le clic
//     n'ouvre rien ; avec la vraie fin vue (lb-chN-end) : ouverte.
//  5. Chapitre II, bot C2 (copie de test a crochets, ch2-lib.js ; ex ch2-trial.js) : PV du Veilleur par difficulte (6 / 4 / 3, Epreuve 4 PV),
//     multiplicateurs m / rm, drapeaux trial/heal ; Epreuve : PV rendus en entier entre les phases, chute = phase I a 4 PV ; Normal : PV pleins.
// Usage : node trial.js [menu|ch2] ; sans argument : tout. La CI lance « menu » (tests-commun) et « ch2 » (tests-ch2-1), jamais deux fois la meme verification.
// Sortie attendue : errs []
const fs=require('fs'),path=require('path'),os=require('os');const launch=require('./launch'),{parti}=require('./lis');
const F={ch1:path.resolve(__dirname,'../site/ch1/index.html'),ch2:path.resolve(__dirname,'../site/ch2/index.html'),ch3:path.resolve(__dirname,'../site/ch3/index.html')};
const NAME={ch1:{en:'Trial by Fire',fr:'Épreuve du feu'},ch2:{en:'Trial by Water',fr:"Épreuve de l'eau"},ch3:{en:'Trial by Earth',fr:'Épreuve de la terre'}};
const SUB={en:['Easy','Breathe','Normal','Fair and square','Hard','No mercy','Ultimate challenge'],fr:['Facile','Respire','Normal','À la loyale','Difficile','Sans pitié','Défi ultime']};
const RULES={en:['All three phases in a row, with no breaks and no visual cues.','A single death sends you back to Phase I.','One stats screen at the end of the run.'],fr:["Les trois phases d'affilée, sans pause et sans aide visuelle.",'Une seule mort te renvoie à la phase I.','Un seul tableau de stats à la fin de la partie.']};
const HEAL={en:'You get all your health back between phases.',fr:'Tu récupères toute ta vie entre les phases.'};
const errs=[],check=(c,m)=>{if(!c)errs.push(m)};
function locked(ch){const h=fs.readFileSync(F[ch],'utf8'),a='const TRIAL_OPEN=true;';if(h.split(a).length!==2)throw new Error(ch+' : TRIAL_OPEN introuvable');
 const out=path.join(os.tmpdir(),'trial-locked-'+ch+'.html');fs.writeFileSync(out,require('./ch2-lib').absolu(h).replace(a,'const TRIAL_OPEN=false;'));return out}
const MODE=process.argv[2]||'all';
if(!['all','menu','ch2'].includes(MODE)){console.log('usage : node trial.js [menu|ch2]');process.exit(2)}
(async()=>{const b=await launch();
if(MODE!=='ch2'){
for(const ch of ['ch1','ch2','ch3'])for(const lang of ['fr','en']){
 const tag=ch+' '+lang,ctx=await b.newContext({viewport:{width:1100,height:760},locale:lang==='fr'?'fr-FR':'en-US'});
 await ctx.addInitScript(()=>{if(!sessionStorage.getItem('__i')){sessionStorage.setItem('__i','1');localStorage.setItem('lb-help','1')}});
 const pg=await ctx.newPage();pg.on('pageerror',e=>errs.push(tag+': pageerror: '+e.message));
 await pg.goto('file://'+F[ch]);await pg.waitForTimeout(300);
 const m=await pg.evaluate(()=>[...document.querySelectorAll('#mphM button')].flatMap(x=>[x.querySelector('b').textContent,x.querySelector('span').textContent]));
 const want=[SUB[lang][0],SUB[lang][1],SUB[lang][2],SUB[lang][3],SUB[lang][4],SUB[lang][5],NAME[ch][lang],SUB[lang][6]];
 check(JSON.stringify(m)===JSON.stringify(want),tag+': difficultes '+JSON.stringify(m)+' au lieu de '+JSON.stringify(want));
 await pg.click('#mphM [data-diff=trial]');await pg.waitForTimeout(100);
 const t=await pg.evaluate(()=>({m:document.getElementById('mphM').hidden,t:!document.getElementById('mphT').hidden,note:!document.getElementById('trialNote').hidden,
  noteName:document.querySelector('#trialNote b').textContent,lines:[...document.querySelectorAll('#trialNote li')].map(x=>x.textContent),
  sub:[...document.querySelectorAll('#mphT button')].map(x=>x.textContent)}));
 check(t.m&&t.t&&t.note&&t.noteName===NAME[ch][lang]&&t.lines.length===4&&t.lines.includes(HEAL[lang])&&t.lines[0]===RULES[lang][0]&&t.lines[2]===RULES[lang][1]&&t.lines[3]===RULES[lang][2],tag+': sous-menu de l\'Epreuve '+JSON.stringify(t));
 check(t.sub.length===3&&/^(Normal|Normal)/.test(t.sub[0])&&t.sub[0].endsWith(lang==='fr'?'Pas encore de record':'No record yet'),tag+': boutons du sous-menu '+JSON.stringify(t.sub));
 await pg.click('#mphT [data-diff=tn]');await pg.waitForTimeout(400);
 if(await pg.evaluate(()=>!!document.getElementById('cine')&&!document.getElementById('cine').hidden)){await pg.keyboard.press('Escape');await pg.waitForTimeout(300)}
 const r=await pg.evaluate(()=>({track:getComputedStyle(document.getElementById('phases')).display,help:((id)=>{const g=document.getElementById('mGear');g.click();const q=s=>document.querySelector('#lbSet [data-id='+id+'] '+s),b=q('button[aria-pressed=true]'),d=q('button').disabled;g.click();return{on:!!b&&b.dataset.v==='true',dis:d}})('help').on,dis:((id)=>{const g=document.getElementById('mGear');g.click();const q=s=>document.querySelector('#lbSet [data-id='+id+'] '+s),b=q('button[aria-pressed=true]'),d=q('button').disabled;g.click();return{on:!!b&&b.dataset.v==='true',dis:d}})('help').dis,
  label:false,key:localStorage.getItem('lb-help')}));
 check(r.track==='none'&&!r.help&&r.dis&&!r.label&&r.key==='1',tag+': Epreuve (frise, aide) '+JSON.stringify(r));
 await pg.evaluate(()=>document.getElementById('menuBtn').click());await pg.waitForTimeout(200);await pg.click('#mphM [data-diff=normal]');await pg.click('#mphP [data-ph="1"]');await parti(pg);
 const n=await pg.evaluate(()=>({track:getComputedStyle(document.getElementById('phases')).display,help:((id)=>{const g=document.getElementById('mGear');g.click();const q=s=>document.querySelector('#lbSet [data-id='+id+'] '+s),b=q('button[aria-pressed=true]'),d=q('button').disabled;g.click();return{on:!!b&&b.dataset.v==='true',dis:d}})('help').on,dis:((id)=>{const g=document.getElementById('mGear');g.click();const q=s=>document.querySelector('#lbSet [data-id='+id+'] '+s),b=q('button[aria-pressed=true]'),d=q('button').disabled;g.click();return{on:!!b&&b.dataset.v==='true',dis:d}})('help').dis}));
 check(n.track!=='none'&&n.help&&!n.dis,tag+': retour en Normal (frise, aide memorisee) '+JSON.stringify(n));
 console.log(tag,JSON.stringify({difficultes:m.join(' / '),note:t.lines.length+' lignes',epreuve:r,normal:n}));
 await ctx.close()}
// verrou (TRIAL_OPEN=false), puis vraie fin vue
for(const ch of ['ch1','ch2','ch3'])for(const end of [false,true]){
 const tag=ch+' verrou'+(end?' + vraie fin':''),ctx=await b.newContext({viewport:{width:1100,height:760},locale:'fr-FR'});
 if(end)await ctx.addInitScript(k=>{if(!sessionStorage.getItem('__i')){sessionStorage.setItem('__i','1');localStorage.setItem(k,'1')}},'lb-'+ch+'-end');
 const pg=await ctx.newPage();pg.on('pageerror',e=>errs.push(tag+': pageerror: '+e.message));
 await pg.goto('file://'+locked(ch));await pg.waitForTimeout(300);
 const s0=await pg.evaluate(()=>{const t=document.querySelector('#mphM [data-diff=trial]');return{b:t.querySelector('b').textContent,cad:!!t.querySelector('b .cad'),s:t.querySelector('span').textContent,dis:t.getAttribute('aria-disabled'),outro:!document.getElementById('outroBtn').hidden}});
 await pg.evaluate(()=>document.querySelector('#mphM [data-diff=trial]').click());await pg.waitForTimeout(100);   // aria-disabled : Playwright refuse le clic
 const open=await pg.evaluate(()=>!document.getElementById('mphT').hidden);
 if(!end)check(s0.cad&&s0.b===NAME[ch].fr&&s0.s==='À débloquer'&&s0.dis==='true'&&!open&&!s0.outro,tag+': '+JSON.stringify([s0,open]));
 else check(s0.b===NAME[ch].fr&&s0.s==='Défi ultime'&&s0.dis==='false'&&open&&s0.outro,tag+': '+JSON.stringify([s0,open]));
 console.log(tag,JSON.stringify(s0),'sous-menu',open);
 await ctx.close()}
}
if(MODE!=='menu'){
// Chapitre II : PV par difficulte et PV rendus en entier entre les phases, via le bot C2 (ex ch2-trial.js)
const {open,run,go}=require('./ch2-bot');const e2=[];const {pg,errs:perr}=await open(b);
 // [PV, multiplicateur de l'action m (x2 / x1 / x0,6), multiplicateur de la recuperation rm (x0,5 en Facile, décision du 22 déc. 2026 ; x1,2 en Difficile, comme au Chapitre I)]
 const want={easy:[6,2,.2],normal:[4,1,1],hard:[3,.75,1.2],tn:[4,1,1],th:[4,.75,1.2]};
 const d=await pg.evaluate(()=>Object.fromEntries(Object.entries(__t.DIFFS).map(([k,v])=>[k,[v.hp,v.m,v.rm,!!v.trial,v.heal]])));
 console.log('ch2 DIFFS [PV, m, rm, epreuve, soin]',JSON.stringify(d));
 for(const k in want){if(d[k][0]!==want[k][0])e2.push(k+': PV '+d[k][0]+' au lieu de '+want[k][0]);if(d[k][1]!==want[k][1]||d[k][2]!==want[k][2])e2.push(k+': m '+d[k][1]+' rm '+d[k][2]+' au lieu de '+want[k][1]+' / '+want[k][2])}
 if(!d.tn[3]||!d.th[3]||d.tn[4]!==true||d.th[4]!==true)e2.push('Epreuve : drapeaux trial/heal (heal = true attendu)');
 for(const dk of ['tn','th','normal']){
  // phase I (interne 2) gagnee, puis arret au debut de la phase II (interne 1)
  const r1=await run(pg,{dk,sigma:.03,seed:7,miss:1,untilPhase:1});
  const end=r1.hpAt.ko21,start=r1.hpAt[11];
  console.log('ch2',dk,'phase I',r1.res,'PV fin phase I',end+'/'+r1.hpMax,'PV debut phase II',start);
  if(r1.res!=='phase')e2.push(dk+': phase II non atteinte ('+r1.res+')');
  if(r1.hpMax!==want[dk][0])e2.push(dk+': PV max '+r1.hpMax);
  if(!(end<r1.hpMax))e2.push(dk+': au moins un coup recu attendu en phase I (PV '+end+')');
  if(start!==r1.hpMax)e2.push(dk+': PV '+end+' -> '+start+' entre les phases (PV pleins, '+r1.hpMax+', attendus)');
  // chute en phase II
  const r2=await run(pg,{cont:true,sloppy:true,sigma:.25,seed:9});
  if(r2.res!=='dead')e2.push(dk+': pas de chute ('+r2.res+')');
  const after=await go(pg);console.log('ch2',dk,'apres la chute',JSON.stringify(after));
  if(dk!=='normal'&&(after.phase!==2||after.hp!==4||!after.trial))e2.push(dk+': apres la chute, phase '+after.phase+' PV '+after.hp+' (attendu phase I, 4 PV)');
  if(dk==='normal'&&(after.phase!==1||after.hp!==4))e2.push('normal: apres la chute, phase '+after.phase+' PV '+after.hp+' (attendu meme phase, PV pleins)')}
 errs.push(...e2.map(x=>'ch2 PV : '+x),...perr.map(x=>'ch2 PV : '+x))}
console.log('errs',errs);await b.close();process.exitCode=errs.length?1:0})().catch(e=>{console.log('errs',errs.concat('exception: '+e.message));process.exit(1)});
