# LumenBell – consignes pour agents (Claude Code, autres)

Jeu canvas HTML5, combats de boss. Ne lis rien d'office : les fichiers nommés par le prompt, la ligne utile du tableau en bas, puis grep ciblé. Jamais en entier : `DECISIONS.md` (index), `NOTES.md` (journaux), `docs/DEVLOG-NOTES.md`, `docs/LORE.md`, `docs/GLOSSAIRE.md`. Jamais `docs/archive/`, sauf un grep dans les index de décisions.

## Règles
1. Le dépôt est la seule référence : pars de la dernière version de `main`. Deux règles se contredisent : la plus récente gagne, et signale-le.
2. Le Chapitre I fait foi : valeurs, rythme, rendu. Tout écart est écrit dans `docs/decisions`. Principes déjà tranchés, à appliquer sans les redemander : `docs/PRINCIPES.md`.
3. Visuel : aucun graphique codé sans planche validée par Kevin (`docs/planches/`). **Avant de dessiner, lire `docs/DA-REGLES.md`, la seule page de règles visuelles**, et reprendre les pièces de `docs/catalogue/README.md`, jamais les redessiner, planches comprises. Avant de montrer : `node tools/gros-plans.js` et `docs/FICHE-VISUELLE.md` remplie par un fil qui n'a pas dessiné. Comparer à l'œil avec la référence avant d'écrire « conforme », l'esprit prime sur la liste.
4. Texte, lore, design : proposer, attendre la validation, puis modifier. N'invente aucun texte. `docs/LORE.md` fait foi, jamais modifié sans demande explicite ; `docs/GLOSSAIRE.md` seulement si un texte à l'écran change. Si le prompt touche un texte : grep « À faire » dans `CHANGEMENTS.md`, appliquer, statut « Fait (PR fusionnée) ».
5. Tout texte en deux langues : `_('anglais','français')` ou `{d,en,fr}`. Aucun mot d'annonce ni texte d'aide à l'écran, sauf les consignes des leçons (`LB.consigne`). FR avec apostrophe : guillemets doubles. « braise » en minuscule pour le feu.
6. Un lot = une session = une branche = une PR vers `main`, jamais empilée. Ne touche pas aux phases non demandées. Besoin touchant le moteur ou le héros : l'écrire dans `DEMANDES.md`. Commun dans `shared/`, jamais recopié.
7. Timings dans des tables (`T`, `R_T`, `DG`, `DIFFS`, `RHY`…), jamais en dur. PV, seuils, rages : `LB.BOSS_DIFF` / `LB.BOSS_RULES` (`shared/js/18-boss-diff.js`), jamais recodés (`finalHp`, `rageDur`, `LB.rageState`, `LB.healFor`, `d.sp` : un test échoue). Difficulté : jamais d'accélération ; grille dans `docs/PRINCIPES.md`.
8. Source d'un chapitre ou de `shared/` modifiée : `python3 build/build_site.py` et commiter `site/` (vérifié en CI).
9. Jamais de clés (`*.jks`, mots de passe, keystore) dans le dépôt, logs ou messages.
10. Commits courts. Pas de polling CI : terminer après le push. Jamais de fusion sans le mot « fusionne » de Kevin.

## Tests (plafond : un test ou un build par résultat ; détail CI : `docs/PROMPTS.md`)
- Doc (.md seuls), `tools/` : aucun test, la CI les ignore. Visuel : gros plans et fiche + `tests/da-static.js` + `tests/pieces.js`, puis `node tests/references.js chN` (C1 à C4). Image validée qui change exprès : `--accord "date | ses mots | décision"`, jamais sans l'accord de Kevin.
- Texte : `node tests/texts.js ch1|ch2|ch3|commun` (`--write` régénère `docs/textes/chN.md`) et `tests/announce.js`.
- Logique : C1, C2 `tests/smoke.js ch1|ch2` ; C3 `tests/ch3-p1.js`, `ch3-p2.js`, `ch3-p3.js`, `ch3-vortex.js` (smoke ne connaît pas le C3) ; C4 `tests/ch4-p1.js`, `ch4-p2.js`, `ch4-p3.js` ; + un test ciblé.
- `shared/` : les chapitres touchés + `tests/keys.js` + `tests/audio.js` (après `build/build_test.py`) ; PV, rages : `tests/boss-diff-static.js`.
- Sort tenu, vortex, début de phase : `node tests/tenirs.js chN` (15 s ; un robot joue chaque tenir de six façons). Chapitre ou sort neuf : sa ligne dans `CHAPITRES`, sinon échec.
- Tests lourds (`visual-shots`, `*-bot`, `trial*`) : seulement si le changement touche ce qu'ils vérifient, raison nommée ; plus d'un = accord de Kevin avec coût estimé.
- CI (`tests.yml`) : `tests/plan.js` est la seule liste de ce qui se lance et quand ; un chapitre ou un test modifié lance ses groupes, `shared/`, `build/` et les aides de test lancent tout, C3 compris. Nouveau test ou chapitre : une ligne dans ce fichier (`--verif` échoue sinon). Groupe entier en local : `node tests/plan.js --lance "Menus"`.
- Chapitre, quel que soit le changement de code, d'image ou de son : `tests/squelette.js statique` et `tests/squelette.js chN` remplacent la comparaison à la main avec le C1 (écart nouveau = échec ; écarts connus : `tests/squelette-ecarts.json`).
- Nouveau test : temps simulé (`tests/horloge.js` au C3, copie à crochets aux C1 et C2) plutôt que `waitForTimeout`, et `tests/leger.js` si le rendu n'est pas ce qu'on vérifie. Un test échoue quand son résultat n'est pas celui attendu, il ne se contente pas de l'afficher.
- Échec : lire toute la sortie, relancer ce seul test ; `keys.js`, `menu-layout.js` intermittents : une relance, signaler. Deux tests Playwright jamais en parallèle.

## Fin de session
Décision validée : `docs/decisions/<date>-<sujet>.md` et une ligne en fin de `DECISIONS.md`. `NOTES.md` du dossier : ajout en fin de fichier. 1 à 3 lignes « ce que le joueur verra » dans `docs/DEVLOG-NOTES.md`. Rapport final en 15 lignes max : fait / pas fait / décisions à valider, sans code ni diff.

## Ce que je touche → à lire / réutiliser / tester
| Je touche | À lire | Réutiliser | Tester |
|---|---|---|---|
| C1 | `chapters/ch1-ember-bridge/CLAUDE.md` | `shared/js/18-boss-diff.js`, `21-decor-kit.js` | smoke ch1 |
| C2 | `chapters/ch2-silent-bells/CLAUDE.md` (+ `CH2-SPEC.md` si sorts) | `RHY`, `shared/js/22-da-kit.js` | smoke ch2 |
| C3 | `chapters/ch3-hollow-roots/CLAUDE.md` | `06-tables.js`, `12-da.js`, `13-decor.js` | `ch3-p1/p2/p3.js` |
| C4 | `chapters/ch4-frostbound/CLAUDE.md` | `08-matieres.js` (`K4`), `09-givre.js` (`G4`) | `ch4-p1/p2/p3.js`, `texts.js ch4` |
| C6 | `chapters/ch6-the-breach/CLAUDE.md` | `20-combat.js`, `15-moteur.js` | `ch6-p1.js`, `ch6-p2.js`, `ch6-p3.js`, `ch6-coudes.js`, `texts.js ch6` |
| C7 | `chapters/ch7-the-first-bell/CLAUDE.md` | `22-montee.js`, `74-flow.js` | `ch7-p1.js`, `tenirs.js ch7`, `texts.js ch7` |
| Nouveau chapitre, ajout | `docs/RECETTES.md`, `docs/PRINCIPES.md` | `tools/nouveau_chapitre.py` (modèle), `shared/` | `squelette.js` + smoke + hub |
| Rendu, DA | `docs/DA-REGLES.md`, la planche du lot | `docs/catalogue/README.md`, `shared/js/22-da-kit.js`, `23-fx-kit.js` | `da-static.js`, `pieces.js`, `references.js chN` |
| Sort, geste, temps d'un sort | `docs/GRAMMAIRE-SORTS.md` | `LB.tenir`, `LB.vortex`, `LB.flot`, `LB.hero`, `LB.contre` | `tenirs.js` + la phase |
| Texte à l'écran | grep `docs/LORE.md`, `docs/GLOSSAIRE.md`, `CHANGEMENTS.md` | `_()`, `70-texts.js`, `shared/js/08-lang.js` | `texts.js`, announce |
| Son | `SONS.md` du chapitre | `shared/sounds/`, `tools/son/cc0/`, `shared/js/12-audio.js` | `tests/audio.js` |
| Moteur, héros | `shared/CLAUDE.md` | `shared/js/` | chapitres + keys, audio |
| Hub, APK | `site/NOTES.md` | `site/src/js/10-hub.js`, `09-tuto.js` | `hub.js`, `hub-site.js`, `tutoriel.js` |
