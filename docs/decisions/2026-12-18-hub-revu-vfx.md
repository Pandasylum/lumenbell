# Hub revu : point de départ évident, tours, rempart, habit du Veilleur (18 déc. 2026)

Validé par Kevin sur la planche `docs/archive/planches/hub-vfx.html` (le vrai hub, proposition glissée dedans ; boutons Avant / Après et Habit). Rien n'est encore codé dans le jeu.

## Validé
- **Tour à jouer = tour qui souffre** de l'élément de son chapitre ; la victoire l'apaise. C1 : le feu (flammes découpées du Colosse, fumée mate, braises). Chapitres II et suivants : élément à fixer par le projet Lore, pulsation actuelle en attendant.
- **Feu en trois plans** : grandes flammes derrière le toit (cachées par la silhouette), feu dans la baie derrière la cloche, petites langues sur la galerie et le bord du toit. Lueurs : tailles actuelles du hub, aucun grand halo.
- **Geste guidé** : une étincelle (point + petit halo, couleur lanterne) part de la lanterne vers la tour après 3 s sans geste, trois fois (3, 8, 13 s), puis se tait. Cloche douce à chacune des trois arrivées (changement de Kevin le 18 déc., après la planche : la planche ne sonnait que la première). Le hub reste calme ensuite (haut fait Veille : 3 min).
- **Tout glisse** : la tour répond au doigt, la carte sort de la tour (0,22 s), l'entrée avance vers la tour pendant la seconde existante, le fil s'allume de proche en proche et la tour suivante sonne à son arrivée. Aucune durée de jeu changée.
- **Tours redessinées** (même idée : six clochers en ellipse, fût effilé, galerie, baie de la cloche, toit en pointe, rocher) : assises de pierre, touches au pinceau clippées, liseré côté lune.
- **Rempart** : chemin de ronde en dalles dont on voit le dessus, le Veilleur posé dessus avec son ombre, parapet ébréché derrière lui.
- **Habit du Veilleur, corps seul** : mantelet festonné à ourlet de laiton, fermail au col, tabard plus long et bordé, ourlet au bas de la robe, bleu plus profond.
- **Décor vivant** (validé le soir même, bouton « Décor vivant » de la planche) : brume qui dérive sur trois plans dont un devant le pied des tours, nuages mats devant la lune, vol d'oiseaux au loin de temps en temps, fanion au vent sur chaque tour (couleur du chapitre si elle est ouverte), étoiles qui scintillent, liseré de lune sur les crêtes et touches très discrètes dans les masses (trop marquées, elles font de la pluie). Images recopiées seulement ; coût mobile à mesurer dans le lot.

## Refusé
- Toute retouche de la tête du Veilleur (deux essais refusés : volume à l'arrière « champignon », pointe vers l'avant). La capuche-heaume ronde et la visière en T restent telles quelles.
- Étincelle et cloche répétées sans fin (insupportable pendant la Veille).

## Suite
- Lot hub (visuel) : `site/src/js/10-hub.js`, flamme du Colosse sortie vers `shared/`. Sources de la planche : dossier projet `planches/src-hub-vfx/` (`vfx.js`, tables `VFX_T`).
- Lot habit (moteur, héros) : `shared/js/20-watcher.js` (tracés `B9`, palette `PAL.n` ; valeurs dans `skin.js` de la planche), à vérifier dans toutes les poses et les trois chapitres.
- Direction et ordre des lots : `docs/VFX-DIRECTION.md`, encore à valider.

## Éléments des tours II, III, IV (validé par Kevin, 18 déc. 21 h 39, « ok »)
Éléments donnés par Kevin le 18 déc. (déjà fixés dans le lore) : C1 feu, C2 eau, C3 ronce, C4 givre, C5 cendre, C6 ombre. Planche : `docs/planches/hub-elements.html` (sources `docs/planches/src-hub-elements/`).
- II eau : l'eau sort de la baie de la cloche, dévale le fût, déborde de la galerie en filets effilés (pas de chutes latérales pleines : effet « cage néon »), écume au pied.
- III ronce : deux tiges épineuses en hélice jusqu'au toit, racines au pied, feuilles qui tombent.
- IV givre : cristaux derrière le toit, stalactites, cloche prise dans la glace, neige. Sur la planche seule ; à brancher à l'arrivée du C4.
- Même grammaire que le feu : trois plans, intensité qui enfle, réponse au doigt, retombée en 1,6 s à la victoire.
- En jeu (lot hub) : eau et ronce codées dans `site/src/js/10-hub.js` (table `EL_T`).
