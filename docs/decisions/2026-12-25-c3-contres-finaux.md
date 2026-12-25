# C3 : contres de rage et d'ultime, dans le jeu

Planche validée par Kevin le 25 décembre 2026 (« Le reste me semble ok ») : `docs/planches/contres-finaux-suite.html`. Modèles : `2026-12-25-c1-contres-finaux.md`, `2026-12-25-c2-contres-finaux.md`. Remplace les contres à la foudre et `2026-12-24-c3-contres-finaux.md` pour les scènes ci-dessous. Aucune foudre dans ce chapitre.

## Ce qui est codé
- Égarés : rage, le feu court sur les ronces de la voûte, qui leur tombent dessus ; rage 2 (Difficile), l'arbre du chemin abattu sur eux. Le dernier assaut garde son onde de feu.
- Chef : rage, le feu passe sous les dalles et jaillit sous lui ; rage 2 (Difficile), sa propre branche tirée, qui casse et le frappe ; ultime, le marteau, de côté puis d'en haut.
- Souche : rage, sa couronne arrachée ; rage 2 (Difficile), un levier sous ses racines ; ultime, trois coups de hache qui l'ouvrent.
- Cerf : rage, le bras de la souche en feu ; rage 2 (Difficile), le muret du chemin arraché et abattu sur son crâne ; ultime, trois flèches de feu.
- Ce qui casse reste cassé jusqu'à la fin du chapitre : arbre, voûte, branche, bras, muret. Le film de fin garde aussi, en Difficile, la souche brûlée de l'arbre et la brèche du muret.
- Anciens contres retirés, dessins et sons (`foudre` et `tonnerre` ne sont plus chargés au C3).

## Durées
Tables `GC3_T` et `CF3_T` (`06-tables.js`). Dégâts, paliers et gestes du joueur inchangés.

## Écarts avec la planche
- Naissance du Cerf : la nuit tombe 0,9 s plus tard et la scène dure 0,9 s de plus. La scène de naissance validée le 25 décembre, plus récente que la planche, cachait la souche ouverte par la hache.
- Fin des rages : ce qui reste au sol s'efface en 0,6 s. La planche s'arrête avant.
- Égarés, rage : les ronces de la voûte brûlent avec le feu du jeu, la planche les montrait en contours clairs. En Difficile, la forêt refermée du jeu reste visible autour.
- Pendant les trois ultimes, les secousses et resserrements de l'ancienne scène sont retirés, sinon ils s'ajoutent à ceux de la planche.

## Outil commun
- `LB.esprit` : la boîte de dessin suit la lanterne pendue au bout du bâton. Bâton à plat, elle était coupée net à droite, jusqu'à 38 unités, au C1, au C2 et au C3. À l'écran : lanterne, crosse et feuille entières ; rien d'autre ne change.
- `LB.elements` : le corps du boss éclairé couvre aussi les bords ajoutés sur un écran large de téléphone.

## Coût
Une image pendant le contre, serveur sans carte graphique, en ms, moyenne avant puis après.

| Boss | Rage | Rage 2 | Ultime |
|---|---|---|---|
| Égarés | 82 / 110 | 72 / 119 | inchangé |
| Chef | 57 / 93 | 56 / 88 | 77 / 103 |
| Souche | 34 / 62 | 36 / 78 | 55 / 81 |
| Cerf | 40 / 68 | 41 / 67 | 57 / 73 |

Soit 1,3 à 2,2 fois, environ 1,6 en moyenne (C2 : 2 à 2,5). Pas mesuré sur le Redmi.
