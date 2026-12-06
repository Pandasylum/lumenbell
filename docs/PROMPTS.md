# PROMPTS – tests, CI et gabarit de prompt

Source : règles 10 et 19 de `CLAUDE.md`. Ce fichier ne se lit que si le prompt le demande.

## TESTS

- `smoke` sur chaque PR non brouillon.
- Documentation, texte, visuel : ne rien lancer en local (la CI tient lieu de test).
- Logique d'un chapitre : `smoke` + le test ciblé.
- `shared/` : les deux chapitres + `keys` et `audio`.
- Avant un tag `v*` ou un envoi itch.io : lancement manuel de la CI « Tests » (`shared ch2 hub`) sur `main`.
- Jamais par défaut : `visual-shots.js`, bots (`ch1-bot.js`, `ch2-bot.js`), `trial-*`.
- Lire TOUTE la sortie (`errs []` attendu) ; relancer UNIQUEMENT le test en échec.
- Après un changement de source du Chapitre II : `python3 build/build_site.py`, puis commiter `site/`.
- Chaîne FR avec apostrophe : guillemets doubles (sinon le jeu casse).

## CI

- `tests.yml` : sur PR non brouillon (ouverte, rouverte, mise à jour, passage en prêt), `smoke` tourne toujours ; le job `changes` calcule les périmètres.
- `shared/`, `build/`, `tests/`, `tests.yml` → `shared ch2 hub` ; `chapters/ch2-silent-bells/` → `ch2` ; `site/` → `hub` ; Chapitre I seul → `smoke` seul.
- Une PR en brouillon, ou qui ne change que des `.md` listés dans `paths-ignore`, ne lance rien. Pas de `push` déclencheur sur `main`.
- Manuels : « Tests » (`workflow_dispatch`, entrée `scopes`, défaut `shared ch2 hub`), option `bot`, `visual-shots`, `trial-*`.
- Android : tag `v*` ou lancement manuel uniquement.
- Chaque job a un `timeout-minutes`. Ne jamais surveiller la CI ni faire de polling : terminer après le push.

## PROMPT CLAUDE CODE

```
Classe <doc | ch1 | ch2 | engine | menu> · modèle <…>, effort <…> · <tests : aucun | smoke | smoke + ciblé>.
Dépôt Pandasylum/lumenbell, branche <préfixe/sujet> depuis main.
Lis seulement : <fichiers nommés>.
1. <tâche>
2. <tâche>
PR <brouillon | non brouillon>, sans merge et sans attendre la CI.
Si tu dépasses un build ou un test par résultat, arrête-toi et demande-moi.
Rapport final en 15 lignes maximum : fait / pas fait / décisions à valider. Pas de code ni de diff.
```
