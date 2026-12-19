# C1 plus dynamique sans être plus dur (19 déc. 2026)

Demande de Kevin : dynamiser le C1 sans le durcir. Validé sur la planche jouable `docs/planches/c1-dynamique.html` (sources `src-c1-dynamique/`). Pauses habitées et temps forts valent pour tous les chapitres ; C2 et C3 : un fil chacun, planche d'abord.

## Ce qui change
1. **Pauses habitées** (dessin seul, `DYN_T`, `10-effects.js`). Entre deux attaques le Colosse fait quelque chose, et tout s'éteint en glissant dès qu'il annonce un coup. Pont : la boule de la chaîne se balance de plus en plus fort. Fonderie : il plane en louvoyant et s'approche. Clocher : il se ramasse, ailes ouvertes, yeux qui montent.
2. **Reprises courtes.** Pause entre deux attaques du pont en Facile et Normal : 1,2 à 2,2 s devient 0,8 à 1,4 s (`T.wait`), la valeur que la Fonderie et le Clocher avaient déjà. Difficile inchangé (0,5 à 0,9 s). Aucune fenêtre, annonce, durée d'attaque ni dégât touché.
3. **Temps forts** (dessin seul, commun : `LB.fx.temps`, table `LB.fx.TEMPS`, `shared/js/23-fx-kit.js`). La caméra se resserre de 5,5 % d'un coup sec quand le boss perd un PV, de 4,5 % lentement pendant un cri de rage ; une gerbe de braises mates jaillit du boss au contre. Coupé en mouvement réduit.
4. **Clocher, charge puis geyser.** Après le piétinement le Colosse restait debout 1,2 s en attendant le geyser. Il garde maintenant le pied enfoncé et pousse la braise sous les dalles, puis se redresse bras levés quand la colonne jaillit (`col3Charge`, `DYN_T.geyser`). Instants des coups inchangés.

## Règles tirées
- Un boss n'attend jamais debout : une pause ou un délai entre deux coups d'une même attaque montre le boss en train de préparer ou de porter le coup.
- Une pause habitée ne déplace jamais des pieds posés (pas de glissade) et ne vaut pas annonce : elle s'éteint avant le signe du coup.
- Non retenu : enchaîner deux coups (cela durcit).
