# 2026-12-23 · Musique des scènes de phase, C1 à C4

Demande de Kevin (22 déc.) : les cinématiques du jeu ont une musique d'accompagnement. Essai du C4 écouté sur les images : « très bien ».

- Remplace, dans `2026-12-22-transitions-son.md`, « entrée et fin de phase sans musique ». Le reste tient (combat, naissance, lune, final).
- Kevin, 23 déc. : « pas forcément le thème du jeu, juste une ambiance sonore adéquate ». C1 à C3 : ambiance sans mélodie (lieu, bourdon grave, coups calés sur la scène). C4 : essai sur le thème, déjà validé, gardé. Un fichier par scène, joué une fois, qui tient sur la carte.
- Il se tait en 0,3 s : scène passée, menu, pause, début du combat ou d'une autre musique. En Épreuve, aucune scène donc aucune musique.
- Code : `shared/js/41-scene-musique.js` ; fichiers `shared/sounds/musique-cN-s-<scène>.mp3`, nom joué `musique-s-<scène>` dans `chapter.json` (groupe de la phase). Scène sans fichier : silence.
- Reste : entrées du C1 et du C3, à composer sur leurs nouvelles durées.
- Sources : dossier du projet, `son/cines-c4/src/` (`cines.py` C4, `ambiances.py` et `scenes.py` C1 à C3, `jeu.py`).
