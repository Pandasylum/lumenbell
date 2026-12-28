# C7 : symboles, lustres, globe, contours, et une seule dorure pour tout le jeu

Kevin, 28 décembre 2026 : « Symboles, lustres, globes et contours qui font autocolant ou l'effet dorée qui fait bizarre », puis « les effets dorée aussi », puis « beaucoup de boss ont ce soucis de tubes jaunes à faire surveiller dans défaut ». Devant les reprises et la nouvelle dorure : « C7 ok ».

Planches validées : `docs/planches/c7-or-et-symboles.jpg`, `docs/planches/dorure-commune.jpg`.

- **Dorure** : une pièce commune, `LB.laiton` (`shared/js/33-laiton.js`) : filet, rivet, bague, bord de médaillon. Laiton terni et plat, tranche, ombre, usure, reflet court et cassé. Jamais un tube jaune ni une boule à point blanc. On ne la recopie pas.
- **Contours** : plus de filet doré autour d'un arc, d'une fenêtre ou de la grande porte ; la pierre fait le bord.
- **Symboles** : forgés en relief dans un médaillon creusé dans le mur ; dans les vitraux, en morceaux de verre sertis.
- **Lustres, globe, coupes, rampe, ailes de la salle VI** : de vraies pièces, avec épaisseur, chaînes et attaches.
- Places, sorts, temps et zones inchangés.
- `tests/pieces.js` refuse un tube ou une boule neufs. Ceux qui restent (boss des C4 à C7, Hub) sont comptés dans `tests/pieces.json`, clé « tube » : un lot à part.
