# Morts du chapitre II, phases I et II (planches)

`python3 build.py voix` et `python3 build.py ancien` bâtissent `../c2-mort-voix.html` et `../c2-mort-ancien.html` à partir de `site/ch2/index.html`. Rien n'entre dans le jeu avant validation.

- `voix.js` : la Voix Creuse. Coup final dans `CF` (instants négatifs), suite dans `VZ`, 12,7 s (7,4 dans le jeu).
- `ancien.js` : l'Ancien de Rouille. Instants dans `AZ`, 10,6 s (7,4 dans le jeu). Pose finale inchangée : l'entrée de la phase III part d'elle.
- `page.js` : la barre des temps, commune aux deux.

LORE : la lueur du cœur de l'Ancien est une copie, fixe ; seule sa lampe s'éteint. La lanterne de la Veilleuse, elle, pulse.

Au codage : `VUE` (caméra) corrige les reflets qui relisent l'image ; pièces de l'Ancien cuites plus fin pour le plan rapproché, à mesurer sur téléphone ; la lame de lune redessine le corps une seconde fois pendant 1,5 s.

Cœur de l'Ancien : l'ouverture glisse sur la cloche quand le torse tourne (`ps`) alors que roues, barreaux et lueur ne suivaient pas. Ici tout est solidaire de l'ouverture, une traverse rivée porte les axes. À reprendre dans `35-ancien-corps.js` au codage, donc aussi en combat et dans l'épave de la phase III.

Entrée de la Voix : `python3 build.py voix-entree` (voix-entree.js, instants dans la table EZ ; reprend les prises de voix.js) donne `docs/planches/c2-entree-voix.html`.

Entrée du Phare : `python3 build.py phare-entree` (phare-entree.js, dans DA3 ; reprend les prises du corps de `../src-c2-mort-sans-fond/build.py`) donne `docs/planches/c2-entree-phare.html`.

Passage à la Sans-Fond (forme I -> II) : `python3 build.py phare-passage` (phare-passage.js, dans DA4 ; les deux pièces tombées en combat, grosse cloche et ancre, sont déjà au sol, dans l'Avant aussi) donne `docs/planches/c2-passage-sans-fond.html`.

Intro : `python3 build.py intro` (intro.js, objet MI, dans la IIFE des plans de l'intro) donne `docs/planches/c2-intro.html`. Dessins, caméras, durées et textes inchangés ; seuls des gestes s'ajoutent. Les options `pas, bat, houle, pench, vent` du Veilleur de dos seraient à porter dans `shared/`.

Outro : `python3 build.py outro` (outro.js, objet MO, à la fin des plans de l'outro) donne `docs/planches/c2-outro.html`. Durées, caméras et textes inchangés. Les cinq plans gardent leur dessin ; la cloche du plan 2 est posée dans le sable, la vallée du plan 3 a ses Flèches sur des calques à part pour qu'elles oscillent. Retours de Kevin du 23 déc. : au plan 2, la caméra recule pour de bon (tout le décor dans le même monde) ; au plan 5, `cerf.js` pose le vrai cerf du chapitre III (sources `44-p3-boss.js` et `45-p3-corps.js`, reprises telles quelles par `build.py`) à contre-jour. Au codage : cerf à mettre en commun, jamais recopié.

## Gestes de combat
- `combat.js` rejoue un vrai bout de combat à graine fixe (Veilleur qui pare juste) : Avant et Après reçoivent les mêmes menaces. `page.js` s'en sert quand `PLA.combat` existe.
- `gestes-voix.js` (`voix-gestes` → `c2-voix-gestes.html`) : salve, pluie, rage des reflets. Dessin seul, tout part de `t0`, `tl`, `ti`. Le corps ne devance jamais l'orbe (élan calé sur le chemin parcouru) ; `P.cib` = place d'un poignet, `P.tien` = main collée à l'orbe. Au codage : garder l'ordre des appels à `parity`, sinon les orbes changent de point de départ.
- Déjà au niveau, pas touchés : plainte, Cri, danse des miroirs.
- `crans.js` (gestes et contres de l'Ancien) : il arme cran par cran, lâche d'un bloc et s'arrête net. `ancien-bras.js` (gestes, contres et défaite, `RIG` dans le dessin) : chaque bras est monté dans sa cloche d'épaule (axe sous la calotte, bras qui sort par l'ouverture, cloche qui tourne d'un bloc avec lui ; ordre : cloche et creux, haut du bras, face avant de la cloche), le coude pend toujours, la plaque et le tissu sont rivés sur la cloche lointaine, derrière le buste et la tête.
- `ancien-torse.js` (gestes, contres et défaite, `RIG`) : le buste est rallongé (`CHR`) pour porter toute la déchirure, posée sur sa surface ; rivets, plaques, fuites et cœur tournent ensemble (`TORS`). La tête a un cou de fer (`COU`) et un collier rivé au buste, elle avance et recule avec lui. Au codage : reprendre aussi la carcasse et les scènes qui dessinent l'Ancien, sinon le torse change d'une scène à l'autre.
- `gestes-ancien.js` (`ancien-gestes` → `c2-ancien-gestes.html`) : coup de pied, harpon (lancer, chaîne halée, reprise), glas (il frappe sa cloche du poing). `MG.corps(st)` donne torse, bassin, mains ; le harpon en vol et sa pointe restent ceux du jeu. Le cœur solidaire de la défaite y est repris. Coup d'ancre et Lame de fond pas touchés.
- `gestes-phare.js` (`c2-phare-gestes.html`) : foudre (la lumière monte dans la prise du tentacule jusqu'à la lampe, qui recule au tir), pièces lancées (deux bras à tour de rôle arrachent, lancent et rattrapent les anneaux ; la trajectoire est relue sur `pierre`), récifs (l'épaule tient, le coude plie, le poing lève puis enfonce le harpon à `t0`), faisceau (la tour se tord avec la lampe). Fouet et vague pas touchés.
- `gestes-fond.js` (`fond-gestes` → `c2-sans-fond-gestes.html`) : posture `F(t)` (place, penche, étirement, jupe, gueule) lue sur les menaces ; `NV.G2` la passe à la déformation commune `D`, les bras la reçoivent 0,13 s plus tard. Cloches : recul puis plongée à chaque coup (`coup`). Ancre : la racine du bras suit le côté où elle se trouve (`cote`). Tempête de cloches pas touchée.
- `combat.js` : `suite:'trap,burst'` choisit une vraie série du jeu par ses sorts, dans l'ordre.
- Rages du Phare (`phare-rages` → `c2-phare-rages.html`, même `gestes-phare.js`) : Nuit (`nuit()` lit la fenêtre sur les menaces ; la tour se tasse, plonge en se vissant, deux lames du mur d'eau du jeu s'ouvrent autour d'elle ; chaque lampe est le leurre d'un bras, `leurre` et `ras` ; elle remonte comme un ressort et pousse le mur à `ts`), Morse (torsion et recul).
- Rages de la Sans-Fond (`fond-rages` → `c2-sans-fond-rages.html`, même `gestes-fond.js`) : Gouffre (`gr` gonfle le manteau autour de la gueule, `bou` fait suivre la gueule), crachats, ronde (`prep`, `ronde` : un bras par cloche, celles de derrière passent derrière elle), roue, Glas (`sl` : elle s'abat sur la cloche à `tl`, `tient` : deux bras la serrent). `fin:1` dans `combat.js` donne le vrai Glas chevauché ; la planche s'arrête à 31,7 s, avant la mise à mort. Au codage : la fermeture dessinée de la gueule dure 0,18 s après `tb`, la fenêtre de jeu ne change pas.

## Contres
- `contres-kit.js` (`CK`) : la boîte commune (éclats balistiques, vagues dos à dos avec `lameOn`, cassures droites, chasse d'air en cône). Ni étoile, ni anneau fermé, ni voile blanc. Tout est fonction du temps depuis l'impact. Durées et impacts : `R_CNT`, inchangés.
- `contres-voix.js` (`voix-contres`), `contres-ancien.js` (`ancien-contres`, avec le geste de corps du coup d'ancre), `contres-phare.js` (`phare-contres`, avec le corps du fouet et de la vague). `BR` = geste de bâton par contre, `TO` / `tour` = réaction du corps.
- Phare : `plie` dessine la tour une fois hors écran puis la repose par bandes, décalées selon la hauteur (table `PLI`) : tout ce qui y est accroché suit, les pieds tiennent. Bandes au pixel entier, regroupées : c'est ce qui la garde légère.
- `contres-fond.js` (`fond-contres`) : neuf contres de la Sans-Fond. Le corps passe par la posture commune de `gestes-fond.js` (table `CO`), les pièces rendues par `PIE` : leurs bras les suivent. Pas de contre au Glas : le jeu enchaîne sur la mort.
- `tenirs-fond.js` (`fond-tenirs` → `c2-tenirs.html`, bâti sur le jeu actuel, sans `C2_SITE`) : tenirs de la Sans-Fond et faisceau géant du Phare. Cloche-piège et piège de la tempête : `VOL` (elles se referment, puis arrêt de 0,35 s avant le premier coup, au lieu de 0,55), `coup` (lames d'eau ouvertes au lieu des anneaux), `ombres` (au lieu du cercle au sol). `FACILE` : durées à tenir en Facile. Gouffre : l'aspiration part 0,44 s avant le tenir au lieu de 0,52 (Normal). `MG` est un nombre dans `P4DA` : y passer par `G_TN`.
- Coup critique (points bleu-vert, petite étoile blanche) : effet commun de `shared/`, pas touché ici.

## Rondes de la Voix
- `ronde-voix.js` (`voix-ronde` → `c2-voix-rondes.html`) : la ronde d'éclats qui finit ses deux rages (menace `cwave`). Orbite reprise du chapitre III (`src-c3-cerf-gestes/lecture.js`) : `z` < 0 = derrière le Veilleur, peint avant lui, petit et sombre ; `z` > 0 = devant. Instants `t0`, `tl`, `ti` inchangés. `RO.passe(true,true)` avant la Voix, `RO.passe(true)` avant le Veilleur, `RO.devant(th)` avec les attaques. `th.dbl` (Difficile) : deux rondes en sens inverse.
- `contres-voix.js` : les orbes parées tournent sur la même orbite (`orbites` rend `z`, `MG.perles(true)` = la part de derrière).
- Ces planches partent du jeu d'avant le codage de l'Ancien : `C2_SITE=<fichier> python3 build.py …` avec `git show 6879209:site/ch2/index.html`.
