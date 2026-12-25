# C3 : défauts visibles repris (planche avant / après)

`node build.js` fabrique `../c3-visibles.html` à partir du vrai jeu (`site/ch3/index.html`). Validée par Kevin et codée le 25 déc. 2026 (`docs/decisions/2026-12-25-c3-visibles.md`) : la page est figée, `build.js` ne marche plus que sur le jeu d'avant (commit 837b7ee). « Avant » est le jeu tel quel, « Après » passe par les branchements de `accroches.js` (`RC.on`).

| Fichier | Scène | À coder, et où |
|---|---|---|
| `bras.js` | Étreinte du chef (rage 1) | Remplacements exacts dans `37-chef-sorts.js`, bloc « LES BRAS-RACINES » : pied dans le sol, un seul mouvement, sortie 1,25 s avant chaque coup, ronces de la masse repassées devant les pieds. |
| `ronces.js` | Ronces des rages 1 et 2 et du dernier assaut | Remplace le dessin de `VT1` et `VT1F` (`28-p1-render.js`, `rageBack` et `rageFront`) : pousse en pointe, feu qui descend, cassure, chute hors du chemin. |
| `onde.js` | Dernier contre des Égarés | Remplace le bouclier et l'onde de feu, et rien d'autre du contre. `arriere` se peint avant les Égarés (`drawScene`, `28-p1-render.js`). |
| `cloche.js` | Intro, plans C et E (`80-cine.js`) | Les racines descendent et serrent la cloche (0 à 0,78 s), la tiennent au plan E, lâchent à `CT.e.leve` + 0,25 s. |

Coups, durées, musiques et textes ne changent pas. Au codage : coût par image à mesurer, tests `ch3-p1.js`, `ch3-p2.js`, `squelette.js ch3`, `da-static.js`. Les contres de rage et d'ultime sont repris par une autre planche (`src-contres-rages`) : prévenir ce fil avant de coder.
