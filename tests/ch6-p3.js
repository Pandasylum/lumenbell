// Chapitre VI, phase III (Nocthrys : en selle, à terre, le Monstre), en temps simulé : node tests/ch6-p3.js [easy|normal|hard ...]   Sortie attendue : errs []
// Par difficulté : 1. un joueur qui réussit tout traverse les trois parties jusqu'à la carte de fin sans perdre un PV (rages dues, ultime, deux passages, PV de chaque partie) ; 2. un joueur qui ne touche à rien perd ;
// 3. un joueur qui rate un geste sur onze finit aussi (PV remis) ; 4. un joueur qui martèle sans regarder perd ; 5. chaque sort joué seul, dans sa partie : réussi il coûte au boss, raté il coûte un PV et se termine.
const path=require('path'),launch=require('./launch'),leger=require('./leger'),{horloge}=require('./horloge');
const D=process.argv.slice(2).length?process.argv.slice(2):['easy','normal','hard'],errs=[];
const ROBOT=async o=>{const Z=window.__lbTest.chap,J={n:0,ids:new Set(),court:9,parts:{},rages:0};let ten=null,at=0,mp=-9,vus=new Set(),rates=new Set(),der=-9;
  for(let i=0;i<o.max*30;i++){const S=Z.S(),F=S.f,gt=Z.gt();if(!F)break;if(S.mode!=='play'){if(S.mode==='ko'&&(!o.seul)&&S.part<2){await window.__avance(100);continue}break}const t=gt-F.t0;J.ids.add(F.id);if(!J.parts[S.part])J.parts[S.part]=S.bossMax;if(o.soigne&&S.hp<S.hpMax)S.hp=S.hpMax;
    if(o.seul&&F.id!==o.seul)break;if(o.seul&&F.p.id==='repos')break;
    if(o.fou){if(i%5===0){Z.appuie();Z.relache()}}
    else if(ten){if(ten.res||ten.k!=='tenir'&&gt-at>.09||ten.k==='tenir'&&ten.rel&&t>=ten.t-.12){Z.relache();ten=null}}
    else if(o.joue&&F.p&&F.p.id!=='repos'&&!F.k){const g=F.G.find(g=>!g.res&&!(g.k==='ouv'&&!g.ouvert));
      if(g){if(!vus.has(g)){vus.add(g);J.n++;/* il se fait toucher au moins une fois dans chaque partie : sinon, selon le tirage des sorts, il gagne pour de bon un succès « sans être touché » */const q=S.part||0;J.recu=J.recu||{};if(J.recu[q]==null)J.recu[q]=S.hits;
        if(o.rate&&(J.n%o.rate===0||S.hits===J.recu[q]&&g.k!=='ouv'))rates.add(g)}
        if(!rates.has(g)){if(g.k==='mart'){if(t>=g.from&&gt-mp>.2){mp=gt;Z.appuie();Z.relache()}}
          else if(S.pl.s==='ready'&&((g.k==='tap'||g.k==='saut')&&g.t-t<.1||g.k==='tenir'&&g.a-t<.1||g.k==='ouv'&&t>g.from+.25)){if(g.k!=='ouv'){J.court=Math.min(J.court,gt-der);der=gt}Z.appuie();ten=g;at=gt}}}}
    await window.__avance(1000/30)}
  const S=Z.S();return{mode:S.mode,pv:S.hp,perdus:S.hits,boss:S.bossHp,temps:+S.runT.toFixed(1),gestes:J.n,court:+J.court.toFixed(2),ids:[...J.ids].filter(Boolean).join(' '),bl:S.f.bl,part:S.part,parts:Object.values(J.parts).join(' ')}};
(async()=>{const b=await launch();
  await Promise.all(D.map(async d=>{const ctx=await b.newContext({viewport:{width:915,height:412}});await horloge(ctx,30);await leger(ctx);await ctx.addInitScript(()=>{window.__lbTest={}});const pg=await ctx.newPage();
    pg.on('pageerror',e=>{if(!errs.includes(d+' : '+e.message))errs.push(d+' : '+e.message+(process.env.PILE?e.stack:''))});await pg.goto('file://'+path.resolve(__dirname,'../site/ch6/index.html'));await pg.evaluate(()=>window.__avance(500));
    if(!await pg.evaluate(()=>!!window.__lbTest.chap))return errs.push(d+' : crochet absent');
    const H=require('./succes')(pg,d,errs);
    /* le dessin coûte presque tout : une image sur trente, assez pour voir une erreur */await pg.evaluate(()=>{const C=window.__lbTest.chap.C6;for(const [o,k] of [[C,'rendre'],[C.scene,'draw']]){const f=o[k];let i=0;o[k]=(...a)=>{if(i++%30===0)f(...a)}}});
    const part=o=>pg.evaluate(async([d,o,src])=>{const Z=window.__lbTest.chap;Z.commence(d,true);Z.entre(3);Z.reessaie();if(o.seul){if(o.part)Z.partie(o.part);await window.__avance(100);const F=Z.S().f;F.grand={rage1:1,rage2:1,rage3:2,ultime:3}[o.seul]||0;F.bl=o.part===1?1:Math.max(0,F.grand-1);if(F.grand===3)Z.S().bossHp=1;Z.lance(o.seul)}return (0,eval)('('+src+')')(o)},[d,o,ROBOT.toString()]);
    const dit=(nom,r,ok)=>{console.log(d,nom,JSON.stringify(r));if(!ok)errs.push(d+' '+nom)};
    const pv={easy:[5,3,5],normal:[8,4,8],hard:[10,5,10]}[d],R=['rage1','rage2','ultime',...(d==='hard'?['rage3']:[])];
    await H.raz();let r=await part({joue:1,max:600});dit('sans faute',r,r.mode==='ko'&&r.perdus===0&&r.part===2&&r.parts===pv.join(' ')&&R.every(k=>r.ids.includes(k))&&r.ids.includes('rage3')===(d==='hard')&&r.court>=.7);await H.voir('sans faute',[],[],['6-dragon','6-peur']);
    if(r.mode==='ko'){await pg.evaluate(()=>window.__avance(26000));if(await pg.evaluate(()=>window.__lbTest.chap.S().mode)!=='card')errs.push(d+' : pas de carte de fin')}
    r=await part({max:120});dit('sans jouer',r,r.mode==='dead'&&r.pv===0&&r.part===0&&r.boss>=pv[0]-1);
    /* battu à n'importe quelle partie, il reprend à la première, sous son nom */
    const rep=await pg.evaluate(async()=>{const Z=window.__lbTest.chap,o=[],nom=()=>document.getElementById('nmB').textContent;for(const p of[0,1,2]){Z.entre(3);Z.reessaie();if(p)Z.partie(p);await window.__avance(100);Z.S().hp=1;Z.reessaie();await window.__avance(100);const S=Z.S();o.push([S.part,S.bossHp,S.hp===S.hpMax,nom()].join('/'))}Z.entre(3);o.push(Z.S().part);return o});
    dit('reprise à la partie 1',rep,rep.slice(0,3).every(x=>x.startsWith('0/'+pv[0]+'/true/')&&/Nocthrys/.test(x))&&rep[3]===0);
    await H.raz();r=await part({joue:1,soigne:1,rate:11,max:900});dit('un geste sur onze raté',r,r.mode==='ko'&&r.part===2&&r.perdus>0);await H.voir('un geste sur onze raté',[],['6-peur']);
    /* les sorts sont tirés au hasard : il meurt après 68 à plus de 108 s selon le tirage (vu aussi sur main à 120 s de limite) */r=await part({fou:1,max:240});dit('martèle sans regarder',r,r.mode==='dead');
    for(const [p,L] of [[0,['morsure','souffle','plaques','reconnait','rage1']],[1,['griffes','tete','boit']],[2,['griffesM','ailes','retenue','coeur','lanterne',...(d==='hard'?['prise']:[]),'rage2','rage3','ultime']]])for(const s of L){
      r=await part({seul:s,part:p,joue:1,max:30});if(r.perdus||r.boss>=(s==='ultime'?1:pv[p]))dit(s+' réussi',r,false);
      r=await part({seul:s,part:p,max:30});if(!r.perdus||r.temps>27)dit(s+' raté',r,false)}
    await ctx.close()}));
  await b.close();console.log('errs',JSON.stringify(errs));process.exit(errs.length?1:0)})();
