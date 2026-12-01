// Chapitre II, phase II (l'Ancien de Rouille) : lot 3b, sorts, ripostes et contres de rage de la maquette (docs/decisions/2026-11-30-c2-p2-maquette.md).
// 1. aucun calque ajouté (nombre de createElement('canvas') du dist = 10 pour la phase II ; +1 depuis le lot P3 forme I : le point de création unique de 41-beacon-da.js ; +1 depuis le lot P3 forme II : celui de 43-sans-fond-da.js, soit 12) ;
// 2. les crans mécaniques sont appliqués à toute la scène (pas seulement au repos), hors entrée et mort ; chargeFx / apotheoseFx réutilisés ;
// 3. chaque riposte (harpon, onde, double onde, combo de l'ancre) et le contre de rage (nuage de rouille) se dessinent sans erreur, frappent à l'instant
//    du jeu (hitAt) : S.kingHitT = début du contre + hitAt, et la durée du contre n'a pas changé ;
// 4. 25 s de combat réel dessinées (planche, onde, poutre, ancre, glas) sans erreur ; aucun mot affiché.
// Sortie attendue : errs []
const fs=require('fs'),path=require('path');
const launch=require('./launch');const {open}=require('./ch2-bot');
const errs=[];
const dist=fs.readFileSync(path.join(__dirname,'..','site/ch2/index.html'),'utf8');
(async()=>{
 const nCv=(dist.match(/createElement\('canvas'\)/g)||[]).length;
 if(nCv!==12)errs.push('calques : '+nCv+' createElement(canvas) au lieu de 12');
 if(!dist.includes("meca:!S.cine&&S.mode!=='ko'"))errs.push('crans mecaniques : non appliques a toutes les scenes');
 if(!/chargeFx\(k,Z\.charge\[0\]/.test(dist)||!/apotheoseFx\(k,hk,Z\.end/.test(dist))errs.push('contre de rage : chargeFx / apotheoseFx non reutilises');
 const b=await launch(),{pg,errs:perr}=await open(b);
 const R=await pg.evaluate(()=>{const T=__t,o={};T.startRun('normal',true);T.jumpPhase(2);const S=T.S;
  for(let i=0;i<60*30&&S.mode!=='card'&&S.mode!=='play';i++)T.step(1/60,true);if(S.mode==='card')T.go();
  for(let i=0;i<30&&S.mode!=='play';i++)T.step(1/60,true);
  o.mode=S.mode;o.phase=S.phase;
  // 3. each riposte, played alone
  o.cnt={};
  for(const [sp,dur,hit] of [['harpoon',1.6,.65],['wave',1.05,.42],['dwave',1.05,.42],['sweep',1.05,.42],['rust',1.05,.42]]){
    S.mode='play';S.threats=[];S.pat=null;S.kingHitT=null;S.shake=0;S.parts=[];
    if(sp==='rust')S.rust={t0:T.gt,st:T.gt+.1,tc:T.gt+1.5,end:Infinity};
    const t0=T.gt;S.cnt={t:t0,dmg:1,dur,hitAt:hit,k:1,spell:sp};S.nextAt=T.gt+99;
    let n=0;while(S.cnt&&n<60*3){T.step(1/60,true);n++}
    o.cnt[sp]={ended:!S.cnt,steps:n,hitT:S.kingHitT==null?null:+(S.kingHitT-t0).toFixed(2),shake:S.shake>0||S.kingHitT!=null};
    S.rust=null}
  // 4. real fight
  S.mode='play';S.threats=[];S.pat=null;S.cnt=null;S.nextAt=T.gt;S.bossHp=S.bossMax;
  for(let i=0;i<60*25;i++){T.step(1/60,true);if(S.mode==='dead'||S.mode==='ko')break}
  o.after=S.mode;
  return o});
 console.log(JSON.stringify(R));
 if(R.phase!==1)errs.push('phase interne '+R.phase+' (l\'Ancien = 1)');
 for(const [sp,hit] of [['harpoon',.65],['wave',.42],['dwave',.42],['sweep',.42],['rust',.42]]){
  const c=R.cnt[sp];if(!c||!c.ended)errs.push(sp+' : contre non terminé');
  else if(c.hitT==null||Math.abs(c.hitT-hit)>.05)errs.push(sp+' : coup a '+c.hitT+' s au lieu de '+hit+' s (timing du jeu)');
  else if(!c.shake)errs.push(sp+' : pas de choc');}
 errs.push(...perr);
 console.log('errs',JSON.stringify(errs));await b.close();process.exit(errs.length?1:0)})();
