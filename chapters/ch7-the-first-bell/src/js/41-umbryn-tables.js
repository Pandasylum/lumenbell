/* ---------- phase III, première partie, l'Umbryn : ses temps et ses enchaînements ----------
   Les temps, les gestes et les contres de ses sorts viennent de la planche validée (13-umbryn.js, SORTS) ; ici, seulement ce qui les relie en direct. Le reste est celui du Premier (31-p2-tables.js). Règles : docs/decisions/2026-12-27-c7-umbryn-p1-code.md. */
const P3T={
  images:[10,8,9],    /* le sommet au puits ouvert ; le ciel et les pièces qui bougent sont ceux de la phase II */
  entree:.5,          /* du dernier souffle du rugissement à la carte */
  pousse:.5,          /* un fil neuf descend à la place du cassé */
  part:.3,            /* l'esprit pantin s'en va après un raté */
  tient:[.02,.1],     /* le sort retient son souffle tant que le nœud, puis la colonne, attendent notre geste : avance sur le temps de la planche */
  colonne:.14,        /* le bouclier brisé, la colonne met ce temps à nous atteindre */
  fin:.16,            /* du dernier appui à la colonne qui recule */
  cede:.42,           /* un fil s'effiloche avant de casser */
  ouvre:P2R.ouvre,    /* le nœud, de la paume ou de l'ultime, reste ouvert (règle des C6 et C7) */
  pose:.5,            /* quand nous tombons, ses fils le reposent */
  ko:.3};             /* de la fin du dernier contre à la carte */
/* un seul sort à la fois en Facile, deux au plus en Normal, et seulement les suites de la planche. En Difficile, après sa première rage : ses fils nous entourent en fin de suite (cerne), et parfois trois sorts, à la même chance que le Premier (P2S.chance3) */
const P3S={tous:['chaineU','pendusU','lanterneU','espritU','mainS','nueeS'],suites:[['nueeS','chaineU'],['espritU','lanterneU'],['pendusU','mainS']],deux:.5,cerne:['nueeS','cerneS'],trois:['pendusU','mainS','chaineU']};
/* la lettre des difficultés sur la planche : elle donne le nombre d'appuis des martelers */
const P3D={easy:'F',normal:'N',hard:'D'};
/* à l'ultime, seuls ces fils-là restent cassés : pour les autres, il en redescend un neuf */
const P3U=[1,3];
const P3H={chaineU:{autour:true},pendusU:{autour:true,plein:()=>C7U.EC.pleine-(C7U.SORTS.pendusU.coupe||0)},cerneS:{autour:true,plein:()=>C7U.CE.r-.3}};
