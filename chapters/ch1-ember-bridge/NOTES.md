# Chapitre I – Ember Bridge (notes du dossier)

- **État** : v1.0 publié. Source découpée dans `src/` (27 octobre 2026, branche `ch1/split`) ; `legacy/` n'existe plus. `site/ch1/index.html` = référence construite par `python3 build/build_site.py` (plus de `dist/` de chapitre), inchangée par le découpage.
- **Assemblage** : `build/assemble.py` colle les morceaux listés dans `src/parts.txt`, **dans cet ordre, octet pour octet, sans rien ajouter**. Le résultat est l'ancien fragment (sans doctype, une IIFE unique) ; `build_chapter.py` et `build_test.py` le transforment comme avant. Pas de modules JS : tous les fichiers JS partagent la portée de l'IIFE ouverte dans `02-core.js` et fermée dans `96-loop.js`.
- **Structure du code** : phases `G` (P1 pont), `Q` (P2 Fonderie, `drawLake`, `lakeY()`), `R` (P3 Clocher, `ringBell`, `FIN`, `finaleScore`) ; cinématiques `SC` (cartons `{d,en,fr}`) et `DRAW=[sStatue,sValley,sTowers,sSea,sDawn,sTitle]` ; panneaux `CARD1`, `LORE`, `showEnd`, `qEnd`, `rEnd` ; i18n `_(en,fr)`.
- **Textes** : `docs/textes/ch1.md` (`node tests/texts.js ch1 --write`) ; textes du code partagé : `docs/textes/commun.md`. Lore : `docs/LORE.md`.
- **Cartes de transition** (fin de phase I : `showEnd`, cas `G.p2` ; fin de phase II : `qEnd`) : ligne du haut « Transition », titre neutre « Phase I/II terminée », le récit dans le texte seulement (voir `DECISIONS.md`, 28 octobre 2026).
- **Tests** : `tests/smoke.js ch1` et `tests/keys.js` doivent afficher `errs []`.
- **Sauvegarde** (28 octobre 2026, `engine/shared`) : `lb-lang`, `lb-snd`, `lb-mus`, `lb-help`, `lb-ch1-intro`, `lb-ch1-end`, `lb-ch1-best-<mode>` par `LB.store` / `LB.key` ; anciennes `eb-…` lues si la nouvelle manque. Son, Musique et Aide mémorisés ; l'aide reprend sa valeur mémorisée à chaque choix de difficulté, coupée là où la case est masquée (`noHelp`).

## Carte de `src/`
| Fichier | Contenu |
|---|---|
| `page/head.html` | `<title>`, metas, liens Google Fonts (retirés par `build_chapter.py`), `<style>` ouvrant |
| `page/style.css` | Tout le CSS (entre `<style>` et `</style>`) |
| `page/body.html` | `</style>`, balisage HTML (en-tête, barres, arène, canvas `#mscene` du menu dans `#menu`, commandes), `<script>` ouvrant ; la carte `#ov`, la pause, l'écran de démarrage et le reste du menu sont créés par `LB.card`, `LB.pause`, `LB.menu` (`shared/js/28-ui.js`) ; la boîte de cinématique `#cine` par `LB.cine` |
| `js/00-open.js` | Ouverture de l'IIFE (suivie, dans `parts.txt`, de `@shared` : le code commun `shared/`, objet `LB`) |
| `js/02-core.js` | `LB.setup` (clés `lb-ch1-…`, anciennes `eb-…`), `_ = LB._`, constantes, `DIFFS`, `RUN`, `T`, `rageHp`, **`CHAPTER`** (table du cadre commun), carte et pause communes (`LB.card.mount`, `LB.pause.mount`), canvas, `el`, `LORE`, utilitaires, repères géométriques |
| `js/04-sfx.js` | `ensureAudio` (= `LB.audio.ensure`), `tone` et `noise` (encore utilisés par la cloche, les cinématiques et les sons sans correspondance), table `SFX` / `SFX_T` et `snd(nom,coef,options)` : bruitages par fichiers `sounds/*.mp3` (écart minimal par son, 4 départs max en 0,1 s) ; `thud`, `boom`, `whoosh`, `footfall`, `anvil`, `painCry`, `roar` jouent des fichiers ; `sBlock`, `sDodge`, `sHurt`, `sHit`, `sFall` (Veilleur et Veilleure : mêmes sons) ; décision `docs/decisions/2026-11-28-son-bruitages-c1.md` |
| `js/08-state.js` | `newGame`, `start`, `press`, intro de phase, `deathCard`, `showEnd` |
| `js/10-effects.js` | Étincelles, titres de phase (`ONO`, sans onomatopée), `hurtCry` (fichier `cri-touche`), cri de la foudre synthétisé (`MEGA`) |
| `js/20-p1-logic.js` | Phase I : logique du combat, rages, `bossStep`, `hud`, `step` |
| `js/21-decor-kit.js` | Kit des décors en volume et vivants (`DK`, réglages `DK.T`), commun aux trois phases (PR 379) |
| `js/22-p1-decor.js` | Phase I : calques statiques du pont (`buildStatic`) |
| `js/24-hero-draw.js` | Raccourci `lanternBeam` ; le Veilleur (corps, sceptre-lanterne, poses, bouclier) est dans `shared/js/20-watcher.js` (`LB.drawWatcher`) |
| `js/26-boss-body.js` | Colosse : **`COLOSSE`** (phase I : calques cuits, queue, fissures par pièce, `plie` / `tete` / teintes), **`COLFX`** (effets réutilisables, non branchés en phases II et III) |
| `js/28-p1-render.js` | Phase I : poses, attaques, effets, aides, `render` ; ripostes (`RP`, `COL_H`, `COL_R`, `MV_S` : réactions de dégâts, rage, gestes de lumière du Veilleur ; voir `docs/decisions/2026-11-27-ripostes-p1.md`) |
| `js/30-p2-logic.js` | Phase II : `Q`, `DG`, repères du fond (`QFLOOR`, `QLAKE`, `QEDGE`), attaques, `lakeY` (horloge de la fin), `qDive`, `qEnd`, `qStep` |
| `js/36-p2-decor.js` | Phase II : fond fixe de la Fonderie (`FDN`, mur, four, rocher ; réglages `DK.T.p2.fond`), appelé par `fdBuild` |
| `js/38-p2-render.js` | Phase II : décor de la Fonderie en trois calques en cache (`fdBuild`, `qBackground`, `drawLake`), creuset du palan et ripostes de fin de rage (`fdCr1`, `fdCr2`, `fdRipFx`), ailes en sprites (`drawWing`, aussi phase I), Colosse du lot 2 (`drawBoss2`, `fdPose`), attaques (`drawHits2`), contres (`drawCnFx`), `renderQ` |
| `js/40-p3-logic.js` | Phase III : `R`, `R_T`, `RATK`, `ULT`, `FIN`, `rEnd`, `rStep`, `rFinale` |
| `js/42-p3-poses.js` | Phase III : poses du Veilleur et du Colosse |
| `js/44-p3-decor.js` | Phase III : décor de la maquette (lot 3, `BEL3` : calques CIEL, LOIN, BEFFROI, SOL, fanal cuits à l'entrée par `BEL3.build()` dans `beginP3` ; brumes, nuages, cloche, neige et vignettage par image), repère décalé de `DY3` (sol de la maquette sur `DECK`), `BELL`, `FANAL3`, `TOWERS3`, cloche (`ringBell`, `bellAng`, `bellMouth`), flaque et neige fondue (`r3Ground`) ; `drawFanal` ne sert plus qu'à la scène du large |
| `js/46-p3-boss.js` | Phase III : Colosse du Clocher (`COLOSSE`), poses calées sur les impacts (`col3Pose`, `col3Hammer`, `col3Whip`, `col3Charge`…), effets de la maquette (`col3Fx`, tornades, geyser, fente), final à genou, pierre sous le fanal ; coup de queue avec demi-tour en volume (`col3Queue`, `Q3T`, `Q3D`, dessin `tourCore` dans `COLOSSE`) et onde de flammes (`col3Onde`, `ONDE` ; effets `drawQueueFx`, `drawOnde` dans 56) ; lot 2 : contres (`col3Contre`, `CN3`, effets `col3CnFx` dans 56), cri de rage, ailes rongées (`COLOSSE.ailes3`), corne brisée (`SP.headB`) |
| `js/48-p3-render.js` | Phase III : aura, fissures, Colosse, contres (cloche, éclats, rayon), grêle, bombes, pierres et cri (`drawHits3a`, lot 4), `renderR` |
| `js/49-p3-end.js` | Fin du chapitre : `FINCINE` (plan final, si l'outro ne se rejoue pas ; statue calculée une fois), instants dans `FIN` ; la mort du Colosse est dans `49-p3-fin.js` (`FINV`, sons `FIN_SON`) ; maquette `docs/decisions/da/ch1-fin.js` |
| `js/49-entrees.js` | Entrées du Colosse, trois phases (`ENT1` à `ENT3`) : instants `E1` à `E3`, sons `E1_SON` à `E3_SON` |
| `js/60-menu.js` | `CARD1`, `goPhase`, options, pause (`setPause`), réessayer, menu commun (`LB.menu.mount`, braises), `showMenu`, difficultés (`applyDiff`, `LB.help.use`), entrées communes (`LB.input.bind`) |
| `js/64-music.js` | Musique : menu et combat = fichiers `sounds/musique-*.mp3` (un tour programmé par période, sans `loop` : tables `MFILE`, `MVOL`, `MT`), `bandeSon` (intro, outro) ; synthèse gardée pour le final (`finaleScore`), le plan large (`spaceStep`) et les montées des rages ; `MUS`, `musTick` |
| `js/70-texts.js` | Textes d'interface hors menu (`UIT`, `UIA`), `applyLang` (rappelé par les boutons de langue de `LB.menu`) |
| `js/72-boot.js` | Démarrage (`buildStatic`, `newGame`, `showMenu`) |
| `js/80-cine-intro.js` | Cinématique d'intro : scènes `DRAW`, cartons `SC` (durées), bande-son `musique-intro` (`bandeSon`), titre `LB.title` ; cadre `LB.cine` (`CINE`, drapeau `lb-ch1-intro`) |
| `js/88-cine-outro.js` | Outro de la vraie fin : scènes, cartons `SC`, bande-son `musique-outro` (`bandeSon`) ; cadre `LB.cine` (`OUTRO`, sans drapeau) |
| `js/96-loop.js` | `endSeen`, `trialOpen`, boucle `frame`, **fermeture de l'IIFE** |
| `page/end.html` | `</script>` |

Les textes `_()` restent là où ils sont utilisés (le découpage n'a rien déplacé) : grep le texte dans `chapters/ch1-ember-bridge/src/` pour trouver le fichier (`docs/textes/ch1.md` n'indique plus fichier:ligne).

## Pièges du découpage
- **L'ordre de `parts.txt` est l'ordre d'exécution.** Une seule IIFE : déplacer un morceau peut casser une `const` utilisée avant sa déclaration (TDZ) même si le build « passe ». Ne pas réordonner sans raison.
- **Chaque morceau finit par un saut de ligne**, et tout fichier de `src/` doit être listé dans `parts.txt` : `assemble.py` refuse sinon (erreur claire plutôt que JS collé ou fichier ignoré).
- **Ancrages des scripts de build** : `build_chapter.py` cherche `<style>`/`</style>` et les 3 liens Google Fonts (`page/`) ; `build_test.py` cherche `requestAnimationFrame(frame);\n})();` (fin de `96-loop.js`) et `LB.cine.create({key:'intro',` (`80-cine-intro.js`, pour y ajouter `testSeen:true`). Ne pas modifier ces lignes sans adapter les scripts.
- Le texte d'ouverture de la phase I n'existe plus qu'une fois : `CARD1` dans `js/60-menu.js` (la carte est créée par `LB.card`).
- `js/72-boot.js` finit par un commentaire « écran de démarrage » qui décrit en fait le code de `96-loop.js` : laissé tel quel pour rester octet pour octet identique.
- Les coupes sont faites sur les commentaires de section (`/* ---------- … */`) ; la ligne vide qui précède reste à la fin du morceau précédent.

## Historique
Sessions d'octobre et novembre (passage au commun, Fonderie, cadre commun, DA de la phase II) : `docs/archive/notes/NOTES-C1-sessions-2026-10-11.md`.

## Fiche du boss et de la phase III (venue de `BIBLE.md`, 18 déc. 2026)

Référence C1 déplacée telle quelle ; le tableau des difficultés vit dans `shared/js/18-boss-diff.js` (règle 7).

**Épreuve du feu** : les trois phases d'affilée, 4 PV au départ, tous les PV rendus entre les phases, une mort ramène à la phase I. Normal et Difficile.

### Le Colosse de braise
- **Silhouette** : le `COLOSSE` (`chapters/ch1-ember-bridge/src/js/26-boss-body.js`), dessiné une seule fois et partagé par les trois phases (direction artistique du 2026-11-27 : `docs/decisions/2026-11-27-direction-artistique.md` ; phase III : `docs/decisions/2026-11-27-clocher.md`).
- **Équipement** : bandoulière de chaîne, épaulettes en enclume, boule hérissée à la chaîne (la boule enchaînée), marteau à deux mains, queue. En phase III, marteau rangé dans le dos et boule en bandoulière hors de leurs attaques.
- **Boule enchaînée** : la chaîne du torse ne se déroule plus, dans aucune phase ; en phase III, il décroche la boule de sa bandoulière, la fait tournoyer et la lance (attaque « La boule enchaînée » ; en Difficile « Double lancer », « Quatre lancers »).
- **Blessures (phase III)** : à la première foudre, la grande enclume de l'épaule cède (le bec tombe, cassure de braise) ; à la foudre qui le ramène à la vie, les ailes sont rongées (trous au liseré de braise, membrane déchirée, os à nu) et retombent ; à la première foudre de la seconde vie, la grande corne (à droite de l'écran) se brise et tombe. Tout reste brisé jusqu'à la fin ; fissures de braise ; la scène de fin coupe ensuite les ailes. Les ailes sont les mêmes en phases I et III.
- **Rages** : Râle d'agonie, Fureur, Embrasement ; en Difficile : Fureur de braise, Danse des chaînes, Embrasement final.

### Les trois phases
| Phase | Décor | Fin de phase |
|---|---|---|
| I | Le pont de pierre | Il plonge par la brèche dans la fonderie cachée sous l'arche ; le Veilleur saute à sa poursuite |
| II | La Fonderie (chaînes, lac de lave) | Le grand four engloutit le Colosse ; ravivé, il s'envole par la cheminée |
| III | Le sommet du Clocher | Scène de fin |

Textes exacts : `docs/textes/ch1.md`.

### Les contres de la phase III
**Le physique se contre à la cloche, la distance avec des comètes, les armes avec le rayon du sceptre, la rage avec la cloche puis la foudre.**

| Famille | Contre du Veilleur | Attaques concernées |
|---|---|---|
| Physique | La grande cloche sonne : ses ondes roulent jusqu'à sa tête, KO auditif mains sur la tête (1,3 s), sans étoiles ni éclats d'impact (le son étourdit) | Griffes ; charge, piétinement, geyser ; cri (Difficile) |
| Distance | Cinq comètes de lumière, de la lanterne à son cœur | Grêle de braise, chute de pierres, souffle de flamme, ondes d'ailes |
| Armes | Le rayon du sceptre frappe le marteau qui retombe sur un faux coup de plus et le repousse, il encaisse ; la boule enchaînée, cueillie au sol, lui est renvoyée en plein torse | Marteau de guerre, combo, boule enchaînée |
| Rage | La cloche l'étourdit dans sa furie, puis la foudre s'abat (tête et cœur ; la grande corne à la première foudre de la seconde vie) | Toutes les rages |

Rage : il se ramasse, pousse son cri (ondes et éclats de braise au sol, la nuit rougit), fissures de braise et flammes jusqu'à la foudre, comme en phase I.

Le Colosse a deux armes : la boule hérissée à la chaîne et le marteau à deux mains ; les noms affichés « marteau » sont corrects. Le nom affiché d'une attaque doit toujours correspondre à l'arme et au contre réellement utilisés.

### La scène de fin
1. Le Colosse lève sa masse. 2. La grande cloche répond et le désarme. 3. Un tir de lanterne dans chaque aile. 4. Coup final, effondrement, cloche, fondu, invitation à appuyer sur Espace. Puis l'outro (cartons) : le Colosse est une statue de pierre noire face à la cloche, les Flèches répondent, le Phare Noyé reste muet, le Veilleur part vers la côte. La musique suit la séquence.

### Réglages sensibles (ne pas toucher sans validation)
- Fenêtre de blocage du souffle de flamme : 0,2 s ; préparation du souffle phase III Normal : 0,9 s ; phase I inchangée en Normal.
- Garde en phase III : 0,333 s avec 0,06 s de grâce.
- 18 déc. 2026 · Lot 5 VFX : réglages de dessin des sorts dans `VFX` (`10-effects.js`), outils `fxNuit`, `fxBlesse`, `fxEtincelles` communs aux trois phases ; les impacts de la phase I passent par `k3contact` (phase III). `G.wound` n'est plus allumé (contre du souffle au torse).
- 19 déc. 2026 · C1 plus dynamique : `DYN_T` et `DYN` (`10-effects.js`) pour les pauses habitées (chaine, vol, garde) et la caméra des temps forts (`LB.fx.temps`) ; `T.wait` = pause du pont Facile et Normal (0,8-1,4 s) ; `col3Charge` : poses PRESSE et LEVE autour du geyser. Piège : `tests/boss-diff-static.js` refuse tout champ écrit `u:0` dans le chapitre.
- 19 déc. 2026 · Difficile au rythme du Normal (docs/decisions/2026-12-19-difficile-c1.md) : `DIFFS.hard` n'a plus `t`, `waitMin/waitMax`, `chain` ; `QAH`, `ALLKH`, `swq`, les états `sw3*` et le souffle enchaîné sont retirés ; table `FEU` (`02-core.js`) pour la boule de feu, `Q_T` (Fonderie). Code mort des variantes `a.h` du Clocher (bombes, bélier, double charge) retiré le 19 déc. (`a.h`, `chargeXH`, `heroFlip`, `col3Stab`, `k3bombes`, `drawMarteauOnde`). Reste : `aq` du souffle, cas `sw3*` de `tests/ch1-bot.js`, `RATKH` (vivant), son `bombe` (inutilisé).
- 19 déc. 2026 · Facile : seconde vie du Clocher (`DIFFS.easy.cut3` = coups gardés par sort, râle seul ; PV communs) ; la ligne « Facile : sans seconde vie » plus haut est caduque.
- 20 déc. 2026 · Lissage (docs/decisions/2026-12-20-lissage-personnages.md) : `COLOSSE.LIS` (pièces sans liseré, passe silhouette `LIS.px` décalée `LIS.d`, marteau, boule et paulRP via `bakeK`), `COL_VIE` (haut du corps à l'entrée, 28-p1-render.js).
- 20 déc. 2026 · Bombe de braise (docs/decisions/2026-12-20-bombe-braise-c1.md) : coup `bomb` (table `BOMBE`, `bombeT()` dans 02-core.js ; `col3Bombe` superposé à la pose du sort dans 46 ; `k3bombe`/`k3bombes` dans 48, dessiné pour tout sort). `FEU` ne sert plus qu'à la Fonderie (`FEU.p3`, `K3_CRACHE`, `k3feu` retirés). Planche : docs/planches/c1-bombes.html.

- 20 déc. : outro C1, cloche de l'amorce balancée (vent + battant) ; elle utilisait déjà le dessin commun BEL3, seulement figée (R nul hors jeu, angle 0).
- 21 déc. : sons accordés à l'image (chaîne armée et lancée, marteau, rage de la Forge avec embrasement à COL_R.cri0, pas du Colosse, lancements P2-P3 via SPELL_L/SPELL_I sans enclume par défaut) ; docs/decisions/2026-12-21-sons-accord-image.md.
- 21 déc. : mémoire du C1 P3 (124 → ~99 Mo à dpr 2). Calques du pont (ciel, pont, vignette) = ensemble LB.mem `c1-bridge`, libérés en P3, accès par pFar()/pBridge()/pVig() ; vignettes P1 et P3 cuites au quart de la finesse (écart max 1/255) ; Colosse = ensemble `c1-colosse` (libéré seulement si calque vidé). Commun : LB.mem.lost() (événements contextlost/contextrestored des calques + calque témoin relu toutes les 2 s) libère tous les ensembles, refaits au prochain accès.

- 21 déc. : fin P3 (plan large + glas) : lueurs des tours posées à la baie (DK.T.p3.tours, `FENETRES` dans 49-p3-end.js), plus à la pointe ; tableau final idem. `glas.mp3` recoupé au coup (329324, 7,5 s, 5 s) : l'ancien fichier avait son coup à 7,5 s, d'où le décalage avec l'onde. Plus de tintements à la remontée de PV du Colosse (P3 seconde vie), à la foudre contrée ni au début du contre-cloche ; tintement du parfait gardé.

## 21 déc. 2026 · Refonte, lot 1 (P1)
Lune derrière le Colosse, sol éclairé dalle par dalle (`BRD.lum`), matière du Colosse (`LB.da.matiere`), souffle et comètes sur le feu commun (`LB.fx`). Aucun timing changé. `docs/decisions/2026-12-21-refonte-da.md`.
P2 : bâton planté au repos, pointé pendant un contre (`drawHero2`).

## 21 déc. 2026 · Refonte, fonds de la P2 et de la P3
Tout le décor de la P2 est dans `36-p2-decor.js` (`FDN.back` derrière le Colosse, `FDN.dessus` devant : lave, rebord, avant-plan ; `FDN.cuve` : le creuset) ; `38-p2-render.js` garde chaînes, creuset en mouvement, ailes, Colosse. `BEL3` (`44-p3-decor.js`) garde ses entrées ; `BEL3.plans(c,t,entre)` dessine ce qui sort des nuages entre deux nappes. Matières communes : `KT` (`23-decor-matiere.js`). Tours : baie grise dans le décor, `FENETRES` l'allume au final. Mesures et reste à faire : `docs/decisions/2026-12-21-c1-fonds.md`.

## 21 déc. 2026 · Menu refait
`61-menu-scene.js` sur `LB.menuScene`, en deux parts (`lent`, `vif`) ; Colosse derrière un banc de nuages. Décision `docs/decisions/2026-12-21-hub-menus.md`.

## 22 déc. 2026 · Colosse redessiné
`26-boss-body.js` (COLOSSE), `27-boss-fx.js` (FXN, COLFX), `47-p3-contres.js` (RET). Pièce modifiée : `tools/colosse-cadres.js`. Les pièces sont recuites à chaque phase (lumière propre, table `ACC`), sur la première image, noire. Décision `docs/decisions/2026-12-22-colosse.md`.

## 22 déc. 2026 · Refonte, intro, outro et tableau final
Kit des cinés : `78-cine-kit.js`. `CK.put` et `CK.spr` cuisent les calques d'un plan, `CK.scene(cle)` change de plan, `CK.vide()` en fin de ciné. `SOMMET.draw` : le sommet du Clocher en plan fixe, commun à l'outro 1 et au tableau final. `BEL3.pieces` donne les dessins du Clocher sans leurs calques ; `BEL3.bell` n'existe plus. Un calque `LB.ailes` se pose en `drawImage(calque,0,0,W,H)` : il s'élargit seul. Mesures : `docs/decisions/2026-12-21-c1-fonds.md`.

## 22 déc. 2026 · Musiques à vrais instruments
`64-music.js` ne fait plus que programmer des fichiers. `MFILE` : période de chaque boucle (doublée). `MFIN` : les trois fichiers du final, posés sur `FIN`. `RISE` : le choc de `musique-montee` tombe à 1,2 s, avancé ou retardé selon la rage. `gameGroups` : groupes de sons à décoder (palier en cours et suivant). Décision `docs/decisions/2026-12-22-c1-musiques.md`.
## 22 déc. 2026 · Effets repeints
Creuset, tornade, brèche, cloche, foudre : formes communes `LB.fx` (`shared/js/23-fx-kit.js`), appelées depuis `38-p2-render.js`, `28-p1-render.js` (`BREACH`, puits cuit une fois), `46-p3-boss.js`, `49-p3-end.js`. Décision `docs/decisions/2026-12-22-effets-peints.md`.
## 22 déc. 2026 · Menu et cinés accordés
`61-menu-scene.js` : `MS_T.matiere`, part de la peinture du Colosse dans la silhouette. `88-cine-outro.js` : `OND_F`, ondes `LB.fx.onde`. `80-cine-intro.js` : `cadreTel`, le Veilleur à droite de la légende sur téléphone (`CK.legende`). Décision `docs/decisions/2026-12-22-coherence-menus-cines.md`.
- 22 déc. 2026 · Son : bus sfx 1.62 (`02-core.js`). Décision `docs/decisions/2026-12-22-controle-sons.md`.

## 22 déc. 2026 · Boss du menu dans l'ombre
`MS_T.matiere` 0,05. Décision `docs/decisions/2026-12-22-menus-boss-ombre.md`.

- 22 déc. 2026 : chaîne double en feu (`feuB`, `VFX.boule`), fumée des débris et tornades (`FXN.sillage` / `tornade`, `fume`). `drawDblTell` retiré du pont. Le double lancer du Clocher (Difficile) dessine encore des « !! » (`48-p3-render.js`) : à trancher.

## 22 déc. 2026 · Demi-tour en volume du Colosse
Une pièce du corps qui change de forme : revoir aussi ses vues du demi-tour (`cuireTour`, tables `LTE`, `LBU`, `LVE`). Décision `docs/decisions/2026-12-22-colosse-demi-tour.md`.

## 22 déc. 2026 · Fluidité
`COLOSSE.prepare(n)`, `FDN.prepare`, `BEL3.prepare` : phase suivante cuite pendant la carte (`LB.prep`), un second jeu de pièces adopté par `accord()`. Sous un film, l'arène n'est plus dessinée (`96-loop.js`) : elle vidait et recuisait les calques de l'outro à chaque image.

## 22 déc. 2026 · Battant de la cloche
Boule découpée à l’ouverture de la cloche (ellipse de la lèvre) et remontée à `Z.len+2.4` : elle ne passe plus sous le bord.

## 22 déc. 2026 · Blessures des rages
`S.bl` = instants où g, s (P1), b, t (P2) cassent, posés par `blesse` (`27-boss-fx.js`), l'ultime complète. `BASE` (`26-boss-body.js`) : pièces déjà perdues à l'entrée d'une phase, cuites abîmées ; `piece()` cuit les autres à part. Chutes : `BLES`. Décision `docs/decisions/2026-12-22-blessures-rages.md`.

- 22 déc. 2026 : textes harmonisés (docs/decisions/2026-12-22-style-ecriture.md).

- 23 déc. 2026 : la pulsation du bouton (leçon du premier bloquer) est retirée à chaque changement de phase (`goPhase`).

- 23 déc. 2026 : leçon du bloquer alignée sur la recette commune (docs/decisions/2026-12-23-lecons.md).

## 23 déc. 2026 · Défaites des phases I et II
`PONT` et `FONDE` dessinent toute l'image dès que `G.boss.s==='fin'` ou `Q.mode==='lake'` ; tout est fonction du temps, sons et dégât dans `FP_SON` / `FF_SON`. En phase II, la scène part dès l'enchaînement esquivé (avant : après 3,9 s) ; en Épreuve elle s'arrête à 6,5 s (3,9 + 2,6, comme avant) et ses 3,9 premières secondes comptent au chrono, comme avant. `RACCORD` fond la dernière image du combat en 0,2 s. Mesure (serveur sans carte graphique, 915 × 412, médiane / max) : combat P1 22 / 35 ms, scène 31 / 72 ; combat P2 18 / 27, scène 22 / 47. Redmi : pas mesuré.

## 23 déc. 2026 · Mort du Colosse (phase III)
`FINV` dessine de la foudre au glas, `FINCINE` les deux derniers plans. Instants : `FIN` seul ; la musique du final lit `debut`, `coup`, `chute`, `large`. L'aile cède `CEDE` s après le coup. La pierre : calque à la taille du Colosse, filtre gris à 75 %, puis figé. Mesure (serveur sans carte graphique, 915 × 412, médiane / 95 %) : contre 24 à 34 / 39 ms, mort 35 / 42, pierre 36 / 53, glas 21 / 23. Redmi : pas mesuré.

## 23 déc. 2026 · Blessures du Colosse
`26-boss-body.js` : `CR[n]` cuit les pièces du cran n (elles héritent du cran d'avant), `BASE[PH].n` = cran déjà atteint en entrant ; `o.bl` + `o.tb` (horloge) donnent le cran et le choc, `o.poids` la part de posture voûtée. Nouvelle plaie : la peindre avec `PLC.breche`, qui note sa forme pour pouvoir l'éteindre. Demi-tour : `deuxCotes` peint la plaie de chaque côté, `SP.T.L` porte les membres passés de l'autre côté. Morceaux : `MC` (dessin) et `BLES.chute` (vol).
## 23 décembre 2026 : intro et outro réanimées
- `PLANS` dans `80-cine-intro.js` et `88-cine-outro.js` ; planches `docs/planches/c1-intro.html` et `c1-outro.html`, décision `docs/decisions/2026-12-23-c1-intro-outro.md`.
- Ombre du Colosse : `ombreVif` ; `fin` baisse la finesse des calques (0,6 à la Fonderie, où la brume l'adoucit).
- Les instants suivent la bande-son (`A4`, `A5`) : ne pas les déplacer sans refaire le fichier de musique.

## 23 décembre 2026 : gestes de combat
- `27-gestes.js` (`GST`) : `suit` choisit la piste selon l'état (tables `PONT_`, `fonderie`, `tour`), `dessine` remplace `COLOSSE.draw` et lui rend la main quand aucun geste ne joue. Décision `docs/decisions/2026-12-23-c1-gestes-combat.md`.
- Une piste comptée depuis son impact (temps négatifs) se construit avec `piste`, pas `P_` : `P_` pose une pose neutre à 0 et casse le coup.
- Phase I : `JET_O` suit les plaies du corps pendant la rage, `repose` le remet en place.
- États comparés à l'ancien dessin sur neuf séries : identiques. Temps par image sur serveur : médiane de -9 à +7 ms selon la série (mesure bruitée). Pas mesuré sur Redmi.
- Les planches des gestes, des sorts et des entrées se rebâtissent sur le site d'avant ce lot : `corps.py` est maintenant dans `26-boss-body.js`.

## 23 déc. 2026 · Sorts et contres repeints (`SRT`, 27-sorts.js)

- Dessin seul. `SRT.marteau` lit `G.swTrail` en angle autour de la main, jamais en ligne droite ; `SRT.corps(opt)` donne le geste du Veilleur pendant les contres de la Fonderie (`opt.anim`), rien en mouvement réduit.
- `FXN.croissant(c, x, y, angle, rayon)` : un seul appel, les tons et les lambeaux sont dedans.
- Rayon, éclat d'un coup porté, corps qui tire : `LB.contre`.
- États et PV identiques à l'ancien dessin sur sept séries. Temps par image sur serveur : de -11 à +10 ms selon la série, mesure bruitée. Pas mesuré sur Redmi.

## 23 déc. 2026 · Entrées refaites (`49-entrees.js`)

- `E1`, `E2`, `E3` portent tous les instants, `E1_SON`, `E2_SON`, `E3_SON` les sons ; `ENT1`, `ENT2`, `ENT3` dessinent la scène entière en fonction du temps (`G.it`, `Q.t`, `R.t`). `ENTK` : cri, souffle, noir du début, nom du boss.
- `render`, `renderQ`, `renderR` leur rendent la main tant que `mode === 'intro'` ; le combat ne connaît plus l'entrée (`G.ix`, `COL_VIE`, `planEntree` retirés). `col3Warm` prépare toujours les pièces de la phase III pendant la scène. `COL3` se remet à zéro sur un nouvel état (`COL3.jeu`).
- Temps par image sur serveur, médiane avant / après : 38,6 / 37,9 ms, 33,9 / 30,7 ms, 31,4 / 38,7 ms (phases I, II, III). Pas mesuré sur Redmi.
- Musiques de scène (`musique-s-p1in`, `p2in`, `p3in`) calées sur les anciennes durées : à recaler sur `E1`, `E2`, `E3`.

## 23 déc. 2026 · Souffle : fenêtre commune

- `stopsPf(p)` sans réglage pour le souffle (phases I et III) : plus de `T.flwin`, `BRW`, `BASEW` ni `fm`. Le bot (`tests/ch1-bot.js`) et la copie de test ne les lisent plus.

## 23 déc. 2026 · Calme du début

- `T.calme` (1 s) avant la première attaque des phases II et III (0,6 et 0,7 s avant) ; la phase I garde 1,2 s. Contrôlé par `tests/tenirs.js ch1`.

## 24 déc. 2026 · Temps réunis

- Les temps encore écrits au milieu du code sont dans les tables, valeurs inchangées : phase I `T` (`02-core.js`), phase II `Q_T` et `Q_CN` (`30-p2-logic.js`), phase III `R_T` et `RATKH_T` (`40-p3-logic.js`). Le dessin (`27-gestes.js`, `28-p1-render.js`, `38-p2-render.js`) lit les mêmes tables. Comparé avant et après : états du combat et images identiques sur 200 s par phase et par difficulté.
## 24 déc. 2026 · Image à la bonne largeur

- `cv.width=W*dpr` est posé une seconde fois après `LB.menu.mount` (`60-menu.js`) : `LB.ailes` mesure l'arène au moment où la largeur est écrite, et la mise en page paysage n'existe pas avant ce montage. Contrôle dans `tests/squelette.js`.
- Copie de l'image du combat (`RACCORD`) et calque de l'éclat (`COLOSSE`, `corps`) : largeur `LB.ailes.rw(cv)`, pose après `LB.ailes.raw(c)`. `cv.width` ne compte pas les ailes : la copie serait décalée, le calque coupé au bord de l'arène.
- 24 déc. 2026, rythme commun (`docs/decisions/2026-12-24-rythme-commun.md`) : `repart(S,'ok'|'rate',d)` pose le repère, `reprise(S)` donne l'attente. Un nouveau contre ou un nouveau raté doit appeler `repart`, sinon l'attente retombe sur `T.wait`. `LB.hero.part` est remis à chaque image par les trois phases. Les poses du marteau et du souffle ont leur durée dessinée (`RETOUR`, `INS`, `27-gestes.js`), étirée sur `T`.
- 24 déc. 2026, souffle du Clocher : le jet suit `JET3` (`46-p3-boss.js`, temps canonique : 1 = le coup). Son front quitte la gueule ouverte et touche la garde au coup, comme au pont. Avant, il était arrivé en 0,13 s puis attendait 0,16 s devant le Veilleur. Coup, garde et durée du sort inchangés.
- 24 déc. 2026, une seule fin (`docs/decisions/2026-12-24-c1-fin-continue.md`) : `FINV.approche` amène l'anneau là où l'image suivante le montre (`VISE`, à recaler si le premier plan de l'outro ou la statue change de cadre) ; `OUTRO.reste` garde le dernier plan vivant sous la carte (`R.apres`) ; le calque du Colosse de pierre est cuit deux fois plus fin, pour l'approche.
- 24 déc. 2026, départ des fins I et II (`DEPART`, `27-fins-kit.js`) : le combat rejoint d'un vrai mouvement la première image de la scène, au lieu de fondre deux poses différentes (deux Colosses l'un sur l'autre). Phase I : état `fy_sol`, 0,55 s (`T.fysol`), pas en Épreuve ; phase II : pendant la fin du dernier sort (`Q_T.sol`), sans temps ajouté. Changer la clé 0 de `29-p1-fin.js` ou `39-p2-fin.js`, c'est changer aussi `DEPART`.
- 24 déc. 2026, pauses vif / moyen / lourd (`docs/decisions/2026-12-24-pauses-par-sort.md`) : `POIDS` (`08-state.js`), 4e argument de `repart` ; sans lui, moyen (rages).
- 24 déc. 2026, C1 plus spectaculaire (`docs/decisions/2026-12-24-c1-spectacle.md`). `SCN` (`27-scenes-kit.js`) : calque, caméra et voile communs aux scènes ; une copie d'image passe par `SCN.vers`, à cause des ailes. `VIVANT.geste(ph)` ne rend une pose que si le boss est libre ; `E.vue` garde la dernière pose pour les effets. `MARQUES` : état dans `G.marque` et `Q.marque`, une marque par palier de PV, dessin cuit dans le calque `c1-marques`. `SUITE.arme()` puis `SUITE.debut()` : le signal ne sert qu'une fois. Changer le dernier plan de l'intro, c'est revoir `DEP` et `K5` (`49-entree-suite.js`).
- Même lot, temps par image sur serveur en combat, médiane avant / après sur deux passages : pont 24 à 30 / 24 à 25 ms, Fonderie 19 à 21 / 22 à 29 ms, Clocher 24 à 27 / 21 à 23 ms (mesure bruitée). Scènes neuves : 108 à 140 ms. Pas mesuré sur Redmi.
- 25 déc. 2026, onze défauts visibles (`docs/decisions/2026-12-25-c1-defauts.md`). `TRACES.pose(c, nom, q)` : une marque par choc, cuite dans un petit calque (`c1-traces-p1`, `c1-traces-p3`), donc `pBridge()` reste le pont neuf (menu, intro avant la chute). Le trou de l'intro ne se voit en combat que si l'intro vient d'être vue (`G.suite`). `MARQUES.pont(c)` dessine lui-même. `SORTIE` : la main sur le rebord réutilise l'image du corps, rien n'est peint deux fois.
- Même lot, temps par image (serveur, sans carte graphique, médiane avant / après) : saut 25 / 25 ms, entrée du pont 34 / 34, rage 35 / 35, entrée du Clocher 32 / 32, atterrissage 51 / 52, mains 56 / 58, tornades 33 / 32, griffes 29 / 28, sortie de la lave 69 / 51, neige sur lui 65 / 82, grêle 33 / 40 (médiane de trois passages ; mesure bruitée, à lire à 10 ms près). Pas mesuré sur Redmi.
- Même lot, neige de la fin (`49-p3-fin`, `49-p3-end`) : dessinée dans le repère du lieu, jamais après le `restore()` de la caméra ; seule la vignette reste à l'écran. Temps par image inchangé (36 / 36, 20 / 20, 20 / 18 ms).
- 25 déc. 2026, contres de rage et d'ultime (`docs/decisions/2026-12-25-c1-contres-finaux.md`). `RIP` (`29-contres-pont.js`) porte le contre en cours : `S.rip={k,u}`, une scène par nom dans `RIP.scenes`, instants `RIP_T`, sons et effets sur le jeu `RIP_SON`. Tout se dessine d'après `u` ; la mort du Clocher continue la même horloge (`RIP.fin(t)`).
- Même lot : une plaie s'ouvre par `PLAIES.ouvre(S, i)` (0 à 6, `S.bl.pl`), jamais par le dessin ; une scène neuve du Colosse passe `bl`. Le sommet abîmé : `R.deg` (0 à 2), `BEL3.plan.du('sol')` et jamais `L.sol` ; hors combat, `DEGATS.avec(n, dessin)`.
- Même lot, défaut ancien repris : la griffe qui raye les dalles (`VIVANT.sol`) arrêtait le jeu si une image sautait au moment du premier trait.
- 26 déc. 2026, relecture en images. La statue (`SOMMET`, outro et nuit) est la dernière image du combat : corps, masse, morceaux, sol défoncé et dalles viennent de `FINV.reste`, `RIP.reste` et `DEGATS.avec`, au cadrage du combat, à la place et à l'échelle de `o.stat` ; `VISE` (49-p3-fin.js) et `o.z0` donnent le même cadre des deux côtés du fondu, le beffroi gagne ensuite sa place du tableau. Ne plus rien redessiner à part autour d'elle.
- Même lot : une secousse ne découvre plus de bande vide : `const b=LB.ailes.bords(ctx)` une fois la caméra posée, `b()` après `restore`, avant la vignette.
- 26 déc. 2026, ailes du Colosse : au pont et au Clocher, une aile ne passe plus sous le sol. `COLOSSE.aileSol` mesure la pointe et rend la levée de l'épaule et le pli du poignet (`AILE_T`) ; la taille et le dessin ne changent pas, et rien ne s'applique quand le corps est très penché (contres).
- 26 déc. 2026, symboles tissés : `44-p3-decor.js` : la cloche des bannières passe par `LB.tisse`, en lés étroits (`CLO`), pour prendre le ton de chaque pli.
- 26 déc. 2026, relecture en images (huit points) : un coup raté va jusqu'au Veilleur à l'image (`RATE3`, `garde3`, `allonge3` en phase III, `QRATE` en phase II), fenêtres et dégâts inchangés. `Q3FEU` : le feu de la queue suit la queue. `RIP.sousBord(c, y, f)` : ce que l'esprit fait passe derrière le parapet du premier plan. `PLAIES.vole` : un morceau se couche sur la dalle, ombre au contact. `39-p2-sortie.js` : la voûte tombe en briques du pont (`RIP.outils.bloc`), la lune entre par rais qui partent du bord rompu (`RAIS`). `80-cine-mains.js` : bras entiers, dessinés avant le corps pour laisser les yeux devant.
- 27 déc. 2026, ultimes et rages fixes (`docs/decisions/2026-12-27-c1-ultimes-rages-fixes.md`). Suites : `RAGE2` (`30-p2-logic.js`), `RAGE3` (`40-p3-logic.js`). Ultimes : `LAC` (`39-ultime-lac.js`, temps `LAC_T`), `TOUR` (`49-ultime-tour.js`, `TOUR_T`), vol (`49-ultime-vol.js`, `VOL_T`, `CRI_T`). `X.coups()` rend `m` : coups, chocs, sons, fin, dessin ; `S.atk.m` présent = un ultime est en cours.
- Même lot : `27-ultimes-kit.js` est FABRIQUÉ depuis les planches par `tools/c1_ultimes.py` (acorn requis, `ACORN=chemin`) : changer la planche ou un crochet, jamais le fichier.
- Même lot : terrassé pendant un ultime, `ultPerdu` ramène le corps au repos avant le fondu, sinon on voit deux Colosses. Test : `tests/ch1-ultimes.js`.
- 27 déc. 2026, volume (docs/decisions/2026-12-27-tours-cour-clocher-en-volume.md) : beffroi de la phase III en chêne commun (`LB.bois`), dessous du toit, corde vivante dans `vieBeff`.
- 27 déc. 2026, mains (docs/decisions/2026-12-27-mains-personnages.md) : `serre` (`26-boss-body.js`) fait passer la chaîne dans le poing : la paume (`SP.poiP`) dessous, les doigts (`SP.poiD`) dessus ; `cote` va de -1 à 1, sans saut quand la boule change de côté.
- 27 déc. 2026, pont, menu et intro taillés pierre par pierre (`docs/decisions/2026-12-27-c1-pont-menu-intro.md`). Pièces : `BRP` (`22-p1-pierres.js` : murs, arches, piles, tour, gravats, monts, fumée), sur `LB.pierre` (`shared/js/33-pierre.js`). Pour une petite pièce ou un zoom de caméra, dessiner trois fois plus grand puis réduire, sinon les joints bavent.
- Même lot, village de l'intro : table `VILLAGE` (`80-cine-intro.js`), un terrain par maison, jamais deux qui se touchent. La fin (`88-cine-outro.js`) garde les anciennes maisons de `CK.maison`.
- 28 déc. 2026, lumière commune (docs/decisions/2026-12-28-lumiere-commune.md) : anneaux de la cloche, rayon et éclats des fins ; intro : la lumière découvre le Colosse par un dégradé (`ombreVif`, `vague` = [x, y, rayon]).
- 27 déc. 2026, Fonderie, fin et fond de la phase III (`docs/decisions/2026-12-27-c1-fonderie.md`). Pièces : `FNP` (`35-p2-pierres.js`), `VALLEE` (`80-cine-vallee.js`, intro et fin), `BRP.sommet`, `BRP.tas` et `BRP.morceau` (gravats, `22-p1-pierres.js`), `LB.phare` et `LB.recif` (communs). Les tas du contre de la cloche sont cuits d'avance, un par image (`cloche.cuit`) : ne pas les dessiner en direct. La fin a désormais son propre village (`CK.logis`) : la ligne du dessus sur `CK.maison` est périmée.
- 29 déc. 2026, cri de douleur : `painCry` ne passe plus par les trois couches de `cry` et ignore la durée `d` des appels (`04-sfx.js`). `cri-chute.mp3` est fait hors `cc0.py`.
- 29 déc. 2026, dix défauts du Colosse (relevé de l'œil neuf, A1 à A10). `casseFer` (`26-boss-body.js`) : l'acier casse et se retrousse, jamais `feu` ni `fente` sur une pièce de fer ; `arrache(…, 1)` pour un bord d'acier. Peau des ailes : `ouvre` dans `aileV`, un vrai trou. Demi-tour : mâchoire `machoireT`. Pied en l'air : `SP.sem`. Poing sur un manche (`br`) : le manche passe dans le creux des doigts ; masse arrachée : à terre sans main (Kevin), jusqu'à `T2.saisit`. Dalle partie : `RIP.outils.lit`, jamais un aplat noir.
- Même lot : une pièce cuite changée (boîte ou contour) demande bâtir, `node tools/colosse-cadres.js`, bâtir.

- 31 déc. 2026, tornades de la phase III (Kevin : « la troisième va plus vite d'un coup », « plein de feintes ») : tant qu'aucun appui n'était fait à 0,09 s du coup, l'image fonçait sur le Veilleur puis revenait à la garde à l'appui (marteau, griffes, charge, ondes, tornades, corps du Colosse ; rochers de la phase II, 0,18 s). Désormais `partRate` (46-p3-boss.js) : le sort ne va au Veilleur avant l'impact que si aucun appui ne peut plus l'arrêter ; sinon il glisse jusqu'à lui après le coup (règle du 15 déc.). Battement d'ailes des tornades avancé de 0,13 s pour précéder leur départ. Temps, fenêtres et dégâts inchangés.

- 31 déc. 2026, soir : la correction #832 catapultait les tornades après le coup. Retirée ; `rate3` rend 0 et les rochers aussi : trajets d'avant le 26 déc. Ne pas faire glisser un sort vers le Veilleur sans accord de Kevin.
- 31 déc. 2026 : ultime du Clocher (seconde partie) à 5 / 6 / 8 coups (`TOUR_T`). Page `docs/planches/timings.html` non régénérée.
