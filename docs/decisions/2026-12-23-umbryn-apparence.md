# Apparence de l'Umbryn (Chapitre VII)

Validé par Kevin le 23 déc. 2026 (1 h 14, « ok je kiff »), sur la planche `docs/planches/umbryn.html` (sources `docs/planches/src-umbryn/`). Rien n'est codé dans le jeu.

**Secret de fin de jeu** : ni promo, ni menus, ni devlog. Son nom n'apparaît jamais à l'écran.

## Retenu : le Marionnettiste
- Un géant sorti d'un puits au centre de la tour, une seule fente du front au ventre, bordée de dents.
- Un œil en éclipse : disque noir, anneau blanc. Une barbe de bras mous, une couronne de sept pointes dont une cassée.
- Quatre bras : deux agrippent la margelle, un tient le Premier par des fils, un reste pris dans la dernière chaîne. Les autres chaînes sont rompues.
- Dans son ventre, six lumières déjà mangées, aux teintes des chapitres I à VI. Le blanc du Premier remonte par les fils.
- Peau détaillée comme celle de la forme finale, à la demande de Kevin (1 h 36) : rides, pores, veines, maillons avalés, cornes et griffes striées.
- Les deux formes, détails et anatomie compris, validées à 2 h 01 (« nickel, rien à dire »).
- Anatomie (Kevin, 1 h 42 : « attention au détail : tentacule pas connecté, position réalisable »), pour les deux formes : chaque tentacule a sa racine visible ou cachée derrière une matière (trou du puits, menton, salle) ; épaules fondues dans le flanc, coudes à rotule ; bras et doigts de longueur fixe, jamais étirés ; les doigts géants partent d'une même paume.
- Matière : encre presque noire, contour donné par la lumière blanche. Il se détache ainsi du violet du Chapitre VI.

## Scènes de la planche
1. Il le tient : le Premier pendu à ses doigts.
2. Il sort du puits : les mains, la couronne, puis le Premier est relevé.
3. La cloche sonne : l'œil et le ventre se ferment, les fils se détendent. Aucune plaie, rien ne le blesse.
4. Seul face à lui : il lâche le Premier, l'éclipse se ferme, les autres yeux s'ouvrent, les tours s'éteignent, la lanterne du Veilleur vire au blanc.

## Phase finale : la forme finale
L'Umbryn est validé par Kevin le 23 déc. 2026 (1 h 28, « OMFG géniux »), sur la planche `docs/planches/umbryn-plus.html` (mêmes sources). **La salle** : disposition validée à 1 h 39, puits sous la cloche ; peinture validée à 2 h 30, c'est le sommet de combat (« la salle de la possession », planche `c7-possession.html`). La forme finale y est installée :
  - son œil prend exactement la place de la lune, même centre, même rayon (Kevin, 2 h 38 : « l'oeil de l'ulbryn partie 2 devait remplacer la lune ») : elle devient éclipse, le disque noir grandit, puis s'ouvre ;
  - tout est détruit autour, ses deux mains bien visibles (Kevin, 13 h 11 : une version aux murs encore debout refusée, « on a perdu beaucoup ») : la salle n'est plus qu'un morceau de sol entre ses doigts, une colonne, des moignons, des pans de mur suspendus ; le puits reste ouvert et trois de ses bras en sortent. Le trône a disparu avec l'alcôve ;
  - les débris volent, « ça ne me gêne pas », mais avec du volume (Kevin, 13 h 17 : « on dirait juste des images fixes ») : vrais blocs épais qui basculent, éclairés du côté de l'œil ; il les aspire en spirale, les cloches les repoussent (`debris.js`) ;
  - la grande cloche flotte légèrement, ses deux chaînes rompues pendent (Kevin, 13 h 20 : « bizarre de la voir tenir comme ça ») ;
  - avant la rupture, la salle est celle validée le 23 décembre à 13 h 19 (alcôve à mur plat, trône, portrait du Premier) ; tout est détruit ensuite ;
  - cette reprise est validée par Kevin (13 h 23 : « trop beau »). Le septième portrait n'y est pas : sa place (au-dessus du trône) attend l'avis de Kevin.
- La dernière chaîne casse, il sort entier du puits. L'éclipse devient son œil, dans une fente géante bordée de dents ; ses mains se referment de chaque côté.
- Détails ajoutés à sa demande (1 h 28, « un peu de détails, léger ») : rides, pores, veines, maillons avalés par la chair, entailles des doigts, stries des griffes et des crocs. Validés à 1 h 36 (« parfait »).
- Trois scènes, avec la barre des temps : la dernière chaîne (24 s), face à l'œil (18 s), les cloches répondent (14 s).

## Non retenues
L'Éclipse (un soleil noir en œil) et le Serpent sans fin (enroulé autour de la grande cloche). Restent en silhouette sur la planche.

## Reste ouvert
- Le Premier de cette planche est provisoire : son dessin vient avec sa propre planche.
- Sorts, rages, PV et cinématiques du Chapitre VII.
- Fluidité : 14 à 39 ms par image sur un serveur sans carte graphique (1199 px), jamais mesurée sur le Redmi.
- Forme finale : `sommet7.js` et `salle7.js` sont des copies de la salle (`src-c7-premier/`, PR 524), à reprendre si elle change ; portrait à ajouter une fois sa place validée. 45 à 57 ms par image sur le même serveur, à alléger au codage.
- `docs/LORE.md` n'est pas modifié : le puits et les chaînes rompues n'y figurent pas.
