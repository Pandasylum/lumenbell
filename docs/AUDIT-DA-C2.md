# Recensement DA du Chapitre II (7 déc. 2026) : écarts avec le C1

Lecture du code seulement (pas de capture, pas de comparaison à l'écran) : « écart » = critère de `docs/DA-REGLES.md` absent du code ; à confirmer à l'œil par Kevin. Rien n'est corrigé : aucun graphique sans planche validée.

## Décors
Corrigé le 7 déc. après retour de Kevin : la **salle des miroirs actuelle (phase II) lui plaît** et est proche de l'esprit voulu ; elle est **conforme, validée par Kevin**. Mes critères de départ étaient trop stricts (dégradés).
| # | Lieu | Constat (code) |
|---|---|---|
| D1 | Phase II, salle des miroirs (`mirFrame`, sol, brume, trappe) | Conforme, validée par Kevin. Seul point technique : brume et trappe redessinées à chaque image (perf, pas DA) |
| D4 | Phase I, cale | Pas comparée à l'œil ; calques et liseré présents |
| D6 | Menu et cinématiques | À vérifier |
| D7 | Code mort | `bg3` : tout ce qui suit `return` est inatteignable ; à retirer au prochain lot |

Conforme (structure comparée au C1) : phase III, décor A19 (`41-beacon-da.js`).

## Sorts et contres : à comparer à l'œil, pas des écarts établis
Indice grossier : halos par fichier (`glow…(`), le C1 en a quelques-uns aussi. Fichiers à regarder en premier : contres (`44-counters-help-frame.js`, 21), sorts de la Voix (`64-prologue.js`, 39), de l'Ancien (`32-boss-rust-king.js`, 14), du Phare (`40-boss-drowned-beacon.js`, 18), réactions dans l'eau (`46-water-fx.js`, 6), forme II (`56-form2-render.js`, 8). Hors C2 : C3 `06-da.js` (pas de calque).

## Suite
Aucun lot décidé : Kevin dit ce qui lui paraît hors DA au C2, avec ses mots ; planche d'abord, un lot par session, Opus sur accord.
