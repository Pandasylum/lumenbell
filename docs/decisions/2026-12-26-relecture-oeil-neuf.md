# Relecture complète du code avant le nettoyage

Demande de Kevin, 25 déc. 2026 : « oublie pas de faire un check total d'un œil neuf sur tout le code avant nettoyage ». Relus : logique, déroulé, moteur et entrées de C1 à C6, le commun, le Hub, le tuto. Survolés seulement, à l'aide d'ESLint sur les sept pages : les fichiers de pur dessin, la scène du Hub, les décors et personnages de la cour, et au commun `31-feats`, `35-charte`, `38` à `40` et `42`. C7 exclu.

C1 à C4, commun, Hub, tuto : aucun défaut certain trouvé dans ce qui a été relu.

## Corrigé (C5 et C6, réglages par défaut : rien ne change à l'écran)
- C6 : « Tenir en deux appuis » ne marchait pas. Branché sur `LB.input` ; vérifié dans `tests/ch6-p1.js`.
- C5 et C6 : « Secousses » coupées, l'image tremblait encore (combat, scènes, films).
- C5 et C6 : « Flashs réduits » laissait des éclairs blancs plein écran à pleine force ; ils passent par `LB.access.voile()`.
- C6 : la musique de scène ne se taisait pas au changement de morceau, comme elle le fait aux C4 et C5.
- C6 : revoir l'intro ou la fin laissait la scène du menu ouverte dessous ; le menu se ferme, comme aux C4 et C5.
- C5 : clé `NB` écrite deux fois dans `10-desenchaine.js`.

## À trancher par Kevin (rien touché)
1. Défaite dans une phase en parties : le C5 III reprend en partie 2, le C4 III au Grand Blanc 1, le C6 II et III au début de la phase.
2. C6 III : le nom du boss reste « Nocthrys » pendant les trois parties ; C4 et C5 le changent.
3. Aide visuelle : le C5 marque l'ouverture dans la frise, les autres non ; au C6, rien ne signale « marteler » ni « ne rien faire ».
4. Revoir la fin du C6 depuis le menu change le choix gardé pour le C7 (écrit ainsi : « le dernier choix compte »).
5. Réglé le 26 déc. : la tour VI s'ouvre dans l'APK d'essai, comme la V (`HUB_ESSAI`, `site/src/js/10-hub.js`) ; fermée dans la version publique. Sa cloche suit la série, plus grave et plus sourde.

## Pour le nettoyage (rien touché)
- Code mort, C6 : `30-p2-gris.js`, les branches `else GRIS…` de `74-flow.js` et `96-loop.js`, les champs `serie`, `cri`, `contre`, `coup` ; `VIDE` dans `70-texts.js` ; `vu` dans le déroulé ; suites inatteignables autour de `anneau` et `maillons`.
- Code mort, ailleurs : C4 `if(!casse||1)` ; C5 `habit` réaffecté ; phase sans effet restante au C1 (`lift`, `hold`, `slam` de `liftAmt`).
- Variables jamais lues (ESLint) : C1 31, C2 75, C3 106, C4 57, C5 101, C6 151, Hub 27.
- Copies à remonter dans `shared/` : `02-core`, `74-flow`, `96-loop`, `64-music` et les aides du menu (`ombre`, `veilleur`, `nuit`) de C4, C5, C6 ; 36 lignes de dessin C5 et C6 (`DEMANDES.md`) ; le test « secousses permises », réécrit dans chaque chapitre ; le panneau Réglages du Hub, double de `LB.settings`.
- Lenteurs : l'ombre de la tour VI au Hub (+8,5 ms par image au PC sans carte graphique) ; au C3, revoir un film laisse le menu ouvert dessous (`96-loop.js`).
- Commentaires périmés : C6 `64-music.js`, en-têtes de `30-p2-gris.js` et `74-flow.js`, « Textes À ÉCRIRE » de son `CLAUDE.md` ; `10-hub.js`, bloc des éléments des tours IV à VII.
