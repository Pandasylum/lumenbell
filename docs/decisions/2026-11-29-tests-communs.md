# 2026-11-29 · Suite de tests commune aux deux chapitres et CI en jobs parallèles

Branche `engine/tests-fin`. Aucun changement du jeu.

## Suite commune
Un seul fichier de test par sujet, les deux chapitres derrière un argument :
- `smoke.js ch1|ch2|all` (PR #186, absorbe `ch2-smoke.js`) ;
- `input.js ch1|ch2` (PR #185) ;
- `announce.js --shared|--ch2` (absorbe `ch2-announce.js`) ;
- `title.js [ch1|ch2]` (sans argument : les deux chapitres). `ch2-title.js` est supprimé depuis le commit `0d904ba` : la CI lance `title.js` directement, même couverture, même périmètre ; aucune vérification propre n'était à déplacer.

## CI en jobs parallèles (`tests.yml`)
Le Chapitre II est découpé en trois jobs indépendants, tous du périmètre `ch2`, chacun avec son `timeout-minutes` :
- `tests-ch2-1` (15 min) : `ch2-texts`, `smoke ch2`, `trial ch2` (+ `keys` si `shared` n'est pas demandé) ;
- `tests-ch2-2` (30 min) : `input ch2`, `ch2-retouches3`, `announce --ch2` (+ `ch2-bot` en lancement manuel seulement) ;
- `tests-ch2-3` (20 min, nouveau) : `title.js`, une seule fois, pour les deux chapitres.
Aucune vérification perdue ni lancée deux fois ; une seule commande de test par étape. Le job final « Tests » attend aussi `tests-ch2-3`. Bots inchangés.

## À valider
- `title.js` et `announce --ch2` sont chacun dans un job à part ; `input ch2` et `ch2-retouches3` restent avec `announce` (pas de quatrième job).
- Le titre du Chapitre I tourne dans le périmètre `ch2` (comme avant), pas dans `shared`.
