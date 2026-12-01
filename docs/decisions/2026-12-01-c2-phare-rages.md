# 2026-12-01 · Chapitre II, phase III : refonte des rages du Phare (trois étapes) et Rouille unique de l'Ancien

Branche `c2/phare-refonte-rages`. Classe logique + visuel. Périmètre : `chapters/ch2-silent-bells/` seulement, rien dans `shared/`.
Règles tenues : aucun mot à l'écran, aucune aide visuelle ajoutée, fenêtres et dégâts du jeu (tap = fenêtre du geste ; maintien = `ta`..`tb`), récupération du jeu, mêmes rythmes en Facile, Normal et Difficile (aucun multiplicateur), aucune attaque ordinaire supprimée. Les six rages gardent leur contre de rage actuel (foudre de la forme I, contres de rage de la Sans-Fond). Réglages dans les tables : `BEACON_FX` (`40-boss-drowned-beacon.js`), `CINE_FALL` (`52-cine-phases.js`).

## Étape 1 · partie 1 (le Phare)
- **Rage 1, Nuit du Phare** (`BEACON_FX.night`) : il plonge (`dive`), noir ; les lampes rôdent sous l'eau et jaillissent une à une, chacune tire son éclair (taps inchangés : `n` et `lit` de `PHARE_DIFF`) ; puis un balayage au ras de l'eau (maintien, `sweep`) et un **mur d'eau** (nouveau maintien, `wall`, même course que la vague du Phare). Il remonte pendant le mur (`rise`).
- **Rage 2 (Difficile), Morse** : mer plate et noire. Long : il tourne tout entier, le faisceau creuse un sillon dans la mer (maintien inchangé). Courts : les lampes claquent, une colonne d'eau se lève sur le Veilleur ; elles restent debout et retombent ensemble à la fin (`morse.fall`, dessin seul). Menaces et instants inchangés.
- **Ultime** : les balayages actuels, puis il se dresse (`dazzle.giant.rise`) et verse un faisceau géant à maintenir (`giant.hold`, 1 s) ; la lanterne boit le faisceau. Le sort reste `dazzle` (même contre).
- **Bug de bord (Nuit)** : cause = le voile de la Nuit était un rectangle du repère maquette, dessiné dans le repère de la tour décalé de `LX-686` = 74 px à droite et de `ACT_DY + GY-424` = 38 px vers le bas : bande nue de 54 px à gauche et 18 px en haut (plus le tremblement). Correction : voile en repère écran plein canevas (`pleinCadre`, même opacité .72) ; le décor pose aussi un fond plein canevas sous tout (quatre bords couverts, tremblement et zoom compris). Noirceur et rythme inchangés.

## Étape 2 · passage forme I → forme II (cinématique `3:p2`, 12 s, une seule scène ; correction du 1er décembre 2026, remplace les 7 plans)
1. Toutes les pièces du Phare s'effondrent au sol, de la plus haute à la plus basse, et restent visibles (aucune ne disparaît ni ne s'efface) : places de la mort A12 (`CHUTE`) et, pour la souche et les autres, couchées entre elles (`SOL`, `43-sans-fond-da.js`).
2. Au milieu, la caisse (la cage de la lanterne), la Sans-Fond dedans : elle pousse, la caisse tremble.
3. Elle s'en extirpe avec le mouvement de l'ancienne transition (maquette A12 `transition`) : hissées par à-coups, deux bras agrippés au sol, filaments visqueux qui cassent, ouverture avec dépassement, montée à sa place.
4. Elle ramasse les pièces une à une, là où elles sont (un bras va chercher chacune, de la plus proche à la plus lointaine, et la porte à sa place) et se bâtit telle qu'au combat (pose de départ de la forme II).
5. Retour au combat. Bandes cinéma, aucun mot ajouté (titre « La Sans-Fond » inchangé, à l'ouverture). Le tissu bleu reste au sol en arrière-plan. Temps : `CINE_PH.p2` (`52-cine-phases.js`).

## Cinématiques d'entrée et de fin de la phase III (maquettes A16 et A12, code de dessin porté)
- **Entrée (A16, 13,8 s)** : `DA3().entree` (`41-beacon-da.js`), code de la maquette `transformation` porté tel quel : la carcasse telle que la phase II la laisse (`GIT`), le cœur s'allume, la Sans-Fond jaillit, ses tentacules prennent chaque pièce là où elle est et bâtissent le Phare ; l'Ancien n'est jamais reconstitué (l'ancien rendu redessinait l'Ancien debout pendant 1,5 s : supprimé). Premier faisceau de la maquette ; le geste appris (dôme tenu, `CINE_P3.guard`), le titre et la voix d'écran restent ceux du jeu.
- **Retours du 1er décembre** : (1) le KO de la forme I est dessiné avec la tour du combat (plus l'ancien rendu), et la transition commence par cette même tour avant l'effondrement : plus de coupure ; (2) Gouffre : les cloches ne sont avalées que pendant l'aspiration ; ensuite elles remontent du fond de la gueule et sont crachées, sans être réaspirées ; (3) vrai coup de grâce de la partie 2 : la cinématique de fin rejoue la mort A12 entière (le Veilleur lève son bâton, chaîne d'éclairs, colonne d'or, fêlures, chute, Rémanence, lumière rendue à la lanterne), à partir de l'état laissé par le Glas (pièces au sol, elle à cheval sur la grande cloche) : 20,8 s ; (4ter) Glas : les glas avaient disparu de l'assaut final (une ligne mise en commentaire par erreur : le maintien seul suffisait), rétablis ; leur annonce est plus visible : la cloche se balance dès l'annonce, s'embrase, un anneau se resserre sur elle, puis une onde plus épaisse et cernée de sombre file vers le Veilleur (`GLAS_FX`) ; (4bis) cartes de la phase III (entrée, défaite) : le Phare et la Sans-Fond du combat, plus jamais l'ancien dessin ; (4) Glas raté : pendant le rugissement de la relance, elle ramasse ses pièces et remonte à sa place, puis tout retombe (plus de saut d'image ni de temps mort figé).
- **Fin (A12)** : la mort `mortCombat` portée telle quelle (`DA4().mort`), jouée en entier depuis la cloche chevauchée, puis fondu et le plan final `planFinal` (`DA4().planFinal`, 8 s, bandes cinéma, caméra serrée sur la fêlure puis lent recul). Elle enchaîne sans coupure après le nouveau final du Glas : en combat, les pièces tombent aux places de `CHUTE`, la grande cloche est fêlée (plus effacée) et couchée à sa place, la Sans-Fond finit au sol en `TX-40` ; la cinématique reprend exactement cet état. Sons : ceux de la maquette, mêmes instants décalés de 7,5 s. Durée : 13,3 s.

### Écarts avec les maquettes A16 et A12
- Décor, Veilleur et Sans-Fond : ceux du jeu (A19, `drawHero`, Sans-Fond de #219) ; le Veilleur et le décor des maquettes ne sont pas dessinés. Le dôme du geste à l'entrée est celui du jeu.
- Caméra : celle du jeu à l'entrée (recul `CINE_P3`, proche de celui de la maquette : zoom 1,7 sur le Veilleur au lieu de 1,75 sur x 330) ; plan final : la caméra de la maquette, bornée au cadre.
- Repère : tour posée en `LX`, `GY` (une translation, comme en combat) ; le Veilleur du jeu reste en `HX` (la maquette le pose 32 px plus à droite).
- Mort : jouée en entier ; seules les pièces sont déjà au sol (le Glas les a fait tomber) et elle part de la grande cloche au lieu du centre de la tour ; seule la grande cloche tombe à sa place. Le Veilleur marche vers la cloche par `S.heroDX` (sans jambes de marche).
- Silhouette à contre-jour : non reprise dans la transition (calques par image trop lourds sur mobile) ; le plan final calcule silhouette et liseré une seule fois.
- Tissu bleu : à l'entrée, la cape reste au sol assombrie (maquette) ; ailleurs (transition, mort, plan final) c'est le lambeau du jeu, au sol en arrière-plan ; jamais dans le Phare.
- Flashs (`eclair`) en repère écran, pour couvrir tout le cadre ; vignette : celle du jeu.

## Étape 3 · partie 2 (la Sans-Fond)
- **Rage 1, Le Gouffre** (maquette c2-grands-sorts-fx `SC.p4`, `BEACON_FX.gulf`) : maintien (grande aspiration, 3 cloches avalées, `hold` 1,2 s), la gueule claque, puis 3 cloches recrachées à bloquer (taps, la dernière la plus grosse). Remplace l'ancienne pluie de petites cloches comme rage 1 ; contre de rage inchangé (sort `rain`).
- **Rage 2 (Difficile), Pluie de cloches** : ronde de cloches autour d'elle, lancées une à une au rythme de l'ancienne pluie (`BEACON_FX.rain.pattern`, `PHARE_DIFF.rain`), chacune revient à sa place ; puis la ronde devient une roue de lumière qui roule sur le Veilleur (maintien, `BEACON_FX.wheel`). La grosse cloche n'est plus dans la rage (elle reste dans la rotation). Contre de rage inchangé (`bell`, rage 2).
- **Ultime, Glas** : elle laisse tout tomber au sol, chevauche la grande cloche et la fait sonner ; glas de plus en plus lents (taps inchangés), puis maintenir et relâcher (implosion inchangée).
- **Fin** : l'onde d'or brise la cloche sous elle, elle tombe dans ses débris, la lumière volée revient à la lanterne ; puis la fin actuelle du chapitre (KO, cinématique de mort).
- **Ancre** : au premier coup (le maintien), l'ancre tournoie, rase le Veilleur et le dépasse, puis remonte par l'arrière : le geste se lit comme un balayage à tenir. Instants inchangés.

## Ancien (phase II) · la Rouille, sort unique (demande du 1er décembre 2026)
- La rage 1 est la **Lame de fond** de `main` (PR #220, `docs/decisions/2026-11-30-c2-grands-sorts.md`) : reprise telle quelle à la fusion ; la version écrite sur cette branche avant la fusion est abandonnée.
- **Rouille** : sortie de la rotation (où #220 l'avait mise) ; lancée une seule fois, en premier sort une fois la rage 1 passée (boss touché), dans les trois difficultés (`!S.rust`, `P1`). Contre raté : le nuage reste, le sort suivant est tiré au hasard. Elle garde son contre. Aucune exception à la relance de rage (`LB.rageState`).

## Voix Creuse (phase I) · des orbes menaçantes (demande du 1er décembre 2026, visuel seul)
- Dessinées par-dessus l'orbe commune (`LB.drawOrb`, `shared/` non touché : le Tutoriel garde la sienne) : couronne d'épines qui tourne (vitesse selon le type), œil à pupille fendue qui s'ouvre pendant la charge et fixe le Veilleur, traînée en lambeaux derrière une vraie orbe, départ hésitant (léger tremblement) puis accélération. Réglages : `ORB_MENACE` (`64-prologue.js`).
- Inchangés : instants d'impact, fenêtres, couleurs des trois vitesses ; une illusion reste creuse (épines pâles en pointillé, œil vide, sans traînée ni ombre), une vraie orbe reste pleine avec son ombre.

## Ripostes et contres des trois phases (demande du 1er décembre 2026)
- Constat : la lumière frappait le boss 0,32 à 0,42 s après le début de la riposte, et les contres de rage (1,25 s de charge dans les maquettes) étaient comprimés dans ce même temps ; arrêt sur image 0,11 s ; l'Ancien n'avait qu'un arc et un petit impact.
- Temps (`R_CNT`, `16-update.js`) : riposte ordinaire, impact à 0,55 s (celui des maquettes), durée 1,3 s ; harpon 0,7 / 1,7 s ; contre de rage (et contre final du Phare) : impact à 1,25 s, durée 2,2 s. Mêmes valeurs dans les trois difficultés. Les dessins des maquettes (Phare, Sans-Fond) se jouent ainsi à leur vitesse d'origine ; ceux de la Voix sont recalés sur l'impact réel (`cnt2k`).
- Ressenti : arrêt sur image 0,16 s (rage 0,25 s, coup fatal 0,25 s), flash un peu plus fort, petit zoom sur le boss à l'impact, ralenti juste avant l'impact d'un contre de rage, son de charge au départ d'un contre de rage et résonance propre au boss après l'impact (`SHOCK`, `RIPOSTE_FX`).
- Lisibilité : le Veilleur lève son bâton jusqu'à l'impact puis frappe ; la lanterne s'embrase au départ. Pas de trait de lumière commun (essayé puis retiré le 1er décembre : il rendait tous les contres semblables) : chaque contre garde son propre dessin.
- Ancien : impact plus chaud et plus large, fêlures d'or sur le cœur, cloche de tête qui sonne, gerbe de rouille, plus une touche par sort (`KING_HIT`, `64-prologue.js`).
- Inchangés : fenêtres, dégâts, récupération. Effet sur le rythme : la pause après un contre réussi s'allonge d'environ 0,3 s (ordinaire) et 1,2 s (rage).

## Facile, partie 2 : moins d'anneaux (demande du 1er décembre 2026)
- Anneaux de la tour lancés : Facile 3 avant et après la première rage (Normal et Difficile : 3 puis 5) ; tirs de la Tempête de cloches : Facile 3 (Normal et Difficile : 5). Nombre d'éléments seulement (règle « Difficulté et chapitres ») : écarts entre les coups inchangés. Réglages : `PHARE_DIFF.ring`, `PHARE_DIFF.storm`.

## Phase III : le boss montre ses blessures (demande du 1er décembre 2026, visuel seul)
- Comme le Colosse du Chapitre I : chaque gros contre (contre de rage) laisse une marque qui reste jusqu'à la fin de la forme (`S.woundTs`, `WOUND_FX`, `41-beacon-da.js`).
- Partie 1, le Phare : une pièce se détache, tombe sur le récif et y reste (1re blessure : la grande cloche du sommet ; 2e, en Difficile : l'ancre). Places de la transition : celle-ci part avec ces pièces déjà au sol.
- Partie 2, la Sans-Fond : une pièce de sa ronde tombe et reste au sol devant elle (1re blessure : un bras ; 2e : un joug ; pas les pièces de ses attaques), deux petites fentes de lumière de plus sur son manteau par blessure, et sa lumière baisse à la 2e (`WOUND4`, `43-sans-fond-da-game.js`). Écart A12 : ces deux pièces ont leur place au sol devant elle, côté Veilleur (`CHUTE`), pour se voir et rester à la même place dans le Glas et la mort.
- Essayés puis écartés : fentes de lumière sur la tour (illisibles), pièce décrochée qui pend (invisible).

## À valider
- Fatigue du maintien : `holdNeed` prend les nouveaux maintiens ; le plus long devient le Gouffre (1,2 s) au lieu de ~0,66 s : le plafond de fatigue (`fatMax`) monte d'autant pour tout le combat du Phare.
- Durées provisoires (à l'œil) : `night`, `gulf`, `wheel`, `dazzle.giant`, `CINE_PH`.
- Ripostes plus longues (`R_CNT`) : pause après un contre réussi allongée, à comparer au Chapitre I (référence).
- « La caisse » lue comme la cage de la lanterne (où vit la Sans-Fond).
- Non vérifié à l'œil ni à l'exécution des rages (smoke n'atteint pas les rages) : à juger sur l'aperçu.
