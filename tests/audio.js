// LB.audio (shared/js/12-audio.js) sur les deux chapitres.
// - un seul AudioContext pour toute la page : bruitages, musique et gestes d'amorcage compris ; aucun AudioContext dans le code des chapitres
// - suspension a la mise en arriere-plan (onglet cache, pagehide, perte de focus) et reprise au retour ; en arriere-plan, un bruitage ne relance pas le contexte
// - les bruitages et la musique des deux chapitres passent par LB.audio, en fichiers seulement (aucun son fabrique, aucun repli)
// - reglages Son et Musique : lb-snd, lb-mus lus par LB.store, ecrits par LB.audio, relus apres rechargement ; Son coupe = aucun bruitage
// - fichiers son (LB.audio.add / play) : un tres court son de test (tests/fixtures/audio-test-bip.mp3, jamais integre au jeu) se decode et se joue
//   (volume, bus sfx / mus, when, rate, stop) ; nom absent ou donnee illisible : null, aucune erreur ; Son coupe : rien ; les builds n'embarquent aucun son
// - groupes de sons (LB.audio.group / common / scene / preload) : chargement par scene, liberation, chargement en avance, retour sur une scene, son pas decode = muet
// - sons hors de la page (session engine/sons-hors-page) : aucun son dans index.html, un .js par groupe a cote de la page (site/ch1/sounds/), charge a la demande ;
//   Chapitre I : menu, intro, phases 1 a 3, outro + commun ; scene suivante en avance, autres liberees ; phase III : palier en cours + suivant (le fichier reste, le tampon part) ; intro passee, mort et nouvel essai,
//   menu depuis une partie, rejeu de l'intro, ouverture directe ?fin=1 ; fichier de groupe absent : rien ne casse ; zip itch.io et build reproductible (fichiers presents)
// Hors ligne. Sortie attendue : errs []
const fs=require('fs'),path=require('path');const launch=require('./launch');const lib=require('./ch2-lib');
const ROOT=path.resolve(__dirname,'..');
const errs=[];const ok=(c,m)=>{if(!c){errs.push(m);console.log('KO',m)}else console.log('ok',m)};
const BIP=fs.readFileSync(path.join(__dirname,'fixtures/audio-test-bip.mp3')).toString('base64');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
// espion place avant la page : contextes crees, sources creees par contexte, etat force de document.hidden
const SPY=`(()=>{window.__acs=[];window.__h=false;window.__dec=0;
 {const d=BaseAudioContext.prototype.decodeAudioData;BaseAudioContext.prototype.decodeAudioData=function(...a){window.__dec++;return d.apply(this,a)}}
 window.__scripts=[];{const ap=Node.prototype.appendChild;Node.prototype.appendChild=function(n){if(n&&n.tagName==='SCRIPT'&&n.src)window.__scripts.push(n.src.split('/').pop().replace(/\.js$/,''));return ap.call(this,n)}}   // fichiers de groupes demandes (balises script ajoutees)
 Object.defineProperty(document,'hidden',{get:()=>window.__h,configurable:true});
 const C=window.AudioContext;if(!C)return;
 window.AudioContext=class extends C{constructor(...a){super(...a);window.__hint=a[0]&&a[0].latencyHint;this.__src=0;window.__acs.push(this)}};
 window.webkitAudioContext=window.AudioContext;
 const st=AudioScheduledSourceNode.prototype.start;AudioScheduledSourceNode.prototype.start=function(...a){const c=this.context;c.__st=(c.__st||0)+1;return st.apply(this,a)};
 const bs=AudioBufferSourceNode.prototype.start;AudioBufferSourceNode.prototype.start=function(...a){if(this.buffer&&this.buffer.duration>15){const c=this.context;c.__mus=(c.__mus||0)+1}return bs.apply(this,a)}; // fichiers de musique du ch1 (plus de 15 s) : AudioBufferSourceNode.start n'est pas compte par __st
 for(const k of ['createOscillator','createBufferSource']){const f=C.prototype[k];C.prototype[k]=function(...a){this.__src=(this.__src||0)+1;return f.apply(this,a)}}})();`;
const CH={
 ch1:{dist:path.join(ROOT,'site/ch1/index.html'),src:path.join(ROOT,'chapters/ch1-ember-bridge/src/js')},
 ch2:{dist:lib.DIST,src:path.join(ROOT,'chapters/ch2-silent-bells/src/js')}};
async function page(b,file,init,q){const ctx=await b.newContext({viewport:{width:1100,height:760},offline:true,locale:'en-US'});
 const p=await ctx.newPage();p.on('pageerror',e=>errs.push('pageerror '+e.message));
 await p.addInitScript(SPY);if(init)await p.addInitScript(init);await p.goto('file://'+file+(q||''));await sleep(400);return {ctx,p}}
// fichiers de groupes demandes par la page (balises script sounds/<groupe>.js), dans l'ordre
const packsAsked=p=>p.evaluate(()=>window.__scripts.slice().sort());
// sons d'un chapitre par groupe : la liste "sounds" de chapters/<id>/chapter.json ({nom: groupe} ou {nom: {fichier, groupe}}), fichiers dans shared/sounds/ (un seul dossier)
function groupsOf(CD){const G={},lst=JSON.parse(fs.readFileSync(path.join(CD,'chapter.json'),'utf8')).sounds||{};
 for(const [n,v] of Object.entries(lst)){const g=typeof v==='string'?v:v.groupe,f=typeof v==='string'?n:(v.fichier||n);
  if(!fs.existsSync(path.join(ROOT,'shared/sounds',f+'.mp3')))throw new Error('liste de sons de '+path.basename(CD)+' : '+f+'.mp3 absent de shared/sounds/');
  (G[g]=G[g]||[]).push(n)}
 for(const g of Object.keys(G))G[g].sort();return G}
// sons pris par les trois chapitres (joues par shared/, pas par un chapitre)
const SHARED_SND=['ch1-ember-bridge','ch2-silent-bells','ch3-hollow-roots'].map(c=>Object.keys(JSON.parse(fs.readFileSync(path.join(ROOT,'chapters',c,'chapter.json'),'utf8')).sounds||{})).reduce((a,b)=>a.filter(x=>b.includes(x)));
const GR=groupsOf(path.join(ROOT,'chapters/ch1-ember-bridge'));
// sons du Chapitre II (Earshot), meme rangement
const GR2=groupsOf(path.join(ROOT,'chapters/ch2-silent-bells'));
const names=(...gs)=>[].concat(...gs.map(g=>GR[g])).sort().join();
const state=p=>p.evaluate(()=>({n:window.__acs.length,st:window.__acs.map(a=>a.state),src:window.__acs.map(a=>a.__src||0),go:window.__acs.map(a=>a.__st||0),mus:window.__acs.map(a=>a.__mus||0)}));
const hide=(p,off)=>p.evaluate(off=>{window.__h=off;document.dispatchEvent(new Event('visibilitychange'))},off);
(async()=>{
 // 1. code des chapitres : aucun AudioContext, aucune sortie directe
 for(const [ch,c] of Object.entries(CH)){
  const files=fs.readdirSync(c.src).filter(f=>f.endsWith('.js'));
  const bad=files.filter(f=>/AudioContext|\.destination\b/.test(fs.readFileSync(path.join(c.src,f),'utf8').replace(/globalCompositeOperation\s*=\s*'destination-[a-z]+'/g,'')));
  ok(!bad.length,ch+' : ni AudioContext ni .destination dans le code du chapitre '+bad.join(','));
 }
 const sh=fs.readFileSync(path.join(ROOT,'shared/js/12-audio.js'),'utf8');
 ok((sh.match(/new C\(/g)||[]).length===2,'shared : le contexte n\'est construit que dans ensure() (essai playback, repli)');
 for(const [ch,c] of Object.entries(CH)){
  const html=fs.readFileSync(c.dist,'utf8'),sdir=path.join(path.dirname(c.dist),'sounds');
  // Chapitre I : ses sons (chapters/ch1-ember-bridge/sounds/) sortent de la page : un .js par groupe a cote ; Chapitre II : idem (chapters/ch2-silent-bells/sounds/)
  ok(!html.includes('window.LB_SND={')&&!/"[a-z0-9_-]+":"[A-Za-z0-9+\/=]{1000,}"/.test(html),ch+' dist : aucun son dans index.html');
  if(ch==='ch1'){
   const want=Object.keys(GR).sort(),have=fs.existsSync(sdir)?fs.readdirSync(sdir).sort():[];
   ok(have.join()===want.map(g=>g+'.js').join(),'ch1 dist : un fichier par groupe a cote de la page, ni plus ni moins ('+have.join(' ')+')');
   ok(html.includes('window.LB_PACKS='+JSON.stringify(want).replace(/,/g,', ')),'ch1 dist : la page liste les groupes (LB_PACKS)');
   ok(want.every(g=>{const t=fs.readFileSync(path.join(sdir,g+'.js'),'utf8');return t.startsWith('(window.LB_SNDG=window.LB_SNDG||{})["'+g+'"]={')&&GR[g].every(n=>t.includes('"'+n+'":'))}),'ch1 dist : chaque fichier de groupe porte ses sons (et eux seuls : '+want.map(g=>g+' '+GR[g].length).join(', ')+')');
   const zipL=require('child_process').spawnSync('unzip',['-Z1',path.join(ROOT,'build/out/ember-bridge-itch.zip')],{encoding:'utf8'}),site=path.join(ROOT,'build/out/lumenbell-site.zip');
   if(!zipL.error&&zipL.status===0){const z=zipL.stdout.split('\n').filter(Boolean).sort();ok(z.join()===['index.html',...want.map(g=>'sounds/'+g+'.js')].sort().join(),'ch1 : le zip du chapitre embarque index.html et les fichiers de groupes ('+z.length+' fichiers)');
    const zs=require('child_process').spawnSync('unzip',['-Z1',site],{encoding:'utf8'}).stdout.split('\n');ok(want.every(g=>zs.includes('ch1/sounds/'+g+'.js')),'site : le zip itch.io embarque les fichiers de groupes du Chapitre I')}
  }else{const want=Object.keys(GR2).sort(),have=fs.existsSync(sdir)?fs.readdirSync(sdir).sort():[];
   ok(have.join()===want.map(g=>g+'.js').join(),'ch2 dist : un fichier par groupe a cote de la page, ni plus ni moins ('+have.join(' ')+')');
   ok(html.includes('window.LB_PACKS='+JSON.stringify(want).replace(/,/g,', ')),'ch2 dist : la page liste les groupes (LB_PACKS)');
   ok(want.every(g=>{const t=fs.readFileSync(path.join(sdir,g+'.js'),'utf8');return GR2[g].every(n=>t.includes('"'+n+'":'))}),'ch2 dist : chaque fichier de groupe porte ses sons')}
 }
 { // chaque fichier de SND_FX (Chapitre II, 04-sfx.js) existe dans chapters/ch2-silent-bells/sounds/, et chaque fichier y sert
  const have=new Set(Object.values(GR2).flat()),src=fs.readFileSync(path.join(CH.ch2.src,'04-sfx.js'),'utf8'),
  beds=fs.readFileSync(path.join(CH.ch2.src,'64-music.js'),'utf8').match(/const BEDS=\{([^}]*)\}/)[1];   // + les ambiances de cinematique
  const used=[...new Set([...src.matchAll(/\['([a-z0-9-]+)',[.\d]/g),...beds.matchAll(/'([a-z0-9-]+)'/g)].map(m=>m[1]))],miss=used.filter(n=>!have.has(n)),idle=[...have].filter(n=>!used.includes(n)&&!/^musique-/.test(n)&&!SHARED_SND.includes(n));   // sons communs (shared/sounds/) : joues par shared/
  ok(used.length>0&&!miss.length&&!idle.length,'ch2 src : chaque fichier de SND_FX existe et chaque bruitage sert ('+used.length+' noms'+(miss.length?', manque '+miss.join(','):'')+(idle.length?', inutilise '+idle.join(','):'')+')');
 }
 { // plafond de sortie (PLAFOND, 12-audio.js) : la musique seule passe intacte, un coup fort sur un sommet de musique n'ecrete pas
  const src=fs.readFileSync(path.join(ROOT,'shared/js/12-audio.js'),'utf8'),i=src.indexOf('  const PLAFOND='),P=src.slice(i,src.indexOf('  const lv={master',i));let w=null;
  const n=()=>({gain:{value:1},connect(){}}),ctx={createGain:n,createWaveShaper:()=>w=n()};new Function('ctx','master',P+';sortie()')(ctx,n());
  const c=w.curve,m=(c.length-1)/2,y=x=>c[Math.round(m+x/2*m)];
  ok(Math.abs(y(.7)-.7)<.001&&Math.abs(y(-.7)+.7)<.001&&y(1.35)<1&&y(2)<=1&&y(1.35)>y(1),'commun : plafond de sortie (0,7 -> '+y(.7).toFixed(3)+' ; 1,35 -> '+y(1.35).toFixed(3)+')');
 }
 { // chaque snd('nom') du Chapitre I a son fichier
  const have=new Set(Object.values(GR).flat());
  const src=fs.readdirSync(CH.ch1.src).filter(f=>f.endsWith('.js')).map(f=>fs.readFileSync(path.join(CH.ch1.src,f),'utf8')).join('\n');
  const used=[...new Set([...src.matchAll(/\bsnd\('([a-z0-9_-]+)'/g)].map(m=>m[1]))],miss=used.filter(n=>!have.has(n));
  ok(used.length>0&&!miss.length,'ch1 src : chaque snd(nom) a son fichier sounds/ ('+used.length+' noms'+(miss.length?', manque '+miss.join(','):'')+')');
 }
 { // un son demande par une scene est dans un groupe charge par cette scene (sinon il reste muet) : cinematiques du Chapitre II, sorts et cinematiques du Chapitre III
  const S3=path.join(ROOT,'chapters/ch3-hollow-roots/src/js'),rd=f=>fs.readFileSync(f,'utf8'),G=d=>{const o={};for(const [g,L] of Object.entries(groupsOf(path.join(ROOT,'chapters',d))))for(const n of L)o[n]=g;return o};
  const table=src=>{const o={};for(const m of src.slice(src.indexOf('const SND_FX={')).split('\n};')[0].matchAll(/([A-Za-z0-9]+):\[((?:\[[^\]]*(?:\[[^\]]*\][^\]]*)?\],?)+)\]/g))o[m[1]]=[...m[2].matchAll(/\['([a-z0-9-]+)'/g)].map(x=>x[1]);return o};
  const check=(ch,T,g,list)=>{const bad=[];let n=0;for(const [grp,txt] of list){ok(!!txt,ch+' src : table de sons '+grp+' lue');for(const m of (txt||'').matchAll(/'([A-Za-z0-9]+)'(?:,[^\]'[]*)?\]/g)){const F=T[m[1]];if(!F)continue;n++;for(const f of F)if(g[f]!=='commun'&&g[f]!==grp)bad.push(m[1]+' ('+f+') en '+grp)}}
   ok(n>20&&!bad.length,ch+' src : chaque son de scene est dans un groupe charge ('+n+' appels'+(bad.length?', muets : '+[...new Set(bad)].join(', '):'')+')')};
  const c2=f=>rd(path.join(CH.ch2.src,f)),r=c2('87-p3-form2-render.js'),of=(k,s)=>s.split('\n').filter(l=>l.includes("'"+k+"':[")||l.includes("'"+k+"':(")||l.startsWith("CSFX['"+k+"']")).join('\n');
  check('ch2',table(c2('04-sfx.js')),G('ch2-silent-bells'),[['phase1',of('2:in',r)+of('2:out',r)],['phase2',of('1:in',r)+of('1:out',r)],['phase3',of('3:in',r)+of('3:out',r)+of('3:p2',r)],['intro',c2('80-cine-intro.js').split('const PSFX=')[1].split(';')[0]],['outro',c2('88-cine-outro.js').split('const EFXL=')[1].split(';')[0]]]);
  const s3=rd(path.join(S3,'84-sfx.js')),cut=(a,b)=>s3.split(a)[1].split(b)[0],idle=k=>(s3.match(new RegExp(k+':\\[([^\\]]*)\\]'))[1].match(/'\w+'/g)||[]).join('],')+']',cue=cut('const CUE3={','\n  ]};');
  check('ch3',table(s3),G('ch3-hollow-roots'),[['phase1',idle('p1')+cut('ENT1L=ENT1L||',';\n')+cut('const FIN1_S=','(P1.end)')],['phase2',cut('ENT2L=ENT2L||',';\n')+cut('const LAUNCH2={','};')+cut('const CTR2S={','};')+cut('FIN2_S=','(SP.p2.fin)')+idle('p2')],['phase3',cut('const LAUNCH3={','};')+cut('const CTR3={','};')+idle('p3')+idle('p3b')+cut('ENT3L=ENT3L||',';\n')+cut('const NAISL=','(SP.p3a.naiss.film)')+cut('const FIN3CUE=','(SP.p3b.ultc.f)')],['intro',cue.split('\n  outro:')[0]],['outro',cue.split('\n  outro:')[1]]]);
  /* Chapitre IV : les noms de la table SFX joues par les fichiers d'une phase (2x : I, 3x : II, 4x : III) sont dans commun ou dans le groupe de cette phase */
  const S4=path.join(ROOT,'chapters/ch4-frostbound/src/js'),N4={};for(const m of rd(path.join(S4,'04-sfx.js')).matchAll(/([A-Za-z0-9]+):\['([a-z0-9-]+)',/g))N4[m[1]]=[m[2]];
  const ph4=k=>fs.readdirSync(S4).filter(f=>f[0]===k).map(f=>[...rd(path.join(S4,f)).matchAll(/(?:\bson\(|\[)'([A-Za-z0-9]+)'\s*(?:,\s*(?:-?[.\d]|'t|1)|\))/g)].map(m=>"['"+m[1]+"']").join('')).join('');
  check('ch4',N4,G('ch4-frostbound'),[['phase1',ph4('2')],['phase2',ph4('3')],['phase3',ph4('4')]]);
  /* Chapitre V : mêmes règles ; les scènes de phase nomment leurs fichiers (83-entree-p1.js, 84-fin-p1.js), les sorts passent par SFX (25-p1-sons.js) */
  const S5=path.join(ROOT,'chapters/ch5-ashen-vigil/src/js'),N5={};for(const m of rd(path.join(S5,'04-sfx.js')).matchAll(/([A-Za-z0-9]+):\['([a-z0-9-]+)',/g))N5[m[1]]=[m[2]];
  const g5=G('ch5-ashen-vigil'),f5=[...['83-entree-p1.js','84-fin-p1.js'].map(f=>rd(path.join(S5,f))).join('').matchAll(/const SON_E[1V]=(\[.*?\]\])/g)].flatMap(m=>[...m[1].matchAll(/\['([a-z0-9-]+)'/g)].map(x=>x[1])),s5=[...rd(path.join(S5,'25-p1-sons.js')).matchAll(/\['([a-z]+)',/g)].map(m=>m[1]);
  check('ch5',N5,g5,[['phase1',s5.map(n=>"['"+n+"']").join('')]]);ok(f5.length>20&&f5.every(n=>['commun','phase1'].includes(g5[n]))&&s5.every(n=>N5[n]),'ch5 src : chaque son de scene et de sort est connu et charge ('+f5.length+' + '+s5.length+')');
  /* Chapitre I : chaque nom des tables de sorts (lancement, geste, elan, impact) est dans SFX */
  const s1=rd(path.join(CH.ch1.src,'04-sfx.js')),noms=[...s1.slice(s1.indexOf('const SPELL_L=')).split('const sfxFire')[0].matchAll(/\['([a-z0-9-]+)'|,'([a-z0-9-]+)'/g)].map(m=>m[1]||m[2]),tab=s1.split('const SFX={')[1].split('\n};')[0],inc=[...new Set(noms)].filter(n=>!tab.includes("'"+n+"':"));
  ok(noms.length>30&&!inc.length,'ch1 src : chaque son des tables de sorts est dans SFX ('+noms.length+(inc.length?', inconnus : '+inc.join(','):'')+')');
 }
 const b=await launch();
 // 2. dist publies : contexte unique, musique du menu, suspension et reprise
 for(const [ch,c] of Object.entries(CH)){
  const {ctx,p}=await page(b,c.dist);
  await p.mouse.click(300,300);await sleep(1500);
  let s=await state(p);
  ok(s.n===1,ch+' dist : un seul contexte apres le premier geste ('+s.n+')');
  ok(await p.evaluate(()=>window.__hint)==='playback',ch+' dist : latencyHint playback (interactive craquait sur telephone)');
  ok(s.st[0]==='running',ch+' dist : contexte actif ('+s.st[0]+')');
  ok(ch==='ch1'?s.mus[0]>=1:s.mus[0]>=1||s.src[0]>3,ch+' dist : la musique du menu joue sur ce contexte ('+(ch==='ch1'||s.mus[0]?s.mus[0]+' tour de fichier musique':s.src[0]+' sources, hors amorcage')+')');
  await p.mouse.click(5,5);await p.keyboard.press('a');await sleep(300);
  s=await state(p);ok(s.n===1,ch+' dist : toujours un seul contexte apres d\'autres gestes');
  await hide(p,true);await sleep(500);s=await state(p);
  ok(s.st[0]==='suspended',ch+' dist : suspendu quand l\'onglet est cache ('+s.st[0]+')');
  await p.evaluate(()=>window.dispatchEvent(new Event('focus')));await sleep(200);
  ok((await state(p)).st[0]==='suspended',ch+' dist : un focus pendant que l\'onglet est cache ne relance pas');
  await hide(p,false);await sleep(700);s=await state(p);
  ok(s.st[0]==='running',ch+' dist : repris au retour de l\'onglet ('+s.st[0]+')');
  await p.evaluate(()=>window.dispatchEvent(new Event('pagehide')));await sleep(500);
  ok((await state(p)).st[0]==='suspended',ch+' dist : suspendu a pagehide');
  await p.evaluate(()=>window.dispatchEvent(new Event('pageshow')));await sleep(700);
  s=await state(p);ok(s.st[0]==='running'&&s.n===1,ch+' dist : repris a pageshow, toujours un seul contexte ('+s.st[0]+', '+s.n+')');
  // retour perdu : pagehide sans pageshow ni visibilitychange, page visible -> le premier geste relance
  await p.evaluate(()=>window.dispatchEvent(new Event('pagehide')));await sleep(400);
  ok((await state(p)).st[0]==='suspended',ch+' dist : suspendu a pagehide (sans retour)');
  await p.mouse.click(5,5);await sleep(700);
  ok((await state(p)).st[0]==='running',ch+' dist : un geste sur une page visible relance (arriere-plan jamais bloque)');
  await ctx.close();
 }

 { // 2b. dist du Chapitre I : les groupes de sons se chargent a la demande (fichiers demandes, sons decodes)
  const dist=CH.ch1.dist,N=g=>GR[g].length;
  let {ctx,p}=await page(b,dist);await p.mouse.click(300,300);await sleep(1800);
  ok((await packsAsked(p)).join()==='commun,intro,menu','ch1 dist : au menu, seuls commun, menu et l\'intro (pas encore vue) sont demandes ('+(await packsAsked(p))+')');
  ok((await p.evaluate(()=>window.__dec))===N('commun')+N('menu')+N('intro'),'ch1 dist : seuls ces sons sont decodes ('+await p.evaluate(()=>window.__dec)+')');
  await ctx.close();
  ({ctx,p}=await page(b,dist,"localStorage.setItem('lb-ch1-intro','1')"));await p.mouse.click(300,300);await sleep(1800);
  ok((await packsAsked(p)).join()==='commun,menu,phase1','ch1 dist : intro deja vue -> commun, menu et phase1 en avance, pas l\'intro ('+(await packsAsked(p))+')');
  ok((await p.evaluate(()=>window.__dec))===N('commun')+N('menu')+N('phase1'),'ch1 dist : sons decodes = commun + menu + phase1 ('+await p.evaluate(()=>window.__dec)+')');
  await p.evaluate(()=>{document.querySelector('#menu [data-diff=normal]').click();document.querySelector('#mphP [data-ph="1"]').click()});await sleep(700);
  await require('./lis').bouton(p);await p.evaluate(()=>document.getElementById('go').click());await sleep(1800);
  ok((await packsAsked(p)).join()==='commun,menu,phase1,phase2','ch1 dist : en phase I, la phase II est chargee en avance, ni la III ni l\'outro ('+(await packsAsked(p))+')');
  ok((await p.evaluate(()=>window.__dec))===N('commun')+N('menu')+N('phase1')+N('phase2'),'ch1 dist : sons decodes = commun + menu + phase1 + phase2 ('+await p.evaluate(()=>window.__dec)+')');
  s=await state(p);ok(s.n===1,'ch1 dist : toujours un seul contexte');
  await ctx.close();
 }
 // 3. copies de test : les bruitages et la musique passent par LB.audio
 const T1=path.join(ROOT,'build/out/test.html'),T2=lib.testPage();
 for(const [ch,file] of [['ch1',T1],['ch2',T2]]){
  const c=CH[ch],{ctx,p}=await page(b,file);
  await p.mouse.click(5,5);await sleep(800);
  const ev=f=>p.evaluate(f);
  ok(await ev(()=>!!(__t.LB&&__t.LB.audio.ctx&&__t.LB.audio.ctx===window.__acs[0])),ch+' test : LB.audio.ctx est le contexte de la page');
  const before=await ev(()=>({...__t.LB.audio.stat}));
  ok(!('tone' in before)&&!('noise' in before),ch+' test : LB.audio ne fabrique plus aucun son (ni tone ni noise)');
  if(ch==='ch1'){ // bruitages du Chapitre I = fichiers : la copie de test n'en a pas, on y ajoute le son de test sous le nom 'impact'
   await p.evaluate(b=>__t.LB.audio.add('impact',b),BIP);await sleep(600);
   const f0=await ev(()=>__t.LB.audio.stat.file);
   await ev(()=>{__t.thud(1);__t.thud(1)});
   const f1=await ev(()=>__t.LB.audio.stat.file);
   ok(f1-f0===1,ch+' test : bruitages par fichiers (thud joue 1 fois, l\'ecart minimal evite l\'empilement : '+(f1-f0)+')');
  }else{ // Chapitre II : fichiers seulement ; absent = silence, jamais de repli fabrique
   await ev(()=>{__t.play('thud',1);__t.MUSIC.fx('rumble')});const q=await ev(()=>__t.LB.audio.stat.file);
   ok(q===before.file,ch+' test : fichier absent -> silence, aucune synthese de repli');
   await p.evaluate(b=>{for(const n of ['impact','montee','recharge','ambiance-voix'])__t.LB.audio.add(n,b)},BIP);await sleep(600);
   await ev(()=>{__t.play('thud',1);__t.play('thud',1)});ok(await ev(()=>__t.LB.audio.stat.file)===q+1,ch+' test : bruitage par fichier, une fois (ecart minimal)');
  }
  const srcBefore=(await state(p)).src[0];
  if(ch==='ch2'){await p.evaluate(b=>{for(const n of ['menu','p1','p2','p3-1'])__t.LB.audio.add('musique-'+n,b)},BIP);await sleep(500);await ev(()=>{__t.MUSIC.play(1);__t.MUSIC.fx('refill');__t.MUSIC.fx('swell')})}else{await p.evaluate(b=>{__t.LB.audio.add('musique-menu',b);__t.LB.audio.add('musique-p1',b)},BIP);await sleep(500);await ev(()=>__t.showMenu())}
  await sleep(700);
  const st=await state(p);
  ok(st.n===1&&(ch==='ch1'||st.src[0]>=srcBefore+3),ch+' test : musique et effets sur le meme contexte, un seul ('+st.n+' contexte, '+srcBefore+' -> '+st.src[0]+' sources)');
  if(ch==='ch1'){ok(await ev(()=>__t.MUS.ctx===__t.LB.audio.ctx&&!!__t.MUS.bus.menu),ch+' test : la chaine de la musique est sur le contexte commun');
  ok(await ev(()=>__t.MUS.cur==='menu'&&__t.MUS.key==='musique-menu'&&!!__t.MUS.tr&&__t.MUS.tr.hs.length===1),ch+' test : menu = un tour du fichier musique-menu programme (sans loop)')}
  // la musique planifie des noeuds demarres apres MUSIC.play / en jeu (une regression qui la rend muette doit echouer ici)
  const started=async(f,arg)=>{const a=(await state(p)).go[0];await p.evaluate(f,arg);await sleep(1200);return (await state(p)).go[0]-a};
  if(ch==='ch2'){
   for(const [id,n] of [[1,'musique-p2'],[2,'musique-p1'],[3,'musique-p3-1'],[4,'musique-menu']]){const f0=await ev(()=>__t.LB.audio.stat.file);await p.evaluate(i=>__t.MUSIC.play(i),id);await sleep(1200);const d=await ev(()=>__t.LB.audio.stat.file)-f0;ok(d>=1&&(await ev(()=>__t.MUSIC.cur+' '+__t.MUSIC.file))===id+' '+n,ch+' test : MUSIC.play('+id+') lance le fichier '+n+' ('+d+')')}
   await p.evaluate(b=>{__t.LB.audio.add('ambiance-ancien',b)},BIP);await sleep(500);const s0=(await state(p)).src[0];await ev(()=>{__t.MUSIC.stop();__t.MUSIC.bed(1)});await sleep(400);const d=(await state(p)).src[0]-s0;ok(d===1&&await ev(()=>__t.MUSIC.bedId)===1,ch+' test : MUSIC.bed(1) lance la boucle d\'ambiance ('+d+')');await ev(()=>__t.MUSIC.fx('hush'));ok(await ev(()=>__t.MUSIC.bedId)===null,ch+' test : hush coupe l\'ambiance');
   ok(await ev(()=>__t.LB.audio.bg===false&&__t.LB.audio.music===true),ch+' test : LB.audio.bg faux et LB.audio.music vrai');
  }else{
   const d=await started(()=>{__t.hideMenu();__t.start();if(__t.getG&&__t.getG())__t.getG().mode='play'});   // l'entrée en scène n'a pas de musique
   if(ch==='ch1')ok(await ev(()=>__t.MUS.cur==='game'&&__t.MUS.key==='musique-p1'&&!!__t.MUS.tr&&__t.MUS.tr.hs.length===1),ch+' test : la musique de jeu (phase I) demarre un tour de fichier ('+d+')');
   else ok(d>3,ch+' test : la musique de jeu demarre des noeuds ('+d+')');
  }
  // reglages
  await ev(()=>__t.LB.audio.setSound(false));
  const k1=await ev(()=>[localStorage.getItem('lb-snd'),__t.LB.audio.sfx.gain.value]);
  ok(k1[0]==='0'&&k1[1]===0,ch+' test : Son coupe -> lb-snd=0 et bus muet');
  const t0=await ev(new Function('return __t.LB.audio.stat.file'));
  await ev(()=>{if(__t.play)__t.play('thud');else __t.thud(1)});
  ok(await ev(new Function('return __t.LB.audio.stat.file'))===t0,ch+' test : Son coupe -> aucun bruitage');
  // une source tenue sur le bus : sans rien qui joue, le navigateur fige le gain et la mesure ne voudrait rien dire
  await ev(()=>{const c=__t.LB.audio.ctx,k=c.createConstantSource();k.connect(__t.LB.audio.mus);k.start()});await sleep(300);
  const g0=await ev(()=>__t.LB.audio.mus.gain.value),c0=await ev(()=>__t.LB.audio.ctx.currentTime);await ev(()=>__t.LB.audio.setMusic(false));
  ok((await ev(()=>localStorage.getItem('lb-mus')))==='0',ch+' test : Musique coupee -> lb-mus=0');
  for(let i=0;i<60&&await ev(()=>__t.LB.audio.ctx.currentTime)<c0+1;i++)await sleep(250);   // une seconde a l'horloge du son : sur une machine chargee elle avance moins vite que la montre
  const g1=await ev(()=>__t.LB.audio.mus.gain.value);
  ok(g0>0&&g1<0.001,ch+' test : le bus musique fond en 0,12 s au lieu de se couper net ('+g0.toFixed(3)+' -> '+g1.toFixed(4)+')');
  await p.reload();await sleep(500);
  const r=await ev(()=>[__t.LB.audio.sound,__t.LB.audio.music,(__t.LB.settings.toggle(true),(id=>+document.querySelector('#lbSet .hsrow[data-id="'+id+'"] input').value>0)('snd')),(id=>+document.querySelector('#lbSet .hsrow[data-id="'+id+'"] input').value>0)('mus')]);   // cases retirees : roue de reglages (LB.settings)
  ok(r.join()==='false,false,false,false',ch+' test : reglages relus apres rechargement ('+r+')');
  await ev(()=>{__t.LB.audio.setSound(true);__t.LB.audio.setMusic(true)});
  // volume general : meme piece dans la roue, au-dessus de la Musique ; sur le master, donc sur la musique, les bruitages et les voix ; garde
  const gv=()=>ev(()=>{const A=__t.LB.audio,i=document.querySelector('#lbSet .hsrow[data-id="gen"] input');return[A.genV,+A.master.gain.value.toFixed(3),+i.value,localStorage.getItem('lb-genv')].join()});
  const v0=await gv();await ev(()=>{__t.LB.audio.ensure();const i=document.querySelector('#lbSet .hsrow[data-id="gen"] input');i.value=40;i.dispatchEvent(new Event('input',{bubbles:true}))});await sleep(100);const v1=await gv();
  await p.reload();await sleep(500);await ev(()=>{__t.LB.audio.ensure();__t.LB.settings.toggle(true)});await sleep(100);const v2=await gv();
  const gen={ch1:1,ch2:.75}[ch];   // niveau du chapitre (LB.setup audio.master), que le volume general multiplie
  ok(v0==='100,'+gen+',100,'&&v1==='40,'+(.4*gen).toFixed(3)*1+',40,40'&&v2===v1&&await ev(()=>[...document.querySelectorAll('#lbSet .hsrow')].map(r=>r.dataset.id).join().includes('gen,mus,snd')),ch+' test : volume general '+[v0,v1,v2].join(' | '));
  await ev(()=>{__t.LB.audio.setMasterLevel(100);__t.LB.settings.toggle(false)});
  // fichiers son, en fin de boucle (en tete, leur delai decalait le test du fondu musique du ch2) : son de test ajoute a la page (jamais integre au jeu), apres un geste
  await p.mouse.click(5,5);await sleep(300);
  await p.evaluate(b=>{__t.LB.audio.add('test-bip',b);__t.LB.audio.add('test-casse','AAAAAAAA')},BIP);await sleep(600);
  const fx=await ev(()=>{const A=__t.LB.audio,f0=A.stat.file,t=A.now();
   const h=[A.play('test-bip',{vol:.5}),A.play('test-bip',{bus:'mus',when:t+.05,rate:1.5}),A.play('test-bip',{bus:A.sfx,rate:.5,loop:true})];
   h[2]&&h[2].stop(t+.1);
   return {has:A.has('test-bip'),bad:A.has('test-casse'),h:h.map(x=>!!(x&&x.stop)).join(),n:A.stat.file-f0,
    miss:A.play('absent'),badp:A.play('test-casse'),names:A.names().join()}});
  ok(fx.has&&fx.h==='true,true,true'&&fx.n===3,ch+' test : son de test decode et joue (sfx, mus + when + rate, noeud + boucle + stop) '+JSON.stringify(fx));
  ok(fx.miss===null&&fx.badp===null&&!fx.bad,ch+' test : son absent ou illisible -> null, sans erreur');
  ok(await ev(()=>{__t.LB.audio.setSound(false);const r=__t.LB.audio.play('test-bip');__t.LB.audio.setSound(true);return r})===null,ch+' test : Son coupe -> aucun fichier son');
  await ctx.close();
 }
 // 4. groupes de sons : chargement par scene, liberation, chargement en avance, retour sur une scene, son pas decode = muet
 { const {ctx,p}=await page(b,T1);await p.mouse.click(5,5);await sleep(500);
  const ev=(f,a)=>p.evaluate(f,a);
  const N=['g-menu-a','g-menu-b','g-p1-a','g-p2-a','g-com','g-libre'];
  const L=()=>ev(()=>__t.LB.audio.loaded().filter(n=>n.startsWith('g-')).sort().join());
  const P=n=>ev(n=>{const h=__t.LB.audio.play(n);if(h)h.stop();return !!h},n);
  await p.evaluate(a=>{const A=__t.LB.audio;a.n.forEach(n=>A.add(n,a.b))},{b:BIP,n:N});await sleep(700);
  ok((await L())===[...N].sort().join(),'groupes : sans groupe declare, tout est decode (comportement inchange)');
  await ev(()=>{const A=__t.LB.audio;A.group('menu',['g-menu-*']);A.group('p1','g-p1-a');A.group('p2',['g-p2-*']);A.common(['g-com'])});await sleep(300);
  ok(await ev(()=>__t.LB.audio.groups().join())==='menu,p1,p2','groupes : declares (menu, p1, p2)');
  await ev(()=>__t.LB.audio.scene([],[]));await sleep(300);   // la copie de test appelle deja scene() pour le menu du Chapitre I : on repart d'aucune scene
  ok((await L())==='g-com,g-libre','groupes : aucune scene -> seuls le groupe commun et les sons sans groupe restent ('+await L()+')');
  // meme tick que scene() : le decodage est asynchrone, le son demande reste muet
  ok(await ev(()=>{const A=__t.LB.audio;A.scene('menu','p1');return A.play('g-menu-a')===null&&!A.has('g-menu-a')}),'groupes : son pas encore decode -> muet, jamais en retard');
  await sleep(700);
  ok((await L())==='g-com,g-libre,g-menu-a,g-menu-b,g-p1-a','groupes : menu + p1 (en avance) + commun + libre, pas p2 ('+await L()+')');
  ok(await P('g-menu-a')&&await P('g-p1-a')&&await P('g-com'),'groupes : les sons de la scene et de l\'avance jouent');
  ok(!(await P('g-p2-a')),'groupes : un son d\'une autre scene reste muet');
  const f0=await ev(()=>__t.LB.audio.stat.free);
  await ev(()=>__t.LB.audio.scene('p1','p2'));await sleep(700);
  ok((await L())==='g-com,g-libre,g-p1-a,g-p2-a','groupes : scene p1, p2 en avance -> menu libere, p2 charge ('+await L()+')');
  ok((await ev(()=>__t.LB.audio.stat.free))-f0===2,'groupes : liberation comptee (2 sons du menu)');
  await ev(()=>__t.LB.audio.scene('p2'));await sleep(500);
  ok((await L())==='g-com,g-libre,g-p2-a','groupes : scene p2 -> p1 libere ('+await L()+')');
  ok(await ev(()=>{const A=__t.LB.audio;A.scene('menu');return A.play('g-menu-a')===null&&!A.has('g-menu-a')}),'groupes : retour sur le menu, rien n\'est encore decode -> muet');
  await sleep(700);
  ok((await L())==='g-com,g-libre,g-menu-a,g-menu-b'&&await P('g-menu-b'),'groupes : retour sur le menu -> redecode, p2 libere, joue ('+await L()+')');
  await ev(()=>__t.LB.audio.preload('p2'));await sleep(700);
  ok((await L())==='g-com,g-libre,g-menu-a,g-menu-b,g-p2-a','groupes : preload(p2) charge sans rien liberer ('+await L()+')');
  await p.evaluate(b=>{__t.LB.audio.scene('menu');__t.LB.audio.add('g-menu-c',b);__t.LB.audio.add('g-p2-b',b)},BIP);await sleep(600);
  ok(await ev(()=>__t.LB.audio.has('g-menu-c')&&!__t.LB.audio.has('g-p2-b')),'groupes : un son ajoute apres coup suit la scene courante');
  await ev(()=>__t.LB.audio.ungroup());await sleep(800);
  ok((await ev(()=>__t.LB.audio.loaded().filter(n=>n.startsWith('g-')).length))===8,'groupes : ungroup() -> tout est decode de nouveau');
  await ctx.close();
 }

 // 5. Chapitre I branche sur les groupes : copie de test + vrais fichiers de groupes (build/out/chapters/ch1-ember-bridge/sounds/) dans un dossier temporaire, hors ligne
 { const os=require('os'),tmp=fs.mkdtempSync(path.join(os.tmpdir(),'lb-sons-')),mk=name=>{const d=path.join(tmp,name);fs.mkdirSync(d);fs.copyFileSync(T1,path.join(d,'test.html'));
    fs.cpSync(path.join(ROOT,'build/out/chapters/ch1-ember-bridge/sounds'),path.join(d,'sounds'),{recursive:true});return d};
  const INIT='window.LB_PACKS='+JSON.stringify(Object.keys(GR))+';',D1=mk('a'),f1=path.join(D1,'test.html');
  const {ctx,p}=await page(b,f1,INIT);const ev=(f,a)=>p.evaluate(f,a);
  const L=()=>ev(()=>__t.LB.audio.loaded().sort().join()),asked=()=>packsAsked(p);
  await p.mouse.click(5,5);await sleep(1800);
  ok((await L())===names('commun','menu','phase1')&&await ev(()=>__t.sceneNow())==='menu','Chapitre I : au menu = commun + menu + phase1 en avance (intro passee) ('+await asked()+')');
  ok(await ev(()=>__t.LB.audio.play('bombe')===null&&!__t.LB.audio.has('bombe')),'Chapitre I : un son d\'une scene non chargee reste muet');
  ok(await ev(()=>{const A=__t.LB.audio;A.scene('phase3');const r=A.play('bombe')===null&&A.packs().phase3==='loading';A.scene('menu','phase1');return r}),'Chapitre I : le groupe demande est en route, son pas pret = muet, jamais en retard');
  await sleep(1000);
  await ev(()=>{__t.hideMenu();__t.goPhase(1)});await sleep(1800);
  ok((await L())===names('commun','phase1','phase2')&&await ev(()=>__t.sceneNow())==='phase1','Chapitre I : phase I = commun + phase1 + phase2 en avance, menu libere ('+await asked()+')');
  ok(await ev(()=>__t.LB.audio.names().includes('musique-menu')&&!__t.LB.audio.has('musique-menu')&&__t.LB.audio.stat.free>0),'Chapitre I : le tampon du menu est libere, le fichier compresse reste en memoire');
  await ev(()=>__t.goPhase(2));await sleep(1800);
  ok((await L())===names('commun','phase2','phase3','palier1')&&await ev(()=>__t.sceneNow())==='phase2','Chapitre I : phase II = commun + phase2 + phase3 et palier 1 en avance, phase1 liberee');
  // mort et nouvel essai : meme scene, rien n'est libere ni recharge
  const free0=await ev(()=>__t.LB.audio.stat.free),dec0=await ev(()=>__t.LB.audio.stat.dec);
  await ev(()=>{__t.getQ().mode='lost';__t.start()});await sleep(900);
  ok((await L())===names('commun','phase2','phase3','palier1')&&await ev(()=>__t.sceneNow())==='phase2'&&(await ev(()=>__t.LB.audio.stat.free))===free0&&(await ev(()=>__t.LB.audio.stat.dec))===dec0,'Chapitre I : mort puis nouvel essai en phase II : meme scene, aucun son libere ni redecode');
  // retour sur une scene deja vue : redecode sans redemander le fichier
  await ev(()=>__t.LB.audio.scene('phase1','phase2'));await sleep(1200);
  ok(await ev(()=>__t.LB.audio.has('musique-p1')&&__t.LB.audio.has('musique-p2')),'Chapitre I : retour sur phase1 -> redecode');
  ok((await asked()).filter(n=>n==='phase1').length===1,'Chapitre I : le fichier de groupe n\'est demande qu\'une fois ('+await asked()+')');
  await ev(()=>__t.LB.audio.scene('phase2',['phase3','palier1']));await sleep(900);
  // menu depuis une partie en cours : la partie reprenable et le debut du jeu en avance
  await ev(()=>{__t.getQ().mode='play';__t.showMenu(true)});await sleep(1800);
  ok((await L())===names('commun','menu','phase1','phase2')&&await ev(()=>__t.sceneNow())==='menu','Chapitre I : menu depuis la phase II = commun + menu + phase2 (reprise) + phase1 (nouvelle partie)');
  await ev(()=>__t.hideMenu());await sleep(1800);
  ok((await L())===names('commun','phase2','phase3','palier1'),'Chapitre I : reprise de la phase II -> menu et phase1 liberes');
  await ev(()=>__t.goPhase(3));await sleep(1800);
  ok((await L())===names('commun','phase3','palier1','palier2')&&await ev(()=>__t.sceneNow())==='phase3','Chapitre I : phase III = commun + phase3 + palier en cours + palier suivant');
  for(const [n,k,g] of [[2,'healed','palier3'],[3,'u5','palier4'],[4,'u55','final']]){await ev(k=>{const R=__t.getR();R.mode='play';R.php=99;/* le combat court : il ne doit pas le perdre */R[k]=true},k);await sleep(1500);
   ok((await L())===names('commun','phase3','palier'+n,g),'Chapitre I : palier '+n+' = lui + '+g+' en avance, les autres liberes')}
  await ev(()=>{__t.getR().mode='lost'});await sleep(900);ok(await ev(()=>__t.LB.audio.has('musique-p3-1')),'Chapitre I : defaite en phase III, palier 1 pret pour le nouvel essai');await ev(()=>{__t.getR().mode='play'});await sleep(900);
  await ev(()=>__t.startFinale());await sleep(1800);
  ok((await L())===names('commun','final','outro')&&await ev(()=>__t.sceneNow())==='outro','Chapitre I : fin du combat et plan large = scene outro (commun + final + outro en avance) ('+await L()+')');
  ok(await ev(()=>{const h=__t.LB.audio.play('glas'),i=__t.LB.audio.play('impact');if(h)h.stop();if(i)i.stop();return !!h&&!!i}),'Chapitre I : le glas et les bruitages communs jouent pendant le final');
  // rejeu de l'intro depuis le menu : la bande son est decodee avant le lancement
  await ev(()=>__t.showMenu(false));await sleep(900);
  ok(!(await ev(()=>__t.LB.audio.has('musique-intro'))),'Chapitre I : intro deja vue, son de l\'intro pas charge au menu');
  await ev(()=>document.getElementById('introBtn').click());await sleep(1500);
  ok(await ev(()=>__t.CINE.playing()&&__t.LB.audio.has('musique-intro')&&__t.sceneNow()==='intro'&&__t.LB.audio.packs().intro==='ok'),'Chapitre I : ▶ Intro attend la bande son, puis lance la scene intro');
  await ev(()=>__t.CINE.skip());await sleep(1500);
  ok(await ev(()=>!__t.CINE.playing()&&__t.sceneNow()==='menu'&&!__t.LB.audio.has('musique-intro')),'Chapitre I : retour au menu -> groupe de l\'intro libere');
  await ctx.close();
  { // ouverture directe d'une scene par URL (?fin=1) : la scene outro se charge sans passer par le menu
   const {ctx,p}=await page(b,f1,INIT,'?fin=1');await p.mouse.click(5,5);await sleep(2000);
   ok(await p.evaluate(()=>__t.sceneNow())==='outro'&&(await p.evaluate(()=>__t.LB.audio.loaded().sort().join()))===names('commun','final','outro'),'Chapitre I : ?fin=1 -> scene outro, commun + final + outro en avance ('+await packsAsked(p)+')');
   await ctx.close();
  }
  { // fichier de groupe absent : rien ne casse, le groupe reste muet, un nouvel appel le recharge
   const D2=mk('b'),f2=path.join(D2,'test.html'),keep=fs.readFileSync(path.join(D2,'sounds/phase2.js'));fs.unlinkSync(path.join(D2,'sounds/phase2.js'));
   const {ctx,p}=await page(b,f2,INIT);const ev=(f,a)=>p.evaluate(f,a);await p.mouse.click(5,5);await sleep(1200);
   await ev(()=>{__t.hideMenu();__t.goPhase(1)});await sleep(1500);
   ok(await ev(()=>__t.LB.audio.packs().phase2)==='fail','Chapitre I : fichier de groupe absent (phase2) -> echec note, sans erreur');
   await ev(()=>__t.goPhase(2));await sleep(1500);
   ok(await ev(()=>!!__t.getQ()&&__t.sceneNow()==='phase2'&&__t.LB.audio.play('musique-p2')===null&&__t.LB.audio.has('musique-p1')===false),'Chapitre I : la phase II se joue, le groupe manquant reste muet');
   ok(await ev(()=>__t.LB.audio.has('musique-p3-1')&&__t.LB.audio.has('esquiver')===false),'Chapitre I : les autres groupes se chargent normalement (palier 1 en avance)');
   fs.writeFileSync(path.join(D2,'sounds/phase2.js'),keep);
   await ev(()=>__t.LB.audio.scene('phase2',['phase3','palier1']));await sleep(1500);
   ok(await ev(()=>__t.LB.audio.packs().phase2==='ok'&&__t.LB.audio.has('esquiver')&&__t.LB.audio.has('musique-p2')),'Chapitre I : le fichier revenu se recharge a la scene suivante');
   await ctx.close();
  }
  fs.rmSync(tmp,{recursive:true,force:true});
 }
 await b.close();
 console.log('errs',JSON.stringify(errs));process.exit(errs.length?1:0);
})();
