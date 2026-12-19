# Difficile du Chapitre I, et seconde vie du Clocher en Facile (19 déc. 2026)

Application de `2026-12-19-tuto-difficulte.md` au C1. Proposition validée par Kevin le 19 décembre (boule de feu : « il faut qu'elle fasse partie du combo, mais ok »).

## Règle
Le Difficile garde le rythme, les pauses (`T.wait`, 0,8 à 1,4 s) et les séries du Normal. Il se distingue par les valeurs communes (fenêtre 0,25 s, 3 PV, boss 14 PV, 12 au Clocher, 2 rages) et par un seul ajout par boss.

## Pont
- Retiré : durées raccourcies (`DIFFS.hard.t`), pauses courtes, marteau à 3 coups, souffles enchaînés après un coup.
- Ajout gardé : le double lancer de chaîne.
- Rages : la 1re et le dernier assaut sont ceux du Normal ; la 2e glisse un souffle entre les jets (`DIFFS.hard.fury2`), au rythme des jets.

## Fonderie
- Retiré : rafale de 4 griffes, barrage de 5 ondes (coups à 0,35 s), cri ajouté au dernier assaut.
- Ajout gardé : la boule de feu. Elle conclut un sort à distance (débris, ondes d'ailes), une fois sur deux, jamais deux sorts de suite, jamais au dernier assaut. Elle fait partie de la série : le contre ne vient qu'après elle.
- Rages : le cri avec éboulement ouvre chaque rage ; la 2e rage ajoute un second coup de queue, au même écart que le premier (`Q_T.tail`, 0,85 s).

## Clocher
- Retiré : variantes longues (bélier, combo et explosion ; bombes ; double charge), rafales reprises du pont et de la Fonderie, cri dans les séries.
- Ajout gardé : les rages propres à la seconde vie (même attaque rejouée, quatre lancers, dernier enchaînement) et le coup de queue de la 2e rage.
- En seconde vie reviennent le double lancer (une fois sur deux) et la boule de feu, derrière les pierres et la grêle de braise. Pas derrière les ondes : le Colosse y bat des ailes et n'a pas de pose pour cracher.

## Boule de feu : table `FEU`
Annonce à la gueule 0,75 s (étoile qui grandit, son d'annonce), vol 0,3 s, soit 1,05 s après le dernier coup du sort. Avant : 0,32 s visible à la Fonderie, sans annonce.

## Facile : la P3 garde ses deux parties
Décision de Kevin du 19 décembre : la phase III a deux parties dans tous les modes. En Facile, le Colosse se relève donc au Clocher, en version raccourcie :
- il retrouve les PV communs de la phase III (`LB.BOSS_DIFF`, aucune valeur propre au C1) ;
- séries raccourcies (`DIFFS.easy.cut3` : grêle à 3 blocs, charge sans geyser, 2 ondes) ;
- une seule rage, toujours le râle (un sort par série), jamais de second coup de queue.
Les PV par partie se règlent en commun (`LB.BOSS_DIFF`), pas ici.
