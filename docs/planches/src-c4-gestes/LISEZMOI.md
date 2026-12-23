# Gestes de combat du chapitre IV : sources de la planche
`python3 build.py <racine du dépôt> <sortie.html>` lit `site/ch4/index.html`, y accroche les gestes et la barre des timings. Planche muette, bâtie sur le jeu avec les défaites codées (commit 8fa9d87). Aucun code du jeu avant la validation de Kevin.
- `scenes.js` : un robot joue le vrai combat, l'état est gardé à chaque pas ; avant et après redessinent le même déroulé. Leçons, aide, caméra des temps forts et retour du parfait n'y sont pas.
- `accroches.py` : points de branchement dans le jeu bâti (liste de ce qu'il faudra coder).
- `outils.js` (`OUT`), `p1-gestes.js` (`GE1`, Frères), `p2-gestes.js` (`GE2`, Sentinelle), `p3-gestes.js` (`GE3`, Scribe et réactions du Grand Blanc), `planche.js` (interface).
Relevé : les attaques du Grand Blanc sont au niveau, gardées. Refaits : Frères, Sentinelle, Scribe, réaction du Grand Blanc aux contres.
Inchangés : annonces, impacts, fenêtres de jeu, dégâts, sorts. À l'impact des coups de la Sentinelle, main et lame sont à la même place qu'avant (vérifié : écart nul sur estoc, balayage, leurre, couperet, ombre, renvoi, reflets).
Défaut du jeu trouvé : à l'ultime de la phase I, `28-p1-render.js` lit `F.ult.t0`, qui n'existe pas ; les bras du Frère disparaissent, sa main et sa lanterne traînent à ses pieds. Corrigé dans « Après » (`tA`), à corriger au codage.
Coût médian par image, avant puis après, mesurés en alternance (serveur, 960×540) : Frères 26 à 39 et 26 à 39 ms ; Sentinelle 18 à 27 et 20 à 30 ms ; Scribe 16 à 20 et 17 à 22 ms ; Grand Blanc 22 à 26 et 22 à 27 ms. Pas mesuré sur téléphone.
Au codage : la Sentinelle en pièces (`buste`, `jambes`, `gel`) doit être cuite dès l'entrée ; sa défaite repart de `rest` 0,12 s après le contre final.
