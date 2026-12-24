# 2026-12-24 · Un rythme commun à tous les chapitres

Validé par Kevin le 24 déc. 2026 : proposition acceptée à 10 h 18, cinq autres temps tranchés à 10 h 24. À essayer sur APK avant fusion.

## Les règles
| Quoi | Valeur, la même partout et dans les trois difficultés | Table |
|---|---|---|
| Récupération après un contre | signe suivant 2,4 s après que le contre a touché le boss | `LB.RECUP.ok` |
| Récupération après un raté | signe suivant 1,2 s après le dernier coup du sort ; une vague ou un faisceau qui touche finit d'abord sa route | `LB.RECUP.rate` |
| Écart entre deux coups à taper ou à sauter d'un même sort | 0,9 s au plus ; les syncopes plus courtes restent | `LB.ECART` |
| Annonce d'un coup à taper | 0,7 s au moins | tables des sorts |
| Étourdissement du Veilleur touché | 0,38 s (0,55 s après un tenir) | `LB.HERO_T.hurt` |

Référence : le Chapitre II (« il est dynamique »). Le temps entre le dernier coup et l'impact du contre dépend de l'animation, « tant que ça suit, fluide, rythmé, dynamique » : le contre part sans attente. Le cri de rage dépend du boss.

## Ce qui a bougé
- **C1.** Reprise après un raté 1,2 s (avant 1,7 à 2,6). Second coup de marteau à 0,9 s (1,2). Plus d'étourdissement propre au souffle (0,9), au marteau (0,3 et 0,55), à la fureur (0,55) et aux coups du Clocher (0,55 ; le crochet garde le sien).
- **C1, souffle de feu, sort rapide.** Annonce 0,8 s (0,85 au pont, 0,9 au Clocher ; Facile au Clocher 0,9). Garde aux 9/10 de la garde commune (`T.flpart`, `LB.hero.part`) : 0,6 / 0,3 / 0,22 s, sans grâce une fois le bouclier baissé. Appuyé un peu trop tôt : le bouclier se brise et la flamme touche. C'est la seule garde réduite du jeu. Planche : `docs/planches/audit-c1-souffle-rapide.html`. Remplace `2026-12-23-c1-souffle.md`.
- **C2.** La Voix : plainte 1,4 s d'annonce (1,7), pluie d'éclats 1,7 (2,2), cri 1,5 (2) et cris rapprochés. Nuit du Phare et dernier glas de la Sans-Fond : 0,7 s d'annonce (0,45 et 0,5). Harpon puis planche : 1,1 s (1,5). Harpon et rages : 2,4 s après l'impact comme le reste (2,6).
- **C3.** Les contres des phases II et III partent 0,25 s plus tôt, la suite vient à 2,4 s (jusqu'à 3,1). Liane et coups de bois : 0,9 s entre deux coups (1,35). Toujours calé sur la pulsation de 0,45 s : écart réel jusqu'à 0,25 s.
- **C4.** Coups d'un même sort à 0,9 s (1,1 à 1,6) dans les trois phases : le coup suivant se prépare pendant que le précédent finit (`P3T.serre`). Après un raté au pont, il presse le pas : 1,3 à 2,7 s (3,1 à 6,7).

## Exceptions
- Pont du C4 et Sentinelle : après un contre, l'enchaînement reste plus rapide que 2,4 s.
- Derniers assauts, rages et sorts enchaînés gardent leurs respirations. La Rouille (C2) garde 0,4 s de plus après un raté.
- Le Grand Blanc avancé et le pont du C4 : jusqu'à 2,7 s après certains ratés, le temps qu'il replonge ou que le Frère suivant soit en place.
- Avant et après un tenir ou un leurre : 1,1 à 1,9 s, le temps de lever ou de poser le dôme.

## Jouable pour un humain (demande de Kevin, 24 déc., 11 h)
Un robot aux réflexes humains (`node tools/timings/humain.js chN` : il vise à 0,05 s près, rappuie en 0,09 s) joue chaque sort, puis laisse passer exprès un coup et doit pouvoir arrêter le suivant. À relancer après tout changement de temps, et pour C5 à C7.
- **Un raté n'en entraîne plus un autre.** Grêle de braise (C1) : l'étourdissement commun laisse le temps de rappuyer. Morse (C2) : 0,35 s entre les deux éclairs (0,15). Boule du chef (C3) : l'étourdissement se cale sur le début du tenir.
- **Rien ne se chevauche.** La Voix (C2) : une vague part quand la précédente a quitté l'écran (`SP.wail.tl2`, `SP.reply.wail.gap`). C2, vague ou faisceau reçu : le signe suivant attend la fin de sa route (il venait 0,3 à 0,9 s après).
