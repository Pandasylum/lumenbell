# Fluidité sur mobile, C1 à C4 (22 déc. 2026)
Cadre donné : rendu et jeu strictement identiques. Mesures : 915 × 412, densité 2, serveur sans carte graphique ; elles comparent avant et après, ce ne sont pas des temps du Redmi. **Rien de mesuré sur Redmi.**

## Décidé
1. La phase suivante se prépare pendant la carte de victoire (`LB.prep`, `shared/js/11-prep.js`) : 10 ms de cuisson par image, mêmes pièces, cuites plus tôt. Si le joueur appuie avant la fin, le reste se cuit à l'entrée, comme avant. Rien en mémoire réduite.
2. Sous un film, rien d'autre ne tourne : la scène du menu s'arrête (`LB.cine.guette`), l'arène du C1 n'est plus dessinée.
3. Une cuisson lourde en plein combat s'étale : une pièce par image (harde du C3).
4. Un dessin à blanc ne change aucune mémoire vivante (ressorts, compteurs, finesse retenue) : `if(!LB.prep.actif())`.

## Plus longue image à l'entrée d'une phase, par la carte (ms, avant → après)
| | II | III |
|---|---|---|
| C1 | 505 → 42 | 251 → 73 |
| C2 | 326 → 68 | 217 → 54, puis une image à 108 au milieu de l'entrée (déjà là avant) |
| C3 | 744 → 101 ; environ 225 si l'on appuie après 2,5 s | 299 → 87 à 121 |

C4 : pas touché, ses entrées se préparent déjà derrière un noir court.

## Films et sorts
- Outro du C1 après la victoire : 330 à 450 ms par image → 16 à 25. L'arène cachée faisait refaire 19 calques à chaque image.
- C3 phase III, rage de la harde : 171 ms → 96 au plus long de toute la phase.
- Mémoire des calques : outro du C1, 100 Mo → 77 au plus haut ; C3 phase III, 71 → 53. Pendant une carte, deux phases cohabitent : 5 à 20 Mo de plus qu'avant, 71 Mo au plus haut (C3, carte de la phase II).

## Preuve que l'image est la même
Douze combats entiers (toutes les phases, en Difficile) rejoués par un robot, même hasard, avant et après : une image sur dix comparée, 4864 images, toutes égales. Seule différence relevée, sous l'outro du C1 : l'arène cachée par le film n'est plus dessinée ; quatre images du film lui-même comparées, égales. Entrées de phase comparées à part : égales au C1 et au C3 ; au C2, cinq images diffèrent de moins de 0,002 sur 255 en moyenne (l'une diffère autant entre deux passages de l'ancienne version ; les autres ne sont pas expliquées).

## Pas fait
- Les sorts les plus lourds ne sont pas plus légers : le temps part dans la peinture elle-même (tas du chef au C3 phase II, flammes et ailes du C1). Les alléger se verrait.
- Entrée par la frise, le menu ou l'Épreuve du C1 : pas de carte, l'arrêt reste.
