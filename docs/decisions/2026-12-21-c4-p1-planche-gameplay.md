# C4 P1 · Les Frères de givre : planche de gameplay validée (Kevin, 21 déc. 2026)

Planche : `docs/planches/c4-p1-gameplay.html` (sources `docs/planches/src-c4-p1-gameplay/`, qui réutilisent `src-c4-p1/` sans copie). Une prise continue, 13 plans. Complète et corrige `2026-12-21-c4-p1-gameplay.md` ; rien n'est codé.

## Ce que la planche fixe
- Règle de lecture : ce qui vient au sol se saute, ce qui vient à hauteur s'évite d'un pas de côté. Un seul bouton.
- Trois gestes sur ce bouton : appui bref (saut, pas de côté, bond par-dessus une brèche), tenir (long flot de feuillets : rester au bord tant qu'il passe), tenir puis relâcher (mur de glace, grosse boule : grand saut).
- Mur de glace : sort jeté par un Frère, haut, qui lève bien à l'avance. C'est le premier sort, avant le premier Frère, en leçon sur la base du premier relâcher du C3 (`P1.learn` : le Veilleur attend au pied du mur). Il remplace le gros gel. Il revient en Normal, en marchant.
- De derrière : tenir autorisé, jamais de relâcher (trop peu de temps pour anticiper).
- Combos : longueurs du C2 et du C3, pas plus. La complexité du Normal vient des sorts eux-mêmes (gel à deux crêtes, grosse boule, mur, flot).
- Tension : jamais de long vide entre deux Frères ; brèches dans la dalle (bond qui porte en avant) et murs comblent les traversées. La tempête monte jusqu'à la porte.
- Chute dans une brèche : animation de chute, noir bref, 1 PV de moins, retour un peu avant la brèche. Pas de retour au début de la phase.
- Coup reçu : recul d'un pas en glissant, pas de contre, la lanterne de ce Frère reste entière.
- Rage 1 : barrière de trois Frères, souffle commun à tenir qui repousse le Veilleur, 3 blocages, cadre resserré, contre par l'élan du C1.
- Rappel (Difficile) : le Frère dépassé se retourne et rejoue son coup de derrière.
- Rage 2 (Difficile) : le chœur. Trois Frères dépassés se remettent en marche derrière le Veilleur, un front de glace dans leur dos, et lancent ensemble (trois sillons, gerbe de trois lances, flot de trois registres à tenir), les sorts de devant intercalés.
- Ultime : trois déferlantes en pans de glace (basse, mur avec passage au bord, basse), puis la dalle se fend et un double gouffre s'ouvre : deux bonds, puis le contre final.
- Frères espacés d'environ une demi-largeur d'écran ; l'entrée validée (Frères serrés) devra s'y raccorder.

## À respecter au code (demande de Kevin à la validation)
- L'ensemble doit être vivant : micro-mouvements des Frères et du Veilleur, fluidité des sorts, vie dans le décor (fanal qui bouge, oiseaux, etc.).
- Réglages de la planche (`K` dans `gameplay.js`) : indicatifs, à reporter dans une table du chapitre. La pastille d'appui et le resserrement du cadre de la planche servent à la lire ; le cadre suit `LB.fx.temps`.
- Marche continue, bond, chute : besoins moteur à écrire dans `DEMANDES.md` au moment du code.
