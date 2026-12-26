# C6 : les effets en mouvement (26 déc. 2026)

Suite de la relecture en images (points 1 à 14 du fil de contrôle). Temps, dégâts et formes des sorts inchangés : seule la matière change.

- **Pierres tombées** : en tas de tailles et de distances différentes (`tasP`, `eboulis`), jamais en rang.
- **Feu** : un foyer à plusieurs langues qui se fond au pied et éclaire ce qu'il touche (`foyer6`) ; sur Vharos il suit les vrais bords du corps (`bordsF`), même quand le sort suivant a commencé.
- **Poussière, souffles, jets, déchirure du ciel** : la poudre commune (`LB.voiles`) à la teinte du sort (`voil6`). Ni ruban plat, ni feston, ni rond, ni trait.
- **Lumière** : `K6.faisceau`, cuit une fois, fondu sur les côtés et au bout ; il remplace tous les triangles (intro, contres des trois phases).
- **Intro** : la poussière de la rue sort de la porte par paquets, chacun à sa distance.
- **Dalles** : plus de contour noir autour d'une dalle entière après une cassure.
- **Écran allongé** : une toile de travail se repose avec `LB.plein.raw(c)`, jamais `setTransform(1,0,0,1,0,0)` ; sinon le Veilleur éclairé et le dragon en vol sautent d'une aile (100 px).
- **Contre simple** : la matière qui vole prend la teinte du boss (`MAT6`, `20-combat.js`).

Coût par image : comme avant (déchirure cuite en deux calques).

## Les rayons et les jets à marteler (relecture de la Direction)
- Une seule recette pour tous (`17-pousse.js`) : `filJ` donne le fil, `bandeC` le remplit de voiles, `flammeJ` couche les langues, `rejailJ` fait rejaillir le front, `choc6` ouvre le contact en gerbe. Plus de bande à bord net, de trait en spirale ni de fleur de pétales.
- Le rayon noir (`rayonU`) : fumée au bord, torsade peinte qui passe derrière puis devant, noir plus profond au milieu.
- La lumière du Veilleur a la même matière, en or (ton `or` de `TM`, `17-masse.js`).
- Tant qu'aucun dôme n'est levé, un jet craché arrive sur sa poitrine (`cogne`) ; il ne se courbe que sur la vitre.
- Temps, gestes et dégâts inchangés.
- L'explosion des contres (`deflagre`, `boule6`) et les coups de lanterne du Doyen (`explose`) suivent la même recette : voiles du sombre au clair, langues qui en sortent, grains. Plus de pétales plats. Mêmes temps, même taille.

## Toit de la tour VI (Kevin, 26 déc.)
Le dessous du toit et des corniches était peint après le mur : il mangeait le haut de la chambre de la cloche. Dans `tour6` (`shared/js/33-bati.js`), `sous()` le peint avant le mur : il ne reste que le débord, et les corbeaux se voient. Vaut pour l'intro, le combat et la fin, au C5 et au C6.
