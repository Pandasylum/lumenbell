const $=LB.$;
/* Squelette du Chapitre III (lot 1, docs/decisions/2026-11-25-ch3-sorts-rages-difficile.md) : coque commune, menu et boucle de la série, rien de plus.
   Aucun héros, sort ni texte de combat ici : ils viennent des lots suivants, sur le moteur commun (voir DEMANDES.md). Clés de sauvegarde lb-ch3-*. */
LB.setup({id:'ch3',audio:{master:.75,sfx:.9,mus:.3}});
const _=LB._;
const endSeen=LB.endSeen;
/* tableau du chapitre pour le cadre de la série (menu, cartes, HUD : shared/js/28-ui.js). Couleurs PROVISOIRES, fixées par la planche DA. */
const CHAPTER={n:3,id:'ch3',
  title:'Hollow Roots',
  color:'#8fbf5a',color2:'#cfe7a8',rgb:'143,191,90',
  menu:{bg:'#050905',glowA:.3,titleA:.4,particles:'spray',t:{glowMin:.5}},
  trial:{name:()=>''},
  player:()=>_('The Watcher','Le Veilleur'),help:{},
  trialOpen:()=>false,endSeen:()=>true,   /* PROVISOIRE : ▶ Outro ouvert tant que les phases II et III n'existent pas, pour juger l'outro ; remettre endSeen (vraie fin) à l'arrivée de la fin */
  best:()=>0,fmt:t=>String(t)
};
const W=960,H=540;
/* Difficulté : PV du Veilleur = LB.HERO_DIFF (via LB.diff.apply), PV et seuils du boss = LB.BOSS_DIFF, aucun override (fiche § 1). L'Épreuve n'existe pas encore. */
const DIFFS={easy:{fr:'Facile',en:'Easy'},normal:{fr:'Normal',en:'Normal'},hard:{hard:true,fr:'Difficile',en:'Hard'}};
for(const k of Object.keys(DIFFS)){DIFFS[k]=LB.diff.apply(k,DIFFS[k]);DIFFS[k].bd=LB.bossDiff(k,'ch3')}
let S={dk:'normal',d:DIFFS.normal,mode:'menu',paused:false,fall:[],th:[],arr:[-99,-99,-99,1e9,1e9,1e9,1e9,1e9,1e9],ga:1};
let gt=0;
