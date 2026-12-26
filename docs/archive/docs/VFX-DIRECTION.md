# Direction VFX et animations

Remplacée le 26 décembre 2026 par `docs/DA-REGLES.md` (une seule page). Gardée pour l'histoire.

Écrite le 18 déc. 2026. Lots 1 à 9 faits et fusionnés (18 et 19 déc.) ; reste la mesure sur téléphone, reprise par la refonte graphique, dont la méthode prime (`docs/decisions/2026-12-21-refonte-da.md`). Ce fichier ne traite que du mouvement ; rendu : `docs/DA-REGLES.md`.

## Les huit règles
1. **Tout glisse.** Rien n'apparaît ni ne disparaît en une image : entrée et sortie avec une courbe d'aisance, 0,12 s au moins. Vaut pour les sorts, les cartes, les menus, les changements d'écran.
2. **Quatre temps par effet** : annonce, trajet, impact, retombée. Ce qui tombe reste (braise au sol, fumée, éclat), un effet ne s'efface pas d'un coup.
3. **Formes découpées du C1** : aplats de trois ou quatre tons avec un cœur clair, sans flou. Lueur = petit sprite. Ambre = Veilleur, teinte du chapitre = menace.
4. **Le dessin répond au geste dans l'image qui suit**, à l'heure réelle du geste (déjà dans `PRINCIPES.md`, étendu aux menus et au hub).
5. **Un seul point d'attention à la fois.** Ce qui doit être touché ou lu est la seule chose chaude et la seule qui bouge fort ; le reste se calme.
6. **Montrer, pas écrire.** Un besoin d'explication se règle par un geste montré dans la scène (le Veilleur le fait), jamais par un mot ni par un repère posé sur lui.
7. **Valeurs de jeu intactes.** Durées des effets dans des tables ; aucun timing de combat touché par un lot visuel.
8. **Mobile d'abord.** Aucun canvas ni tableau créé pendant une image, particules plafonnées et recyclées, fixe en calques, moins de 3 Mpx recopiés par image, mouvement au temps réel (120 Hz comme 60), mouvement réduit respecté. Chaque lot donne son coût avant / après (`tests/draw-cost.js`).

## Méthode
Une planche animée avant / après par lot, faite dans le vrai écran du jeu (la proposition est glissée dans la page construite, pas redessinée à côté), validée par Kevin, puis un lot de code, une PR. Planche du lot 1 : `docs/archive/planches/hub-vfx.html`.

## Ouvert
- Hub, tours II et suivantes : même règle (la tour souffre de l'élément de son chapitre, la victoire l'apaise). Éléments (Kevin, 18 déc.) : II l'eau, III la ronce, IV le givre, V la cendre, VI l'ombre. Feu, eau et ronce dessinés et validés ; givre sur planche, en jeu avec le C4 ; une planche par élément avant le code.
