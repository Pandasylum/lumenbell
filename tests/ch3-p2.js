// Test de la phase II du Chapitre III (La Ramure, le chef sur l'agglomérat) : un bot joue les trois difficultés sur site/ch3/index.html.
// Usage : node tests/ch3-p2.js [easy|normal|hard|all]  (défaut : all). Sortie attendue : errs [] et « ko » pour chaque difficulté (chute de l'agglomérat, carte de fin de phase).
// Le temps est simulé (page.clock). La phase II s'ouvre par la frise (clé lb-ch3-unl posée à 2). Le bot lit l'état exposé par window.__lbTest.c3 (posé avant le chargement).
const path=require('path');const launch=require('./launch');
const which=process.argv[2]||'all',list=which==='all'?['easy','normal','hard']:[which];
(async()=>{const b=await launch();const errs=[];
for(const dk of list){
  const pg=await (await b.newContext({viewport:{width:1100,height:760}})).newPage();
  pg.on('pageerror',e=>errs.push(dk+' : '+e.message));pg.on('console',m=>{if(m.type()==='error')errs.push(dk+' : console '+m.text())});
  await pg.clock.install({time:0});
  await pg.addInitScript(()=>{window.__lbTest={skip:6};try{localStorage.setItem('lb-ch3-unl','2')}catch(e){}});
  await pg.goto('file://'+path.resolve(__dirname,'../site/ch3/index.html'));await pg.clock.runFor(800);
  await pg.click('#menu [data-diff='+dk+']');await pg.clock.runFor(36000);   // intro du chapitre, puis l'entrée de la phase I
  await pg.click('#phases [data-ph="2"]');await pg.clock.runFor(14500);      // frise : phase II, cinématique d'entrée (arrivée du chef, fusion) obligatoire la première fois
  const card=await pg.evaluate(()=>({mode:window.__lbTest.c3.S().mode,ph:window.__lbTest.c3.S().ph,eye:document.getElementById('ovEye').textContent}));
  await pg.click('#go');await pg.clock.runFor(300);
  await pg.evaluate(()=>{const T=window.__lbTest.c3,W={easy:.67,normal:.33,hard:.2};let st='idle',since=0,last=null,until=0;
    window.__bot=setInterval(()=>{const S=T.S(),gt=T.gt();if(S.mode!=='play')return;const act=W[S.dk];
      const open=S.th.filter(t=>!t.res&&t.g!=='rose');
      const start=t=>t.g==='tap'?t.ti-act*.5:t.g==='pass'?t.ti-t.w-.05:t.ti-(S.dk==='hard'?.32:.6);
      const nx=open.slice().sort((a,c)=>start(a)-start(c))[0];
      if(st==='tap'&&gt-since>.08){T.up();st='idle';return}
      if(st==='hold'&&gt>=until){T.up();st='idle';return}
      if(st!=='idle'||!nx||nx===last)return;
      if(gt<start(nx))return;
      if(nx.g==='tap'){T.down();st='tap';since=gt;last=nx}
      else{T.down();st='hold';since=gt;last=nx;until=nx.g==='pass'?nx.ti+.03:nx.ti-.005}},16)});
  let res='';
  for(let i=0;i<500&&!res;i++){await pg.clock.runFor(1000);const m=await pg.evaluate(()=>window.__lbTest.c3.S().mode);if(m==='ko'||m==='dead')res=m}
  await pg.clock.runFor(12000);   // chute (grande foudre, la masse se déchire), puis la carte
  const o=await pg.evaluate(()=>{const S=window.__lbTest.c3.S();return{mode:S.mode,ph:S.ph,hp:S.hp,boss:S.bossHp,rageN:S.rageN,card:document.getElementById('ovEye').textContent}});
  console.log(dk,res||'timeout',JSON.stringify(card),JSON.stringify(o));await pg.close()}
console.log('errs',errs);await b.close();process.exit(errs.length?1:0)})();
