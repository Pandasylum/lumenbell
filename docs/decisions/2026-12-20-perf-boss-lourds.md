# Perf des boss lourds (20 déc. 2026, Kevin)
- Mesure (`tests/draw-cost.js`, temps des tâches par image, Chromium sans GPU, 1100 × 760) : C1 P1 17 ms, C2 P1 25, C3 P1 36, C3 P2 44, C2 P2 63.
- Le coût des C2 P2 et C3 P2 vient du dessin du boss refait à chaque image (Ancien : 31 pièces avec ombre floue et plans flous ; chef du C3 : butte, égarés, liens), pas du décor ni des recopies.
- Fait sans changement visuel (PR « perf boss ») : Ancien, trame, liserés et pose limités à la zone du corps (ZONE, 34-p2-boss.js), deux trames de rouille fondues ; C3 P2, mise à part du tas limitée à sa zone (TRZ.volR). Écart d'image 0,000 à 0,001. Gain réel faible (8,8 → 7,3 Mpx, 5,7 → 4,9 Mpx).
- Décidé par Kevin : pré-rendre les pièces des boss lourds (Ancien C2 P2, chef du C3 P2), cuites une fois avec leurs ombres, puis seulement déplacées, comme le cerf du C3 P3. Planche avant/après d'abord, code ensuite.
