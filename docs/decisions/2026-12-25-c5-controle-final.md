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

## Second contrôle : déplacements et volume (25 déc., après-midi), à voir
Critères rappelés par Kevin (14 h 02 et 14 h 03 UTC, sur le dragon du C6) : direction et perspective d'un déplacement, « le décors aussi doit sentir son volume ». Rages, ultimes, relais, entrées, fins et principaux sorts suivis en 32 images chacun, en Difficile.
- Fin de la phase II : le géant montait l'escalier sans s'élever (`marche`, `src-c5-p2/geant.js` : la hauteur ne pouvait pas devenir négative). Il monte marche par marche, d'une poussée continue. Au noir final, les pas, les débris et l'avant-plan s'éteignent avec le mur.
- Rage 2 à deux (phase III) : la main du géant dépassait le vieil homme avant de le lancer. La paume reste sous ses pieds jusqu'au lâcher. Trajet et temps du vieil homme inchangés.
- Sorts simples, 32 images chacun : la queue de la vague de cendre (I) était coupée droit, elle s'amincit jusqu'au sol ; avant de se planter, la lame de Cendre-Argent (III) passait sous le plancher, il la lève plus haut (`GL.dalle`). Temps inchangés.
- Volume : pendant un contre, un appui ou un blocage, la lumière du coup allume les arêtes des murs, des arches et des meubles tournées vers elle (`relief5`, `src-c5-p1/contres.js`). Le décor au repos n'a pas changé.
- Décors au repos : épaisseur, faces éclairées et faces à l'ombre présentes dans les trois phases. Rien changé.

## Toit neuf et verrière brisée (phase III), choisis par Kevin
Kevin, 14 h 14 UTC : « Le toit de la chambre C5 est pas dans ma DA je trouve, et une rage ou un ultime qui brise la verrière au dessus et illumine la salle ? » Réponse sur carte, 14 h 28 UTC : « Toit neuf + verrière brisée ».
- Toit : charpente et verrière redessinées, avec leur épaisseur (`TOIT`, `src-c5-decors/d3.js`).
- Ultime final : la lumière remonte et brise la verrière ; le jour tombe sur l'ami et reste jusqu'à la fin (`src-c5-p3/verriere3.js`).
- Règle (Kevin, 14 h 30 UTC : « si pas de vitre, doit pas y avoir de marque ») : une marque s'arrête où s'arrête la pierre ou le verre. Entaille de la grande lame taillée dans le mur, coupée au bord des baies et du trumeau percé (`tailleMur`, `BAIES5`).

## Relecture par un regard neuf, corrigée (à voir)
- Partout : plus d'étoile de fentes posée sur l'acier ; la vague naît basse et se dresse en roulant ; la braise dort au fond des fentes (`D5.chaleur`), plus de bandes orange.
- Phase I : chaîne accrochée à la crosse, derrière le Veilleur ; bracelet arrêté par la garde ; géant plein à la fin, son bras sort de la cendre ; voûte épaisse au bord du trou ; coulées de la cendre rassemblée en mèches ; suie et éclats du mur après l'ultime.
- Phase II : balustrade lancée de haut, bras qui suivent ; bloc de marches lourd, qui culbute au sol avec son ombre ; coulée arrondie au pied de l'escalier, blocs pris dedans ; retournement du géant moins brusque.
- Phase III : chute du vieil homme en deux temps ; souvenir qui ne monte plus à la verrière ; voile blanc qui couvre tout ; paume sous le vieil homme avant le lancer ; étagère cassée qui tient à ses consoles.
- Phase II, ultime et fin (Kevin : le vieil homme disparaît, réapparaît, se téléporte derrière la main) : il reste visible du début à la fin, devant le corps du géant et derrière son seul avant-bras ; la main se pose sur son épaule ; le noir final couvre tout.
- Seconde lecture : mur propre derrière l'étagère cassée ; coin de la sablière mordu au lieu d'une planche noire ; le jour passe derrière le fer de la verrière ; la paume lance vraiment le vieil homme ; plus de blocs suspendus au trou de la voûte (I).
- Laissé tel quel : la boule de « Cendre à deux » (vortex validé), la forme de la crosse.

## Reste ouvert
- Fluidité sur le Redmi : jamais mesurée, à faire au codage.
- Les cinématiques lisent la même poussière : elles la prendront à leur prochaine construction. Tout appel à `CD.nuage` sur une liste triée ou filtrée doit donner le numéro de la mèche (4e valeur) et son sens (5e).
