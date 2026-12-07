# Fiche C3 (modèle à remplir, rien n'est décidé)

Copier en `docs/C3-FICHE.md`, remplir avec Kevin, faire valider avant tout lot de code. Lore et textes narratifs : projet Lore.

## 1. Identité
- Titre (EN / FR) :
- Lieu, ambiance, palette (réf. charte `docs/decisions/2026-11-27-charte-graphique.md`) :
- Place dans le lore (renvoi à `docs/LORE.md`, sans le modifier) :

## 2. Boss et phases
Pour chaque boss : nom, nombre de phases, idée de la phase (une ligne), ce que le joueur apprend.
| Boss | Phase | Idée | Apprentissage |
|---|---|---|---|

## 3. Sorts, contres, rages
Par phase : sorts (nom EN/FR, rythme en secondes du Normal), contre, rage. Valeurs communes via `LB.BOSS_DIFF` ; écarts à lister dans `docs/decisions`.

## 4. Décor et planches
Planche visuelle par phase, validée avant code (éléments dans l'eau/le décor, cohérence entre phases).

## 5. Cinématiques, menu, hub
Intro, outro, menu du chapitre, cloche et couleur au hub (`HUB_CH`).

## 6. Son
Musique et bruitages (recettes `docs/SONS-C2.md`, Earshot) ; groupes de sons par phase.

## 7. Découpage en lots
Un lot = une session = une PR. Liste ordonnée, classe (doc / texte / visuel / logique / moteur) et modèle par lot.

## 8. Validation
Date, décision de Kevin, fichier `docs/decisions/<date>-c3-fiche.md`.
