# C7, phase I : la montée dans le jeu (27 décembre 2026)

La phase I se joue de bout en bout, d'après les planches validées (`2026-12-26-c7-salles-montee.md`, `2026-12-26-c7-combos-montee.md`). Kevin, 27 décembre : « tu lanceras le codages et la fusion de ce que tu veux au reset ». Tour VII fermée au public et absente de l'APK, de l'exécutable et de l'archive itch.io.

## Appliqué (déjà décidé)
- Six salles, quatorze combos, un tiré au sort par salle ; six PV pour la tour, un par contre, ni rage ni ultime.
- PV du Veilleur : 6, 4, 3. Ils ne remontent pas d'une salle à l'autre. Un geste raté coûte 1 PV, le combo va au bout, le même recommence. Percer manqué : rien de perdu, le combo recommence.
- Défaite : on repart de la première salle, lanternes éteintes, PV rendus, mêmes combos.

## Écarts avec les planches
- **Les six lanternes en haut de l'image** sont 53 px plus bas : à leur place, les boutons de phase du jeu les cachaient. Les planches n'avaient pas ces boutons.

## Proposé, à valider en jouant
- Après une défaite, on reprend sans l'intro ni l'entrée ; une apparition déjà vue est plus courte.

## Le dessin vient des planches par un outil
- `10-montee.js` (1,8 Mo) est fabriqué par `tools/c7_montee.py` à partir des planches, comme les scènes du C6 : jamais retouché à la main. Il contient donc le dessin des six géants, déjà présent dans leurs chapitres.
- Conséquence sur les contrôles : ses compteurs entrent tels quels dans les écarts connus (`tests/pieces.json`, `tests/da-baseline.json`, `tests/squelette-ecarts.json`). Ce sont des plafonds, pas une exemption : un dessin de plus échoue.
- **Poids mesuré** : 17 Mpx recopiés par image et 215 Mo de calques dans la salle du Colosse. Le plus lourd jusqu'ici était le C6, phase II : 4 Mpx et 89 Mo. Limite voulue : 3 et 20. À essayer sur le Redmi avant d'ouvrir la tour, à alléger si ça saccade.

## Pas fait
- Septième palier (la fenêtre, le calme), intro, menu et fin dessinés : pas de planche dans le style du temple.
- Textes encore « À ÉCRIRE » : à proposer à Kevin.
- La vague de l'Ancien est encore en aplats : elle prendra la nouvelle vague commune.
- Phases II et III : la base du modèle, en blocs gris.
