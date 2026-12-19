# Architecture cible (plan du 18 déc. 2026)

Carte du dépôt : les 13 lots sont faits (18 déc. 2026). Plan d'origine gardé ci-dessous ; l'état réel est la section 1 et la section 8. Suite de `docs/AUDIT-RANGEMENT.md`. Chaque lot ci-dessous = un fil = une PR vers `main`, comportement du jeu identique, fusion seulement sur « fusionne » de Kevin. `docs/LORE.md` n'est touché par aucun lot.

But : qu'un agent trouve la même chose au même endroit dans chaque chapitre, lise deux fichiers au plus, et qu'un ajout (son, texte, sort, scène, boss, chapitre) suive toujours la même recette.

## 1. Structure cible

```
AGENTS.md                 règles (source unique) ; CLAUDE.md = « @AGENTS.md »
README.md                 20 lignes : ce qu'est le dépôt, comment construire, où lire
ROADMAP.md  DECISIONS.md  DEMANDES.md  CHANGEMENTS.md  NOTES.md     (restent à la racine)
shared/                   tout ce qui sert à 2 chapitres ou plus
  CLAUDE.md               fiche courte du commun
  NOTES.md                journal du commun
  parts.txt               ordre d'assemblage
  js/                     moteur, héros, audio, kit DA, ciné, UI, aides de textes (08-lang.js)
  sounds/                 tous les sons du jeu, un seul dossier, sans doublon ; chaque chapitre liste ceux qu'il prend (chapter.json)
  css/  svg/
chapters/chN-nom/         même disposition pour tous
  CLAUDE.md               fiche courte (40 lignes au plus), chargée d'office quand on travaille dans le dossier
  NOTES.md                journal du chapitre
  SONS.md                 table des sons du chapitre
  chapter.json
  src/parts.txt  src/page/  src/js/
docs/
  BIBLE.md  GLOSSAIRE.md  LORE.md  PRINCIPES.md  DA-REGLES.md  PROMPTS.md
  RECETTES.md             recettes d'ajout (section 5), remplace C3-AJOUT-CHAPITRE.md
  ARCHITECTURE-CIBLE.md   ce plan, puis la carte du dépôt une fois les lots faits
  decisions/              une décision validée par fichier
  textes/                 ch1.md ch2.md ch3.md : référence des textes, générée
  planches/               planches validées
  archive/                tout ce qui ne se lit plus (ancien archives/ compris)
build/  tests/  site/  apk/
tools/son/                outils de génération des sons (Earshot), hors jeu : eslib.py, mus.py communs ; ch2/ et ch3/ = scripts et README du chapitre
```

Changements par rapport à aujourd'hui :
- Deux dossiers d'archives (`archives/` et `docs/archive/`) : un seul, `docs/archive/`.
- `BIBLE.md` passe dans `docs/`, sans ses doublons (LORE, DA-REGLES, règle 7, contenu propre au C1).
- `docs/SONS-C1.md`, `docs/SONS-C2.md`, `tools/son-c3/README.md` (partie table) : un `SONS.md` par chapitre.
- `docs/TEXTES-CH1.md`, `chapters/ch2-silent-bells/TEXTES.md`, rien pour le C3 : `docs/textes/chN.md` pour les trois.
- `docs/CH2-SPEC.md` : `chapters/ch2-silent-bells/SPEC.md` (lu par un test et par la CI, donc déplacé dans un lot logique).
- Fiche `CLAUDE.md` par chapitre : boss et phases, carte des fichiers, tables de timings, tests de la zone, pièges. Le journal reste dans `NOTES.md`.

## 2. Sources : numérotation et découpage communs

Aujourd'hui : C1 découpé par phase (00 à 84), C2 par boss (00 à 96, numéros 43 en double), C3 par fonction (00 à 96 avec trous). Rôles identiques sous des noms différents (`04-audio-sfx`, `64-sfx`, `80-sfx-combat`).

Cible : découpage par phase, comme le C1 qui fait foi. Bandes fixes, noms de rôle fixes ; dans une bande, le numéro suit l'ordre d'exécution.

| Bande | Rôle | Noms fixes |
|---|---|---|
| 00-09 | Socle | `00-open`, `02-core` (état, `CHAPTER`), `04-sfx`, `06-tables` (timings, difficulté), `08-state` |
| 10-19 | Commun du combat | `effects`, `da` (palette, calques), `draw-helpers`, `hero-states`, `hero-draw`, `boss-body` |
| 20-29 | Phase I | `p1-logic`, `p1-decor`, `p1-boss`, `p1-render`, `p1-fx` |
| 30-39 | Phase II | `p2-…` mêmes suffixes |
| 40-49 | Phase III (forme 2 comprise) | `p3-…` mêmes suffixes |
| 50-59 | Transverse au combat | `counters`, `rages`, `fx`, `stills` |
| 60-69 | Menu et musique | `60-menu`, `61-menu-scene`, `62-da-scenes`, `64-music` |
| 70-71 | Textes | `70-texts` (langue, textes d'interface) |
| 72-79 | Déroulé | `72-boot`, `74-flow`, `78-events` |
| 80-89 | Cinématiques | `80-cine-intro`, `84-cine-phases`, `88-cine-outro` |
| 96 | Boucle | `96-loop` |

Le nom du lieu ou du boss (bridge, foundry, beacon…) sort du nom de fichier et va dans la fiche `CLAUDE.md` du chapitre.

Correspondance proposée (R = renommage pur, D = change l'ordre d'assemblage, à vérifier) :

| C1 aujourd'hui | Cible | |
|---|---|---|
| `00-core`, `04-audio-sfx`, `08-state`, `12-effects` | `02-core`, `04-sfx`, `08-state`, `10-effects` | R |
| `16-p1-bridge-logic`, `20-p1-bridge-decor`, `32-p1-bridge-render` | `20-p1-logic`, `22-p1-decor`, `28-p1-render` | R |
| `24-hero-draw`, `28-boss-body` (entre deux fichiers P1) | `24-hero-draw`, `26-boss-body` ; bande 10 seulement si un lot D le prouve sans risque | R |
| `36-p2-foundry-logic`, `40-p2-foundry-render` | `30-p2-logic`, `38-p2-render` | R |
| `44`, `48`, `52`, `54`, `56`, `58` (`p3-belfry-*`) | `40-p3-logic`, `42-p3-poses`, `44-p3-decor`, `46-p3-boss`, `48-p3-render`, `49-p3-end` | R |
| `60-ui-menu`, `61-menu-scene`, `64-audio-music`, `68-texts-ui`, `72-boot` | `60-menu`, `61-menu-scene`, `64-music`, `70-texts`, `72-boot` | R |
| `76-cine-intro`, `80-cine-outro`, `84-loop` | `80-cine-intro`, `88-cine-outro`, `96-loop` | R |

| C2 aujourd'hui | Cible | |
|---|---|---|
| `02-core`, `04-audio-sfx`, `08-effects`, `12-hero-states`, `16-update`, `20-draw-helpers`, `22-da-c2`, `24-backgrounds`, `28-hero-draw` | `02-core`, `04-sfx`, `10-effects`, `11-hero-states`, `12-update`, `14-draw-helpers`, `15-da`, `16-backgrounds`, `18-hero-draw` | R |
| `32-boss-rust-king`, `36-boss-hollow-voice` | `p1-…` et `p2-…` selon la phase réelle de chaque boss | D (les deux boss échangent leur place) |
| `40-boss-drowned-beacon`, `41`, `42`, `43-sans-fond-da`, `43-sans-fond-da-game` | `40-p3-logic`, `42-p3-da`, `43-p3-da-game`, `45-p3-form2-da`, `46-p3-form2-da-game` | R |
| `44-counters-help-frame`, `46-water-fx`, `48-stills` | `50-counters`, `52-fx`, `54-stills` | R |
| `52-cine-phases`, `53-cine-voix`, `54-cine-ancien`, `63-cine-da`, `64-prologue`, `76-epilogue` | bande 80 (`80-cine-intro`, `84-cine-phases`…, `88-cine-outro`) | D |
| `56-form2-render`, `68-form2-logic` | `47-p3-form2-logic`, `48-p3-form2-render` | D |
| `60-music`, `61-menu-scene`, `72-flow`, `92-events`, `96-loop` | `64-music`, `61-menu-scene`, `74-flow`, `78-events`, `96-loop` | R, sauf `music` et `menu-scene` qui se croisent (D) |
| `80-sfx-combat` | fondu dans `04-sfx` | D |
| `88-lang` | `70-texts` | D (passe avant `flow`) |

| C3 aujourd'hui | Cible | |
|---|---|---|
| `02-core`, `04-tables`, `06-da` | `02-core`, `06-tables`, `12-da` | R |
| `08-boss`, `10-chef` | `24-p1-boss`, `34-p2-boss` | R |
| `30-p1` (porte aussi les sorts de la phase II), `32-p3` | `20-p1-logic` + `30-p2-logic` (coupe), `40-p3-logic` | D |
| `38-fx`, `39-rages` | `52-fx`, `54-rages` | D |
| `40-draw`, `42-draw2`, `44-boss3`, `46-fx3` | `28-p1-render`, `38-p2-render`, `44-p3-boss`, `48-p3-fx` | D |
| `60-da-scenes`, `61-menu-scene`, `62-music` | `62-da-scenes`, `61-menu-scene`, `64-music` | D léger |
| `64-sfx` | `04-sfx` | D |
| `66-cine` | `80-cine` | D |
| (aucun) | `70-texts` : textes d'interface sortis de `02-core`, `72-flow`, `96-loop` | D |
| `72-flow`, `96-loop` | `74-flow`, `96-loop` | R |

Deux temps par chapitre, deux PR :
1. Renommage pur (R). Même ordre dans `parts.txt`, donc `site/` doit ressortir identique à l'octet près : c'est la preuve, sans test lourd. Si un renommage R oblige à croiser un autre fichier, il passe en D.
2. Déplacements (D). Tout le chapitre est une seule IIFE : l'ordre des fichiers est l'ordre d'exécution. Les `function` déclarées remontent, pas les `const`, `let` ni les tables calculées au chargement. Règle : un fichier ne change de place que si ses lignes de haut niveau ne lisent rien de défini entre l'ancienne et la nouvelle place. Un déplacement par commit, `smoke` + test ciblé du chapitre.

## 3. Textes

Aujourd'hui : C1 `68-texts-ui.js` + `docs/TEXTES-CH1.md` (généré par `build/extract_texts.py`, depuis les sources) ; C2 `88-lang.js` + `TEXTES.md` (généré et vérifié par `tests/ch2-texts.js`, depuis le build) ; C3 rien, 28 `_()` dans 4 fichiers.

Cible :
- Une seule commande pour tous : `node tests/texts.js chN` (vérifie) et `node tests/texts.js chN --write` (régénère `docs/textes/chN.md`). Format du C2 : numéro, anglais, français, dans l'ordre du jeu. Les vérifications du C2 (structure FR / EN, cahier des charges) restent, la partie cahier des charges seulement pour le C2.
- `build/extract_texts.py`, `docs/TEXTES-CH1.md` et `chapters/ch2-silent-bells/TEXTES.md` disparaissent au profit de `docs/textes/`.
- Un fichier `70-texts.js` par chapitre : langue et textes d'interface. Les textes narratifs (cartons, cartes de phase) restent dans la table de leur scène, à côté de leurs durées (règle 6).
- Commun : `shared/js/08-lang.js` inchangé.

Preuve : `docs/textes/ch2.md` doit redonner les mêmes lignes que l'actuel `TEXTES.md`, seul l'en-tête change.

## 4. Sons

Aujourd'hui : 260 mp3, 37 groupes de fichiers identiques (md5). Le build prend `shared/sounds/` puis `chapters/chN/sounds/` ; la racine forme le groupe « commun » (toujours chargé), chaque sous-dossier un groupe chargé par scène. Tout fichier de `shared/sounds/` part donc dans tous les chapitres.

Cible (changée le 18 déc. sur idée de Kevin, lot 7) : un seul dossier de sons pour tout le jeu, `shared/sounds/`, un `.mp3` mono par son, sans doublon, noms clairs pour retrouver un son à réutiliser.
- Chaque chapitre a sa liste dans `chapter.json` : `"sounds": {"nom joué": "groupe"}` ou `{"nom joué": {"fichier": "nom du mp3", "groupe": "groupe"}}`. Groupe `commun` = toujours chargé ; sinon groupe de scène (`menu`, `intro`, `phase1`…).
- Le build n'emballe que les sons listés : le jeu ne grossit pas, le moment de chargement ne change pas. Un son non listé reste dans le dossier sans partir dans aucun chapitre.
- Noms en conflit (même nom, fichiers différents selon le chapitre : les 9 musiques, `cloche-sourde`) : fichier suffixé par chapitre (`musique-c1-p1`, `cloche-sourde-c1`), le jeu garde son nom (clé `fichier`). Aucun code de chapitre touché.
- Les 8 sons de `shared/sounds/` d'avant (7 du Veilleur + `haut-fait`) sont listés `commun` dans les trois chapitres. Le hub garde son propre dossier `site/src/sounds/`.
- Rangement racine ou dossier de scène : pas de lot. Déplacer un son d'un groupe à l'autre change son moment de chargement, donc le comportement.
- `tools/son-c2`, `tools/son-c3` : `tools/son/ch2`, `tools/son/ch3`, bibliothèque commune (`eslib.py`, `mus.py`) en un exemplaire (lot 13, fait).

## 5. Recettes d'ajout

Toutes : planche ou texte validé par Kevin d'abord ; commun réutilisé, jamais recopié ; build de `site/` commité ; une ligne dans `NOTES.md` du dossier.

- Son : 1. chercher dans `shared/sounds/` (un seul dossier, noms clairs) ; 2. sinon y ajouter le mp3 mono ; 3. dans tous les cas, une ligne dans la liste `sounds` de `chapters/chN/chapter.json` (groupe `commun` seulement s'il sonne dans toutes les scènes) ; 3. appel par `LB.audio` depuis `04-sfx` ou `64-music`, nulle part ailleurs ; 4. ligne dans `SONS.md` ; 5. `tests/audio.js`. Servi à un 2e chapitre : il monte dans `shared/`.
- Texte : 1. proposer, attendre la validation ; 2. `docs/LORE.md`, `docs/GLOSSAIRE.md`, `CHANGEMENTS.md` ; 3. `_('anglais','français')`, interface dans `70-texts`, narratif dans la table de la scène ; 4. `node tests/texts.js chN --write`, relire le diff de `docs/textes/chN.md` ; 5. `tests/announce.js`.
- Mécanique (sort, contre, rage) : 1. planche validée ; 2. durées dans `06-tables`, jamais en dur ; 3. logique dans `pN-logic`, rendu dans `pN-render` avec `shared/js/22-da-kit.js` ; 4. PV, seuils, rages par `LB.BOSS_DIFF` / `LB.BOSS_RULES`, écart listé dans `docs/decisions` ; 5. utile à un autre chapitre : `DEMANDES.md`, puis `shared/` ; 6. `smoke` + test ciblé de la phase.
- Scène (menu, cinématique, décor) : 1. planche validée ; 2. calques pré-rendus, `shared/js/24-cine.js`, `61-menu-scene` ; 3. fichier dans la bande 60 ou 80 ; 4. sons dans le dossier de la scène ; 5. `tests/da-static.js`.
- Boss ou phase : 1. fiche et planche validées ; 2. fichiers `pN-logic`, `pN-decor`, `pN-boss`, `pN-render` dans la bande de la phase ; 3. tables dans `06-tables` ; 4. sons dans `sounds/phaseN/` ; 5. carte de phase dans les textes ; 6. test `chN-pN.js` ; 7. fiche `CLAUDE.md` du chapitre mise à jour.
- Chapitre : 1. fiche validée ; 2. copier la disposition du dernier chapitre (section 1), `chapter.json`, `parts.txt` avec `@shared` ; 3. `CHAPTERS` dans `build/build_site.py`, `HUB_CH` dans `site/src/js/10-hub.js` ; 4. `smoke.js chN`, `boss-diff-static.js`, `texts.js chN` ; 5. périmètre `chN` dans `tests.yml`, `android.yml` ; 6. fiche `CLAUDE.md`, `docs/textes/chN.md`, `ROADMAP.md`, ligne `DECISIONS.md`.

## 6. Lots, dans l'ordre

| # | Lot | Classe | Modèle | Tests | Preuve « identique » |
|---|---|---|---|---|---|
| 0 | Ce plan + `CHANGELOG.md` vers `docs/archive/` | doc | Fable | aucun | rien de jouable touché |
| 1 | `archives/` fondu dans `docs/archive/`, liens mis à jour (README, DECISIONS, NOTES, ROADMAP, CHANGEMENTS, `shared/NOTES.md`, AGENTS) | doc | Haiku | aucun | aucun fichier hors `.md` |
| 2 | `docs/BIBLE.md` sans doublons, README court | doc | Sonnet | aucun | contenu proposé à Kevin avant écriture |
| 3 | CI et build : `paths-ignore` (fiches `CLAUDE.md`, `SONS.md`, exception `docs/textes/`), `assemble.py` accepte `shared/CLAUDE.md`, `docs/RECETTES.md` | logique | Sonnet | CI complète, une fois | `site/` inchangé |
| 4 | Fiches `CLAUDE.md` (3 chapitres + `shared/`), `SONS.md` par chapitre, tableau d'AGENTS.md | doc | Sonnet | aucun | aucun fichier hors `.md` |
| 5 | Textes : commande unique, `docs/textes/`, `CH2-SPEC.md` vers le dossier du C2 | logique | Sonnet | `texts.js` ×3, `announce.js` | lignes de `ch2.md` = `TEXTES.md` actuel |
| 6 | Sons communs niveau 1 (7 sons) | moteur | Haiku | `audio.js`, `smoke` ×3 | `site/chN/sounds/*.js` identiques |
| 7 | Dossier de sons unique + liste par chapitre | moteur | Sonnet | `audio.js`, `smoke` ×3 | `site/chN/sounds/*.js` identiques |
| 8 | C1 : renommage pur | logique | Haiku | `smoke ch1`, `da-static.js` | `site/ch1/` identique à l'octet |
| 9 | C3 : renommage pur | logique | Haiku | `smoke ch3`, `da-static.js` | `site/ch3/` identique |
| 10 | C2 : renommage pur | logique | Haiku | `smoke ch2`, `da-static.js` | `site/ch2/` identique |
| 11 | C3 : déplacements, coupe P1 / P2, `70-texts` | logique | Sonnet | `smoke ch3`, `ch3-p1/p2/p3.js`, `texts.js ch3` | tests + `docs/textes/ch3.md` aux mêmes textes |
| 12 | C2 : déplacements (boss par phase, cinés, forme 2, `sfx-combat`, `70-texts`) | logique | Sonnet | `smoke ch2`, `trial.js ch2`, `texts.js ch2` | tests ; `ch2-bot` seulement avec accord |
| 13 | Outils son (`tools/son/`), AGENTS.md et ce document mis à jour en carte du dépôt | doc | Haiku | aucun | aucun fichier de jeu |

Ordre voulu : la doc d'abord (sans risque), la CI avant les fiches (sinon chaque fiche déclenche la CI), les textes avant les renommages (sinon `TEXTES-CH1.md` et ses « fichier:ligne » sont à refaire deux fois), le C1 en premier chapitre (il fait foi et n'a que du R), le C2 en dernier (le plus gros).

## 7. Risques

- Chemins en dur : `tests/da-baseline.json` et `tests/da-static.js` sont indexés par nom de fichier source ; `build/build_site.py` lit `shared/js/20-watcher.js` ; `tests/ch2-lib.js` lit `docs/CH2-SPEC.md` (titres exacts) ; environ 24 chemins `src/js/…` cités dans les docs, NOTES et tests. Chaque lot de renommage commence par un grep de l'ancien nom dans tout le dépôt (hors `docs/archive/` et `docs/decisions/`, qui gardent l'historique).
- Build `site/` : reproductible et vérifié en CI. Lots R : diff de `site/` vide exigé. Lots D : diff attendu, limité au chapitre du lot. Commentaires de code qui citent un ancien nom : à corriger dans le même lot. `build/strip.py` retire les blocs `/* */` et les lignes `//` entières, pas un `//` en fin de ligne : celui-là fait bouger `site/`, à corriger dans le lot D du chapitre, pas dans le lot R.
- Fichier oublié : `assemble.py` échoue si un fichier de `src/` ou de `shared/` manque dans `parts.txt`. `shared/CLAUDE.md` casserait donc le build tant que le lot 3 n'est pas fusionné.
- CI : `*.md` n'ignore que la racine, donc `chapters/*/CLAUDE.md` et `SONS.md` déclenchent la CI avant le lot 3 ; `docs/**` est ignoré, donc `docs/textes/` demande une exception comme `CH2-SPEC.md` ; toucher `tests.yml` lance tous les périmètres ; la ligne `archives/**` reste morte du lot 1 au lot 3.
- Sons : un son qui change de groupe change de moment de chargement. Les lots 6 et 7 comparent les paquets générés, pas seulement les tests.
- Sauvegardes et hub : aucune clé `lb-…`, aucun `chapter.json` (`id`, `dist`, `zip`), aucun chemin `site/chN/` ne change. Les dossiers `chN-nom` gardent leur nom.
- PR en parallèle : un renommage de chapitre entre en conflit avec toute PR ouverte sur ce chapitre. Un chapitre en cours de lot = pas d'autre fil dessus.
- Ancres : `DECISIONS.md` pointe vers des ancres dans `archives/…` ; le lot 1 les réécrit une à une.

## 8. Validé par Kevin (18 déc. 2026)

Les 5 points sont validés, décision : `docs/decisions/2026-12-18-architecture-cible.md`.

1. Découpage par phase et bandes de la section 2.
2. Référence des textes dans `docs/textes/` (et non dans chaque chapitre).
3. Fiche `CLAUDE.md` par chapitre en plus de `NOTES.md`.
4. Lot 7 (dossier de sons unique, liste par chapitre) : fait, `site/chN/` identique à l'octet.
5. Lot 12 (C2) : fait. Même règle que le lot 11, noms et écarts dans `docs/decisions/2026-12-18-lot12-c2-deplacements.md`.
6. Lot 11 (C3) : fait. Le numéro suit l'ordre d'exécution, donc quatre noms diffèrent du tableau de la section 2 : `26-fx` et `27-rages` (lus au chargement par `28-p1-render`), `60-da-scenes` (avant `61-menu-scene`), `84-sfx` (après `80-cine`, dont il lit la table `CT`). Le C2 (lot 12) applique la même règle. Décision : `docs/decisions/2026-12-18-lot11-c3-deplacements.md`.
7. Lot 13 (outils son) : fait. `tools/son/` : `eslib.py` et `mus.py` en un exemplaire, scripts dans `ch2/` et `ch3/` ; AGENTS.md et ce document à jour. Aucun fichier de jeu touché, `site/` identique.
