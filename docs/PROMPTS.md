# PROMPTS

## TESTS

doc, visuel → aucun test, vérif à l'œil. Texte, lore → `node tests/texts.js chN` (+ `--write`), et announce. Logique → smoke + test ciblé. shared/ → les deux chapitres + keys et audio. visual-shots.js, bot.js, ch2-bot.js, trial-* : seulement si le changement touche ce qu'ils vérifient, raison nommée ; plus d'un test lourd = accord de Kevin avec coût estimé. Échec : lire toute la sortie, relancer ce seul test ; keys.js intermittent : une relance, signaler. Une seule vérification par résultat. Source d'un chapitre modifiée : régénérer les builds (build_chapter.py, build_site.py), même sans test.

## CI

Rien sur push main. PR non brouillon : smoke + un job pour les périmètres touchés. Lancement manuel avec raison pour tests lourds, périmètres shared/ch2/hub. Android : tag v* ou manuel. timeout-minutes sur chaque job. Budget GitHub 0 $, alerte, Usage vérifié chaque semaine.

## PROMPT CLAUDE CODE

1) Modèle et effort (le plus petit qui suffit).
2) « Classe X · modèle Y · tests Z », dossier et branche, 2 fichiers à lire au plus, « ne lis rien d'autre », pas de polling CI, plafond : « Si tu dépasses un build ou un test par résultat, arrête-toi et demande-moi. »
3) Si visible : finir par l'aperçu.
4) Fin : « Rapport final en 15 lignes maximum : fait / pas fait / décisions à valider. Pas de code ni de diff. Ajoute 1 à 3 lignes “ce que le joueur verra” à docs/DEVLOG-NOTES.md. »
