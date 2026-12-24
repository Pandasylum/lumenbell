# Mémoire des calques : audit d'optimisation, C1 à C4 (23 déc. 2026)

Demande de Kevin : audit total du jeu, partie optimisation. Règle : ce qui ne change rien à l'écran se fusionne une fois les tests verts.

## Mesuré
Serveur sans carte graphique, téléphone simulé 915 x 412, Difficile, combats entiers joués par robot, avant (`1190191`) et après les animations du 23 décembre. **Rien de mesuré sur le Redmi.**
- Les combats ne sont pas plus lourds qu'avant : nombre de tracés par image à 10 % près, temps par image du même ordre.
- Combat le plus lourd : C3 phase II (environ 1 680 tracés par image). Puis C1 phase III (rafales) et C2 phase III (deuxième forme).
- Entrées de phase : jusqu'à deux fois plus de pixels recopiés qu'avant (C4 phase I). Laissées telles quelles, elles passeront peut-être en vidéo.

## Fait, sans changement à l'écran
- `LB.menuScene` : les calques d'un menu fermé sont rendus au bout de 3 s, sans attendre le navigateur ; les brouillons du liseré tout de suite.
- `LB.charte.mots` : un titre montré est rendu 1,5 s après son dernier dessin (ensemble `titres` de `LB.mem`) ; un titre préparé d'avance attend son passage.
- C2, Phare : l'ancien décor, que plus rien n'appelait, est retiré (deux calques plein cadre cuits pour rien) ; le bâton et le plan final de la Sans-Fond tiennent dans des calques à leur taille ; le Phare du menu n'est plus gardé après recopie.
- C3, chef des Égarés : les deux calques du tas gardent une marge (`TAS.marge`), ils ne sont plus refaits à chaque image quand la caméra se resserre.

Mémoire des calques, menu fermé depuis 4 s (Mo ; avant, ceux que le navigateur n’a pas encore repris comptent) : C1 51 à 20, C2 25 à 7, C3 27 à 6, C4 23 à 17.

## Preuve
Horloge simulée, hasard fixé : mêmes empreintes d'image avant et après sur les quatre menus, le C3 phase II et le combat du Phare. Seul écart : le plan final de la Sans-Fond, 455 pixels du bord des silhouettes, 57 de plus de 2 niveaux sur 255.

## Refait après la cohérence des sorts et les sons (PR 571 à 576)
- Les douze combats rejoués par robot, avant et après ces PR : les nouveaux tenirs et vortex ne pèsent pas plus lourd (tracés par image à 4 % près sur l'ensemble de chaque combat, mêmes pixels recopiés).
- Mémoire des calques au plus haut d'un combat (Mo, même réserve) : C2 phase II 80 à 39, C2 phase III 99 à 48, C1 phase II 92 à 56, C4 phase III 65 à 51.
- Empreintes d'image de nouveau identiques, avec et sans ce lot : quatre menus, C2 phase III, C3 phase II, C4 phase I (392 images).
