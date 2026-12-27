# C7, phase I : la montée dans le jeu (27 décembre 2026)

La phase I se joue de bout en bout, d'après les planches validées (`2026-12-26-c7-salles-montee.md`, `2026-12-26-c7-combos-montee.md`). Kevin, 27 décembre : « tu lanceras le codages et la fusion de ce que tu veux au reset ». Tour VII fermée au public et absente de l'APK, de l'exécutable et de l'archive itch.io.

## Appliqué (déjà décidé)
- Six salles, quatorze combos, un tiré au sort par salle ; six PV pour la tour, un par contre, ni rage ni ultime.
- PV du Veilleur : 6, 4, 3. Ils ne remontent pas d'une salle à l'autre. Un geste raté coûte 1 PV, le combo va au bout, le même recommence. Percer manqué : rien de perdu, le combo recommence.
- Défaite : on repart de la première salle, lanternes éteintes, PV rendus, mêmes combos.

## Écarts avec les planches
- **Les six lanternes en haut de l'image** sont 53 px plus bas : à leur place, les boutons de phase du jeu les cachaient. Les planches n'avaient pas ces boutons. Accepté par la Direction le 27 décembre (Kevin lui laisse le choix des fusions) ; Kevin ne l'a pas validé lui-même.

## Proposé, à valider en jouant
- Après une défaite, on reprend sans l'intro ni l'entrée ; une apparition déjà vue est plus courte.

## Le dessin vient des planches par un outil
- `10-montee.js` (1,8 Mo) est fabriqué par `tools/c7_montee.py` à partir des planches, comme les scènes du C6 : jamais retouché à la main. Il contient donc le dessin des six géants, déjà présent dans leurs chapitres.
- Conséquence sur les contrôles : ses compteurs entrent tels quels dans les écarts connus (`tests/pieces.json`, `tests/da-baseline.json`, `tests/squelette-ecarts.json`). Ce sont des plafonds, pas une exemption : un dessin de plus échoue.
- **Provisoire.** Plafonds acceptés par la Direction le 27 décembre, pas validés par Kevin, pour le seul Chapitre VII ; les autres chapitres ne bougent pas.

## La tour VII reste fermée tant que les salles sont trop lourdes
Le plus lourd du jeu jusqu'ici est le C6, phase II : 4 Mpx recopiés par image et 89 Mo de calques. **La tour ne s'ouvre pas tant que chaque salle n'est pas revenue près de ces chiffres** ; les plafonds redescendent à ce moment-là. L'allègement est un lot à part.

| Salle | Mpx par image | Mo de calques |
|---|---|---|
| I, le Colosse | 17 | 215 |
| II, l'Ancien | 24 | 220 |
| III, le Cerf | 23 | 238 |
| IV, le Scribe | 17 | 213 |
| V, le Désenchaîné | 21 | 212 |
| VI, le Dragon | 29 (41 au pire) | 190 |

Mesuré en Normal, une fois par salle, sans jouer, format téléphone : moyenne sur 8 secondes de combat (la salle I par `tests/squelette.js`, sur 9). Temps par image et Redmi : pas mesurés.

## Pas fait
- Septième palier (la fenêtre, le calme), intro, menu et fin dessinés : pas de planche dans le style du temple.
- Textes encore « À ÉCRIRE » : à proposer à Kevin.
- La vague de l'Ancien est encore en aplats : elle prendra la nouvelle vague commune.
- Phases II et III : la base du modèle, en blocs gris.
