// Chapitre IV, phase III (le Scribe, le Grand Blanc, le Grand Blanc avancé), en temps simulé : node tests/ch4-p3.js [easy|normal|hard ...]   Sortie attendue : errs []
// Par difficulté : 1. un joueur qui réussit tout va de la carte au nom écrit sans perdre un PV (trois barres pleines, rages, ultimes, blessures, souvenirs laissés) ; 2. un joueur qui ne touche à rien tombe,
// et reprend chez le Scribe ; tombé contre le Grand Blanc, avant ou après la lune, il reprend au Grand Blanc 1, sans blessure ; 3. un joueur qui rate un coup sur onze finit aussi (rages et ultimes relancés) ; 4. un joueur qui renvoie chaque souvenir : le boss reprend des PV, jamais plus que sa barre, le contre de l'ultime l'achève même s'il vient d'en reprendre un, et le Veilleur ne perd rien.
// L'image n'est dessinée que dans la première partie : c'est elle qui coûte.
const path=require('path'),launch=require('./launch'),leger=require('./leger'),{horloge}=require('./horloge');
const D=process.argv.slice(2).length?process.argv.slice(2):['easy','normal','hard'],errs=[],GRAINE=7;
const ROBOT=async o=>{const Z=window.__lbTest.chap,G3=Z.gestes,J={contres:0,tours:[],soins:0,trop:0,barres:[],bl:'',serre:9,souv:0,duree:[0,0,0],perte:0};let tenu=null,n=0,pv=Z.S().bossHp,part=0;const vus=new Set();
  for(let i=0;i<o.max*30;i++){const S=Z.S(),G=S.g3,gt=Z.gt();if(!G||S.mode!=='play')break;if(o.arret&&G.part>=o.arret&&!G.passage)break;
    if(o.soigne&&S.hp<S.hpMax)S.hp=S.hpMax;
    if(G.part!==part){part=G.part;J.barres.push(S.bossMax)}if(!G.passage){if(S.bossHp<pv)J.contres++;if(S.bossHp>pv)J.soins++}pv=S.bossHp;if(S.bossHp>S.bossMax)J.trop++;J.duree[part-1]+=1/30;
    const s=G.sg,t=s?gt-G.t0:0;if(s&&!s.vu){s.vu=1;J.tours.push(G.passage||(s.rage?'r'+s.rage+'p'+G.part:s.contre?s.contre.k:'-'));const q=s.beats.filter(b=>!['rien','libre'].includes(G3[b.k]));for(let k=1;k<q.length;k++)J.serre=Math.min(J.serre,q[k].t-q[k-1].t);J.souv+=s.beats.filter(b=>G3[b.k]==='rien').length}
    J.bl=G.bl.join();
    if(o.joue&&s&&!G.passage){const c=s.beats.find(b=>(!b.res||b.res==='tient')&&G3[b.k]!=='libre'&&(G3[b.k]!=='rien'||o.renvoie&&!b.laisse));
      if(tenu){const q=tenu,g=G3[q.k];if(g==='relache'?t>=q.t-.1||q.res:g==='tenir'?q.res&&q.res!=='tient':gt-S.pressT>.09){Z.relache();tenu=null}}
      else if(c&&!c.res&&S.pl.s==='ready'){const g=G3[c.k],d=(c.from!=null?c.from+.25:c.t)-t,av=g==='relache'?1.2:g==='tenir'?.4:g==='saut'?.2:g==='rien'?.1:.12;
        if(d<=av){if(!vus.has(c)){vus.add(c);n++;c.laisse=o.rate&&n%o.rate===0}if(!c.laisse){Z.appuie();tenu=c}}}}
    await window.__avance(1000/30)}
  if(tenu)Z.relache();const S=Z.S(),G=S.g3;return{hf:Object.keys(Z.LB.feats.state().got).filter(k=>/^4-/.test(k)).join(' '),mode:S.mode,part:G.part,pv:S.hp,perdus:S.hits,boss:S.bossHp,temps:+S.runT.toFixed(1),duree:J.duree.map(x=>Math.round(x)).join('+'),contres:J.contres,parfaits:S.perfects,barres:J.barres.join('+'),soins:J.soins,trop:J.trop,souv:J.souv,serre:+J.serre.toFixed(2),bl:J.bl,tours:J.tours.join(' ')}};
(async()=>{const b=await launch();
  await Promise.all(D.map(async d=>{const ctx=await b.newContext({viewport:{width:915,height:412}});await horloge(ctx,30);await leger(ctx,{calques:false});await ctx.addInitScript(()=>{window.__lbTest={}});const pg=await ctx.newPage();
    pg.on('pageerror',e=>{if(!errs.includes(d+' : '+e.message)){errs.push(d+' : '+e.message);if(process.env.PILE)console.log(e.stack)}});await pg.goto('file://'+path.resolve(__dirname,'../site/ch4/index.html'));await pg.evaluate(()=>window.__avance(500));
    if(!await pg.evaluate(()=>!!window.__lbTest.chap))return errs.push(d+' : crochet absent');
    /* l'ordre des sorts (tirage et melange, 20-p1-logic.js) est le même à chaque lancement, repris au début de chaque partie : au hasard, un combat raté un coup sur onze dépassait parfois les 700 s. Le reste tire comme il veut */
    await pg.evaluate(()=>{const vrai=Math.random;Math.random=()=>/\b(tirage|melange)\b/.test(new Error().stack)?(window.__graine=window.__graine*16807%2147483647)/2147483647:vrai()});
    const part=o=>pg.evaluate(async([d,o,src,g])=>{const Z=window.__lbTest.chap;window.__graine=g;if(!Z.dessine)Z.dessine=Z.LB.still.skip;Z.LB.still.skip=o.image?Z.dessine:()=>true;Z.commence(d,true);Z.entre(3);Z.reessaie();if(o.image)Z.LB.help.enable();/* la frise se dessine aussi */return (0,eval)('('+src+')')(o)},[d,o,ROBOT.toString(),GRAINE]);
    const dit=(nom,r,ok)=>{console.log(d,nom,JSON.stringify(r));if(!ok)errs.push(d+' '+nom)};
    const barres={easy:'3+5+5',normal:'4+8+8',hard:'4+10+10'}[d],bl=d==='hard'?'mus,nag,dos,fin,queue':'mus,dos,nag,fin'/* le harpon de lumière emporte aussi la nageoire */,seul=process.env.SEUL;
    let r;
    if(!seul||seul==='1'){r=await part({joue:1,image:!process.env.VITE,max:500});dit('sans faute',r,r.mode==='ko'&&(d==='easy'||['4-saut','4-copie','4-mordu','4-libere','4-hiver'].every(k=>r.hf.includes(k)))&&r.perdus===0&&r.barres===barres&&r.bl===bl&&r.trop===0&&r.soins===0&&r.souv>0&&['r3p1','naissance','r1p2','r3p2','lune','r1p3','r3p3'].every(x=>r.tours.includes(x))&&r.tours.includes('r2p2')===(d==='hard')&&r.tours.includes('r2p3')===(d==='hard')&&r.serre>=.9);
      if(r.mode==='ko'){await pg.evaluate(()=>window.__avance(26000));if(await pg.evaluate(()=>window.__lbTest.chap.S().mode)!=='card')errs.push(d+' : pas de carte de fin')}}
    if(!seul||seul==='2'){r=await part({max:120});dit('sans jouer',r,r.mode==='dead'&&r.pv===0&&r.part===1);
      for(const [arret,ici] of [[0,1],[2,2],[3,2]]){if(arret)r=await part({joue:1,max:400,arret});const avant=await pg.evaluate(()=>window.__lbTest.chap.S().g3.part),q=await pg.evaluate(async()=>{const Z=window.__lbTest.chap;for(let i=0;i<120*30&&Z.S().mode==='play';i++)await window.__avance(1000/30);const m=Z.S().mode;Z.reessaie();await window.__avance(3000);return{m,part:Z.S().g3.part,pv:Z.S().bossHp,max:Z.S().bossMax,hp:Z.S().hp,bl:Z.S().g3.bl.join()}});dit('reprise, tombé en partie '+avant,q,avant===(arret||1)&&q.m==='dead'&&q.part===ici&&q.pv===q.max&&q.hp>0&&!q.bl)}}
    if(!seul||seul==='3'){r=await part({joue:1,soigne:1,rate:11,max:700});dit('un coup sur onze raté',r,r.mode==='ko'&&r.perdus>0)}
    if(!seul||seul==='4'){r=await part({joue:1,renvoie:1,max:700});dit('renvoie les souvenirs',r,r.mode==='ko'&&r.hf.includes('4-oups')&&r.perdus===0&&r.soins>0&&r.trop===0&&[2,3].every(p=>r.tours.split('r3p'+p).length===2))}
    await ctx.close()}));
  await b.close();console.log('errs',JSON.stringify(errs));process.exit(errs.length?1:0)})();
