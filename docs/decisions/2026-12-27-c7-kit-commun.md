# C7 : un seul kit de dessin pour le Premier et l'Umbryn

Demande de la Direction, 27 décembre 2026, une fois la phase III entière. Rien ne change à l'écran ni au jeu.

- Avant, `11-premier.js`, `13-umbryn.js`, `14-umbryn2.js` et `14-umbryn-final.js` portaient chacun leur copie des matières, des corps, du décor et des sorts. Le commun est maintenant dans `10-kit7.js`.
- Un seul outil, `tools/c7_kit.py`, refait les cinq fichiers. `c7_premier.py`, `c7_umbryn.py`, `c7_umbryn2.py` et `c7_umbryn3.py` ne gardent que leurs crochets.
- Règle : une déclaration entre dans le kit si deux dessins au moins ont exactement la même et que tout ce qu'elle cite y entre aussi. Une version différente reste dans son fichier.
- Chaque dessin a son exemplaire du kit (`C7K_`) : le texte est partagé, jamais l'état. Rien ne passe d'une partie à l'autre, et rendre la mémoire se fait comme avant.

## Mesures (main 209b4cf, puis ce lot)
| | Avant | Après |
|---|---|---|
| Les dessins (fichiers sources) | 2,67 Mo | 1,73 Mo |
| La page du chapitre | 4,92 Mo | 4,04 Mo |
| Images en mémoire, le Premier | 23,4 Mpx | 23,4 Mpx |
| Partie 1 | 27,5 Mpx | 27,5 Mpx |
| Partie 2 | 32,0 Mpx | 30,2 Mpx |
| Partie 3 | 34,3 Mpx | 32,6 Mpx |

Les images en mémoire sont celles de toute la page, relevées une seconde et demie après le début du combat, les parties ouvertes l'une après l'autre.

Images : 1 549 comparées au point près, toutes identiques. Combats entiers joués par robot, mêmes instants, même hasard : Normal au format téléphone (920), Difficile en 1600 x 900 (629). Facile n'a pas été comparé en images.

## Plafonds des contrôles
Le kit reçoit les plafonds de ce qu'il contient (halos, dessins, tracés cernés, lignes recopiées) ; ceux des quatre fichiers baissent. Halos : 219 avant, 123 après. Aucun dessin neuf.

## Reste
`10-montee.js` (1,9 Mo, phase I) garde ses propres copies : hors de ce lot.
