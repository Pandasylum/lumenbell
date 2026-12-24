const NOTES3={
entree:"Proposé. Ils entrent ensemble dans la chambre et se placent devant le lit. Décidé : deux parties, 10 + 10 PV en Normal, 12 + 12 en Difficile, donc 6 + 6 en Facile avec la règle du jeu.",
barrebaton:"Proposé. Bloquer, bloquer. La barre du géant, puis le bâton du vieil homme passe sous son bras. Ouverture, décidé : l'un couvre l'autre, un appui touche celui qui couvre, là où la lumière ressort. Ici, le géant.",
chainebarre:"Proposé. Sauter, tenir. La chaîne laboure la dalle, puis la barre pèse sur la garde. Cette fois le vieil homme se jette devant le géant : c'est lui qu'on touche.",
cendre:"Proposé. Tenir puis relâcher, bloquer, sauter. Le géant lève la cendre, le vieil homme la pousse avec sa lumière. Elle entre dans la boule du Veilleur, qui grossit, puis file dans la tête du vieil homme. Facile : sans le saut.",
manque1:"Proposé. Pas d'appui à temps : aucun PV perdu. Le géant se redresse, ils reprennent leur place.",
rage1a:"Proposé. Rage 1, à 3, 5 ou 8 PV : bloquer, sauter, bloquer, tenir, bloquer. Ils frappent à tour de rôle, jamais ensemble. Le contre casse le genou du géant : il boite jusqu'à la fin. Facile : deux gestes.",
rage2a:"Proposé. Rage 2, Difficile seulement, à 5 PV : bloquer, sauter, tenir, bloquer, bloquer. Le géant prend le vieil homme dans sa paume et le lance. Le contre brise le bâton. En Facile et Normal, le bâton casse au dernier coup de la partie.",
naissance:"Décidé : le vieil homme tombe sur le lit et verse son Lumen dans la lanterne vide du géant. Proposé : le géant le porte, la lumière gagne la barre, qui devient lame, puis la silhouette sort de la cendre. Son corps reste sur le lit.",
coupecho:"Proposé. Bloquer, bloquer. La lame du géant, puis la silhouette refait le même coup, un temps plus tard. Point faible : la silhouette est ravalée, la lanterne de sa poitrine reste nue et prend la lumière du Veilleur.",
doublefauche:"Proposé. Sauter, sauter. La lame rase la dalle, puis la silhouette fauche à son tour, 0,9 s plus tard.",
chute:"Proposé. Tenir, sauter. La lame tombe et pèse, puis la cendre du toit dévale vers le Veilleur.",
aspire:"Proposé. Tenir puis relâcher, bloquer, bloquer. La lumière de la chambre part vers la lanterne, la boule du Veilleur la retient et grossit. Il la renvoie dans la tête du géant, puis viennent la lame et l'écho. Facile : l'écho seul.",
manque2:"Proposé. Pas d'appui à temps : aucun PV perdu. La lanterne s'éteint, il y porte la main, puis se redresse, lame levée.",
rage1b:"Proposé. Rage 1, à 3, 5 ou 8 PV : bloquer, bloquer, sauter, sauter, tenir. Chaque coup du géant revient en écho. Le contre ouvre le plastron, la lumière fuit par la plaie. Facile : deux gestes.",
rage2b:"Proposé. Rage 2, Difficile seulement, à 5 PV : bloquer, sauter, tenir, bloquer, bloquer. La silhouette quitte le géant et frappe de son côté, un coup chacun. Le contre fend le heaume : dessous, le visage du vieil homme.",
relais2:"Proposé, Difficile seulement. Bloquer, sauter, bloquer, sauter. Le géant et la silhouette se passent les coups. Jamais deux ensemble. Propre au Difficile : elle se met devant la lanterne et la cache. Ne rien faire. Elle cède : frapper.",
ultime2:"Proposé. Ultime, à 1 PV : bloquer, bloquer, sauter, tenir, rien, bloquer. La lame monte pour achever, le vieil homme retient le bras. Un temps sans geste, puis le dernier coup. La lame casse. En Facile et Normal, le heaume s'ouvre ici. Facile : bloquer, rien, bloquer.",
fin2:"Proposé. Le coup le cabre, sa lame s'éteint et redevient barre, son genou cède. Il se traîne jusqu'au lit. La silhouette sort du corps du vieil homme, sa lanterne s'éteint, elle monte vers la coupole. Alors il se couche dans le creux où il dormait, la main sur le lit. Son cœur s'éteint en dernier et la cendre les recouvre.",
blessures1:"Proposé. Genou cassé, il s'appuie sur sa barre et boite ; bâton brisé, le vieil homme se tient plus bas. L'épaulière et le dos ouverts de la phase II restent.",
blessures2:"Proposé. Plastron ouvert ; heaume fendu sur le visage du vieil homme ; lame brisée. À chaque fois il se tient plus bas et lève la lame moins haut."};
const PLANS3=[pEntree3,pA1,pA2,pA3,pAM,pR1,pR2,pNais,pB1,pB2,pB3,pB4,pBM,pBR1,pBR2,pBRel,pBU,pFin3,pBl1,pBl2];
return{init(){DZ.init();AG.init();CA.init();AV.init();AV.porte(2);/* le vieil homme assis ou couché garde ses blessures de la phase I */DV.init();GT.init();S3.init()},__proto__:fabrique(PLANS3,NOTES3,rendre3),GT,barreDe};
