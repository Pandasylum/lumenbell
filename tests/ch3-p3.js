// Test de la phase III du Chapitre III (le Bois-Sourd : la souche, puis le cerf de bois) : un bot joue les trois difficultés sur site/ch3/index.html.
// Usage : node tests/ch3-p3.js [easy|normal|hard|all] [--part1|--part2] [--shots dossier]  (défaut : all). Sortie attendue : errs [], la partie 2 atteinte puis « ko » (chute du cerf, carte de fin de phase) pour chaque difficulté.
// Le temps est simulé (horloge.js), le canvas presque pas peint (leger.js). La phase III s'ouvre par la frise (clé lb-ch3-unl posée à 3). Le bot lit l'état exposé par window.__lbTest.c3 (posé avant le chargement).
const path=require('path');const launch=require('./launch'),leger=require('./leger'),{horloge,avance,attends}=require('./horloge');
const args=process.argv.slice(2),P2ONLY=args.includes('--part2')&&args.splice(args.indexOf('--part2'),1),PART1=args.includes('--part1')&&args.splice(args.indexOf('--part1'),1),si=args.indexOf('--shots'),shots=si>=0?args.splice(si,2)[1]:null;
const which=args[0]||'all',list=which==='all'?['easy','normal','hard']:[which];
(async()=>{const b=await launch();const errs=[];
for(const dk of list){
  const ctx=await b.newContext({viewport:{width:640,height:440}});await horloge(ctx);if(!shots)await leger(ctx,{calques:false});const pg=await ctx.newPage();
  pg.on('pageerror',e=>errs.push(dk+' : '+e.message));pg.on('console',m=>{if(m.type()==='error')errs.push(dk+' : console '+m.text())});
  await pg.addInitScript(()=>{window.__lbTest={skip:6};try{localStorage.setItem('lb-ch3-unl','3')}catch(e){}});
  await pg.goto('file://'+path.resolve(__dirname,'../site/ch3/index.html'));await avance(pg,800);
  await pg.click('#menu [data-diff='+dk+']');await pg.click('#mphP [data-ph="1"]');await avance(pg,36000);
  await pg.$eval('#phases [data-ph="3"]',e=>e.click());await attends(pg,'#go');await require('./lis').bouton(pg,ms=>avance(pg,ms));
  const card=await pg.evaluate(()=>({mode:window.__lbTest.c3.S().mode,ph:window.__lbTest.c3.S().ph,hp:window.__lbTest.c3.S().bossHp,eye:document.getElementById('ovEye').textContent}));
  await pg.click('#go');await require('./lis').combat(pg,ms=>avance(pg,ms));await avance(pg,300);   // le texte, puis la scène d'entrée, vue en entier la première fois
  if(P2ONLY)await pg.evaluate(()=>{const S=window.__lbTest.c3.S();S.part=2;S.wd={crown:1,armR:1};S.sps=[]});   // essai de la seule partie 2
  await pg.evaluate(()=>{const T=window.__lbTest.c3,W={easy:.67,normal:.33,hard:.2};let st='idle',since=0,last=null,until=0;
    window.__log=[];let hp0=null;window.__bot=setInterval(()=>{const S=T.S(),gt=T.gt();for(const t of S.th)if((t.res==='miss'||t.res==='bad')&&!t.lg){t.lg=1;window.__log.push([t.sp,t.g,+(t.ti-t.st).toFixed(2),t.res,+(gt-t.ti).toFixed(2)])}if(hp0!=null&&S.hp<hp0)window.__log.push(['hp',+gt.toFixed(2),S.hp,(S.sps||[]).map(x=>x.nm+'@'+(gt-x.st).toFixed(2)).join(),S.th.filter(t=>!t.res||gt-(t.okT||t.mT||0)<.3).map(t=>t.g+(t.ti-t.st).toFixed(2)+(t.res||'')).join()]);hp0=S.hp;if(S.mode!=='play')return;const act=W[S.dk];
      const open=S.th.filter(t=>!t.res);
      const start=t=>t.g==='tap'?t.ti-act*.5:t.g==='pass'?t.ti-t.w-.05:(t.vtx?t.hs+.05:t.ti-(S.dk==='hard'?.32:.6));
      const nx=open.slice().sort((a,c)=>start(a)-start(c))[0];
      if(st==='tap'&&gt-since>.08){T.up();st='idle';return}
      if(st==='hold'&&gt>=until){T.up();st='idle';return}
      if(st!=='idle'||!nx||nx===last)return;
      if(gt<start(nx))return;
      if(nx.g==='tap'){T.down();st='tap';since=gt;last=nx}
      else{T.down();st='hold';since=gt;last=nx;until=nx.g==='pass'?(()=>{const r=open.find(t=>t.g==='rel'&&t.ser===nx.ser&&t.ti>nx.ti&&t.ti-nx.ti<1);return r?r.ti-.005:nx.ti+.03})():nx.ti-.005}},8)});
  let res='',part2=0,seen={},n=0;
  for(let i=0;i<900&&!res;i++){await avance(pg,1000);const o=await pg.evaluate(()=>{const S=window.__lbTest.c3.S();return{m:S.mode,p:S.part,r:S.rageN,hp:S.bossHp,sps:(S.sps||[]).map(s=>s.nm).join()}});
    if(o.p===2)part2=1;if(o.m==='ko'||o.m==='dead')res=o.m;if(PART1&&o.p===2)res='part1';   // --part1 : s'arrête à l'entrée de la partie 2 (CI : P3 Difficile en deux jobs)
    if(shots){const k=o.m+'-'+o.p+'-'+o.sps.split(',')[0];if(!seen[k]&&o.sps){seen[k]=1;await pg.locator('#c').screenshot({path:path.join(shots,dk+'-'+(n++)+'-'+k.replace(/[^\w-]/g,'_')+'.png')})}}}
  await avance(pg,4000);
  const o=await pg.evaluate(()=>{const S=window.__lbTest.c3.S();return{mode:S.mode,ph:S.ph,part:S.part,hp:S.hp,boss:S.bossHp,rageN:S.rageN,wd:S.wd,card:document.getElementById('ovEye').textContent}});
  console.log('misses',JSON.stringify(await pg.evaluate(()=>window.__log)));console.log(dk,res||'timeout','part2:'+part2,JSON.stringify(card),JSON.stringify(o));if(res!==(PART1?'part1':'ko'))errs.push(dk+' : le bot ne gagne pas ('+(res||'timeout')+')');await ctx.close()}
/* battu au cerf (partie 2), il reprend à la partie 1 */
  {const ctx=await b.newContext();await horloge(ctx,30);const pg=await ctx.newPage();await pg.addInitScript(()=>{window.__lbTest={skip:6}});await pg.goto('file://'+path.resolve(__dirname,'../site/ch3/index.html'));await avance(pg,500);
    const r=await pg.evaluate(()=>{const Z=window.__lbTest.c3;Z.startRun('normal',true);Z.enterPhase(3,{first:true});const S=Z.S();S.part=2;S.mode='dead';Z.retryKey();const N=Z.S();return[N.part,N.bossHp===N.bossMax,N.hp===N.hpMax].join()});
    console.log('reprise après la partie 2',r);if(r!=='1,true,true')errs.push('reprise : '+r);await ctx.close()}
console.log('errs',errs);await b.close();process.exit(errs.length?1:0)})();
