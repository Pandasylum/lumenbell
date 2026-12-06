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

## Mise en œuvre (6 déc. 2026)
- Codés : faisceau (ricochet sur les 3 vitres de la coque 432, bâton), pierre (récif du milieu éteint puis rallumé, anneau qui tinte), éclair (lanternes des 3 épaves, une à une, éteintes avec la lampe), bouée (Grande cloche), bitte et chaîne (Ancre), épave suspendue (Éclat de tour).
- Non codé ici : Ondes sonores (le sort n'est plus lancé en partie 2 depuis le 17 nov. ; fil de l'Onde sonore).
- Écarts à valider : le bâton du décor est caché par la tour en combat (sa lueur ne se voit pas) ; l'épave ne tombe pas, le câble claque et elle se balance puis revient (le décor sert à chaque Éclat).
