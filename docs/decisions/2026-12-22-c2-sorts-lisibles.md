# C2 : sorts plus lisibles (22 déc. 2026)

Planche validée par Kevin (22 déc., 8 h 40, « valide oui ») : `docs/planches/c2-lisibilite-sorts.html`. Dessin seul : instants, fenêtres, dégâts, trajets et textes inchangés.

- **Phare, rage de nuit** : la foudre court sur l'eau autour de la lampe 0,65 s avant qu'elle jaillisse et grandit, puis un fil d'éclair avance vers le Veilleur ; le coup suit le même tracé (`NUIT_T`, `signeNuit`, `43-p3-da-game.js`). La nuit ne change pas. Cause : rien n'était dessiné avant `t0`, l'annonce ne durait que 0,45 s.
- **Sans-Fond, crachat** : la gorge s'éclaire derrière les crocs (`jour`, `48-p3-meduse.js`) ; l'eau ruisselle sur la cloche, puis s'ouvre à l'avant et se déchire derrière en vol (`NV.remous`, `NV.bave`, `49-p3-sorts.js`).
- **Sans-Fond, petites cloches** (rage 2) : celle qui va partir grossit, se balance et ruisselle ; même eau en vol. Plus d'anneau au trait.
- **Voix, éclats** : verre cassé translucide, tranches claires par endroits, reflet violet (`VS.eclatNet`, `39-voix-sorts.js`). Vaut pour tous les éclats lancés, danse et échos compris.
- **Trait cyan au-dessus du Veilleur (phase III)** : c'était la jauge de fatigue du dôme, pas une aide. Retirée. La règle de fatigue reste ; le dôme prévient seul (il tremble et vire à l'ambre), comme au C3.

Refusé en route : un liseré blanc autour des cloches (« ça se détache trop ») et un contour sombre et violet autour des éclats (« silex »). Pour rendre un sort lisible, passer par sa matière, jamais par un contour.

Mesures (serveur sans carte graphique, 915 × 412 à 2x, ms par image, médiane avant puis après ; écart d'un passage à l'autre jusqu'à 10 ms) : nuit 32,5 / 25,5 ; crachat 50,0 / 53,3 ; petites cloches 48,3 / 57,8 ; éclats 25,2 / 25,9. Pas mesuré sur Redmi.
