# Chapitre IV : blessures de la Sentinelle et des Frères, codées
Validé par Kevin sur planche (« je valide tout », 23 déc. 2026, 13 h 18) : `docs/decisions/2026-12-23-blessures-v2.md`, planches `c4-sentinelle-blessures-2.html` et `c4-freres-blessures-2.html`. Ni PV, ni timing, ni sort ne change.

## Ce qui se voit
- **Sentinelle, rage 1** : le heaume s'ouvre, le col et la tassette sautent, elle s'affaisse sur son épée. **Rage 2, ou contre de l'ultime sans rage 2** : plus de visage, l'épaule nue, la poitrine, le bras et la jambe ouverts sur du vide et du gel. Les morceaux restent au sol.
- **Frères, version légère** : un cristal du dos sur deux et le bord de la pèlerine à la rage 1 ; les derniers cristaux et une déchirure plus haute à la rage 2, ou au contre de l'ultime. Corps, capuche, bras et robe entiers.
- Le choc court d'un Frère au suivant, sur toute la terrasse ; ceux qui arrivent ensuite portent déjà la marque.
- Les défaites partent du dernier état. La Sentinelle se redresse en se dégageant ; la cape perd les lés de l'épaule arrachée, le reste pend toujours à la garde.
- À demi affaissée quand elle frappe, pour que ses gestes restent lisibles ; tout à fait entre deux figures.

## Corrigé au passage
- La fissure du heaume était déjà peinte sur l'armure intacte.
- À l'ultime de la phase I, les bras du dernier Frère disparaissaient (`F.ult.t0` manquait).

## Où
- `23-p1-blessures.js` (`FB`), appelé par `BR4` ; état dans `b.bl`, `b.tB`, `b.jets`, posé par `marque()` (`22-p1-logic.js`) ; `F.bl` pour les Frères à venir.
- `34-p2-blessures.js` (`PL4`, dans la fermeture `SE4`) ; état dans `S.g.bl`, `tS`, `tB`. `PL4.P` donne la place d'un point du harnois plié.
- Mémoire : les pièces blessées se cuisent entre deux figures (`cuisineP2`, listes `L1`, `L2`, `LF` de `PL4`), peu avant de servir ; `PL4.allege` rend celles de l'entrée, puis celles d'avant chaque blessure. Buste et gel cadrés au plus juste. Calques de la phase II, en Mo, avant puis après : entrée 27,0 / 26,2, combat 27,0 / 25,8, rage 2 26,0 / 24,8.
- Retirés, remplacés : `Q.fendu`, `Q.bout`, `SE4.bout`, `BRK`, `HOLE`, l'épaulière proche dans la défaite.

## Coût
Serveur sans carte graphique, 960×540, ms par image (médiane / 95 %), avant puis après. Jamais mesuré sur Redmi.

| Scène | Avant | Après |
|---|---|---|
| Trois Frères intacts | 27 / 32 | 29 / 33 |
| Trois Frères, rage 1 | 31 / 35 | 32 / 38 |
| Trois Frères, rage 2 | 30 / 34 | 32 / 35 |
| Sentinelle intacte | 19 / 20 | 19 / 20 |
| Sentinelle, rage 1 | 19 / 20 | 20 / 22 |
| Sentinelle, rage 2 | 20 / 22 | 21 / 25 |
| Sa défaite | 25 / 32 | 25 / 34 |
