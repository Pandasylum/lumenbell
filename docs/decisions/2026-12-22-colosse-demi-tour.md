# Demi-tour en volume du Colosse, C1 phase III (22 déc. 2026)

Validé par Kevin sur la planche `docs/planches/c1-colosse-demi-tour.html` (22 déc., 8 h 25). Sources de la planche : `docs/planches/src-colosse-demi-tour/`.

## Ce qui est retenu
- Relevé du jeu (hub, C1 à C3, cinématiques) : le Colosse était le seul boss à se retourner à plat, comme une carte, au coup de queue de rage. Les petits corbeaux du décor sont laissés.
- 2.5D dessinée, jamais de modèle 3D : il passe face à nous. La tête mène, puis le buste, le bassin, les pieds un à un ; la queue claque en dernier.
- Les coups touchent aux mêmes instants : jeu inchangé.
- L'enclume et la corne brisées, le marteau et la boule restent du même côté de son corps (avant, ils changeaient de côté).

## Code
- `26-boss-body.js` : `TE` (vues, finesse), `cuireTour` (cinq étapes de cuisson), `tourCore` (dessin). La vue de dos, inutilisée, est retirée.
- `46-p3-boss.js` : `Q3D` (durées), `col3Tour`, `col3TourQ` (queue), `col3TourFin` (attaque interrompue : il revient de là où il est). `COL3_WARM` cuit une vue par image à l'entrée de la phase.
- `48-p3-render.js` : plus de miroir ni d'écrasement ; les ailes traînent derrière le buste.

## Mesures (serveur sans carte graphique, 915 x 412 à 1,6)
| | Avant | Après |
|---|---|---|
| Image pendant le demi-tour (version de la planche) | 47,2 ms | 51,9 ms |
| Image pendant les coups (version de la planche) | 55,4 ms | 49,5 ms |
| Calques de la phase III (version finale) | 44,2 Mo | 47,4 Mo |

Pas mesuré sur Redmi.
