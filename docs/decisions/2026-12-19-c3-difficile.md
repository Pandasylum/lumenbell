# C3 : le Difficile au rythme du Normal, une signature par boss (19 déc. 2026)

Application au Chapitre III de `2026-12-19-tuto-difficulte.md`. Validé par Kevin le 19 décembre 2026 (« Une signature par boss »).

## Ramené au Normal (les quatre boss)
- Pauses entre séries : 1,20 s après une série réussie, 0,80 s après une ratée (étaient 0,95 et 0,60).
- Plancher entre impacts de sorts différents : 0,75 s (était 1,05) ; garde-fou villageois : 1,4 s (était 1,5).
- Tailles de combos : celles du Normal. Plus de pause ajoutée après un combo (`rest.hard` à 0).
- Nombre d'éléments de chaque sort, rage 1 et dernier assaut : ceux du Normal.

## Gardé : une signature par boss
| Boss | Signature du Difficile |
|---|---|
| Égarés (I) | Le Semis : une épine ou une liane bloquée sans parfait laisse une graine à taper ; un parfait la brûle. |
| Chef (II) | La Relâche piégée de la boule : un tap entre la tenue et le relâcher. |
| Souche (III) | La vesse géante à tenir, en fin de Vesses. |
| Cerf (III) | L'essaim à tenir, en fin de Lucioles. |

## Inchangé
Valeurs communes (`LB.BOSS_DIFF`, `LB.HERO_DIFF`) : 14 PV (12 en phase III), 2 rages, fenêtre 0,25 s, 3 PV. Les rages 2 (Procession, Pluie de glands, poings alternés, rafales du cerf) restent propres au Difficile.

## Retiré
Seconde écorce, seconde liane, 4e épine des Roses, 4e villageois du Cortège, second Promeneur, 3e Marcheur, 4e coup de Fouet, 3e Racine, 5e bras de l'Étreinte, villageois final de la Double Ramure, 4e pousse du Semis de la souche, seconde Ronde, 3e Porteur, 4e coup de Bois, seconde Charge, grande rafale avancée du Brame, 6e tir de la rage 1 des égarés, dernier assaut allongé des égarés.

Fichiers : `chapters/ch3-hollow-roots/src/js/06-tables.js`, `20-p1-logic.js` (`roseSeq`).

## Facile, phase III : 6 PV par partie (valeur commune)
Décision de Kevin du 19 décembre 2026 : la phase III garde ses deux parties dans tous les modes ; en Facile, chaque partie est raccourcie. `LB.BOSS_DIFF.easy` : `hp3` à 6 (était 8), rage à 3 PV (était 4). Valeur commune, donc aussi au C2 (deux parties) et à la phase III du C1 (une partie). Phases I et II du Facile : 8 PV, inchangé. Fichier : `shared/js/18-boss-diff.js`.
