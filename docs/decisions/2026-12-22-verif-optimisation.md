# Vérification d'optimisation (22 déc. 2026)
Mesures en téléphone paysage 915 × 412, densité 2, serveur sans carte graphique : ordres de grandeur et comparaisons entre scènes, pas des temps du Redmi. Rien de mesuré sur Redmi.

## Chiffres (avant)
- Temps par image (ms, `tests/squelette.js`) : menu C1 17, C2 21, C3 29 ; P1 50 / 22 / 32 ; P2 71 / 25 / 41 ; P3 34 / 43 / 28 ; intro 46 / 40 / 52 ; outro 32 / 51 / 56. Le plus lourd : C1 P2, puis C3 P2.
- Menus, part du temps prise par le processeur (5 s, images à l'écran) : hub 19 % à 60 i/s, C1 70 %, C2 89 % à 44 i/s, C3 99 % à 28 i/s. Le menu du C3 est le plus lourd.
- Calques cuits : hub 9 Mo ; C1 menu 38, P1 38 ; C2 menu 16, P1 26 ; C3 menu 24, P1 42 (510 petits calques, les égarés). Limite du budget : 20 Mo, écarts connus dans `tests/squelette-ecarts.json`.
- Sons décodés une fois lancés : C1 32 Mo (191 s), C2 40 Mo (235 s), C3 47 Mo (281 s). Tas JS : 5 à 14 Mo partout.
- Chargement de la page (événement load) : hub 0,57 s, C1 1,06 s, C2 0,64 s, C3 0,69 s. Pages : 1,0 à 1,4 Mo ; `site/` 22 Mo (sons des chapitres 4,8 / 4,9 / 6,7 Mo). L'APK ne se construit pas ici : poids à lire sur le prochain APK.
- Arrêt à l'entrée d'une phase (plus long écart entre deux images, temps réel) : C1 P1 112 ms, P2 485, P3 395 ; C2 P1 38, P2 372, P3 300 ; C3 P1 151, P2 973, P3 388.

## Cause des arrêts
Les pièces des boss sont cuites sur la première image où elles se dessinent : C1 `build()` (26-boss-body.js), refait à chaque phase car la lumière change (`accord`) ; C3 `bake` du chef et des égarés ; C2 pièces de l'Ancien et du Phare. Seul le C3 P1 les cuit d'avance, une à une (`PREP`).
Pas réduits cette fois. Les cuire d'avance sans changer l'image demande un cuiseur par chapitre, tranche par tranche, pendant la carte ou le ciné d'entrée, et de garder deux jeux de pièces un moment (mémoire des calques déjà au-dessus du budget) : lot dédié, à lancer si le Redmi montre l'arrêt. Le jeu ne perd pas de temps : l'arrêt n'avance pas l'horloge du combat.

## Fait
- C3 P3 : les 12 étoiles du ciel, croix de deux rectangles, sont tracées en un seul tracé (994 tracés par image au lieu de 1004, limite 1000). Seule différence : le point central de chaque étoile n'est plus mêlé deux fois (un pixel, à peine visible) ; image sinon identique.
