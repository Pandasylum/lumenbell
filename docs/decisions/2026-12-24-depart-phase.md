# Partir du menu droit en phase II ou III sans image figée (24 décembre 2026)

Demandé par Kevin (« et corrige ») après la PR 606. La première image d'une phase cuisait tout son décor et son boss d'un bloc.

- Le menu des phases prépare la phase choisie d'avance (la plus avancée) avec `LB.prep`, comme sous une carte de victoire : `LB.menu` appelle `onChoix(n)`, le chapitre lance ses tâches. Rien ne se prépare s'il y a un combat à reprendre.
- Appui avant la fin, ou autre phase choisie : le menu continue de vivre le temps de finir, 1,2 s au plus (`LB.PREP_T.patience`), puis la phase part (`LB.prep.finit`). Avant, l'écran était figé pendant ce temps.
- Le temps accordé par image compte à partir de la première pièce manquante : une préparation avance plus vite, sous les cartes de victoire aussi.

## Mesures (serveur sans carte graphique, vue téléphone, rien sur Redmi)
Plus longue image au départ, avant puis après, appui 0,5 à 1,5 s après l'ouverture du menu des phases ; d'une mesure à l'autre, l'écart va jusqu'à 0,1 s.

| | phase II | phase III |
|---|---|---|
| C1 | 0,53 s → 0,12 à 0,17 s | 0,56 s → 0,11 à 0,13 s |
| C2 | 0,37 s → 0,29 s | 0,39 s → 0,25 s |
| C3 | 0,93 s → 0,52 s | 0,72 s → 0,22 à 0,26 s |

C4 : 0,25 s, comme sa phase I ; rien n'est préparé.

## Reste
C3, phase II : trop de pièces pour 1,2 s (4,5 s de préparation complète ici).
