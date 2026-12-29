# Chapitre V · journal

- Créé depuis `tools/modele-chapitre/` (`python3 tools/nouveau_chapitre.py`).
- 25 déc. 2026 · Base du chapitre et phase I codées depuis les planches. Combat commun `combat5`, dessins cuits à leur premier usage, marche calculée peu à peu. Pas essayé sur le Redmi.
- 26 déc. 2026 · Phase II codée (`30` à `36`, `85`, `86`). `combat5` accepte une ouverture double (`ts2`, `hit2`), un retour en garde propre au boss (`retour`, `reste`, `echoue`). Touches de pinceau tracées par lots (`touches`). Pas essayé sur le Redmi.
- 26 déc. 2026 · Phase III codée, ses deux parties (`40` à `49`, `87` à `89`). `combat5` accepte plusieurs corps et deux parties (`corps`, `attente`, `revient`, `fente`, `depart`, `note`, `vaincu`). Pas essayé sur le Redmi.
- 26 déc. 2026 : intro (81), fin (89) et menu (61) repris des planches validées. `CINE5.garde` rend les pièces d'un plan au suivant ; le menu a sa salle haute (`S1.salle(600)`). `tests/ch5-cines.js` les joue en entier.
- 26 déc. 2026, relecture : `bouge5()` (18-jeu.js) dit si l'image peut trembler ; tout nouvel éclair plein écran se multiplie par `LB.access.voile()`.
- 26 déc. 2026, reprise du rendu : cendre par `K5.tas` / `K5.monceau`, fer par `K5.tore`, ombres au sol par `K5.ombre` (fondues, jamais une ellipse nette), jour au bord fondu par `D5.penombre`. La tour vue de près est dans `81-cine-tour.js` (`TOUR5`).
- 26 déc. 2026, chambre : tout meuble par `MEUB5` (`40-p3-meubles.js`), bois par `veines` et `arete` (`TOIT`), mur taillé par `tailleMur`. Un tas qui monte pendant un sort se cuit une fois (`tasC`).
- 26 déc. 2026, escalier : `D5.peau`, `balafre`, `cavite`, `pas`, `K5.arete` ; tout débris de pierre par `caillou5` (31), ombre au sol par `K5.ombre`.
- 26 déc. 2026 : leçon Percer (`enLecon`, `delai`, `lecon()` dans `20-combat.js`) : en phase I, l'ouverture attend l'appui jusqu'à la première réussite.
- 26 déc. 2026, dehors : nuages `D5.nuee`, crêtes `D5.crete`, cendre qui se détache `D5.lache`, nappe au sol `CINE5.rase` (garder la pièce `rase5`). Dans `X5.lieu`, nuages et crêtes sont deux pièces (`x5n`, `x5c`), le ciel est un simple dégradé.
- 26 déc. 2026, débris : `CAIL5.r` (31) dit la pierre des débris, posé par `arriere()` de chaque décor ; fente dans un mur par `D5.felure(c, points, demi-largeur, graine)`.
- 26 déc. 2026 : tours lointaines reprises (docs/decisions/2026-12-26-tours-lointaines.md).
- 26 déc. 2026 : cendre qui vole = `LB.voiles` (commun, `traine:1`) ; `R5`, `tour5`, `cretes`, `nues`, `plaine5` sont dans `LB.vol`. Attention : `K4.R.pierre` (bleu du givre) n'est pas `K5.R.pierre`.
- 26 déc. 2026 : poudre en mouvement = `bandeC` (18-jeu.js) et `CD.nuage` ; flocon de cendre = `LB.vol.eclat`, jamais un losange ; poussière d'un coup = `LB.impact.T.mat` (tons du chapitre) ; avant-plan au ras du sol = `D5.bande(f, k, y0)`, qui ne cuit que le bas du décor.
- 26 déc. 2026 : `TENU5.choc` = secondes depuis qu'un sort à boule a touché le Veilleur, dôme cédé ; `creve5` le dessine, `referme` ramène sur lui ce qui tenait au dôme. Une vague (`CD.vague`) reçoit le vrai cercle du dôme, jamais un creux plus large.
- 26 déc. 2026, symboles tissés : `10-desenchaine.js` : tabard à plis et emblème tissé (`EMB2`, `LB.tisse.etoffe`).
- 26 déc. 2026, raccords (docs/decisions/2026-12-26-raccords-c5-c6-bis.md) : clé de l'arc = `cleMuette6`, fers = `crochet6`, `anneauMur6` (communs), `muet` retiré d'ici.
- 26 déc. 2026, tenirs (docs/decisions/2026-12-26-tenirs-image-du-coup.md) : cendre qui l'engloutit = `sous5` (entière, juste derrière lui) puis `fondu(c,voile5(),…)` devant ; jamais `globalAlpha` seul, les couches de `CD.vague` s'additionnent et le cachent.
- 26 déc. 2026, relecture en images (docs/decisions/2026-12-26-relecture-c4-c6.md) : `capeVive` et `teteVive` font respirer le vieil homme ; `sursaut` lit les chocs de `p.sec` (force 9 et plus), `o.pr` = bras devant le visage.

- 27 déc. 2026 : maisons, puits et lampadaire en vrai volume (`LB.vol.croisee`, `huis`, `poutre`, `LB.bois`) ; docs/decisions/2026-12-27-maisons-en-volume.md. Dernier plan du C5 et porte du C6 : mêmes stalles, statues, corps, à changer ensemble.
- 27 déc. 2026, volume (docs/decisions/2026-12-27-tours-cour-clocher-en-volume.md) : le village du dernier plan se range par `LB.vol.ranger6` ; mêmes lignes dans src-c6-scenes/films.js, à changer ensemble.
- 27 déc. 2026, mains (docs/decisions/2026-12-27-mains-personnages.md) : mains du vieil homme = `LB.mains`, ton `argente`. Lanterne : `tient` partie 1, la lanterne, `tient` partie 2. Assis, la main se calcule depuis la lanterne.
- 28 déc. 2026, lumière commune (docs/decisions/2026-12-28-lumiere-commune.md) : `KC5.clarte`, rayons, trait du toit, `CA.lueur`.
- 28 déc. 2026, chambre dans le bois commun et barre du géant en volume (`docs/decisions/2026-12-28-c5-chambre-masse-c6-oeil.md`) : meubles dans `40-p3-meubles.js`, barre dans `10-desenchaine.js`.

- 28 déc. : Cendre-Argent, prise et poignée refaites (GT.geo ; `brut` dans vise). Poignée : 12-cendre-argent.js.

## 29 déc. 2026, relevé de l'œil neuf (cinq défauts des boss)
- Bras lointain du géant endormi (`BR`, 21-p1-plans.js ; `bras3`, 18-jeu.js) : coude toujours au-dessus (`s:1`), haut du bras plus sombre que le mur, sinon il s'y perd et le bras a l'air coupé. `jaillit` : la cendre saute où il sort. Scène de fin : même pose que `BAS` (`ex`, `ey`), et l'autre bras sort de la dune en fondu (toile 13).
- L'Argenté : `avantVu` (13-argente-vif.js) tend le bras de la lanterne juste assez pour qu'elle ne cache pas l'avant-bras.
- Cendre-Argent : `GL.dalle` porte l'épée devant elle (`gx:-30`), bras tendu ; levée à 72, sous le visage.
- Mort du vieil homme : `corpsV` dessine le corps avec `bl:2`, sans la cape perdue.
- Phase II : la masse debout toute seule est plantée exprès (31-p2-jeu.js), rien changé.
