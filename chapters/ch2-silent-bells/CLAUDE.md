# Chapitre II · Silent Bells (fiche)

Règles : `AGENTS.md`. Journal : `NOTES.md`. Cahier des charges : `chapters/ch2-silent-bells/CH2-SPEC.md`. Sons : `SONS.md`. Textes : `docs/textes/ch2.md`.

## Boss et phases
- Phase I : Voix Creuse (gestes `24-p1-boss`, corps `25-voix-corps`, blessures `26-voix-plaies`, dessin des sorts `39-voix-sorts`, gestes `39-voix-gestes`, contres `51-voix-contres`, ronde `51-voix-ronde`, entrée et défaite `86-cine-voix-entree`, `86-cine-voix-mort`). Phase II : Ancien de Rouille (gestes et Lame de fond `34-p2-boss`, corps `35-ancien-corps`, dessin des sorts `36-ancien-sorts`, gestes et contres `37-ancien-gestes`, défaite `86-cine-ancien-mort`). Phase III : Phare Noyé (gestes et temps `40` à `46`, corps et bras `49-phare-gestes`, contres `51-phare-contres`, entrée `86-cine-phare-entree`, passage à la forme 2 `86-cine-fond-naissance`), forme 2 (corps `41-sans-fond`, mort `86-cine-fond-mort`, `47-p3-form2-logic`, corps et bras `49-fond-gestes`, chemin des cloches-pièges `49-fond-pieges`, contres `51-fond-contres`, `87-p3-form2-render`, rangé après les cinés qu'il lit) ; outils de dessin communs aux deux formes : `41-p3-outils` (`P3_OUTILS`) ; dessin des deux formes, objet `NV` : `48-p3-*` (outils, pièces, tentacule, tour, méduse), `49-p3-*` (sorts, contres, cinés).
- Réveils de rage de la Voix, de l'Ancien et du Phare : `52-rages` (`RAGE`, instants `RAGE_T`). Contre du nuage de rouille : `51-rouille-souffle` (`SOUFFLE`, `SOUFFLE_T` dans `38-spells`) ; la rouille reste toujours du côté de l'Ancien.
- Outils communs des contres : `33-contres-kit` (`CK`).
- Contres de rage et d'ultime, des quatre boss : `18-contres-finaux` (`RIP`, instants `RIP_T`, sons `RIP_SON`), scènes `33-contres-ancien`, `33-contres-ancien-rages`, `33-contres-voix`, `33-contres-phare`, `33-contres-fond` ; naissance du Phare `40-phare-bras`.
- Sorts et motifs des trois boss, table `RHY` : `38-spells`. Tenirs des trois phases (vagues comprises), dôme brisé, trop tard, leçon : `39-tenirs` (table `TENIR`). Dessin d'un sort qui passe sur le dôme : `49-sur-dome` (`SUR`).
- Numéros de phase internes ≠ affichés (voir `NOTES.md`, section Tests).

## Fichiers (`src/js/`)
- Cœur : `02-core` (clés, `DIFFS`), `11-hero-states`, `12-update`, `74-flow`, `96-loop`.
- Rythme : table `RHY` dans `38-spells.js` ; sorts : table `SP`. Jamais de `d.sp` (le smoke échoue).
- Dessin : `14-draw-helpers`, `15-da`, `15-decor-kit` (`DK`, trousse des décors), `15-decor-pieces` (`DK.recif`, `crete`, `nuage`, `banc`, `navire`, `voile`, `fut`, `trousse` : un seul dessin par pièce, à reprendre partout), `16-backgrounds`, `17-decors` (`DEC`, salle, réglages `DEC.T`), `18-hero-draw`, `19-decor-recifs`, `20-decor-cale`. Reprises du 25 déc. (`RPR`) : `15-eau`, `40-phare-matiere`, `40-phare-bras`, `40-voix-miroirs`, `40-fond-cloches`, `40-fond-rayon`, `40-ancien-ombre`. Cinés (bande 80, après `74-flow`) : `80-cine-intro`, `82-cine-da` (`CDA`, cadre commun), `83-cine-plans-intro`, `83-cine-plans-outro` (décors), `83-cine-intro-gestes`, `83-cine-outro-gestes` (ce qui bouge), `83-cine-houle` (l'ombre, l'épave), `83-cine-faille` (la fissure), `81-cerf-*` (cerf du C3, assemblé depuis ses sources), `84-cine-phases`, `85-cine-voix`, `86-cine-ancien`, `88-cine-outro`.
- Son : `04-sfx` (sons de combat compris), `64-music`. Textes : `70-texts`. `12-update` porte `gameUpdate`.
- Ordre d'assemblage = ordre d'exécution : `src/parts.txt` (le numéro suit l'ordre).

## Tests
`node tests/smoke.js ch2`, `tests/trial.js ch2` (logique), `tests/texts.js` (texte), `tests/da-static.js` (graphique). `ch2-bot.js` seulement avec accord de Kevin.

## Pièges
- Retoucher une pièce de l'Ancien (`ANCIEN.PIECES`, `35-ancien-corps`) change aussi le Phare, qui en est fait.
- Source modifiée : `python3 build/build_site.py` et commiter `site/` ; chaque remplacement du build exige une occurrence unique.
- Plus d'écran de démarrage : les tests ouvrent le chapitre direct.
- PV, seuils, rages : `LB.BOSS_DIFF`, jamais recodés ici.
