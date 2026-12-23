# 2026-12-23 · Blessures refaites, C1 à C4

Validé par Kevin (« je valide tout », 23 déc. 2026, 13 h 18 à Paris). Remplace le dessin de `2026-12-22-blessures-rages.md` ; ses cinq règles restent valables. Relevé de départ : `docs/planches/blessures-releve-c1-c4.md`.

| Boss | Rage 1 | Rage 2, ou ultime | Planche |
|---|---|---|---|
| C1 P1 Colosse | épaulière, genou et tibia ouverts sur la braise | flanc arraché, corne cassée, lanière tombée | `c1-blessures-2.html` |
| C1 P2 Colosse | brassards brûlés, la pierre des avant-bras éclate d'un côté | cuirs des hanches, cuisse ouverte, ailes crevées | `c1-blessures-2.html` |
| C2 P1 la Voix | une facette du miroir, la pointe de la capuche et la manche partent, la robe s'ouvre par le bas | un côté du miroir et de la capuche parti, robe fendue jusqu'à la gorge, trois cordes sur cinq rompues | `c2-voix-blessures-2.html` |
| C2 P2 l'Ancien | le bras proche perd sa tôle, pistons à nu, un tuyau crevé | torse ouvert (les barreaux restent), une roue pend, chaîne de l'ancre cédée, il s'appuie sur son harpon | `c2-ancien-blessures-2.html` |
| C2 P3 la Sans-Fond | manteau arraché depuis l'ourlet, deux bras tranchés, trois crocs cassés | haut du dôme cédé, un œil perdu, quatre bras tranchés | `c2-sans-fond-blessures-2.html` |
| C3 P1 les Égarés | une grande racine et l'écorce du dos, la chemise reparaît | toutes les racines, le bois du visage s'ouvre | `c3-egares-blessures-2.html` |
| C3 P2 le Chef | une ramure brisée, dos du manteau arraché, masque fendu, un bras sans écorce | les deux ramures, la moitié du masque, dos ouvert jusqu'aux côtes de bois | `c3-chef-blessures-2.html` |
| C4 P1 les Frères | un cristal sur deux, bord de la pèlerine déchiré | derniers cristaux, déchirure plus haute | `c4-freres-blessures-2.html` |
| C4 P2 la Sentinelle | heaume ouvert, col et tassette arrachés | plus de visage, épaule nue, poitrine, bras et jambe ouverts | `c4-sentinelle-blessures-2.html` |

## Règles
1. Après chaque rage, le corps, l'armure et la posture changent. La cassure part d'un bord, change la silhouette et montre ce qu'il y a dessous.
2. Le choc se voit : des morceaux volent, retombent et restent au sol, le boss recule. L'écran tremble au choc, puis s'arrête.
3. Un membre blessé garde sa masse : jamais réduit à des os.
4. Rien ne guérit d'une phase à l'autre, cinématiques et défaites comprises.
5. **Exception, les Frères de givre** : on ne cherche pas à les exploser. Corps, capuche, bras et robe restent entiers. Ceux qui arrivent après une rage portent déjà ses marques.

## Au codage
- Ni PV, ni timing, ni sort ne change.
- C1 : cuire aussi les vues du demi-tour de la phase III.
- C2 : la tour (`48-p3-tour-pieces.js`) reprend les pièces cassées de l'Ancien. Partir de la version du mécanisme central corrigée avec ses défaites. Alléger la Sans-Fond : 2 à 7 ms de plus par image au dernier état.
- C3 : ajouter les états cassés des Égarés à la cuisson d'avance (`PREP`).
- C4 : la fissure du heaume se dessine déjà sur l'armure intacte (`armure()`), à corriger. La défaite de la Sentinelle part de son dernier état.
- Coûts mesurés sur serveur sans carte graphique, jamais sur Redmi.
