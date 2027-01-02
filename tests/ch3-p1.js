// Test de la phase I du Chapitre III (Les Égarés) : un bot joue les trois difficultés sur site/ch3/index.html.
// Usage : node tests/ch3-p1.js [easy|normal|hard|all]  (défaut : all). Sortie attendue : errs [] et « phase terminée » pour chaque difficulté.
// Le temps est simulé (horloge.js), le canvas presque pas peint (leger.js) : 900 s de jeu au plus. Le bot lit l'état exposé par window.__lbTest.c3 (posé avant le chargement) ; aucun accès au code du jeu en dehors de ce crochet.
const path=require('path');const launch=require('./launch'),leger=require('./leger'),{horloge,avance,attends}=require('./horloge');
const which=process.argv[2]||'all',list=which==='all'?['easy','normal','hard']:[which];
(async()=>{const b=await launch();const errs=[];
for(const dk of list){
  const ctx=await b.newContext({viewport:{width:640,height:440}});await horloge(ctx);await leger(ctx,{calques:false});const pg=await ctx.newPage();
  pg.on('pageerror',e=>errs.push(dk+' : '+e.message));
  await pg.addInitScript(()=>{window.__lbTest={skip:6}});
  await pg.goto('file://'+path.resolve(__dirname,'../site/ch3/index.html'));await avance(pg,800);
  await pg.evaluate(()=>window.dispatchEvent(new Event('blur')));await avance(pg,50);   // relâcher avant tout combat (appli quittée au menu) : aucune erreur
  await pg.click('#menu [data-diff='+dk+']');await pg.click('#mphP [data-ph="1"]');await avance(pg,36000);   // intro du chapitre (33 s, 5 plans) puis cinématique d'entrée de P1 (obligatoires la première fois)
  await attends(pg,'#go');await require('./lis').bouton(pg,ms=>avance(pg,ms));await pg.click('#go');await require('./lis').combat(pg,ms=>avance(pg,ms));await avance(pg,300);   // le texte, puis la scène d'entrée, vue en entier la première fois
  /* la leçon (Facile, Normal) : les flammes attendent l'appui ; en Normal, lâchée trop tôt, la boule se défait sans coûter de PV et le sort attend encore (en Facile, la fenêtre du relâcher, 0,67 s, est déjà ouverte quand la boule se forme : il n'y a pas de « trop tôt ») ; pleine, le relâcher le renvoie et la leçon est finie */
  if(dk!=='hard'){
    const L=()=>pg.evaluate(()=>{const T=window.__lbTest.c3,S=T.S(),th=window.__th||(window.__th=S.th.find(t=>t.learn));return th?{res:th.res||null,vx:th.vx!=null,plein:!!th.plein,hp:S.hp,boss:S.bossHp,faite:T.LB.lecon.faite()}:null});
    const jusqua=async(f,n)=>{let o=await L();for(let i=0;i<n&&!(o&&f(o));i++){await avance(pg,100);o=await L()}return o};
    const ok=(c,m,o)=>{if(!c)errs.push(dk+' : leçon : '+m+' '+JSON.stringify(o))};
    let o=await jusqua(()=>true,200);ok(o,'pas de leçon à la première série',o);
    if(o){await avance(pg,3000);const a=await L();ok(!a.res&&a.hp===o.hp&&!a.faite,'le sort n\'attend pas l\'appui',a);
      let b;if(dk==='normal'){await pg.evaluate(()=>window.__lbTest.c3.down());b=await jusqua(x=>x.vx,30);ok(b.vx&&!b.plein,'la boule ne se forme pas',b);
      await pg.evaluate(()=>window.__lbTest.c3.up());await avance(pg,1500);b=await L();ok(!b.res&&!b.vx&&!b.plein&&b.hp===o.hp&&!b.faite,'lâchée trop tôt, elle ne reprend pas sans perte',b)}
      await pg.evaluate(()=>window.__lbTest.c3.down());b=await jusqua(x=>x.plein,100);ok(b.plein&&!b.res,'la boule ne se remplit pas',b);
      await pg.evaluate(()=>window.__lbTest.c3.up());await avance(pg,4000);b=await L();ok(b.res==='ok'&&b.hp===o.hp&&b.boss<o.boss&&b.faite,'boule pleine lâchée : pas de renvoi ou leçon pas finie',b)}}
  await pg.evaluate(()=>{const T=window.__lbTest.c3,W={easy:.67,normal:.33,hard:.2};let st='idle',since=0,last=null;
    window.__bot=setInterval(()=>{const S=T.S(),gt=T.gt();if(S.mode!=='play')return;const act=W[S.dk];
      const nx=S.th.filter(t=>!t.res&&t.g!=='rose').sort((a,c)=>a.ti-c.ti)[0];
      if(st==='tap'&&gt-since>.08){T.up();st='idle';return}
      if(st==='hold'&&nx&&nx.g==='rel'&&(nx.learn?nx.plein:gt>=nx.ti-.005)){T.up();st='idle';return}
      if(st!=='idle'||!nx||nx===last)return;
      if(nx.g==='tap'&&nx.ti-gt<=act*.5){T.down();st='tap';since=gt;last=nx}
      else if(nx.g==='rel'&&(nx.learn||(nx.hs!=null?gt>=nx.hs:nx.ti-gt<=.6))){T.down();st='hold';since=gt;last=nx}},16)});
  let res='';
  for(let i=0;i<450&&!res;i++){await avance(pg,1000);const m=await pg.evaluate(()=>window.__lbTest.c3.S().mode);if(m==='ko'||m==='dead')res=m}
  await avance(pg,11000);   // cinématique de fin, puis la carte
  const o=await pg.evaluate(()=>{const S=window.__lbTest.c3.S();return{mode:S.mode,hp:S.hp,boss:S.bossHp,perfects:S.perfects,card:document.getElementById('ovEye').textContent}});
  console.log(dk,res||'timeout',JSON.stringify(o));if(res!=='ko')errs.push(dk+' : le bot ne gagne pas ('+(res||'timeout')+')');await ctx.close()}
console.log('errs',errs);await b.close();process.exit(errs.length?1:0)})();
