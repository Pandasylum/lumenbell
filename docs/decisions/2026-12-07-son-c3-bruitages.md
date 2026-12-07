# 2026-12-07 · Bruitages du Chapitre III : P1, intro, outro (intégrés sans écoute, Kevin : « les bruitages s'intègrent directement »)

## Moments sonorisés (avant : aucun bruitage au C3, seulement la musique)
- **P1, le Veilleur** : garde levée (appui), charge de la lumière (tenir), blocage (+ clochette si parfait), relâcher qui repousse un villageois, villageois qui s'endort, villageois qui tombe mal, coup reçu, défaite.
- **P1, les sorts** (lus dans l'état S par `sfxStep`, 64-sfx.js) : lancer d'écorce, d'épine, de rose, de liane ; lasso en deux temps (fouet de la liane, liane qui tombe, retour sec qui balaie) ; écorce brisée, épine plantée, rose qui éclate, égaré caché dont les racines se brisent ; ronces du Sentier ; graine (Semis) et graine brûlée ; pas des villageois qui approchent.
- **P1, les égarés** : arrivée (racines puis éveil), cri de rage, un contre par sort (cloche, éclats, rayon, onde, pétales, ronces brûlées, onde de la rage 2, explosion du dernier assaut) + coup encaissé, chute.
- **P1, intro et fin** : pas, racines, éveil, fredonnement du meneur ; bouclier immense (charge puis explosion), égarés couchés à l'onde, glas de la tour.
- **Intro du chapitre** : vent de la forêt, pas du cortège, gerbes posées, cloche muette (2 coups), bougie qui s'éteint, transformation, yeux qui s'allument, pas du Veilleur, montée du titre.
- **Outro** : garde levée, étincelle, lanterne qui s'allume, clochette, matin et pas, lumière de la tour, 14 bougies puis cercle fermé, deux glas et clochette, vent du nord, livre de glace.

## Méthode
- Stock C2 réutilisé d'abord (21 fichiers copiés : bloquer, veilleur-*, encaisser, clochette, armement, glas-court, allumage, charge, toucher, riposte, cloche, verre-brise, rayon, braises, grondement, explosion, bouclier-brise, murmure, cloche-sourde, montée, anneau-tinte, carillon). 32 sons nouveaux Earshot (tools/son-c3/sfx3.py, 7a7f7c5, seed 3, 64 kbit/s, 0,3 à 3,4 s ; trois ambiances de 7 s).
- Rangés par scène (LB.audio.sceneIf, déjà en place pour la musique) : commun 11 fichiers, phase1 32, intro 8, outro 9. Queues courtes ; LB.audio.limiter (écart minimal par effet, 4 départs en 0,1 s) ; SFX_MASTER 0,7 comme au C2.
- P1 : aucun appel dans la logique des sorts ni dans le héros ; `sfxStep()` (96-loop.js) lit l'état. Intro et outro : `cue` de LB.cine, secondes dans la table CUE3 (dérivée de CT et CINE3_D).
- Écart avec le C2 : pas de synthèse de repli (fichier absent ou pas décodé = silence).

## À valider (APK)
- Volumes relatifs des bruitages et de la musique ; rien n'a été écouté.
- Cri des égarés, transformation, livre de glace : sons à juger à l'oreille.
