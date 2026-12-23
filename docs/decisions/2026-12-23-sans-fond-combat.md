# La Sans-Fond : gestes, rages, contres et tenirs (Chapitre II, phase III, seconde forme)

Validé par Kevin le 23 décembre 2026 : gestes, rages et contres (« tout me semble bien »), tenirs (« parfait »). Planches : `docs/planches/c2-sans-fond-gestes.html`, `c2-sans-fond-rages.html`, `c2-sans-fond-contres.html`, `c2-tenirs.html` ; sources `docs/planches/src-c2-morts/`.

- Le corps arme, pousse et encaisse ; bras et jupe suivent avec un léger retard.
- Chaque contre lui renvoie sa propre pièce et la touche à sa façon. Pas de contre au Glas : le jeu enchaîne sur la mort.
- Cloches-pièges (sort seul et fin de la tempête) : elles se referment, s'arrêtent 0,35 s (0,55 avant), puis frappent. « Attendre un peu avant de tenir : ça laisse le temps de comprendre. » L'instant où il faut tenir ne change pas.
- Tenirs, même durée en Normal et en Difficile, plus courte en Facile :

| Tenir | Normal et Difficile | Facile |
|---|---|---|
| Faisceau géant du Phare | 1 s | 0,7 s |
| Gouffre | 1,2 s | 0,8 s |
| Éclat | 0,6 s | 0,4 s |
| Tempête | 0,5 s | 0,35 s |

- Gouffre : l'eau tire vers elle 0,44 s avant le tenir (0,52 avant). Qui appuie dès qu'elle l'entoure garde 0,3 s avant la fatigue du Difficile (2 s).
- Tous les autres instants, annonces, fenêtres et points d'impact sont inchangés.

## Codé (23 décembre 2026)

- `49-fond-gestes.js` (`FDG`), `49-fond-pieges.js` (`FDP`), `51-fond-contres.js` (`FDC`).
- Retiré : les anciennes ripostes communes de la phase III (disque doré, grande foudre, apothéose), que rien n'appelle plus. `LB.foudre` ne sert donc plus au Chapitre II (`tests/squelette-ecarts.json`).
- Plafond des halos (`tests/da-baseline.json`) : 17 dans `51-fond-contres.js`, pour neuf contres ; petits sprites chauds, comme sur les planches validées.
- `tests/ch2-retouches3.js` : la forme 2 n'a plus de particules communes, chaque contre a ses éclats.
- Corps du Veilleur pendant un contre, aux trois phases : le geste commun `LB.contre.corpsTir` (il se ramasse, puis tout le corps jette), calé sur l'instant du jet de chaque contre (`corpsContre`, `50-counters.js`). Le bâton garde sa courbe validée.
- Reste : mort de la Sans-Fond, intro et outro, blessures (PR 534), mesure sur téléphone.
