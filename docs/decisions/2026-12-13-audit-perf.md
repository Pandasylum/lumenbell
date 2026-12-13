# Audit performance et allègement des docs (13 décembre 2026)

## Mesures (Chromium sans carte graphique, bureau ; tests/soak-probe.js, tests/mem-probe.js)
- Aucune fuite : tas JS stable autour de 5 Mo après 8 minutes dans un même écran (C1 P3, C2 P3, C3 P1, P2, P3, menu C3), après ramasse-miettes forcé. Canvas, intervalles (2), écouteurs (81 à 84) et nœuds audio constants. Les boucles menu / phases (mem-probe) restent à moins de 0,5 Mo de dérive.
- La lenteur d'une fenêtre laissée ouverte vient donc de ce qui se redessine pour rien, pas d'une fuite : charge CPU/GPU constante, chauffe, limitation du navigateur.

## Fait dans cette PR
- Pause affichée : la scène est figée après 0,4 s (`LB.still`, `shared/js/10-loop.js`, appelé dans la boucle des trois chapitres ; remis à zéro au redimensionnement). Avant, un combat mis en pause (ou perdant le focus : pause automatique) redessinait tout 60 fois par seconde. Reprise et jeu inchangés. Test : `tests/pause-still.js`.
- Sondes ajoutées : `tests/soak-probe.js` (longue durée dans un écran), `tests/pause-still.js`.
- Docs : `NOTES.md` (26 Ko → 4 Ko), `docs/COMMUN.md` (31 Ko → 1 Ko), `CHANGEMENTS.md` (26 Ko → 1 Ko) allégés, anciens textes dans `archives/`. `docs/PRINCIPES.md` créé.

## À valider par Kevin (rien n'est modifié)
1. Menus C2 et C3 : ils recopient 6 à 11 Mpx par image à 30 images/s (menu C1 : 1,3 Mpx, une seule image fixe). Piste : calque de fond pré-rendu et seuls les éléments vivants (yeux, brume, souffle) redessinés, rendu identique à l'œil. Demande un lot « menus » avec comparaison d'images avant / après.
2. Combat : environ 50 à 140 copies de calques par image selon la phase (C3 P2 la plus chargée). Piste : fusionner les calques fixes d'un décor en un seul. Lot séparé, comparaison d'images obligatoire (DA).
3. Menu laissé ouvert très longtemps : option de passer à 15 images/s après une minute sans toucher. Changement visible, à décider.
