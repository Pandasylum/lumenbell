# C7, phase I : les combos de la montée (planche)

Page : `docs/planches/c7-combos-colosse.html`, salle du Colosse, deux combos. Construction : `python3 build.py [sortie] [--muet]` (les musiques viennent du dossier partagé, comme pour `src-c7-montee`).
**État (26 déc. 2026)** : le texte des combos est validé sous condition par Kevin, le dessin est à juger. Règles : `docs/decisions/2026-12-26-c7-combos-montee.md`. Les cinq autres salles viennent après l'accord sur celle-ci.

Rien n'est recopié : `build.py` importe celui de `src-c7-montee` et pose ses crochets sur le texte assemblé (`un` échoue si un repère a bougé). La salle, le fantôme, le Veilleur, le géant et les cuites sont ceux des salles validées, inchangés.

| Fichier | Contenu |
|---|---|
| `jeu1.js` (`C1`) | les pièces du jeu dont les combos sont faits : chaîne et boulet du Colosse (C1) ; `poitrine` = la lueur devant le trou ; `souffle`, `langues`, `boulette`, `queue`, `tison`, `explose` avec la matière commune (`F6`) |
| `gestes1.js` (`GS`) | le corps du Colosse par pistes de clés : marteau, main gauche libre, boule, poitrine ouverte ; `trou` = le trou dans la carapace ; `gorge` = la gorge éclairée du dedans, dents et cornes en contre-jour ; `tc` = le poing fermé sur la chaîne |
| `matiere7.js` (`F6`) | les effets communs du jeu (`LB.matiere`) avec les tons de la montée : eau, feuilles, fleurs, encre, pages, cendre, gravat. Aucune matière redessinée ici |
| `combo1.js` | outils communs (éclat `creve`, ronde de braises, vortex, poitrine à percer) et La danse des chaînes |
| `combo2.js` | Le marteau de guerre : la braise du marteau dit si le coup part |
| `suite6.js` | déroulé, ratés, barre des temps, liste des plans |

## À savoir
- Un combo : `SO7[salle][n] = {lab, mk(D, d), corps(s, m), fond, derr, dev, trac}`. `mk` rend les instants et les gestes `g`, `corps` la pose à l'instant `s`.
- `PL.ET.rate` : 0 réussi, n le n-ième raté de `ratesC` (suite6.js) ; `plan.noms()` en donne la liste, la page en fait ses boutons.
- **Tenir et relâcher** : tous les cas de `docs/GRAMMAIRE-SORTS.md`, avec les temps de `LB.TENIR_T`. Tenir : réussi, sans dôme, lâché trop tôt, appuyé trop tard. Relâcher : en plus, jamais relâché (la boule cède à `plein` + la garde du relâcher). Sans dôme, le souffle l'atteint 0,1 s après le bord. La boule du vortex grossit d'une braise à la fois (`pleineB`) ; lâchée trop tôt, elle retombe à la taille qu'elle a, et la ronde qui reste se referme sur lui. À reprendre tel quel dans les cinq autres salles.
- L'arme se lève devant lui (`PO7.arme`) : derrière l'épaule, elle sort du cadre et la feinte ne se lit plus.
- `det` d'un géant : le cinquième nombre est la force de la teinte, le sixième celle du halo, pour ce qui n'est pas son point faible.
- Contre en deux coups : `DM` le menton, `DC` le crâne, où l'ombre se brise.
- Marques au sol (Kevin, 26 déc. : « onde, fissure, ect bien intégré dans le décors, pas en effet moche mis par dessus ») : l'onde lève les vraies dalles, la fissure est découpée dans l'image du sol, `suie` teinte ces dalles et la braise rougeoie dans leurs vrais joints, lus dans l'image. Jamais d'ellipse floue posée dessus.
- **Une seule famille d'effets** (Kevin, 26 déc., 14 h 03) : `F6` (build.py) lit `masse`, `bandeC`, `flammeJ`, `foyer6`, `choc6`, `boule6` dans les sources du Chapitre VI, à une seule rampe de feu. Pour une autre salle : changer la rampe (`GF`), jamais la matière. Tant que la PR 678 n'est pas dans `main`, build.py lit sa branche (`git fetch origin claude/project-thread-vbk8m0`).
- Le trou de la poitrine (`trou`, gestes1.js) est peint DANS le corps, par un crochet de build.py dans `vifCore_` : avant les bras, la bandoulière et la tête, coupé au bord du corps, teinté comme lui. Jamais posé par-dessus le géant fini. Bord `TL`, fissures `FI` dans les joints des plaques ; la bandoulière glisse sur la hanche (`trouK`) ; la braise s'éteint après le percer (`ete`). La traînée de la boule passe derrière le géant (`file`, dans `fond`).
- Touché : le feu le **traverse** (`surLui`, `corps`, `devant`, jeu1.js). Il reste entier derrière et autour, pâlit sur lui à la forme exacte de son corps, un liseré côté jet et une ombre le gardent lisible, des langues suivent son profil devant lui. Jamais de trou rond dans le feu : on verrait la salle au travers. La silhouette est redessinée dans une toile à part avec les mêmes gestes (`sil`), sinon la pose se dédouble.

## Les autres salles (II à VI), `--salle N`
| Fichier | Contenu |
|---|---|
| `moteur.js` (`MC`) | un combo décrit action par action ; les temps, ouvertures et ratés du Colosse, calculés pour tous. `double:1` : deux percers en Difficile (`ouvre2`, `perce2`, `ferme2`) |
| `effets.js` (`EF`) | souffle, ronde, vortex, éclat, coup, sur `F6`. `lourd` = coup d'arme ou de masse (poussière au sol des deux côtés, éclats ; mettre aussi `lourd:` sur l'action, le Veilleur recule d'autant). Lot 2 (vortex qui grossit, nappes à bords nets) : seulement `ronde`, `vortex`, `boule` et `souffle`. Tons par salle dans build.py (`GA`) |
| | `C1.vortex` (jeu1.js) = la boule commune (`LB.vortex`) au ton du sort, rayon `RVX` 44 dans toutes les salles, elle grossit avec ce qu'elle avale. `o.nappe` d'un souffle = nappe commune à bords nets (`LB.matiere.nappe` : rouille, pétales, feuilles, pierre) ; `EF.sol` pose son ombre et ce qu'elle laisse sur les dalles, sauf là où était le dôme. `pierreN` (combos5.js) = la nappe de pierre, rampe `moellon`, ses blocs sont `blocs5`. `C1.perce` = sa lanterne perce tout ce qui passe devant elle et le teinte (souffles, nappes, vagues) ; `C1.surLui` n'assombrit le Veilleur que tant que la matière le couvre (`omb`). Récupération : la lanterne seule, `recupL` (src-c7-montee/jeu.js) |
| `chutes.js` (`CHU`) | découper, ronger, fendre le corps figé ; `GS.chute` = la chute du géant de la salle |
| `geantN.js`, `combosN.js` | le corps du chapitre (`dessine`, `ouvre`, `perce`, `ferme`, `chute`) et ses combos |
| `vague2.js` | la vraie vague du C2, pour l'Ancien et le Scribe |

- `chute` travaille dans le repère du géant : ses pieds sont à y = 0, pas à `ZV`.
- L'esprit a un geste par salle (`cles`, build.py) : II il bondit et abat la hache, III la faux monte du sol, IV la lame descend, V l'ancre accroche et arrache. Le choc reste au même instant.
- V, le Désenchaîné : son dos s'ouvre seul (`dosO`, crochet de build.py sur GT) ; en Difficile l'épaule cède ensuite. Toutes les pierres viennent de `dalleV`, la pierre de sa salle (`pierre5`).
- Le saut est celui de tout le jeu (78 de haut) dans chaque salle : c'est l'obstacle qui se règle, jamais `hs`.
- Un fantôme peut suivre le combo sans frapper : `fant0` (son repos) sur le combo et `fant:a=>[clés]` sur l'action (moteur.js, `fan`). Fait pour les deux sons de cloche de l'Ancien. Quand il s'enfonce, sa main monte d'autant, sinon le talon de l'arme traverse le sol.
- Ce qui brûle sur le Colosse (`C1.langues`) est la coulée du souffle dressée (`LB.matiere.flot`), pas `foyer` : cuit en petit puis agrandi, il fait des aplats.

## Le finish (retour de Kevin, 26 déc. : « juste un vrai beau finish, c'est un peu plat »)
`fin1.js`, celui du Colosse, sert de modèle : après le choc, le géant n'est plus figé, son vrai corps joue encore (`GS.agonie(u, pose du choc)`, instants dans `TF`). `GS.brise` dit quand il se défait, `GS.chute` ce qu'il devient, `GS.apres` et `GS.avant` les effets autour (matière commune), `GS.sec` les secousses. La page va jusqu'à « Il nous valide ».

Salles II à V : même déroulé par `FINS({...})` (`fins.js`), une mort par géant, jamais deux fois la même chute. II `fin2.js` : la hache l'écrase, il se vide de son eau, l'ancre et la cloche se rompent. III `fin3.js` : il se cabre, se couche, part en feuilles, et le sol refleurit là où il était. IV `fin4.js` : il se déchire en pages, son encre retourne sur les lignes du grand livre. V `fin5.js` : ses deux chaînes cassent l'une après l'autre (`G5.chaines`, instants `TR`), il chancelle, sa masse lui échappe, un genou, il s'abat sur le flanc (la pose de sa mort au chapitre V) ; la lumière sort de son heaume, puis il part en cendre.
Pièces communes (`chutes.js`) : `CHU.epais` (un morceau avec sa tranche), `CHU.vers` (sa matière qui s'en va vers notre lanterne ou un livre). Pour une autre salle : un `finN.js`, rien d'autre.

Salle VI, `fin6.js` : branchée comme `fin1.js`, sans `FINS`. Le violet déborde du poitrail puis part à la voûte (`feu6`, son souffle des combos) ; le verre le prend en vol ; il tombe d'un bloc (`P.fy`, `P.fr`) et se rompt le long de `G6.lames()`, le même découpage pour le verre qui gagne et pour les morceaux (`G6.verre`). Restent sa tête et des pans d'ailes plantés.

Pendant la mort, le fantôme s'écarte vers nous et revient acquiescer : `GS.ecart`, `GS.pas` (`chutes.js`), réglés par `GS.EC` (`n` pas de `p`, premier pas à `t0`, durée `d`, `fin` facultatif) ou `ec` dans `FINS`. `dl` dans `FINS` : le délai avant qu'il se libère.
