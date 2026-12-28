/* ---------- LB.BOSS_DIFF : PV et seuils de rage des boss, communs aux deux chapitres (session shared/boss-diff) ----------
   Référence : le Chapitre I. Par difficulté (easy, normal, hard) : hp = PV du boss en phases I-II ; hp3 = PV en phase III (défaut : hp) ;
   rages = PV du boss où part chaque rage en phases I-II ; rages3 = idem en phase III (défaut : rages). Le chapitre garde ses attaques, ses
   rythmes et ses textes ; l'Épreuve prend la table de sa difficulté de base (Normal ou Difficile). Ne pas confondre avec LB.HERO_DIFF (PV du Veilleur).
   Écart propre à un chapitre ou à un boss : seulement dans LB.BOSS_OVERRIDE[chapitre][boss ou '*'][difficulté] = {hp, hp3, rages, rages3}
   (partiel), et seulement s'il est listé dans docs/decisions. Vide aujourd'hui : les smokes des deux chapitres échouent s'il ne l'est plus. */
LB.BOSS_DIFF={
  easy:{hp:8,hp3:6,rages:[4],rages3:[3]},   /* phase III en Facile : 6 PV par partie, rage à 3 (décision du 19 déc. 2026, docs/decisions/2026-12-19-c3-difficile.md) */
  normal:{hp:10,rages:[5],rages3:[5]},
  hard:{hp:14,hp3:12,rages:[10,5],rages3:[8,5]}
};
LB.BOSS_OVERRIDE={ch4:{sentinelle:{hard:{rages:[8,5]}},scribe:{easy:{hp3:3,rages3:[]},normal:{hp3:4,rages3:[]},hard:{hp3:4,rages3:[]}},requin:{easy:{hp3:5,rages3:[3]},normal:{hp3:8,rages3:[4]},hard:{hp3:10,rages3:[6,3]}},lune:{easy:{hp3:5,rages3:[3]},normal:{hp3:8,rages3:[4]},hard:{hp3:10,rages3:[6,2]}}},ch6:{clos:{easy:{hp:6,rages:[3]},hard:{hp:12,rages:[8,5]}},ouvert:{easy:{hp:6,rages:[3]},hard:{hp:12,rages:[8,5]}},selle:{easy:{hp3:5,rages3:[3]},normal:{hp3:8,rages3:[4]},hard:{hp3:10,rages3:[6]}},terre:{easy:{hp3:3,rages3:[]},normal:{hp3:4,rages3:[]},hard:{hp3:5,rages3:[]}},monstre:{easy:{hp3:5,rages3:[3]},normal:{hp3:8,rages3:[4]},hard:{hp3:10,rages3:[6,3]}}},ch7:{montee:{easy:{hp:6,rages:[]},normal:{hp:6,rages:[]},hard:{hp:6,rages:[]}}}};   /* C4 : Sentinelle, docs/decisions/2026-12-21-c4-p2-sorts.md ; les trois parties de la phase III, 2026-12-21-c4-p3-sorts.md ; C6 : l'armure close puis ouverte de la phase II, 2026-12-26-c6-p2-code.md, les trois parties de la phase III, 2026-12-26-c6-p3-code.md ; C7 : la montée, un PV par salle et aucune rage, 2026-12-27-c7-montee-code.md */
/* table résolue d'un boss : {hp, hp3, rages, rages3} (hp3 et rages3 remplis par défaut) ; name = easy, normal ou hard, chap = id du chapitre,
   boss = id du boss (l'entrée '*' vaut pour tout le chapitre) */
LB.bossDiff=(name,chap,boss)=>{
  const O=LB.BOSS_OVERRIDE[chap]||{},o=Object.assign({},LB.BOSS_DIFF[name],(O['*']||{})[name],boss?(O[boss]||{})[name]:null);
  return{hp:o.hp,hp3:o.hp3!=null?o.hp3:o.hp,rages:o.rages.slice(),rages3:(o.rages3||o.rages).slice()}};
/* PV du boss où part chaque rage, pour la table résolue b et la phase (1 à 3) : repères de sa jauge et déclenchement des rages */
LB.rageHp=(b,phase)=>phase===3?b.rages3:b.rages;
/* LB.BOSS_RULES : valeurs communes des rages (référence : le Chapitre I). finalHp = PV du boss où part le dernier assaut ;
   rageDur / rageDur2 = durée du rugissement de la première rage / des suivantes (s). */
LB.BOSS_RULES={finalHp:1,rageDur:1.6,rageDur2:.8,perfectDmg:2};
/* LB.RECUP : récupération du boss, selon le poids du sort qui vient de finir, la même dans tous les chapitres (Kevin, 24 déc. 2026, docs/decisions/2026-12-24-pauses-par-sort.md). Fixe : jamais tirée au hasard.
   ok = de l'impact du contre au premier signe du sort suivant ; rate = du dernier coup d'un sort raté au premier signe du suivant (s). Chaque chapitre dit le poids de ses sorts (table POIDS) ; sans poids, moyen : rages, derniers assauts.
   LB.recup('ok'|'rate', poids) : la pause de la difficulté en cours ; en Facile un sort vif attend autant qu'un moyen, plus le répit. */
LB.RECUP={vif:{ok:1.95,rate:1.2},moyen:{ok:2.4,rate:1.2},lourd:{ok:2.85,rate:1.65}};
LB.recup=(k,p)=>{const R=LB.RECUP,r=LB.repit(),v=(R[p]||R.moyen)[k];return(r?Math.max(v,R.moyen[k]):v)+r};
/* répit de plus selon la difficulté en cours (Facile : 0,6 s) ; les enchaînements plus rapides que LB.RECUP l'ajoutent à leur propre pause, et LB.repitLourd() après un sort lourd */
LB.repit=()=>LB.diff.cur.repit||0;
LB.repitLourd=()=>LB.RECUP.lourd.ok-LB.RECUP.moyen.ok;
/* LB.ECART : temps entre deux coups d'un même sort à arrêter ou à esquiver (tap, saut), le même partout (Kevin, 24 déc. 2026) ; les sorts gardent leurs syncopes plus courtes. Avant ou après un geste tenu, il faut lever ou poser le dôme : plus long. */
LB.ECART=.9;
/* LB.PERCER : temps pendant lequel un point faible reste ouvert (s), le même aux Chapitres V à VII (niveau du C5) */
LB.PERCER={easy:1.3,normal:1,hard:1};
/* Dégâts d'un contre : perfectDmg (2) si un arrêt de la série était parfait (fenêtre perf du geste), sinon base (1). Décision Kevin du 14 déc. 2026 (docs/decisions/2026-12-14-parfait-2-degats.md). */
/* Un « critique » = toute la série arrêtée en parfait : n arrêts, p parfaits. LB.perfSeries(n,p) dit si le contre fait 2 (Kevin, 14 déc. : le critique, pas chaque parfait). */
LB.perfSeries=(n,p)=>n>0&&p===n;
LB.hitDmg=(base,perfect)=>perfect?Math.max(base,LB.BOSS_RULES.perfectDmg):base;
/* Dégâts réellement infligés à hp PV : jamais sous le PV d'un seuil de rage (rages = LB.rageHp(...)) ni du dernier assaut (finalHp), pour qu'aucune rage ne saute. */
LB.bossDmg=(hp,rages,n)=>{let fl=0;for(const x of rages.concat(LB.BOSS_RULES.finalHp))if(x<hp&&x>fl)fl=x;return Math.max(0,Math.min(n,hp-fl))};
/* LB.rageState : relance de rage (état dans S : rageN, rageHp0, rageNext, finalDone). Une rage dont le contre a échoué (PV du boss pas plus bas
   qu'au début du rugissement) repart à chaque attaque ; dès que le boss est touché, les attaques normales reprennent jusqu'au seuil suivant.
   Un seuil déjà passé ne repart jamais ; le dernier assaut repart tant que le boss n'est pas tombé.
   fresh() : champs à remettre à zéro ; check(S, seuils, avecFinal) : renvoie le n° de la rage qui part maintenant (0 sinon), appel à chaque tour du boss ;
   isFinal(S, avecFinal) : le dernier assaut est dû ; dur(n) : durée du rugissement de la rage n. */
LB.rageState={
  fresh:()=>({rageN:0,rageHp0:null,rageNext:0,finalDone:false,tir:{}}),
  isFinal:(S,withFinal)=>withFinal&&S.bossHp<=LB.BOSS_RULES.finalHp,
  dur:n=>n>1?LB.BOSS_RULES.rageDur2:LB.BOSS_RULES.rageDur,
  check:(S,thr,withFinal)=>{
    const n=thr.filter(x=>S.bossHp<=x).length;
    if(!S.rageNext){
      if(S.rageHp0!=null){if(S.bossHp>=S.rageHp0&&S.rageN>0)S.rageN--;S.rageHp0=null}
      if(S.finalDone&&S.bossHp>0)S.finalDone=false}
    if(n>S.rageN&&!LB.rageState.isFinal(S,withFinal)){S.rageN=n;S.rageHp0=S.bossHp;S.rageNext=n;return n}
    return 0}
};
/* PV après soin : heal true = tous les PV de départ, un nombre = ce nombre de PV, dans la limite des PV de départ (startHp) ; autre valeur = aucun soin */
LB.healFor=(heal,startHp,hp)=>heal===true?startHp:heal?Math.min(startHp,hp+heal):hp;
