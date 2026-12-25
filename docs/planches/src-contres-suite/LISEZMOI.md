# Planche `contres-finaux-suite.html`

Avant / après, à juger par Kevin : Colosse (rage et ultime, C1 phase III). La Sans-Fond garde son contre du jeu (Kevin, 24 déc. 21 h 33 UTC : « Sans fond, on ne touche pas »).
`python3 build.py ../contres-finaux-suite.html <dossier>` glisse les contres (`contres1.js`) dans la vraie page `site/ch1` ; `accroches1.py` donne les endroits du jeu à changer au codage. Outils communs : `LB.grands`.

`degats1.js` : le décor garde les coups (`CFK.deg` 1 après la rage, 2 après l'ultime) : créneaux arrachés, toit troué, dalles soulevées, rebord mordu.

24 déc., 22 h 08 UTC, Kevin : « Bizarre que le feu blesse le Colosse alors qu'il est déjà tombé dans la lave. Propose autre chose (les deux) ». La fonte et la trempe sont retirées (dans git, commit précédent). À la place : `CFK.masse` (rage, sa masse lui retombe dessus) et `CFK.chaines` (ultime, les chaînes de son serment).

24 déc., 22 h 16 UTC, Kevin : « propose aussi pour P1 ». Colosse sur le pont (phase I), rage et ultime : sources dans `../src-contres-debuts/` (`CD.geant`, `CD.lame`, `accroches1.py`). La Fonderie et l'Ancien de Rouille gardent leurs contres (« Pas besoin »).
24 déc., 22 h 29 UTC, Kevin refuse la rage aux piliers de pierre (dans git, commit précédent). À la place : le Veilleur de lumière, géant, qui répète les gestes du Veilleur. Son premier coup tombe 0,25 s plus tard que le coup du jeu (`CD.geant.combat`), à décaler au codage.

24 déc., 22 h 40 et 22 h 43 UTC, Kevin adore le géant et le demande pour la fin de la phase III « avec l'aide de la cloche ». `CFK.cloche` remplace les chaînes (dans git) : trois coups de cloche le dressent, il abat la cloche de lumière. Le coup du jeu tombe 1,3 s plus tard (`CFK.cloche.combat`), à décaler au codage. Pont, ultime : la lame fend aussi la lune, elle se referme ensuite.

`CFK.masse` refaite au même niveau : la masse est le battant, le Colosse la cloche. Le coup du jeu tombe 1,3 s plus tard (`CFK.masse.combat`).

25 déc., 2 h 33 à 2 h 38 UTC, Kevin : rages 2 du Difficile manquantes, Clocher rage 1 « tour de magie », pont rage 1 sans blessure visible, « l'usure des boss doit être propre et se poursuivre ». Faits : `po2` (pont), `masse` et `masse2` (Clocher, `rages1.js`), `chef2`, `souche2`, `cerf2` (`../src-contres-rages/contres7r.js`), plaies du Colosse gardées d'une phase à l'autre (`../src-contres-debuts/plaies.js`), flanc de l'Ancien ouvert dès sa rage 1 (`BEL_`, `contres2.js`), trous du Phare gardés (`PLP`, `contres2r.js`).
Au codage : contre du pont rage 2 allongé de 0,7 s, Clocher rages 1 et 2 à 3,9 s, élan des Frères à 1,5 s.

25 déc., 2 h 38 UTC, Kevin : les blessures de la rage 2 « se répercutent en finish normal si besoin ». Chaque ultime a deux états, clé `k` (Normal) et `k~d` (Difficile, `window.__DV`), boutons Normal et Difficile sur la page. En Normal, la blessure tombe sous un coup visible : bras de la Souche au premier coup de hache, bois du Cerf à la première flèche, cage de l'Ancien au dernier tour de l'ancre, robe puis capuche de la Voix, crâne de la Sans-Fond à la lance, torse du Chef au coup de côté, épaule du Colosse sous la cloche, nageoire du Grand Blanc au harpon, sa queue au dernier coup. Même corps à la fin dans les deux modes.
Ancien, rage 2 : les mâts entrent par la plaie du bélier et par la cage, puis tombent ; la cage défoncée reste jusqu'à sa fin (plus de trou qui disparaît). Fonderie, ultime (`fu`) : scène du jeu avec les plaies, le four troué et le creuset laissés par les rages. Contres du jeu montrés tels quels (`jeu`) : Égarés rage 1 et ultime, Sentinelle rage 1, rages de la Voix et de la Sans-Fond.

25 déc., 10 h 31 à 10 h 58 UTC, retours de Kevin. RÈGLE : un objet qui frappe est un vrai élément du décor, visible avant le coup, et il manque après ; à défaut, on l'ajoute au décor dès le début de la phase.
- C2 : Ancien rage 1 (membrure de la brèche), rage 2 (sa vague, retournée et dorée) ; Voix rage 1 (`contres2v.js`, le cri renvoyé), rage 2 (son double en verre) ; naissance (`contres2n.js`, la Sans-Fond s'extirpe, +1,9 s) ; Phare rage 2 (haubans du quai), ultime (grosse foudre, arcs pendant la chute) ; Sans-Fond rages 1 et 2 (`contres2s.js`). La grande épave du fond et les haubans manquent ensuite en Difficile.
- C3 : Égarés rage 2 (`CFK.arbre7`, même arbre qu'ARBRE_FEU de `../src-c3-spectacle/s7-difficile.js`, cassé à y 352) ; Cerf rage 1 (le bras de la Souche, `armDown`, sert de tronc et n'est plus dessiné ensuite).
- C4 : Grand Blanc, quatre rages (`contres9r.js`) et dernier coup (`CFK.fin`) ; Sentinelle rage 2 : quatre stalactites à ajouter au décor dès le début de la phase.

25 déc., 11 h 20 à 11 h 24 UTC, retours de Kevin.
- Grand Blanc rage 2 (`contres9r.js`) : saut entier et explosion ; phase II rage 1 : la lame de fond suit l'horizon (`prof`, `plan`).
- Ordre des plans, à garder au codage : décor, boss, esprit, Veilleur, éclats. L'esprit ne passe JAMAIS devant le Veilleur (corrigé : Clocher rages 1 et 2, Sentinelle rage 2, Grand Blanc rage 2). La toile de l'esprit fait 940 de large : à 720, le bâton tendu était coupé net (Fonderie rage 2).

25 déc., 11 h 57 à 12 h UTC, retours de Kevin.
- Naissance (`contres2n.js`) : trois bras, chacun une seule courbe de la racine sous la cloche à la pointe, passée entre deux barreaux (`BS`, `courbe`, `bras`), puis fondue vers les bras du jeu. Les vrais barreaux s'écartent, aucun métal ajouté.
- Voix rage 2 (`contres2v.js`) : elle jette son double en verre, l'esprit l'attrape et le lui abat dessus. Un seul objet ; les éclats sont des morceaux de sa propre image. Remplace les reflets.
- Grand Blanc, dernier coup (`contres9r.js`, `CFK.finU`) : +1,55 s dans le jeu (plongeon, bond, arrêt). La scène de sa mort ne change pas ; seules s'y ajoutent la mer qui se creuse (`CFK.finMer`) et la pluie (`CFK.finPluie`), 3 s.
- Contrôle : suivre chaque élément de sa première à sa dernière image, puis relecture par un regard neuf.

25 déc., 12 h 14 et 12 h 28 UTC, retours de Kevin.
- Sans-Fond rage 2 (`contres2s.js`) : le Phare de pierre est la tour de la cloche, il ne s'abat JAMAIS. L'esprit arrache la grande épave du fond et la lui abat dessus ; la proue reste au quai (`CFK.toit`), l'épave manque ensuite (`CFK.ph_`).
- Fissures, tout le jeu : jamais des traits posés. Outils : `EL.fente` (sol, mur, peau : vide, paroi du fond, arête éclairée, se pince au bout) et `CFK.fele` (verre : traits fins, morceaux déplacés plus clairs ou plus sombres, éclats qui manquent). Refaites : verrière de la Voix, dalles du Clocher (ultime), ventre du Grand Blanc (accroche dans `accroches9.py`, le trait est celui du jeu).
- Au codage : la verrière du jeu (`51-voix-contres.js`, `fond`) tombe au moment du choc, sans traits d'or.
- Relecture : deux regards neufs, 61 points, puis une seconde sur les scènes redessinées.
- 25 déc., après-midi, sept défauts repris : pied d'écume des vagues (`EL.eau.pied`), filet du Phare qui fait le tour de la tour (`TW`, `nap`), gerbe à la rupture (`gerbe`, `page2.js`), ondes de la cloche qui passent au-dessus du Veilleur (`onde`), mâchoire du requin devant la lanterne, plaques de glace dispersées, planches de l'Ancien qui n'atteignent plus le Veilleur.
- 25 déc., relecture C1 à C4, 24 scènes reprises. C4 : lampadaire tenu par le mât et harpon tenu par la hampe (`ESP.poing` : la main telle qu'elle est dessinée, corps penché compris), dalles des Frères descellées une à une sur le quadrillage du jeu (`__DAL`), stalactites brisées sans teinte dorée, eau du Grand Blanc en filets (`CFK.filets`), lune à laquelle il manque des éclats au lieu de fissures (`CFK.lunEcl`).
- Au codage, matière unique du Phare : le jeu a deux dessins (`86-cine-phare-entree`, `86-cine-fond-naissance`, `86-cine-fond-mort`, `45-p3-form2-da` contre `48-p3-tour`), n'en garder qu'un ; lampes à 10,8 et non 11,2 ; les tentacules rentrent avant la chute ; au Cerf rage 1, c'est le vrai bras de la Souche. Fissures de la lune : `moonAt` (`42-p3-vide.js`).
- Seconde relecture (25 déc.) : au Cerf en Difficile, plus de flammes sans arbre ; verre de la Voix qui entre dans l'eau ; l'esprit paraît en entier, jamais sans tête ; avec une arme à part, il se place derrière sa main (`cale`, `esprit.js`).
- LE VEILLEUR GUIDE SON ESPRIT, VALIDÉ (Kevin, 25 déc., 16 h 26 : « Veilleur qui guide ok »). Tous les contres du C1 au C4 où l'esprit paraît, aucun temps changé. Fin de `../src-contres-rages/esprit.js`, réglages dans `ESP.GUIDE` (C5 et C6 : reprendre les mêmes) :
  - même geste que l'esprit, réduit à sa taille, `avance` 0,08 s avant lui ; l'avance fond au choc, ils frappent ensemble ;
  - contrecoup au choc : la main cède de 7 et monte de 3, le corps recule de 4, le bâton vibre ; retombée `chute` 6,5 par seconde ;
  - départ et retour sur sa vraie pose du jeu (`prise` 0,02 à 0,28 s ; `lache` autour de la fin de l'esprit), avec deux brouillons distincts ;
  - rien devant sa visière : main sous le menton, l'avant-bras et le bâton passent derrière le capuchon dès qu'ils le touchent (`../src-contres-rages/tete.py`, une accroche dans le dessin du héros, à reporter dans `shared/` au codage) ;
  - un geste propre se donne par `GU:{E,C,geste,part}` (l'esprit sans bâton, la Fonderie, le Phare).
- CERF, RAGE 2 (Kevin, 16 h 47) : le muret du bord du chemin remplace le bloc de la tour, qui reste intacte. `../src-contres-rages/muret7.js` : `WALL[2]` du décor, mêmes pierres (même hasard), chacune en bloc à six faces dans la fuite du lieu ; ses deux bornes se couchent, la brèche et les pierres restent, ultime et fin compris en Difficile (`CFK.mur`). Choc à 1,3 s au lieu de 0,9 : +0,4 s à reporter au codage. Au codage aussi : la brèche, les bornes couchées et les pierres restent dans la mort du Cerf et dans l'outro du chapitre.
- ÉGARÉS, RAGE 1 (25 déc., signalé par le fil du C3) : dans le jeu, la voûte en feu paraît d'un coup au milieu de l'air. `../src-contres-rages/voute7.js` : les ronces descendent des cimes, noires, avant le feu, d'un bord à l'autre ; il arrive par la ronce qui pend et court sur le bois ; les troncs qui tombent ont un bout rompu. Puis tout rompt et tombe en morceaux, qui se consument ; la ronce pendante s'embrase de la pointe à la racine et tombe aussi (`CFK.pend`). Aucun temps changé. À reporter dans `29-contres-rage.js` (`A.egares.devant`) et `28-p1-render.js` (`drawCoil`).
- C2 DÉJÀ DANS LE JEU (PR 622) : les bras de l'entrée du Phare (`40-phare-bras.js`) et sa matière (`40-phare-matiere.js`, objet `RPR`) ; les réutiliser au codage, ne pas les recoder.

25 déc., soir, Kevin : le réverbère des Frères (rage 1) passait par-dessus eux. Une fois au sol, il est dessiné sous eux (`CFK.fr1.chute`, `../src-contres-rages/contres8r.js`), couché à y 402 au lieu de 424. Au choc il reste par-dessus.

25 déc., soir, Kevin : la lune du Grand Blanc passait devant puis derrière les nuées. Scène `lune` : au ciel elle reste derrière (dorée comprise, `CFK.sousNuees`), à la chute les nuées se déchirent une seule fois et restent ouvertes (`CFK.nuees`, `../src-contres-rages/contres9r.js`). Au codage : `voidBack` (`42-p3-vide.js`) et `astre` (`37-contres-rage.js`).
