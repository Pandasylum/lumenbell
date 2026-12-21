# C3 phase III : la souche et le cerf redessinés, transition, Brame (21 déc. 2026)

Validée par Kevin sur la planche `docs/planches/c3-p3-refonte.html` (v2, « valide »). Sources : `docs/planches/src-c3-p3-refonte/`, à appliquer sur le commit 84e3b45. Lot de la refonte (`2026-12-21-refonte-da.md`) : corps, sorts et contres. Référence de rendu : la nouvelle Voix (`2026-12-21-voix.md`).

## Ce qui est retenu
- Un seul trait de famille, le brin de racine : grand pan clair côté lune, plis en fuseau, ombre franche, arête de lune. Pas de rayures égales partout, aucun halo.
- Souche et cerf d'une seule venue : encolure, jambes et bras suivent le geste, l'échine ondule au galop, les sabots tiennent le sol.
- Sorts et contres faits de la même matière : tout sort de terre ou du boss, frappe, puis se retire par où il est venu. Les fleurs du vortex sont celles de la ramure, qui refleurit.
- De la souche au cerf, une seule créature, à vue : elle s'éteint, trois battements, elle se fend, le crâne tourne et devient la tête du cerf, qui s'arrache et brame. Fin à 9,4 s au lieu de 6,9 (`SP.p3a.naiss`, `ko.end`, `ults.split`).
- Vortex : la boule grossit avec ce qu'elle avale, tremble, puis son bord passe à l'ambre : c'est le moment de relâcher. Dans la charge, le cerf s'arrête au bord du dôme et ne couvre plus le Veilleur.

## Brame (Kevin, carte de choix : « Une rafale de moins, signal plus tôt »)
Remplace les valeurs de `2026-12-21-c3-brame-difficile.md`. Marge pour appuyer = de l'appui le plus tôt (relâcher 0,15 s avant la grande rafale, sans fatigue) à l'appui le plus tard (première rafale + 0,2 s).

| | Rafales | La grande | Marge avant | Marge après |
|---|---|---|---|---|
| Facile | 1,35 / 1,8 | 2,25 | plus de 3 s | inchangée |
| Normal | 1,35 / 1,8 / 2,25 | 3,15 (était 3,6) | 0,60 s | 1 s |
| Difficile | 1,35 / 1,8 | 2,7 (était 3,15) | 0,55 s | 1 s |

- Le silence avant la grande rafale reste de 0,9 s en Normal et en Difficile. Aucune accélération.
- Le signal du tenir sonne 0,45 s plus tôt (`SP.p3b.brameSig`), dans les trois difficultés : 0,65 s pour réagir au lieu de 0,2 s.
- Les autres tenirs de la phase III ont tous au moins 1 s de marge et 0,65 s après le signal, dans tous les enchaînements : rien à changer.

## Ce qui ne change pas
Instants des coups, gestes, portées, PV, dégâts, rages, autres sorts. Rien dans `shared/`.

## Mesures (serveur sans carte graphique, très variables ; pas mesuré sur le Redmi)
- Image entière, relevée sur la planche, avant → après : cerf au repos 42,3 → 42,6 ms, souche 51,8 → 52,1 ms.
- Dessin du cerf seul : au repos 2,4 → 2,7 ms (pièces presque immobiles gardées en calques), au galop 3,7 → 7,3 ms. La charge reste donc plus lourde : à juger sur l'APK.

## À savoir
- La planche joue l'ancien Brame (construite avant ce réglage).
- Couleurs accordées au nouveau fond de la phase III (autre lot, pas encore codé). Contrôlées à l'œil sur le fond actuel et sur la version plus sombre : la souche et le cerf restent lisibles.
- L'ancien dessin est supprimé : `44-p3-boss.js` ne garde que les outils et les poses.
