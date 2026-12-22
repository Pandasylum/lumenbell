# C4 redessiné à la nouvelle DA : planches validées (Kevin, 22 déc. 2026)

Kevin, 8 h 13 : « valide », pour l'ensemble. Avant lui : Scribe (7 h 15), blessures (« parfait », 7 h 42), demi-tour (« ça suffit à lui donner de la consistance », 8 h 11). Rien n'est codé. Lot de la refonte (`2026-12-21-refonte-da.md`).

## Planches (avant / après)
`docs/planches/c4-p1-da.html`, `c4-p2-da.html`, `c4-p3-da.html`, `c4-cines-da.html`. Elles remplacent, pour le rendu, `c4-p1`, `c4-p2`, `c4-p3`, `c4-p1-gameplay`, `c4-p2-sorts` et `c4-cines`. Gestes, instants, textes et durées de ces dernières restent valables.
Sources : `docs/planches/src-c4-refonte/` et `src-c4-p3-sorts/`. `python3 build.py p1|p2|p3|cines <dépôt> <sortie>` ; vues de détail : `scribe`, `blesse`, `tour`. Bâties sur le commit ed2c747.

## Ce qui est retenu
- Matière peinte, bleus glacier, une seule lumière chaude (la lanterne) ; violet réservé au C6.
- **Scribe** : capuchon en pointe, cape en un seul arc, longue barbe, deux mains osseuses, lanterne éteinte à la hanche ; ses souvenirs sont pris dans une aile de plumes de glace. La première version est refusée.
- **Grand Blanc blessé à chaque rage**, comme les autres boss : une pièce casse, tombe et manque jusqu'à la fin.

| Moment | Pièce |
|---|---|
| Rage de la partie 2 (bibliothèque renversée) | museau brisé |
| Marée de feuillets (Difficile) | nageoire arrachée |
| Ultime de la partie 2 (lune dévorée) | dos ouvert, côtes à nu |
| Rage de la partie 3 | aileron tranché |
| Les yeux de la nuit (Difficile) | queue coupée |
| Dernier coup | l'aileron finit de casser |

  La lune avalée ne répare rien : sa lumière sort par le dos ouvert.
- **Demi-tour en volume**, 2.5D dessinée, sans modèle 3D : la tête part la première et passe face à nous, gueule ouverte, le corps se courbe, la queue claque en dernier. La nageoire arrachée reste du même côté du corps. Mêmes instants : ultime de la partie 2, double claquement, rage de la partie 3.
- **Sorts de la P3** (version 2) validés avec la planche : `2026-12-21-c4-p3-sorts.md` est corrigé.
- **Intro, plan 5** : lune à droite et terrasse plus basse, dans ce plan seulement, pour dégager le titre.

## À respecter au code
- Attendre la police (`document.fonts.load`) avant `LB.title` et `LB.nextCard`, sinon l'ombre du titre se décale.
- Un seul corps blessé en mémoire à la fois, recuit pendant la pause avant la rage.
- Charger l'intro et l'outro séparément. Le corps du Scribe (aile et corps) : une seule recette pour `LB.mem.keep`.
- Musiques : `2026-12-21-c4-musiques.md`.

## Mesures (serveur sans carte graphique, 1830 × 824, médiane avant → après ; jamais mesuré sur le Redmi)
| | Temps par image (ms) | Calques (Mo) |
|---|---|---|
| P1 | 38,2 → 42,9 | 16,1 → 28,7 |
| P2 | 57,2 → 48,7 | 46,7 → 34,5 |
| P3 | 62,1 → 50,9 | 95,4 → 51,3 |
| Cinés | 29,8 → 26,0 | 60,7 → 80,5 |

La P1 et la mémoire des cinés montent : à surveiller. Pendant le demi-tour (moins d'une seconde), environ 12 ms de plus que l'ancien retournement à plat.
