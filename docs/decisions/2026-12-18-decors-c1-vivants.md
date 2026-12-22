# Décors du Chapitre I : volume, perspective et vie (18 décembre 2026)

Validé par Kevin sur planche jouable : `docs/archive/planches/c1-decors-vivants.html` (sources `docs/archive/planches/src-c1-decors/`, bouton Avant / Après par phase et pour le menu).
Demande : décors « plus beaux et surtout vivants », avec du volume, une perspective bien gérée, des détails, « la DA en version ++ ». Sert de modèle pour refaire les décors du C2 et du C3.

## Méthode (à reprendre telle quelle pour le C2 et le C3)
1. **Composer le décor en entier, comme un tableau**, avant de toucher aux détails : premier plan, plan moyen, lointain. Une retouche au coup par coup a été refusée trois fois de suite en phase III.
2. **Un point de fuite par scène.** Toute surface où l'on se tient se voit de dessus, en dalles qui fuient vers ce point. Les combattants sont au milieu de cette surface, jamais sur son arête.
3. **Trois faces par masse** : dessus éclairé par la lune, face, flanc tourné vers le point de fuite. Tout pilier a un pied posé (base, socle, ombre de contact) ou disparaît derrière un plan plus proche ; jamais « dans le vide ».
4. **Pierre** : assises à joints décalés, pierres une à une (claires ou sombres), touche de pinceau discrète, liseré côté lune. Pas de damier.
5. **Plans séparés par la brume**, les plus proches sont les plus sombres et les plus nets ; ce qui est loin est petit, pâle, le pied dans la brume, à l'échelle de la lune et des crêtes. Ne jamais remonter le sol au point de cacher le lointain (« ça fait vide »).
6. **La vie** : peu de pièces, froides et lentes (sprites recopiés, quelques tracés), réglées dans une table (`DK.T`). Rien de chaud ne bouge hors la braise et la lanterne. Le décor répond au combat quand c'est gratuit (la cloche qui sonne fait s'envoler les corbeaux et tomber la neige).
7. **Mobile** : tout le fixe cuit en calques (`LB.cacheLayer`, libérés par `LB.mem`), aucun canvas ni tableau créé pendant une image, mouvement réduit = horloge à 0, vols et chutes coupés.
8. **Planche dans le vrai chapitre construit** (`site/chN/index.html` + remplacements), Avant / Après, bouton « Contempler » (boss au repos) pour juger le décor seul.

## Ce qui change en jeu
- **Phase I, le pont** (`22-p1-decor.js`) : tablier vu de dessus (bord loin 376, bord proche 452, pieds à DECK), parapet du fond à créneaux et brèches, pylônes à lanternes éteintes, rebord proche, arches plus basses, moignons sombres en avant-plan. Lointain : lune peinte, crêtes à liseré, tour de l'ordre en volume, viaduc, cheminées de la Fonderie. Vie : étoiles, nuages devant la lune, oiseaux, fumée, fanions, chaînes, cendre qui glisse, braises des arches, ombres au sol. L'effondrement de fin de phase recouvre 76 px au-dessus de DECK (52 avant).
- **Menu du chapitre** (`61-menu-scene.js`) : le même pont et sa vie.
- **Phase II, la Fonderie** (`38-p2-render.js`, `FDV`) : rebord à dessus dallé en fuite, bloc du Veilleur à trois faces (il se tient au milieu du dessus), flanc éclairé par la lave ; flammes dans la gueule du four et les ateliers, stalactites qui gouttent, wagonnet sur la passerelle, reflets sur le lac, grande roue dentée en avant-plan. Le mur du fond et le four gardent leur dessin.
- **Phase III, le Clocher** (`44-p3-decor.js`) : terrasse et parapet continu au premier plan ; beffroi au plan moyen, derrière le parapet (pavillon à quatre piliers, pignon de pierre percé d'une ogive, rampants enneigés, bannières, corde, glaçons) ; pics enneigés, mer de nuages et tours de l'ordre au loin. La cloche a du volume et son battant balance seul, en retard sur elle. Trois corbeaux, étoile filante, oiseaux, brume sur les nuages.

## Écarts et points à connaître
- `BELL` passe de [398, 108] à [432, 127,5] et la cloche est dessinée à 0,74 en jeu (`DK.T.p3.recul`) ; `BEL3.bell` la dessine toujours grandeur maquette pour le final et l'outro. Ondes et contres partent de la nouvelle position. Aucun timing, aucune valeur de combat touchée.
- `TOWERS3` supprimé (n'était plus lu) ; les tours du fond sont dans `DK.T.p3.tours`.
- Refusés par Kevin, à ne pas reproposer : petites cloches de carillon, plateforme approfondie qui cache le lointain, avancée de la plateforme sous le beffroi, guirlande de fanions, tours du fond grandes et proches.
- L'emblème des bannières (petite cloche ocre) est un choix de dessin, pas un élément de lore.
- Coût mobile non mesuré sur appareil (à juger sur APK ; `tests/draw-cost.js` au lot de mesure).
