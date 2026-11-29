// LB.audio (shared/js/12-audio.js) sur les deux chapitres.
// - un seul AudioContext pour toute la page : bruitages, musique et gestes d'amorcage compris ; aucun AudioContext dans le code des chapitres
// - suspension a la mise en arriere-plan (onglet cache, pagehide, perte de focus) et reprise au retour ; en arriere-plan, un bruitage ne relance pas le contexte
// - les bruitages et la musique des deux chapitres passent par LB.audio (compteurs tone / noise, musique sur le contexte commun)
// - reglages Son et Musique : lb-snd, lb-mus lus par LB.store, ecrits par LB.audio, relus apres rechargement ; Son coupe = aucun bruitage
// - fichiers son (LB.audio.add / play) : un tres court son de test (tests/fixtures/audio-test-bip.mp3, jamais integre au jeu) se decode et se joue
//   (volume, bus sfx / mus, when, rate, stop) ; nom absent ou donnee illisible : null, aucune erreur ; Son coupe : rien ; les builds n'embarquent aucun son
// - groupes de sons (LB.audio.group / common / scene / preload) : chargement par scene, liberation, chargement en avance, retour sur une scene, son pas decode = muet
// Hors ligne. Sortie attendue : errs []
const fs=require('fs'),path=require('path');const launch=require('./launch');const lib=require('./ch2-lib');
const ROOT=path.resolve(__dirname,'..');
const errs=[];const ok=(c,m)=>{if(!c){errs.push(m);console.log('KO',m)}else console.log('ok',m)};
const BIP=fs.readFileSync(path.join(__dirname,'fixtures/audio-test-bip.mp3')).toString('base64');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
// espion place avant la page : contextes crees, sources creees par contexte, etat force de document.hidden
const SPY=`(()=>{window.__acs=[];window.__h=false;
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
async function page(b,file){const ctx=await b.newContext({viewport:{width:1100,height:760},offline:true,locale:'en-US'});
 const p=await ctx.newPage();p.on('pageerror',e=>errs.push('pageerror '+e.message));
 await p.addInitScript(SPY);await p.goto('file://'+file);await sleep(400);return {ctx,p}}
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
  const emb=fs.readFileSync(c.dist,'utf8').includes('window.LB_SND={');
  // Chapitre I : ses bruitages (chapters/ch1-ember-bridge/sounds/) sont integres ; Chapitre II : aucun fichier son
  ok(ch==='ch1'?emb:!emb,ch+' dist : '+(ch==='ch1'?'fichiers son du chapitre integres':'aucun fichier son integre'));
 }
 { // chaque snd('nom') du Chapitre I a son fichier
  const sd=path.join(ROOT,'chapters/ch1-ember-bridge/sounds'),have=new Set(fs.readdirSync(sd).filter(f=>f.endsWith('.mp3')).map(f=>f.slice(0,-4)));
  const src=fs.readdirSync(CH.ch1.src).filter(f=>f.endsWith('.js')).map(f=>fs.readFileSync(path.join(CH.ch1.src,f),'utf8')).join('\n');
  const used=[...new Set([...src.matchAll(/\bsnd\('([a-z0-9_-]+)'/g)].map(m=>m[1]))],miss=used.filter(n=>!have.has(n));
  ok(used.length>0&&!miss.length,'ch1 src : chaque snd(nom) a son fichier sounds/ ('+used.length+' noms'+(miss.length?', manque '+miss.join(','):'')+')');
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
  ok(ch==='ch1'?s.mus[0]>=1:s.src[0]>3,ch+' dist : la musique du menu joue sur ce contexte ('+(ch==='ch1'?s.mus[0]+' tour de fichier musique':s.src[0]+' sources, hors amorcage')+')');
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
 // 3. copies de test : les bruitages et la musique passent par LB.audio
 const T1=path.join(ROOT,'build/out/test.html'),T2=lib.testPage();
 for(const [ch,file] of [['ch1',T1],['ch2',T2]]){
  const c=CH[ch],{ctx,p}=await page(b,file);
  await p.mouse.click(5,5);await sleep(800);
  const ev=f=>p.evaluate(f);
  ok(await ev(()=>!!(__t.LB&&__t.LB.audio.ctx&&__t.LB.audio.ctx===window.__acs[0])),ch+' test : LB.audio.ctx est le contexte de la page');
  const before=await ev(()=>({...__t.LB.audio.stat}));
  if(ch==='ch2')await ev(()=>{if(__t.sfx){__t.sfx.hurt();__t.sfx.block(1);__t.sfx.thud(1)}});
  const after=await ev(()=>({...__t.LB.audio.stat}));
  if(ch==='ch1'){ // bruitages du Chapitre I = fichiers : la copie de test n'en a pas, on y ajoute le son de test sous le nom 'impact'
   await p.evaluate(b=>__t.LB.audio.add('impact',b),BIP);await sleep(600);
   const f0=await ev(()=>__t.LB.audio.stat.file);
   await ev(()=>{__t.thud(1);__t.thud(1)});
   const f1=await ev(()=>__t.LB.audio.stat.file);
   ok(f1-f0===1,ch+' test : bruitages par fichiers (thud joue 1 fois, l\'ecart minimal evite l\'empilement : '+(f1-f0)+')');
  }else ok(after.tone>before.tone&&after.noise>before.noise,ch+' test : bruitages par LB.audio.tone / noise ('+before.tone+'/'+before.noise+' -> '+after.tone+'/'+after.noise+')');
  const srcBefore=(await state(p)).src[0];
  if(ch==='ch2')await ev(()=>{__t.MUSIC.play(1);__t.MUSIC.fx('refill')});else{await p.evaluate(b=>{__t.LB.audio.add('musique-menu',b);__t.LB.audio.add('musique-p1',b)},BIP);await sleep(500);await ev(()=>__t.showMenu())}
  await sleep(700);
  const st=await state(p);
  ok(st.n===1&&(ch==='ch1'||st.src[0]>srcBefore+3),ch+' test : musique et effets sur le meme contexte, un seul ('+st.n+' contexte, '+srcBefore+' -> '+st.src[0]+' sources)');
  if(ch==='ch1'){ok(await ev(()=>__t.MUS.ctx===__t.LB.audio.ctx&&!!__t.MUS.bus.menu),ch+' test : la chaine de la musique est sur le contexte commun');
  ok(await ev(()=>__t.MUS.cur==='menu'&&__t.MUS.key==='musique-menu'&&!!__t.MUS.tr&&__t.MUS.tr.hs.length===1),ch+' test : menu = un tour du fichier musique-menu programme (sans loop)')}
  // la musique planifie des noeuds demarres apres MUSIC.play / en jeu (une regression qui la rend muette doit echouer ici)
  const started=async(f,arg)=>{const a=(await state(p)).go[0];await p.evaluate(f,arg);await sleep(1200);return (await state(p)).go[0]-a};
  if(ch==='ch2'){
   for(const id of [1,2,3,4]){const d=await started(i=>__t.MUSIC.play(i),id);ok(d>3&&(await ev(()=>__t.MUSIC.cur))===id,ch+' test : MUSIC.play('+id+') demarre des noeuds ('+d+')')}
   const d=await started(()=>__t.MUSIC.bed(2));ok(d>3,ch+' test : MUSIC.bed(2) demarre des noeuds ('+d+')');
   ok(await ev(()=>__t.LB.audio.bg===false&&__t.LB.audio.music===true),ch+' test : LB.audio.bg faux et LB.audio.music vrai');
  }else{
   const d=await started(()=>{__t.hideMenu();__t.start()});
   if(ch==='ch1')ok(await ev(()=>__t.MUS.cur==='game'&&__t.MUS.key==='musique-p1'&&!!__t.MUS.tr&&__t.MUS.tr.hs.length===1),ch+' test : la musique de jeu (phase I) demarre un tour de fichier ('+d+')');
   else ok(d>3,ch+' test : la musique de jeu demarre des noeuds ('+d+')');
  }
  // reglages
  await ev(()=>__t.LB.audio.setSound(false));
  const k1=await ev(()=>[localStorage.getItem('lb-snd'),__t.LB.audio.sfx.gain.value]);
  ok(k1[0]==='0'&&k1[1]===0,ch+' test : Son coupe -> lb-snd=0 et bus muet');
  const t0=await ev(new Function('return __t.LB.audio.stat.'+(ch==='ch1'?'file':'tone')));
  await ev(()=>{if(__t.sfx)__t.sfx.hurt();else __t.thud(1)});
  ok(await ev(new Function('return __t.LB.audio.stat.'+(ch==='ch1'?'file':'tone')))===t0,ch+' test : Son coupe -> aucun bruitage');
  await ev(()=>__t.LB.audio.setMusic(false));
  ok((await ev(()=>localStorage.getItem('lb-mus')))==='0',ch+' test : Musique coupee -> lb-mus=0');
  const g0=await ev(()=>__t.LB.audio.mus.gain.value);await sleep(1500);const g1=await ev(()=>__t.LB.audio.mus.gain.value);
  ok(g0>0&&g1<0.001,ch+' test : le bus musique fond en 0,12 s au lieu de se couper net ('+g0.toFixed(3)+' -> '+g1.toFixed(4)+')');
  await p.reload();await sleep(500);
  const r=await ev(()=>[__t.LB.audio.sound,__t.LB.audio.music,(__t.LB.settings.toggle(true),(id=>{const b=document.querySelector('#lbSet .hsrow[data-id="'+id+'"] button[aria-pressed=true]');return b&&b.dataset.v})('snd')==='true'),(id=>{const b=document.querySelector('#lbSet .hsrow[data-id="'+id+'"] button[aria-pressed=true]');return b&&b.dataset.v})('mus')==='true']);   // cases retirees : roue de reglages (LB.settings)
  ok(r.join()==='false,false,false,false',ch+' test : reglages relus apres rechargement ('+r+')');
  await ev(()=>{__t.LB.audio.setSound(true);__t.LB.audio.setMusic(true)});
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
 await b.close();
 console.log('errs',JSON.stringify(errs));process.exit(errs.length?1:0);
})();
