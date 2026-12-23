# Défaites du chapitre IV : sources de la planche
`python3 build.py <racine du dépôt> <sortie.html>` lit `site/ch4/index.html`, y accroche les trois scènes et la barre des timings. Validée et codée : docs/decisions/2026-12-23-c4-defaites.md.
- `accroches.py` : points de branchement dans le jeu bâti (liste de ce qu'il faudra coder).
- `p1-fin.js` (`FIN1`, table `TF1`), `p2-fin.js` (`FIN2`, table `TF2`), `p3-fin.js` (`FIN3`, table `F3`) : une scène par phase ; les tables donnent les instants, en secondes depuis le dernier coup.
- `planche.js` : joue la phase sans la dessiner jusqu'au dernier coup, puis redessine n'importe quel instant.
Grand Blanc : corps dessiné droit dans un calque, plié par tranches le long d'une échine de longueur constante ; la hauteur se déduit du point le plus bas, il touche donc toujours les planches.
La planche se bâtit sur le jeu d'avant ce lot (commit 6e0e4d3) : les accroches n'existent plus depuis que les scènes sont codées.
