# C2 · mesures d'octobre et recensement DA du 7 déc. 2026 (archivés le 20 déc.)

Mesures d'avant le Difficile au rythme du Normal (19 déc.) ; recensement d'avant les décors vivants (PR 384).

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

Conforme (structure comparée au C1) : phase III, décor A19 (`42-p3-da.js`).

### Sorts et contres : à comparer à l'œil, pas des écarts établis
Indice grossier : halos par fichier (`glow…(`), le C1 en a quelques-uns aussi. Fichiers à regarder en premier : contres (`50-counters.js`, 21), sorts de la Voix (`38-spells.js`, 39), de l'Ancien (`34-p2-boss.js`, 14), du Phare (`40-p3-logic.js`, 18), réactions dans l'eau (`52-fx.js`, 6), forme II (`87-p3-form2-render.js`, 8). Hors C2 : C3 `12-da.js` (pas de calque).

### Suite
Aucun lot décidé : Kevin dit ce qui lui paraît hors DA au C2, avec ses mots ; planche d'abord, un lot par session, Opus sur accord.

