# Un seul dossier de sons, liste par chapitre (lot 7)

Date : 2026-12-18 · Validé : Kevin (fil du lot 7), remplace le « stock + liste » du plan.

- Tous les sons du jeu sont dans `shared/sounds/` : un mp3 mono par son, sans doublon (avant : 246 mp3 dans le dépôt, dont les doublons entre chapitres ; après : 212).
- Chaque chapitre liste les sons qu'il prend dans `chapters/chN/chapter.json` : `"sounds": {"nom": "groupe"}` ou `{"nom": {"fichier": "...", "groupe": "..."}}`. Groupe `commun` = toujours chargé, sinon groupe de scène.
- Le build n'emballe que les sons listés : poids et moment de chargement inchangés.
- Conflits de noms (9 musiques, `cloche-sourde`) : fichier suffixé par chapitre (`musique-c1-p1`), le jeu garde son nom. Aucun code de chapitre touché.
- Preuve : `site/ch1`, `site/ch2`, `site/ch3` identiques à l'octet avant/après ; `tests/audio.js`, `smoke.js ch1`, `smoke.js ch2`, `ch3-p1.js` verts.
- Un son non listé reste dans le dossier sans partir nulle part : on peut y retrouver un son à réutiliser.
