# Chapitre II · Silent Bells (notes du dossier)

Version compressée le 29 novembre 2026 ; copie intégrale : `docs/archive/notes/ch2-silent-bells-NOTES-2026-11-29.md`. Décisions datées : `docs/decisions/` (index dans `DECISIONS.md`).

- **Cahier des charges** : `chapters/ch2-silent-bells/CH2-SPEC.md`. Lore : `docs/LORE.md`. Import d'origine du 25 octobre : tag `ch2-import` (fichier retiré du dépôt).
- **Pièges** : numéros de phase internes ≠ affichés (voir `## Tests`) ; plus d'écran de démarrage (retiré le 5 novembre), les tests ouvrent le chapitre directement ; une retouche d'une pièce de la tour change aussi l'Ancien (voir « Visuels ») ; `smoke.js ch2` échoue si `d.sp` réapparaît (rythme : `RHY`, `38-spells.js`, règle de `CLAUDE.md`).

## Fichiers et build
- `src/` : **la source à modifier**, en morceaux. `src/parts.txt` donne l'ordre d'assemblage (= ordre d'exécution ; une IIFE ouverte dans `js/00-open.js`, fermée dans `js/96-loop.js`) ; `build/assemble.py` colle octet pour octet. Ancienne page unique `src/silent-bells.html` retirée (les `ch2:NNN` de `docs/PRINCIPES.md` y renvoient).
- Carte : `page/head.html`, `page/style.css`, `page/body.html`, `page/end.html` ; `js/` : `00-open`, `02-core` (clés, constantes, `DIFFS`, canvas, état, `CHAPTER`), `04-audio-sfx`, `08-effects` (particules, motifs, `evaporate`), `12-hero-states`, `16-update`, `20-draw-helpers`, `24-backgrounds`, `28-hero-draw` (`drawHero`, `heroShape`), `34-p2-boss`, `24-p1-boss`, `40-boss-drowned-beacon`, `44-counters-help-frame`, `48-stills`, `84-cine-phases`, `87-p3-form2-render`, `64-music`, `38-spells`, `47-p3-form2-logic`, `72-flow`, `88-cine-outro`, `04-sfx`, `70-texts`, `92-events`, `96-loop`.
- Plus de `dist/` : `python3 build/build_site.py` construit le chapitre en intermédiaire (`build/out/chapters/`, hors git) et écrit `site/ch2/index.html`, **à committer avec la source** (règle 18). Commande, sorties et vérification CI : `NOTES.md:Outillage`. Chaque remplacement du build exige une occurrence unique : si la source change à cet endroit, le build échoue.
- Écarts entre `site/ch2/index.html` et `src/` (les seuls) : retrait de `<meta name="claude:viewport-fit-sides" content="cover">` ; retrait des trois `<link>` Google Fonts ; contenu de `build/fonts.css` inséré au début du `<style>` (Big Shoulders Display 700–800, DM Sans 400–700). La source garde la meta et les liens pour rester affichable telle quelle.
- `<head>` : `html{padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}` (zones sûres, `viewport-fit=cover`).
- Sons : aucun fichier son pour ce chapitre (sorties du build identiques) ; moteur et groupes : `shared/NOTES.md`.

## Texte et clés
- `const _=LB._;` (`shared/js/08-lang.js`), langue `LB.lang.cur` : langue de l'appareil, sinon anglais ; boutons EN, FR. `<html lang="fr">` remplacé au démarrage par `applyLang`.
- Clés : table dans `shared/NOTES.md`. Ce chapitre déclare `LB.setup({id:'ch2', old:{'lb-ch2-unl':['db-unl']}, oldPrefix:[['lb-ch2-best-','db-best-']]})` dans `js/02-core.js`. Drapeaux : `lb-ch2-intro` (prologue joué au premier lancement, puis par « ▶ Intro » `#introBtn` ; `replayPrologue()` par-dessus le menu), `lb-ch2-end` (écrite à la victoire ; « ▶ Outro », `replayEpilogue()` dans `72-flow.js`), `lb-ch2-cine-<phase><in|out|p2>` (cinématiques de phase vues).
- **Liste de référence** : `docs/textes/ch2.md`, régénérée par `node tests/texts.js ch2 --write` ; toute modification de texte la met à jour dans le même commit (relire le diff). Phrases pour le lecteur d'écran seulement (`say`, `aria`) : descriptives, hors cahier des charges.
- Écran : sourcil = titre de phase, titre = nom du boss, texte = panneau d'entrée `PH[id].desc` ou de fin `PH[id].end`, forme II `PH[3].form2` (plus de carton à la forme II). Fin de phase III : carte « Phase III terminée » entre la cinématique de fin et l'outro ; victoire : « Chapitre II · Silent Bells » + records. Noms affichés : « L'Ancien de Rouille » / « The Rust Elder », forme II « La Sans-Fond » / « The Bottomless », bouton de phase III « Bloquer » / « Block » (noms de code inchangés : `drawBoss1`, `kingKneel`…). Cartes de défaite par phase : tableau de `chapters/ch2-silent-bells/CH2-SPEC.md`.
- Menu commun : « LumenBell » puis « Chapitre II · Silent Bells » dessous ; pas d'accroche, de mode d'emploi ni de version. Titre de page : « LumenBell · Silent Bells ».
- Vocabulaire : bloquer / esquiver (`docs/GLOSSAIRE.md`) ; clé gardée `S.guardT` ; durées dans `LB.HERO_T` (`block`, `hold`).

## Gameplay
- **Difficultés** : PV et `m` / `rm` : `docs/PRINCIPES.md` et `tests/trial.js ch2` (Veilleur 6 / 4 / 3 PV, Épreuve 4 PV, tous les PV rendus entre phases). PV et seuils des boss : `LB.BOSS_DIFF` (`shared/js/18-boss-diff.js`) ; rages et soin : `LB.BOSS_RULES`, `LB.rageState`, `LB.healFor`. Rythme interne identique dans les trois difficultés (`RHY`).
- **États du Veilleur** (`LB.hero`, `shared/js/16-hero.js` ; ici `S.pl`, `down()`, `plStep()`, `PT()`, `gest()`) : `ready` → `act` → `recover` → `ready`. Geste par phase (`GESTURE`, numéros internes) : pas de côté en phase I (`dodge`), blocage en phase II (`block`), garde en phase III (`hold` : tenue, endurance `S.pl.stam`, `broken` 0,9 s). Durées 0,333 s puis 0,7 s × `m`, `rm` ; les tables `T` et `R_T` n'existent plus, `DG` ne garde que `backTurn`, `backWin` (valeurs provisoires). Appui refusé (`deny` 0,25 s) : lanterne rouge (`LB.DENY_COL`, `LB.watcherLanternCol` dans `heroShape`) ; barre `LB.drawRecoveryBar` seulement si « Aide » cochée.
- **Résolution à l'impact** (arrêt, `grace`, `perf`, `hurt`, reflet esquivé) : valeurs dans `docs/PRINCIPES.md` ; cas vérifiés par l'en-tête de `tests/input.js ch2`. Animation : `S.dodgeT` et `S.guardT` datés au seul passage de `ready` à l'action ; `S.holding` = garde en cours (dôme).
- **Riposte** (`closePat`, table `R_CNT`) : une série sans faute déclenche la riposte automatique (2 dégâts si tous les blocages sont parfaits et la série compte au moins deux attaques à toucher). Phase III : foudre renvoyée vers la lanterne (forme I) ou la méduse (forme II). Plus de contre « touche pour frapper » (`strike`) ni de fenêtre d'orbite (forme II) : l'orbite tourne sans s'arrêter ; le barrage (rester appuyé) reste la mécanique de la phase. La contre-attaque à jauge de fatigue n'existe pas dans le code (réservée à un chapitre suivant).
- **Écrit à l'écran** : titres, noms de boss, cartons, onomatopées `ONO` (`block` `CLANG`, `final` `KRAKOOM`, `crush` `KRAAAK` ; `CLANG` aussi à la garde de la phase III ; phase I aucun mot ; phase II aucun mot pour les attaques de l'Ancien). Rages et derniers assauts : sting + `say()` seulement. Aide des faisceaux : demi-cercle (pointillé : se préparer ; plein : tenir).
- **Rages** : `DIFFS[..].u` (seuils), `RAGE` (cri, dernier assaut), `rageMarks()`, `S.rageN` / `S.rageNext` / `S.roarT` ; `spawn()` lance le cri puis le sort de rage (`gen(stage, f, b, false, rage)`) ; `rageBanner()` donne le nom au lecteur d'écran. `retryPhase()` repart toujours de la forme I.
- **Pluie de bris** : `RAIN` (espacement aléatoire, marge et étourdissement du Difficile, valeurs du Chapitre I) ; `stops(th)` reçoit la menace pour la marge.
- **Illusions** (règle du 30 octobre) : esquiver une illusion n'est pas une faute ; `fooled()` ne casse pas la série (`pat.ok`) et lance une menace `back` réelle (`DG.backTurn`, `DG.backWin`) ; `drawOrbs` : orbes illusoires pleines à contour pointillé, la menace passe derrière le Veilleur et durcit. Test : `tests/input.js ch2`, partie 4.
- **Choc de la riposte** : `SHOCK` (valeurs du Chapitre I), `S.hitstop` (le temps `gt` recule : arrêt sur image), `S.flashHit`, `S.recoil`, `S.rings`, `S.bossHurtT`, son `sfx.thud` ; `SHOCK.form` (1 = tour : `thud` + `bellHit`, étincelles ; 2 = méduse : `sfx.squelch` + `MUSIC.fx('jellyHit')`, éclaboussures) lu par `damageBoss` en phase III ; valeurs provisoires.
- **Déblocage** : `UNLOCK_ALL = true` (en tête du script) ouvre les trois phases ; `false` rétablit le déblocage par `lb-ch2-unl` (`unlocked()`). Difficultés et Épreuve toujours ouvertes (`TRIAL_OPEN`, `js/02-core.js`) ; frise fermée en Épreuve.
- **Phare, finitions** : `GUARD_FX` (arc du tap, dôme du tenir, `40-boss-drowned-beacon.js`), `GUARD_SND` (`04-audio-sfx.js`, `humStep` dans la boucle), `COUNTER3.win` et `C3` (un contre par sort), `BEACON_FX.dazzle` (rage finale forme I, `hasFinal` vrai pour les deux formes), `PHARE_DIFF` / `FATIGUE` (`PD()`, `fatMax`, `fatStep` dans `12-hero-states.js` ; l'endurance de `LB.hero` y est neutralisée en phase III). Décision : `docs/decisions/2026-11-06-ch2-phare-finitions.md`.
- **Apprendre à tenir** : `CINE_P3.guard` + `cineGuard` (dôme et pulsation `PULSE_FX`), `GHOST_DOME` (ombre du dôme pendant l'attente du premier faisceau seulement), cinématiques de phase obligatoires la première fois (`cineKey`, `cineSeen`), `TITLE_T`. Décision : `docs/decisions/2026-11-08-ch2-phare-apprendre-a-tenir.md`.

## Sorts (table `SP`, valeurs provisoires)
- **`SP`** (à côté de `FINAL_AT`) : durées des sorts, × `f` ; chaque valeur est reprise d'un sort voisin (le commentaire dit lequel).
- **Phase I** (`P2`) : `echoR()` (rage : écho, puis deux `shard` avec `from` = reflet qui se brise ; `drawBoss2()` cache le reflet brisé, `drawOrbs()` fait partir l'éclat du visage). Lueur du miroir : `MIRROR_GLOW`, `mirrorLight()` (vraie Voix seulement).
- **Phase II** (`P1`, refonte du 5 novembre, `ch2/ancien-sorts`) : harpon (`hpOut` + `plank` ×2), balayage 2 / 3 / 4 coups (4e = `wave` d'ancre en Difficile), `wave(big)`, `rafter(ti)`, `surge()` = vague + poutre, `dwave()`, `rust()` (rage 1 : nuage `S.rust` jusqu'au KO + balayage ; rage 2 : double vague + harpon), rage finale Glas (`toll` à `gid`, décor `rafter` / `dchain`), Finish (`finishStart`, contre `finish`). `slam`, `chain`, `toll` hors rotation (noms gardés). Contres : `counterKing(k)` (un par sort, `S.cnt.spell`), Veilleur en pose `cast` sans ruée ; Glas : `S.glasN` (total contré), `S.echoes` ; pas de riposte à dégâts en rage finale, seul le Finish termine. Balayage en combo : `SP.sweep.d`, animation `comboPose` (poses `SWP`, `38-spells.js`, branchée en tête de `anim1raw`). Dessin : `drawWave()`, `drawRafter()` (`RAFTER`), `drawRust()` (`RUSTP`, `S.kingHead`). Décision : `docs/decisions/2026-11-05-ch2-ancien-sorts.md`.
- **Phase III forme I** (`P3`) : `kwave()` (maintien comme `beam`), `tide()` (rage : vague puis deux `spike`). **Forme II** (`P3b`) : `storm()` (rage : `sring` puis `trap` avec `hold`, `ta`, `tb` ; la cloche-piège sait appuyer en plus de tomber). Dessin dans `drawBeacon()`.
- Contrôle du 28 octobre : joueur parfait sur chaque nouveau sort forcé, Normal et Difficile : 0 coup reçu (14 cas).

## Visuels des combats
- **Couleur** : `CH_COL[2]` (= `LB.CH_COL`), `--acc` (`chapters/ch2-silent-bells/CH2-SPEC.md`). `CHAPTER` (`js/02-core.js`) : turquoise `#4fe0cc`, ligne du chapitre `#9fe4ff`, embruns, « Épreuve de l'eau ».
- **Décors** : `bg1` cale, `bg2` salle des reflets (eau ; reflet posé par `mirrorFloor()` après le Veilleur et le boss, table `MIRROR`), `bg3` récifs. Trappe : `HATCH` (position, marche, `toll`), `hatchTop()`, `drawHatch(k)` (reflétée), `S.hatchSnap`, `hatchRing()`, son `bellMuffled` ; fermée sous l'eau, s'ouvre à la fin de la phase I ; vue d'en dessous dans `bg1` ; `S.camDY` (descente de caméra). Embruns `SPRAY`, rochers `reefRock()`, pics `spikeTell()` / `reefSpikes()`. Menu : SVG gardé (brume, mer et récifs, embruns `.msn`).
- **Fonds fixes des cartes de fin** : `S.still` (id interne de la phase, posé par `clearedCard`, remis à 0 par `resetPhaseState`) ; `drawStill(id)`.
- **Pièces de l'Ancien = pièces de la tour** (`PDRAW`, `TOWER`) : `tb0`, `tb1` (cage du cœur), `tb2` (trois cloches du torse), `ring` ×6 (jambes), `sbell` ×2 (épaules ; balcons), `seg` ×4 (bras), `head`, `fist`, `harp`. `drawBoss1` les utilise : **retoucher une pièce change l'Ancien et la tour**. `FIXED(k)` : pièces qui restent sur le récif à l'éclatement ; `STUMP` : leur empilement en forme II. Sommet : `LY = GY-333`. Harpon : `harpoon(x, y, angle, longueur)`, `pHarp`. Cloche : `pHead(heat, o)`, signes `RUNES` / `runes()`, `o.word` (mot gravé, seulement au gros plan de l'outro), `o.crack` et `bellMarks()` (fêlure à la Rémanence), repos `BELL_REST`.
- **Restes de Veilleur** sur l'Ancien : cape et anneau dans `drawBoss1`, cage `deadLantern()`. Phase III : `WRECKS` / `wreck()`, bâton `STAFF` sans lanterne, lune, `HULL` (côtes, mât, ponts, pointes, flottants, ballant), `hullRuin()`, `floatDebris()` dans `bg3`. Entrée de la phase III : caméra qui recule depuis le Veilleur (`CINE_P3.reveal`, `revealZ`, `revealX`, `revealY`).
- **Fin de phase II** : `hullDebris()` (`DEBRIS`), `moonCone()`, `kingKneel()`, `moonOnKing()`, `MOON` ; temps dans `CINE_P2` ; fond fixe `kingEndStill()`. Temps des cinématiques de phase : `CINE_P1` (lanterne : chute, enfoncement ; trappe), `CINE_P2` (ancre, lueur de l'épave), `CINE_P3` (zoom sur la cloche) ; `lanternPos()`, `keeperLantern()`, `sinkGlow()`, `ANCHOR_FLOOR`.
- **Lumière** (`CHANGEMENTS.md` A, B, C, H) : `HEART_GLOW` + `heartSeams()` (`34-p2-boss.js`) : cœur turquoise fixe dès la phase II, visible par les jointures ; lueurs de la Sans-Fond sans pulsation ; seules pulsent la lanterne de la gardienne et la lueur au fond de l'eau de l'outro. Rémanence : `evaporate()` et `REMANENCE` (`08-effects.js`), déclenchée à la dissolution de la méduse (`ecFinale`) ; fêlure de la cloche gisante pendant l'évaporation ; murmure grave à la naissance de la forme II.
- **Veilleur** (commun, `shared/js/20-watcher.js`) : `heroShape(x, y, pose, opt, tint, ghost)` choisit la couleur de la lanterne, l'intensité (`lamp` = 1 − `S.lampDim`) et pose `S.orbX` / `S.orbY` (départ des ripostes). Poses (`drawHero`) : phase I `dodgeSide` (0,38 s, image rémanente), phase II `block` + bouclier `LB.drawBlock` (+ `counter` ruée, `cast`), phase III `hold` + dôme ; `hurt`, `down` ; cinématiques `S.heroPose` = `{staffA, lean}` ; prologue `walk` puis `idle`. Barre d'endurance (phase III) à `y − 206`. Menu : `shared/svg/watcher-menu.svg` (ligne `@svg` de `page/body.html`).

## Phare Noyé : sommet et lanternes latérales (`CHANGEMENTS.md` M)
- Sommet d'avant C1 restauré (commit `2b75101`, supprimé par `0bad679`) : deux blocs sombres encadrant la méduse = « lanternes latérales », pièces propres à la tour, sans équivalent chez l'Ancien (phrase sous le tableau de `chapters/ch2-silent-bells/CH2-SPEC.md`, tranché par Kevin le 1er novembre). Pièce `PDRAW.lamp` (`pLamp`, bronze actuel), placée par `LAMPS` (70 px de chaque côté de la lanterne, 24 px plus bas), dessinée par `lamps(jx, jy, opacité, écart)`. **Hors de `TOWER`** : `RINGS`, `SBELLS`, `MOV`, `EFALL`, `CSFX` inchangés ; `drawBoss1` ne les dessine pas. Dessinées dans `drawBoss3` (forme I, menu), `drawTransform`, `ecTransition`, `drawEclGame` (menace `reform`) ; forme II au repos : rien.
- **Poses** : `lampPoses(jx, jy, k, écart)` (index 0 gauche, 1 droite), `drawLamps(poses, opacité)`. Au sol au début de la phase III : `LAMP_FLOOR` (plage, x = 400 et 560, séparées) ; après la mort de la Sans-Fond : `LAMP_REST` (fin et `drawStill`). Construction : `lampFly(t)` dans `drawTransform` (temps existants de la cloche de tête et de l'ancre).
- **Forme I** : faisceau `beamShape(bx, a, côté)` depuis la lanterne du côté où le balayage commence (`th.dir`), foudre (lanterne choisie par `th.seed`), crépitement de charge aux deux bouches ; le faisceau de l'entrée et celui de la reformation partent de la lanterne droite.
- **Forme II** : lanternes et cloches d'épaule échangent leurs places (`drawEcl`, 8e paramètre `sw` : 1 = échangées, 0 = tour ; `sw = gl` à l'éclatement, `1 - k` à la reformation) ; faisceaux latéraux `lbeam` et anneaux `sring` (`storm()`, `side = i % 2`) partent de `P[SBELLS[…]]` = les lanternes ; à la fin chaque pièce tombe à la place de l'autre ; `drawStill` suit l'échange. Aucune logique ne change (temps, tables, zones de coup, aucun `burst` ajouté).

## Prologue, épilogue et cartes (`LB.cine`)
- `PRO` (`72-flow.js`, drapeau `lb-ch2-intro`) et `EPI` (`88-cine-outro.js`, sans drapeau) sont des `LB.cine.create` : canvas plein écran, légende HTML sous l'image, bouton « Passer › » du module (le `#skip` du jeu ne sert qu'aux cinématiques de phase) ; Échap / Entrée / Espace passent. `S.mode` reste `prologue` / `epilogue` pendant la lecture (`draw()` ne peint que du noir sous la boîte) ; la fin vient du module (`endPrologue`, `endEpilogue`). Plus de `PRO_LEN` / `EPI_LEN`, `seriesTitle`, `SERIES_T`, `caption()`.
- **Durées** : `CINE_D` (`80-cine-intro.js`) : intro `[6, 7, 7, 7, 6]`, outro `[7, 6, 6, 7, 7]` ; `PRO_SHOTS` et `EPI_SHOTS` en découlent ; temps internes de l'épilogue (`EPI_DARK`, `VCRACKS`, `EFXL`, `EPI_TITLE`) comptés depuis le début de leur plan. Intro : `drawPrologue(t)`, cartons `PCAP_TXT` / `PCAPF`, titre `PRO_TITLE` (`LB.title` : « LUMEN » turquoise + « BELL » crème), sons `PSFX`. Outro : `drawEpilogue(t)`, `ECAP_TXT` / `ECAPF`, `EPI_TITLE`, `SPIRE`, `VTOW`, `TOWER_OUT`, `VCRACKS`.
- Décors partagés : `lighthouse(x, y, échelle, lueur)`, `village()`, `boat()`, `seaBand()`, `mist()`, `skyGrad()` ; le gros plan de la cloche réutilise `pHead()` avec `bellMarks()`.
- `cineScene(fn, vignette)` (`72-flow.js`) dessine un plan dans le canvas du module (`ctx` échangé le temps du dessin) ; le temps du jeu `gt` suit la boucle du jeu, et le module (`onTick`) seulement quand la boucle est arrêtée (menu ouvert, rejeu).
- **Carte « à suivre »** : carton 5 de l'épilogue = un seul appel `LB.nextCard` (« LUMENBELL · CHAPITRE III » / « HOLLOW ROOTS », vert mousse `CH_COL[3]`), pas de dessin local (garde dans `tests/cine.js`) ; légende « Chapitre III · Hollow Roots. À suivre. » / "Chapter III · Hollow Roots. To be continued.". « LUMEN » / « BELL » suivent `LB.BRAND` (aucune couleur en dur ; garde dans `tests/cine.js`). Les cinématiques de phase (trappe, descente, fin de phase II, transformation, fin de phase III) ne passent pas par `LB.cine`, style à part (décision du 2 novembre).

## Cadre commun (menu, cartes, aide, audio)
- Menu, cartes, pause, entrées, HUD, aide : `shared/js/28-ui.js` (voir `shared/NOTES.md`), alimentés par `CHAPTER`. La scène SVG reste dans `page/body.html`, ses animations (faisceau, méduse, brume, tentacules) dans `page/style.css`. Ouvert depuis le hub (`?from=hub`) : pas d'écran de démarrage, « Retour » / « Chapitres » vers le hub, carte de vraie fin avec `LB.hubEnd` ; mouvement réduit par `LB.motion` ; plein écran retiré.
- **Aide** : `LB.help` (verrouillée en Difficile et en Épreuve ; 3ᵉ défaite en Facile : « Activer l'aide visuelle » sur la carte de défaite). Repère (`drawHelp`, `44-counters-help-frame.js`) : `LB.cue` pour l'attaque réelle la plus proche (barre en Normal et Difficile à `CUE_Y`, cercle en Facile) ; demi-cercle des faisceaux et pointillé des reflets gardés.
- Retirés : `84-menu-art.js`, `OPT_KEY`, `frameScene`, anciennes cartes `.brow`, écouteurs de touches du chapitre (`LB.input` ; les cinématiques de phase prennent Entrée / Échap par `skip`).
- **Audio** : `04-audio-sfx.js` réduit à `ensureAudio`, `tone`, `noise` (renvois à `LB.audio`), `sfx`, `play` ; `64-music.js` (`MUSIC`) sur `LB.audio.ctx` (sortie `LB.audio.dest`), lit `LB.audio.sound` / `music` ; niveaux `audio:{master:.75,sfx:.9,mus:.3}` dans `LB.setup` ; `syncAudio` (`92-events.js`) appelle `LB.audio.setSound` / `setMusic`. Code mort `MUS` / `musTick` toujours présent. À juger sur téléphone : latence des bruitages et reprise après écran verrouillé.

## Tests
Descriptions : en-tête de chaque fichier et `NOTES.md:Outillage` (lancement local : `PW_CHROMIUM`, `NOTES.md:Pièges`).
- Fichiers : `tests/texts.js`, `keys.js` (les deux chapitres), `smoke.js ch2` (sans argument : les deux), `trial.js ch2`, `input.js ch2`, `title.js` (CI sans argument : les deux chapitres), `cine.js`, `ch2-retouches3.js`, `announce.js` (`--ch2`), `ch2-bot.js` (manuel) ; outil commun `ch2-lib.js` (copie de test à crochets `build/out/ch2-test.html`, non suivie ; `LB.cine.manual = true`, `__t.PRO`, `__t.EPI`). `smoke.js ch2` passe le prologue par Échap avant de cliquer la frise.
- **Numéros de phase** : interne `S.phase` 2 = Phase I (la Voix Creuse), 1 = Phase II (l'Ancien de Rouille), 3 = Phase III (le Phare Noyé) ; `ORDER=[2,1,3]`. Le test lit `document.body.dataset.ph` (interne) et `#hdEye` (affiché).

## Mesures de référence (anciennes, à refaire à l'équilibrage)
États du Veilleur, `node tests/input.js ch2` (27 octobre) :

| Cas | Résultat |
|---|---|
| Spam à l'aveugle toutes les 0,25 / 0,5 / 0,75 / 1 s, Normal, phases I / II / III | mort dans les 12 cas, en 7 à 15 s, boss à 8/8 (7/8 une fois) |
| Idem en Difficile | mort dans les 12 cas, en 5 à 10 s, boss à 10/10 (9/10 une fois) |
| Un appui trop tôt (0,05 / 0,1 / 0,2 s), Normal, 72 cas | 1 coup : 58 ; 0 coup : 14 (tous à 0,05 s trop tôt en phases II et III : grâce de 0,06 s de la récupération ; phase I : 0,05 s) ; jamais 2 |
| Joueur parfait, Normal et Difficile, 3 phases | 0 coup |
| Spam toutes les 0,25 s pendant 4 s en phase I (16 appuis) | 5 pas de côté seulement (les autres : barre rouge) |

Bot de la phase III, victoires sur 100 parties (`node tests/ch2-bot.js 100`, bot visant le milieu de la fenêtre d'arrêt : 0,14 s avant l'impact en Normal, 0,075 s en Difficile) :

| Erreur de timing (σ) | Normal (4 PV, fenêtre 0,2 s) | Difficile (3 PV, fenêtre 0,12 s) |
|---|---|---|
| 40 ms | 100/100 | 84/100 |
| 70 ms | 98/100 | 9/100 |
| 100 ms | 60/100 | 0/100 |

La fenêtre n'est plus symétrique : il faut avoir lancé l'action avant l'impact (0,333 s × m), seules 0,05 à 0,06 s de grâce sont accordées après ; un appui en retard est un coup reçu. Difficile (action 0,2 s, récupération 0,84 s) est nettement plus dur : timings à régler à l'équilibrage. À juger au téléphone : caméra d'entrée de la phase III, décor `HULL`, sons de choc `SHOCK.form`.

## DA2 (socle graphique, `src/js/22-da-c2.js`)
- `DA2` reprend `LB.da` par référence, ajoute la palette de la cale (haut #04141c, milieu #0d4750, source #a6e3cc, matière #22262a, accent #6a3a24, lanterne #ffe066 / #fffbe3) et l'ordre des cinq plans à venir : source, far, structure, floor, air (rien n'y est encore dessiné).
- Cache de plans par scène (menu, intro, p1 p2 p3, outro) : `DA2.plane(scène,id,échelle,fabrique)`, refait si l'échelle change, libéré en quittant la scène (avec `LB.da.free()`) ; les décors actuels (`bgLayer`, `cloudSprite`) passent par lui, rendu identique.

## Recensement DA du Chapitre II (7 déc. 2026) : écarts avec le C1

Lecture du code seulement (pas de capture, pas de comparaison à l'écran) : « écart » = critère de `docs/DA-REGLES.md` absent du code ; à confirmer à l'œil par Kevin. Rien n'est corrigé : aucun graphique sans planche validée.

### Décors
Corrigé le 7 déc. après retour de Kevin : la **salle des miroirs actuelle (phase II) lui plaît** et est proche de l'esprit voulu ; elle est **conforme, validée par Kevin**. Mes critères de départ étaient trop stricts (dégradés).
| # | Lieu | Constat (code) |
|---|---|---|
| D1 | Phase II, salle des miroirs (`mirFrame`, sol, brume, trappe) | Conforme, validée par Kevin. Seul point technique : brume et trappe redessinées à chaque image (perf, pas DA) |
| D4 | Phase I, cale | Pas comparée à l'œil ; calques et liseré présents |
| D6 | Menu et cinématiques | À vérifier |
| D7 | Code mort | `bg3` : tout ce qui suit `return` est inatteignable ; à retirer au prochain lot |

Conforme (structure comparée au C1) : phase III, décor A19 (`41-beacon-da.js`).

### Sorts et contres : à comparer à l'œil, pas des écarts établis
Indice grossier : halos par fichier (`glow…(`), le C1 en a quelques-uns aussi. Fichiers à regarder en premier : contres (`44-counters-help-frame.js`, 21), sorts de la Voix (`38-spells.js`, 39), de l'Ancien (`34-p2-boss.js`, 14), du Phare (`40-boss-drowned-beacon.js`, 18), réactions dans l'eau (`46-water-fx.js`, 6), forme II (`87-p3-form2-render.js`, 8). Hors C2 : C3 `12-da.js` (pas de calque).

### Suite
Aucun lot décidé : Kevin dit ce qui lui paraît hors DA au C2, avec ses mots ; planche d'abord, un lot par session, Opus sur accord.

(Ex `docs/AUDIT-DA-C2.md`, fusionné le 18 déc. 2026.)
- 18 déc. 2026 : planche, clous, éclats, trou du pont et manille de la chaîne redessinés dans la DA de la cale (CALE_FX, 38-spells.js), décision docs/decisions/2026-12-18-sorts-decor-c2.md. Aucun timing changé.
- 19 déc. 2026 : pauses habitées des quatre boss et temps forts communs (`DYN_T`, `DYN`, 10-effects.js ; `DYN.pas`, `DYN.cam`, `DYN.braises` dans draw de 50-counters.js), décision docs/decisions/2026-12-19-c2-dynamique.md. Dessin seul, aucun timing changé. `RIPOSTE_FX.punch` ne joue plus que si le commun est coupé.
- 19 déc. 2026 : Difficile ramené au rythme et aux combos du Normal, Facile de la Voix à un sort par série (tables `VX`, `SP`, `LAME`, `RAIN`, 38-spells.js ; `PHARE_DIFF`, `PHARE_COMBO`, 40-p3-logic.js ; `R_CNT.rest`, 12-update.js), décision docs/decisions/2026-12-19-c2-difficile-facile.md.
- 19 déc. 2026 : creux des sorts (`DYN_T.creux`, `creux()` dans `DYN`, 10-effects.js ; `S.dynCreux` posé par le dessin de l'Ancien, 34-p2-boss.js), décision docs/decisions/2026-12-19-temps-morts-sorts.md.
