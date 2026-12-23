# Le Phare : gestes, rages, contres et entrée animés (Chapitre II, phase III, première forme)

Validé par Kevin le 23 décembre 2026 (« tout me semble bien »). Planches : `docs/planches/c2-phare-gestes.html`, `c2-phare-rages.html`, `c2-phare-contres.html`, `c2-entree-phare.html` ; sources `docs/planches/src-c2-morts/`.

- La tour arme et frappe de tout son poids ; les lampes de la Nuit sont portées par des tentacules.
- Chaque contre lui renvoie son propre sort et la touche ailleurs.
- Entrée : 13,8 s et instants inchangés ; la Sans-Fond prend, porte et abat chaque pièce de l'épave.
- Instants, annonces, fenêtres et points d'impact du combat inchangés.

## Codé (23 décembre 2026)

- `49-phare-gestes.js` (`PHG`), `51-phare-contres.js` (`PHC`), `86-cine-phare-entree.js` (`PHE`).
- Écart avec la planche : à l'entrée, le Veilleur marche vers l'épave, recule à la rupture, puis revient. La planche le montrait immobile par erreur, alors que sa légende disait qu'il approche.
- Récifs : l'écume au pied est pleine, sans rangée de points blancs (« y a des pointillés qui persiste en C2 »).
- L'épave et la tour prennent le nouveau torse de l'Ancien.
- Plafond des halos (`tests/da-baseline.json`) : 20 dans `51-phare-contres.js`, pour dix contres ; petits sprites chauds sous le coup, comme sur les planches validées.
- Retiré : les anciennes ripostes communes du Phare (disque doré, éclair, apothéose), que rien n'appelle plus.
- Reste : passage à la Sans-Fond, Sans-Fond, blessures (PR 534), mesure sur téléphone.
