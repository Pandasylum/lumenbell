# Chapitre VI : cinématiques refilmées, deux plans ajoutés

Décidé par Kevin le 25 décembre 2026 (« Ok », 17 h 55 UTC). Planche : `docs/planches/c6-cines.html`. Aucun code de jeu.

- **La porte et le rempart restent cassés après la phase III**, dans toutes les scènes où on les voit : chemin de ronde ouvert et village en contrebas (« La tour brille encore »), porte soufflée et mur éventré au pied de la tour (« La tour s'éteint »). La grande tour reste debout.
- **Deux plans courts, sans texte.** La montée au rempart, entre les phases I et II (5,2 s) : l'ombre du Roi passe sur le mur, l'escalier cède, le Veilleur saute et débouche sous la lune. La chute, entre les phases II et III (3,4 s, dans « La porte cède ») : le haut du mur s'effondre, ils tombent au pied de la porte, les pans y restent.
- **Corps, blessures, bras, dragon de face, toits et contres d'ultime** sont ceux des planches de sorts validées, pris à la source (`src-c6-sorts/retouches6.py`), jamais recopiés.
- La traction de la chaîne (`traction6.js`) est validée : inchangée.
- Textes et musiques inchangés. Dans le film de la phase II, la musique d'entrée part 5,2 s plus tard (après la montée) et celle de la fin 3,4 s plus tard (après la chute). Rien d'autre ne bouge.
- Outils : `src-c6-scenes/passages6.js` (montée, chute, éboulis, rempart ouvert, mur lointain cassé).

## Reprise du 25 décembre au soir (remarques de Kevin, 19 h 02 à 19 h 06 UTC)

- « Sensation d'avoir les bâtiments plats » : la rue, le puits, le village et le rempart de l'intro sont en volume, sur un seul point de fuite (`src-c6-scenes/rue6.js`). Le village vu par la brèche (« La tour brille encore ») reprend les mêmes maisons.
- « Le Veilleur arrive depuis une maison » : il vient de la rue, au premier plan.
- « La montée d'escalier est bizarre » : un pied par marche, saut du trou avec appel et réception.
- « Les rochers sont fixes et ne flottent pas » : pierres, vantail et pans dérivent et tournent, le souffle du dragon les pousse.
- « Plans qui bougent n'importe comment » en phase III : un `restore` de trop dans la déchirure (`src-c6-sorts/retouches6.py`) annulait la caméra pour les personnages, seul le décor zoomait. Corrigé. Toute retouche de calque doit garder autant de `save` que de `restore`.
- Les planches de sorts du C6 partagent ces fichiers (`retouches6.py`, `toits6.js`, `volume6.js`) et n'ont pas été reconstruites : les correctifs y viendront à leur prochaine construction.
- Deuxième relecture, en mouvement : le mur qui s'effondre ne perd plus de pan, l'éclat de la brèche couvre le changement d'image quand le Roi devient monstre, la lanterne du Doyen ne change plus de place quand le Veilleur la prend, les créneaux arrachés dérivent, chaque pied a son ombre dans l'escalier, l'aurore n'a plus de bord droit.
