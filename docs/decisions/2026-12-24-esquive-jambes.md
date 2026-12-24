# Esquive : des jambes vivantes (24 décembre 2026)
Demande de Kevin : « revoir l'animation des jambes, comme sa version enfant avec de p'tit appui pour rendre vivant ». Il a confié la validation de la planche et la fusion à la Direction (24 déc., « gère l'esquive : valide la planche et lance la fusion derrière »). Planche : `docs/planches/esquive-jambes.html`, sources `src-esquive-jambes/`.
- Recul : la botte arrière va chercher le sol, l'avant pousse puis la rejoint. Retour : l'avant part, l'arrière suit. Puis deux petits appuis et la garde.
- Une botte posée ne glisse pas ; le bâton se lève et se replante. Plus de bond du corps entier.
- Durée, distance et fenêtre inchangées. Un seul dessin commun : pose `dodgeSide`, table `LB.WATCHER_T.pas`, courbe `pasA` (`shared/js/20-watcher.js`). Un chapitre qui déplace lui-même le Veilleur donne son recul (`recul`, px).
- Une image rémanente se dessine au même x que le Veilleur, canvas décalé : elle partage sa mémoire d'animation, sinon son tabard s'envole.
- Corrigé au passage : poussière du Chapitre I aux pieds, ombre du Chapitre II qui suit le Veilleur.
