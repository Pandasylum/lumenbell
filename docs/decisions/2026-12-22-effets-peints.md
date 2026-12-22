# Effets repeints : lave, ondes, foudre (22 déc. 2026)

Demande de Kevin (22 déc., 1 h 33) : la lave du creuset (C1 P2) à revoir avec la DA, et toutes les animations du même genre. Liste : `2026-12-22-controle-structure.md`. Planche Avant / Après : `docs/planches/coherence-effets.html`. Kevin a confié la relecture et la fusion à la Direction ; son avis reste attendu. **Durées, dégâts, instants des coups et textes inchangés.** Retour en arrière : annuler cette seule PR.

## Ce qui change
- **Creuset** : la fonte coule en corde épaisse, épouse la tête et les épaules du Colosse, file en langues, puis fige en croûte fendue de braise. Le lac éclabousse en langues rondes. Quand le Colosse ressort, la lave ruisselle de son corps (avant : une colonne en trapèze).
- **Tornade** : des langues de feu se décollent des flancs, plus de cône net. Retouche légère, le sort validé reste.
- **Pont qui cède** : bords en pierres cassées, puits peint du noir au feu, blocs taillés à facettes.
- **Lanterne au dernier rayon** : des lames de lumière et un foyer, plus de disques.
- **Cloche, glas, sonné, ondes de rage** : coups de pinceau effilés, plus d'anneaux au trait.
- **Foudre** : une seule pour la série. Orage bleu du C1 et du C3 : `LB.fx.orage`. Foudre d'or des rages, C2 et C3 : `LB.foudre`, qui remplace la copie du C2.
- **C2** : fin de la Voix (charge, jet, surcharge, éclatement du miroir), départ des contres, particules étirées par leur vitesse.
- **Carte de fin de la phase III du C2** : l'épave du nouveau Phare, telle que la mort la laisse. Le bâton de l'ancienne Veilleuse est partout celui du combat (`staffHeap` retiré).

## Code
Formes communes dans `shared/js/23-fx-kit.js` (`LB.fx`) : `onde`, `brisure`, `orage`, `eclair`, `gerbe`, `etoile`, `virgule`, `lames`, `foyer`, `coulee`, `goutte`, `nappe`, `eclabousse`. Aplats pleins ; un tampon réutilisé. Pour tout nouvel effet, partir de là : jamais d'anneau au trait, de zigzag au trait ni de disque flou.

## Mesures (serveur sans carte graphique, vue téléphone paysage 915 × 412 à 2x ; ms de travail par image, avant puis après)
| Moment | Avant | Après |
|---|---|---|
| C1 P2, creuset (rage 1 / rage 2) | 52,5 / 48,6 | 52,8 / 48,5 |
| C1 P2, dernier contre | 47,9 | 49,2 |
| C1 P1, pont qui cède | 42,3 | 42,0 |
| C1 P3, cloche / foudre | 49,6 / 67,2 | 49,3 / 67,8 |
| C2 P1, fin de la Voix | 52,3 | 26,1 |
| C2 P3, contre de rage | 46,0 | 45,4 |
| C3 P1, contre de rage | 34,3 | 34,0 |

Temps du banc (rendu forcé à chaque image) : seul l'écart compte. Le contre de rage du C3 P2, même foudre, n'a pas pu être mesuré. Mémoire des calques du C1 : 0,1 Mo de plus (le puits de la brèche), menu 66,2 puis 66,3 Mo ; aucun calque ajouté aux C2 et C3. Pas mesuré sur Redmi.

Reprise après relecture : au creuset, une seule nappe (`LB.fx.manteau`, colonnes `FD_MANT` attachées à la tête et au buste) va de l'épaule lointaine à l'épaule proche, laisse voir cornes, yeux et mâchoire, puis fige sur place ; les coulées qui touchent le lac s’y fondent (`FDN.surf`, bourrelet au contact) ; la corde sort fine du bec. Le pont casse en dalles, claveaux et moellons dans sa pierre (`BREACH`, `MO`). Plus de rai de lumière au-dessus du trou. Remesuré : creuset 51,1 → 52,7 ms, pont 50,2 → 49,4 ms.
