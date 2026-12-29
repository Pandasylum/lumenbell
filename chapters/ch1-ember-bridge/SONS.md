# Sons du Chapitre I · Ember Bridge

- Fichiers : `shared/sounds/` (un seul dossier pour tout le jeu, sans doublon). Le chapitre prend ceux de la clé `sounds` de `chapters/ch1-ember-bridge/chapter.json` : `{nom: groupe}` ou `{nom: {fichier, groupe}}` ; groupe `commun` = toujours chargé, sinon par scène (`menu`, `intro`, `phase1` à `phase3`, `palier1` à `palier4`, `final`, `outro`).
- Bruitages, voix, cloches, ambiances : enregistrements CC0 (Freesound, PR 386). Sans réverb, sous l'ambiance. Changer un son : son id dans `tools/son/cc0/choix.py`, puis `python3 tools/son/cc0/cc0.py make <nom>` ; crédits : `tools/son/cc0/credits.json`.
- Musiques (22 déc.) : vrais instruments, fichiers `musique-c1-*`, aucune synthèse ; `docs/decisions/2026-12-22-c1-musiques.md`. Test : `node tests/ch1-musique.js`.
- Appels : par `LB.audio`, depuis `04-sfx` et `64-music` seulement. Son ajouté : `node tests/audio.js` (après `python3 build/build_test.py`).
- Ancien inventaire (ère synthétique, noms de fonctions d'époque) : `docs/archive/docs/SONS-C1-earshot.md`.
- Fonte dans l'ambiance (20 déc.) : tout bruitage passe par `tools/son/fonte/fonte.py` (saturation douce, assise chaude, aigus coupés, volume calé sous la musique par famille ; relevé `tools/son/fonte/RELEVE.md`). En jeu, teinte du bus des bruitages dans `LB.setup` (`02-core.js`) : C1 : chaude (forge). Changer un son : `cc0.py make <nom>` refait aussi la fonte.
- Cohérence avec l'image (20 déc. soir) : cri du Colosse coupé en fondu (`CRY.dur`, `CRY.pain`), grosse chaîne grave ; `docs/decisions/2026-12-20-sons-coherents.md`.
- Accord à l'image (21 déc.) : chaque déclenchement revu, sujet et durée du geste ; sons hors sujet remplacés, coupés à la durée de l'image ; moments forts (`FORT`, fonte) et bus sfx +1,5 dB. `docs/decisions/2026-12-21-sons-accord-image.md`.
- Contrôle général (22 déc.) : aucun son fabriqué ni repli, un fichier absent se tait ; un son joué dans plusieurs phases va en `commun` ; bus sfx recalé sur les nouvelles musiques. `docs/decisions/2026-12-22-controle-sons.md`.
- Foudre et pont (22 déc.) : `foudre` en groupe `phase3` (elle restait muette) ; `foudre-c1` et `pont-brise` sont faits de plusieurs prises superposées (liste dans `choix.py`).
- Accord tenu de la fin (24 déc.) : `musique-c1-pont` (`FIN.pont`, `ACCORD` dans `64-music.js`), fondus dans le fichier ; notes : `docs/planches/src-c1-fin-continue/pont.py`.
- 29 déc. : cri de douleur neuf (`cri-chute`), joué en entier, une voix (`CRY.pain`) ; `docs/decisions/2026-12-29-c1-cri-douleur.md`.
