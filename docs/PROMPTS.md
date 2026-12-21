# PROMPTS

## TESTS

La liste par type de changement est dans `AGENTS.md` (section Tests) : une seule copie.

## CI

Rien sur push main ni sur PR brouillon (la CI part à la mise en prêt). PR de docs seules : rien. PR non brouillon : smoke + un job pour les périmètres touchés. Lancement manuel avec raison pour tests lourds, périmètres au choix (shared, ch1, ch2, ch3, hub). Android : tag v* ou manuel. timeout-minutes sur chaque job. Budget GitHub 0 $, alerte, Usage vérifié chaque semaine.

## PROMPT CLAUDE CODE

1) Modèle et effort (le plus petit qui suffit).
2) « Classe X · modèle Y · tests Z », dossier et branche, 2 fichiers à lire au plus, « ne lis rien d'autre », pas de polling CI, plafond : « Si tu dépasses un build ou un test par résultat, arrête-toi et demande-moi. »
3) Fin : « Rapport final en 15 lignes maximum : fait / pas fait / décisions à valider. Pas de code ni de diff. Ajoute 1 à 3 lignes “ce que le joueur verra” à docs/DEVLOG-NOTES.md. »
