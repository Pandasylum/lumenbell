// Chapitre II : troisieme passe de retouches (branche ch2/retouches-3), sur la copie de test a crochets.
// 1. phase III : le Veilleur ne tombe plus a l'entree (S.heroDY = 0 a chaque pas de la cinematique), la scene se dessine sans erreur ;
// 2. onomatopees : plus aucune (decision du 30 novembre 2026) ; ni ONO ni S.pops n'existent, aucun mot au blocage, toutes phases ;
// 3. chocs d'impact : forme I et forme II de la phase III ont chacune leur son (table SHOCK.form), differents ; forme II : particules communes ;
//    forme I : aucune, chaque contre dessine ses propres eclats (51-phare-contres.js, docs/decisions/2026-12-23-phare-animations.md).
// Sortie attendue : errs []
const launch=require('./launch');const {open}=require('./ch2-bot');
const errs=[];
(async()=>{const b=await launch(),{pg,errs:perr}=await open(b);
 const R=await pg.evaluate(()=>{const T=__t,o={};T.startRun('normal',true);T.jumpPhase(3);const S=T.S;
  o.mode=S.mode;let maxDY=0,steps=0;
  for(let i=0;i<60*1.6&&S.mode==='cine';i++){T.step(1/60,true);maxDY=Math.max(maxDY,Math.abs(S.heroDY||0));steps++}
  o.maxDY=maxDY;o.steps=steps;
  o.ono=typeof T.ONO;o.popsFn=typeof T.pop;
  for(let i=0;i<60*20&&S.mode!=='card';i++)T.step(1/60);T.go();T.step(.1,true);
  // onomatopoeias
  const blk=ph=>{S.phase=ph;T.success({pat:{perf:0},k:'orb'},false);return S.pops===undefined};
  o.noPops={p1:blk(2),p2:blk(1),p3:blk(3)};
  // impacts
  S.phase=3;const fx=[],orig=T.MUSIC.fx;T.MUSIC.fx=n=>{fx.push(n)};const res={};
  for(const f of [1,2]){S.form=f;S.parts=[];S.bossHp=S.bossMax;fx.length=0;T.damageBoss(1);res[f]={fx:fx.slice(),snd:T.SHOCK.form[f].snd,sndOk:Array.isArray(T.SND_FX[T.SHOCK.form[f].snd]),n:S.parts.length,cols:[...new Set(S.parts.map(p=>p.c))],g:S.parts.map(p=>p.g)[0]};T.step(.5,true)}
  T.MUSIC.fx=orig;o.shock=res;
  for(const f of [1,2]){S.form=f;S.mode='play';S.bossHp=S.bossMax;for(let i=0;i<30;i++)T.step(1/60,true)}
  return o});
 console.log(JSON.stringify(R));
 if(R.maxDY!==0)errs.push('le Veilleur tombe encore a l\'entree de la phase III (heroDY max '+R.maxDY+')');
 if(R.steps<60)errs.push('cinematique d\'entree trop courte dans le test : '+R.steps);
 if(R.ono!=='undefined'||R.popsFn!=='undefined')errs.push('ONO / pop() existent encore : '+R.ono+' '+R.popsFn);
 if(!(R.noPops.p1&&R.noPops.p2&&R.noPops.p3))errs.push('S.pops existe encore : '+JSON.stringify(R.noPops));
 const s1=R.shock[1],s2=R.shock[2];
 if(s1.fx.join()!=='bellHit'||s2.fx.join()!=='jellyHit')errs.push('sons de choc : '+s1.fx+' / '+s2.fx);
 if(s1.snd===s2.snd||!s1.sndOk||!s2.sndOk)errs.push('sons de coup : '+s1.snd+' / '+s2.snd);
 if(JSON.stringify(s1.cols)===JSON.stringify(s2.cols)||!s2.cols.every(c=>c.startsWith('rgba')))errs.push('particules identiques ou non translucides');
 if(s1.n!==0)errs.push('forme I : particules communes de retour par-dessus celles du contre : '+s1.n);
 if(!(s2.n>0))errs.push('forme II : pas de particules');
 errs.push(...perr);
 console.log('errs',JSON.stringify(errs));await b.close();process.exit(errs.length?1:0)})();
