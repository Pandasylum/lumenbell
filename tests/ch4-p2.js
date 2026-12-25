// Chapitre IV, phase II (la Sentinelle), en temps simulé : node tests/ch4-p2.js [easy|normal|hard ...]   Sortie attendue : errs []
// Par difficulté : 1. un joueur qui réussit tout va de la carte à la porte sans perdre un PV (rage 1, partie 2, rage 2 en Difficile, ultime, blessures) ; 2. un joueur qui ne touche à rien tombe ;
// 3. un joueur qui rate un coup sur onze (leurres non comptés : n'y rien faire est juste) finit aussi (rages relancées), PV remis ; 4. un joueur qui appuie sur chaque leurre : l'éclat lui revient, il l'arrête et ne perd rien.
const path=require('path'),launch=require('./launch'),leger=require('./leger'),{horloge}=require('./horloge');
const D=process.argv.slice(2).length?process.argv.slice(2):['easy','normal','hard'],errs=[];
const ROBOT=async o=>{const Z=window.__lbTest.chap,J={contres:0,scenes:[],retours:0,serre:9,bl:[],renvois:0};let tenu=null,n=0,vus=new Set(),pv=Z.S().bossHp;
  for(let i=0;i<o.max*30;i++){const S=Z.S(),G=S.g,gt=Z.gt();if(!G||S.mode!=='play')break;
    if(o.soigne&&S.hp<S.hpMax)S.hp=S.hpMax;if(S.bossHp<pv){J.contres++;pv=S.bossHp}
    const s=G.sc[G.sc.length-1];if(s&&!s.vu){s.vu=1;J.scenes.push(s.k+s.part)}if(J.bl[J.bl.length-1]!==G.bl)J.bl.push(G.bl);
    if(s&&!s.lu){s.lu=1;for(let k=1;k<s.b.length;k++)J.serre=Math.min(J.serre,s.b[k].t-s.b[k-1].t)}
    if(o.joue){const t=s?gt-s.t0:0;let c=null;if(s&&G.etat==='serie')for(const b of s.b)if((!b.res||b.res==='tient')&&(!c||b.t<c.t))c=b;
      if(tenu){const q=tenu;if(q.g==='lacher'?t>=q.t-.1:q.g==='tenir'?q.res&&q.res!=='tient':gt-S.pressT>.09){Z.relache();tenu=null}}
      else if(c&&!c.res&&S.pl.s==='ready'){const d=c.t-(c.long||0)-t,av=c.g==='lacher'?.8:c.g==='tenir'?.4:c.g==='rien'?.6:.12;if(d<=av){if(!vus.has(c)){vus.add(c);if(c.g!=='rien')n++;c.laisse=c.g==='rien'?!o.leurre:o.rate&&n%o.rate===0;if(c.k==='retour')J.retours++;if(c.k==='renvoi')J.renvois++}if(!c.laisse){Z.appuie();tenu=c}}}}
    await window.__avance(1000/30)}
  if(tenu)Z.relache();const S=Z.S();if(J.bl[J.bl.length-1]!==S.g.bl)J.bl.push(S.g.bl);return{hf:Object.keys(Z.LB.feats.state().got).filter(k=>/^4-/.test(k)).join(' '),mode:S.mode,pv:S.hp,perdus:S.hits,boss:S.bossHp,temps:+S.runT.toFixed(1),contres:J.contres,parfaits:S.perfects,retours:J.retours,renvois:J.renvois,serre:+J.serre.toFixed(2),bl:J.bl.join(),scenes:J.scenes.join(' ')}};
(async()=>{const b=await launch();
  await Promise.all(D.map(async d=>{const ctx=await b.newContext({viewport:{width:915,height:412}});await horloge(ctx,30);await leger(ctx,{calques:false});await ctx.addInitScript(()=>{window.__lbTest={}});const pg=await ctx.newPage();
    pg.on('pageerror',e=>{if(!errs.includes(d+' : '+e.message))errs.push(d+' : '+e.message)});await pg.goto('file://'+path.resolve(__dirname,'../site/ch4/index.html'));await pg.evaluate(()=>window.__avance(500));
    if(!await pg.evaluate(()=>!!window.__lbTest.chap))return errs.push(d+' : crochet absent');
    const part=o=>pg.evaluate(async([d,o,src])=>{const Z=window.__lbTest.chap;Z.commence(d,true);Z.entre(2);Z.reessaie();return (0,eval)('('+src+')')(o)},[d,o,ROBOT.toString()]);
    const dit=(nom,r,ok)=>{console.log(d,nom,JSON.stringify(r));if(!ok)errs.push(d+' '+nom)};
    let r=await part({joue:1,max:260});dit('sans faute',r,r.mode==='ko'&&(d==='easy'||['4-douze','4-repos','4-piege'].every(k=>r.hf.includes(k)))&&r.perdus===0&&r.scenes.includes('rage11')&&r.scenes.includes('serie2')&&r.scenes.endsWith('ultime2')&&r.scenes.includes('rage22')===(d==='hard')&&r.renvois>0===(d==='hard')&&r.bl==='0,1,2'&&r.serre>=.9);
    if(r.mode==='ko'){await pg.evaluate(()=>window.__avance(8000));if(await pg.evaluate(()=>window.__lbTest.chap.S().mode)!=='card')errs.push(d+' : pas de carte de fin')}
    r=await part({max:120});dit('sans jouer',r,r.mode==='dead'&&r.pv===0);
    r=await part({joue:1,soigne:1,rate:11,max:320});dit('un coup sur onze raté',r,r.mode==='ko'&&r.perdus>0);
    r=await part({joue:1,leurre:1,max:320});dit('appuie sur les leurres',r,r.mode==='ko'&&r.perdus===0&&r.retours>0);
    await ctx.close()}));
  await b.close();console.log('errs',JSON.stringify(errs));process.exit(errs.length?1:0)})();
