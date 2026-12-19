# Sons du Chapitre III (Hollow Roots)

44 mp3 à la racine (joués partout) + dossiers de scène `menu/ intro/ phase1/ phase2/ phase3/ outro/`. Un fichier = un nom de groupe ; la racine est toujours chargée, chaque dossier l'est par scène.

Origine : Earshot (seed 3), scripts dans `tools/son/ch3/` (voir son `README.md`).
- `mus3.py` : musiques (menu, P1, P2, P3 en 4 paliers cumulatifs, intro, outro), pulsation fixe 0,45 s.
- `sfx3.py` : bruitages P1, intro, outro (le reste copié du stock C2).
- `sfx3b.py`, `sfx3c.py` : entrées P2/P3, sorts, chutes, voix du chef.
- Décisions : `docs/decisions/2026-12-09-son-c3-voix.md`.

Table détaillée (son, moment, scène) : à faire quand on touche aux sons du C3.

> Fichiers : tous dans `shared/sounds/` ; la liste des sons du chapitre est la clé `sounds` de `chapters/ch3-hollow-roots/chapter.json` (lot 7).
