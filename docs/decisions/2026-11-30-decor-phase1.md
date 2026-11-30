# 2026-11-30 · Chapitre II, phase I : nouveau décor, salle close au pied du phare de pierre

Branche `c2/bloc-retours` (PR 216). Classe visuel. **Remplace** le décor vivant des fenêtres (2026-11-30-decor-vivant-phase1.md : mer, houle, mâts, brume marine, grosse vague, reflet de lune, petites arches) et l'ancien fond de la salle (A14). Aucun texte, aucun effet sur le jeu, aucun tirage du combat. Réglages PROVISOIRES : tables `DECOR`, `WINCH`, `ROPES`, `HALL_DRIPS` (`24-backgrounds.js`), `FRZ` (`44-counters-help-frame.js`).

## Décor (couche fixe pré-rendue `mirFrame`)
- Inchangée : la grande arche lumineuse derrière la Voix (seul grand point lumineux avec la lanterne), ses claveaux et ses fissures.
- Centre : voûte en profondeur (deux arcs emboîtés, sombres) entre deux piliers de pierre avec base et chapiteau. Au-dessus : poutre, deux supports, axe du treuil.
- Gauche : escalier massif qui monte le long du mur, loin de la trappe ; entre l'escalier et le pilier gauche, un miroir fêlé en ogive, sombre ; un petit miroir tout à droite.
- Haut de l'écran : retombées de voûte très sombres. Quelques débris bas au sol. Le mur reçoit un voile qui le garde plus sombre que les personnages et les attaques.
- Éclats de verre : le verre tombé au pied de l'arche est supprimé ; les 16 miroirs flottants servent aux sorts et aux cinématiques (positions, nombre, tirages), ils ne sont donc pas retirés mais **plus pâles** (opacité environ -35 %).

## Vie (live, sprites faits une fois, pas de dégradé ni de canvas par image)
- Treuil : la roue à huit rayons tressaute à chaque grosse attaque (montée de `S.shake`, comme les cloches) et les chaînes vibrent.
- Cordages qui se balancent lentement ; gouttes qui tombent de la voûte et ouvrent un rond sur l'eau (tout déterministe, horloge `rt`).

## Cinématique phase I → phase II
Même durée et même déroulé (instants `CINE_P1` inchangés). C'est le treuil qui ouvre la trappe : la roue se met à tourner 1,2 s avant le lever (`HATCH.pre`), les chaînes se tendent, puis les battants sont tirés par elles (0,8 s, inchangé) et restent ouverts pendant la descente du Veilleur. Les chaînes restent attachées aux battants du début à la fin (plus de chaîne qui casse : `S.hatchSnap` remplacé par `S.hatchPre`, 0..1). La descente du Veilleur par le haut en phase II n'est pas touchée.

## Contre des volées (C)
Chaque éclat esquivé file vers la lanterne du bâton, qui se charge visiblement (halo, un grain doré en orbite par éclat, anneau à chaque arrivée). Série sans faute : tous repartent ensemble de la lanterne vers la Voix, qui se fêle. Échec : la charge s'éteint (0,4 s). Dégâts, fenêtres et timings inchangés.

## Limites
Rien n'a été vu à l'écran ni mesuré sur mobile (aucun test lancé). À vérifier sur l'aperçu : lisibilité du fond derrière le Veilleur (escalier et miroir fêlé sont à sa gauche et sous lui), raccord du pilier droit avec le claveau de l'arche, hauteur de la roue sous la poutre.
