# Lot 12 · C2 : déplacements

Date : 2026-12-18. Plan : `docs/ARCHITECTURE-CIBLE.md`. Règle du lot 11 : le numéro suit l'ordre d'exécution.

## Fait
- Ordre du C2 : `02-core`, `04-sfx`, `10-effects`, `11-hero-states`, `12-update`, `14-draw-helpers`, `15-da`, `16-backgrounds`, `18-hero-draw`, `24-p1-boss`, `34-p2-boss`, `38-spells`, `40` à `46` (phare, forme 2), `47-p3-form2-logic`, `50-counters`, `52-fx`, `54-stills`, `61-menu-scene`, `64-music`, `70-texts`, `74-flow`, `78-events`, `80-cine-intro`, `82-cine-da`, `84-cine-phases`, `85-cine-voix`, `86-cine-ancien`, `87-p3-form2-render`, `88-cine-outro`, `96-loop`.
- Les deux boss échangent leur place : Voix = phase I (`24-p1-boss`), Roi = phase II (`34-p2-boss`).
- `80-sfx-combat` fondu : tables et `combatSfx` à la fin de `04-sfx`, `gameUpdate` à la fin de `12-update` (c'est de la logique, pas du son).
- `88-lang` devient `70-texts` (avant `74-flow`). `64-prologue` coupé : la tête (intro, `CINE_D`) devient `80-cine-intro`, le reste (sorts, motifs, `RHY`) `38-spells`.
- Même code : lignes de `site/ch2/index.html` triées, seules différences = fins de ligne `// …` qui citent un ancien nom de fichier.

## Preuve
- `texts.js ch2` : mêmes 94 couples (ordre régénéré dans `docs/textes/ch2.md`). `smoke.js ch2` : errs []. `da-static` OK (clés de `da-baseline.json` renommées, plafonds inchangés).

## Écarts au plan, à valider
- `38-spells` : le plan voyait `64-prologue` comme un fichier de ciné ; il contient surtout les sorts des trois boss. Seule la tête devient `80-cine-intro`.
- `87-p3-form2-render` au lieu de `48-p3-form2-render` : lit `CINE_V` (`84-cine-phases`) au chargement.
- `82-cine-da`, `85-cine-voix`, `86-cine-ancien` : sous-noms propres, dans la bande 80 après `74-flow`.
- `trial.js ch2` non lancé (hors consigne de ce lot).
