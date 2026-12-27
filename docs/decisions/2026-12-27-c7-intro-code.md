# C7 · l'intro et l'entrée de la phase I dans le jeu (27 déc. 2026)

Refaites après les retours de Kevin du 27 déc. (13 h 14, 14 h 22 à 14 h 24, 15 h 25 et 16 h 23 UTC : « vie, profondeur, animation, perspective partout », « enfin entrée p1 »). Relues par la Direction dans le jeu, à 17 h 20.

- **Intro** (50 s, cinq plans) : les nuages tombent et découvrent la tour ; la caméra monte le long du fût ; la première cloche sonne, les six tours répondent ; on traverse la brèche, le chemin mène à la porte ; le titre.
- **Entrée** (16 s) : il pousse la porte, traverse la nef, monte à sa place et se tourne. La dernière image se fond dans la première salle, au même cadre. Passable une fois vue ; rien en Épreuve ni en mouvement réduit.
- **Une seule source** : `docs/planches/src-c7-films/`. `tools/c7_films.py` en tire `62-films-dessin.js`, jamais retouché à la main. Les fins y sont aussi, pas encore dans le jeu.
- **Demi-tour du Veilleur**, de dos à trois quarts : pièce commune (`LB.watcherVolte`). Le Chapitre I et le Hub ne changent pas (59 images du C1, 32 calques du Hub identiques).
- **Musiques** : une pour chacune, calées sur les plans ; l'entrée reprend le chœur du Premier. Le portail est un vrai enregistrement.
- **Corrigé en chemin** : la carte de la phase I pouvait ne jamais s'ouvrir (arrondi sur l'heure).
- **Vitesse** : sans carte graphique, en taille téléphone, 70 à 150 ms par image, 200 dans la brèche. À essayer sur le Redmi.

- **Plafonds des tests** : `62-films-dessin.js` est une copie extraite des planches (portes, tours, chaînes et cloches déjà validées du Hub, du C6 et de la montée), comme `10-montee.js` ; ses halos (37) et ses dessins connus sont inscrits au départ.

- **Écarts du squelette inscrits** : `phase1 mpx` 17 à 23, seulement parce que la mesure commence 1,7 s plus tard dans le même combat (le film a déjà mené le Veilleur à sa place), le dessin n'a pas changé ; `intro mpx` 778, `intro calques` 47 Mo et `intro traces` 1263 : le poids réel de l'intro, calques bâtis pendant la mesure compris. À alléger si elle rame sur le Redmi.

Image : `docs/planches/c7-intro-jeu.jpg`.

Validé par Kevin le 27 déc. 2026, 18 h 52 UTC (« Fusion »), après la reprise des nuages et de la lumière de la brèche.
