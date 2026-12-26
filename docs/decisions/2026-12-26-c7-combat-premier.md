# C7, phase II : le combat contre le Premier

26 décembre 2026. Planche `docs/planches/c7-p2-premier.html` (PR 641), validée par Kevin : « du coup ok premier », puis « 641 fusionne » après les trois derniers effets. Mode d'emploi et tables de temps : `docs/planches/src-c7-p2/LISEZMOI.md`. Rien n'est encore codé dans le jeu.

## Le Premier
- La salle du sommet validée ne change pas (« ma salle parfait »).
- Son arme est une hallebarde, qu'il prend en se levant du trône ; sa lanterne pend à sa ceinture. L'esprit blanc porte la même hallebarde. Cela remplace l'épée de `2026-12-25-c7-esprit-blanc.md` ; l'ombre qui gagne l'arme, puis le corps, ne change pas.
- Ses symboles sont tissés dans l'étoffe, l'ourlet du manteau repose au sol derrière le talon.

## Les gestes (« ça me semble ok pour les sorts »)
| Sort | Gestes |
|---|---|
| Chaîne | sauter, tenir |
| Éclats | bloquer deux fois, tenir, relâcher |
| Rayon | tenir, sauter |
| Cloche de lumière | sauter, tenir, relâcher |
| Première rage | bloquer, feinte, tenir, sauter, percer le poignet |
| Deuxième rage (Difficile) | sauter, tenir et relâcher, bloquer, feinte, tenir, percer le dos |
| Ultime | bloquer, tenir, feinte, sauter, tenir et relâcher, percer la poitrine ; en Difficile, marteler avant de percer |

- Facile : aucune feinte, pas de deuxième rage. Normal : deux sorts au plus par enchaînement. Difficile : il pare aussi.
- Feinte : une image transparente de l'esprit nous traverse, lui ne bouge pas. Le vrai coup a l'arme noire, la lueur violette et l'ombre au sol. Bloquer l'image coûte 1 PV.
- Percer s'ajoute aux autres gestes et conclut chaque rage.

## Les effets
- Feu, explosions, poussière, vortex, coup reçu, saut et marteler sont ceux de tout le jeu ; seuls les tons sont à lui (`effets.js`).
- Un coup soulève les vraies dalles. Ce qui est arraché au décor ne revient pas ; le bloc de balustrade est repris au sol au sort suivant.
- Dôme tenu : le sort passe par-dessus ou l'entoure, jamais dedans. Chaque raté est montré sur la planche.

## Au codage
- Reporter `retouches.py`, `SL.voyage` et `piles` dans les dessins communs.
- Tenirs plus courts en Facile.
- Mesurer la cloche de lumière et l'ombre sur le Redmi : environ 20 % de plus par image que les anciens dessins, sans carte graphique.
