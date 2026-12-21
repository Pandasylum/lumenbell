# Tests : un plan unique, plus rapides (21 déc. 2026)

Demande de Kevin : « Vérifier les tests pour que ça soit cohérent et le plus rapide possible aussi. »

## Ce qui n'allait pas
- La liste des tests était écrite dans `tests.yml`, le choix des périmètres aussi, et la règle dans `AGENTS.md` : elles ne disaient pas la même chose. Un changement de `shared/` ne lançait aucun test du C3.
- 5 tests n'étaient jamais lancés (`ch3-vortex`, `pause-still`, `mem-roundtrip`, `hub-launch`, `ch2-p2-maquette`). Lancés, deux échouaient : `ch2-p2-maquette` sur un compte de calques périmé, `hub-launch` sur un vrai défaut (bouton Commencer mort si le code commun s'arrête), corrigé.
- Les robots du C3 affichaient leur résultat sans l'exiger : en Difficile, celui de la phase III mourait et la CI restait verte. La victoire est exigée partout ; le Brame trop serré qu'il a révélé est assoupli (2026-12-21-c3-brame-difficile.md).
- Modifier un seul test relançait tout.

## Ce qui est décidé
- `tests/plan.js` est la seule liste : groupes et cibles, un groupe par machine. `--verif` (CI) échoue si un test n'y est pas.
- Temps simulé : `tests/horloge.js` remplace `page.clock`, qui attendait 4 ms réelles à chaque minuterie. `tests/leger.js` ne peint presque pas le canvas quand le rendu n'est pas vérifié ; le code du jeu passe partout.
- `tests.yml` n'a plus que trois jobs : `site`, `groupes` (matrice tirée du plan), `Tests` (résultat). La préparation est dans `.github/actions/preparer`.

## Durées (même machine de CI pour « avant »)
| Test | Avant | Après (local, 4 cœurs) |
|---|---|---|
| Combats du C3, 9 au total | 94 à 348 s chacun | 19 à 40 s chacun |
| Titre, deux chapitres | 195 s | 14 s |
| Annonces du C2, le plus long | 256 s | 16 s |
| Une PR qui touche `shared/`, en CI | 10 à 11 min, sans le C3 | 3 min 40 s, C3 compris (PR 457) |
