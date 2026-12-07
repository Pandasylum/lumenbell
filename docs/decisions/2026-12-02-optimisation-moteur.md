# 2026-12-02 · Optimisation du moteur avant les 7 chapitres
Décision de Kevin : le jeu reste en HTML canvas, à condition que le moteur absorbe 7 chapitres avec son et effets sans lag sur mobile.
Première étape : optimiser le moteur, en partant de l'audit `archives/docs/perf-audit.md` (lags constatés : cinématique d'intro du C1 sur mobile, son du C2).
Aucun changement de code dans cette étape : les correctifs viendront en sessions « moteur » séparées, un sujet par branche (`engine/…`), à valider d'abord par Kevin.
Premier candidat : plafond de rendu à 60 images/s via une boucle partagée, puis intro C1 (qualité, dégradés) et son C2 (musique pré-rendue, voix limitées).
