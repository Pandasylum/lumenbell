# C7, phase II : le combat contre le Premier

Planche : `docs/planches/c7-p2-premier.html`. Construire : `python3 build.py [sortie]`. Aucun code du jeu n'est modifié.
Les dessins viennent de `src-c7-premier/` et `src-c7-communs/`, lus sans être recopiés ; `retouches.py` y ajoute, à la construction seulement, les blessures, la pose libre de l'esprit blanc et le décor peint une fois. À reporter dans les dessins communs au codage.

| Fichier | Contenu |
|---|---|
| `kit2.js` | lumière et ombre, éclats, pierres, sol abîmé (`sol`), blessures (`US`), corps du Premier (`corps`, `premier`), Veilleur et ses gestes (`veilleur`), défenses |
| `manteau.js` | sa marche et ce qui pend : pieds posés en profondeur (`pied`), bassin porté par les jambes, manteau, chaîne et lanterne simulés une fois au chargement puis relus (`peint`, `ombre`) |
| `entree.js` | levée du trône, marche, arrêt au sceau, arrivée : temps dans `T_`, dessin `EA.peint(c,t,a)` |
| `sorts.js` | chaîne, éclats, rayon, cloche de lumière, leur contre et leur raté ; `pareC` : il pare (Difficile) ; pauses `PAUSE`, `PAUSEF` |
| `rages.js` | esprit blanc au combat, `rage('r1','r2','ult')`, nos trois contres (`NE`) |
| `scenes.js` | `suite([...sorts],mode,{us,contre})` : un sort ou un combo ; entrée, blessures, défaite, passage vers la III ; `PLANS` : les boutons |
| `page.html` | page, barre des timings, musique et voix |

Tout dépend du temps donné, sans mémoire : on peut s'arrêter, revenir, ralentir. Les pieds sont des places au sol (`av`, `ar` : `[place,[départ,pose,place,levée],...]`) ; une botte posée ne glisse pas, le corps suit les pieds.

Noirceur de l'esprit blanc (`noir`) : rage 1 de .12 à .54, rage 2 de .34 à .74, ultime jusqu'à 1 (seul le visage reste blanc). Elle repart de ce que notre contre a laissé (`RE`).
Blessures (`us`) : 1 la manche, 2 la cape ; `vo` : dos ployé. En Facile et Normal, pas de rage 2 : la cape s'ouvre à l'ultime.
26 déc. 2026 : le sommet refait en temple est REFUSÉ par Kevin (« ma salle parfait ç changé ») ; la salle est celle de `src-c7-premier/salle.js`, inchangée. Levée, marche et arrivée redessinées : le dos plie (`ec`, `dos()` dans retouches.py), pas de procession. Chaîne repeinte partout (`filP`, fer sombre sans double contour).
Il longe le sceau par derrière sans y poser le pied (`CH`). `EA.garde(P,pas,len)` : le nouveau corps debout à sa place de combat, déjà employé par « Il nous éprouve », à reprendre pour les sorts.
26 déc., 2e retour (perspective, effets, chaîne, démarche, poteaux) :
- Chaîne : une seule, du poing au collier (`o.fil`, `F.mou` : son mou ; tendue après `AC`). Dos peint sous le bras, devant le manteau ; plus de bout libre ni de lueur dans ce corps.
- Pas : `allure(t)` donne ploie, monte, tw, rl ; `AC` la chaîne l'arrête, `TI` il tire.
- Trajet `CH` : une seule diagonale vers nous. Ombre couchée vers nous (`ombre`), traîne en éventail (`traine`).
- Poteaux : `SL.voyage(v)` pendant un voyage de caméra, chaque plan glisse selon sa distance (`plans`, `glisse`), zéro en combat. `piles` : mur plein entre deux baies, derrière chaque colonne (on voyait le ciel au travers). Rien d'autre ne change dans la salle.
26 déc., 3e retour : la chaîne sautait au repos (maillons coincés sur l'arête des marches) ; `pente` lisse l'estrade pour elle, vitesse bornée. Tabard simulé (`tabard`, `MA.pan`) : chaque lisière a une longueur fixe, tend jusqu'à son genou, puis pend ; mesuré de 0 à 34 s, elle ne change jamais. Emblèmes du tabard et des drapeaux : `K6.tisse`, chaque point pris dans l'étoffe.
Musique : phase II validée (note c7-musique). Voix : `src-c7-voix/premier-1-approche.mp3`.
Deux cadres : téléphone et PC en 16:9 (`VUE.pc`, boutons dans la page). Sur PC, la caméra va chercher le Premier sur son trône (`vise`, `sur`) à l'entrée et à la défaite ; le trône et le cadre du téléphone ne bougent pas.
Ultime : la lanterne de notre esprit frappe l'esprit blanc en pleine poitrine (la fiche proposait un choc front contre front).

## Sa hallebarde (26 déc. 2026, arme choisie par Kevin)
`armes.js` (`ARM`). Il la prend en se levant, plantée dans la marche ; la fente reste. La lanterne pend à l'anneau de sa ceinture et garde son pouls. Il s'appuie dessus un pas sur deux, le talon posé ne glisse pas. L'épée et la masse, dessinées d'abord, rappelaient trop le Désenchaîné (C5).

Au combat : un sort qui a des `clesH` se joue avec le nouveau corps (`EA.combat`) et la hallebarde ; champs de pose `an`, `ap`, `gl`, `dm`, `p2`, `tw` (B0, dans kit2.js). Les temps, les pas et les gestes du joueur ne changent pas. Tout y est passé : sorts, contres, parade, combos, rages, ultime, blessures, défaite, passage à la phase III.
Usages : talon sur la dalle (cloche), taille (éclats, défaite), pointe tendue (rayon, parade), appui (chaîne, rages, genou à terre).
Son bras lointain passe derrière son flanc, seule la main revient devant (Kevin, 26 déc. : le coude « lui rentre dans le flan ») ; à deux mains, la hampe passe devant lui (`DV`, retouches.py).
Esprit blanc : la même hallebarde, première rage (`ARM.esprit` ; `la` : où regarde la pointe) ; il frappe ensuite des poings, comme avant.
Cape ouverte : trois lés manquent dans l'étoffe simulée (`DI`, `DJ`, `reste`, manteau.js), les deux pans vivent chacun de leur côté.

## Taille et nouveaux sorts (Kevin, 26 déc. 2026)
Taille : « entre le haut et le bas qui pivote mal ». Le bassin prend 42 % de l'inclinaison, un peu avant le buste ; le dos courbe le reste (`taille`, manteau.js, aussi pour l'esprit blanc) ; les tassettes suivent les cuisses.

Sorts : « bien plus stylé et adapter au premier », « sentir sa puissance », « avec 2 actions par sort au moins ». À JUGER, un seul refait :
- **La cloche de lumière** (`clocheS`, temps dans `CL_`) : il plante la hallebarde, les vraies dalles se soulèvent en vague (`dalles`) : sauter. Il brandit, la grande cloche branle (`ba`), quatre bandeaux en tombent et forment une cloche de lumière autour du dôme (`anneaux`) : tenir, relâcher quand la boule est pleine.
- Raté : les deux gestes sont manqués (`rate.avant`, `F.mals`), la vague nous renverse, puis le dôme se brise. `sec` : secousses propres au sort.

Proposés, pas dessinés :
- La chaîne : il la fauche au ras du sol (sauter), puis la ramène d'un coup de reins avec un pan de balustrade au bout (bloquer).
- Les éclats : il brise sa propre lumière sur le fer, trois éclats partent, chacun avec la silhouette d'un Veilleur d'avant (bloquer trois fois), puis ils se rallument derrière nous et reviennent vers lui en nous traversant (tenir, relâcher).
- Le rayon : il ouvre la lanterne à sa ceinture, le rayon passe sur le dôme (tenir, relâcher), puis il fauche le sol de la hallebarde (sauter).
