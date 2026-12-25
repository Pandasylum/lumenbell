# C2, défauts visibles : planche avant / après

**Codé dans le jeu le 25 décembre 2026** (`RPR`, fichiers `15-eau.js` et `40-*.js` du C2). `../c2-defauts.html` reste la référence ; ne pas relancer `build.js` : `accroches.js` vise l'ancien code.

Lot de la relecture du 25 décembre 2026 (7 défauts « Il le verra »), plus le retour de Kevin sur le Phare rebâti. `node build.js` refait `../c2-defauts.html` : c'est le vrai jeu, rejoué, avec les reprises branchées par `accroches.js` (`D2.on` faux = jeu d'aujourd'hui). Aucun fichier du jeu n'est modifié. Timings inchangés.

| Scène | Dessin | À coder dans |
|---|---|---|
| Écume du quai, gerbes de la mort de la Sans-Fond | `eau.js` | `19-decor-recifs.js`, `86-cine-fond-mort.js` |
| Cloches du gouffre | `cloches.js` | `45-p3-form2-da.js` (`gouffre`) |
| Faisceau aller et retour | `rayon.js` | `45-p3-form2-da.js` (`spotsPose`, `balaiS`), `49-p3-sorts.js`, `49-sur-dome.js` |
| Bras de l'entrée du Phare | `bras.js` | `86-cine-phare-entree.js`, barreaux de l'épave |
| Ombre de l'Ancien | `ombre.js` | `86-cine-ancien.js` (`shadow`) |
| Éclats de la salle | `eclats.js` | `16-backgrounds.js`, `38-spells.js`, `52-rages.js`, `85-cine-voix.js` |
| Matière du Phare | `matiere.js` | `48-p3-tour*.js`, `86-cine-phare-entree.js`, `86-cine-fond-mort.js` |

Au codage :
- `bras.js` et `matiere.js` viennent de la planche des contres (`src-contres-rages`, `contres2n.js` et `contres2m.js`). À coder une seule fois, avec ce lot ou avec les contres.
- La matière suit les pièces partout : la cage que porte la Sans-Fond en seconde forme garde aussi ses griffes.
- Les éclats changent de forme et passent derrière la Voix et le Veilleur, aussi dans l'entrée, la mort et le cri de la Voix.
- La lampe de droite avance seulement pour le faisceau ; la tempête de cloches garde sa place.

## Reprises après la première relecture
- Rupture de l'épave : `D2.eclate` découpe la dernière image de l'épave et fait partir les morceaux de leur place.
- Phare : `D2.pose` (bouche derrière l'anneau, jupe devant), `D2.fut` (col du fût lié à l'étage), clous fixes portés par t0 et t2.
- Gouffre : `D2.avale` et `D2.clape` remplacent le disque et l'anneau ; fermeture de la gueule sur 0,56 s, même départ.
- Eau : `D2.houle` arrive avant chaque gerbe ; morceaux tombés à l'eau dans la mort. Miroirs : `D2.dec` écarte l'éclat du Veilleur (dessin et sorts).
- Fissures au codage : `LB.fx.fente` et `LB.fx.casse` de `shared/js/23-fx-kit.js`, sans en recréer.
- Seconde relecture : `D2.eclate` jette des morceaux pleins sous la lumière qui sort (plus de fondu) ; `D2.haut` et `D2.pied` gardent le rayon posé sur l'épaule du dôme ; la tête du Gouffre se resserre avec sa gueule (49-fond-gestes.js, clés après `z`) ; `D2.dec` sort les deux éclats du puits.
- Troisième relecture : `D2.eclate` lance douze tôles déchirées (tranche, dos, départs inégaux), la cloche de tête reste entière ; `D2.bouche` ouvre la gueule de la tête elle-même (48-p3-meduse.js) du claquement au crachat, `D2.dedans` pose la cloche derrière les crocs. Plus de seconde gueule posée par `crache`.
- `D2.bascule` : la cloche de tête bascule depuis sa pose sur l'épave, l'ancienne est retirée de l'image éclatée.
- Fluidité (960×540, rendu logiciel) : image médiane et pire image proches du jeu actuel dans les huit scènes ; l'image éclatée se cuit une fois, une seconde avant le choc (`cuit`).
