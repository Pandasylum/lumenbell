# Relance partielle des tests (28 décembre)

Demande de Kevin : « On doit tout relancer à chaque CI ? »

- Après une première CI d'une PR, un nouveau push ne rejoue que les tests qui n'étaient pas verts et ceux que les fichiers changés touchent.
- Changé : une image de référence -> `references.js` ; un test -> ce test ; de la documentation -> rien de plus.
- Série complète dès que le jeu (`site/`, `chapters/`, `shared/`, `build/`, dont ce que `main` apporte), un outil commun des tests, `tools/timings/` ou la CI a bougé.
- Série complète aussi au moindre doute : pas de CI avant, CI annulée ou incomplète, journal introuvable, historique réécrit, conflit.
- Ce que la CI d'avant a testé se lit dans son journal (lignes `TESTE` et `HERITE`) : `tests/plan.js --herite`.
