# 30 novembre 2026 · Chapitre II : plus aucune onomatopée à l'écran

Décision de Kevin : harmoniser sur le Chapitre I. CLANG, KRAAAK et KRAKOOM disparaissent, toutes phases.

- Retirés : la table `ONO`, la fonction `pop()`, la liste `S.pops` (état, mise à jour, remises à zéro des cinématiques, rendu du texte flottant) et les 5 appels (blocage, garde brisée, charpente ou planche, coup final de la forme II).
- Inchangés : sons, particules, secousses, timings. Aucun autre texte touché ; `shared/` non modifié.
- Tests adaptés : `ch2-retouches3.js` vérifie désormais que `ONO`, `pop()` et `S.pops` n'existent plus ; `announce.js` ne tolère plus ces mots dans les textes dessinés.
- `tests/ch2-lib.js` : le crochet de test n'exporte plus `ONO`.
- Docs corrigées sur demande de Kevin : `BIBLE.md` (ligne sur les onomatopées) et `docs/COMMUN.md` (lignes sur `ONO`). Le code `ONO` du Chapitre I n'a pas été vérifié ni touché.
