// Chapitre V, phase I (l'Argenté), en temps simulé : node tests/ch5-p1.js [easy|normal|hard ...]   Sortie attendue : errs []   (la phase II passe par ici : ch5-p2.js)
// Par difficulté : 1. un joueur qui réussit tout et frappe à chaque ouverture va de la première attaque à la carte de fin sans perdre un PV (rages, ultime, scène de fin) ;
// 2. un joueur qui ne touche à rien perd un PV par coup, jusqu'à la défaite ; 3. un joueur qui rate un coup sur sept finit aussi (sorts qui n'ouvrent rien, rages et ultime rejoués) ;
// 4. un joueur qui bloque tout sans jamais frapper n'enlève aucun PV et n'en perd aucun (ouvertures qui se referment).
const path=require('path'),launch=require('./launch'),leger=require('./leger'),{horloge}=require('./horloge');
const D=process.argv.slice(2).length?process.argv.slice(2):['easy','normal','hard'],errs=[],PH=global.PHASE_C5||1;
const ROBOT=async o=>{const Z=window.__lbTest.chap,P=Z.phase(o.ph),J={coups:0,contres:0,vus:new Set(),bond:0};let tenu=null,n=0,vus=new Set(),pv=Z.S().bossHp,av=null,tav=0;
  for(let i=0;i<o.max*30;i++){const S=Z.S(),gt=Z.gt(),T=P.T;if(S.mode!=='play')break;if(o.soigne&&S.hp<S.hpMax)S.hp=S.hpMax;if(S.bossHp<pv){J.contres++;pv=S.bossHp}
    if(T){T.ids.forEach(k=>J.vus.add(k));
      /* rien ne saute : d'une image à l'autre, son corps ne se déplace jamais d'un bond (sauf quand le contre le repousse) ; le géant fait de plus grands pas que le vieil homme ; o.pas vaut pour .06 s, une image simulée peut en durer un peu plus */
      const te=P.temps(),x=T.p.f(te).x;if(av!=null&&T.perce==null&&Math.abs(x-av)>o.pas*Math.max(1,(te-tav)/.06))J.bond=Math.max(J.bond,Math.round(Math.abs(x-av)));av=x;tav=te;
      if(o.joue){const q=T.L.find(q=>!q.res&&q.k!=='rien');
        if(tenu){const v=tenu.vortex?gt>=tenu.b-.06:tenu.k==='tenir'?gt>=tenu.b+.03:gt-S.pressT>.08;if(v||tenu.res==='rate'){Z.relache();tenu=null}}
        else if(P.ouverte()){if(!o.passe&&gt-T.t0>T.C.ouv.op+.15){Z.appuie();Z.relache()}}
        else if(q&&S.pl.s==='ready'&&q.a-gt<=(q.k==='tenir'?.3:.08)){if(!vus.has(q)){vus.add(q);n++;q.laisse=o.rate&&n%o.rate===0}if(!q.laisse){Z.appuie();tenu=q;J.coups++}}}}
    await window.__avance(1000/30)}
  const S=Z.S();return{mode:S.mode,pv:S.hp,perdus:S.hits,boss:S.bossHp,temps:+S.runT.toFixed(1),coups:J.coups,contres:J.contres,parfaits:S.perfects,bond:J.bond,vus:[...J.vus].join(' ')}};
(async()=>{const b=await launch();
  await Promise.all(D.map(async d=>{const ctx=await b.newContext({viewport:{width:915,height:412}});await horloge(ctx,30);await leger(ctx,{calques:false});await ctx.addInitScript(()=>{window.__lbTest={}});const pg=await ctx.newPage();
    pg.on('pageerror',e=>{if(!errs.includes(d+' : '+e.message))errs.push(d+' : '+e.message)});await pg.goto('file://'+path.resolve(__dirname,'../site/ch5/index.html'));await pg.evaluate(()=>window.__avance(500));
    const part=o=>pg.evaluate(async([d,o,src])=>{const Z=window.__lbTest.chap;Z.commence(d,true);if(o.ph>1)Z.entre(o.ph);Z.reessaie();return (0,eval)('('+src+')')(o)},[d,{...o,ph:PH,pas:PH===1?42:60},ROBOT.toString()]);
    const dit=(nom,r,ok)=>{console.log(d,nom,JSON.stringify(r));if(!ok)errs.push(d+' '+nom)};
    if(!await pg.evaluate(()=>!!window.__lbTest.chap))return errs.push(d+' : crochet absent');
    const H=require('./succes')(pg,d,errs);
    /* leçon (Percer) : Facile et Normal, la première ouverture attend l'appui, la phrase et le bouton qui bat le disent ; percée une fois, tout est noté. Difficile : elle se referme */
    const L=await part({joue:1,passe:1,max:40}),o=await pg.evaluate(async()=>{const Z=window.__lbTest.chap,P=Z.phase(1),bat=()=>document.getElementById('ward').classList.contains('hint'),o=[P.ouverte(),!!document.querySelector('.lbcons'),bat()];if(P.ouverte()){Z.appuie();Z.relache();await window.__avance(200)}return o.concat(Z.LB.lecon.faite(),Z.LB.tuto.seen().includes('pierce'),bat()).join(' ')});
    if(PH===1&&d!=='hard')dit('leçon',{...L,o},L.perdus===0&&L.contres===0&&o==='true true true true true false');
    await leger.rare(pg);   /* après la leçon : le bouton qui bat se met à jour avec le dessin */
    await H.raz();let r=await part({joue:1,max:260});dit('sans faute',r,r.mode==='ko'&&r.perdus===0&&r.bond===0&&/rage1/.test(r.vus)&&/ultime/.test(r.vus)&&(d!=='hard'||/rage2/.test(r.vus)));
    await H.voir('sans faute',['5-percer'],['5-ferme','5-cendrillon'],PH===1?['5-vieux','5-baton','5-main']:['5-goliath','5-marche']);
    if(r.mode==='ko'){await pg.evaluate(()=>window.__avance(36000));if(await pg.evaluate(()=>window.__lbTest.chap.S().mode)!=='card')errs.push(d+' : pas de carte de fin')}
    r=await part({max:120});dit('sans jouer',r,r.mode==='dead'&&r.pv===0);
    await H.raz();r=await part({joue:1,soigne:1,rate:7,max:420});dit('un coup sur sept raté',r,r.mode==='ko'&&r.perdus>0&&r.bond===0);await H.voir('un coup sur sept raté',['5-percer'],PH===1?[]:['5-goliath']);
    await H.raz();r=await part({joue:1,passe:1,max:40});dit('ne frappe jamais',r,r.mode==='play'&&r.perdus===0&&r.contres===0&&r.bond===0);await H.voir('ne frappe jamais',['5-ferme'],['5-percer']);
    /* un seul sort, laissé passer, puis la phase déclarée gagnée : seul le succès de ce sort est perdu */
    const seul=async id=>{await H.raz();await pg.evaluate(async([id,ph])=>{const Z=window.__lbTest.chap;Z.entre(ph);Z.reessaie();Z.S().jeu.force=[id];for(let i=0;i<450&&!Z.S().hits;i++)await window.__avance(1000/30);Z.LB.feats.won(5,ph,{})},[id,PH])};
    if(PH===1){await seul('vague');await H.voir('vague de cendre reçue',['5-cendrillon'],['5-vieux'],['5-baton']);await seul('baton');await H.voir('coup de bâton reçu',['5-deux'],['5-baton','5-cendrillon'],['5-vieux'])}
    else{await seul('ras');await H.voir('saut raté',[],['5-marche','5-goliath'])}
    await ctx.close()}));
  await b.close();console.log('errs',JSON.stringify(errs));process.exit(errs.length?1:0)})();
