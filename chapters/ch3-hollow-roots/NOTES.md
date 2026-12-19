# Chapitre III · Hollow Roots (notes du dossier)

Référence : `docs/decisions/2026-11-25-ch3-sorts-rages-difficile.md`. Checklist : `docs/C3-AJOUT-CHAPITRE.md`. **Relié au hub tour III** (accord de Kevin, 7 déc. soir) : phase III verrouillée (`unlocked()`, clé `lb-ch3-unl`, `READY = 2`) tant que la I n’est pas finie.

- Lot 1 (squelette) : coque et menu de la série, boucle, `DIFFS` sur `LB.BOSS_DIFF` (aucun override), tables `PULSE`, `DG`, `SP` (`js/06-tables.js`). Aucun héros, sort ni son : ils viendront du moteur commun, jamais d'une copie locale (voir `DEMANDES.md`).
- Palette, titre et fond sont PROVISOIRES : fixés par la planche DA (lot 2).
- Écart assumé : `page/style.css` est la coque commune C1/C2 copiée (palette changée) en attendant `shared/css` (DEMANDES.md).
- Lot P1 (7 déc.) : `js/12-da.js` décor et contres (planches validées), `js/24-p1-boss.js` la bande (planche `docs/planches/c3-boss-p1.html`), `js/30-p1.js` sorts, séries, rages, gestes (état S, tables SP.p1 et DG), `js/40-draw.js` dessin de la phase, `js/72-flow.js` flux (cartes provisoires), `js/96-loop.js` boucle. Décision : `docs/decisions/2026-12-07-c3-p1-en-jeu.md`. Test : `tests/ch3-p1.js`.
- Lot P2 (8 déc.) : `js/34-p2-boss.js`, `js/42-draw2.js`, SP.p2, sorts dans `30-p1.js` (branche S.ph===2), flux `72-flow.js`. Test : `tests/ch3-p2.js`. Décision : `docs/decisions/2026-12-08-c3-p2-agglomerat-en-jeu.md`.
- 9 déc. 2026 : C3 lot 3 des bruitages : 16 sons, voix du chef (phase II et réveil de la phase III). Détail docs/decisions/2026-12-09-son-c3-voix.md.
- 18 déc. Lot 11 : fichiers rangés dans l'ordre d'exécution (fiche CLAUDE.md), coupe P1 / P2, `70-texts`. Voir docs/decisions/2026-12-18-lot11-c3-deplacements.md.
- 18 déc. 2026 : écorce, épine, liane, ronce du sentier (phase I) et ronces de la masse, ronce jetée, fouet, boule (phase II) redessinés dans la DA du bois (RONCE_FX et brin(), 26-fx.js), décision docs/decisions/2026-12-18-sorts-decor-c3.md. Aucun timing changé.
- 19 déc. Finition des boss (lot 8 VFX) : `25-boss-fin.js` (kit `FIN`, égaré, chef), retouche des sprites P3 (`decorate`). Voir docs/decisions/2026-12-19-boss-c3-finition.md.
- 19 déc. Entrées, sorties, transitions des boss : `49-transitions.js` (kit `TRZ`), `FIN.egare` avec `o.mo` (0 = villageois, 1 = égaré), temps dans `06-tables.js`. Voir docs/decisions/2026-12-19-boss-c3-transitions.md.
- 19 déc. Décor refait en volume et vivant : `13-decor.js` (`DV`, table `DV_T`, états par phase) ; `12-da.js` ne garde que les pièces validées (`DEC.kit`) et `BRANCH`. Voir docs/decisions/2026-12-19-decors-c3-vivants.md.
- 19 déc. Pauses habitées et temps forts : table `DY3_T` (`06-tables.js`), module `DY3` (`26-fx.js`), accroches dans `bossOv`, `drawScene`, `D2.draw`, `stumpLife`, `stag`. La base de la souche ne bouge jamais. Voir docs/decisions/2026-12-19-c3-dynamique.md.
- 19 déc. Difficile ramené au rythme du Normal (`DG.hard`, `combo.hard`, `rest.hard` à 0, éléments par sort), une signature par boss. Voir docs/decisions/2026-12-19-c3-difficile.md.
- 19 déc. Creux des sorts : `DY3_T.creux` (`06-tables.js`), `creux(t)` et facteur `c` dans `DY3` (`26-fx.js`), `DY3.souffle` dans `stumpLife`. Voir docs/decisions/2026-12-19-temps-morts-sorts.md.
