# C7, phase I : les combos de la montée (planche)

Page : `docs/planches/c7-combos-colosse.html`, salle du Colosse, deux combos. Construction : `python3 build.py [sortie] [--muet]` (les musiques viennent du dossier partagé, comme pour `src-c7-montee`).
**État (26 déc. 2026)** : le texte des combos est validé sous condition par Kevin, le dessin est à juger. Règles : `docs/decisions/2026-12-26-c7-combos-montee.md`. Les cinq autres salles viennent après l'accord sur celle-ci.

Rien n'est recopié : `build.py` importe celui de `src-c7-montee` et pose ses crochets sur le texte assemblé (`un` échoue si un repère a bougé). La salle, le fantôme, le Veilleur, le géant et les cuites sont ceux des salles validées, inchangés.

| Fichier | Contenu |
|---|---|
| `feu6.js` (`FE`) | la matière du feu : `flot` (souffle qui suit `LB.flot` et s'ouvre sur le dôme), `langues` (corps qui brûle), `trainee`, `peint` (couches molles : fumée, rouge, orange, or, cœur) |
| `gestes1.js` (`GS`) | le corps du Colosse par pistes de clés : marteau, main gauche libre, boule, poitrine ouverte |
| `combo1.js` | outils communs (éclat `creve`, ronde de braises, vortex, poitrine à percer) et La danse des chaînes |
| `combo2.js` | Le marteau de guerre : la braise du marteau dit si le coup part |
| `suite6.js` | déroulé, ratés, barre des temps, liste des plans |

## À savoir
- Un combo : `SO7[salle][n] = {lab, mk(D, d), corps(s, m), fond, derr, dev, trac}`. `mk` rend les instants et les gestes `g`, `corps` la pose à l'instant `s`.
- `PL.ET.rate` : 0 réussi, n le n-ième geste raté. `plan.noms()` donne les gestes du réglage en cours ; la page en fait ses boutons.
- L'arme se lève devant lui (`PO7.arme`) : derrière l'épaule, elle sort du cadre et la feinte ne se lit plus.
- `det` d'un géant : le cinquième nombre est la force de la teinte, le sixième celle du halo, pour ce qui n'est pas son point faible.
- Contre en deux coups : `DM` le menton, `DC` le crâne, où l'ombre se brise.
- Marques au sol (Kevin, 26 déc. : « onde, fissure, ect bien intégré dans le décors, pas en effet moche mis par dessus ») : l'onde lève les vraies dalles, la fissure est découpée dans l'image du sol, `suie` teinte ces dalles et la braise rougeoie dans leurs vrais joints, lus dans l'image. Jamais d'ellipse floue posée dessus.
