# Saccades de l'entrée de la Voix : la cadence à 120 Hz (24 déc. 2026)
Kevin (Redmi à 120 Hz) voyait de petites saccades dans la scène d'entrée de la Voix (C2, phase I). Cadre : rien ne change à l'écran ni au jeu. Trois corrections, toutes dans `shared/`, donc valables pour tous les chapitres. **Rien n'est mesuré sur le Redmi.**

## Cause principale : une image sautée de trop
`LB.loop` jouait une image sur deux à 120 Hz. Quand une image prend plus de 8,3 ms, l'écran en saute déjà une ; la boucle en sautait alors une de plus, puis levait et remettait son plafond. L'image sortait à 8, 17 ou 25 ms d'écart, sans régularité, alors que chaque image était assez rapide pour 60 par seconde.
Maintenant c'est le temps écoulé qui décide (`LB.LOOP_T.min`) : une image toutes les 16,7 ms. À 60 et 90 Hz, rien ne change. Contrôle : `tests/cadence.js` (écran et durées simulés).

| Écran à 120 Hz simulé | Écarts irréguliers, avant | après |
|---|---|---|
| images de 7 à 11 ms | 125 sur 379 | 0 sur 317 |
| 5 puis 12 ms, une seconde sur deux | 94 sur 316 | 0 sur 317 |
| toujours 4 ms, ou toujours 11 ms | 0 | 0 |

Limite : une image de plus de 16,7 ms reste irrégulière. Seul un dessin plus léger y changerait quelque chose, et cela se verrait.

## Deux pics isolés
- Le nom du boss fabriquait ses calques (1,6 million de pixels) dans l'image où il paraît, en plein chant de la Voix. Ils se font maintenant dans la demi-seconde d'avant, un par image (`LB.charte.prepare`, `LB.NOM_T.avance`).
- Les sons d'une phase se déballaient d'un bloc pendant la première seconde de la scène (71 sons, 19 ms, puis 8 ms ici). Ils se déballent par parts de 4 ms, et par la fonction du navigateur quand elle existe.

## Preuve que l'image est la même
Entrée de la Voix et début de son combat : 280 images comparées avant et après, toutes égales. Entrées de la phase I des C1, C3 et C4 : 108 images chacune, toutes égales.

## Pas fait
- La toute première image d'un chapitre, écran encore noir, cuit le décor d'un bloc : 0,13 s à la Voix, mais 1,6 s au C3 (1561 pièces). La préparer pendant le menu demande un lot à part (mémoire à surveiller).
- L'entrée de la Voix peint environ deux fois plus que son combat (vue rapprochée, reflet) sur le serveur sans carte graphique. L'alléger se verrait.
