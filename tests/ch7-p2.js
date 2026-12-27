// Chapitre VII, phase II (le Premier), en temps simulé : node tests/ch7-p2.js [easy|normal|hard ...]   Sortie attendue : errs []
// Par difficulté : 1. un joueur qui réussit tout bat le Premier sans perdre un PV, en voyant ses quatre sorts, deux par enchaînement au plus (un en Facile, trois en Difficile) ; 2. un joueur qui ne touche à rien perd un PV par geste jusqu'à la défaite, puis reprend la phase, PV rendus ;
// 3. en Normal, chaque enchaînement réussi, et chaque sort seul dans tous ses cas : réussi (contre), sans dôme, lâché trop tôt, appuyé trop tard (1 PV par tenir, aucun contre) ; 4. menu puis retour en plein combat : le sommet revient, la partie reprend.
// 5. les rages, seules, dans chaque difficulté (sans feinte en Facile, le marteler à l'ultime du Difficile) ; 6. en Difficile, il pare nos éclats ; 7. l'entrée va jusqu'à sa carte, la fin aussi ; déjà vue, l'entrée se passe. Les quatre façons de rater un tenir, au dixième de seconde : tests/tenirs.js.
const path=require('path'),launch=require('./launch'),leger=require('./leger'),{horloge}=require('./horloge');
const D=process.argv.slice(2).length?process.argv.slice(2):['easy','normal','hard'],errs=[];
const GRAINE=7;
const SEULS=['chaine','eclats','rayon','cloche'],SUITES=[['chaine','eclats'],['chaine','rayon'],['chaine','cloche'],['eclats','chaine'],['eclats','rayon'],['eclats','cloche']];
/* dans la page. o : joue (sinon rien), cas (comment il joue les tenirs), tours (arrêt après n enchaînements), max (s) */
function robot(){window.robot=async(o)=>{const Z=window.__lbTest.chap,S=()=>Z.S(),r={types:[],long:0,tours:0,perdus:0,tenus:0,gestes:0},t0=Z.gt(),hp0=S().hp;let L=null,pris=null,f0=0;
  while(Z.gt()-t0<(o.max||60)){await window.__avance(33);const s=S(),p=s.p,g=Z.gt();if(!p||s.mode!=='play')break;
    const M=p.R||p.L;if(M!==L&&p.G.length){if(o.tours&&r.tours>=o.tours)break;L=M;r.tours++;r.long=Math.max(r.long,p.L.length);for(const n of p.R?[p.R.k]:p.L.map(q=>q.n))if(!r.types.includes(n))r.types.push(n);r.gestes+=p.G.length;r.tenus+=p.G.filter(g=>g.k==='tenir').length}
    if(o.tours&&r.tours===o.tours&&p.G.length&&p.G[0].vu&&(!p.contre||p.contre.fait)&&g>p.suite-.1)break;
    const x=p.G.length&&!p.G[0].vu?Z.suivantP():null;if(s.held&&x!==pris)Z.relache();if(!x||!o.joue)continue;
    if(x.k==='rien'){/* rien, ou une garde contre l'image */if(o.cas==='leurre'&&!x.f&&x.t-g<.12){x.f=1;Z.appuie();Z.relache()}continue}
    if(x.k==='percer'){if(o.cas!=='manque'&&!x.f&&g>x.o+.2){x.f=1;Z.appuie();Z.relache()}continue}
    if(x.k==='mart'){if(o.cas!=='mou'&&g>x.t&&g-(x.m||0)>.18){x.m=g;Z.appuie();Z.relache()}continue}if(x.n==='pare'&&o.cas==='ouvert')continue;
    if(x.k!=='tenir'){if(!x.f&&x.t-g<.12){x.f=1;Z.appuie();Z.relache()}continue}
    const cas=o.cas||'tient',m=(x.a+x.b)/2-.15,fin=cas==='tot'?m:x.vortex?x.b-.15:x.b+.05;
    if(cas==='sans')continue;if(cas==='tard'){if(!x.f&&g>x.a+.4){x.f=1;pris=x;Z.appuie()}else if(x.f&&s.held)Z.relache();continue}
    if(!x.f&&g>x.a-.25){x.f=1;pris=x;Z.appuie()}else if(s.held&&g>=fin)Z.relache()}
  const s=S();return Object.assign(r,{perdus:hp0-s.hp,boss:s.bossHp,mode:s.mode,hits:s.hits,us:s.p&&s.p.us})}}
(async()=>{const b=await launch();
  await Promise.all(D.map(async d=>{const ctx=await b.newContext({viewport:{width:915,height:412}});await horloge(ctx,30);await leger(ctx);await ctx.addInitScript(()=>{window.__lbTest={}});const pg=await ctx.newPage();
    pg.on('pageerror',e=>{if(!errs.includes(d+' : '+e.message))errs.push(d+' : '+e.message+(process.env.PILE?e.stack:''))});await pg.goto('file://'+path.resolve(__dirname,'../site/ch7/index.html'));await pg.evaluate(()=>window.__avance(300));
    const dit=(nom,r,ok)=>{if(!ok||!/ /.test(nom)||process.env.TOUT)console.log(d,nom,typeof r==='string'?r:JSON.stringify(r));if(!ok)errs.push(d+' '+nom)};
    await pg.evaluate(robot);
    /* les images du sommet se lisent en temps réel ; une image dessinée sur vingt, assez pour voir une erreur */
    await pg.evaluate(()=>{const Z=window.__lbTest.chap,saute=Z.LB.still.skip;let i=0;Z.LB.still.skip=(...a)=>i++%20!==0||saute.apply(Z.LB.still,a);const ici=ok=>new Promise(r=>{const c=new MessageChannel();c.port1.onmessage=()=>ok()?r():c.port2.postMessage(0);c.port2.postMessage(0)});
      window.va=async(d,force,us)=>{Z.commence(d,true);Z.entre(2);await window.__avance(100);await ici(()=>Z.SOMMET.pret());await window.__avance(200);Z.combat();Z.S().p.force=force||null;if(us)Z.S().p.us=us};window.ici=ici});
    /* le tirage des sorts (choisit, 33-premier.js) est toujours le même : au hasard, un combat court peut finir sans avoir montré les quatre. Le reste du jeu tire comme il veut */
    await pg.evaluate(g=>{const vrai=Math.random;Math.random=()=>/\bchoisit\b/.test(new Error().stack)?(g=g*16807%2147483647)/2147483647:vrai()},GRAINE);
    const joue=async(o,force,us)=>{await pg.evaluate(([d,f,u])=>window.va(d,f,u),[d,force,us]);return pg.evaluate(o=>window.robot(o),o)};
    let r=await joue({joue:1,max:400});await pg.evaluate(()=>window.__avance(14500));r.apres=await pg.evaluate(()=>window.__lbTest.chap.S().mode);dit('parfaite',r,r.boss===0&&r.perdus===0&&r.types.length===(d==='hard'?7:6)&&['r1','ult'].every(k=>r.types.includes(k))&&r.long>={easy:1,normal:2,hard:2}[d]&&r.long<={easy:1,normal:2,hard:3}[d]&&r.us===(d==='hard'?2:2)&&r.apres==='card');
    r=await joue({max:200});await pg.evaluate(()=>window.__avance(6000));r.apres=await pg.evaluate(()=>window.__lbTest.chap.S().mode);r.reprise=await pg.evaluate(async()=>{const Z=window.__lbTest.chap;Z.reessaie();await window.__avance(1000);const s=Z.S();return[s.mode,s.ph,s.hp===s.hpMax,s.bossHp===s.bossMax].join(' ')});
    dit('défaite',r,r.mode==='dead'&&r.apres==='card'&&r.reprise==='play 2 true true');
    if(d==='normal')for(const L of [...SEULS.map(n=>[n]),...SUITES])for(const [cas,ok] of [['tient',r=>r.perdus===0&&r.perte>0],['sans',r=>r.perdus===Math.min(r.hp,r.tenus)&&r.perte===0],['tot',r=>r.perdus===Math.min(r.hp,r.tenus)&&r.perte===0],['tard',r=>r.perdus===Math.min(r.hp,r.tenus)&&r.perte===0]].slice(0,L.length>1?1:4)){
      r=await joue({joue:1,cas,tours:1},L);Object.assign(r,await pg.evaluate(()=>{const s=window.__lbTest.chap.S();return{perte:s.bossMax-s.bossHp,hp:s.hpMax}}));dit(L.join('+')+' '+cas,r,ok(r)&&r.tours===1)}
    if(d==='easy')for(const n of SEULS){r=await joue({joue:1,cas:'tient',tours:1},[n]);r.perte=await pg.evaluate(()=>{const s=window.__lbTest.chap.S();return s.bossMax-s.bossHp});dit(n+' tient',r,r.perdus===0&&r.perte>0&&r.tours===1)}
    if(d==='hard')for(const [cas,L,ok] of [['tient',['eclats'],r=>r.perdus===0&&r.perte>0],['ouvert',['eclats'],r=>r.perdus===1&&r.perte===0],['tient',['eclats','chaine','cloche'],r=>r.perdus===0&&r.perte>0&&r.long===3]]){r=await joue({joue:1,cas,tours:1},L,1);r.perte=await pg.evaluate(()=>{const s=window.__lbTest.chap.S();return s.bossMax-s.bossHp});dit('après la rage, '+L.join('+')+' '+cas,r,ok(r)&&r.tours===1)}
    if(d==='normal'){r=await pg.evaluate(async()=>{const Z=window.__lbTest.chap;Z.commence('normal',true);Z.entre(2);await window.ici(()=>Z.SOMMET.pret());await window.__avance(20000);const a=Z.S().mode;await window.__avance(27500);return[a,Z.S().mode].join(' ')});dit("l'entrée",r,r==='intro card');
      /* déjà vue, elle se passe avec le bouton commun, à tout moment : la carte tout de suite, puis le combat */r=await pg.evaluate(async()=>{const Z=window.__lbTest.chap,b=document.getElementById('skip'),L=[];for(const t of [500,30000,42000]){Z.commence('normal',true);Z.entre(2);await window.ici(()=>Z.SOMMET.pret());await window.__avance(t);const la=!b.hidden;b.click();await window.__avance(100);const c=Z.S().mode;Z.combat();await window.__avance(1000);L.push([la,c,Z.S().mode,b.hidden].join(' '))}return L.join(', ')});dit("l'entrée passée",r,r===Array(3).fill('true card play true').join(', '))}
    /* les rages, seules : tout arrêté et percé (1 PV et une blessure), chaque tenir raté des trois façons, la feinte bloquée (1 PV), le point faible manqué (rien) */
    for(const [k,us] of d==='hard'?[['r2',2],['ult',2]]:[['r1',1],['ult',2]])for(const [cas,ok] of [['tient',r=>r.perdus===0&&r.perte>0&&r.us===us],['manque',r=>r.perdus===0&&r.perte===0&&r.us===0],...d==='easy'?[]:[['leurre',r=>r.perdus===1&&r.perte===0]],...d==='hard'&&k==='ult'?[['mou',r=>r.perdus===1&&r.perte===0]]:[],...['sans','tot','tard'].map(c=>[c,r=>r.perdus===r.tenus&&r.perte===0])]){
      r=await joue({joue:1,cas,tours:1,max:40},k);Object.assign(r,await pg.evaluate(()=>{const s=window.__lbTest.chap.S();return{perte:s.bossMax-s.bossHp}}));dit(k+' '+cas,r,ok(r)&&r.tours===1)}
    r=await pg.evaluate(async d=>{const Z=window.__lbTest.chap;await window.va(d,['chaine']);await window.__avance(4000);const hp=Z.S().hp;Z.menu();await window.__avance(300);const rendu=!Z.C7P.SL.C;document.getElementById('resume')?.click();Z.LB.menu.hide();Z.S().paused=false;await window.__avance(50);await window.ici(()=>Z.SOMMET.pret());await window.__avance(500);return[Z.S().mode,rendu,!!Z.C7P.SL.C].join(' ')},d);dit('menu',r,r==='play true true');
    await ctx.close()}));
  await b.close();console.log('errs',JSON.stringify(errs));process.exit(errs.length?1:0)})();
