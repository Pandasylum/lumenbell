// Chapitre VI, phase I (le Doyen devant la porte), en temps simulé : node tests/ch6-p1.js [easy|normal|hard ...]   Sortie attendue : errs []
// Par difficulté : 1. un joueur qui réussit tout va de la carte à la fin sans perdre un PV (rages dues, ultime, scène de fin, carte) ; 2. un joueur qui ne touche à rien : chaque sort lui coûte un PV, jusqu'à la défaite,
// et le silence, lui, se gagne sans rien faire ; 3. un joueur qui rate un geste sur sept finit aussi (PV remis) ; 4. un joueur qui martèle sans regarder perd ; 5. chaque sort joué seul : réussi il coûte au Doyen, raté il coûte un PV et se termine.
const path=require('path'),launch=require('./launch'),leger=require('./leger'),{horloge}=require('./horloge');
const D=process.argv.slice(2).length?process.argv.slice(2):['easy','normal','hard'],errs=[];
const ROBOT=async o=>{const Z=window.__lbTest.chap,J={n:0,durs:0,ids:new Set(),court:9};let ten=null,at=0,mp=-9,vus=new Set(),rates=new Set(),der=-9;
  for(let i=0;i<o.max*30;i++){const S=Z.S(),F=S.f,gt=Z.gt();if(!F||S.mode!=='play')break;const t=gt-F.t0;J.ids.add(F.id);if(o.soigne&&S.hp<S.hpMax)S.hp=S.hpMax;
    if(o.seul&&F.id!==o.seul)break;if(o.seul&&F.p.id==='repos')break;
    if(o.fou){if(i%5===0){Z.appuie();Z.relache()}}
    else if(ten){if(ten.res||ten.k!=='tenir'&&gt-at>.09||ten.k==='tenir'&&ten.rel&&t>=ten.t-.12){Z.relache();ten=null}}
    else if(o.joue&&F.p&&F.p.id!=='repos'&&!F.k){const g=F.G.find(g=>!g.res&&!(g.k==='ouv'&&!g.ouvert));
      if(g){if(!vus.has(g)){vus.add(g);J.n++;if(o.rate&&/tap|saut|tenir/.test(g.k)&&++J.durs%o.rate===0)rates.add(g)}/* seulement un geste qui coûte un PV */
        if(!rates.has(g)){if(g.k==='mart'){if(t>=g.from&&gt-mp>.2){mp=gt;Z.appuie();Z.relache()}}
          else if(S.pl.s==='ready'&&((g.k==='tap'||g.k==='saut')&&g.t-t<.1||g.k==='tenir'&&g.a-t<.1||g.k==='ouv'&&t>g.from+.25)){if(g.k!=='ouv'){J.court=Math.min(J.court,gt-der);der=gt}Z.appuie();ten=g;at=gt}}}}
    await window.__avance(1000/30)}
  const S=Z.S();return{mode:S.mode,pv:S.hp,perdus:S.hits,boss:S.bossHp,temps:+S.runT.toFixed(1),gestes:J.n,court:+J.court.toFixed(2),ids:[...J.ids].filter(Boolean).join(' '),bl:S.f.bl,rages:S.rageN}};
(async()=>{const b=await launch();
  await Promise.all(D.map(async d=>{const ctx=await b.newContext({viewport:{width:915,height:412}});await horloge(ctx,30);await leger(ctx);await ctx.addInitScript(()=>{window.__lbTest={}});const pg=await ctx.newPage();
    pg.on('pageerror',e=>{if(!errs.includes(d+' : '+e.message))errs.push(d+' : '+e.message+(process.env.PILE?e.stack:''))});await pg.goto('file://'+path.resolve(__dirname,'../site/ch6/index.html'));await pg.evaluate(()=>window.__avance(500));
    if(!await pg.evaluate(()=>!!window.__lbTest.chap))return errs.push(d+' : crochet absent');
    /* le dessin coûte presque tout : une image sur trente, assez pour voir une erreur */await pg.evaluate(()=>{const C=window.__lbTest.chap.C6;for(const [o,k] of [[C,'rendre'],[C.scene,'draw']]){const f=o[k];let i=0;o[k]=(...a)=>{if(i++%30===0)f(...a)}}});
    const part=o=>pg.evaluate(async([d,o,src])=>{const Z=window.__lbTest.chap;Z.commence(d,true);Z.reessaie();if(o.seul){await window.__avance(100);const F=Z.S().f;F.grand={rage1:1,rage2:2,ultime:3}[o.seul]||0;F.bl=Math.max(0,F.grand-1);if(F.grand===3)Z.S().bossHp=1;Z.lance(o.seul)}return (0,eval)('('+src+')')(o)},[d,o,ROBOT.toString()]);
    const dit=(nom,r,ok)=>{console.log(d,nom,JSON.stringify(r));if(!ok)errs.push(d+' '+nom)};
    const rages=d==='hard'?2:1,pv={easy:8,normal:10,hard:14}[d];
    let r=await part({joue:1,max:320});dit('sans faute',r,r.mode==='ko'&&r.perdus===0&&r.rages===rages&&['rage1','ultime'].every(k=>r.ids.includes(k))&&r.ids.includes('rage2')===(d==='hard')&&r.bl===rages&&r.court>=.7);
    if(r.mode==='ko'){await pg.evaluate(()=>window.__avance(16000));if(await pg.evaluate(()=>window.__lbTest.chap.S().mode)!=='card')errs.push(d+' : pas de carte de fin')}
    r=await part({max:120});dit('sans jouer',r,r.mode==='dead'&&r.pv===0&&r.boss>=pv-1);
    r=await part({joue:1,soigne:1,rate:7,max:600});dit('un geste sur sept raté',r,r.mode==='ko'&&r.perdus>0);
    r=await part({fou:1,max:120});dit('martèle sans regarder',r,r.mode==='dead');
    for(const s of ['encensoir','cle','etole','flammes','flamme','silence',...(d==='hard'?['mesure']:[]),'rage1','rage2','ultime']){
      r=await part({seul:s,joue:1,max:30});if(r.perdus||r.boss>=(s==='ultime'?1:pv))dit(s+' réussi',r,false);
      r=await part({seul:s,max:30});if(s!=='silence'&&!r.perdus||r.temps>27)dit(s+' raté',r,false)}
    await ctx.close()}));
  await b.close();console.log('errs',JSON.stringify(errs));process.exit(errs.length?1:0)})();
