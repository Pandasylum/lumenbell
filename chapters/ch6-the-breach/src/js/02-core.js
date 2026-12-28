/* ---------- socle : identité du chapitre, difficultés, état d'une partie ---------- */
const $=LB.$;
/* teinte : filtre des bruitages selon le lieu (shared/js/12-audio.js). Neutre ici. */
LB.setup({id:'ch6',audio:{master:.83,sfx:1.2,mus:1,teinte:{grave:[240,2],aigu:[3800,-2],lp:8000}}});   /* teinte : même chaîne (étagères, passe-bas, compresseur) que les C1 à C5 */
const _=LB._;
const W=960,H=540;
const TRIAL_OPEN=true;   /* Épreuve ouverte d'emblée, comme aux autres chapitres jusqu'à la sortie ; false = ouverte par la vraie fin */
/* `color`, `color2`, `rgb` : sur une seule ligne, le build les lit (build/assemble.py). color = LB.CH_COL, palette VI du kit validé (11-kit6.js). */
const CHAPTER={n:6,id:'ch6',
  title:'The Breach',
  color:'#bb8bff',color2:'#e6d2ff',rgb:'187,139,255',
  menu:{bg:'#08050f',glowA:.3,titleA:.4,particles:'spray',t:{glowMin:.5,spray:Object.assign({},LB.MENU_T.spray,{col:'#dcc2ff',glow:'0 0 6px 1px rgba(187,139,255,.5)'})}},
  trial:{name:()=>_('Trial by Shadow',"Épreuve de l'ombre")},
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
for(const k in DIFFS){DIFFS[k]=LB.diff.apply(BASE[k]||k,DIFFS[k]);DIFFS[k].bd=LB.bossDiff(BASE[k]||k,'ch6')}
let gt=0;   /* horloge du jeu (s) : arrêtée par la pause et par l'arrêt sur image d'un coup */
/* état d'une partie, remis à neuf à chaque phase */
function neuf(key,ph){const dk=BASE[key]||key,d=LB.diff.use(DIFFS[key]),bd=TABLES[ph]?bdDe(dk,ph,0):d.bd,pv=ph===3?bd.hp3:bd.hp;
  return Object.assign({key,dk,d,ph,bd,part:0,mode:'card',paused:false,hp:d.hp,hpMax:d.hp,bossHp:pv,bossMax:pv,
    pl:LB.hero.create(),held:false,pressT:-9,dome:LB.tenir.neuf({fatigue:()=>LB.HERO_T.release.fatigue[dk],bris:()=>son('casse')}),serie:null,cri:null,contre:null,suite:0,shake:0,hurtT:-9,coup:null,
    dt:0,t0:gt,runT:0,hits:0,perfects:0,f:TABLES[ph]?neufC(TABLES[ph]):null},LB.rageState.fresh())}
const seuils=()=>LB.rageHp(S.bd,S.ph);
/* une phase dont la table est ici se joue avec 20-combat.js */
const TABLES={};
let S;
LB.feats.busy=()=>['intro','ko'].includes(S.mode);   /* la cloche d'un haut fait attend la fin d'une scène */
