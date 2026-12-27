# Contrôle des bruitages, lot 1 (27 déc. 2026)

Sons confiés à la Direction par Kevin ; choix de la Direction.

- Voix de récit (`voix-c<n>-*`) : la musique baisse de moitié le temps de la phrase, dans tous les chapitres (`shared/js/12-audio.js`, `VOIX`). Remplace les deux baisses à part (C6 `sourdine`, C7 `creux`).
- C6 et C7 : bus des bruitages .8 → 1.2, comme le C5 (le modèle de chapitre aussi).
- C6 : le coup critique sonne la cloche claire, comme partout ; la cloche fêlée reste à sa scène.
- `ancre-c2` et `esquiver-c1` : même son, fondu de fin seulement. Une régénération par `tools/son/cc0/choix.py` perdrait ce fondu : le refaire.
- C7 II : les coups de poing des deux dernières rages ont leur élan.
- Non touchés (sons validés), à écouter sur l'APK : tenirs réussis muets du C2 et du C3, annonces du C4 III.
