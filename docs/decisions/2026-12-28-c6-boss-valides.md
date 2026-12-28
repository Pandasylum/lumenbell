# C6 : boss repris de près, validés par Kevin

28 décembre 2026, 8 h 50 UTC, Kevin : « Oui ». Tout le lot est validé (Doyen, Roi, Dévoré, Nocthrys), **yeux et ventouses de l'Umbryn compris** : ils partent avec la PR de ce lot. Dessin seulement : aucun temps, portée ni PV changé.

Les deux points repris ensuite (cornes, racines des tentacules et barbes) sont validés le même jour à 9 h 31 UTC, Kevin : « Tout ok » :

- **Cornes du Dévoré** (« trop devant », « on dirait qu'elle est au milieu ») : une corne de chaque côté du crâne, au-dessus de la tempe ; celle du fond passe derrière la tête (`corneL`).
- **Racine des tentacules** (« on voit la coupure ») : une seule pièce, `LB.racine` (`shared/js/22-da-kit.js`). La peau d'où sort le bras se retrousse en un bourrelet net, à facettes, puis un anneau court passe à sa couleur ; un bourrelet par bras, la forme du menton ne change pas (`o.col` élargit ou resserre la base). `K6.tent` la pose tout seul ; `o.rac` donne la rampe de la peau (`peau` au menton), sans elle le bras sort de la chair de l'Umbryn. `racineU` (bras des sorts) l'appelle aussi.
- Barbe : des mèches nées à des hauteurs différentes se recouvrent et cachent la naissance ; une mèche se retire au lieu de devenir translucide. Veines de la joue : `K6.effile`, en pointe.

À éviter : un bras posé par sa coupe droite, une collerette ou un manchon flou commun à plusieurs bras, des mèches qui partent toutes de la même ligne, une mèche à demi transparente.

## Un seul dessin pour le C6 et le C7

Kevin, 28 décembre 2026 : « unicité mon gars, ça évite ce genre de soucis ». Les bras de l'Umbryn, le cœur d'une plaie, la coupe d'un os et les membres du Dévoré (chair, fer, cornes) sont dans `shared/js/33-chair.js` (`LB.chair`). Le C6 les appelle ; `tools/c7_commun.py` met le même appel dans les dessins fabriqués du C7 (`c7_kit.py`, `c7_montee.py`, `c7_films.py`) et s'arrête si la planche et la pièce ne disent plus la même chose. Image identique au pixel avant et après.

Dans la rue de l'intro du C6, une dalle hors de la vue ne se peint plus (`rue6.js`) : même image, moins de tracés.
