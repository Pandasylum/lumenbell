// Chapitre VI, phase I (le Doyen devant la porte), en temps simulé : node tests/ch6-p1.js [easy|normal|hard ...]   Sortie attendue : errs []
// Par difficulté : 1. un joueur qui réussit tout va de la carte à la fin sans perdre un PV (rages dues, ultime, scène de fin, carte) ; 2. un joueur qui ne touche à rien : chaque sort lui coûte un PV, jusqu'à la défaite,
// et le silence, lui, se gagne sans rien faire ; 3. un joueur qui rate un geste sur sept finit aussi (PV remis) ; 4. un joueur qui martèle sans regarder perd ; 5. chaque sort joué seul : réussi il coûte au Doyen, raté il coûte un PV et se termine ; 6. « tenir en deux appuis » garde le dôme.
const path=require('path'),launch=require('./launch'),leger=require('./leger'),{horloge}=require('./horloge'),ROBOT=require('./ch6-robot');
const D=process.argv.slice(2).length?process.argv.slice(2):['easy','normal','hard'],errs=[];
(async()=>{const b=await launch();
  await Promise.all(D.map(async d=>{const ctx=await b.newContext({viewport:{width:915,height:412}});await horloge(ctx,30);await leger(ctx);await ctx.addInitScript(()=>{window.__lbTest={}});const pg=await ctx.newPage();
    pg.on('pageerror',e=>{if(!errs.includes(d+' : '+e.message))errs.push(d+' : '+e.message+(process.env.PILE?e.stack:''))});await pg.goto('file://'+path.resolve(__dirname,'../site/ch6/index.html'));await pg.evaluate(()=>window.__avance(500));
    if(!await pg.evaluate(()=>!!window.__lbTest.chap))return errs.push(d+' : crochet absent');
    const H=require('./succes')(pg,d,errs);
    /* le dessin coûte presque tout : une image sur trente, assez pour voir une erreur */await pg.evaluate(()=>{const C=window.__lbTest.chap.C6;for(const [o,k] of [[C,'rendre'],[C.scene,'draw']]){const f=o[k];let i=0;o[k]=(...a)=>{if(i++%30===0)f(...a)}}});
    const part=o=>pg.evaluate(async([d,o,src])=>{const Z=window.__lbTest.chap;Z.commence(d,true);Z.reessaie();if(o.seul){await window.__avance(100);const F=Z.S().f;F.grand={rage1:1,rage2:2,ultime:3}[o.seul]||0;F.bl=Math.max(0,F.grand-1);if(F.grand===3)Z.S().bossHp=1;Z.lance(o.seul)}return (0,eval)('('+src+')')(o)},[d,o,ROBOT.toString()]);
    const dit=(nom,r,ok)=>{console.log(d,nom,JSON.stringify(r));if(!ok)errs.push(d+' '+nom)};
    /* leçon (Marteler) : Facile et Normal, le jet attend sans rien coûter, le bouton bat, la phrase est là ; repoussé une fois, le tutoriel l'a noté et plus rien n'attend. Difficile : la phrase, mais le jet n'attend pas */
    const L=await pg.evaluate(async d=>{const Z=window.__lbTest.chap,bat=()=>document.getElementById('ward').classList.contains('hint'),go=async()=>{Z.reessaie();await window.__avance(100);Z.lance('flamme')};Z.commence(d,true);await go();await window.__avance(2500);const o=[!!document.querySelector('.lbcons'),bat()];
      await window.__avance(d==='hard'?1500:40000);o.push(Z.S().hits);if(d==='hard')return o.join(' ');for(let i=0;i<20&&!Z.S().f.k;i++){Z.appuie();Z.relache();await window.__avance(200)}o.push(Z.LB.lecon.faite(),Z.LB.tuto.seen().includes('hammer'));await go();await window.__avance(4000);o.push(Z.S().hits,bat());return o.join(' ')},d);
    dit('leçon',L,L===(d==='hard'?'true false 1':'true true 0 true true 1 false'));
    const rages=d==='hard'?2:1,pv={easy:8,normal:10,hard:14}[d];
    await H.raz();let r=await part({joue:1,max:320});dit('sans faute',r,r.mode==='ko'&&r.perdus===0&&r.rages===rages&&['rage1','ultime'].every(k=>r.ids.includes(k))&&r.ids.includes('rage2')===(d==='hard')&&r.bl===rages&&r.court>=.7);await H.voir('sans faute',['5-percer','6-marteler'],['6-soleil','6-mou'],['6-boomer']);
    if(r.mode==='ko'){await pg.evaluate(()=>window.__avance(16000));if(await pg.evaluate(()=>window.__lbTest.chap.S().mode)!=='card')errs.push(d+' : pas de carte de fin')}
    r=await part({max:120});dit('sans jouer',r,r.mode==='dead'&&r.pv===0&&r.boss>=pv-1);
    await H.raz();r=await part({joue:1,soigne:1,rate:7,max:600});dit('un geste sur sept raté',r,r.mode==='ko'&&r.perdus>0);await H.voir('un geste sur sept raté',[],['6-boomer']);
    await H.raz();await part({seul:'silence',fou:1,soigne:1,max:30});await H.voir('bouge sous son regard',['6-soleil'],['6-mou']);await H.raz();await part({seul:'ultime',soigne:1,max:30});await H.voir('ne martèle pas',['6-mou'],['6-marteler']);
    r=await part({fou:1,max:120});dit('martèle sans regarder',r,r.mode==='dead');
    for(const s of ['encensoir','cle','etole','flammes','flamme','silence',...(d==='hard'?['mesure']:[]),'rage1','rage2','ultime']){
      r=await part({seul:s,joue:1,max:30});if(r.perdus||r.boss>=(s==='ultime'?1:pv))dit(s+' réussi',r,false);
      r=await part({seul:s,max:30});if(s!=='silence'&&!r.perdus||r.temps>27)dit(s+' raté',r,false)}
    /* réglage « tenir en deux appuis » : un appui bref garde le dôme d'un sort à tenir (l'étole), le suivant le relâche */
    const deux=await pg.evaluate(async()=>{const Z=window.__lbTest.chap,ev=t=>document.body.dispatchEvent(new KeyboardEvent(t,{key:' ',code:'Space',bubbles:true,cancelable:true})),o=[];
      for(const v of [false,true]){Z.LB.access.set('deux',v);Z.reessaie();await window.__avance(100);Z.lance('etole');for(let i=0;i<200&&!(Z.S().f.p&&Z.S().f.p.id==='etole');i++)await window.__avance(30);await window.__avance(300);
        if(document.activeElement)document.activeElement.blur();ev('keydown');ev('keyup');o.push(Z.S().held);ev('keydown');ev('keyup');o.push(Z.S().held)}Z.LB.access.set('deux',false);return o.join(' ')});
    if(deux!=='false false true false')errs.push(d+' : tenir en deux appuis '+deux);
    await ctx.close()}));
  await b.close();console.log('errs',JSON.stringify(errs));process.exit(errs.length?1:0)})();
