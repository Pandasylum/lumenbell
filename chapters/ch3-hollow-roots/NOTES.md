# Chapitre III · Hollow Roots (notes du dossier)

Référence : `docs/decisions/2026-11-25-ch3-sorts-rages-difficile.md`. Checklist : `docs/C3-AJOUT-CHAPITRE.md`. **Relié au hub tour III** (accord de Kevin, 7 déc. soir) : phases II et III verrouillées (`unlocked()`, clé `lb-ch3-unl`, `READY` à relever) tant que la I n’est pas finie.

- Lot 1 (squelette) : coque et menu de la série, boucle, `DIFFS` sur `LB.BOSS_DIFF` (aucun override), tables `PULSE`, `DG`, `SP` (`js/04-tables.js`). Aucun héros, sort ni son : ils viendront du moteur commun, jamais d'une copie locale (voir `DEMANDES.md`).
- Palette, titre et fond sont PROVISOIRES : fixés par la planche DA (lot 2).
- Écart assumé : `page/style.css` est la coque commune C1/C2 copiée (palette changée) en attendant `shared/css` (DEMANDES.md).
- Lot P1 (7 déc.) : `js/06-da.js` décor et contres (planches validées), `js/08-boss.js` la bande (planche `docs/planches/c3-boss-p1.html`), `js/30-p1.js` sorts, séries, rages, gestes (état S, tables SP.p1 et DG), `js/40-draw.js` dessin de la phase, `js/72-flow.js` flux (cartes provisoires), `js/96-loop.js` boucle. Décision : `docs/decisions/2026-12-07-c3-p1-en-jeu.md`. Test : `tests/ch3-p1.js`.
