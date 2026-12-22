# Sons du Chapitre II · Silent Bells

- Fichiers : `shared/sounds/` (un seul dossier pour tout le jeu, sans doublon). Le chapitre prend ceux de la clé `sounds` de `chapters/ch2-silent-bells/chapter.json` : `{nom: groupe}` ou `{nom: {fichier, groupe}}` ; groupe `commun` = toujours chargé, sinon par scène (`menu`, `intro`, `phase1` à `phase3`, `palier1` à `palier4`, `outro`).
- Bruitages, voix, cloches, ambiances : enregistrements CC0 (Freesound, PR 392, 407). Sans réverb, sous l'ambiance. Changer un son : son id dans `tools/son/cc0/choix.py`, puis `python3 tools/son/cc0/cc0.py make <nom>` ; crédits : `tools/son/cc0/credits.json`.
- Musiques (22 déc.) : vrais instruments, fichiers `musique-c2-*`, aucune synthèse ; `docs/decisions/2026-12-22-c2-musiques.md`. Test : `node tests/ch2-musique.js`.
- Appels : par `LB.audio`, depuis `04-sfx` et `64-music` seulement. Son ajouté : `node tests/audio.js` (après `python3 build/build_test.py`).
- Ancien inventaire (ère synthétique, noms de fonctions d'époque) : `docs/archive/docs/SONS-C2-earshot.md`.
- Fonte dans l'ambiance (20 déc.) : tout bruitage passe par `tools/son/fonte/fonte.py` (saturation douce, assise chaude, aigus coupés, volume calé sous la musique par famille ; relevé `tools/son/fonte/RELEVE.md`). En jeu, teinte du bus des bruitages dans `LB.setup` (`02-core.js`) : C2 : plus sourde (mer, brume). Changer un son : `cc0.py make <nom>` refait aussi la fonte.
- Accord à l'image (21 déc.) : chaque déclenchement revu, sujet et durée du geste ; sons hors sujet remplacés, coupés à la durée de l'image ; moments forts (`FORT`, fonte) et bus sfx +1,5 dB. `docs/decisions/2026-12-21-sons-accord-image.md`.
- Contrôle général (22 déc.) : aucun son fabriqué ni repli, un fichier absent se tait ; un son joué dans plusieurs phases va en `commun` ; bus sfx recalé sur les nouvelles musiques. `docs/decisions/2026-12-22-controle-sons.md`.
