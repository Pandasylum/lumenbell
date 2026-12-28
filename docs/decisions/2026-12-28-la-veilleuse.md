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
