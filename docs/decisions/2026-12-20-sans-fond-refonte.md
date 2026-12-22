# La Sans-Fond refaite au rendu du C1 (20 déc. 2026)

Demande de Kevin : refaire la Sans-Fond (C2, phase III) dans la nouvelle DA, garder le côté Cthulhu et monstrueux, de belles liaisons de tentacules, surtout avec les attaques, et la cohérence avec le lore. Refusés avant : la rouille sur la Sans-Fond, la tentacule fine qui tient les cloches.

Planche validée (v4, « horrible, j'adore ») : `docs/archive/planches/c2-sans-fond.html`, sources `docs/archive/planches/src-c2-sans-fond/`.

- Manteau : crâne bosselé de céphalopode en 4 tons de marée, plis, nodules, quatre puits, liseré froid côté lune et chaud léger côté lanterne, aucun grand halo. Bande basse plus mince : noir d'abysse piqué de points turquoise fixes (le Lumen mangé ne pulse pas, `docs/LORE.md`).
- Gueule verticale : deux lèvres de chair, crocs d'os qui se croisent, la lueur volée au fond. Le Gouffre (rage 1) est cette même gueule distendue.
- Une seule recette de tentacule (ventouses en coupes, crocs toujours affichés). Un bras qui part du corps sort de sous le bord du manteau, jamais du visage. Chaque grosse pièce en orbite est tenue par un bras enroulé (deux tours).
- Forme I : les tentacules qui ceinturent la tour passent devant ses fenêtres, sauf pendant la Nuit.
- Coût mesuré sur la planche : environ +1 ms au repos et +2 à 3 ms pendant les attaques (machine lente, image d'environ 20 ms). Le manteau est cuit une fois (`LB.mem` 'sansfond-corps').
- Code : `chapters/ch2-silent-bells/src/js/41-sans-fond.js` (`SF`), appelé par `42-p3-da.js` et `45-p3-form2-da.js`. Aucun temps ni aucune valeur de jeu touchés.
