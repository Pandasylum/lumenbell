# Direction VFX et animations (proposition, à valider par Kevin)

Proposée le 18 déc. 2026 après un retour externe (finition des effets et des animations à revoir ; un joueur a mis dix minutes à trouver comment lancer une partie). Rien n'est codé. Le rendu du Chapitre I fait foi (`docs/DA-REGLES.md`) ; ce fichier ne traite que du mouvement.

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
Une planche animée avant / après par lot, faite dans le vrai écran du jeu (la proposition est glissée dans la page construite, pas redessinée à côté), validée par Kevin, puis un lot de code, une PR. Planche du lot 1 : `docs/planches/hub-vfx.html`.

## Lots, dans l'ordre
| Lot | Contenu | Classe | Modèle | Tests |
|---|---|---|---|---|
| 1 | **Hub, point de départ évident** : tour I en feu, étincelle de la lanterne, tour qui répond au doigt, carte et entrée qui glissent, feu qui s'éteint à la victoire. La flamme du Colosse (`COLFX.flamme`) passe dans `shared/`. | visuel | Sonnet | `hub.js`, smoke ch1 |
| 2 | **Kit commun de mouvement** (`shared/`) : courbes d'aisance, réserve de particules sans allocation (braises, éclats, étincelles), étoile et éclats du C1 sortis du chapitre. Rien de visible. | moteur | Opus | les deux chapitres, `keys.js` |
| 3 | **Changements d'écran glissés** : hub, menu de chapitre, combat, pause, retour. Un seul fondu commun, plus de coupe sèche. | logique | Sonnet | smoke + `hub.js` |
| 4 | **Veilleur** : passage d'une pose à l'autre sans saut (blocage, esquive, tenue, coup reçu). | moteur | Opus | les deux chapitres |
| 5 | **C1, sorts et contres** : relecture aux quatre temps, planche avant / après, puis code. Sert de modèle. | visuel | Fable (planche), Sonnet (code) | smoke ch1 |
| 6 | **C2**, même grille. | visuel | idem | smoke ch2 |
| 7 | **C3**, même grille. | visuel | idem | `ch3-p1/p2/p3.js` |
| 8 | **Boss** : enchaînement des poses, un chapitre par lot, seulement là où la relecture 5 à 7 l'a montré. | visuel | Sonnet | test du chapitre |
| 9 | **HUD et retours** : barres qui glissent, dégâts, hauts faits. | visuel | Sonnet | smoke |
| 10 | **Mesure finale mobile** : coût par écran contre le C1, réglage de `LB.quality`. | logique | Sonnet | `draw-cost.js` |

## Ouvert
- Hub, tours II et suivantes : même règle (la tour souffre de l'élément de son chapitre, la victoire l'apaise). Éléments (Kevin, 18 déc.) : II l'eau, III la ronce, IV le givre, V la cendre, VI l'ombre. Feu, eau et ronce dessinés et validés ; givre sur planche, en jeu avec le C4 ; une planche par élément avant le code.
- Son du feu et de l'étincelle : lot son, à part.
