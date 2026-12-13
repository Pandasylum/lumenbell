# LumenBell – consignes pour Claude Code

Jeu canvas HTML5, combats de boss. Ne lis rien d'office : seulement les fichiers nommés par le prompt, puis grep ciblé. Pas de lecture d'`archives/`. Tests, CI et gabarit de prompt : `docs/PROMPTS.md`.

## DA : le Chapitre I fait foi pour le rendu
Décors, sorts, contres, boss, cinématiques : tous les chapitres reprennent le rendu du C1 (masses mates avec assises et touches, liseré clair, une lumière chaude, calques pré-rendus). Critères et fichiers de référence : `docs/DA-REGLES.md`. Aucun graphique codé sans planche validée par Kevin ; la CI (`tests/da-static.js`) interdit d'ajouter de grands halos. Rendus validés par Kevin = références (voir DA-REGLES). Ne jamais écrire « conforme » sans avoir comparé à la référence. L'esprit prime sur la liste : comparer à l'œil avec le C1, la salle des miroirs C2 et le décor C3 validé avant de cocher les critères.

## Règles
0. Principes communs déjà tranchés (cohérence, rendu, performance, façon de travailler) : `docs/PRINCIPES.md`. Ne pas les redemander à Kevin ; un nouveau chapitre les applique d'office.
1. Le dépôt est la seule référence : pars de la dernière version de la branche.
2. Un périmètre par session. Besoin touchant le moteur ou le héros : l'écrire dans `DEMANDES.md`.
3. Lore : `docs/LORE.md` est la référence unique, jamais modifié sans demande explicite. Lire `LORE.md` et `docs/GLOSSAIRE.md` seulement si un texte à l'écran change. `CHANGEMENTS.md` : grep « À faire » si le prompt touche un texte ; appliquer, puis statut « Fait (PR fusionnée) ». N'invente aucun texte.
4. Tout texte en deux langues : `_('anglais','français')` ou `{d,en,fr}`. Aucun mot d'annonce à l'écran. FR avec apostrophe : guillemets doubles. « braise » en minuscule pour le feu.
5. Texte, lore, design : proposer avant de modifier si l'utilisateur dit « on discute ».
6. Timings dans des tables (`T`, `R_T`, `DG`, `DIFFS`…), jamais en dur ; ne touche pas aux phases non demandées.
7. Difficulté : elle ne multiplie jamais le rythme interne des attaques (secondes du Normal). Elle joue sur fenêtres, PV, seuils, rages, pauses, éléments par sort. PV, seuils et rages communes viennent de `LB.BOSS_DIFF` / `LB.BOSS_RULES` (`shared/js/18-boss-diff.js`) ; tout écart est listé dans `docs/decisions`. Chapitre I = référence ; Chapitre II : `RHY`.
   Planchers d'écart entre impacts : ceux du Chapitre I, aucune accélération par difficulté ni par rage. Accélérateur de rage par boss (défaut 1) : toute valeur différente figure dans `docs/decisions`. `tests/boss-diff-static.js` échoue si un chapitre recode `finalHp`, `rageDur`, `LB.rageState` ou `LB.healFor` ; `smoke.js ch2` échoue si `d.sp` réapparaît dans `RHY` (`64-prologue.js`).
8. Source du Chapitre II modifiée : `python3 build/build_site.py` et commiter `site/` (build reproductible).
9. Jamais de clés (`*.jks`, mots de passe, keystore) dans le dépôt, logs ou messages.
10. Commits courts ; une branche par sujet ; PR vers `main`. Pas de polling CI : terminer après le push.
11. Toute PR cible `main`. Une PR empilée sur une autre branche est recalée sur `main` (base changée, branche à jour) avant d'être fusionnée ; jamais de fusion dans une branche intermédiaire.

## Fin de session
`NOTES.md` et `DECISIONS.md` : ajout en fin de fichier. 1 à 3 lignes « ce que le joueur verra » dans `docs/DEVLOG-NOTES.md`. Rapport final en 15 lignes max : fait / pas fait / décisions à valider, sans code ni diff.
