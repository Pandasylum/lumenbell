// Chapitre VII, phase I (la montée), en temps simulé : node tests/ch7-p1.js [easy|normal|hard ...]   Sortie attendue : errs []
// Par difficulté : 1. un joueur qui réussit tout va de la carte d'entrée à la carte de fin, six salles, sans perdre un PV ; 2. un joueur qui ne touche à rien perd un PV par geste (sauf la feinte) jusqu'à la défaite, puis repart d'en bas,
// PV rendus, avec les mêmes combos ; 3. un joueur qui rate un geste sur sept finit aussi (PV remis) ; 4. un joueur qui martèle sans regarder perd ; 5. les quatorze combos joués seuls, dans tous leurs cas : réussi, sans dôme, lâché trop tôt,
// appuyé trop tard, feinte tapée, percer manqué ; 6. « tenir en deux appuis » garde le dôme ; en Difficile, 7. l'Épreuve passe à la phase II sans carte.
const path=require('path'),launch=require('./launch'),leger=require('./leger'),{horloge}=require('./horloge'),ROBOT=require('./ch7-robot');
const D=process.argv.slice(2).length?process.argv.slice(2):['easy','normal','hard'],COMBOS=[2,2,2,3,3,2],errs=[];
(async()=>{const b=await launch();
  const ouvre=async nom=>{const ctx=await b.newContext({viewport:{width:915,height:412}});await horloge(ctx,30);await leger(ctx);await ctx.addInitScript(()=>{window.__lbTest={}});const pg=await ctx.newPage();
    pg.on('pageerror',e=>{if(!errs.includes(nom+' : '+e.message))errs.push(nom+' : '+e.message+(process.env.PILE?e.stack:''))});await pg.goto('file://'+path.resolve(__dirname,'../site/ch7/index.html'));await pg.evaluate(()=>window.__avance(300));
    if(!await pg.evaluate(()=>!!window.__lbTest.chap)){errs.push(nom+' : crochet absent');return null}
    /* le dessin coûte presque tout : une image sur trente, assez pour voir une erreur ; pret : l'image d'une salle se lit en temps réel, pas en temps simulé */
    await pg.evaluate(()=>{const Z=window.__lbTest.chap,C=Z.C7M,f=C.palier;let i=0;C.palier=(...a)=>{if(i++%30===0)f(...a)};const g=Z.FILMS7.peint;let j=0;Z.FILMS7.peint=(...a)=>{if(j++%30===0)g(...a)};
      window.pret=k=>new Promise(r=>{const c=new MessageChannel();c.port1.onmessage=()=>Z.IMAGES.pret(k)?r():c.port2.postMessage(0);c.port2.postMessage(0)})});
    return{ctx,pg}};
  const dit=(d,nom,r,ok)=>{console.log(d,nom,typeof r==='string'?r:JSON.stringify(r));if(!ok)errs.push(d+' '+nom)};
  for(const d of D){
    await Promise.all([
     (async()=>{const O=await ouvre(d);if(!O)return;const {ctx,pg}=O,H=require('./succes')(pg,d,errs),joue=o=>pg.evaluate(([o,src])=>(0,eval)('('+src+')')(o),[o,ROBOT.toString()]),etat=()=>pg.evaluate(()=>{const S=window.__lbTest.chap.S();return[S.mode,S.m.k+1,S.hp===S.hpMax,S.bossHp,S.m.v].join(' ')});
      await H.raz();await pg.evaluate(async d=>{const Z=window.__lbTest.chap;Z.commence(d,true);Z.entre(1);await window.__avance(100);await window.pret(1);while(!Z.FILMS7.pret('entree'))await new Promise(r=>{const c=new MessageChannel();c.port1.onmessage=r;c.port2.postMessage(0)});await window.__avance(8000)},d);
      /* l'entrée : le film va jusqu'au bout, sa dernière image se fond, puis le combat part sans carte (son texte a été lu avant) ; il rend sa mémoire */const f=await pg.evaluate(async()=>{const Z=window.__lbTest.chap,M=()=>Z.S().m,a=!!M().film&&M().air&&Z.S().mode==='intro';await window.__avance(8800);const b=!M().film&&!!M().reste&&Z.S().mode==='intro';await window.__avance(1400);return[a,b,!M().reste&&Z.S().mode==='play'].join(' ')});dit(d,'film de l\'entrée',f,f==='true true true');
      const e=await etat();dit(d,'entrée',e,e.startsWith('play 1 true 6'));
      let r=await joue({joue:1,salles:6,max:400});dit(d,'sans faute',r,r.mode==='card'&&r.perdus===0&&r.boss===0&&r.salle===6&&r.types.includes('marteler')&&r.types.includes('percer')&&r.passages===6);
      /* le dernier passage laisse le Veilleur au sommet : la phase II reprend le même Premier, sans repasser par le noir */{const s=await pg.evaluate(()=>{const Z=window.__lbTest.chap,M=Z.S().m,pr=M.pr,f=M.pas&&M.pas.fini;Z.entre(2,true);const S=Z.S();return[!!f,!!pr&&S.p.vient&&S.p.o===pr.o,Z.gt()-S.p.noir>1].join(' ')});dit(d,'arrivée au sommet',s,s==='true true true')}await H.voir('sans faute',['5-percer','6-marteler','k-riposte']);
      /* il ne touche à rien ; le hasard rend ensuite zéro : si la reprise retirait les combos au sort, la salle IV jouerait le premier et non le dernier */
      await pg.evaluate(d=>{const Z=window.__lbTest.chap;Z.commence(d,true);Z.tirage([.9,.9,.9,.9,.9,.9]);Math.random=()=>0},d);r=await joue({max:120});dit(d,'sans jouer',r,r.mode==='dead'&&r.pv===0&&r.boss===6&&r.salle===1);
      await pg.evaluate(async()=>{await window.__avance(6000)});const c=await etat();await pg.evaluate(async()=>{window.__lbTest.chap.reessaie();await window.__avance(1000)});const q=await etat();await pg.evaluate(async()=>{window.__lbTest.chap.salle(3);await window.pret(4);await window.__avance(1000)});
      const s=await etat();dit(d,'défaite et reprise',c+' | '+q+' | '+s,c.startsWith('card 1 false')&&q==='play 1 true 6 1'&&s==='play 4 true 6 2');
      const joue2=async(nom,o,ok)=>{await pg.evaluate(d=>window.__lbTest.chap.commence(d,true),d);const r=await joue(o);dit(d,nom,r,ok(r))};
      await joue2('un geste sur sept raté',{joue:1,soigne:1,rate:7,salles:6,max:900},r=>r.mode==='card'&&r.perdus>0);
      await joue2('martèle sans regarder',{fou:1,max:240},r=>r.mode==='dead');
      /* réglage « tenir en deux appuis » : un appui bref garde le dôme d'un sort à tenir, le suivant le relâche */
      const deux=await pg.evaluate(async()=>{const Z=window.__lbTest.chap,ev=t=>document.body.dispatchEvent(new KeyboardEvent(t,{key:' ',code:'Space',bubbles:true,cancelable:true})),o=[];
        for(const v of [false,true]){Z.LB.access.set('deux',v);Z.reessaie();Z.tirage([0,0,0,0,0,0]);Z.salle(1);await window.pret(2);for(let i=0;i<400;i++){const g=Z.S().m.p&&Z.suivant7();if(g&&g.k==='tenir'&&Z.gt()-Z.S().m.t0-Z.S().m.p.t>g.a0-.1)break;await window.__avance(30)}
          if(document.activeElement)document.activeElement.blur();ev('keydown');ev('keyup');o.push(Z.S().held);ev('keydown');ev('keyup');o.push(Z.S().held)}Z.LB.access.set('deux',false);return o.join(' ')});
      dit(d,'tenir en deux appuis',deux,deux==='false false true false');
      if(d==='hard'){await pg.evaluate(()=>window.__lbTest.chap.commence('tn',true));r=await joue({joue:1,soigne:1,salles:6,max:400});const ph=await pg.evaluate(()=>window.__lbTest.chap.S().ph);dit(d,'Épreuve',{...r,ph},ph===2&&r.perdus===0)}
      await ctx.close()})(),
     /* chaque combo seul ; attendu : [PV perdus, le boss perd-il une lanterne] */
     ...[[0,3],[1,4],[2,5]].map(async K=>{const O=await ouvre(d+' combos');if(!O)return;const {ctx,pg}=O;
      for(const k of K)for(let v=0;v<COMBOS[k];v++){const L=[];let fin=0;for(const [nom,o,ok] of [['réussi',{joue:1,salles:1},(r,n)=>r.perdus===0&&r.boss===5],['rien',{},(r,n)=>r.perdus===n.touche&&r.boss===6],['sans dôme',{joue:1,cas:'sans'},(r,n)=>r.perdus===n.tenus&&r.boss===6],['trop tôt',{joue:1,cas:'tot'},(r,n)=>r.perdus===n.tenus&&r.boss===6],
          ['trop tard',{joue:1,cas:'tard'},(r,n)=>r.perdus===n.tenus&&r.boss===6],['feinte tapée',{joue:1,leurre:1,salles:1},(r,n)=>r.perdus===n.feintes&&(n.feintes||r.boss===5)],/* la dernière feinte ne cache aucun coup : tapée, il ne s'ouvre pas, rien d'autre */['feinte de la fin',{joue:1,leurre:'fin'},r=>r.perdus===0&&r.boss===6],['percer manqué',{joue:1,perce:false},r=>r.perdus===0&&r.boss===6]]){
        if(nom==='feinte de la fin'&&!fin)continue;const r=await pg.evaluate(async([d,k,v,o,src])=>{const Z=window.__lbTest.chap;Z.commence(d,true);Z.tirage([2,2,2,3,3,2].map(l=>(v+.5)/l));Z.salle(k);await window.pret(k+1);Z.S().bossHp=6;const r=await (0,eval)('('+src+')')(Object.assign({passes:1,max:60,soigne:1},o)),p=Z.S().m.Q&&Z.S().m.Q.passes[0].m,n={touche:0,tenus:0,feintes:0,fin:0};
          for(const [i,g] of (p?p.liens:[]).entries()){if(g.k==='ne rien faire'){if(p.liens[i+1].k==='percer')n.fin=1;else n.feintes++}else if(g.k!=='percer')n.touche++;if(g.k==='tenir'||g.k==='relâcher')n.tenus++}return{...r,n}},[d,k,v,o,ROBOT.toString()]);
        fin=r.n.fin;L.push(nom+' '+r.perdus);if(!ok(r,r.n)){L.push('KO');errs.push(`${d} salle ${k+1} combo ${'ABC'[v]} ${nom} ${JSON.stringify(r)}`)}}
        console.log(d,'salle',k+1,'combo','ABC'[v],':',L.join(', '))}
      await ctx.close()})]);
  }
  await b.close();console.log('errs',JSON.stringify(errs));process.exit(errs.length?1:0)})();
