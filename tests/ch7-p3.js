// Chapitre VII, phase III, première partie (l'Umbryn), en temps simulé : node tests/ch7-p3.js [easy|normal|hard ...]   Sortie attendue : errs []
// Par difficulté : 1. un joueur qui réussit tout vide sa jauge sans perdre un PV, en voyant ses sorts et ses rages : un sort par enchaînement en Facile, deux en Normal, trois en Difficile, où ses fils nous entourent (cerneS) ; 2. un joueur qui ne touche à rien perd un PV par geste jusqu'à la défaite, puis reprend la phase, PV rendus ; les rages, seules, réussies puis ratées de chaque façon ; en Difficile, les deux suites d'après sa première rage.
// En Normal : 3. chaque suite et chaque sort seul, réussi, puis dans tous ses ratés (sans dôme, trop tôt, trop tard, nœud manqué, colonne pas martelée) : 1 PV par geste raté, aucun contre, aucun fil cassé ; 4. chaque contre casse son fil et lui seul ; 5. l'entrée va jusqu'à sa carte ; 6. menu puis retour ; 7. l'enchaînement des trois parties (40-parties.js), avec la première jouée trois fois tant que les autres ne sont pas inscrites : pas de carte entre elles, PV gardés en 2, rendus en 3, reprise en 1 (en 3 en Facile), la phase n'est gagnée qu'à la dernière. Les façons de rater un tenir, au dixième de seconde : tests/tenirs.js.
const path=require('path'),launch=require('./launch'),leger=require('./leger'),{horloge}=require('./horloge');
const D=process.argv.slice(2).length?process.argv.slice(2):['easy','normal','hard'],errs=[];
const GRAINE=7;
/* le fil que son contre casse, et ses gestes à rater */
const FIL={chaineU:0,nueeS:1,lanterneU:2,pendusU:3,mainS:4,espritU:null},SUITES=[['nueeS','chaineU'],['espritU','lanterneU'],['pendusU','mainS']];
const RATES={chaineU:['sans','tot','tard'],pendusU:['sans','tot','tard'],lanterneU:['mou'],mainS:['manque']};
/* dans la page. o : joue (sinon rien), cas (comment il joue les tenirs), tours (arrêt après n enchaînements), max (s) */
function robot(){window.robot=async(o)=>{const Z=window.__lbTest.chap,S=()=>Z.S(),r={types:[],long:0,tours:0,perdus:0,tenus:0,gestes:0},t0=Z.gt(),hp0=S().hp;let L=null,pris=null,f0=0;
  while(Z.gt()-t0<(o.max||60)){await window.__avance(33);const s=S(),p=s.p,g=Z.gt();if(!p||s.mode!=='play')break;
    const M=p.R||p.L;if(M!==L&&p.G.length){if(o.tours&&r.tours>=o.tours)break;L=M;r.tours++;if(!p.rg)r.long=Math.max(r.long,p.L.length);for(const n of p.rg?[p.rg]:p.L.map(q=>q.n))if(!r.types.includes(n))r.types.push(n);r.gestes+=p.G.length;r.tenus+=p.G.filter(g=>g.k==='tenir').length}
    if(o.tours&&r.tours===o.tours&&p.G.length&&p.G[0].vu&&(!p.contre||p.contre.fait)&&g>p.suite-.1){r.suit=1;break};
    const x=p.G.length&&!p.G[0].vu?Z.suivantP():null;if(s.held&&x!==pris)Z.relache();if(!x||!o.joue)continue;
    if(x.k==='rien'){/* rien, ou une garde contre l'image */if(o.cas==='leurre'&&!x.f&&x.t-g<.12){x.f=1;Z.appuie();Z.relache()}continue}
    if(x.k==='percer'){if(o.cas!=='manque'&&!x.f&&g>x.o+.2){x.f=1;Z.appuie();Z.relache()}continue}
    if(x.k==='mart'){if(o.cas!=='mou'&&g>x.t&&g-(x.vu_||0)>.18){x.vu_=g;Z.appuie();Z.relache()}continue}if(x.n==='pare'&&o.cas==='ouvert')continue;
    if(x.k!=='tenir'){if(!x.f&&x.t-g<.12){x.f=1;Z.appuie();Z.relache()}continue}
    const cas=o.cas||'tient',m=(x.a+x.b)/2-.15,fin=cas==='tot'?m:x.vortex?x.b-.15:x.b+.05;
    if(cas==='sans')continue;if(cas==='tard'){if(!x.f&&g>x.a+.4){x.f=1;pris=x;Z.appuie()}else if(x.f&&s.held)Z.relache();continue}
    if(!x.f&&g>x.a-.25){x.f=1;pris=x;Z.appuie()}else if(s.held&&g>=fin)Z.relache()}
  const s=S();return Object.assign(r,{perdus:hp0-s.hp,boss:s.bossHp,mode:s.mode,hits:s.hits,us:s.p&&s.p.us})}}
(async()=>{const b=await launch();
  await Promise.all(D.map(async d=>{const ctx=await b.newContext({viewport:{width:915,height:412}});await horloge(ctx,30);await leger(ctx);await ctx.addInitScript(()=>{window.__lbTest={}});const pg=await ctx.newPage();
    pg.on('pageerror',e=>{if(!errs.includes(d+' : '+e.message))errs.push(d+' : '+e.message+(process.env.PILE?e.stack:''))});await pg.goto('file://'+path.resolve(__dirname,'../site/ch7/index.html'));await pg.evaluate(()=>window.__avance(300));
    const dit=(nom,r,ok)=>{if(!ok||!/ /.test(nom)||process.env.TOUT)console.log(d,nom,typeof r==='string'?r:JSON.stringify(r));if(!ok)errs.push(d+' '+nom)};
    await pg.evaluate(robot);await pg.evaluate(()=>{/* la première partie seule : la suivante a son test, ch7-p3b.js */window.__lbTest.chap.PARTIES.length=2});
    /* les images du sommet se lisent en temps réel ; une image dessinée sur vingt, assez pour voir une erreur */
    await pg.evaluate(()=>{const Z=window.__lbTest.chap,saute=Z.LB.still.skip;let i=0;Z.LB.still.skip=(...a)=>i++%20!==0||saute.apply(Z.LB.still,a);const ici=ok=>new Promise(r=>{const c=new MessageChannel();c.port1.onmessage=()=>ok()?r():c.port2.postMessage(0);c.port2.postMessage(0)});
      window.va=async(d,force)=>{Z.commence(d,true);Z.entre(3);await window.__avance(100);await ici(()=>Z.SOMMET3.pret());await window.__avance(200);Z.combat();Z.S().p.force=force||null};window.ici=ici});
    await pg.evaluate(g=>{const vrai=Math.random;Math.random=()=>/\bchoisitU?\b/.test(new Error().stack)?(g=g*16807%2147483647)/2147483647:vrai()},GRAINE);
    const joue=async(o,force)=>{await pg.evaluate(([d,f])=>window.va(d,f),[d,force]);const r=await pg.evaluate(o=>window.robot(o),o);return Object.assign(r,await pg.evaluate(()=>{const s=window.__lbTest.chap.S();return{perte:s.bossMax-s.bossHp,hp:s.hpMax,fils:s.p.fil.map((f,i)=>f.c!=null?i:null).filter(i=>i!=null).join()}}))};
    let r=await joue({joue:1,max:400});await pg.evaluate(()=>window.__avance(9000));r.apres=await pg.evaluate(()=>window.__lbTest.chap.S().mode);dit('parfaite',r,r.boss===0&&r.perdus===0&&r.types.length>=(d==='easy'?4:6)&&(d==='hard'?['r1','r2','ult']:['r1','ult']).every(k=>r.types.includes(k))&&r.long===(d==='easy'?1:d==='normal'?2:r.long>1&&r.long)&&r.apres==='card');
    r=await joue({max:200});await pg.evaluate(()=>window.__avance(6000));r.apres=await pg.evaluate(()=>window.__lbTest.chap.S().mode);r.reprise=await pg.evaluate(async()=>{const Z=window.__lbTest.chap;Z.reessaie();await window.__avance(1000);const s=Z.S();return[s.mode,s.ph,s.hp===s.hpMax,s.bossHp===s.bossMax,s.p.fil.every(f=>f.c==null)].join(' ')});
    dit('défaite',r,r.mode==='dead'&&r.apres==='card'&&r.reprise==='play 3 true true true');
    if(d==='normal'){for(const L of [...Object.keys(FIL).map(n=>[n]),...SUITES]){const f=FIL[L[L.length-1]];r=await joue({joue:1,cas:'tient',tours:1},L);dit(L.join('+')+' tient',r,r.perdus===0&&r.perte>0&&r.tours===1&&r.fils===(f==null?'':String(f)));
        for(const cas of L.length>1?[]:RATES[L[0]]||[]){r=await joue({joue:1,cas,tours:1},L);dit(L[0]+' '+cas,r,r.perdus===(cas==='manque'?0:1)&&r.perte===0&&r.fils===''&&r.tours===1)}}
      /* le fil cassé pend, puis un neuf descend quand le même sort revient */r=await joue({joue:1,cas:'tient',tours:2},['nueeS']);dit('nueeS deux fois',r,r.perdus===0&&r.perte>1&&r.fils==='1');
      r=await pg.evaluate(async()=>{const Z=window.__lbTest.chap;Z.commence('normal',true);Z.entre(3);await window.ici(()=>Z.SOMMET3.pret());await window.__avance(10500);const a=Z.S().mode;await window.__avance(2500);return[a,Z.S().mode].join(' ')});dit("l'entrée",r,r==='intro card')}
    if(d==='hard')for(const [L,f,C] of [[['nueeS','cerneS'],'3',['tient','sans','tot','tard']],[['pendusU','mainS','chaineU'],'0',['tient','manque']]])for(const cas of C){r=await joue({joue:1,cas,tours:1},L);dit(L.join('+')+' '+cas,r,r.tours===1&&r.long===L.length&&(cas==='tient'?r.perdus===0&&r.perte>0&&r.fils===f:r.perdus===(cas==='manque'?0:r.tenus)&&r.perte===0))}
    /* les rages, seules : tout réussi (1 PV et son fil ; ceux de l'ultime claquent tous à l'image, le combat est fini), chaque tenir raté des trois façons, la colonne pas martelée (1 PV), le nœud manqué (rien) ; un raté n'est jamais payé par un contre, et le combat repart toujours (suit) */
    for(const [k,fil] of d==='hard'?[['r2','3'],['ult','']]:[['r1','1'],['ult','']])for(const [cas,ok] of [['tient',r=>r.perdus===0&&r.perte>0&&r.fils===fil],...k==='r2'?[]:[['mou',r=>r.perdus===1&&r.perte===0]],...k==='ult'?[['manque',r=>r.perdus===0&&r.perte===0]]:[],...['sans','tot','tard'].map(c=>[c,r=>r.tenus>0&&r.perdus===r.tenus&&r.perte===0])]){
      r=await joue({joue:1,cas,tours:1,max:60},k);dit(k+' '+cas,r,ok(r)&&r.tours===1&&r.suit===1)}
    r=await pg.evaluate(async d=>{const Z=window.__lbTest.chap;await window.va(d,['nueeS']);await window.__avance(1500);/* personne ne joue : en Difficile, la nuée entière nous abat */const avant=Z.S().mode+Z.S().hp;Z.menu();await window.__avance(300);const rendu=!Z.C7U.SL.C;document.getElementById('resume')?.click();Z.LB.menu.hide();Z.S().paused=false;await window.__avance(50);await window.ici(()=>Z.SOMMET3.pret());await window.__avance(500);return[Z.S().mode,rendu,!!Z.C7U.SL.C,avant].join(' ')},d);dit('menu',r,/^play true true play[1-9]/.test(r));
    r=await pg.evaluate(async d=>{const Z=window.__lbTest.chap,P=Z.PARTIES,vraies=P.slice(),S=()=>Z.S(),l=[];P.length=2;P[2]={...P[1]};P[3]={...P[1]};let cartes=0;const montre=Z.LB.card.show;Z.LB.card.show=o=>{cartes++;return montre.call(Z.LB.card,o)};
      const gagne=async()=>{const s=S();s.p.force=['nueeS'];s.bossHp=1;await window.robot({joue:1,tours:9,max:40});const v=S();for(let i=0;i<60&&S()===v&&v.mode==='ko';i++)await window.__avance(100)},
        /* l'entrée de la partie, puis le combat */pret=async()=>{await window.ici(()=>Z.SOMMET3.pret());for(let i=0;i<160&&S().mode==='intro';i++)await window.__avance(100)};
      await window.va(d);S().hp=2;S().hits=4;cartes=0;await gagne();await pret();l.push([S().mode,S().part,S().hp,S().hits,S().bossHp===S().bossMax,cartes].join());
      S().hp=1;await window.robot({max:60});await window.__avance(6000);l.push(S().mode);Z.reessaie();await window.__avance(200);l.push([S().mode,S().part,S().hp===S().hpMax].join());
      await gagne();await pret();S().hp=1;await gagne();await pret();l.push([S().mode,S().part,S().hp===S().hpMax].join());
      S().hp=1;await window.robot({max:60});await window.__avance(6000);Z.reessaie();await window.__avance(200);l.push(S().mode+S().part);
      for(let i=0;i<3&&S().mode==='play';i++){await gagne();await pret()}l.push([S().mode,S().part].join());Z.LB.card.show=montre;P.length=0;P.push(...vraies);return l.join(' ')},d);
    dit('les trois parties',r,r==='play,2,2,4,true,0 card play,1,true play,3,true play'+(d==='easy'?3:1)+' card,3');
    await ctx.close()}));
  await b.close();console.log('errs',JSON.stringify(errs));process.exit(errs.length?1:0)})();
