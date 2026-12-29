# Terrain d'entraînement (24 déc. 2026)

Demande de Kevin (23 déc., 22 h 50) : un bouton du tutoriel ouvre un terrain où l'on choisit le geste à essayer, sur un mannequin des Veilleurs, « le seul clin d'œil à la jeunesse du Veilleur ». Planche `docs/planches/entrainement.html`, dessin et textes validés le 24 déc. à 1 h 57.

## Règles
- Il est novice : on ne le dit pas, on le devine (plus jeune, bâton de novice, petite lanterne de bois, contres maladroits). `docs/LORE.md` n'est pas touché.
- Gestes : Bloquer, Esquiver, Le geste parfait, Feinte, Tenir, Relâcher, Sauter (saut chargé compris), Percer / Pierce, Marteler. Trois difficultés, avec les vraies fenêtres du héros (`LB.hero`).
- Bloquer, Esquiver et Le geste parfait (le coup critique) sont ouverts dès le début, donc aussi « Entraîne-toi » (Kevin, 29 déc. ; avant : Bloquer seul). Les autres : « Accessible dans le Chapitre N », ouverts quand la leçon est apprise. Percer et Marteler restent fermés tant que leurs chapitres (V et VI) n'existent pas.
- Pas de contre à chaque réussite (« c'est juste pour apprendre »). Percer lance un petit caillou de la main libre ; une série parfaite lance une petite boule de lumière.
- « Rester en place / Stand still » devient « Feinte / Feint », avec un indice : le mannequin tourne la tête, un vrai coup te fixe.
- Rien n'est noté dans la cour (hauts faits, tutoriel), sauf « Souvenir de jeunesse » (`V-cour`), au premier geste réussi.
- Musique et vent du hub coupés dans la cour, un thème à elle. Bouton « Chapitres » en haut à droite, PC et téléphone.
- Chaton noir et grand chat tigré gris-brun : clin d'œil aux deux chats de Kevin.

## Dans le code
- `site/src/js/09-cour.js` (`ENTRAINE` : écran, entrées) et `09-cour-*.js` (jeu, décor, chats, mannequin, novice, son).
- `shared/js` : `LB.heure()` (horloge que la cour peut avancer), `LB.contre.novice()`, option `jeune` du Veilleur, `LB.tuto.ouvert()` et `ferme()`, couche `hcour` de la manette. Sans la cour, le rendu du héros est identique au pixel (14 poses comparées).
- Sons : `site/src/sounds/cour/`, 14 enregistrements CC0 (`tools/son/cour/`) et la musique, réunis dans `site/sounds/cour.js` (1,1 Mo), chargé seulement à l'ouverture de la cour.
- Test : `tests/cour.js` (un robot joue chaque geste de quatre façons dans les trois difficultés).

## Mesures
Environ 6,4 ms par image en 720 × 405 sur serveur sans carte graphique, première image 54 ms. Pas mesuré sur le Redmi. Les sons sont mesurés, pas écoutés.
