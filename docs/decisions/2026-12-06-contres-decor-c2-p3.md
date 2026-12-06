# Contres et décor, Chapitre II phase III

Statut : **validée par Kevin le 6 déc. 2026 (planche section 6, contre du Gouffre en doré), codée** (41-beacon-da.js, 42-beacon-da-game.js, table `DECO_FX`). Planche : `docs/planches/c2-p3.html`, section 6.

## Décision proposée
- 4 contres existants se servent du décor existant : Faisceau (ricochet sur 2 ou 3 vitres de la coque épave, bâton de la Veilleure éclairé), Pierre (retour sur l'anneau d'origine, récif touché éteint puis rallumé), Ondes sonores (arcs qui déchirent la brume, écume en anneau), Éclair de lampe (lampe éteinte 1 s, lanternes des épaves allumées une à une).
- 3 éléments de décor à ajouter : bouée à cloche (Grande cloche), bitte d'amarrage avec chaîne (Ancre), épave suspendue par un câble (Éclat de tour).
- Trois états par ligne : annonce, impact, contre. Le décor reste gris et derrière ; il ne réagit qu'au contre.

## Contraintes tenues
- Aucune valeur de combat, aucun timing, aucune table modifiés ; les durées (1 s) sont celles du contre actuel.
- Aucun nouveau canvas de lueur ; aucune couleur neuve (ambre, or, gris de la planche).
- L'annonce du boss et le repère du contre (anneau doré pointillé sous la Veilleure) ne sont jamais couverts.

## À valider
- Les trois éléments de décor (forme, emplacement).
- Lecture du contre « Pierre » : récif éteint/rallumé sans lueur neuve.
- Aucun texte à l'écran n'est ajouté.

## Mise en œuvre (6 déc. 2026, 2e passe après retour de Kevin : « je vois rien »)
- Les éléments sont au milieu de la scène, entre le Veilleur et le boss, à taille lisible : coque échouée (3 vitres, mât et vergue à 3 lanternes), récif, bouée à cloche, bitte et chaîne vers le pied de la tour, épave suspendue, traits de brume.
- Chaque contre passe par son élément : ricochet sur les vitres ; lanternes une à une ; récif éteint puis rallumé, anneau qui tinte ; bouée qui sonne en doré et écho vers le Phare ; or qui court sur la chaîne puis maillon qui saute, chaîne qui pend 1 s ; trait doré du boss au câble, câble qui claque, épave qui se balance.
- Ondes sonores : `sonic` n'est plus lancé ; la réaction de brume (arcs dorés qui coupent la brume, anneaux d'écume) va sur le contre de la Tempête de cloches (validé par Kevin).
- Pointillés du balancement retirés (aide visuelle refusée). Bâton du décor caché par la tour en combat : à surveiller (Kevin).

## Mise en œuvre (3e passe, retour de Kevin : « dans l'eau, pas sur le terrain, cohérent avec la P2, style DA »)
- Tous les éléments sont dans la mer, derrière le ponton : leur pied est caché par le sol, comme les épaves de fond de la P2. Coque, bouée, récif et bitte sont peints comme les pièces des maquettes (dégradés, plans de lumière, liseré, bernacles, algues), aux couleurs de la mer ; bitte et chaîne en rouille comme les ancres.
- Seuls l'épave suspendue et la brume restent au-dessus du ponton (suspendue au câble ; brume sur l'eau).
