# 2026-12-24 · Facile : appui raté moins puni, plus de répit

Demande de Kevin (24 déc., 14 h 30) : « Facile un peu plus facile encore ». Proposition acceptée (« 1et2 ok »). C1 à C4, Facile seul ; Normal et Difficile ne changent pas.

1. **Appui raté.** Récupération 0,35 s → 0,14 s (`LB.HERO_DIFF.easy.rm` 0,5 → 0,2) : un appui à vide bloque 0,81 s au lieu de 1,02 s. La moitié exacte (0,51 s) aurait raccourci la parade (0,67 s à elle seule). Choix de la Direction, à revoir sur essai. Pas sous 0,13 s : le souffle du C1 appuyé trop tôt doit encore briser le bouclier (`SOUF.casse`).
2. **Répit.** Le boss relance 3 s après un contre (2,4) et 1,8 s après un raté (1,2) : `LB.HERO_DIFF.easy.repit` = 0,6, ajouté par `LB.RECUP` (`LB.repit()`). Les enchaînements plus rapides du C4 (pont, Sentinelle) ajoutent les mêmes 0,6 s à leur propre pause. Les écarts entre les coups d'un sort, les respirations déjà plus longues (rages, derniers assauts) ne bougent pas.
3. **Moins de coups par série** (choix de Kevin sur carte, 24 déc. ; exemple cité : C1 phase II). Sorts ordinaires seuls, rages et derniers assauts inchangés, Normal et Difficile inchangés :
   - C1 : coup d'ailes 3 → 2, marteau de guerre 3 → 2, grêle de braise 3 → 2 (`DIFFS.easy.court`).
   - C2 : marée montante, 1 pic au lieu de 2. C3 : semis de ronces, 1 pousse au lieu de 2, la ronce vient 0,9 s plus tôt.
   - Gardés : harpon et vague avec planche (la planche frappe deux fois, c'est un seul objet), tempête de cloches (déjà à 2 anneaux).

Remplace, pour le Facile, les valeurs de `2026-12-22-facile-appui-rate.md` et de `2026-12-24-rythme-commun.md`.
