# Notes de travail (racine)

Version allégée le 13 décembre 2026. L'ancien contenu complet (outillage détaillé, pièges, journal d'octobre à décembre) est dans `archives/NOTES-2026-12-13-complet.md`. Principes à garder pour les chapitres : `docs/PRINCIPES.md`.

## Règles
1. **Une seule référence** : le dépôt. Jamais de travail sur une copie ancienne ni dans un dossier qu'on ne possède pas.
2. **Tout réglage de timing est dans une table** (`T`, `R_T`, `DG`, `DIFFS`…). Une modification de Normal ne doit pas bouger Facile ni Difficile sans que ce soit dit.
3. **Aucune modification d'une phase non demandée.**
4. **Les contres suivent la règle de la bible** (cloche, éclats, rayon au sol).
5. **Décision de design validée → `DECISIONS.md`** avec sa date.
6. **Rien n'est publié sans test** : bots Normal/Difficile, syntaxe, coup d'œil en image pour le visuel. Le ressenti (musique, timing) se juge sur téléphone.
7. **Les clés de signature ne quittent jamais l'ordinateur de Kevin ni les Secrets GitHub.**

## Commandes
- Build : `python3 build/build_site.py` est le seul script à lancer ; il régénère `site/` (commité). `build_chapter.py <id>` : essai d'un seul chapitre. `build_test.py` : copie de test à crochets `window.__t`, à lancer avant `smoke`, `input`, `audio`.
- Tests : choix et plafonds dans `docs/PROMPTS.md`. CI : `smoke.js ch1`, `fonts-offline.js`, puis les périmètres touchés (`shared`, `ch2`, `ch3`, `hub`) ; tests lourds en manuel. Chromium : `PW_CHROMIUM=<chemin>` si besoin. `errs []` attendu partout.
- Mesure sans console : `tests/mem-probe.js ch1|ch2|ch3` (boucles menu et phases), `tests/soak-probe.js <ch> <phase|menu> [s]` (un seul écran, longue durée), `tests/pause-still.js` (scène figée en pause).
- Du C3 : `tests/ch3-p1.js`, `ch3-p2.js`, `ch3-p3.js` (bots, périmètre `ch3` de la CI).

## Pièges connus
- Apostrophe dans une chaîne JS : `'S'il'` casse tout le jeu ; guillemets doubles.
- `src/parts.txt` d'un chapitre = ordre d'exécution (une seule IIFE), chaque morceau finit par un saut de ligne ; `@shared` y insère `shared/parts.txt`. Un changement dans `shared/` change les trois pages : régénérer `site/`.
- Clés de sauvegarde `lb-…` par `LB.store` / `LB.key` ; texte `_('anglais','français')`.
- Le workflow Android copie `site/` entier (sans `site/src`) dans `www/`.
- Non vérifiés sur appareil : APK minifié avec CSP, pause/reprise audio native, latence audio Bluetooth.

## Journal récent
- 9 déc. (C3, tenir/relâcher) : LB.HERO_T.release (shared/js/16-hero.js) = charge 0,25 s + fatigue 3 / 2,5 / 2 s par difficulté (table commune, plus de DG.hold ni de cap par sort ; Brame : brameFrom par difficulté) ; une fois chargé on relâche jusqu’à la fatigue ; jugement = LB.hero.judgeRelease. Appui refusé inchangé. C2 aligné (fatMax = valeur commune).
- 2026-12-09 · nettoyage : retrait de 4 fonctions mortes du C3 (bone, knot, ivy, restPose) ; site/ régénéré. Candidats docs/fichiers listés à Kevin, non touchés.
- 2026-12-09 : BALANCE, PERF-MOBILE et C3-FICHE-MODELE déplacés dans archives/docs (accord Kevin).
- 9 déc. 2026 : C3 P3, tailles de séries recalées sur PHARE_COMBO du C2 (forme I : normal [1],[1,2], difficile [2],[2] ; forme II : normal [2],[2,3], difficile [2,3],[3] ; facile 1). Cause : le C3 tirait 2 à 3 sorts dès le début, avec des sorts de 4 à 6 s. Pauses inchangées. Tonnerre sur tous les contres de P3 (64-sfx.js), plus seulement rages/ultimes.
- 9 déc. 2026 : C3, voix du chef et des égarés : 16 sons Earshot (sfx3c.py), branchés dans 64-sfx.js sans toucher à la logique ; test ch3-p1/p2 faciles OK (errs []), smoke ch3 n'existe pas (ch1|ch2|all), tests lourds non lancés.
- 13 déc. : audit performance, aucune fuite mesurée ; scène figée pendant la pause (`LB.still`, 3 chapitres) ; `docs/PRINCIPES.md` ; docs allégées (NOTES, COMMUN, CHANGEMENTS archivés). Détail : `docs/decisions/2026-12-13-audit-perf.md`.
- 13 déc. : lag.boule .65 → 0 (C3 P2) : latence contre/renvoi supprimée ; la correction du double retour (a14b1da) était déjà en main.
- 13 déc. : C3 P3, tenir à vortex (th.vtx, th.vx dans 30-p1.js ; dessin vortex() et table VT dans 46-fx3.js ; sons vortex / crackle dans 64-sfx.js) ; test ciblé tests/ch3-vortex.js (ok / trop tôt / pas tenu).
- 13 déc. : C3 P3, contres simples (CTR, ctrLayer dans 46-fx3.js ; tables SP.p3a.ctr / SP.p3b.ctr ; cn des sorts renommés ronce, ronde, vesse, bougies, essaim, arche, fleur, rafale ; sons CTR3 dans 64-sfx.js) ; coup porté commun shared/js/27-impact.js (arrêt sur image dans 96-loop.js, déclenché par S.cnt.stop).
- 13 déc. : C3 P2, contres simples (CTR2, ctrNow, branchAt dans 42-draw2.js ; tables SP.p2.ctr, SP.p2.branch ; kinds liens, fouet, pluie ; S.brk = départs des contres de rage) ; branche maîtresse BRANCH (06-da.js, option décor o.branch, calque L.midBr) ; sons CTR2S / BR2S (64-sfx.js) ; P2 : décor peint une seule fois par image (40-draw.js).
- 13 déc. : C3 rages, commun dans 39-rages.js (RG voile, mkTangle/drawTangle, groundTell, solImpact, GF1 ; table RGT dans 04-tables.js) ; P1 : rageOf/rageBack/rageMid/rageFront/drawBramR/counterP1 dans 40-draw.js ; ultime = SPELLS.foret (SP.p1.ultime) ; sons sol/slap/veil/towerBell dans 64-sfx.js.
- 13 déc. : C3 rages lot B (P2) : rageOf2/rageUnder/rageMid2/armQ/acornQ dans 42-draw2.js ; tables P2.etreinte.arch, P2.glands, P2.finalAt, RGT.v2 ; plan() accepte o.starts, ser.b0 = début de série ; sons : sol (racines de l'ultime), veil, rootsBreak (cage).
- 13 déc. : C3 rages lot C (P3 souche) : scènes rage1s/rage2s/ults dans 46-fx3.js (slamGL, seveSol), SP.p3a.rage1s refait, RGT.v3, RG.fade (39-rages.js), sons sol/veil dans sfxStep3 (groundTap3) ; RG.veilM retiré.
- 14 déc. : C3 rages, recalage P2 sur la planche c3-rages (fouet de la Double Ramure depuis la masse, P2.ultWhip ; la lueur verte de rage s'éteint sous la nuit, D2.veilK). Souche (lot C) comparée en jeu : conforme à la planche.
- 14 déc. : C3 rages lot D (P3 cerf) : rage1c refaite (harde : ghosts pré-rendus, leafBurst, HARDE, hardeBack, hardeLeaves dans 46-fx3.js), rage2c/ultc + voile/annonce du sol/feuilles ; RGT.vc, RGT.bell, SP.p3b.sink ; S.p2T (startPart2) fait s'enfoncer souche fendue, couronne et éclats dans draw() ; sons RAGE3CUE/rageCue3 (harde, feuilles, towerBell pour la souche).
- 14 déc. : C3 chef (10-chef.js) : bras de derrière dessiné après le torse, sous le collet (épaule [24,-110]) ; IDLE eF/hF recalés (42-draw2.js). Souche : stumpLife (46-fx3.js, table SP.p3a.life), S.bs = échelle de respiration lue par drawStump et drawArms, option hits de sceneStump. P1 : lueur verte sous rageOf(now).vk (40-draw.js).
- 14 déc. : perf lot 1 (menus C2/C3 + décor du Phare C2). Décor DA3 (41-beacon-da.js) : cinq calques plein cadre remplacés par un ciel + bandes (haut fondu, mer / récifs / coque+rivage sous la ligne BANDE_Y) ; menu C3 : ramure fondue en un seul calque. Mesures (tests/draw-cost.js, sans carte graphique) : menu C2 17,4 → 0,3 ms/image (Mpx 2,6 → 1,3, comme le C1), P3 C2 16,1 → 2,1, menu C3 17,2 → 10,0 ; calques du menu C2 76 → ~35 Mo. Comparaison d'images avant/après : tests/da3-compare.js (écart moyen < 0,03/255). Aucune fuite sur la durée (3 tours menu/phases, 150 s P1 et P3 : tas, canvas, sons, écouteurs stables). Reste : Ancien de Rouille (P2 C2, ~40 ms/image : calque + 2 liserés recopiés par image), salle des miroirs (P1 C2), décor C3 (DEC.draw).
- 14 déc. : perf lot 2 : règle de budget par chapitre ajoutée à docs/PRINCIPES.md. Ancien de Rouille : emprise réelle des calques mesurée (union = plein calque, moyenne 30 % par image) : un gain sûr demande un rectangle sale par image, non fait ; salle des miroirs : coût dominé par la copie du cadre lui-même (reflet de l'eau, mirrorFloor), non touché ; décor C3 déjà en calques (far, mid, ground, canopy), gain restant faible.
- 14 déc. : hauts faits lot 1 : shared/js/31-feats.js (LB.FEATS, LB.feats : unlock/add/state/gesture/toast/hall, clé commune lb-feats), son commun shared/sounds/haut-fait.mp3 (build/assemble.py ignore shared/sounds). Déclencheurs : LB.hero.stopped (garde, esquive, dôme, relâcher), reflet C2 (16-update.js), ripostes (C1 startOrb/dash/qCounter/R.cn, C2 S.cnt, C3 S.cnt), défaite (C1 sFall, C2 dead, C3 die). LB.feats.busy posé par C2/C3 (cinématiques). Hub : #featBtn, #hfeat, Veille (HUB_T.feats).
- 14 déc. : hauts faits lot 2 : suivi d'essai dans shared/js/31-feats.js (LB.feats.phase/hit/spoil/award/lost/won/tale/reset/sync, tables PHF et CHF), appelé par chaque chapitre au départ de phase (featRun), à chaque coup reçu, à la défaite et à la victoire de phase ; LB.hero.press compte les appuis refusés, LB.cine.create compte une intro ou un outro vu sans Passer (option tale pour une scène sans clé). Hub : bouton resetFeats sous reset (10-hub.js), Veille relançable. Test tests/feats.js dans le job « commun » ; hub.js couvre le bouton. L'Épreuve du C3 n'existe pas : 3-trialE, L-trials palier 3 et L-allbells ne peuvent pas s'allumer avant elle.
- 14 déc. : Épreuve de la terre (C3) : S.key (menu tn/th) vs S.dk (difficulté de base) dans chapters/ch3-hollow-roots/src/js/72-flow.js, tableau de fin et records lb-ch3-best-tn/th, hauts faits via featRun ; Épreuves : toute la vie rendue entre les phases (LB.HERO_DIFF.trial heal:true) ; test tests/ch3-trial.js.
- 14 déc. : nettoyage du code mort : retirés `rageSpread`/`rageRip`/`feet`/`invEz` (C3), `hullSky`/`hullHole`/`REMANENCE` (C2), tests `trial-end.js`/`trial-play.js`/`tuto-persist.js` (ponctuels, jamais lancés par la CI) ; références mortes corrigées (CH2-SPEC, NOTES C2) ; site/ régénéré (ch1 identique). Aucun changement visible.
- 14 déc. : LB.mem (shared/js/09-mem.js) : ensembles de calques (set/use/enter), libérés hors de leurs écrans ; branché sur DA3/DA4/Ancien (C2), décor et sprites (C3), sommet et fonderie (C1) ; tests/mem-ab.js (empreintes avant/après), tests/mem-roundtrip.js (allers-retours rapides), mem-probe.js couvre la phase III du C3 ; site/ régénéré
