const $=LB.$;
/* Squelette du Chapitre III (lot 1, docs/decisions/2026-11-25-ch3-sorts-rages-difficile.md) : coque commune, menu et boucle de la série, rien de plus.
   Aucun héros, sort ni texte de combat ici : ils viennent des lots suivants, sur le moteur commun (voir DEMANDES.md). Clés de sauvegarde lb-ch3-*. */
LB.setup({id:'ch3',audio:{master:1,sfx:.675,mus:1}});
const _=LB._;
const endSeen=LB.endSeen;
/* Déblocage des phases, comme au C2 (clé lb-ch3-unl, écrite à chaque phase terminée) : la phase N+1 s'ouvre quand la N est finie. READY = phases
   jouables aujourd'hui (seule la I) : à relever quand la II et la III arrivent. */
const READY=3;
const unlocked=()=>Math.min(READY,Math.max(1,+LB.store.get(LB.key('unl'),1)||1));
/* tableau du chapitre pour le cadre de la série (menu, cartes, HUD : shared/js/28-ui.js). Couleurs PROVISOIRES, fixées par la planche DA. */
const CHAPTER={n:3,id:'ch3',
  title:'Hollow Roots',
  color:'#8fbf5a',color2:'#cfe7a8',rgb:'143,191,90',
  menu:{bg:'#050905',glowA:.3,titleA:.4,particles:'spray',t:{glowMin:.5}},
  trial:{name:()=>''},
  player:()=>_('The Watcher','Le Veilleur'),help:{},
  trialOpen:()=>false,endSeen,   /* vraie fin vue (lb-ch3-end, écrite à la victoire de la phase III) : ouvre ▶ Outro */
  best:()=>0,fmt:t=>String(t)
};
const W=960,H=540;
/* Difficulté : PV du Veilleur = LB.HERO_DIFF (via LB.diff.apply), PV et seuils du boss = LB.BOSS_DIFF, aucun override (fiche § 1). L'Épreuve n'existe pas encore. */
/* heal:true : PV du Veilleur rendus en entier à chaque phase hors Épreuve (règle commune LB.healFor, comme le C2 ; au C1 chaque phase repart à neuf). */
const DIFFS={easy:{heal:true,fr:'Facile',en:'Easy'},normal:{heal:true,fr:'Normal',en:'Normal'},hard:{heal:true,hard:true,fr:'Difficile',en:'Hard'}};
for(const k of Object.keys(DIFFS)){DIFFS[k]=LB.diff.apply(k,DIFFS[k]);DIFFS[k].bd=LB.bossDiff(k,'ch3')}
let S={dk:'normal',d:DIFFS.normal,mode:'menu',paused:false,fall:[],th:[],part:1,wd:{},sps:[],arr:[-99,-99,-99,1e9,1e9,1e9,1e9,1e9,1e9],ga:1};
let gt=0;
