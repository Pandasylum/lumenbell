# Personnages d'une seule pièce (lissage), 20 déc. 2026

Demande de Kevin : revoir tous les personnages pour qu'on voie le moins possible les jointures entre les morceaux et qu'ils se lisent comme une seule entité, même en mouvement. Pas de redessin : on garde le charme et les grandes formes. Planches Avant/Après validées le 20 déc. (« ok valide ») : `docs/archive/planches/lissage-c1.html` (v2), `lissage-c2.html` (v1), `lissage-c3.html` (v5), sources dans `docs/archive/planches/src-lissage/`.

## Ce qui change
- **Veilleur, Voix du C2, égarés et chef du C3** : rien. La Voix est transparente exprès.
- **Colosse (C1, `26-boss-body.js`)** : les pièces du corps sont cuites sans leur liseré propre (sauf le marteau, la boule et le morceau d'enclume). Le corps n'a plus qu'un liseré, sur sa silhouette. Pour l'obtenir, la même passe de dessin est rejouée avant le corps, en silhouettes couleur liseré, décalée de `LIS.d` vers la lune (`LIS.px`, avec un cache `LIS.sil` par calque cuit). Aucun calque n'est créé par image. Coût mesuré sans carte graphique : 2,0 → 2,5 ms par image.
- **Entrée du Colosse (`28-p1-render.js`, table `COL_VIE`)** : le haut du corps vit avec les pas. Les épaules roulent, les bras font balancier à l'inverse des jambes, le buste tombe dans le pas et la tête accuse le choc. `colEntree` renvoie `sw`, `imp` et `air`.
- **Ancien et Phare (C2 : `34-p2-boss.js`, `42-p3-da.js`, `45-p3-form2-da.js`)** : `glow()` force le mode `screen`, ce qui faisait déborder la lueur des cloches en nuage transparent hors de la pièce. Elle est maintenant peinte dans la pièce (`LIS2.glowIn`, dégradé en `source-atop`). L'assemblage du Phare est gardé.
- **Souche et cerf (C3, `44-p3-boss.js`, `LIS3`)** :
  - `mass()` ne passe plus par la règle pair-impair. L'ombre et le liseré sont posés par découpe en règle non nulle, sans calque, et tous les morceaux d'une forme sont tracés dans le même sens (`LIS3.cw`). Fini les trous au coude et au poing, et les zébrures des bois.
  - L'écorce sombre est éclaircie vers le gris-vert de la lune (`LIS3.clair`) ; l'os ne change pas.
  - L'ombre propre de la souche, décalée de 70, faisait une bande à bord net au tiers bas du tronc : elle est ramenée à 16.
  - Le pied de la souche sort du sol : contact assombri, racines qui plongent sous terre.
  - Le sol autour (dalles soulevées, terre retournée, mousse) est un calque à part, `SP.pied`, posé au sol sans balancement ni secousse. Pendant la sortie de terre, il s'ouvre et s'écarte (`LIS3.pied`, `LIS3.hw` = demi-largeur du tronc au ras du sol).
  - Coût de la phase III mesuré sans carte graphique : 15,9 → 17 ms par image.

## Règles tirées
- Rien du sol dans le calque d'un boss qui bouge.
- Pas de calque plein écran par image pour un effet de rendu : une passe de plus coûte moins cher.
