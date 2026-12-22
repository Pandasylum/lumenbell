/* ---------- phase III : tables (décisions docs/decisions/2026-12-21-c4-p3-sorts.md et 2026-12-22-c4-p3-code.md) ----------
   Trois parties : le Scribe, le Grand Blanc, le Grand Blanc avancé. L'avance et la durée de chaque coup sont dans P3 (49 : LEAD, TAIL, K) ; les PV et les rages dans LB.BOSS_OVERRIDE (shared/js/18-boss-diff.js). */
const P3T={
  suite:{sort:1.7,rage:2.1,rate:.6},          /* du contre à la fin du tour ; après un tour manqué */
  tenue:{grace:.3,fin:.12},                   /* tenue longue d'une rage : temps pour prendre la garde ; marge à la fin */
  lacher:{avance:.75},                        /* le relâcher compte depuis cet instant avant le coup */
  souv:{avant:.5,apres:.3,gain:1.05},         /* un appui dans cette fenêtre le renvoie ; quand le requin l'avale */
  vue:{tap:1.4,saut:1.5,tenir:2.3,relache:2.2},   /* le geste attendu se voit de cette avance : c'est lui que le bouton fait */
  saut:.62,cast:.6,touche:.5,                 /* durées des poses du Veilleur */
  entree:{marche:[3.4,6.2],len:8.6,oeil:3.8,nom:4.6},
  fin:{carte:4.2},                            /* le nom s'écrit, puis la carte */
  de:{copie:1.8,chute:2,vague:1.2}};          /* tenues longues : durée */
/* un tour : ses coups, son contre ; f : en Facile (deux gestes au plus) ; d : en Difficile s'il diffère */
const SORTS3={
  fouet:{b:'fouet plume',c:'meche'},feuillet:{b:'feuillet fouet',c:'oiseau'},plumes:{b:'dard dard fauche',f:'dard fauche',c:'rature'},
  plongee:{b:'aileron surgit',c:'colonne'},flanc:{b:'flanc croc',c:'couture'},larme:{b:'larme gicle',c:'comete'},livre:{b:'livre livre',c:'livre'},rase:{b:'livre livre rase',f:'livre livre',c:'livre'},
  miroir:{b:'mirF mirB retour',f:'mirF mirB',c:'pages'},double:{b:'mach mach queue',f:'mach mach',c:'hamecon'},tempete:{b:'tempete croc aileron',f:'tempete croc',c:'brasier'},etoile:{b:'etoile croc croc',f:'etoile croc',c:'const'}};
const PARTIES={
  1:{w:'arch',boss:'scribe',sorts:['fouet','feuillet','plumes'],rages:[],ult:{b:'copie dard dard fouet plume',f:'copie dard dard',c:'delie',o:{script:'copie',toTr:1}}},
  2:{w:'void',boss:'requin',sorts:['plongee','rase','flanc','larme','rase','plongee','flanc','larme'],bl:[],
    rages:[{b:'chute livre livre aileron surgit',f:'chute livre livre',c:'foudre',o:{script:'biblio'},bl:'mus'},{b:'aileron surgit vague livre rase croc',c:'foudre',o:{script:'maree'},bl:'nag'}],
    ult:{b:'flanc lune aileron lune larme livre souv lune croc',f:'flanc lune lune larme lune croc',c:'eclat',o:{script:'ult2'},bl:'dos'}},
  3:{w:'adv',boss:'lune',sorts:['miroir','double','etoile','tempete','rase','miroir','double','flanc','etoile','tempete','larme','plongee'],
    rages:[{b:'flanc mach mach queue etoile croc',f:'flanc mach mach',c:'foudre',o:{script:'ventre'},bl:'fin'},{b:'mirF mirB retour tempete mach mach',c:'foudre',o:{script:'nuit'},bl:'queue'}],
    ult:{b:'tempete aileron etoile livre souv croc',f:'tempete etoile croc',c:'fin',o:{script:'ult3'}}}};
/* souvenirs seuls, avant le sort de ce rang (Facile : rares) ; en Difficile ils sont arrachés après un dernier coup à bloquer : toujours en partie 3, un sort sur trois en partie 2 */
const SOUV3={easy:{2:[2],3:[1]},normal:{2:[1,3,5],3:[1,3,5]},hard:{2:[],3:[]}};
const DESSINS=['visage','oiseau','enfant','main','maison','cloche'];
