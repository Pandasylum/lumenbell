// Chapitre VI, phase II (le Roi Spectral), en temps simulé : node tests/ch6-p2.js [easy|normal|hard ...]   Sortie attendue : errs []
// Par difficulté : 1. un joueur qui réussit tout va de l'entrée à la carte de fin sans perdre un PV : les deux parties, le passage où l'armure s'ouvre, les rages dues, l'ultime ; 2. un joueur qui ne touche à rien perd ;
// 3. un joueur qui rate un geste sur sept finit aussi (PV remis) ; 4. un joueur qui martèle sans regarder perd ; 5. chaque sort joué seul : réussi il coûte au Roi, raté il coûte un PV et se termine.
const path=require('path'),launch=require('./launch'),leger=require('./leger'),{horloge}=require('./horloge'),ROBOT=require('./ch6-robot');
const D=process.argv.slice(2).length?process.argv.slice(2):['easy','normal','hard'],errs=[];
(async()=>{const b=await launch();
  await Promise.all(D.map(async d=>{const ctx=await b.newContext({viewport:{width:915,height:412}});await horloge(ctx,30);await leger(ctx);await ctx.addInitScript(()=>{window.__lbTest={}});const pg=await ctx.newPage();
    pg.on('pageerror',e=>{if(!errs.includes(d+' : '+e.message))errs.push(d+' : '+e.message+(process.env.PILE?e.stack:''))});await pg.goto('file://'+path.resolve(__dirname,'../site/ch6/index.html'));await pg.evaluate(()=>window.__avance(500));
    if(!await pg.evaluate(()=>!!window.__lbTest.chap))return errs.push(d+' : crochet absent');
    const H=require('./succes')(pg,d,errs);
    /* le dessin coûte presque tout : une image sur trente, assez pour voir une erreur */await pg.evaluate(()=>{const C=window.__lbTest.chap.C6;for(const [o,k] of [[C,'rendre'],[C.scene,'draw']]){const f=o[k];let i=0;o[k]=(...a)=>{if(i++%30===0)f(...a)}}});
    const part=o=>pg.evaluate(async([d,o,src])=>{const Z=window.__lbTest.chap;Z.commence(d,true);Z.entre(2);Z.reessaie();if(o.partie)Z.partie(o.partie);if(o.seul){await window.__avance(100);const F=Z.S().f;F.grand={rage1:1,rage1B:2,rage2:1,rage2B:2,ultime:3}[o.seul]||0;if(F.grand===3)Z.S().bossHp=1;Z.lance(o.seul)}return (0,eval)('('+src+')')(o)},[d,o,ROBOT.toString()]);
    const dit=(nom,r,ok)=>{console.log(d,nom,JSON.stringify(r));if(!ok)errs.push(d+' '+nom)};
    const dur=d==='hard',pv={easy:6,normal:10,hard:12}[d];
    // d'une partie à l'autre : la première se termine sur « couture », la scène passe, la seconde commence, jauge pleine
    const deux=async o=>{const A=await part(o);if(A.mode!=='ko')return[A];const ent=await pg.evaluate(async()=>{const Z=window.__lbTest.chap;for(let i=0;i<40&&Z.S().mode!=='play';i++)await window.__avance(500);const S=Z.S();return[S.mode,S.part,S.bossHp].join(' ')});if(ent!=='play 1 '+pv)errs.push(d+' passage : '+ent);return[A,await pg.evaluate(async([o,src])=>(0,eval)('('+src+')')(o),[o,ROBOT.toString()])]};
    await H.raz();let [A,B]=await deux({joue:1,max:320});
    dit('sans faute, armure close',A,A.mode==='ko'&&A.perdus===0&&A.ids.includes('rage1')&&A.ids.includes('rage1B')===dur&&/couture$/.test(A.der)&&A.court>=.5);
    dit('sans faute, armure ouverte',B,!!B&&B.mode==='ko'&&B.perdus===0&&['rage2','ultime'].every(k=>B.ids.includes(k))&&B.ids.includes('rage2B')===dur&&B.bl===2&&B.court>=.5);
    await H.voir('sans faute',[],['6-soleil'],['6-nu','6-echec','6-silence']);
    if(B&&B.mode==='ko'){await pg.evaluate(()=>window.__avance(27000));if(await pg.evaluate(()=>window.__lbTest.chap.S().mode)!=='card')errs.push(d+' : pas de carte de fin')}
    let r=await part({max:120});dit('sans jouer',r,r.mode==='dead'&&r.pv===0&&r.boss>=pv-1);
    await H.raz();[A,B]=await deux({joue:1,soigne:1,rate:7,max:600});dit('un geste sur sept raté',B||A,!!B&&B.mode==='ko'&&B.perdus>0);await H.voir('un geste sur sept raté',[],['6-echec']);
    r=await part({fou:1,max:120});dit('martèle sans regarder',r,r.mode==='dead');
    for(const [s,p] of [['anneau',0],['traverse',0],['couture',0],...(dur?[['rappel',0],['rage1B',0],['rage2B',1]]:[]),['rage1',0],['pierres',1],['bras',1],['oeil',1],['rayon',1],['rage2',1],['ultime',1]]){
      r=await part({seul:s,partie:p,joue:1,max:30});if(r.perdus||r.boss>=(s==='ultime'?1:pv))dit(s+' réussi',r,false);
      r=await part({seul:s,partie:p,max:30});if(!r.perdus||r.temps>27)dit(s+' raté',r,false)}
    await ctx.close()}));
  await b.close();console.log('errs',JSON.stringify(errs));process.exit(errs.length?1:0)})();
