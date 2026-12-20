# Tuto et modes Facile / Difficile, les trois chapitres (19 déc. 2026)

Décision de Kevin du 19 décembre 2026, sur proposition (état des lieux lu dans `main`). Documentation seule : rien n'est codé ici. Chaque application passe par un lot à part (proposition par chapitre, puis code).

## 1. Tuto : une seule leçon en combat, le premier « bloquer »
- Le jeu apprend dans le combat, sans texte : le premier coup à bloquer du Chapitre I (premier coup de marteau du pont) reste armé jusqu'à l'appui du joueur. Facile et Normal seulement ; jamais en Difficile ni en Épreuve ; jamais à une reprise de phase.
- Modèle : `BEACON_LEARN` (C2, premier faisceau) et `P1.learn` (C3, premier promeneur). Ces deux leçons existantes restent telles quelles.
- Aucune leçon pour l'esquive : elle est instinctive (Kevin). Aucune pour le parfait : il se découvre par son retour visuel.
- L'onglet Tuto du hub reste l'aide-mémoire (une entrée après la première réussite).

## 2. Difficulté : une grille commune
| | Facile | Normal | Difficile |
|---|---|---|---|
| Rôle | apprendre | la référence | maîtriser |
| Rythme et combos | allégés (un sort par série, moins d'éléments) | référence | **ceux du Normal**, aux trois chapitres |
| Valeurs communes | fenêtre 0,666, 6 PV, boss 8 PV, 1 rage | 0,333, 4 PV, boss 10 PV, 1 rage | 0,25, 3 PV, boss 14 PV (12 en P3), 2 rages |
| Leçon | oui | oui | non |

- Difficile ne joue ni sur le rythme ni sur les combos : mêmes durées, mêmes pauses, mêmes séries que le Normal.
- Ce qui le distingue en plus des valeurs communes : un sort rendu plus complexe ou une mécanique nouvelle, avec modération. On ne complexifie pas pour complexifier : chaque ajout doit se justifier par le boss.
- Parfait : 0,13 s partout, inchangé.

## 3. Écarts actuels à corriger (lots à venir, un par chapitre)
- C1, pont, Difficile : la table `DIFFS.hard.t` raccourcit les durées (annonce 0,5 s au lieu de 0,75, écart entre coups 0,22 au lieu de 0,45) et les pauses passent à 0,5-0,9 s. À ramener au rythme du Normal.
- C3, Difficile : combos, plancher entre impacts et pauses propres (`06-tables.js`). À ramener à ceux du Normal.
- C2, Facile : aucun allègement propre aujourd'hui. À proposer.
- Par boss : trier les ajouts du Difficile (à garder, à simplifier, à retirer) selon la règle de modération. Liste à valider par Kevin avant tout code.

## 4. Aide visuelle : gardée, adaptée à chaque sort
- L'option « Aide visuelle » (`LB.help`, `LB.cue`) reste disponible en Facile et en Normal, décochée par défaut, verrouillée en Difficile et en Épreuve (règle du 4 novembre inchangée).
- Elle doit être adaptée à chaque sort : le repère dit le bon geste (bloquer, esquiver, tenir, relâcher, rester en place) et le bon instant pour ce sort. Recensement sort par sort aux trois chapitres à proposer avant tout code.
- C'est la seule exception à « aucun repère sur le Veilleur » (`docs/PRINCIPES.md`) : un choix du joueur, jamais actif d'office.
