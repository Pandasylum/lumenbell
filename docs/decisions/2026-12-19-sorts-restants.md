# Sorts restants du C2 et du C3 : éclats de la Voix, bras de rage, ronces du Semis

Date : 19 décembre 2026. Validé par Kevin sur planche (« parfait valide ») : `docs/planches/sorts-restants-c2.html`, `docs/planches/sorts-restants-c3.html` (sources `docs/planches/src-sorts-restants/`).

## Ce qui change (dessin seul)
- **C2, la Voix.** L'éclat de miroir est une lame de verre peinte (tranche, face aux tons du grand miroir, facette de lune, reflet violet de la Voix), sans halo. Pendant qu'il vise, son fil s'allume en violet de la queue à la pointe ; il sort du miroir en vrille et part avec un sillage taillé. Esquivé, il plonge dans l'eau devant le Veilleur, là où tombe le plouf. Le miroir se fêle depuis le centre jusqu'à l'éclatement, puis tombe en morceaux de verre. Le miroir traversé par la danse se teinte de violet. Miroirs flottants de la salle et éclats autour de la Voix : même verre. Réglages : `MIR_FX` (`38-spells.js`).
- **C3, rage de la masse.** Bras-racines en volume (trois tons, liseré de lune, nœuds, grandes épines pâles, bras de l'arrière plus sombres). La sève est une fissure à cœur clair qui avance vers la pointe et l'atteint au coup. Main plantée : mottes et ombre de contact. Cassure : bois clair. Réglages : `RACINE_FX`, `rubanV` (`26-fx.js`), `armQ` (`38-p2-render.js`).
- **C3, ronce du Semis** (et bourgeon de la ronce jetée) : tons des ronces du bois (`RONCE_FX`), crochets pâles, goutte de sève aux pointes, terre fendue.

## Ce qui ne change pas
Durées, positions, fenêtres, sons. La poche de sève au sol (`groundTell`). Les plafonds de `tests/da-baseline.json` baissent (halos retirés).

## Note
Les planches se construisent sur le site d'avant cette PR (les accroches de `patch.py` visent l'ancien dessin).
