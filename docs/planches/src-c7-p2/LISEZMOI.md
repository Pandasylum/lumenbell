# C7, phase II : le combat contre le Premier

Planche : `docs/planches/c7-p2-premier.html`. Construire : `python3 build.py [sortie]`. Aucun code du jeu n'est modifié.
Les dessins viennent de `src-c7-premier/` et `src-c7-communs/`, lus sans être recopiés ; `retouches.py` y ajoute, à la construction seulement, les blessures, la pose libre de l'esprit blanc et le décor peint une fois. À reporter dans les dessins communs au codage.

| Fichier | Contenu |
|---|---|
| `kit2.js` | lumière et ombre, éclats, pierres, sol abîmé (`sol`), blessures (`US`), corps du Premier (`corps`, `premier`), Veilleur et ses gestes (`veilleur`), défenses |
| `temple.js` | matières et outils du temple, copie de ceux de la phase I (colonnes, arcs, rosaces, or) |
| `salle-temple.js` | le sommet repris en temple ; `SL.accoudoir(c)` repasse l'accoudoir devant lui |
| `manteau.js` | sa marche et ce qui pend : pieds posés en profondeur (`pied`), bassin porté par les jambes, manteau, chaîne et lanterne simulés une fois au chargement puis relus (`peint`, `ombre`) |
| `entree.js` | levée du trône, marche, arrêt au sceau, arrivée : temps dans `T_`, dessin `EA.peint(c,t,a)` |
| `sorts.js` | chaîne, éclats, rayon, cloche de lumière, leur contre et leur raté ; `pareC` : il pare (Difficile) ; pauses `PAUSE`, `PAUSEF` |
| `rages.js` | esprit blanc au combat, `rage('r1','r2','ult')`, nos trois contres (`NE`) |
| `scenes.js` | `suite([...sorts],mode,{us,contre})` : un sort ou un combo ; entrée, blessures, défaite, passage vers la III ; `PLANS` : les boutons |
| `page.html` | page, barre des timings, musique et voix |

Tout dépend du temps donné, sans mémoire : on peut s'arrêter, revenir, ralentir. Les pieds sont des places au sol (`av`, `ar` : `[place,[départ,pose,place,levée],...]`) ; une botte posée ne glisse pas, le corps suit les pieds.

Noirceur de l'esprit blanc (`noir`) : rage 1 de .12 à .54, rage 2 de .34 à .74, ultime jusqu'à 1 (seul le visage reste blanc). Elle repart de ce que notre contre a laissé (`RE`).
Blessures (`us`) : 1 la manche, 2 la cape ; `vo` : dos ployé. En Facile et Normal, pas de rage 2 : la cape s'ouvre à l'ultime.
26 déc. 2026 : levée, marche, arrivée et sommet refaits après le refus de Kevin. Les sorts, rages et ultime gardent l'ancien manteau, à reprendre ensuite avec `manteau.js`.
Trône presque de profil (`TF`, `TS`), comme celui qui s'y assoit. Il longe le sceau par derrière sans y poser le pied (`CH`). `EA.garde(P,pas,len)` : le nouveau corps debout à sa place de combat, déjà employé par « Il nous éprouve », à reprendre pour les sorts.
Le dôme est entier pendant ce combat (proposition) : il ne s'ouvre qu'avec l'Umbryn.
Musique : phase II validée (note c7-musique). Voix : `src-c7-voix/premier-1-approche.mp3`.
Deux cadres : téléphone et PC en 16:9 (`VUE.pc`, boutons dans la page). Sur PC, la caméra va chercher le Premier sur son trône (`vise`, `sur`) à l'entrée et à la défaite ; le trône et le cadre du téléphone ne bougent pas.
Ultime : la lanterne de notre esprit frappe l'esprit blanc en pleine poitrine (la fiche proposait un choc front contre front).
