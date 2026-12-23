# L'Ancien de Rouille : gestes, contres et défaite animés (Chapitre II, phase II)

Validé par Kevin le 23 décembre 2026 (« ça me semble bien »). Planches : `docs/planches/c2-ancien-gestes.html`, `c2-ancien-contres.html`, `c2-mort-ancien.html` ; sources `docs/planches/src-c2-morts/`.

- Il bouge comme une machine : il arme cran par cran, lâche d'un bloc, s'arrête net.
- Bras montés dans les cloches d'épaule, qui tournent avec eux ; plaque et tissu rivés sur la cloche lointaine, derrière la tête.
- Torse : une seule cloche porte toute la déchirure ; cœur, rouages, barreaux et rivets tournent avec elle.
- Tête : cou en anneaux de fer et collier de bronze rivé au buste.
- Défaite : 10,6 s au lieu de 7,4. Pose finale gardée, la phase III part d'elle.
- Instants, annonces, fenêtres et points d'impact du combat inchangés.

## Codé (23 décembre 2026)

- `33-contres-kit.js` (`CK`) : outils communs des contres du chapitre. `37-ancien-gestes.js` (`AG`) : allure par crans, gestes, contres. `35-ancien-corps.js` : épaules, torse, cou, pour toutes les scènes de l'Ancien, épave de la phase III comprise. `86-cine-ancien-mort.js` (`AM`) : défaite ; instants dans `CINE_A.mort`.
- Les anciens dessins des contres sont retirés de `36-ancien-sorts.js` ; le coup final et l'ultime de rouille gardent le leur. Pendant ses contres : plus d'éclair blanc ni d'anneau.
- Plafond des halos (`tests/da-baseline.json`) : 6 dans `37-ancien-gestes.js` (petits sprites chauds sous le coup) et 2 dans `86-cine-ancien-mort.js` (étincelles, lune), comme sur les planches validées.
- À recaler quand la musique de scène sera fusionnée : la défaite dure 10,6 s. Les sons suivent `CINE_A.mort`.
- Reste : blessures validées (PR 534), dans une PR à part ; mesure sur téléphone.
