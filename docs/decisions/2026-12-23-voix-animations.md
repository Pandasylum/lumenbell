# La Voix Creuse : gestes, contres, ronde, entrée et défaite animés (Chapitre II, phase I)

Validé par Kevin le 23 décembre 2026 (« tout me semble bien », puis « ok » pour la ronde). Planches : `docs/planches/c2-voix-gestes.html`, `c2-voix-contres.html`, `c2-voix-rondes.html`, `c2-entree-voix.html`, `c2-mort-voix.html` ; sources `docs/planches/src-c2-morts/`.

- Ses mains et son miroir lancent les sorts ; chaque contre lui renvoie le sien et la touche ailleurs.
- La fin du Cri et des Échos fait une ronde autour du Veilleur avant l'impact.
- Entrée : 8,9 s au lieu de 4,8. Défaite : 12,7 s au lieu de 7,4, de la tristesse plutôt que de la souffrance.
- Instants, annonces, fenêtres et points d'impact du combat inchangés.

## Codé (23 décembre 2026)

- `39-voix-gestes.js` (`GV`), `51-voix-contres.js` (`RV`), `51-voix-ronde.js` (`RONDE`), `86-cine-voix-entree.js` (`EV`, instants `EZ`), `86-cine-voix-mort.js` (`MV`, instants `VZ`, décalés de `PRE`).
- Ajout au codage : le coup final du combat fêle le miroir, sans riposte ; ses éclats finissent de tomber au début de la défaite. Il remplace l'étoile de fêlures.
- Retiré : le contre « danse », que le jeu ne jouait jamais (l'assaut final tue directement).
- Plafond des halos (`tests/da-baseline.json`) : 10 dans `51-voix-contres.js`, 2 dans `51-voix-ronde.js`, 2 dans `86-cine-voix-mort.js`, petits sprites chauds sous le coup, comme sur les planches validées.
- Le cri (`wailLast`) part quand son miroir explose, à 8,8 s (choix de Kevin, 23 décembre). Le fichier du cri arrive avec la musique de scène (PR 519).
- À recaler quand la musique de scène sera fusionnée : entrée 8,9 s, défaite 12,7 s.
- Reste : blessures validées (PR 534), dans une PR à part ; mesure sur téléphone.
