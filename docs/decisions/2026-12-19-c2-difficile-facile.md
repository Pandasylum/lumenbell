# C2 : Difficile soulagé, Facile simplifié (19 déc. 2026)

Validé par Kevin le 19 décembre 2026 (« Soulager le difficile en gardant du challenge. Simplifier le facile, pour que ça soit plus accessible »). Applique `2026-12-19-tuto-difficulte.md` au Chapitre II.

## Commun aux trois boss
- Écart minimal entre impacts : 0,75 s dans les trois difficultés (`VX.gap`, `SP.floor` ; avant : Facile 0,6, Difficile 1,05).
- Difficile : combos et pauses du Normal. Pause après riposte 1,65 s (`R_CNT.rest`, avant 1,25). `SP.rest` (pause après combo) retiré.

## Voix Creuse
- Difficile garde : écho permanent, double onde de fin de rage, plancher de la rage 2 (`lateGap`).
- Difficile retire : clone qui répond dès le début (répond après la 1re rage, comme en Normal), 3e orbe de `rageEcho` (2). Pluie d'éclats : espacement du Normal (`RAIN.hard`).
- Facile : un seul sort par série (salve, plainte ou pluie).

## Roi Rouille
- Difficile garde : 4e coup d'ancre à vague (les trois premiers aux temps du Normal : `SP.sweep.d.hard` = 0,6 / 0,95 / 0,85), 2e rage, 5 glas.
- Lame de fond en Difficile : déroulé du Normal plus la chaîne après la 1re vague (`LAME.chain1`). Planche de la 1re vague et décalage de 2,4 s retirés.
- Difficile : mêmes séries que le Normal (sorts seuls et duos, puis duos et un trio).

## Phare Noyé
- Difficile garde : signature (éclair après les faisceaux croisés), 4e pic à contretemps, repos de fatigue 1,2 s.
- Difficile revient au Normal : annonces (`tell` 1), allumage de la lampe, noir entre faisceaux, nombres d'éléments (tempête, nuit, pierres, coups de cloche, ondes, glas), `PHARE_COMBO`.
- Facile : inchangé (déjà sans combo, moins d'éléments, annonces longues).
