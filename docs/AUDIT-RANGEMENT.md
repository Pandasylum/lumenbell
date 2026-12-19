# Audit de rangement (18 déc. 2026) : rien supprimé, propositions seulement

## Docs : garder / fusionner / supprimer
- Garder : AGENTS.md, docs/LORE.md, GLOSSAIRE.md, PRINCIPES.md, DA-REGLES.md, PROMPTS.md, C3-AJOUT-CHAPITRE.md, DECISIONS.md + docs/decisions/, DEMANDES.md, CHANGEMENTS.md, ROADMAP.md, NOTES par chapitre et shared/, planches/.
- Fusionner : docs/COMMUN.md (17 l.) dans docs/PRINCIPES.md ; docs/AUDIT-DA-C2.md et docs/CH2-SPEC.md (spécifications de l'harmonisation d'octobre, en grande partie faites) dans chapters/ch2-silent-bells/NOTES.md ; BIBLE.md (87 l.) et README.md (48 l.) à confronter à LORE.md/AGENTS.md pour les doublons.
- Archiver (déplacer vers archives/, pas supprimer) : CHANGELOG.md si plus tenu (14 l., v0.2.0), docs/decisions/ de plus de 6 semaines déjà intégrées aux NOTES.
- À alléger : docs/DEVLOG-NOTES.md (772 l.), archiver par mois (projet Communication).

## Écarts de structure entre chapitres
- Numérotation des sources : C1 00-84, C2 00-96 (+ fichiers 41-43 en double de numéro), C3 00-96 avec trous (10 → 30, 46 → 60). Noms différents pour des rôles identiques (04-audio-sfx / 64-sfx / 80-sfx-combat ; 61-menu-scene commun).
- C2 a 3 fichiers boss + DA par boss ; C1 découpe par phase ; C3 par fonction (tables, draw, draw2, boss3).
- Seul C2 a TEXTES.md ; C1 a docs/TEXTES-CH1.md ; C3 n'en a pas.
- Seul C1/C2 ont un SONS-Cx.md ; C3 : tools/son-c3/README.md.

## Fichiers de textes par chapitre
- C1 : chapters/ch1-ember-bridge/src/js/68-texts-ui.js ; référence docs/TEXTES-CH1.md.
- C2 : src/js/88-lang.js ; référence chapters/ch2-silent-bells/TEXTES.md.
- C3 : introuvable en un fichier. Textes `_()` dispersés : 02-core.js (2), 66-cine.js (1), 72-flow.js (22), 96-loop.js (3). Décisions : docs/decisions/2026-12-07-c3-textes-cartes-p1.md et 2026-12-14-lore-c3-textes.md. Proposition : un fichier src/js/88-lang.js et un TEXTES.md comme en C2.
- Commun : shared/js/08-lang.js.

## Sons
- 260 mp3 : C1 39, C2 99, C3 115, shared 1 (haut-fait.mp3).
- 36 noms identiques dans plusieurs chapitres (bloquer, encaisser, riposte, toucher, veilleur-*, pas, cloche…), 37 groupes de fichiers strictement identiques (md5) : candidats à `shared/sounds/`.
- Docs sons : SONS-C1, SONS-C2, tools/son-c2 et son-c3 (scripts de génération parallèles).
- Dossiers par phase (phase1/2/3, intro, outro, menu) communs aux trois, mais C2/C3 gardent beaucoup de sons à la racine.

## Suite du 18 déc. (lot fusions docs)
- Fait : COMMUN → PRINCIPES ; AUDIT-DA-C2 → NOTES du C2 ; CHANGELOG → `archives/CHANGELOG.md` (non tenu, v0.2.0, sans C3) ; DEVLOG-NOTES : octobre et novembre → `docs/archive/DEVLOG-NOTES-2026-10.md` et `-11.md`, décembre gardé en place.
- Pas fait : `docs/CH2-SPEC.md` reste en place. Il est lu par `tests/ch2-lib.js` (`specTexts`, titres de section exacts) et par la CI (`tests.yml`) : le fusionner demande de changer test et CI (lot logique à part).
- Pas fait : commentaires de code qui citent encore `docs/COMMUN.md` (`shared/js/28-ui.js`, `ch1 00-core.js`, `ch2 02-core.js`) ou `CHANGELOG.md` (`28-ui.js`) : les toucher oblige à régénérer les builds. Les `docs/decisions/` et le DEVLOG archivé gardent les anciens chemins (historique).
- Doublons BIBLE.md / README.md (comparaison seule, rien changé) :
  - README « Où est quoi » recoupe AGENTS.md (tableau « Ce que je touche ») et la liste des docs de ROADMAP.
  - README décrit le C2 « importé, en cours d'harmonisation » et le C1 « v1.0 » : périmé face à ROADMAP (C1-C3 faits).
  - BIBLE « Lore de fond » (l. 20-28) double `docs/LORE.md`, qui prime ; BIBLE « Univers et ton » (aucun mot d'annonce, Veilleur muet, épuré) double AGENTS.md règle 4 et GLOSSAIRE.
  - BIBLE « Difficultés » et « Rages » doublent `shared/js/18-boss-diff.js` et `docs/decisions` (règle 7).
  - BIBLE « Direction artistique » double `docs/DA-REGLES.md` ; « Tout est dessiné par le code » est périmé (calques pré-rendus, sons en fichiers).
  - BIBLE cite `com.emberbridge.game` ; README cite le même nom d'appli : à vérifier contre `com.lumenbell.game` (AGENTS.md / CHANGELOG).
  - BIBLE ne couvre que C1 (phases, contres P3, scène de fin) : ce contenu serait mieux dans `chapters/ch1-ember-bridge/NOTES.md`.
- 18 déc. (plan) : `CHANGELOG.md` déplacé de `archives/` vers `docs/archive/`. Plan d'ensemble et lots : `docs/ARCHITECTURE-CIBLE.md`.
