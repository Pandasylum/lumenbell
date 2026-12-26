/* ---------- socle : identité du chapitre, difficultés, état d'une partie ---------- */
const $=LB.$;
/* teinte : filtre des bruitages selon le lieu (shared/js/12-audio.js) : la pierre et la cendre étouffent les aigus. */
LB.setup({id:'ch5',audio:{master:1,sfx:1.2,mus:1,teinte:{grave:[240,2],aigu:[3800,-2],lp:8000}}});
const _=LB._;
const W=960,H=540;
const TRIAL_OPEN=true;   /* Épreuve ouverte d'emblée, comme aux autres chapitres jusqu'à la sortie ; false = ouverte par la vraie fin */
/* `color`, `color2`, `rgb` : sur une seule ligne, le build les lit (build/assemble.py). color = LB.CH_COL. */
const CHAPTER={n:5,id:'ch5',
  title:'Ashen Vigil',
  color:'#c9ced3',color2:'#f0f3f5',rgb:'201,206,211',
  menu:{bg:'#07080a',glowA:.3,titleA:.4,particles:'spray',t:{glowMin:.5,spray:{...LB.MENU_T.spray,col:'#e4e8ea',glow:'0 0 6px 1px rgba(224,228,232,.5)'}}},
  trial:{name:()=>_('Trial by Ash','Épreuve de la cendre')},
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
for(const k in DIFFS){DIFFS[k]=LB.diff.apply(BASE[k]||k,DIFFS[k]);DIFFS[k].bd=LB.bossDiff(BASE[k]||k,'ch5')}
let gt=0;   /* horloge du jeu (s) : arrêtée par la pause et par l'arrêt sur image d'un coup */
/* état d'une partie, remis à neuf à chaque phase */
function neuf(key,ph){const dk=BASE[key]||key,d=LB.diff.use(DIFFS[key]),pv=ph===3?d.bd.hp3:d.bd.hp;
  return Object.assign({key,dk,d,ph,mode:'card',paused:false,hp:d.hp,hpMax:d.hp,bossHp:pv,bossMax:pv,
    pl:LB.hero.create(),held:false,pressT:-9,dome:LB.tenir.neuf({fatigue:()=>LB.HERO_T.release.fatigue[dk],bris:()=>son('casse')}),saut:null,suite:0,shake:0,hurtT:-9,
    jeu:null,     /* état du combat, propre à la phase (PHASES[ph].debut) */
    film:null,    /* scène en cours, entrée ou fin */
    blesse:0,etat5:{},t0:gt,runT:0,hits:0,perfects:0},LB.rageState.fresh())}
let S=Object.assign(neuf('normal',1),{mode:'menu'});
const seuils=()=>LB.rageHp(S.d.bd,S.ph);
LB.feats.busy=()=>['intro','ko'].includes(S.mode);   /* la cloche d'un haut fait attend la fin d'une scène */
