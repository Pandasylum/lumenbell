// Chapitre V, phase III (L'Argenté et le Désenchaîné, puis Cendre-Argent), en temps simulé : node tests/ch5-p3.js [easy|normal|hard ...]   Sortie attendue : errs []
// Par difficulté : 1. un joueur qui réussit tout va de la première attaque à la carte de fin sans perdre un PV : partie 1, passage, partie 2 (rages, ultimes) ; sa barre est pleine au début de la partie 2 ;
// 2. un joueur qui ne touche à rien perd dans chaque partie, et « Réessayer » le remet dans la même ; 3. un joueur qui rate un coup sur sept finit aussi chaque partie ;
// 4. un joueur qui bloque tout sans jamais frapper n'enlève aucun PV et n'en perd aucun. Jamais un corps ne se déplace d'un bond (85 px par image de 1/30 s : les élans dessinés du vieil homme vont jusqu'à 66).
const path=require('path'),launch=require('./launch'),leger=require('./leger'),{horloge}=require('./horloge');
const D=process.argv.slice(2).length?process.argv.slice(2):['easy','normal','hard'],errs=[];
const ROBOT=async o=>{const Z=window.__lbTest.chap,P=Z.phase(3),J={contres:0,vus:new Set(),bond:0,ou:''};let tenu=null,n=0,vus=new Set(),pv=Z.S().bossHp,av={};
  for(let i=0;i<o.max*30;i++){const S=Z.S(),gt=Z.gt(),T=P.T;if(S.mode!=='play')break;if(o.soigne&&S.hp<S.hpMax)S.hp=S.hpMax;if(S.bossHp<pv){J.contres++;pv=S.bossHp}
    if(T){T.ids.forEach(k=>J.vus.add(k));
      for(const c of ['f','fa','fs'])if(T.p[c]){const h=P.temps(),q=T.p[c](h),a=av[c];/* un écho s'efface puis reparaît ailleurs : seulement tant qu'on le voit */const vu=c!=='fs'||q.a>.4;
        if(a&&vu&&a.vu&&T.perce==null&&T.p.ouv.op-.1>h&&Math.abs(q.x-a.x)>85&&Math.abs(q.x-a.x)>J.bond){J.bond=Math.round(Math.abs(q.x-a.x));J.ou=c+' '+T.ids.join('+')+' '+h.toFixed(2)}av[c]={x:q.x,vu}}
      if(o.joue){const q=T.L.find(q=>!q.res&&q.k!=='rien');
        if(tenu){const v=tenu.vortex?gt>=tenu.b-.06:tenu.k==='tenir'?gt>=tenu.b+.03:gt-S.pressT>.08;if(v||tenu.res==='rate'){Z.relache();tenu=null}}
        else if(P.ouverte()){if(!o.passe&&gt-T.t0>T.C.ouv.op+.15){Z.appuie();Z.relache()}}
        else if(q&&S.pl.s==='ready'&&q.a-gt<=(q.k==='tenir'?.3:.08)){if(!vus.has(q)){vus.add(q);n++;q.laisse=o.rate&&n%o.rate===0}if(!q.laisse){Z.appuie();tenu=q}}}}
    await window.__avance(1000/30)}
  const S=Z.S();return{part:S.part,mode:S.mode,pv:S.hp,perdus:S.hits,boss:S.bossHp,temps:+S.runT.toFixed(1),contres:J.contres,bond:J.bond,ou:J.ou,vus:[...J.vus].join(' ')}};
(async()=>{const b=await launch();
  await Promise.all(D.map(async d=>{const ctx=await b.newContext({viewport:{width:915,height:412}});await horloge(ctx,30);await leger(ctx,{calques:false});await ctx.addInitScript(()=>{window.__lbTest={}});const pg=await ctx.newPage();
    pg.on('pageerror',e=>{if(!errs.includes(d+' : '+e.message))errs.push(d+' : '+e.message)});await pg.goto('file://'+path.resolve(__dirname,'../site/ch5/index.html'));await pg.evaluate(()=>window.__avance(500));
    if(!await pg.evaluate(()=>!!window.__lbTest.chap))return errs.push(d+' : crochet absent');
    await leger.rare(pg);
    const H=require('./succes')(pg,d,errs);
    const robot=o=>pg.evaluate(async([o,src])=>(0,eval)('('+src+')')(o),[o,ROBOT.toString()]),
      part=(n,o)=>pg.evaluate(n=>{const Z=window.__lbTest.chap;Z.entre(3);Z.relance(n)},n).then(()=>robot(o)),
      dit=(nom,r,ok)=>{console.log(d,nom,JSON.stringify(r));if(!ok)errs.push(d+' '+nom)},
      rages=(r,c)=>r.vus.includes('rage1'+c)&&(d!=='hard'||r.vus.includes('rage2'+c));
    await pg.evaluate(d=>window.__lbTest.chap.commence(d,true),d);
    await H.raz();let r=await part(1,{joue:1,max:260});dit('partie 1 sans faute',r,r.mode==='ko'&&r.perdus===0&&!r.bond&&rages(r,'a')&&/ultime1/.test(r.vus));
    await H.voir('partie 1 sans faute',['5-percer'],['5-vie','5-deux']);
    if(r.mode==='ko'){const s=await pg.evaluate(async()=>{const Z=window.__lbTest.chap;for(let i=0;i<45&&Z.S().mode!=='play';i++)await window.__avance(1000);const S=Z.S();return{mode:S.mode,part:S.part,boss:S.bossHp,max:S.bossMax}});
      dit('passage',s,s.mode==='play'&&s.part===2&&s.boss===s.max);
      r=await robot({joue:1,max:300});dit('partie 2 sans faute',r,r.mode==='ko'&&r.perdus===0&&!r.bond&&rages(r,'b')&&/ultime2/.test(r.vus));await H.voir('partie 2 sans faute',[],[],['5-vie']);
      await pg.evaluate(()=>window.__avance(36000));if(await pg.evaluate(()=>window.__lbTest.chap.S().mode)!=='card')errs.push(d+' : pas de carte de fin')}
    for(const n of [1,2]){
      r=await part(n,{max:120});dit(`partie ${n} sans jouer`,r,r.part===n&&r.mode==='dead'&&r.pv===0);
      await H.raz();r=await part(n,{joue:1,soigne:1,rate:7,max:420});dit(`partie ${n}, un coup sur sept raté`,r,r.part===n&&r.mode==='ko'&&r.perdus>0&&!r.bond);await H.voir('un coup sur sept raté',[],['5-vie']);
      r=await part(n,{joue:1,passe:1,max:40});dit(`partie ${n}, ne frappe jamais`,r,r.mode==='play'&&r.perdus===0&&r.contres===0&&!r.bond)}
    /* partie 2 jouée seule, sans coup reçu : Cendre-Argent battu proprement compte */
    const rep=await pg.evaluate(async()=>{const Z=window.__lbTest.chap;Z.entre(3);Z.relance(2);await window.__avance(100);Z.S().hp=1;Z.reessaie();await window.__avance(100);const S=Z.S();return[S.part||1,S.bossHp===S.bossMax,S.hp===S.hpMax].join()});
    dit('après une défaite en partie 2, reprise en partie 1',rep,rep==='1,true,true');
    if(d==='normal'){r=await part(2,{joue:1,max:300});dit('partie 2 reprise sans faute',r,r.mode==='ko'&&r.perdus===0);await H.voir('partie 2 reprise',['5-vie'],['5-deux'])}
    await ctx.close()}));
  await b.close();console.log('errs',JSON.stringify(errs));process.exit(errs.length?1:0)})();
