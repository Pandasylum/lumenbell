# Inventaire des sons et musiques — Chapitre II (`chapters/ch2-silent-bells`)

Doc seule, aucun code modifié. Sources lues : `src/js/04-audio-sfx.js` (sons du garde, `sfx`, dôme, musique `MUS`/`musTick`), `src/js/60-music.js` (module `MUSIC` : thèmes, ambiances, FX), `src/js/80-sfx-combat.js` (tables `SFX_START` / `SFX_MID` / `SFX_HIT` / `ORB_FX`). Moments : appels repérés par grep (`MUSIC.fx`, `MUSIC.play`, `MUSIC.bed`, `play(`) ; « appel dynamique » = nom passé par variable, sans site d'appel direct tracé.

**Mise à jour du 6 décembre 2026 : bruitages et musiques passés aux fichiers Earshot (voir docs/decisions/2026-12-06-son-c2-earshot.md) ; l'inventaire ci-dessous décrit la synthèse d'origine, gardée en repli.**

**Earshot (avant le 6 décembre) : aucun.** Le code C2 lu ne charge aucun fichier audio (ni `LB.audio.play`, ni `sounds/`). Tout est synthétisé en Web Audio (`tone`, `noise` de `shared/js/12-audio.js`, oscillateurs du module `MUSIC`). Colonne « Type » = **synthétique** partout.

**Réutilisable depuis le stock C1** : « oui » seulement si le C1 a une fonction au même rôle (son nom cité). « non » sinon. À valider à l'écoute.

Phases : P1 = Le Roi de Rouille (thème 1), P2 = La Voix Creuse (thème 2), P3 = Le Phare Noyé (thème 3), menu = thème 4.

## A. Effets directs (04-audio-sfx.js, objet `sfx`, lancés par `play(k)`)

| Nom | Moment | Type | Réutilisable C1 |
|---|---|---|---|
| `block(p)` | Blocage réussi (`play('block')`, 12-hero-states.js:88) | synthétique | non |
| `dodge(p)` | Esquive (`play('dodge')`, 12-hero-states.js:89) | synthétique | non |
| `hurt()` | Héros touché (`play('hurt')`, 12-hero-states.js:100) | synthétique | oui (`thud`) |
| `whiff()` | Coup dans le vide (appel dynamique) | synthétique | non |
| `fool()` | Leurre / tromperie (`play('fool')`, 16-update.js:22 et 64-prologue.js:360) | synthétique | non |
| `bossHit()` | Boss touché (appel dynamique) | synthétique | oui (`thud`) |
| `thud(p)` | Impact générique (appel dynamique) | synthétique | oui (`thud`) |
| `squelch(p)` | Chair / éclaboussure (appel dynamique) | synthétique | non |
| `toll()` | Glas court (appel dynamique) | synthétique | oui (`ringBell`) |
| `charge()` | Charge d'attaque (appel dynamique) | synthétique | non |
| `bolt()` | Éclair (appel dynamique) | synthétique | oui (foudre de `finaleScore`, à valider) |
| `snap(p)` | Claquement sec du garde, phase III (`play('snap')`, 12-hero-states.js:92) | synthétique | non |
| `shatter()` | Bouclier brisé (`play('shatter')`, 12-hero-states.js:49) | synthétique | non |
| `shield()` | Bouclier levé (`play('shield')`, 12-hero-states.js:23) | synthétique | non |
| `counter()` | Riposte (`play('counter')`, 16-update.js:88) | synthétique | non |
| `ko()` | K.O. (`play('ko')`, 12-hero-states.js:130) | synthétique | oui (chute, à valider) |
| `win()` | Victoire, arpège 4 notes (appel dynamique) | synthétique | non |
| Dôme tenu `hum` (`humSet` / `humStep`) | Garde : bourdon continu tant que le dôme tient (phase III), coupé dès qu'il disparaît | synthétique (boucle d'oscillateurs) | non |

## B. Effets de combat et d'ambiance (module `MUSIC`, `FX`, lancés par `MUSIC.fx(nom)`)

Table de correspondance : `SFX_START` (attaque annoncée), `SFX_MID` (milieu de l'attaque), `SFX_HIT` (impact), `ORB_FX` (orbe selon type), `counterFx` (contre, par phase : P1 `impactLight`, P2 `throw`, P3 `thunder`).

| Nom | Moment | Type | Réutilisable C1 |
|---|---|---|---|
| `step` | Pas du Roi (appel dynamique) | synthétique | oui (`footfall`, à valider) |
| `slam` | Frappe lourde, impact (`SFX_HIT` slam) | synthétique | oui (`boom`) |
| `whoosh` | Élan (`SFX_MID` sring, ring, shard, sweep, slam) ; 42/43/64/68 | synthétique | oui (`whoosh`) |
| `whooshDown` | Piège qui descend (`SFX_MID` trap) | synthétique | oui (`whoosh`) |
| `draw` | Armement, tirage (`SFX_START` slam, sweep) | synthétique | non |
| `heart` | Battement de cœur (prologue, 64-prologue.js:69) | synthétique | non |
| `glints` | Scintillements (`SFX_START` shard ; 44:196 ; 64:472, 530) | synthétique | non |
| `orbSlow` | Orbe lente chargée sur le visage de la Voix (`ORB_FX` slow) | synthétique | non |
| `orbNorm` | Orbe normale (`ORB_FX` normal) | synthétique | non |
| `orbFast` | Orbe rapide (`ORB_FX` fast) | synthétique | non |
| `swell` | Montée (`SFX_START` kwave, back, trap ; 16:78 ; 42:106 ; 43:76) | synthétique | non |
| `crackGlass` | Verre qui craque (`SFX_HIT` spike ; 36:47, 244, 276 ; 64:492) | synthétique | non |
| `shatter` (FX) | Verre brisé (appel dynamique, non tracé) | synthétique | non |
| `sting` | Accroche (prologue, 64-prologue.js:60) | synthétique | non |
| `charge` (FX) | Charge de l'éclair (`SFX_START` bolt ; 16:86) | synthétique | non |
| `throw` | Lancer d'orbe (`SFX_MID` orb ; contre P2) | synthétique | non |
| `impactLight` | Contre P1 | synthétique | non |
| `overload` | Surcharge (`SFX_START` burst, implode) | synthétique | non |
| `explosion` | Explosion (43:63 ; 68:72) | synthétique | oui (`boom`) |
| `glassRain` | Pluie de verre (appel dynamique, non tracé) | synthétique | non |
| `voice` | Cri de la Voix (`SFX_START` wail) | synthétique | non |
| `wailCry` | Gémissement de la Voix (`SFX_START` wail, sans écho) | synthétique | non |
| `wailEcho` | Même gémissement, lointain et doux (illusion ou écho) | synthétique | non |
| `weepFar` | Arrivée de la Voix : pleurs lointains (appel dynamique) | synthétique | non |
| `wailLast` | Dernier cri de la Voix avant disparition | synthétique | non |
| `lanternSplash` | Lanterne turquoise tombe dans l'eau | synthétique | non |
| `lanternSink` | Lanterne coule, battement qui ralentit | synthétique | non |
| `flameDim` | Flamme de la lanterne du héros qui baisse | synthétique | non |
| `hatchGroan` | Trappe rouillée et chaînée qui cède | synthétique | non |
| `bilge` | Gouttes et écho du fond de cale (tenue) | synthétique | non |
| `chainStep` | Chaînes du Roi à chaque pas (appel dynamique, 60-music.js THEMES 1) | synthétique | non |
| `anchorDrag` | Ancre traînée sur le bois (64-prologue.js:661, `th.anchor`) | synthétique | non |
| `bellDull` | Cloche du Roi, sourde et hors temps (60-music.js THEMES 1) | synthétique | oui (`ringBell`) |
| `hush` | Silence : l'ambiance s'éteint (`bedStop`) | synthétique | non |
| `lanternHum` | Seule la lanterne du héros vibre (sans écho, dry) | synthétique | non |
| `crackedBell` | Cloche fêlée, une note cassée | synthétique | oui (`ringBell`, à valider) |
| `tideFar` | Marée lointaine (ambiance) | synthétique | non |
| `echoArrive` | Réflets d'une rage : pulsation qui revient 3 fois (36:272 ; 64:535) | synthétique | non |
| `rumble` | Grondement (`SFX_START` wave, stomp ; 64:60, 665, 872) | synthétique | oui (`boom`, grave) |
| `chainSlip` | Chaînes qui glissent (`SFX_START` chain, moon ; 36:339 ; 43:45 ; 56:245 ; 64:647, 872 ; 68:114) | synthétique | non |
| `plant` | Impact sourd au sol (`SFX_HIT` wave, sweep, hpOut ; 36:340 ; 64:862) | synthétique | oui (`thud`) |
| `tollLast` | Dernier glas (`SFX_MID` toll) | synthétique | oui (`ringBell`) |
| `crackRun` | Planches qui craquent en série (`SFX_START` plank ; 64:704, 733) | synthétique | non |
| `chunk` | Morceau qui tombe (`SFX_MID` chunk ; 12:100 ; 64:705, 732) | synthétique | oui (`thud`, à valider) |
| `iceCrack` | Glace qui craque (`SFX_START` spike) | synthétique | non |
| `land` | Atterrissage (appel dynamique, non tracé) | synthétique | oui (`thud`) |
| `burst` (FX) | Éclat (appel dynamique, non tracé) | synthétique | non |
| `murmur` | Naissance de la forme II : murmure grave, sans mots (appel dynamique) | synthétique | non |
| `creature` | Créature (appel dynamique, non tracé) | synthétique | non |
| `jellyHit` | Coup sur la masse gélatineuse (appel dynamique, non tracé) | synthétique | non |
| `clank` | Choc métallique (`SFX_START` reform ; `SFX_HIT` sring, ring, hpBack, chain, dchain ; 12:88 ; 36:339 ; 43:69 ; 68:67) | synthétique | oui (`anvil`) |
| `ignite` | Allumage (43:69 ; 68:67) | synthétique | non |
| `beam` | Rayon (`SFX_START` beam, lbeam) | synthétique | non |
| `thunder` | Tonnerre (`SFX_HIT` bolt ; `counterFx` P3) | synthétique | oui (foudre de `finaleScore`) |
| `scream` | Cri (appel dynamique, non tracé) | synthétique | oui (`painCry`, à valider) |
| `fallWhine` | Chute sifflante (`SFX_START` rafter, dchain, rock) | synthétique | oui (`whoosh` descendant, à valider) |
| `dissolve` | Dissolution (appel dynamique, non tracé) | synthétique | non |
| `bellHit` | Cloche frappée (42:122 ; 43:33 ; 64:972 ; 68:87) | synthétique | oui (`ringBell`) |
| `bellBig` | Grosse cloche (43:33, 76, 137 ; 68:87 ; variable `th.big`) | synthétique | oui (`ringBell`) |
| `bellMuffled` | Cloche étouffée, phase I, sous la trappe (80-sfx-combat.js:22) | synthétique | oui (`ringBell` sourd) |
| `bellSoft` | Cloche douce (`SFX_START` sring, ring) | synthétique | oui (`ringBell`) |
| `bellChime` | Carillon (44-counters-help-frame.js:195) | synthétique | non |
| `bellCascade` | Cascade de cloches (43:57, 74 ; 68:68, 105) | synthétique | oui (`ringBell`) |
| `zap` | Décharge (appel dynamique, non tracé) | synthétique | non |
| `refill` | Recharge (appel dynamique, non tracé) | synthétique | non |
| `stars` | Étoiles, notes aiguës (appel dynamique, non tracé) | synthétique | non |
| `knell` (variable `th.knell`) | Glas (43:79, 85 ; 68:160) | synthétique | oui (`ringBell`) |

## C. Musique (60-music.js, module `MUSIC`)

Une piste par thème (`MUSIC.play(id)`, lancé par 72-flow.js:3 et 60-music.js:203). Ambiance de fond par thème (`MUSIC.bed`, 72-flow.js:16, 27, 36). Tempo par thème : BPM fixe sauf thème 3.

| Piste | Moment | Contenu | Type | Réutilisable C1 |
|---|---|---|---|---|
| Thème 4 (menu, 58 BPM) | Menu | Boîte à musique (triangle + sinus), nappe froide, cloche aux 4e temps | synthétique | non |
| Thème 1 (Roi de Rouille, 64 BPM) | Phase I | Pas sourds (`step`), cloche sourde (`bellDull`), grondement de fournaise, ambiance `amb` (gouttes, bruits) | synthétique | oui (pas `footfall`, cloche `ringBell`, à valider) |
| Thème 2 (Voix Creuse, 54 BPM) | Phase II | Verre, chuchotements, chœur qui ne résout jamais, ambiance cristal | synthétique | non |
| Thème 3 (Phare Noyé, 104 BPM de base) | Phase III, forme I puis II | Base battante (`base3Step`) : cœur, arpège (ARP3), cloche basse ; paliers 0 à 2 (`TIERS3`) | synthétique | non |
| Paliers du thème 3 : `drum`, `brass`, `kick4`, `roll`, `stab`, `riser` | Phase III, paliers 1 et 2 | Tambours de guerre, cuivres (saw), grosse caisse, roulements, accords, montée | synthétique | non |
| `p3swell` | Saut de palier (montée + 2 grosses caisses + bruit) | synthétique | oui (`boom` / montée de la cloche, à valider) |
| Palier 1 à 2 (BPM 118 puis 122) | Phase III, paliers | Tempo et gain de sortie (`TIERS3.gain2` = 1,1) | synthétique | non |

## D. Musique `MUS` / `musTick` (04-audio-sfx.js) — possiblement inutilisée

Trois pistes (BPM 84, 96, 118 ; basse, mélodie `bell`, `choir` ou `arp`), lancées par `musTick` (04-audio-sfx.js). Cette version semble doublonnée par `MUSIC` (60-music.js) : aucun appel à `musTick` de ce fichier n'a été tracé dans le grep. **À vérifier avant de supprimer.**

| Piste | Moment | Type | Réutilisable C1 |
|---|---|---|---|
| Phase 1 (84 BPM) | Pas de musique active | synthétique | non |
| Phase 2 (96 BPM, chœur) | idem | synthétique | non |
| Phase 3 (118 BPM, arpège) | idem | synthétique | non |

## E. Divers C2

| Élément | Moment | Type | Réutilisable C1 |
|---|---|---|---|
| `GUARD_SND.snap` / `hum` (paramètres) | voir section A | synthétique | non |
| Bruit blanc (`LB.audio.noiseBuf`, 2 s en cache) | Base de toutes les textures bruit | synthétique | — |

## Points à valider

1. Le module `MUSIC` (60-music.js) et `musTick` (04-audio-sfx.js) font deux musiques. Lequel est vivant ?
2. Le grep n'a pas tracé le site d'appel de plusieurs FX (dynamiques) : `shatter`, `glassRain`, `land`, `burst`, `creature`, `jellyHit`, `dissolve`, `zap`, `refill`, `stars`, `scream`, `step`, `weepFar`, `lanternHum`. Moments « non tracés » tant qu'on ne lit pas les appels.
3. La colonne « réutilisable C1 » est une estimation de rôle, pas une écoute.

> Fichiers : tous dans `shared/sounds/` ; la liste des sons du chapitre est la clé `sounds` de `chapters/ch2-silent-bells/chapter.json` (lot 7).
