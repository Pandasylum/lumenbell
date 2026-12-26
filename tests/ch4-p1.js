// Chapitre IV, phase I (la marche des Frères de givre), en temps simulé : node tests/ch4-p1.js [easy|normal|hard ...]   Sortie attendue : errs []
// Par difficulté : 1. un joueur qui réussit tout va de la carte à la porte sans perdre un PV (leçon, brèches, rage 1, rage 2 en Difficile, ultime) ;
// (max : ordre tiré, trois sorts par combo et pauses des sorts lourds, 180 à 260 s en Difficile)
// 2. un joueur qui ne touche à rien tombe et perd un PV par coup, jusqu'à la défaite ; 3. un joueur qui rate un coup sur onze finit aussi (combos rejoués, chutes, vagues reprises), PV remis.
const path=require('path'),launch=require('./launch'),leger=require('./leger'),{horloge}=require('./horloge');
const D=process.argv.slice(2).length?process.argv.slice(2):['easy','normal','hard'],errs=[];   /* 4-bond : en Normal la leçon a toujours son mur ; en Difficile l'ordre est tiré, le mur peut ne pas venir */
const ROBOT=async o=>{const Z=window.__lbTest.chap,L=Z.LB,J={coups:0,contres:0,etats:new Set(),saute:0,pv0:Z.S().hp,mini:1e9};let tenu=null,rate=0,n=0,vus=new Set(),pv=Z.S().bossHp,av=null;
  for(let i=0;i<o.max*30;i++){const S=Z.S(),F=S.f,gt=Z.gt();if(!F||S.mode!=='play')break;J.etats.add(F.etat);
    if(o.soigne&&S.hp<S.hpMax)S.hp=S.hpMax;if(S.bossHp<pv){J.contres++;pv=S.bossHp}
    /* rien ne saute : hors chute, la terrasse n'avance jamais d'un bond d'une image à l'autre (un pas de l'horloge contient parfois deux images : seuil par image) */
    if(av&&!F.chute&&!av.c&&Math.abs(F.cam-av.x)>24*Math.max(1,Math.round((gt-av.gt)*30)))J.bond=(J.bond||0)+1;av={x:F.cam,gt,c:!!F.chute};
    if(o.joue){if(F.chute)F.gaps.forEach(g=>{g.laisse=false});let c=null;for(const q of F.q)if(!q.res&&(!c||q.th<c.th||q.lecon))c=q;for(const g of F.gaps)if(!g.saute&&g.th-gt<.4&&(!c||g.th<c.th))c=Object.assign(g,{g:'breche'});
      if(tenu){const q=tenu;if(q.lecon?gt-S.pressT>.6:q.g==='lacher'?gt>=q.th-.12:q.g==='tenir'?q.res&&q.res!=='tient':gt-S.pressT>.09){Z.relache();tenu=null}}
      else if(c&&!F.chute&&S.pl.s==='ready'){const d=c.th-gt,av=c.lecon?0:c.g==='lacher'?.75:.12;
        if(c.lecon?Math.abs(F.m[F.m.length-1].b)<.01&&gt>F.m[F.m.length-1].t0+F.m[F.m.length-1].d+.4:d<=av){if(!vus.has(c)){vus.add(c);n++;c.laisse=o.tombe&&c.g==='breche'||o.rate&&n%o.rate===0}if(!c.laisse){Z.appuie();tenu=c;J.coups++}}}}
    await window.__avance(1000/30)}
  const S=Z.S();return{hf:Object.keys(Z.LB.feats.state().got).filter(k=>/^4-/.test(k)).join(' '),mode:S.mode,pv:S.hp,perdus:S.hits,boss:S.bossHp,temps:+S.runT.toFixed(1),coups:J.coups,contres:J.contres,parfaits:S.perfects,bond:J.bond||0,etats:[...J.etats].join(' '),etat:S.f.etat,bl:S.f.br.filter(b=>b.u-S.f.cam<960).map(b=>b.bl).join()}};
(async()=>{const b=await launch();
  await Promise.all(D.map(async d=>{const ctx=await b.newContext({viewport:{width:915,height:412}});await horloge(ctx,30);await leger(ctx,{calques:false});await ctx.addInitScript(()=>{window.__lbTest={}});const pg=await ctx.newPage();
    pg.on('pageerror',e=>{if(!errs.includes(d+' : '+e.message))errs.push(d+' : '+e.message)});await pg.goto('file://'+path.resolve(__dirname,'../site/ch4/index.html'));await pg.evaluate(()=>window.__avance(500));
    const part=o=>pg.evaluate(async([d,o,src])=>{const Z=window.__lbTest.chap;Z.commence(d,true);Z.reessaie();return (0,eval)('('+src+')')(o)},[d,o,ROBOT.toString()]);
    const dit=(nom,r,ok)=>{console.log(d,nom,JSON.stringify(r));if(!ok)errs.push(d+' '+nom)};
    if(!await pg.evaluate(()=>!!window.__lbTest.chap))return errs.push(d+' : crochet absent');
    let r=await part({joue:1,max:260});dit('sans faute',r,r.mode==='ko'&&(d==='easy'||['4-saut','4-freres'].concat(d==='normal'?['4-bond']:[]).every(k=>r.hf.includes(k)))&&r.perdus===0&&r.bond===0&&r.etats.includes('rage1')&&r.etats.includes('ultime')&&/^2(,2)*$/.test(r.bl)&&(d!=='hard'||r.etats.includes('rage2')));
    if(r.mode==='ko'){await pg.evaluate(()=>window.__avance(8000));if(await pg.evaluate(()=>window.__lbTest.chap.S().mode)!=='card')errs.push(d+' : pas de carte de fin')}
    r=await part({max:120});dit('sans jouer',r,r.mode==='dead'&&r.pv===0);
    r=await part({joue:1,soigne:1,rate:11,max:420});dit('un coup sur onze raté',r,r.mode==='ko'&&r.perdus>0&&r.bond===0);
    /* écran Tutoriel : saut, riposte et geste parfait notés pendant le combat (LB.tuto) */
    {const v=await pg.evaluate(()=>localStorage.getItem('lb-tuto')||'');for(const id of ['jump','riposte','parfait'])if(!v.includes(id))errs.push(d+' : geste « '+id+' » non noté '+v)}
    r=await part({joue:1,tombe:1,soigne:1,max:90});dit('tombe dans la brèche',r,r.hf.includes('4-glisse'));
    await ctx.close()}));
  await b.close();console.log('errs',JSON.stringify(errs));process.exit(errs.length?1:0)})();
