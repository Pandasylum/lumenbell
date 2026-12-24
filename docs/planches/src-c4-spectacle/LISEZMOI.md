# Chapitre IV, version spectaculaire (planche, rien dans le jeu)
`python3 build.py` bâtit `docs/planches/c4-spectacle.html` sur le vrai jeu (`site/ch4/index.html`) ; `--nu` : sans planche ni musique, pour les essais. « Avant » = le jeu d'aujourd'hui, « Après » = `NV.on`, `PH` ou `FI.neuf` / `FO.neuf`.
- `outils.js` (LUX) : contre-jour `eclaire`, nuit percée `nuit`, `lueur`, `rayons`, `flash`, caméra `cadre`.
- `requin.js`, `gueule.js`, `combat.js` : le Grand Blanc en combat ; `scenes3.js` : naissance, lune, mort.
- `intro.js`, `outro.js` : les dix plans ; `phases.js` : entrées et fins (caméra, lumière, matière posées sur les gestes du jeu, inchangés).
- `accroches.py` : la liste des endroits du jeu à changer au codage.
Gardés : textes, durées, gestes, fenêtres des sorts. Derniers contres de la Sentinelle et du Grand Blanc : dans `../src-contres-finaux` (copie de la branche claude/project-thread-yy057w, à jour ICI : le contre `fin`, jet de flamme dans la gueule, n'existe que dans cette copie) ; `suite()` dans `planche.js` et `f2` dans `phases.js` enchaînent contre et fin. Instant 0 de `f2` = 0,12 s après l'impact.
Défaut du jeu trouvé : deux morsures de suite (`mach mach`, `croc croc`), la seconde efface la première avant qu'elle touche ; corrigé côté « Après » par `NV.apres`.
Au codage : cuire les calques d'`eclaire` (entrée et fin des Frères les plus lourdes), mesurer sur le Redmi.
Premiers plans (chaînes de la terrasse, glace de la salle, table des archives, mer de devant) : fixes à l'écran dans le jeu ; ici `LUX.note` lit le cadre du décor et `LUX.premier` le reprend, 1,5 fois plus fort. À reporter au codage (Kevin, 24 déc.).
`suite()` joue l'ultime entier, son contre et la cinématique, sans coupe (« Ultime, puis la lune », « Ultime, puis sa mort »).
Cicatrices (`BANDES`, `bande`, `bandes` dans `requin.js`) : posées dans `ventreL`, gardées en partie 3 ; à cuire avec le corps au codage.
Dernier mot du Scribe (`nom`, `mainNom` dans `scenes3.js`) : sur la page et sous la main ; dans le jeu, le trait passe par-dessus la main.

## Décor marqué (24 déc., à juger)
- `ponton.js` : le ponton casse là où il tombe et reste cassé. `NV.pont` 1 = bout arraché (contre avant la lune, gardé tout le combat suivant), 2 = brisé en deux, dalles enfoncées (sa mort, jusqu'au retour de la salle). `NV.pe` : secondes depuis la cassure. Les cassures suivent les joints du dallage ; image cuite une fois par état.
- `SC5.trace` : les dalles arrachées à sa naissance manquent encore dans la salle, à la fin et dans l'outro, hors du chemin du Veilleur.
- Sentinelle : mur percé, rosace brisée, dalles soulevées, repris de `../src-contres-finaux` (fissures4.js, contres4.js).
