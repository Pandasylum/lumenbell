# C3 plus spectaculaire, planche animée (24 déc. 2026, à juger par Kevin)

Huit scènes jouées sur le vrai jeu, avant et après. Aucun code de jeu modifié ; les films ne sont pas dans le dépôt.

- `build.py` : prend `site/ch3/index.html`, pose les accroches (`accroches.py`) et ajoute les scènes `s1` à `s6`. `python3 build.py <racine> page.html --essai`
- `filmer.js` : filme image par image. `node filmer.js page.html dossier naiss,_naiss 1080` (`_` devant : le jeu d'aujourd'hui)
- `assembler.py` : musiques et bruits du jeu, page pour téléphone (`page.html`). `python3 assembler.py dossier sortie`

Au codage : la forêt qui se referme et le Cerf sont à cuire en calques ; trois musiques de scène à recaler (naissance 11,4 s au lieu de 9,4 ; fin des Égarés 14,2 au lieu de 10,8 ; chute du chef 14 au lieu de 12,8). Les temps du combat ne changent pas.
