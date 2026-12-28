# 28 décembre 2026 : des combos pareils partout, deux sorts au plus

Kevin, 28 décembre, à la suite :
- « on est d'accord C7 P2 et P3 partie 1 et 2, le système de combo de sort existe ? aléatoire parmis les sorts de base existant comme partout ? »
- « et pas de 3 en difficile : 2 max »
- « non garde 3 partout après la rage 2 »
- « elle n'existe qu'en dififcilepartout »
- « rage 2 partie 2 des boss en 2 parties seulement »

## La règle
| | Avant la rage | Après la rage 1 | Après la rage 2 |
|---|---|---|---|
| Facile | 1 sort | 1 | 1 |
| Normal | 1 ou 2 | 2 | 2 |
| Difficile | 1 ou 2 | 2 | 2 |
| Difficile, partie 2 d'un boss en deux parties | 1 ou 2 | 2 | 2 ou 3 (3 une fois sur quatre) |

- Les sorts sont tirés au hasard parmi les sorts de base de la phase ; les pas encore vus passent d'abord. Le dernier joué n'ouvre pas la suite. Le premier tour est un sort seul.
- Facile reste à un sort (décision du 19 décembre).
- Code commun : `LB.combo` (`shared/js/18-tirage.js`). Les rages, les ultimes et la partie 3 de l'Umbryn ne changent pas.

## Chapitre VII (appliqué)
Remplace « deux sorts au plus, suites de la planche » et les suites écrites d'avance du Difficile (`2026-12-27-c7-umbryn-p2-difficultes.md`, `2026-12-26-c7-combat-premier.md`).
- Les quatre sorts du Premier s'enchaînent dans tous les ordres (le rayon et la cloche ne concluent plus seulement : les douze suites ont été vues en images).
- Gardé, car le sort ne peut que conclure : les fils qui nous entourent (`cerneS`, `cer2`), en Difficile après la première rage.
- Gardé : un seul bras de bête par enchaînement, sa main doit redevenir sa main.

- Corrigé : en partie 2 de l'Umbryn, l'image sautait au départ du sort suivant (après la nuée, la pose ; après la masse, le cadrage et le bras). La pose et la caméra glissent maintenant vers le sort suivant, et le bras de la masse s'efface en rentrant (partie2.js, greffe.js, 35 et 48).

## Chapitres II à VI (appliqué)
Tirage commun `LB.combo.suite` partout ; les listes écrites (Voix, Ancien, Frères) et les tables de tailles sont retirées (remplace pour le C4 `2026-12-24-c4-combos.md`).
- Trois sorts en Difficile après la rage 2 : la Sans-Fond (forme II), le cerf, le Grand Blanc avancé, C5 phase III partie 2, C6 phase II partie 2 et le Monstre.
- Gardé : Facile des Frères, des reflets de la Sentinelle et du C4 phase III dans l'ordre écrit ; jamais deux tenirs (C5, C6) ; au C6 un sort « seul » conclut ; un leurre au plus à la Sentinelle, le renvoi jamais en tête.
- Frères de givre : un sort en Facile (contre parfois deux). Jamais deux formes du même sort à la suite ; le mur ouvre le combo ou n'y est pas ; un coup dans le dos ne l'ouvre pas. La dalle cède devant un Frère sur deux.
- Phare Noyé, partie II : le faisceau croisé et sa forme du Difficile jamais à la suite.
- Rage des Frères : les combos pas encore armés sont retirés à la nouvelle taille.
