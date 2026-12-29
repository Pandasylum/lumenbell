// Demo CrazyGames (LB_DEMO=1 LB_CRAZY=1) avec un faux SDK : rien avant 4 min, pub a la defaite (au plus une par 4 min) et au changement de phase,
// son coupe pendant la pub, pub ratee ou absente sans blocage, telephone sans lien d'achat, et rien du SDK dans la demo itch.io.
// Usage : node tests/demo-crazy.js   (ecrit dans build/out/demo-crazygames/ et build/out/demo/ ; site/ n'est pas touche)
const {execFileSync}=require('child_process'),fs=require('fs'),path=require('path'),launch=require('./launch');
const R=path.resolve(__dirname,'..'),S=path.join(R,'build/out/demo-crazygames/site'),errs=[];
const build=env=>execFileSync('python3',['build/build_site.py'],{cwd:R,env:{...process.env,LB_DEMO:'1',LB_DEMO_BOUTIQUE:'https://example.invalid/boutique',...env},stdio:'inherit'});
build({LB_CRAZY:''});build({LB_CRAZY:'1'});
const voir=(d,f)=>fs.readFileSync(path.join(d,f),'utf8');
for(const f of ['index.html','ch1/index.html','ch2/index.html']){
  if(/crazygames|LB\.pub|PUB_T/i.test(voir(path.join(R,'build/out/demo/site'),f)))errs.push('demo itch : trace du SDK dans '+f);
  if(!voir(S,f).includes('crazygames-sdk-v3.js'))errs.push('CrazyGames : SDK absent de '+f)}
// copies a crochets (la page publiee n'en a pas)
const crochet=(ch,code)=>{const t=voir(S,ch+'/index.html'),i=t.lastIndexOf('})();');fs.writeFileSync(path.join(S,ch,'test.html'),t.slice(0,i)+code+'\n'+t.slice(i))};
crochet('ch1',"window.__d={LB,mode:()=>G&&G.mode,fin:m=>{G.mode=m;G.p2=m==='won';showEnd()}};");
crochet('ch2',"window.__d={LB,mode:()=>S.mode,phase:()=>S.phase,mort:()=>{S.mode='dead';S.deadShown=true;deathCard()},gagne:id=>clearedCard(id),entre:()=>enterPhase(3,{first:true})};");
// faux SDK : window.__pub = comportement de la prochaine pub ('ok', 'erreur', 'rien'), window.__j = journal
const FAUX=`window.__j=[];window.__pub='ok';window.CrazyGames={SDK:{init:()=>Promise.resolve(),game:{settings:{muteAudio:false},addSettingsChangeListener(){},gameplayStart(){__j.push('start')},gameplayStop(){__j.push('stop')}},
 ad:{requestAd(type,cb){__j.push('pub:'+type);if(__pub==='rien')return;setTimeout(()=>{if(__pub==='erreur'){cb.adError({code:'unfilled'});return}cb.adStarted();window.__fin=()=>cb.adFinished()},50)}}}};`;
(async()=>{
 const b=await launch();
 const ouvre=async(ch,temps,mob)=>{
  const ctx=await b.newContext({viewport:mob?{width:844,height:390}:{width:1280,height:720},isMobile:!!mob,hasTouch:!!mob}),p=await ctx.newPage();
  p.on('pageerror',e=>errs.push(ch+' : '+e.message));
  await ctx.route('https://sdk.crazygames.com/**',r=>r.fulfill({contentType:'text/javascript',body:FAUX}));
  if(temps)await ctx.addInitScript(t=>{if(!sessionStorage.getItem('lb-pub'))sessionStorage.setItem('lb-pub',JSON.stringify({t,def:{}}))},temps);
  await p.goto('file://'+S+(ch?'/'+ch+'/test.html':'/index.html'));await p.waitForTimeout(2500);
  return p};
 const ok=(v,m)=>{if(!v)errs.push(m)};
 const nb=p=>p.evaluate(()=>__j.filter(x=>x.startsWith('pub:')).length);
 const jouer=async p=>{await p.getByText('Normal',{exact:true}).first().click();await p.waitForTimeout(1500);
  for(let i=0;i<30&&await p.evaluate(()=>__d.mode())!=='play';i++){await p.keyboard.press('Space');await p.waitForTimeout(600)}};
 const appui=async p=>{await p.evaluate(()=>__d.LB.card.el.go.click());await p.waitForTimeout(300)};
 const finir=async p=>{await p.evaluate(()=>__fin());await p.waitForTimeout(400)};
 // 1. moins de 4 minutes : aucune pub, ni a la defaite ni au changement de phase
 {const p=await ouvre('ch2');await jouer(p);
  await p.evaluate(()=>__d.mort());await appui(p);
  ok(await nb(p)===0,'avant 4 min : pub a la defaite');ok(await p.evaluate(()=>__d.mode())==='play','avant 4 min : la phase ne reprend pas');
  ok(await p.evaluate(()=>__j.includes('start')),'gameplayStart absent');
  await p.context().close()}
 // 2. apres 4 minutes
 {const p=await ouvre('ch2',241);await jouer(p);
  await p.evaluate(()=>__d.mort());await appui(p);
  ok(await nb(p)===1,'defaite apres 4 min : pas de pub');
  ok(await p.evaluate(()=>!!document.getElementById('lbPub')&&__d.mode()!=='play'),'pendant la pub : le jeu tourne');
  ok(await p.evaluate(()=>{const c=__d.LB.audio.ensure();return c.state})!=='running','pendant la pub : son actif');
  await p.keyboard.press('Space');await p.keyboard.press('r');ok(await nb(p)===1,'pendant la pub : les touches passent');
  await finir(p);ok(await p.evaluate(()=>!document.getElementById('lbPub')&&__d.mode()==='play'),'apres la pub : la phase ne reprend pas');
  await p.waitForTimeout(400);ok(await p.evaluate(()=>__d.LB.audio.ensure().state)==='running','apres la pub : son coupe');
  await p.evaluate(()=>__d.mort());await appui(p);ok(await nb(p)===1,'deux pubs de defaite en moins de 4 min');
  // changement de phase : une pub, meme juste apres une autre
  await p.evaluate(()=>__d.gagne(1));await p.waitForTimeout(800);await appui(p);ok(await nb(p)===2,'changement de phase : pas de pub');await finir(p);
  // 4 minutes plus tard, pub refusee : le jeu continue aussitot
  await p.evaluate(()=>{__d.LB.pub.horloge.t+=241;__pub='erreur';__d.mort()});await appui(p);
  ok(await nb(p)===3,'defaite 4 min plus tard : pas de pub');ok(await p.evaluate(()=>!document.getElementById('lbPub')&&__d.mode()==='play'),'pub refusee : le jeu ne continue pas');
  // pub qui ne vient jamais : le jeu continue au bout de l'attente
  await p.evaluate(()=>{__pub='rien';__d.LB.PUB_T.attente=1;__d.mort()});await appui(p);await p.waitForTimeout(1200);
  ok(await p.evaluate(()=>!document.getElementById('lbPub')&&__d.mode()==='play'),'pub absente : le jeu reste bloque');
  // la regle eteinte : rien aux deux premieres defaites
  await p.evaluate(()=>{__pub='ok';__d.LB.PUB_T.sansDefaites=2;__d.LB.pub.horloge.def={};__d.LB.pub.horloge.t+=241;__d.mort()});const n=await nb(p);await appui(p);
  ok(await nb(p)===n,'reglage sansDefaites : sans effet');
  await p.context().close()}
 // 3. Chapitre I : defaite et passage de phase
 {const p=await ouvre('ch1',241);await jouer(p);
  await p.evaluate(()=>__d.fin('lost'));await appui(p);ok(await nb(p)===1,'C1 : pas de pub a la defaite');await finir(p);
  await p.evaluate(()=>__d.fin('won'));await p.waitForTimeout(500);await appui(p);ok(await nb(p)===2,'C1 : pas de pub au changement de phase');await finir(p);
  await p.context().close()}
 // 4. liens d'achat : sur PC seulement
 for(const mob of [false,true]){const nom=mob?'telephone':'PC';
  const h=await ouvre('',0,mob);ok(await h.evaluate(()=>getComputedStyle(document.getElementById('buyBtn')).display==='none')===mob,nom+' : bouton Acheter du Hub');await h.context().close();
  const p=await ouvre('ch2',0,mob);await jouer(p);await p.evaluate(()=>__d.entre());
  for(let i=0;i<40&&await p.evaluate(()=>__d.mode())!=='card';i++)await p.waitForTimeout(500);await p.waitForTimeout(1000);
  const v=await p.evaluate(()=>({go:__d.LB.card.el.go.offsetParent?__d.LB.card.el.go.innerText:'',menu:__d.LB.card.el.menu.innerText}));
  ok(mob?!v.go:/buy|acheter/i.test(v.go),nom+' : ecran de fin, bouton Acheter ('+v.go+')');ok(/tower|tour/i.test(v.menu),nom+' : ecran de fin, retour absent');
  await p.context().close()}
 await b.close();
 for(const f of ['ch1/test.html','ch2/test.html'])fs.rmSync(path.join(S,f),{force:true});
 console.log('errs',JSON.stringify(errs));process.exit(errs.length?1:0);
})().catch(e=>{console.log(e);process.exit(1)});
