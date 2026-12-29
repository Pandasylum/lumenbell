# Raccords des gestes et budget de dessins, C2 à C7 (29 déc. 2026)

Suite de `2026-12-29-rythme-cines.md` (PR 816). Kevin, sur l'ultime du Colosse : « on dirait une cinématique qui se lance en décalé », puis « les effets des autres chapitres auront pas le même soucis ? » et « Fluidifie bien, même sur mobile ». Aucun temps, coup, PV, texte ni son ne change.

## Raccords
- `LB.lie(m, pose, clé, t, champs, durée)` (`shared/js/11-lie.js`) : quand le geste change, l'écart de pose fond en 0,3 s au lieu de sauter. Hors de ce passage, la pose est exactement celle reçue.
- Coude ou main qui passe d'un côté à l'autre : environ 0,2 s au lieu d'une image.
- C2 : l'Ancien. C3 : les Égarés, leur chef, le Cerf. C4 : la Sentinelle, et le Scribe quand la page tombe sur un raté. C5 phase III : le géant (coudes, et une pose de l'ultime écrite 0,08 s avant la suivante, avancée de 0,4 s). C7 : « La nuit tombe » passe devant le Premier en fondu, il ne disparaît plus d'une image à l'autre.
- C6 : contrôlé, rien à corriger. Les secousses de caméra sur un choc sont voulues.

## Dessins par image, à image égale
- `LB.chaine(T).cuit(s)` : un maillon vu de près est peint une fois par inclinaison, puis reposé. C7 : 480 dessins de moins par image en phase III, 330 de plus avec les pierres flottantes et l'anneau d'épaule, peints une fois ; pire image de la phase II, 3163 -> 2174.
- C5 : les petites pierres qui volent, de même (`caillou5`) ; pire image de la phase II, 2689 -> 2356. C2 : crêtes de la mer hors du chemin de lune, un tracé par rang ; médiane de la phase III, 1462 -> 1286.
- Restent au-dessus de la cible (1500) : voir `CONNUS` dans `tests/budget.js`. Plafonds à faire baisser, jamais monter. Rien n'est mesuré sur le Redmi.

## Contrôle
- `tests/sauts.js chN` : rages et ultimes, image par image ; une pièce qui saute plus que son plafond connu fait échouer. `VOIR=ultime:8.75 SORTIE=x.png` donne la planche de six images.
- `tests/budget.js chN` : dessins et points de la pire image.
- Les deux se lancent quand un chapitre est touché seul, pas dans la série complète.

## À valider
Deux images de référence prises pendant un raccord : `ch2/p2-repos-0_5` (bras loin de l'Ancien) et `ch3/p2-repos-0_5` (le chef). 158 autres identiques.

## Accord (Kevin, 29 déc., 23:26 UTC)

- À la question « Je fusionne la PR 819 dès que c'est vert ? Elle change aussi deux images de contrôle, le bras de l'Ancien et le chef du C3, pris en plein geste », avant et après joints, Kevin répond : « ok. Tu peux déjà fusionner ça oui ». Il vaut pour ces deux images et la fusion.
