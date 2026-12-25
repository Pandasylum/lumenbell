# Cour d'entraînement : bouton d'action et gestes rangés (24 déc. 2026)

Demande de Kevin (24 déc., 22 h 18) : « Sur le tutoriel mobile, y a pas le bouton pour appuyer. Peut-être mettre les choix de test dans un sous-menu ? Trouve une solution. » À juger sur l'aperçu de la PR.

- Écran tactile : le bouton rond des combats (même symbole, même place, mêmes mesures : `LB.LAND_T.ward`, `LB.WARD_FX`). Toucher la cour joue toujours aussi.
- Téléphone : les neuf gestes se rangent derrière un bouton en bas à gauche, qui porte le geste en cours. Il ouvre la rangée d'avant, inchangée ; choisir un geste, toucher la cour ou Échap la referme, sans jouer.
- La difficulté reste en haut. Aucun texte neuf à l'écran.
- PC : rien ne change. Tablette : bouton d'action au-dessus des gestes, toujours montrés.

Code : `site/src/js/09-cour.js`. Test : `tests/cour.js` (« bouton d'action et gestes rangés »).
