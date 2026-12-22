# Scènes et cartes de phase : une seule règle (Kevin, 22 déc. 2026)

- Scène d'entrée, de fin, et changement en cours de phase : regardée en entier la première fois, ensuite passable (bouton « Passer », Entrée, Espace, Échap). En plein combat (passages du C4), Entrée et le bouton seuls : Espace agit.
- En Épreuve : ni scène, ni carte entre les phases, ni intro. Restent la carte de défaite et le tableau de fin.
- « Réessayer » ne rejoue jamais l'entrée.
- Ordre : scène, puis carte, puis combat (le C1 s'aligne ici sur les trois autres chapitres).
- Cartes du C1 : « Commencer » à l'entrée, « Continuer » à la fin, « Phase N terminée » en haut.
- Code : `LB.scene` (`shared/js/25-scene.js`), drapeaux `lb-chN-cine-*`. Contrôle : `tests/squelette.js` (pièce exigée, drapeaux tenus par le chapitre refusés, entrées, fins et changements joués dans chaque chapitre : `squelette.js chN scenes` ; un chapitre neuf décrit ses fins dans `FINS`, `tests/squelette-page.js`).
- Reste, sur planche : entrées du C1 refaites, nom du boss dans la scène (C1, C3), retrait des mots « PHASE II » et « PHASE III » au C1.
