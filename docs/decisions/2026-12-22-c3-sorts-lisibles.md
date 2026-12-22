# C3 : sorts plus lisibles, la rose rend son épine (22 déc. 2026)

Planche validée par Kevin (22 déc., 8 h 54, « valide ») : `docs/planches/c3-sorts-lisibles.html`. Point de départ : la page difficulté et lisibilité, et ses réponses du 22 déc., 8 h 10.

## Ce qui change en jeu
- **Rose touchée** : elle éclate et lance elle-même son épine, qui vise puis frappe 0,9 s après (`roseRend`, `20-p1-logic.js` ; `dard`, `29-egares-sorts.js`). La suite du sort est jetée 0,9 s plus tard, le lanceur garde le bras levé (`pause`). Aucun lancer ne disparaît, aucun geste ne part dans le vide. Remplace l'épine de retour qui arrivait 1,35 s après.
- **Coup qui suit la rose** : à 0,9 s d'elle partout. Sentier de nuit : les deux derniers coups 0,3 s plus tard (`rage1.apres`). Forêt entière, Normal et Difficile : la fin 0,45 s plus tard.
- **Liane** : ne revient plus en Facile (`liane.retour`).

## Dessin seul (mêmes instants)
- **Bougie des rages** : la flamme éclaire le bas du visage et le devant du manteau (`chaud`, `26-villageois.js`).
- **Procession, égaré caché** : il se transforme devant la troupe, plus près (`leap.atRage`), avec une lueur de sève.
- **Racine et boule piégée** : même écorce, un ton plus claire ; poussière de terre, mottes et feuilles arrachées (`terre`, `37-chef-sorts.js`).
- **Glands** : ne sortent plus de l'écran en haut (`glands.top`) ; quelques feuilles les suivent (`RAM.sillage`).
- **Lucioles** : elles s'allument une à une sur la ramure puis s'envolent l'une derrière l'autre (`LUCV`, `vol3`, `48-p3-fx.js`).
- **Harde** : le cerf qui va bondir pâlit sous la lune.

## Refusé en route
Racine claire à sève et glands couleur miel (« ça ressort trop du jeu ») ; lucioles serrées avec un filet (« gros tas vert ») ; supprimer l'épine suivante quand la rose est touchée. Pour rendre un sort lisible : sa matière et ce qu'elle arrache, dans la palette du fond.

## Vérifié
- **Tenues du Difficile** (rage 2, dernier assaut, Brame) : simulées, inchangées. On peut appuyer jusqu'à 0,8 s après le signal, et relâcher dans le dernier quart de seconde. Brame : environ 0,6 s pour appuyer, comme en Normal.
- Test ajouté : `tests/ch3-rose.js`.
- Mesures (serveur sans carte graphique, 915 × 412 à 2x, ms par image, avant puis après, moyenne de deux passages) : rose 38,1 / 40,3 ; procession 63,9 / 65,3 ; racine 63,0 / 63,3 ; glands 63,0 / 63,0 ; lucioles 34,7 / 34,0 ; harde 29,3 / 35,0. Mémoire non mesurée. Pas mesuré sur Redmi.
