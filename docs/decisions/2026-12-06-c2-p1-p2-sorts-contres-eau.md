# 2026-12-06 · C2 phases I et II : sorts, contres et parade, réactions de l'eau (planches c2-p1 et c2-p2)

Branche `claude/project-thread-qzgric`. Classe visuel seulement. Planches validées : `docs/planches/c2-p1.html` (Phase I à l'écran = la Voix, `S.phase===2`) et `docs/planches/c2-p2.html` (Phase II à l'écran = l'Ancien de Rouille, `S.phase===1`).
Aucun temps, aucune fenêtre, aucune valeur de combat ne change (C1 fait foi). Tout est dans un seul fichier `46-water-fx.js` (table `WX` : une sous-table par phase, `WX.V` et `WX.E`, plus `WX.G` pour la garde), appelé depuis `draw()` (44) et quelques crochets de dessin (64, 36, 24, 12).
Règles tenues : effets dans l'eau (eau du sol de la salle, eau de cale), jamais sur le terrain, aucune aide visuelle ; orbes réelles et illusions dessinées de la même façon ; contres de la Voix en ambre, sans flash ni voile (décision du 30/11), on ajoute seulement leur trace dans l'eau ; le glas ne laisse rien dans l'eau ; mouvement réduit (`LB.motion.reduced()`) : alphas et nombres de particules atténués ; mobile : sprites de `glowC`, aucun calque ni dégradé créé par image, nombres plafonnés (objets flottants : 10 au plus).

## Parade commune (une seule fonction pour les trois phases)
`WX.garde()` (46) remplace le corps de `P3DA.garde()` (42, qui l'appelle maintenant dans le repère du jeu) et sert les phases I et II depuis `draw()` : éclat bleu à la pointe de l'arc, ride au pied du Veilleur, cratère d'eau sur la parade parfaite, gerbe si la garde est brisée. Pour les phases I et II, `success()` (12) mémorise `S.arc` (`WX.angle(th)` : sens de la menace) ; l'arc du héros reste dessiné en phase III seulement. Cratère sur parade parfaite : ajouté aussi en phase III (la planche P1/P2 le dit pour les trois phases ; le code P3 ne l'avait que pour la garde brisée).

## Phase I · la Voix (planche c2-p1)
- Volée d'orbes : gouttes aspirées de l'eau vers le visage pendant la charge, court sillage mauve, reflet de l'orbe qui glisse sur l'eau (même dessin pour réelles et illusions) ; orbe parée : éclaboussure au pied du Veilleur ; illusion dissoute : gouttes violettes qui font des ronds.
- Plainte et vague : crête claire sous la vague (la seconde, celle de l'Illusion, plus pâle mais aussi nette), reflets qui ondulent, fêlures des miroirs proches qui luisent en violet.
- Pluie d'éclats : fil de lumière froide pendant la descente ; éclat paré ou esquivé : plouf, ride, luit au fond puis s'éteint en 2 s ; cadre vide du miroir qui ruisselle 3 s.
- Cri : l'eau se creuse sous la Voix, onde concentrique vers le Veilleur, gouttes du plafond, miroirs qui frémissent.
- Échos : les reflets se lèvent de l'eau (rognés à la ligne d'eau, 36) ; les éclats d'un reflet retombent en pluie de ronds.
- Danse : le miroir traversé s'allume en violet avec son reflet dans l'eau ; l'explosion fait pleuvoir des ronds.
- Contres (ambre) : volée, sillage d'ambre au ras de l'eau puis ride sous la Voix ; pluie, reflet des étincelles et éclats du fond rallumés (si encore luisants) ; plainte, ondes qui courent d'abord sur l'eau jusqu'à la Voix puis montent à son visage (chemin plus lisible, dessin du contre modifié dans 44) et larmes d'or qui tintent en rides dorées ; cri, bord du dôme posé sur l'eau et anneaux de choc devenus rides ; échos, gerbe d'eau puis pluie dorée ; danse, reflets ambre des miroirs touchés l'un après l'autre.

## Phase II · l'Ancien (planche c2-p2)
- Harpon et planche : la planche ruisselle en vol, l'eau gicle à l'arrachage, la planche cassée flotte jusqu'à la fin de la série (contre ou 30 s, estompée en 0,8 s, 10 objets au plus).
- Vague et poutre : l'eau de cale se retire vers l'Ancien juste avant la vague (planches découvertes), puis ruisselle entre les planches ; les cloches oscillent au passage de la crête (poussée sur les pendules de 24, `cloKick`).
- Combo de l'ancre : gerbe et onde à chaque impact (balayage et coup de sol), sillage d'eau sur un balayage. Chaîne du plafond : éclaboussure à l'arrivée, maillons qui restent dans l'eau.
- Rouille : pellicule rousse dérivante sur l'eau, ouverte en cercle doré autour du Veilleur après le contre de la rage 1 (même clarté que le nuage).
- Lame de fond et double vague : retrait profond (épaves au fond, cloches tirées vers l'Ancien), un retrait avant chaque lame de la double vague.
- Contres : harpon (gouttes dorées sur la chaîne), vague (sillage doré et gerbes), lame de fond (mur d'eau doré derrière la lame, puis chute sur toute la cale), rouille (onde dorée sur l'eau, cercle doré rouvert), combo de l'ancre (rides dorées jusqu'au pied de l'Ancien), coup final (l'eau frissonne sous le fil, de plus en plus fort).
- Glas et glas renvoyé : rien dans l'eau (règle du glas) ; seules les chaînes tombées entre deux glas restent.

## Non fait ou approché
- Le tintement des larmes d'or (« en tintant ») : aucun son ajouté.
- « La seconde vague plus pâle » : légèrement atténuée (x0,7) mais de même forme.
- Retrait de l'eau : dessiné par-dessus l'eau du décor (calque du décor non modifié) : planches et épaves sombres, bord d'écume qui avance vers l'Ancien.
- Les éclats « encore posés au fond » du contre de pluie ne se rallument que s'ils luisent encore (2 s).
