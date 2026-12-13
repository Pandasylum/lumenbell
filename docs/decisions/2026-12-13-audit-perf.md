# Audit performance et allègement des docs (13 décembre 2026)

## Mesures (Chromium sans carte graphique, bureau ; tests/soak-probe.js, tests/mem-probe.js)
- Aucune fuite : tas JS stable autour de 5 Mo après 8 minutes dans un même écran (C1 P3, C2 P3, C3 P1, P2, P3, menu C3), après ramasse-miettes forcé. Canvas, intervalles (2), écouteurs (81 à 84) et nœuds audio constants. Les boucles menu / phases (mem-probe) restent à moins de 0,5 Mo de dérive.
- La lenteur d'une fenêtre laissée ouverte vient donc de ce qui se redessine pour rien, pas d'une fuite : charge CPU/GPU constante, chauffe, limitation du navigateur.

## Fait dans cette PR
- Pause affichée : la scène est figée après 0,4 s (`LB.still`, `shared/js/10-loop.js`, appelé dans la boucle des trois chapitres ; remis à zéro au redimensionnement). Avant, un combat mis en pause (ou perdant le focus : pause automatique) redessinait tout 60 fois par seconde. Reprise et jeu inchangés. Test : `tests/pause-still.js`.
- Sondes ajoutées : `tests/soak-probe.js` (longue durée dans un écran), `tests/pause-still.js`.
- Docs : `NOTES.md` (26 Ko → 4 Ko), `docs/COMMUN.md` (31 Ko → 1 Ko), `CHANGEMENTS.md` (26 Ko → 1 Ko) allégés, anciens textes dans `archives/`. `docs/PRINCIPES.md` créé.

## Décisions (13 décembre 2026, Kevin laisse la Direction trancher)
1. Menus C2 et C3 (fond pré-rendu, éléments vivants seuls redessinés) : accepté.
2. Combats (calques fixes d'un décor fusionnés) : accepté.
   Les pistes 1 et 2 forment un seul lot perf, plus tard, après les lots visuels du C3, avec comparaison d'images avant / après (rendu identique à l'œil).
3. Menu inactif à 15 images par seconde : refusé, les menus restent fluides.
