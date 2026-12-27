# C7 phase III, les sorts de l'Umbryn (planches)

`python3 build.py 1|2|3 [sortie.html]` construit `../c7-umbryn-partieN.html`. Rien n'est dans le jeu.
Lire d'abord `PLAN.md` (sorts, gestes, temps), puis `A-CORRIGER-AU-CODAGE.md` (petits défauts connus).

- `corps.js` : la salle, ses fils, sa main, la colonne d'ombre, le puits qui déborde. `matiere6.js` : ses matières, tirées de `LB.matiere`.
- `encre.js` : les ombres des géants (vrai dessin de `src-c7-communs/geants.js`) en encre noire et violette, bords qui s'effilochent, fin qui coule.
- `esprit.js` : ce que fait notre esprit, toujours pieds au sol. `temps.js` : les coups. `partieN.js` : les fiches. `loyal.js` : le Veilleur inconnu (partie 1).
- Le corps du Premier vient de `src-c7-p2/` (manteau, retouches) ; il ne se corrige que là.

Règles de la phase : partie 1, nos coups ne cassent que les fils, jamais le Premier ; partie 2, il se bat avec nous et l'Umbryn est blessé, ses plaies restent ouvertes.
- `esprits7.js` (E7) : au final, chaque ancien Veilleur revient en esprit géant fait de son élément (Kevin, 26 déc., « un esprit de leurs éléments qui reprends les codes »). Le dessin vient de FA (`src-c7-communs/fantomes.js`), jamais refait : `mue` change chaque point en matière. `python3 build-esprits.py` construit `../c7-esprits-final.html` (plans : `esprits-plans.js`) et y remplace l'aidant de l'attaque 1 ; `build.py` n'est pas touché.
- `cloche7.js` (CL7) : la grande cloche du sommet, avec son galbe, sa lèvre épaisse, son creux et son battant. Signes et profil lus dans `src-umbryn/sommet7.js`. `CL7.scene(c,t,s)` la pose dans la salle brisée (partie 3) : elle flotte, sent les chocs de l'attaque (`F.sec`), s'écarte quand l'œil avance, revient au-dessus du puits quand il se ferme (le choix). Place et taille : `place`. Parties 1 et 2 : `SL.cloche`, même dessin, pendue sous le dôme et éclairée par la lune. Tout est branché dans `build.py` (`cloche`, `cloche7`) ; rien à appeler dans `partieN.js`. Le `ba` d'une attaque s'ajoute au flottement, réduit de moitié.
- `gestes7.js` : ce que les parties 2 et 3 partagent (sa grande main `main7`, dalles, blocs, poussière, recul par appui). `main7.js` : le dessin de cette main.
- `partie2.js`, refaite le 27 déc. 2026 au niveau de la partie 3 : `frappee` (elle reçoit un coup), `mene` (elle manie un géant), `arret` (arrêt court d'un choc), `cam` (caméra d'un sort), `reste` (ce que le sort laisse au sol), `bris` (la voûte s'ouvre selon `usure`, de 0 à 5, jusqu'à la salle ouverte de la partie 3).
- Port de tête du Premier (partie 2) : `droit` dans `partie2.js` reprend sa tête et ses épaules à chaque pose. `a` négatif le penche vers l'Umbryn : sans ce rattrapage, sa tête part en arrière et il regarde le ciel. Après un coup, toujours finir par `PIED`, dans les clés du contre (celles du sort s'arrêtent au contre).
- Peau de la grande main (`main7.js`, `peau`) : celle de son corps, avec ses pièces (`fus`, `ride`, `pores`, `perle` d'`umbryn.js`), et le même filet de lune pâle. Pas de liseré violet (Kevin, 27 déc. : « La main n'a pas tout à fait la couleur et la texture de L'Umbryn »). Tout ce qui sort d'elle prend cette peau.
