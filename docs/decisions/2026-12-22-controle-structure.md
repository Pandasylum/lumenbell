# Contrôle du jeu et de sa structure (22 déc. 2026)

Demande de Kevin (22 déc., 0 h 44) : une fois la refonte fusionnée, contrôler le jeu et sa structure, nettoyer, archiver, optimiser. Rendu, textes, durées et gameplay inchangés.

## Fait
- **Code mort retiré** des trois chapitres, de `shared/` et du hub : fonctions, tables et variables que plus rien n'appelle depuis la refonte. Le plus gros : l'ancien dessin du Phare et de la Sans-Fond, ses contres et ses pièces (C2, `40-p3-logic`, `47-p3-form2-logic`, `87-p3-form2-render`).
- **Doublon réuni** : les outils de dessin des deux formes de la phase III du C2 vivaient en double dans `42-p3-da` et `45-p3-form2-da` ; ils sont dans `41-p3-outils` (`P3_OUTILS`).
- **Plafonds de halos** (`tests/da-baseline.json`) : total 175 → 108. `41-p3-outils` entre avec 3, déplacés de `42` et `45`, qui en perdent 5 chacun ; aucun halo ajouté.
- **Planches remplacées par la refonte** rangées dans `docs/archive/planches/` (table de correspondance dans son `README.md`). `docs/DA-REGLES.md` ne cite plus que les références en vigueur.
- Contrôle : images identiques au pixel entre `main` et cette version, sur les menus, intros, outros et les neuf phases en Difficile, plus la phase III du C2 en Facile jusqu'à la fin et en défaite.

## Effets restés dans l'ancien style (à reprendre, rien n'a été redessiné ici)
Relevé à l'œil sur des combats entiers en Difficile, puis dans le code. Demande de Kevin (22 déc., 1 h 33) : la lave du creuset en premier, et les animations du même genre.

| Chapitre | Moment | Ce qui détonne | Où |
|---|---|---|---|
| C1 P2 | Riposte de fin de rage 1 et de rage 2, le creuset se vide sur le Colosse | Filet de lave plat et raide, nappe en aplats sur le boss, gerbes en dents | `38-p2-render.js` : `fdFilet`, `fdFx1`, `fdFx2`, `fdRipFx`, `fdCrDraw` |
| C1 P2 | Dernier contre | Colonne de lave en trapèze sous le boss | `38-p2-render.js` : `drawCnFx` (final) |
| C1 P2 | Sort de la tornade | Cône à rayures, bords en dents | `27-boss-fx.js` : `FXN.tornade` |
| C1 P1 | Fin de phase, le pont s'ouvre | Brèche en bloc de dégradé uni | `28-p1-render.js` : `BREACH` |
| C1 P1, P3 | Contre final au rayon | Rayon en aplat, disques concentriques autour de la lanterne | `28-p1-render.js` : `drawCracks` ; `49-p3-end.js` |
| C1 P3 | Riposte de la cloche, glas | Anneaux au trait, arcs électriques fins en zigzag | `46-p3-boss.js` l. 408 à 415 ; `49-p3-end.js` l. 137 |
| C1 P3 | Départ de rage | Ellipse orange unie sous les pieds | `46-p3-boss.js`, `48-p3-render.js` |
| C2 P1 | Fin de la Voix (cinématique de sortie) | Boule de lumière floue, rayons, anneaux en halo | `87-p3-form2-render.js` : `cineBoss`, phase 2 `out` |
| C2 P3 | Rage dans le noir, faisceau et éclat ; riposte de rage | Lueurs floues, colonne et cercles dorés au trait | `49-p3-sorts.js`, `49-p3-contres.js` |
| C2 | Départ de chaque riposte ; particules | Lueur ronde floue ; petits carrés lumineux | `50-counters.js` : `drawCounter`, `draw` |
| C2 | Carte de fin de la phase III | Épave de l'ancien Phare, plus celle du jeu | `54-stills.js` : `drawStill(3)` ; bâton d'avant dans `16-backgrounds.js` : `staffHeap` |
| C3 P1, P2 | Ripostes de fin de rage | Zigzags et anneaux au trait, disque de lumière floue avec rayons droits | `28-p1-render.js`, `38-p2-render.js`, `26-fx.js` : `gl` |

Bons repères pour la reprise : contres de l'Ancien (`36-ancien-sorts.js`), sorts du chef (`37-chef-sorts.js`), `LB.fx.jet`, `langue`, `ruban`, `filet`.

## Noté, laissé tel quel
- 18 bruitages de `shared/sounds/` ne sont listés par aucun chapitre, 2 sont listés sans être joués (`veilleur-chute` au C2, `scintille` au C3) : à trancher au contrôle des sons.
- Silhouettes du Colosse et du cerf dans les menus : d'avant la refonte.
- Petits doublons d'aides de dessin (`poly`, `lg`, `bez`, `glow`) entre chapitres : `DEMANDES.md`, mutualisation.
