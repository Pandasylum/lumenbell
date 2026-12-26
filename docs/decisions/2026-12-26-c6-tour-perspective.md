# Chapitre VI : intro posée au sol, tour violette en vraie perspective
Demandes de Kevin, 26 déc. 2026 (« l'intro à reprendre, tous les bâtiments flottent au-dessus du sol qui bouge » ; « profondeur de la tour horrible » ; « il est posé comme ça », sur Vharos à sa fenêtre). Écart voulu avec la planche `c6-cines.html`, refaite en même temps.
## Mouvement
- La ville (plans 0, 5, 17) : tour, rempart, pente et maisons dans un seul plan de profondeur. Avant, la pente et les maisons étaient à deux profondeurs, elles glissaient l'une sur l'autre.
- La rue (plans 1 à 3) : chaque colonne d'un mur est projetée à la distance des dalles qu'elle touche. La caméra avance, elle ne recule plus en même temps. La tour est au bout de cette rue-là, même plan.
- Plan 5 : la butte du premier plan grandit dans le même sens que la ville, un peu plus vite.
- Toits noirs du premier plan enlevés ; fenêtres cachées par une maison de devant enlevées.
## Tour, rempart, fenêtres
- Une seule recette, `shared/js/33-bati.js`, pour le C5 et le C6 : un œil, une ligne d'horizon, une taille de pierre. Le rempart fuit des deux côtés de l'angle de la tour, une tourelle à chaque coude.
- Fenêtre éclairée (`LB.vol.baie`) : arc en relief, épaisseur du mur léchée par la lumière, pièce avec un fond, appui devant. Quelqu'un à la fenêtre : `LB.vol.auJour`, derrière l'appui, jamais noir plein.
- La même tour partout : intro, fins, menu, combat du rempart (phase II), fin du Chapitre V.
- `rayons` : voiles fondus, plus de triangles nets.
## Contrôle
Un décor qui bouge se contrôle en suivant un point du sol et un point du mur d'une image à l'autre, pas sur des images fixes.
