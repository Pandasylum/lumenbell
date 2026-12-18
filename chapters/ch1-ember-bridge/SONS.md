# Inventaire des sons — Chapitre I (Pont de braise)

Doc seule, aucun code modifié. Sources : `chapters/ch1-ember-bridge/src/js/04-audio-sfx.js` et `64-audio-music.js` (lus en entier), appels repérés par extraits dans `08-state.js`, `12-effects.js`, `16-p1-bridge-logic.js`, `36-p2-foundry-logic.js`, `44-p3-belfry-logic.js`, `52-p3-belfry-decor.js`, `76-cine-intro.js`, `80-cine-outro.js`.

Tout passe par `LB.audio`. **Correction (audit du 2026-12-06, voir `docs/archive/docs/AUDIT-SON.md`) : les tableaux ci-dessous décrivent l'ancien code synthétisé.** Aujourd'hui effets, cris, souffles, glas, musiques de combat, intro, outro et menu sont des fichiers `sounds/*.mp3` ; restent synthétisés : cri de la foudre, `ringBell`, `stoneHit`, finale (`finaleScore`), plan large (`spaceStep`), montées de rage.
Tout passe par `LB.audio` (`tone`, `noise`, contextes partagés). Aucun fichier audio : tout est synthétisé. **Correction** : la musique (menu, combat, intro, outro) est jouée depuis des fichiers `sounds/musique-*.mp3` (`64-audio-music.js`) ; seuls les effets sont synthétiques. La colonne « Synthétique » en tient compte.

**Onomatopée** = texte flottant affiché au même moment ; « — » = aucun dans le code vu. **Remplacement** : catégorie de la liste cible ; « à créer » si aucune ne convient ; « (à valider) » = rattachement déduit, pas écrit dans le code.

## Briques communes (04-audio-sfx.js, 12-effects.js)

| Fonction | Moment | Onomatopée | Remplacement | Synthétique |
|---|---|---|---|---|
| `tone(f,d,type,v,slide)` / `noise(d,v,f0,f1)` | Brique de base de presque tous les sons | — | (brique, non remplaçable en soi) | oui |
| `thud(p)` | Tout impact (p = puissance) : blocage, touché boss, encaisser | — | à créer (impact générique) | oui |
| `boom(d,v)` | Coups sourds : entrées, impacts lourds, chute | BOOM / BOUM ! (parfois) | à créer | oui |
| `whoosh(d,v,up)` | Élans, plongeons, cinématiques | — | à créer | oui |
| `footfall(big)` | Pas du Veilleur et du Colosse (intros P1, P3) | — | à créer | oui |
| `anvil()` | Parade sur coup de masse / lame, masse qui retombe | — | à créer (ou élan de la masse, à valider) | oui |
| `roar()` | Rugissement : entrée Colosse P1, P2 (éruption), P3 (entrée, soin), cinématique | RAAAH ! | cris du Colosse : entrée / rage | oui |
| `painCry(d,v)` | Cri de douleur long (P1 fin, finale P3) | — | cris du Colosse : chute | oui |
| `cryVoice` / `hurtCry` (6 cris dans `CRIES`) | Colosse touché (`cry1`) | GRAAAH !, RAAAH !, HRRNGH !, KHAAAA !, GWOOOAR !, AARRGH ! | cris du Colosse : touché | oui |
| `ringBell(amp,v)` | Grande cloche du Veilleur (P3), glas final | — | glas | oui |
| `finEcho(v)` | Écho du glas (finale P3) | — | glas | oui |
| `dblTell()` | Hard : chaîne double annoncée | — | chaîne | oui |
| `chainTell()` | Annonce des souffles enchaînés | — | souffles (blocage) (à valider) | oui |

## Phase 1 — Pont (16-p1-bridge-logic.js, 08-state.js)

| Fonction | Moment | Onomatopée | Remplacement | Synthétique |
|---|---|---|---|---|
| `introStep` (boom + whoosh) | Intro : arrivée du Colosse | — | cris du Colosse : entrée | oui |
| `introStep` (`footfall`, `tone`, `roar`) | Intro : pas puis rugissement | RAAAH ! | cris du Colosse : entrée | oui |
| `press` (blocage) | Joueur lève la garde | — | bloquer | oui |
| `startAttack` (fouet, `tone` 110) | Début de la chaîne | — | chaîne | oui |
| `startAttack` (épée, `tone` 180) | Début du triple coup | — | élan de la masse (à valider) | oui |
| `startAttack` (souffle, `tone` 90) / `fyEnter` / `fl_in` | Préparation d'un souffle | — | souffles (à créer pour l'élan) | oui |
| `bossStep` `windup→strike`, `sw1/2/3`, `fy_t`, `rk_t` | Frappe qui part (fouet, 3 coups, jet, rocher) | — | frappe | oui |
| `resolveStrike` / `blockSuccess` | Frappe bloquée | CLANG | bloquer | oui |
| `resolveSword` (`anvil`) | Coup d'épée paré ou non | — | bloquer / encaisser | oui |
| `resolveSword` (raté) et `ballHit` | Joueur touché | BAM / COUP ! | encaisser | oui |
| `hurtPlayer` | Joueur touché en fureur | BAM… | encaisser | oui |
| `resolveFlame` (paré) | Souffle bloqué | CLANG | souffles (blocage) | oui |
| `resolveFlame` (raté) | Souffle subi | BRÛLÉ ! | souffles (touché) | oui |
| `startOrb` | Combo bloqué, orbe lancée | CLANG | à créer | oui |
| `headHit`, `orbHit`, `legHit`, `ringHit` | Boss touché | — (cri via `cry1`) | toucher le boss + cris : touché | oui |
| `startFury` | Entrée en fureur | — | cris du Colosse : rage | oui |
| `bossStep` `fy_roar` / fin P1 (`F.a`, `F.b`, `F.r`) | Rayon final, `painCry`, marteau qui brise le pont | BOUM ! | cris du Colosse : chute | oui |
| `bossStep` (F.s, F.j, F.c) | Pont brisé, Colosse plonge | — | à créer | oui |
| Esquive | Pas d'esquive en P1 | — | — | oui |

## Phase 2 — Fonderie (36-p2-foundry-logic.js)

| Fonction | Moment | Onomatopée | Remplacement | Synthétique |
|---|---|---|---|---|
| `qStep` (battements d'ailes, `noise`+`boom`) | Intro P2 | — | cris du Colosse : entrée | oui |
| `qStep` (`tone` 90, PHASE II) | Intro P2 : titre | PHASE II | cris du Colosse : entrée | oui |
| `qStep` (éclaboussure) | Colosse dans le métal en fusion | — | à créer | oui |
| `qStep` (`roar`, `boom`) | Colosse jaillit du four | — | cris du Colosse : entrée | oui |
| `qPress` (esquive) | Pas de côté | — | esquiver | oui |
| `qResolve` (esquive réussie) | Attaque esquivée | — | esquiver | oui |
| `qLaunch` | Départ d'une attaque | — | frappe | oui |
| `qRage` | Rage du Colosse | — | cris du Colosse : rage | oui |
| `qRoar` | Cri / éboulement (Difficile) | — | cris du Colosse : rage | oui |
| `qHurt` | Joueur touché | HIT ! / ÉCRASÉ ! | encaisser | oui |
| `qCounter` | Esquive parfaite, riposte | — | à créer | oui |
| `qDamage` | Boss touché | — | toucher le boss | oui |
| `qFinalStep` | Dernier assaut, rayon, explosions | COUP ULTIME ! | cris du Colosse : chute | oui |

## Phase 3 — Beffroi (44-p3-belfry-logic.js, 52-p3-belfry-decor.js)

| Fonction | Moment | Onomatopée | Remplacement | Synthétique |
|---|---|---|---|---|
| `rStep` intro (`footfall`, `whoosh`, `boom`, `ringBell` 0,22) | Arrivée, cloche qui réagit | — | cris du Colosse : entrée / glas (à valider) | oui |
| `rStep` intro (`roar`, `tone` 70) | Rugissement d'entrée | PHASE III | cris du Colosse : entrée | oui |
| `rPress` (blocage) | Garde levée | — | bloquer | oui |
| `rLaunch` | Départ d'une attaque | — | frappe | oui |
| `rResolve` (gs/stab : `anvil`) | Coup de masse paré/non | CLANG (paré) | bloquer | oui |
| `rResolve` (bomb) | Bombe explose | — | à créer | oui |
| `rDamage` | Joueur touché | selon coup (`HTXT`) | encaisser | oui |
| `rAtkEnd` | Combo bloqué, riposte | — | à créer | oui |
| `rCnStep` (bell / bat / plant / bolt) | Contre : cloche, chauve-souris, masse, éclair | — | toucher le boss / glas (cloche) | oui |
| `rBoss` `heal` | Colosse récupère ses PV (`roar`, notes montantes) | — | cris du Colosse : rage | oui |
| `rFinale` (genou, `painCry`, masse au sol) | Début de la mort | — | cris du Colosse : chute / élan de la masse | oui |
| `rFinale` (ailes brisées, `roar`) | Ailes coupées | CRAAAC | cris du Colosse : touché | oui |
| `rFinale` (`coup`, `painCry`, explosions) | Coup fatal | — | cris du Colosse : chute | oui |
| `rFinale` (chute, impact) | Colosse s'effondre | — | cris du Colosse : chute | oui |
| `rFinale` (fanal, `painCry` pierre) | Pétrification | — | cris du Colosse : chute | oui |
| `rFinale` (`ringBell` à FIN.glas) | Cloche finale | — | glas | oui |

## Cinématiques

| Fonction | Moment | Onomatopée | Remplacement | Synthétique |
|---|---|---|---|---|
| `CUE` (intro) `tone` | Plan 2 | — | à créer | oui |
| `CUE` (intro) `boom`+`roar` | Plan 3 | — | cris du Colosse : entrée | oui |
| Outro (`tone` accords) | Fin du chapitre | — | à créer | oui |

## Musique (64-audio-music.js)

Fichiers `musique-*.mp3` programmés par `musTick` (toutes les 90 ms) ; synthèse seulement pour finale, plan large et montées de rage. Le niveau `lvl` est calculé dans `musTick` ; le tempo vient de `bpm=[0,100,112,124,142,150,160][lvl]`. Pas de rampe : le tempo change par paliers.

| Phase | lvl | Tempo départ → final | Déclencheur de l'accélération | Instruments / voix | Fonctions | Synthétique |
|---|---|---|---|---|---|---|
| P1 | 1 | 100 | — (`R` et `Q` absents) | tambours (`mDrum`), basse dent de scie, nappe de cordes, arpège carré, mélodie triangle (thème `MLEAD`, Ré mineur) | `musStep`, `mVoice`, `mNoise`, `mDrum` | non (fichier mp3) |
| P2 | 2 | 112 | `Q` existe (P2 démarre) | + percussions courtes, mélodie dent de scie, arpège plus dense | `musStep` | non (fichier mp3) |
| P3 début | 3 | 124 | `R` existe | autre progression et thème `MCH3`/`MLEAD3`, cor en contre-chant (`MHORN3`), coups de cuivres | `musStep` | non (fichier mp3) |
| P3 soin | 4 | 142 | `R.healed` (Colosse a tout récupéré) | + cri d'agonie, tambours doublés | `musStep`, `musTick` | non (fichier mp3) |
| P3 rage 5 | 5 | 150 | `R.u5` | chœur de cuivres, chœur « ooh » (`mChoir`), basse octave ; gain bus 0,56 | `musStep`, `mChoir` | non (fichier mp3) ; montées oui |
| P3 dernière rage | 6 | 160 | `R.u55` | tambours serrés, lead doublé, chœur « aah », cordes galopantes ; gain bus 0,5 | `musStep`, `mChoir` | non (fichier mp3) ; montées oui |

Hors combat :

| Musique | Moment | Contenu | Fonctions | Synthétique |
|---|---|---|---|---|
| Menu | Menu visible | bourdon grave, nappe mineure, cloches lointaines (tempo libre, 4 s par pas) | `menuStep` | non (fichier mp3) |
| Finale | Mode `finale` de la P3 | partition calée sur `FIN` (cloche, foudre, ailes, coup, chute, élégie) | `finaleScore` | oui |
| Espace / fin | Plan large puis fin du chapitre | Ré majeur, harpe/violoncelle, chœur doux, écho (4 s par pas) | `spaceStep` | oui (plan large) ; outro non (fichier mp3) |

Aucune musique pendant la pause ni les écrans de texte. Les paliers de rage du chapitre II sont hors périmètre.

> Fichiers : tous dans `shared/sounds/` ; la liste des sons du chapitre est la clé `sounds` de `chapters/ch1-ember-bridge/chapter.json` (lot 7).
