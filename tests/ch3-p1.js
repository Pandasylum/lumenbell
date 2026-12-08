// Test de la phase I du Chapitre III (Les Égarés) : un bot joue les trois difficultés sur site/ch3/index.html.
// Usage : node tests/ch3-p1.js [easy|normal|hard|all]  (défaut : all). Sortie attendue : errs [] et « phase terminée » pour chaque difficulté.
// Le temps est simulé (page.clock) : 900 s de jeu au plus. Le bot lit l'état exposé par window.__lbTest.c3 (posé avant le chargement) ; aucun accès au code du jeu en dehors de ce crochet.
const path=require('path');const launch=require('./launch');
const which=process.argv[2]||'all',list=which==='all'?['easy','normal','hard']:[which];
(async()=>{const b=await launch();const errs=[];
for(const dk of list){
  const pg=await (await b.newContext({viewport:{width:1100,height:760}})).newPage();
  pg.on('pageerror',e=>errs.push(dk+' : '+e.message));
  await pg.clock.install({time:0});
  await pg.addInitScript(()=>{window.__lbTest={skip:6}});
  await pg.goto('file://'+path.resolve(__dirname,'../site/ch3/index.html'));await pg.clock.runFor(800);
  await pg.click('#menu [data-diff='+dk+']');await pg.clock.runFor(36000);   // intro du chapitre (33 s, 5 plans) puis cinématique d'entrée de P1 (obligatoires la première fois)
  await pg.clock.runFor(11000);
  await pg.click('#go');await pg.clock.runFor(300);
  await pg.evaluate(()=>{const T=window.__lbTest.c3,W={easy:.67,normal:.33,hard:.2};let st='idle',since=0,last=null;
    window.__bot=setInterval(()=>{const S=T.S(),gt=T.gt();if(S.mode!=='play')return;const act=W[S.dk];
      const nx=S.th.filter(t=>!t.res&&t.g!=='rose').sort((a,c)=>a.ti-c.ti)[0];
      if(st==='tap'&&gt-since>.08){T.up();st='idle';return}
      if(st==='hold'&&nx&&nx.g==='rel'&&gt>=nx.ti-.005){T.up();st='idle';return}
      if(st!=='idle'||!nx||nx===last)return;
      if(nx.g==='tap'&&nx.ti-gt<=act*.5){T.down();st='tap';since=gt;last=nx}
      else if(nx.g==='rel'&&(nx.learn||nx.ti-gt<=.6)){T.down();st='hold';since=gt;last=nx}},16)});
  let res='';
  for(let i=0;i<450&&!res;i++){await pg.clock.runFor(1000);const m=await pg.evaluate(()=>window.__lbTest.c3.S().mode);if(m==='ko'||m==='dead')res=m}
  await pg.clock.runFor(11000);   // cinématique de fin, puis la carte
  const o=await pg.evaluate(()=>{const S=window.__lbTest.c3.S();return{mode:S.mode,hp:S.hp,boss:S.bossHp,perfects:S.perfects,card:document.getElementById('ovEye').textContent}});
  console.log(dk,res||'timeout',JSON.stringify(o));await pg.close()}
console.log('errs',errs);await b.close();process.exit(errs.length?1:0)})();
