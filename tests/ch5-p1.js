// Chapitre V, phase I (L'Argenté), en temps simulé : node tests/ch5-p1.js [easy|normal|hard ...]   Sortie attendue : errs []
// Par difficulté : 1. un joueur qui réussit tout va de la carte à la fin sans perdre un PV (rage 1, rage 2 en Difficile seulement, dernier assaut, bras protecteur en Difficile), et rien ne s'arrête : jamais plus de 9 s sans geste à faire ;
// 2. un joueur qui ne touche à rien perd un PV par coup, jusqu'à la défaite ; 3. un joueur qui rate un coup sur sept finit aussi, PV remis ; 4. un joueur qui ne riposte jamais ne blesse jamais le vieil homme.
const path=require('path'),launch=require('./launch'),leger=require('./leger'),{horloge}=require('./horloge');
const D=process.argv.slice(2).length?process.argv.slice(2):['easy','normal','hard'],errs=[];
const ROBOT=async o=>{const Z=window.__lbTest.chap,vus=new Map(),ids=new Set();let tenu=null,n=0,creux=0,t0=Z.gt(),bras=0,max=0;
  for(let i=0;i<o.max*30;i++){const S=Z.S(),Q=Z.JEU1.Q,gt=Z.gt();if(S.mode!=='play'||S.hits>=(o.coups||1e9))break;if(o.soigne)S.hp=S.hpMax;
    if(Q&&Q.C.ouv){ids.add(Q.p.id);if(Q.rage===undefined&&Q.combo)max=Math.max(max,Q.combo.length);const x=Q.L.find(x=>x.k!=='rien'&&!x.res);if(Q.L.some(x=>x.prot&&x.res==='ok'))bras=1;
      if(x)t0=Math.max(t0,Math.min(gt,x.ti));creux=Math.max(creux,gt-t0);
      if(tenu&&(tenu.res||tenu.g==='tap'&&gt>tenu.ti||tenu.g==='rel'&&gt>=tenu.b-.06)){Z.relache();tenu=null}
      if(o.joue&&x&&!tenu&&S.pl.s==='ready'){if(!vus.has(x))vus.set(x,++n);if(!(o.rate&&vus.get(x)%o.rate===0)&&x.ti-gt<=(x.g==='tap'?.1:.25)){Z.appuie();tenu=x}}
      const O=Q.C.ouv,t=gt-Q.t0;if(o.joue&&!o.muet&&!x&&!Q.iss.rate&&!Q.perce&&O.op!=null&&t>O.op+.2&&t<O.fe&&S.pl.s==='ready'){Z.appuie();Z.relache()}}
    await window.__avance(1000/30)}
  const S=Z.S();return{mode:S.mode,pv:S.hp,perdus:S.hits,boss:S.bossHp,bossMax:S.bossMax,temps:+S.runT.toFixed(1),parfaits:S.perfects,creux:+creux.toFixed(1),bras,combo:max,ids:[...ids].join(' ')}};
(async()=>{const b=await launch();
  for(const d of D){const ctx=await b.newContext({viewport:{width:915,height:412}});await horloge(ctx,30);await leger(ctx,{calques:false});await ctx.addInitScript(()=>{window.__lbTest={};let a=20011;Math.random=()=>{a=(a*1103515245+12345)%2147483648;return a/2147483648}});const pg=await ctx.newPage();
    pg.on('pageerror',e=>{if(!errs.includes(d+' : '+e.message))errs.push(d+' : '+e.message)});await pg.goto('file://'+path.resolve(__dirname,'../site/ch5/index.html'));await pg.evaluate(()=>window.__avance(500));
    if(!await pg.evaluate(()=>!!window.__lbTest.chap)){errs.push(d+' : crochet absent');continue}
    const part=o=>pg.evaluate(async([d,o,src])=>{const Z=window.__lbTest.chap;Z.commence(d,true);Z.reessaie();return (0,eval)('('+src+')')(o)},[d,o,ROBOT.toString()]);
    const dit=(nom,r,ok)=>{console.log(d,nom,JSON.stringify(r));if(!ok)errs.push(d+' '+nom)},dur=d==='hard',vu=(r,k)=>r.ids.split(' ').includes(k);
    let r=await part({joue:1,max:260});dit('sans faute',r,r.mode==='ko'&&r.perdus===0&&vu(r,'rage1')&&vu(r,'ultime')&&vu(r,'rage2')===dur&&!!r.bras===dur&&(d==='easy')===(r.combo===1)&&r.creux<9);
    if(r.mode==='ko'){await pg.evaluate(()=>window.__avance(34000));if(await pg.evaluate(()=>window.__lbTest.chap.S().mode)!=='card')errs.push(d+' : pas de carte de fin')}
    r=await part({max:120});dit('sans jouer',r,r.mode==='dead'&&r.pv===0&&r.boss===r.bossMax);
    r=await part({joue:1,soigne:1,rate:7,max:420});dit('un coup sur sept raté',r,r.mode==='ko'&&r.perdus>0);
    r=await part({joue:1,muet:1,max:40});dit('sans riposte',r,r.mode==='play'&&r.boss===r.bossMax&&r.perdus===0);
    await ctx.close()}
  await b.close();console.log('errs',JSON.stringify(errs));process.exit(errs.length?1:0)})();
