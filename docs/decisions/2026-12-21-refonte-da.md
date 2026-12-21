# Refonte graphique de tout le jeu (21 déc. 2026)

Décision de Kevin : « refonte totale de tout le jeu […] vivant, beau, lumineux, mouvement, fluidité, sort, contre, boss, veilleur, intro, outro, menu, hub ». Référence : `docs/planches/c1-p1-da-plus.html` (validée ; sources `src-c1-p1-da-plus/`, à appliquer sur le commit 524d081).

## Ordre des lots (validé)
1. Socle : P1 du C1 et commun (`shared/`). Essai sur le Redmi avant la suite.
2. C1 : P2, P3, menu, cinématiques. 3. Hub. 4. C2. 5. C3. 6. C4, codé directement à ce niveau.

## Méthode, pour chaque lot
1. **Une vraie lumière.** Une source froide dans le décor (la lune du C1), une source chaude (lanterne, feu du boss). Elles éclairent le sol dalle par dalle (`LB.da.nappe`) et portent les ombres. Pas de halo ajouté.
2. **De la matière.** Touches de pinceau dans la forme (`LB.da.matiere`), arête claire côté lumière, creux sombre dessous. Cuite dans les calques, jamais refaite par image.
3. **Du feu et des traînées communs** : `LB.fx.jet`, `langue`, `ruban`, `trainee`, `filet`. Un chapitre change les tons, pas la forme.
4. **Sorts et contres fluides.** Le sort naît du boss et suit un trajet continu ; le contre part du geste du joueur. Aucun saut, aucune apparition. Fenêtres, rythme, dégâts et PV ne changent pas. Détail : « Fluidité » dans `docs/PRINCIPES.md`.
5. **Redessiner, pas retoucher.** Une pièce jugée faible est refaite en entier, planche avant/après d'abord (leçon du Veilleur, 21 déc.).
6. **Cohérence.** Une mécanique a un seul fonctionnement et un seul code ; seule la matière change. Un objet redessiné l'est partout : combats, menu, cinématiques, hub.

## Contrôles mobiles (dans le rapport de chaque lot)
- Temps par image avant et après, mêmes conditions, dont le mode économe (`LB.lowMem`) : il doit continuer à alléger le nouveau rendu.
- Rendu en téléphone paysage (915 × 412) : lisible, rien de rogné, dont le menu.
- Mémoire des calques : `DPR=2 LOOPS=1 node tests/mem-probe.js all`, avant et après.

## Éléments communs à vérifier à chaque lot
| Élément | Où | Règle |
|---|---|---|
| Bouclier du bloquer | `LB.drawBlock` | un seul dessin |
| Dôme du tenir, dôme brisé | `LB.drawDome`, `LB.domeCrush` | un seul dessin |
| Tenir / relâcher, fatigue | `LB.HERO_T.release`, `LB.hero` | mêmes durées |
| Vortex | C3 : `noyau`, `noyauDessus` (`26-fx.js`), `vortex` (`48-p3-fx.js`) ; à remonter dans `shared/` avant de servir au C4 | voir plus bas |
| Parfait et critique, temps forts | `LB.parfait`, `LB.fx.temps` | un seul signal |
| Feu, comètes, traînées | `LB.fx` | tons par chapitre |
| Veilleur, lanterne, bâton | `shared/js/20-watcher.js` | bâton à longueur constante |
| Tours de l'ordre | Hub et cinématiques | tour découverte dans son thème, sinon ombre commune |
| Cloches | décors, contres, fins | le modèle refait remplace l'ancien partout |

## Vortex : l'élément absorbé
Fonctionnement unique : ce que le sort envoie quitte sa source en continu et forme la boule ; pleine, elle tremble et se fend ; on relâche, elle éclate. L'élément aspiré est celui du sort, dessiné comme en jeu.

| Chapitre | Sort | Élément absorbé | État |
|---|---|---|---|
| C1 | aucun relâcher | | rien à faire |
| C2 | tenir seulement (faisceau, vague, mur d'eau) | | pas de vortex |
| C3 P1 | villageois | feuilles mortes | fait, à revoir au lot C3 |
| C3 P2 | marcheurs ; boule | brins de liane ; brins de ronce | fait, à revoir |
| C3 P3 | égarés | flamme de leurs bougies | fait ; la flamme doit quitter la mèche en continu |
| C3 P3 | ronces ; ronde ; vesse-de-loup ; lucioles ; bois | ronce ; feuilles ; spores ; lucioles ; écorce | fait, à revoir |
| C3 P3 | charge fleurie ; rage 2 du cerf | pétales de la ramure ; pétales lancés | fait, à revoir |
| C3 P3 | brame, rage 1, dernier assaut | souffle, poussière | fait, à revoir |
| C4 P1 | mur de glace, grosse boule | givre du mur, de la boule | à coder |
| C4 P2 | ombre aspirée | l'ombre qui rampe | à coder |
| C4 P3 | larme d'encre ; étoile avalée ; souvenirs | encre ; lumière de l'étoile ; lettres | à coder |

## Lot 1 : mesures (serveur sans carte graphique, téléphone paysage, médiane)
- P1 au calme 38,5 → 38,4 ms ; pendant le souffle 38,1 → 38,8 ms. Pas mesuré sur le Redmi.
- Calques du C1 (Mo) : P1 49,0 → 37,3 ; P2 53,8 → 53,2 ; P3 75,5 → 73,0 ; menu 103 → 102,1.
