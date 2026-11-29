# 2026-11-28 · Chaque scène ne charge que ce qui lui sert (son et image)

Validée par Kevin le 28 novembre 2026. Branche `engine/son-par-scene`.

## Décision
Une scène ne charge et ne garde en mémoire que les sons (et, plus tard, les images) qui lui servent. Les groupes sont déclarés par scène ; un groupe commun garde les bruitages courts du Veilleur et des menus ; la scène suivante se charge en avance ; le reste est libéré.

## Pourquoi
Le Chapitre I embarque une quarantaine de MP3 décodés d'un coup : lourd en mémoire sur téléphone, et le décodage au premier geste retarde le menu.

## Règles
- Sans groupe déclaré : comportement inchangé.
- Un son pas encore décodé reste muet, jamais joué en retard.
- Fait ici : sons, dans `shared/js/12-audio.js` (API dans `shared/NOTES.md`). Images : pas encore, même principe à appliquer plus tard.
- Branchement des scènes du Chapitre I (menu, intro, phases 1 à 3, outro) : hors périmètre `shared/`, demandé dans `DEMANDES.md`.
