# Trois fonds, intro et outro du C3 (22 déc. 2026)

Validé par Kevin sur la planche `docs/planches/c3-fonds-cines.html` (« valide »). Référence des décors : la phase I du C1 refaite.

## Ce qui est retenu
- Le ton s'assombrit à chaque phase et reste lisible : I nuit claire, II vert bronze, III la plus sombre, bleu froid, brume claire derrière le boss seulement. L'aube revient dans l'outro.
- Voile des rages allégé d'autant (table `RV`, `27-rages.js`) : un fond plus sombre demande moins de voile.
- Intro et outro : mêmes plans, textes, durées, musiques et caméras, dessins neufs. Seul écart : à l'intro 2, les villageois sont déjà sur le chemin à l'ouverture.
- En ciné, le Veilleur a le même appui et la même taille qu'en combat, jamais posé au bord du fond. Sur téléphone, le cadre remonte pour que la légende ne touche pas ses pieds.
- Une tour repose sur un replat plus large que son socle.

## Code
- `13-decor.js` (DV, réécrit), `14-villageois.js` (nouveau : villageois et Sonneur du décor et des cinés ; ceux du combat restent dans `26-fx.js`), `80-cine.js` (dessins, durées dans `CT`), `12-da.js` et `60-da-scenes.js` réduits. Rien dans `shared/`.
- Pendant une cinématique, la boucle ne dessine plus l'arène cachée dessous. Sans cela, décor du combat et décor du film, à deux échelles, refaisaient leurs calques à chaque image (outro 3 sur ordinateur : 426 ms).
- Corrigés au passage : trait vertical au bord gauche pendant le rugissement d'une rage (vignette fixe à l'écran) ; étincelle de la clochette mal placée à l'outro 1.
- `tests/mem-roundtrip.js` : passe le film en cours avant de contrôler l'arène, puisqu'elle n'est plus dessinée sous un film.
- `tests/da-baseline.json` : plafonds du C3 déplacés avec les dessins (`13-decor` 2, `80-cine` 1 au lieu de 5, `60-da-scenes` retiré), total du chapitre 27 → 24.

## Mesures (serveur sans carte graphique, scène entière, avant → après)
| | Téléphone 915 x 412 | Ordinateur 1280 x 800 | Calques téléphone | Calques ordinateur |
|---|---|---|---|---|
| Phase I | 41 → 29 ms | 29 → 25 ms | 27 → 16 Mo | 44 → 13 Mo |
| Phase II | 55 → 50 ms | 37 → 36 ms | 31 → 21 Mo | 48 → 17 Mo |
| Phase III | 45 → 30 ms | 32 → 30 ms | 52 → 35 Mo | 67 → 31 Mo |
| Outro 2 | 58 → 28 ms | 60 → 24 ms | 27 → 30 Mo | 62 → 24 Mo |

Moins bien qu'avant : la première image d'une phase ou de l'outro, où les calques se peignent, prend 250 à 330 ms au lieu de 80 à 140 (téléphone simulé). Le calque du bois en fait le tiers. Pas mesuré sur Redmi, à juger sur APK.

## Reste
- Le menu du C3 garde sa teinte plus verte : à accorder plus tard.
