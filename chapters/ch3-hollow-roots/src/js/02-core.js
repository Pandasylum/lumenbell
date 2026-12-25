const $=LB.$;
/* Squelette du Chapitre III (lot 1, docs/decisions/2026-11-25-ch3-sorts-rages-difficile.md) : coque commune, menu et boucle de la série, rien de plus.
   Aucun héros, sort ni texte de combat ici : ils viennent des lots suivants, sur le moteur commun (voir DEMANDES.md). Clés de sauvegarde lb-ch3-*. */
LB.setup({id:'ch3',audio:{master:1,sfx:1.095,mus:1,teinte:{grave:[250,2],aigu:[3200,-3],lp:6500}}});   /* sfx : bruitages relevés de 1,5 dB face à la musique (21 déc. ; et de l'écart avec les musiques du 22 déc. : relief(ch), tools/son/fonte/releve.py) ; teinte des bruitages (shared/js/12-audio.js) : bois et terre, mate */
const _=LB._;
const endSeen=LB.endSeen;
/* TRIAL_OPEN : true = l'Épreuve est ouverte d'emblée (tests, comme aux Chapitres I et II) ; false = ouverte par la vraie fin (lb-ch3-end, écrite à la chute du cerf, qui ouvre aussi ▶ Outro). */
const TRIAL_OPEN=true;
/* READY = phases jouables ; ouvertes ou fermées : LB.phases (shared/js/19-phases.js). */
const READY=3;
/* tableau du chapitre pour le cadre de la série (menu, cartes, HUD : shared/js/28-ui.js). Couleurs PROVISOIRES, fixées par la planche DA. */
const CHAPTER={n:3,id:'ch3',
  title:'Hollow Roots',
  color:'#8fbf5a',color2:'#cfe7a8',rgb:'143,191,90',
  menu:{bg:'#050905',glowA:.3,titleA:.4,particles:'spray',t:{glowMin:.5}},
  trial:{name:()=>_('Trial by Earth',"Épreuve de la terre")},
  lieux:n=>[PH1,PH2,PH3][n-1].boss(),   /* nom de la phase au menu des phases : celui de sa carte */
  player:()=>_('The Watcher','Le Veilleur'),help:{},
  trialOpen:()=>TRIAL_OPEN||endSeen(),endSeen,   /* vraie fin vue (lb-ch3-end, écrite à la victoire de la phase III) : ouvre ▶ Outro */
  best:n=>+LB.store.get(LB.key('best-'+n),0)||0,fmt:t=>fmt(t)   /* records de l'Épreuve : lb-ch3-best-tn / -th (comme le C2) */
};
const W=960,H=540;
/* Difficulté : PV du Veilleur = LB.HERO_DIFF (via LB.diff.apply), PV et seuils du boss = LB.BOSS_DIFF, aucun override (fiche § 1).
   Épreuve de la terre (entrées tn / th du sous-menu, comme au C2) : base Normal / Difficile, 4 PV au départ, tous les PV rendus entre les phases (LB.HERO_DIFF.trial), aucune aide ; S.dk reste la difficulté de base (clé des tables), S.key celle du menu. */
/* heal:true : PV du Veilleur rendus en entier à chaque phase hors Épreuve (règle commune LB.healFor, comme le C2 ; au C1 chaque phase repart à neuf). */
const DIFFS={easy:{heal:true,fr:'Facile',en:'Easy'},normal:{heal:true,fr:'Normal',en:'Normal'},hard:{heal:true,hard:true,fr:'Difficile',en:'Hard'},
  tn:{trial:true,fr:'Épreuve · Normal',en:'Trial · Normal'},th:{hard:true,trial:true,fr:'Épreuve · Difficile',en:'Trial · Hard'}};
const BASE={tn:'normal',th:'hard'};
for(const k of Object.keys(DIFFS)){const b=BASE[k]||k;DIFFS[k]=LB.diff.apply(b,DIFFS[k]);DIFFS[k].bd=LB.bossDiff(b,'ch3')}
function fmt(t){const m=Math.floor(t/60),s=Math.floor(t%60);return m+':'+String(s).padStart(2,'0')}
let S={dk:'normal',key:'normal',d:DIFFS.normal,mode:'menu',paused:false,fall:[],th:[],part:1,wd:{},sps:[],arr:[-99,-99,-99,1e9,1e9,1e9,1e9,1e9,1e9],ga:1};
LB.feats.busy=()=>['intro','trans','ko'].includes(S.mode);   // cloche de haut fait (31-feats.js) : attend la fin des cinématiques du chapitre
let gt=0;
