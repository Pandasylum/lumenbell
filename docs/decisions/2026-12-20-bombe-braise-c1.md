# Bombe de braise : la mécanique du Difficile au Clocher (C1 P3)

Validé par Kevin le 20 déc. 2026 (« parfait », planche v5 `docs/planches/c1-bombes.html`).

- En Difficile, seconde vie du Clocher : la boule de feu crachée (FEU) est remplacée par UNE bombe de braise, reprise de l'ancien sort « Bombes de braise » (commit 65383e77).
- Geste propre, sans feu craché : la main proche plonge dans le poitrail, arrache un cœur de braise, le bras s'arme au-dessus de l'épaule, l'autre main vise, lancer en cloche.
- La bombe grossit en venant (ombre au sol), rebondit une fois, se pose aux pieds du Veilleur, scintille de plus en plus vite, puis éclate (colonne de l'ancien sort). Un seul signe qui grandit jusqu'au coup ; se bloque à l'explosion.
- Elle suit les sorts à distance : pierres, grêle, ondes d'ailes, souffle. Exclus : boule enchaînée (a déjà le double lancer), marteau, griffes, charge.
- Une chance sur deux par sort (Kevin : « 50 % »), jamais deux sorts de suite, jamais dans une rage.
- Le geste part 0,1 à 0,55 s après le dernier coup du sort ; 1,96 s jusqu'à l'explosion, dont 0,6 s posée. Tout dans `BOMBE` (`02-core.js`).
- Rythme interne des sorts inchangé (même rythme que le Normal). La boule de feu de la Fonderie (P2) ne change pas.
- Refusés avant : bombe crachée à la gueule (v1, v4), placée après pierres et ondes (v2), grêle de 5 bombes (v3).
