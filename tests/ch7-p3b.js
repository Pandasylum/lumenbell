// Chapitre VII, phase III, deuxième partie (l'Umbryn contre le Premier et nous), en temps simulé : node tests/ch7-p3b.js [easy|normal|hard ...]   Sortie attendue : errs []
// Rages, ultime et Difficile attendent leur lot. Par difficulté : 1. un joueur qui réussit tout vide sa jauge sans perdre un PV ; il voit les six sorts, ou sept si la tour VI a été sacrifiée, deux par enchaînement au plus (un seul en Facile), jamais deux bras de bête à la suite ; 2. un joueur qui ne touche à rien tombe, sans coup de grâce du Premier, et reprend à la première partie.
// En Normal : 3. chaque sort et chaque suite, réussi : le contre ouvre ses plaies, qui restent ; puis chaque raté : ni contre ni plaie, 1 PV par geste raté, et le combat repart toujours ; 4. un souffle repoussé très vite, ou très tard ; 5. l'entrée, sans carte ; 6. menu puis retour, images rendues. Les façons de rater un tenir, au dixième de seconde : tests/tenirs.js (3.5).
const path=require('path'),launch=require('./launch'),leger=require('./leger'),{horloge}=require('./horloge');
const D=process.argv.slice(2).length?process.argv.slice(2):['easy','normal','hard'],errs=[];
const GRAINE=7,BRAS=['ancreN','plumeN','masseN','dragonN'];
const RATES={mainB2:['manque'],nuee2:['sans'],tetes2:['mou'],ancreN:['sans','tot','tard'],plumeN:['sans','tot','tard'],masseN:['manque'],dragonN:['mou']},SUITES=[['nuee2','ancreN'],['mainB2','dragonN'],['nuee2','plumeN'],['masseN','mainB2']];
/* dans la page. o : joue (sinon rien), cas (comment il joue), rythme (entre deux appuis en martelant), tours (arrêt après n enchaînements), max (s) */
function robot(){window.robot=async(o)=>{const Z=window.__lbTest.chap,S=()=>Z.S(),r={types:[],long:0,tours:0,perdus:0,tenus:0,gestes:0},t0=Z.gt(),hp0=S().hp;let L=null,pris=null,f0=0;
  while(Z.gt()-t0<(o.max||60)){await window.__avance(33);const s=S(),p=s.p,g=Z.gt();if(!p||s.mode!=='play')break;
    const M=p.R||p.L;if(M!==L&&p.G.length){if(o.tours&&r.tours>=o.tours)break;L=M;r.tours++;r.long=Math.max(r.long,p.L.length);for(const n of p.R?[p.R.k]:p.L.map(q=>q.n))if(!r.types.includes(n))r.types.push(n);if(p.L.filter(q=>/N$/.test(q.n)).length>1)r.bras=1;r.gestes+=p.G.length;r.tenus+=p.G.filter(g=>g.k==='tenir').length}
    if(o.tours&&r.tours===o.tours&&p.G.length&&p.G[0].vu&&(!p.contre||p.contre.fait)&&g>p.suite-.1){r.suit=1;break}
    const x=p.G.length&&!p.G[0].vu?Z.suivantP():null;if(s.held&&x!==pris)Z.relache();if(!x||!o.joue)continue;
    if(x.k==='rien'){/* rien, ou une garde contre l'image */if(o.cas==='leurre'&&!x.f&&x.t-g<.12){x.f=1;Z.appuie();Z.relache()}continue}
    if(x.k==='percer'){if(o.cas!=='manque'&&!x.f&&g>x.o+.2){x.f=1;Z.appuie();Z.relache()}continue}
    if(x.k==='mart'){if(o.cas!=='mou'&&g>x.t&&g-(x.vu_||0)>(o.rythme||.18)){x.vu_=g;Z.appuie();Z.relache()}continue}if(x.n==='pare'&&o.cas==='ouvert')continue;
    if(x.k!=='tenir'){if(o.cas==='sans'&&!p.G.some(g=>g.k==='tenir'))continue;if(!x.f&&x.t-g<.12){x.f=1;Z.appuie();Z.relache()}continue}
    const cas=o.cas||'tient',m=(x.a+x.b)/2-.15,fin=cas==='tot'?m:x.vortex?x.b-.15:x.b+.05;
    if(cas==='sans')continue;if(cas==='tard'){if(!x.f&&g>x.a+.4){x.f=1;pris=x;Z.appuie()}else if(x.f&&s.held)Z.relache();continue}
    if(!x.f&&g>x.a-.25){x.f=1;pris=x;Z.appuie()}else if(s.held&&g>=fin)Z.relache()}
  const s=S();return Object.assign(r,{perdus:hp0-s.hp,boss:s.bossHp,mode:s.mode,hits:s.hits,us:s.p&&s.p.us})}}

(async()=>{const b=await launch();
  await Promise.all(D.flatMap(d=>d==='normal'?[[d,'combat'],[d,'sorts']]:[[d,'combat']]).map(async([d,bloc])=>{const ctx=await b.newContext({viewport:{width:915,height:412}});await horloge(ctx,30);await leger(ctx);await ctx.addInitScript(()=>{window.__lbTest={}});const pg=await ctx.newPage();
    pg.on('pageerror',e=>{if(!errs.includes(d+' : '+e.message))errs.push(d+' : '+e.message+(process.env.PILE?e.stack:''))});await pg.goto('file://'+path.resolve(__dirname,'../site/ch7/index.html'));await pg.evaluate(()=>window.__avance(300));
    const dit=(nom,r,ok)=>{if(!ok||process.env.TOUT)console.log(d,nom,typeof r==='string'?r:JSON.stringify(r));if(!ok)errs.push(d+' '+nom)};
    await pg.evaluate(robot);
    /* les images du sommet se lisent en temps réel ; une image dessinée sur vingt, assez pour voir une erreur */
    await pg.evaluate(()=>{const Z=window.__lbTest.chap,saute=Z.LB.still.skip;let i=0;Z.LB.still.skip=(...a)=>i++%20!==0||saute.apply(Z.LB.still,a);const ici=ok=>new Promise(r=>{const c=new MessageChannel();c.port1.onmessage=()=>ok()?r():c.port2.postMessage(0);c.port2.postMessage(0)});
      window.va=async(d,force,choix)=>{Z.LB.choixVharos(choix||'sacrifier');Z.commence(d,true);Z.entre(3,null,false,2);await window.__avance(100);await ici(()=>Z.PARTIES[2].lieu().pret());await window.__avance(200);Z.combat();Z.S().p.force=force||null};window.ici=ici});
    await pg.evaluate(g=>{const vrai=Math.random;Math.random=()=>/\bchoisitD\b/.test(new Error().stack)?(g=g*16807%2147483647)/2147483647:vrai()},GRAINE);
    const joue=async(o,force,choix)=>{await pg.evaluate(([d,f,c])=>window.va(d,f,c),[d,force,choix]);const r=await pg.evaluate(o=>window.robot(o),o);return Object.assign(r,await pg.evaluate(()=>{const s=window.__lbTest.chap.S(),F=s.p.F;return{perte:s.bossMax-s.bossHp,plaies:F.opt.plaies.length+(F.m.rate?0:(F.ct.plaie||[]).length),gel:s.p.L.some(q=>q.gel)}}))};
    let r;if(bloc==='combat'){for(const choix of ['sceller','sacrifier']){r=await joue({joue:1,max:400},null,choix);await pg.evaluate(()=>window.__avance(9000));r.apres=await pg.evaluate(()=>window.__lbTest.chap.S().mode);
      dit('parfaite, tour VI à '+choix,r,r.boss===0&&r.perdus===0&&!r.bras&&r.types.length>=(d==='easy'?5:6)&&(choix==='sacrifier'||!r.types.includes('dragonN'))&&r.long===(d==='easy'?1:2)&&r.apres==='card')}
    r=await joue({max:200});r.debout=await pg.evaluate(async()=>{const Z=window.__lbTest.chap;await window.__avance(3000);const F=Z.S().p.F;return F.tombe===1&&Math.abs(Z.PARTIES[2].kit().px2(F,Z.gt()-Z.S().p.o)[0])<1});await pg.evaluate(()=>window.__avance(4000));r.apres=await pg.evaluate(()=>window.__lbTest.chap.S().mode);
    r.reprise=await pg.evaluate(async()=>{const Z=window.__lbTest.chap;Z.reessaie();await window.__avance(1000);const s=Z.S();return[s.mode,s.ph,s.part,s.hp===s.hpMax,s.bossHp===s.bossMax].join(' ')});dit('défaite',r,r.mode==='dead'&&r.debout&&r.apres==='card'&&r.reprise==='play 3 1 true true')}
    else{for(const L of [...Object.keys(RATES).map(n=>[n]),...SUITES]){r=await joue({joue:1,cas:'tient',tours:1},L);dit(L.join('+')+' tient',r,r.perdus===0&&r.perte>0&&r.plaies>0&&r.suit===1&&!r.gel);
        for(const cas of L.length>1?['manque']:RATES[L[0]]){if(L.length>1&&!L.some(n=>/main|masse/.test(n)))continue;r=await joue({joue:1,cas,tours:1},L);dit(L.join('+')+' '+cas,r,r.perdus===(cas==='manque'?0:L[0]==='nuee2'?3:1)&&r.perte===0&&r.plaies===0&&r.suit===1&&!r.gel)}}
      for(const n of ['tetes2','dragonN'])for(const y of [.05,.3]){r=await joue({joue:1,rythme:y,tours:1},[n]);dit(n+' martelé toutes les '+y+' s',r,r.perdus===0&&r.perte>0&&r.suit===1&&!r.gel)}
      r=await pg.evaluate(async()=>{const Z=window.__lbTest.chap;Z.commence('normal',true);Z.entre(3,null,false,2);await window.ici(()=>Z.PARTIES[2].lieu().pret());let cartes=0;const m=Z.LB.card.show;Z.LB.card.show=o=>{cartes++;return m.call(Z.LB.card,o)};await window.__avance(1000);const a=Z.S().mode;await window.__avance(3000);Z.LB.card.show=m;return[a,Z.S().mode,cartes].join(' ')});dit("l'entrée",r,r==='intro play 0');await ctx.close();return}
    r=await pg.evaluate(async d=>{const Z=window.__lbTest.chap,L=Z.PARTIES[2].lieu();await window.va(d,['nuee2']);await window.__avance(700);Z.menu();await window.__avance(300);const rendu=!L.ouvert();document.getElementById('resume')?.click();Z.LB.menu.hide();Z.S().paused=false;await window.__avance(50);await window.ici(()=>L.pret());await window.__avance(500);return[Z.S().mode,rendu,L.ouvert()].join(' ')},d);dit('menu',r,r==='play true true');
    await ctx.close()}));
  await b.close();console.log('errs',JSON.stringify(errs));process.exit(errs.length?1:0)})();
