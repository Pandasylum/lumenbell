# Demi-tour dessiné du Veilleur au hub (22 déc. 2026)

Validé par Kevin sur la planche `docs/planches/veilleur-demi-tour.html` (« parfait », 22 déc. 7 h 40). Sources : `docs/planches/src-veilleur-demi-tour/`. Termine le point laissé ouvert par `2026-12-21-hub-menus.md`.

## Ce qui est retenu
- Vrai volume en 2.5D dessinée, jamais de modèle 3D : chaque pièce a un dessin de trois quarts et un dessin de face, avec leurs poses intermédiaires.
- La tête part d'abord, le bâton passe devant lui dans la même main, le buste et le bassin suivent, les bottes se replacent une à une, la cape passe derrière lui et retombe.
- La lumière au sol, le halo et le départ de l'étincelle suivent la lanterne.
- Durée 0,94 s ; un demi-tour peut être repris en route. Hors du demi-tour, le dessin du Veilleur ne change pas. Mouvement réduit : changement de côté immédiat, comme avant.

## Code
- `shared/js/20-watcher.js` : `LB.WATCHER_TOUR_T` (durées), `LB.watcherTour(face)` (état : `va`, `at`, `p`), `LB.drawWatcherTour` (dessin). Commun : à réutiliser pour tout autre demi-tour du Veilleur.
- Les deux tracés d'une pièce ont les mêmes commandes dans le même ordre, sinon une erreur est levée.
- `site/src/js/09-hub-scene.js` et `10-hub.js` : le Veilleur, sa lumière et l'étincelle seulement.

## Mesures (serveur sans carte graphique, 915 x 412 à 1,6, médiane)
| | Avant | Après, au repos | Pendant le demi-tour |
|---|---|---|---|
| Image du hub | 7,0 ms | 7,0 ms | 7,6 ms |
| Calques | 14,0 Mo | 14,0 Mo | 14,0 Mo |

Pas mesuré sur Redmi.
