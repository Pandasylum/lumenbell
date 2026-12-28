# Le Veilleur ou la Veilleuse (28 décembre 2026)

Kevin : « Faire un choix pour le veilleur au début version homme/femme », puis « plutôt toujours au hub ? ».

Validé par lui :
- la version femme, une tresse rousse, visage toujours caché (« version femme ok ») ;
- son esprit avec la tresse, et le demi-tour (« nickel ») ;
- l'écran de choix, le bouton du Hub, le nom « la Veilleuse » et les textes accordés (« allez on valide, c'est le terme officiel pour les soldates de toute façon »).

Règles :
- choix au premier lancement, après la langue, puis au Hub quand on veut ; progression et hauts faits communs ;
- `LB.heroine()` lit le choix ; `opt.femme` 0 ou 1 l'impose pour un autre personnage (les anciens restent ce qu'ils sont) ;
- une seule tresse, `LB.natte` ;
- un texte ne change que s'il parle du joueur : `LB.elle`, table `LB.elle.mots` de chaque chapitre (`03-veilleuse.js`).
- défaites du C3 et du C4 : « la Veilleuse, et garde… », « la Veilleuse et reste blanche… », parce que « Elle » pouvait la désigner (« ok ») ;

## La cape et la tresse

Kevin : « la couette devrait bouger avec la cape non ? », « surtout la cape qui fait raide ». Modèle montré en film avant/après, réponse : « ok ».

- même cape pour les deux : tissu lourd, l'air ne pousse que ce qui lui fait face (`TISSU`, `air`, `capePas`), elle se creuse sous l'épaule et une vague la descend (`pan3`) ;
- la tresse prend le même air, un temps après ;
- aucun tracé ajouté, aucun temps de jeu changé.
