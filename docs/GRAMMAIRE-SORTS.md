# Grammaire des sorts

Un geste = une lecture à l'image, la même dans tous les chapitres (Kevin, 23 déc. 2026). À lire avant de dessiner ou de coder un sort. Valeurs de difficulté, annonces, rages et parfait : `docs/PRINCIPES.md`, pas recopiés ici.

## Ce que l'image dit de faire
| À l'image | Geste | Réussi |
|---|---|---|
| Ça vole droit, ça claque, ça tombe | **Taper** : un appui bref au contact | le coup s'arrête sur la garde |
| Ça entoure le Veilleur, ou un souffle éclate autour de lui, ou ça pèse sur lui | **Tenir** jusqu'à la fin | le dôme tient, le sort s'épuise |
| Ça balaie d'un bord à l'autre (rayon, vague, roue) | **Tenir** le temps que ça passe | le sort monte sur le dôme, passe par-dessus et continue |
| Ça entoure et ça se laisse absorber : un vortex se forme | **Tenir, puis relâcher** quand la boule est pleine et tremble | la boule repart |
| Un ennemi marche sur lui, une petite boule se forme (C3) | **Tenir, puis relâcher** au contact | il est repoussé |
| Ça arrive au ras du sol | **Sauter** : un appui ; mur ou grosse boule (C4 phase I), tenir puis relâcher, sans vortex | il passe par-dessus |
| Un reflet, un leurre, un souvenir | **Ne rien faire** | il s'efface |
| Ça pousse longtemps vers lui, rayon ou souffle (C6 seulement) | **Marteler**, jamais pour ce qui entoure | raté : le bouclier se brise |
| Un point faible s'ouvre (C5, C6) | **Un appui** frappe | le boss est touché |

- Le geste se devine à l'image avant de se faire, même quand il change à l'intérieur d'un sort. Un même signe ne demande jamais deux gestes.
- Le visuel dure autant que le geste : ni appui sans image, ni image sans appui.

## Entourer
Le sort tourne vraiment autour du Veilleur, en deux passes : derrière lui, plus petit et plus sombre ; devant lui, plus grand. Jamais un cercle posé à plat, jamais de modèle 3D. Orbites déjà faites : `10-orbite.js` (C4), `48-p3-fx.js` (C3).

## Balayer
Règle de Kevin (23 déc. 2026, 20 h 03) : un tenir n'arrête jamais net un sort qui balaie. Dôme levé, le sort passe par-dessus et continue sa route ; sans dôme, ou relâché avant la fin, il traverse le Veilleur et le touche.

## Vortex, toujours la même suite
1. Le sort l'entoure. 2. Je tiens. 3. Le sort est absorbé, morceau par morceau : la boule grossit avec ce qu'elle prend, jamais d'un coup. 4. Pleine, elle tremble : elle dit « relâche ». 5. Renvoyée ou non. Renvoyée comme dernier geste d'un sort, elle part dans la **tête** du boss ; les rages et les ultimes gardent leur foudre.

Un seul code (`LB.vortex`), seule la matière change : celle du sort, telle qu'elle est dessinée en jeu.

## Temps d'un tenir
- Il commence quand le sort est sur lui, sans attente, avec 0,3 s de grâce. Prise plus tard, la garde ne sert plus : le sort touche.
- Un court temps de lecture avant, ni nul ni long (0,35 s aux cloches-pièges du C2).
- Même durée en Normal et en Difficile, plus courte en Facile seulement. Garde prise dès que le sort l'entoure, il reste 0,3 s avant la fatigue du Difficile.
- Entre le coup précédent et le contact du tenir : au moins 1,4 s en Normal, 1,5 s en Difficile, le temps de recharger.
- Début de combat : 1 s de calme avant la première attaque (demandé au C4).

## Exceptions validées
| Où | Quoi | Décision |
|---|---|---|
| C4 phase I | saut chargé sans vortex : rien n'est renvoyé | `2026-12-22-saut-charge.md` |
| C4, grande taille et grand feuillet | 0,6 s d'appui dans les trois difficultés | `2026-12-23-c4-orbites.md` |
| C4 phase III | appuyer sur un souvenir rend 1 PV au boss | `2026-12-21-c4-p3-sorts.md` |
| C2 | des tenirs, aucun vortex | `2026-12-21-refonte-da.md` |

## Avant de coder un sort
Planche avant / après avec la barre des temps sous l'image (annonce, geste, contact, récupération), validée par Kevin. Temps dans les tables du chapitre. Commun : `LB.hero` (gardes, fatigue, relâcher), `LB.vortex`, `LB.drawDome`, `LB.contre`.
