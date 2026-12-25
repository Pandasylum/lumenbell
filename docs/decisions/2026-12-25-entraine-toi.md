# « Entraîne-toi » dans la cour (25 déc. 2026)

Idée de Kevin (25 déc.) : dans le tutoriel, un clin d'œil à l'esprit des contres. Trois techniques au hasard, puis un petit contre mignon : une lumière qui se forme « sans être un esprit », et Vharos surpris. Planche `docs/planches/entrainement-combo.html`, scène et textes validés le 25 déc. (« Valide j'adore »).

## Règles
- Un dixième choix, « Entraîne-toi / Practice ». Ouvert quand Bloquer, Esquiver et Le geste parfait sont appris.
- Trois gestes différents, tirés parmi ceux que le joueur a ouverts. Mêmes annonces, mêmes temps que seuls ; seule l'attente entre deux gestes raccourcit. Percer et Marteler restent hors du tirage tant que leurs chapitres n'existent pas. Pas de saut chargé, pas de riposte au milieu.
- Une lueur par geste réussi, derrière le novice. Un raté : elles tombent, trois autres gestes.
- Le final : les lueurs se rejoignent, prennent presque la forme d'une capuche, se ramassent en une petite boule qui éclate sur le masque du mannequin. Ce n'est jamais un esprit : ni visage, ni bras, ni lanterne.
- Vharos est surpris sans sursauter : sourcils, yeux, buste, main en l'air, puis la main à la barbe.
- Rien n'est noté, sauf « Souvenir de jeunesse », comme pour les autres gestes. Mouvements réduits : Vharos reste immobile.

## Dans le code
- `site/src/js/09-cour-combo.js` (`COMBO` : tirage, lueurs, final, temps dans `TF` et `APRES`), branché dans `09-cour.js`, `-jeu.js`, `-vharos.js` et `-son.js`.
- Sons : ceux de la cour et du jeu, aucun fichier neuf. Une note de clochette par lueur, de plus en plus haute.
- Test : `tests/cour.js`, partie 6.
- À l'ouverture de Percer et Marteler : leur ligne dans `GESTES` et `APRES`.

## Mesures
Final 22 ms par image contre 19 au repos, en 1280 × 720 sur serveur sans carte graphique. Pas mesuré sur le Redmi. Sons jamais écoutés.
