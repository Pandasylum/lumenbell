# C5 : dernier contrôle des sorts, effets, décors et animations (25 déc. 2026)

Demande de Kevin (25 déc.) : « Fait un dernier check des sorts, voir si ça rentre bien dans la DA, des effets ect.. », puis « le décors devrait aussi rentrer dans la validation des autres chapitres, le 5 aussi », « Animation ect .. ». Contrôle des trois planches de sorts, en Difficile image par image, sondage en Normal et Facile, face à `docs/DA-REGLES.md` et aux planches du C1 au C4. Aucun sort, décor, temps ou contre validé n'a changé.

## Bon, rien à changer
- Décors des trois phases : matière peinte, plans, palette froide, une seule lumière chaude, dégâts gardés.
- Gestes, réactions aux coups, rages, ultimes et passages d'une phase à l'autre.

## Corrigé (finitions, à voir par Kevin)
- Poussière et cendre en l'air : des mèches qui roulent vers le dehors, plus des boules (`nuage`, `src-c5-p1/cendre.js`). Chaque mèche garde sa forme et sa place : elle porte un numéro stable, la crête au sol ne sautille plus.
- Cendre rassemblée : une boule enroulée de filets, et des coulées déchirées au lieu de tubes (`masse`, `coulee`).
- Ultime de la phase I : les joints des dalles couvent des braises, plus de lignes orange continues (`couve`).
- Appui sur l'acier du géant : de vraies fentes, larges au choc, fines au bout, la lumière au cœur seulement (`veines`).
- Chute de cendre (phase III) : le rideau naît des planches du plafond, plus de haut coupé net (`avalanche`).

## Retouche demandée (Kevin, 25 déc., 13 h 27 UTC : « Propose lzs retouches oui »), à voir
- Rage 1 de Cendre-Argent, pendant la vague de cendre à tenir : le souvenir du vieil homme était presque caché derrière le géant. Il se penche maintenant par-dessus son épaule ; visage, lanterne et bâton sont dégagés. Temps, geste et sort inchangés.

## Reste ouvert
- Fluidité sur le Redmi : jamais mesurée, à faire au codage.
- Les cinématiques lisent la même poussière : elles la prendront à leur prochaine construction. Tout appel à `CD.nuage` sur une liste triée ou filtrée doit donner le numéro de la mèche (4e valeur) et son sens (5e).
