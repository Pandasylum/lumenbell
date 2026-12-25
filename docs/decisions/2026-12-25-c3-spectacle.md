# C3 plus spectaculaire (25 déc. 2026)

Validé par Kevin le 25 déc. (« Yes absolute cinema ») sur la planche animée `docs/planches/src-c3-spectacle/`.

- Huit scènes : le perdu (intro), forêt qui se referme de phase en phase, fin des Égarés, fusion et chute du chef, naissance du Cerf, Cerf en combat (souffle, sabot, encaissement), tour rallumée (outro).
- Le décor garde les coups d'une phase à l'autre : fentes du perdu, arbres rompus et tour ébréchée après le Chef, sol brûlé après la Souche, tour éventrée après le Cerf. Vrai aussi en entrant directement en phase II ou III.
- Écart avec le Chapitre I : trois scènes plus longues (naissance 11,4 s au lieu de 9,4 ; fin des Égarés 14,2 au lieu de 10,8 ; chute du chef 14 au lieu de 12,8). Aucun temps de combat ne change.
- Difficile, validé par Kevin le 25 déc. (« Ok pour larbe ») : un arbre de plus dès le départ, puis un à chaque rage, comptés d'une phase à l'autre. Dessin seul, aucun sort de plus.
- Écarts avec la planche : le Cerf ne fait pas zoomer la caméra au repos, seulement quand il est touché ; au repos il gratte du sabot si la pause dure 2,3 s, s'ébroue si elle dure 1 s, souffle sinon (les pauses du combat ne changent pas) ; en Difficile, le premier arbre reste debout tout le combat tant que le contre de rage 2 des Égarés, qui doit l'abattre, n'est pas validé.
- Épreuve : les scènes y sont toujours coupées court, la naissance garde son ancien début.
- Musiques des trois scènes allongées : mêmes prises, remontées sur les nouveaux accents (`tools/son/ch3/scenes_spectacle.py`).
- Coût relevé dans `tests/squelette-ecarts.json` : phase II 5,6 → 6,3 Mpx et 33 → 40 Mo, phase III 4,9 → 6 Mpx et 34 → 41 Mo ; intro et outro baissent (6 → 3,9 et 5,6 → 3,7 Mpx). C'est la forêt et les marques au sol, cuites seulement là où elles peignent quelque chose.
