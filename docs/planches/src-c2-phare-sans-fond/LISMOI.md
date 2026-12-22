# Planche « Le Phare et la Sans-Fond » (C2 phase III, refonte du 21 déc. 2026, v5 validée)
À bâtir sur le commit f8e3e88 : `python3 build.py <dépôt> <sortie>` (`--cap` : horloge pas à pas pour les captures).
- `patch.py` : accroches dans le jeu. `ancien/` : le nouvel Ancien, dont les pièces font le Phare (p1 porte la lampe corrigée). `fond/` : récifs de la PR 460. `bar.js` : bandeau de la planche.
- Dans le jeu : `outils` → `48-p3-dessin`, `phare` → `48-p3-tour-pieces`, `tentacule` → `48-p3-tentacule`, `tour` → `48-p3-tour`, `sansfond` → `48-p3-meduse`, `sorts1` → `49-p3-sorts`, `sorts2` → `49-p3-contres`, `cine` → `49-p3-cine`, `ancien/p1` → `35-ancien-corps`. AN16 y devient ANCIEN.
- Pas repris : horloge en boucle, sorts forcés, parade automatique, Veilleur témoin, mer noircie (la PR 460 a la sienne).
