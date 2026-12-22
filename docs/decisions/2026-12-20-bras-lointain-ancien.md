# Bras lointain de l'Ancien : segments dessinés (C2 P2)

Date : 20 déc. 2026 · validé par Kevin (planche docs/archive/planches/c2-bras-lointain.html, « code le bras »).

- Constat : `farUp` et `farLowA` (34-p2-boss.js) appelaient le `seg` global au lieu d'un `seg` local, comme `brasProche` : le bras et l'avant-bras lointains n'étaient jamais dessinés (poing et épaule seuls).
- Correctif : un `seg` local dans chacune des deux pièces, même dessin que le bras proche (`pc`, `FE_F`). Pièces cuites une fois : coût par image non mesurable (33,9 → 32,7 ms, dans le bruit).
- Mort de l'Ancien : les mêmes pièces tombent, l'avant-bras tombe avec le poing.
- Non fait (refusé ou hors lot) : tentacule fine sur les cloches (refusée), refonte de la Sans-Fond (fil dédié), jonction/ancre du Phare (planche P3 v2, à valider).
