# LumenBell – consignes pour agents (Claude Code, autres)

Jeu canvas HTML5, combats de boss. Ne lis rien d'office : seulement les fichiers nommés par le prompt, puis grep ciblé. Jamais `docs/archive/`. Fiche courte de la zone : `CLAUDE.md` du chapitre ou de `shared/` ; `NOTES.md` = journal, à lire seulement si la fiche ne suffit pas.

## DA : le Chapitre I fait foi pour le rendu
Décors, sorts, contres, boss, cinématiques : rendu du C1 partout (masses mates avec assises et touches, liseré clair, une lumière chaude, calques pré-rendus). Niveau de détail de référence : les décors C1 refaits (PR 379). Critères et références : `docs/DA-REGLES.md`, planches validées dans `docs/planches/`. Aucun graphique codé sans planche validée par Kevin ; `tests/da-static.js` interdit d'ajouter de grands halos. Comparer à l'œil avec la référence avant d'écrire « conforme » : l'esprit prime sur la liste.

## Règles
0. Principes déjà tranchés (cohérence, rendu, perf, façon de travailler) : `docs/PRINCIPES.md`. Ne pas les redemander ; un nouveau chapitre les applique d'office.
1. Le dépôt est la seule référence : pars de la dernière version de `main`.
2. Un périmètre par session. Besoin touchant le moteur ou le héros : l'écrire dans `DEMANDES.md`.
3. Lore : `docs/LORE.md` fait foi, jamais modifié sans demande explicite. `LORE.md` et `docs/GLOSSAIRE.md` : seulement si un texte à l'écran change. `CHANGEMENTS.md` : grep « À faire » si le prompt touche un texte ; appliquer, puis statut « Fait (PR fusionnée) ». N'invente aucun texte.
4. Tout texte en deux langues : `_('anglais','français')` ou `{d,en,fr}`. Aucun mot d'annonce ni texte d'aide à l'écran. FR avec apostrophe : guillemets doubles. « braise » en minuscule pour le feu.
5. Texte, lore, design : proposer avant de modifier si l'utilisateur dit « on discute ».
6. Timings dans des tables (`T`, `R_T`, `DG`, `DIFFS`, `RHY`…), jamais en dur ; ne touche pas aux phases non demandées.
7. Difficulté : jamais de multiplication du rythme interne des attaques (secondes du Normal) ; Difficile = rythme et combos du Normal. Elle joue sur fenêtres, PV, seuils, rages, pauses, éléments par sort. PV, seuils, rages : `LB.BOSS_DIFF` / `LB.BOSS_RULES` (`shared/js/18-boss-diff.js`) ; tout écart dans `docs/decisions`. Planchers d'écart entre impacts : ceux du C1, sans accélération par difficulté ni par rage. Accélérateur de rage par boss ≠ 1 : dans `docs/decisions`. `tests/boss-diff-static.js` échoue si un chapitre recode `finalHp`, `rageDur`, `LB.rageState` ou `LB.healFor` ; `smoke.js ch2` échoue si `d.sp` réapparaît dans `RHY` (`38-spells.js`).
8. Source d'un chapitre ou de `shared/` modifiée : `python3 build/build_site.py` et commiter `site/` (build reproductible, vérifié en CI).
9. Jamais de clés (`*.jks`, mots de passe, keystore) dans le dépôt, logs ou messages.
10. Commits courts ; une branche par sujet ; PR vers `main`, jamais empilée (une PR sur une autre branche est recalée sur `main` avant fusion). Pas de polling CI : terminer après le push. Jamais de fusion sans le mot « fusionne » de Kevin.

## Tests (plafond : un test ou un build par résultat ; détail CI : `docs/PROMPTS.md`)
- Doc (.md seuls), `tools/` : aucun test, la CI les ignore. Visuel : vérif à l'œil + `tests/da-static.js`.
- Texte : `node tests/texts.js ch1|ch2|ch3|commun` (`--write` régénère `docs/textes/chN.md`) et `tests/announce.js`.
- Logique : C1, C2 `tests/smoke.js ch1|ch2` ; C3 `tests/ch3-p1.js`, `ch3-p2.js`, `ch3-p3.js` (smoke ne connaît pas le C3) ; + un test ciblé.
- `shared/` : les chapitres touchés + `tests/keys.js` + `tests/audio.js` (après `build/build_test.py`) ; PV, rages : `tests/boss-diff-static.js`.
- Tests lourds (`visual-shots`, `*-bot`, `trial*`) : seulement si le changement touche ce qu'ils vérifient, raison nommée ; plus d'un = accord de Kevin avec coût estimé.
- CI ciblée (`tests.yml`, job « changes ») : un chapitre ne lance ses tests que si `chapters/chN-*/` ou `tests/*chN*` change ; `shared/`, `build/`, tests communs et `tests.yml` lancent tout (sauf ch3). Nouveau chapitre ou test : son périmètre dans `changes`.
- Échec : lire toute la sortie, relancer ce seul test ; `keys.js`, `menu-layout.js` intermittents : une relance, signaler. Deux tests Playwright jamais en parallèle.

## Fin de session
`NOTES.md` du dossier et `DECISIONS.md` : ajout en fin de fichier. 1 à 3 lignes « ce que le joueur verra » dans `docs/DEVLOG-NOTES.md`. Rapport final en 15 lignes max : fait / pas fait / décisions à valider, sans code ni diff.

## Ce que je touche → à lire / réutiliser / tester
| Je touche | À lire | Réutiliser | Tester |
|---|---|---|---|
| C1 | `chapters/ch1-ember-bridge/CLAUDE.md` | `shared/js/18-boss-diff.js`, `21-decor-kit.js` | smoke ch1 |
| C2 | `chapters/ch2-silent-bells/CLAUDE.md` (+ `CH2-SPEC.md` si sorts) | `RHY`, `shared/js/22-da-kit.js` | smoke ch2 |
| C3 | `chapters/ch3-hollow-roots/CLAUDE.md` | `06-tables.js`, `12-da.js`, `13-decor.js` | `ch3-p1/p2/p3.js` |
| Nouveau chapitre, ajout | `docs/RECETTES.md`, `docs/PRINCIPES.md` | `shared/`, `chapter.json` | smoke + hub |
| Rendu, DA | `docs/DA-REGLES.md`, `docs/planches/` | `shared/js/22-da-kit.js`, `23-fx-kit.js` | `da-static.js` |
| Texte à l'écran | `docs/LORE.md`, `docs/GLOSSAIRE.md`, `CHANGEMENTS.md` | `_()`, `70-texts.js`, `shared/js/08-lang.js` | `texts.js`, announce |
| Son | `SONS.md` du chapitre | `shared/sounds/`, `tools/son/cc0/`, `shared/js/12-audio.js` | `tests/audio.js` |
| Moteur, héros | `shared/CLAUDE.md` | `shared/js/` | chapitres + keys, audio |
| Hub, APK | `site/NOTES.md` | `site/src/js/10-hub.js` | `hub.js`, `hub-site.js` |
