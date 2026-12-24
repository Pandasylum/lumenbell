# Chapitre IV, version spectaculaire (planche, rien dans le jeu)
`python3 build.py` bâtit `docs/planches/c4-spectacle.html` sur le vrai jeu (`site/ch4/index.html`) ; `--nu` : sans planche ni musique, pour les essais. « Avant » = le jeu d'aujourd'hui, « Après » = `NV.on`, `PH` ou `FI.neuf` / `FO.neuf`.
- `outils.js` (LUX) : contre-jour `eclaire`, nuit percée `nuit`, `lueur`, `rayons`, `flash`, caméra `cadre`.
- `requin.js`, `gueule.js`, `combat.js` : le Grand Blanc en combat ; `scenes3.js` : naissance, lune, mort.
- `intro.js`, `outro.js` : les dix plans ; `phases.js` : entrées et fins (caméra, lumière, matière posées sur les gestes du jeu, inchangés).
- `accroches.py` : la liste des endroits du jeu à changer au codage.
Gardés : textes, durées, gestes, fenêtres des sorts. Les contres de rage et d'ultime ne sont pas ici (fil des contres finaux).
Défaut du jeu trouvé : deux morsures de suite (`mach mach`, `croc croc`), la seconde efface la première avant qu'elle touche ; corrigé côté « Après » par `NV.apres`.
Au codage : cuire les calques d'`eclaire` (entrée et fin des Frères les plus lourdes), mesurer sur le Redmi.
