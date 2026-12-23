# Sorts et contres du chapitre IV : sources de la planche
`python3 build.py <racine du dépôt> <sortie.html>` lit `site/ch4/index.html` et y accroche les nouveaux sorts, avec la barre des timings. Planche muette. Aucun code du jeu avant la validation de Kevin.
« Avant » : le jeu actuel. « Après » : les nouveaux sorts, joués avec les gestes proposés dans `src-c4-gestes/` (mêmes fichiers `outils.js`, `scenes.js`, `p1/p2/p3-gestes.js`).
- `matieres.js` (`NS4`) : feu, fumée, vapeur, éclats de glace, déflagration, faisceau, communs aux trois phases.
- `p1-sorts.js` (`NS1`), `p2-sorts.js` (`NS2`), `p3-sorts.js` (`NS3`) : les sorts et les contres. `accroches.py` : points de branchement (liste de ce qu'il faudra coder).
Gardés, au niveau : P1 givre, lance, pages, déferlante ; P2 glace de l'épée, onde, reflets, rosace ; P3 trait du fouet, feuillet, copies, toutes les attaques du Grand Blanc. Communs (foudre, impact, parfait, vortex, dôme) : confiés au fil du C1, pas touchés.
Règle de Kevin pour la P1 : on n'explose pas les Frères ; la flamme est rendue à leur lanterne.
Inchangés : annonces, impacts, fenêtres de jeu, dégâts.
Coût par image (médiane, avant puis après, mesurés en alternance, serveur, 960×540, gestes compris) : Frères 25 à 41 et 25 à 42 ms ; Sentinelle 26 à 37 et 31 à 42 ms ; Scribe 19 à 29 et 21 à 30 ms ; Grand Blanc 30 à 47 et 31 à 48 ms. La Sentinelle prend 3 à 6 ms, dont 2 à 4 pour ses gestes : à alléger au codage. Pas mesuré sur téléphone.
