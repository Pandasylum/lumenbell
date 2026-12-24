/* ---------- socle : identité du chapitre, difficultés, état d'une partie ---------- */
const $=LB.$;
/* teinte : filtre des bruitages selon le lieu (shared/js/12-audio.js). Neutre ici. */
LB.setup({id:'ch4',audio:{master:1,sfx:1.07,mus:1,teinte:{grave:[240,2],aigu:[3800,-2],lp:8000}}});
const _=LB._;
const W=960,H=540;
const TRIAL_OPEN=true;   /* Épreuve ouverte d'emblée, comme aux autres chapitres jusqu'à la sortie ; false = ouverte par la vraie fin */
/* `color`, `color2`, `rgb` : sur une seule ligne, le build les lit (build/assemble.py). À fixer par la planche ; color = LB.CH_COL. */
const CHAPTER={n:4,id:'ch4',
  title:'Frostbound',
  color:'#9fd2f0',color2:'#d6ecf8',rgb:'159,210,240',
  menu:{bg:'#05080d',glowA:.3,titleA:.4,particles:'spray',t:{glowMin:.5}},
  trial:{name:()=>_('Trial by Frost','Épreuve du givre')},
  lieux:n=>TXT[n].boss(),   /* nom de la phase au menu des phases : celui de sa carte */
  player:()=>_('The Watcher','Le Veilleur'),help:{},
  trialOpen:()=>TRIAL_OPEN||LB.endSeen(),endSeen:LB.endSeen,
  best:n=>+LB.store.get(LB.key('best-'+n),0)||0,fmt:t=>duree(t)};
const duree=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
/* Difficultés : PV du Veilleur = LB.HERO_DIFF, PV et seuils du boss = LB.BOSS_DIFF. Rien à recoder ; un écart passe par LB.BOSS_OVERRIDE et une décision.
   heal : PV rendus entre les phases (LB.healFor). tn, th : l'Épreuve, en Normal et en Difficile. */
const BASE={tn:'normal',th:'hard'},DIFFS={
  easy:{heal:true,fr:'Facile',en:'Easy'},normal:{heal:true,fr:'Normal',en:'Normal'},hard:{heal:true,hard:true,fr:'Difficile',en:'Hard'},
  tn:{trial:true,fr:'Épreuve · Normal',en:'Trial · Normal'},th:{trial:true,hard:true,fr:'Épreuve · Difficile',en:'Trial · Hard'}};
for(const k in DIFFS){DIFFS[k]=LB.diff.apply(BASE[k]||k,DIFFS[k]);DIFFS[k].bd=LB.bossDiff(BASE[k]||k,'ch4');DIFFS[k].bd2=LB.bossDiff(BASE[k]||k,'ch4','sentinelle')}
let gt=0;   /* horloge du jeu (s) : arrêtée par la pause et par l'arrêt sur image d'un coup */
/* état d'une partie, remis à neuf à chaque phase */
function neuf(key,ph){const dk=BASE[key]||key,d=LB.diff.use(DIFFS[key]),g3=ph===3?neufP3(dk):null,pv=g3?g3.bd.hp3:ph===2?d.bd2.hp:d.bd.hp;
  return Object.assign({key,dk,d,ph,mode:'card',paused:false,hp:d.hp,hpMax:d.hp,bossHp:pv,bossMax:pv,
    pl:LB.hero.create(),held:false,pressT:-9,suite:0,shake:0,
    t0:gt,runT:0,hits:0,perfects:0,f:ph===1?neufP1():null,g:ph===2?neufP2():null,g3},LB.rageState.fresh())}
let S=Object.assign(neuf('normal',1),{mode:'menu'});
const seuils=()=>LB.rageHp(S.g3?S.g3.bd:S.ph===2?S.d.bd2:S.d.bd,S.ph);   /* bd2 : la Sentinelle, g3.bd : le boss de la partie en cours (écarts : LB.BOSS_OVERRIDE) */
LB.feats.busy=()=>['intro','ko'].includes(S.mode);   /* la cloche d'un haut fait attend la fin d'une scène */
