/* ---------- phase III, deuxième partie, l'Umbryn contre le Premier et nous : ses temps et ses enchaînements ----------
   Les temps, les gestes et les contres viennent de la planche validée (14-umbryn2.js, SORTS) ; ici, seulement ce qui les relie en direct. Règles : docs/decisions/2026-12-27-c7-umbryn-p2-code.md. */
const D3T={
  entree:[.35,.4],     /* du noir à son cri ; du cri au combat */
  ouvre:.9,            /* un point faible reste ouvert, comme en partie 1 */
  tient:[.02,.33],     /* le sort retient son souffle quand il attend un geste : avance sur l'heure du percer ; sur la fin du souffle */
  fin:.16,             /* du dernier appui au souffle qui cède */
  presse:4,            /* souffle repoussé avant l'heure : combien de fois plus vite il va à sa fin */
  rentre:1.1,          /* un sort raté : de sa fin au retour de sa main (planche, partG) */
  tard:.1,             /* un arrêt sur image manqué de plus que ça ne se joue plus */
  bond:[.42,46,30],    /* son bond de retour après un raté : durée, hauteur, à partir de quelle distance */
  genou:2.2,           /* ultime : du coup que le Premier prend pour nous à la partie suivante */
  jauge:.9,            /* ultime : de sa jauge qui se remplit d'un coup au rideau de la scène, qui la cache */
  restes:.6,           /* les dalles d'un enchaînement s'effacent au début du suivant */
  /* la défaite (texte validé : « Ils tombent côte à côte ») : pas de coup de hache à attendre, nous tombons tout de suite (chute) ; puis le Premier se redresse, pose le genou, se fige (tombe) ; carte ensuite */
  chute:.2,
  tombe:[.9,1.55,2.3],
  vise:{tete:[-20,-20],flanc:[-70,-170],epaule:[-90,-206],hanche:[30,-90],dos:[40,-190]}};   /* où le coup porte, compté de sa tête ou de son corps */
/* un seul bras de bête par enchaînement ; le Dragon seulement si sa tour a été sacrifiée (LB.choixVharos). Un seul sort par tour en Facile, deux au plus en Normal. En Difficile, juste après sa première rage (dur) : trois sorts d'affilée, puis sa plume et ses fils qui nous entourent */
const D3S={tous:['mainB2','nuee2','tetes2','ancreN','plumeN','masseN'],dragon:'dragonN',suites:[['nuee2','ancreN'],['mainB2','dragonN'],['nuee2','plumeN']],dur:[['masseN','mainB2','tetes2'],['plumeN','cer2']],deux:.5};
/* les tenirs de la partie : l'eau, la nuit et la vague passent par-dessus le dôme, le givre monte tout autour ; ses fils tournent autour, et on les relâche pleins */
Object.assign(P3H,{ancreN:{},plumeN:{autour:true},nuit2S:{},vag2:{},cer2:{autour:true,plein:()=>C7D.CE.r-.3}});
