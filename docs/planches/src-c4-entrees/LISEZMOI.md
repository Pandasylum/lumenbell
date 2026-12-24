# Entrées du chapitre IV : sources de la planche
`python3 build.py <racine du dépôt> <sortie.html>` lit `site/ch4/index.html`, y accroche les trois entrées et la barre des timings. Planche muette. Bâtie sur le jeu avec les défaites codées (commit 8fa9d87). Aucun code du jeu avant la validation de Kevin.
- `accroches.py` : points de branchement dans le jeu bâti (liste de ce qu'il faudra coder).
- `p1-entree.js` (`ENT1`, table `T1`), `p2-entree.js` (`ENT2`, `E2T`), `p3-entree.js` (`ENT3`, `E3T`) : une entrée par phase, instants en secondes depuis le début de la scène. `ENT1.paquets` : neige qui tombe, commune aux trois.
- `planche.js` : l'interface ; chaque instant se redessine seul.
VALIDÉE (23 déc., 14 h 01) et codée : docs/decisions/2026-12-23-c4-entrees.md. `build.py` ne marche que sur le jeu d'avant ce codage.
Gardées sans changement, au niveau : naissance du Grand Blanc, lune avalée. Durées : I 18,4 s (21 avant), II 11,7 s (11), III 10,2 s (8,6).
Coût médian par image (serveur, 960×540), avant puis après : I 32 et 35 ms (remesuré après la reprise de la marche), II 22 et 29 ms, III 17 et 17 ms.
Retours de Kevin (23 déc., 13 h 50), corrigés : l'image tremblait sans arrêt (une secousse du chargement, `S.shake`, restait figée dans la planche ; pas dans le jeu, où elle s'éteint) ; la glace des pieds glissait avec le Frère. Maintenant elle casse et reste au sol (`libre`, `souche`), un pied reste toujours posé (`pied`), la robe suit les pieds (`suit`), et la glace le reprend quand il s'arrête. Même chose, sans marche, quand un Frère se retourne.
