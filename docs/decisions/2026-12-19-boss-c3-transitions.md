# Entrées, sorties et transitions des boss du C3

Validé par Kevin le 19 déc. 2026 sur `docs/planches/c3-boss-transitions.html` (version 4, « Ok, je valide »). Demande : des entrées, sorties et transitions naturelles et fluides.

## Règles
- La forme nouvelle naît de ce qui est déjà à l'écran : jamais un fondu entre deux dessins.
- Un seul mouvement long et glissé, départ et arrivée en douceur.
- Rien ne se joue caché sous un éclair ni dans une coupe de caméra.

## Ce qui change
- P1, entrée et renforts : le villageois se transforme à vue en égaré (la robe se déchire, la capuche glisse, les bras s'allongent, griffes, écorce, racines du dos). Intro 10 s vers 11,6 s ; renforts à durée égale (1,3 s). Caméra glissée.
- P1, chute : le Veilleur charge son dôme, l'onde de choc les couche à son passage. Plus de foudre ni de délai. La caméra glisse vers la chute et revient.
- P2, entrée : les égarés sont hissés l'un après l'autre (fusion 0,6 s plus longue, intro 13,3 s vers 13,9 s). La masse est ombrée comme une seule boule (ombre côté fond et sol, plan clair côté lune, ombre portée des ronces).
- P2, chute : la masse s'ouvre en 2 s au lieu de 0,9 s, les deux moitiés restent en tas (plus d'écrasement à plat), le chef glisse à genoux plus lentement.
- P3, réveil : la souche sort de terre d'un seul mouvement (3,4 s au lieu de 2,4 s ; intro 14,6 s vers 15,4 s).
- P3, souche vers cerf : la ramure rentre dans la souche, le cerf force la fente et se hisse dehors, les moitiés s'écartent sans fondu (0,7 s de plus).
- P3, fin : le cerf reste couché derrière la carte de fin (il se relevait après 21 s : bogue).

## Refusé (ne pas refaire)
- Écorce qui monte des pieds à la tête par un trait de coupe : « on dirait pas qu'ils se transforment ».
- Cocon de racines qui cache la transformation.
- Foudre dans la chute de la P1.

## Code
`49-transitions.js` (kit `TRZ`), `FIN.egare` piloté par `o.mo` (`25-boss-fin.js`), accroches dans `28-p1-render.js`, `38-p2-render.js`, `48-p3-fx.js`, `20-p1-logic.js` ; temps dans `06-tables.js` ; sons recalés dans `84-sfx.js`.
La masse de la P2 est isolée puis ombrée à chaque image (deux copies de la toile) : à cuire en calque si l'APK rame.
