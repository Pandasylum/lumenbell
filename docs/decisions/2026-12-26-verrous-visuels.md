# Verrous visuels : ne plus faire répéter Kevin

Demande de Kevin (26 déc. 2026, 15 h 08 UTC) : « Trouve moi une solution pour que toute ces demandes incessantes soit fixe. Pas normal de refaire x fois la même chose. » Puis : « Ça englobe plein de chose : da, effet en jeu = décors, effet des sorts, perspective, animation, effets qui fait pas cole, tout ce que je répète h24 » et « faut aussi vérifier que tout ce qui est commun le soit ». Rien ne change à l'écran ni au jeu.

## Ce qui est en place
1. **Pièces** (`tests/pieces.js`, données `tests/pieces.json`, images `docs/catalogue/`) : échoue si un chapitre ou une planche redessine une pièce validée, écrit son propre feu, cerne un tracé de noir, contourne une pièce commune, ou si une pièce commune neuve n'est pas employée par tous. Les écarts d'aujourd'hui sont comptés et tolérés ; ils ne peuvent que baisser.
2. **Images de référence** (`tests/references.js`, `tests/references.json`, `tests/references/`) : 217 images des Chapitres I à IV, chacune liée aux mots de Kevin et à la décision qui les cite. Une image qui change échoue ; la remplacer demande un nouvel accord cité, contrôlé par rapport à la base de la PR. C5, C6 et effets communs : à prendre après leur fusion.
3. **Gros plans** (`tools/gros-plans.js`, `docs/FICHE-VISUELLE.md`) : une commande par scène, une fiche remplie par un fil qui n'a pas dessiné.
4. **Une page** : `docs/DA-REGLES.md`, six sujets. `docs/VFX-DIRECTION.md` y est fondue (archivée).

Accords cités par le catalogue : métal, 15 h 37 UTC, « effet chaîne, crochet 100% mieux » ; feu et explosion, 14 h 44, « effet de feu et d'explosion tres beau, on part sur ce modèle? eau, glace, plante ect à mettre sur ce modèle » ; vortex, « vorxte inclu » ; vagues mélangées, 15 h 29, « Oui, bien la » ; glace, plante, foudre et vortex validés à 15 h 25 ; décor, « c'est le jour et la nuit, tellement mieux » ; mains, « exactement ce que je veux » ; blessures, « c'est ça que je veux ».

## Preuve sur les vrais défauts du 26 décembre
| Défaut | Vu par | Résultat |
|---|---|---|
| Feu refait pour la planche du Colosse (d044bfb) | pièces | **vu** : `fournaise`, `flamme`, deux rampes de feu |
| Chaîne de la même planche | pièces | **pas vu** : elle reprenait une chaîne du jeu, repeinte en feu |
| Piliers de la salle du Colosse abîmés par une retouche (3fa9c267) | images | **vu**, outil rejoué sur les images de la salle avant et après : 39 carrés changés pour un seuil de 3, aux chapiteaux. Le C7 n'est pas encore dans les références |
| Crochet et anneaux du C6 cernés de noir | cerne | **vu** pour le crochet, l'anneau du mur et les anneaux scellés au sol ; **pas vu** pour le collier, dont la couleur est calculée |
| Le même crochet | gros plans | **visible** au premier regard sur les carreaux, si quelqu'un regarde |

## Ce qui reste invisible
- Un défaut présent dès la première image : l'ordinateur voit qu'un dessin a changé, pas qu'il est laid. Perspective, raccords, animation, effet collé : l'œil, sur la fiche.
- Ce qui n'a pas d'instant de référence, un mouvement entre deux instants, une ligne d'un pixel.
- Une copie sous un nom sans rapport et sans couleurs de feu ; un cerne dont la couleur est calculée.
- Une planche en une seule page sans dossier `src-…` : rien ne la lit.

## Réglages
Image de 480 × 216, 2,7 Mo en tout. Une image a changé si trois carrés de 8 × 8 bougent de plus de 6 sur 255 ; à cinq reprises, machine chargée comprise, aucune fausse alerte. Une différence est rejouée avant d'échouer. Le lissage des lettres est imposé au navigateur (`--font-render-hinting=none`) : sans lui, six titres sur 217 images changeaient dans la CI. Une chaîne grossie de 15 % ou une tour élargie de 8 % est vue. Coût : une image de sort ou de scène validée exige un accord à chaque changement voulu, y compris quand un effet commun change partout.

## Tenir et relâcher (ajout du 26 décembre, 16 h 40)
Kevin, 16 h 20 : « Le fonctionnement tenir et relâcher est bien noté dans le commun ? » Oui pour la règle, les suites et les PV (`docs/GRAMMAIRE-SORTS.md`, `tests/tenirs.js`) ; l'image s'en écarte à 14 endroits, corrigés dans un autre lot. La page de règles et le catalogue disent maintenant les quatre images à voir.
- `tools/tenirs-images.js` photographie chaque tenir dans tous ses cas ; on regarde à l'œil. Un test qui compte les pixels entrés dans le dôme a été essayé sur 131 tenirs et écarté : des sorts justes, qui passent devant la vitre, y sortaient plus mauvais que le souffle fautif du C4.
- « Trop tard » : la règle écrite reste (23 décembre), le sort a déjà touché, puis le dôme éclate dès l'appui. Dix sorts du C3 qui entourent font l'inverse (`boule 2`, `semis`, `semisC`, `ronde`, `ves`, `vesC`, `luc`, `rage2c`, `ults 1`, `ults 2`) : à aligner.
- Trois contradictions de la page de règles réglées par la parole la plus récente de Kevin (sorts peints en couches, liseré sur la pierre et le bois seulement, halo de la seule lanterne).

## Comparaison sans l'effet de la compression (26 déc. 2026, soir)
L'image gardée est compressée. Un grain de deux tons, invisible, suffisait à faire « changer » de 4 à 18 carrés, et le souffle du C4 a échoué dans la CI sans que rien de visible n'ait bougé. Chaque photo est maintenant reprise cinq fois avec ce grain ; un carré ne compte que s'il change dans toutes les prises. Mesuré sur huit images du C4 : 0 ou 1 carré au lieu de 4 à 18. Les seuils (6 sur 255, trois carrés) ne bougent pas, et les vrais changements de la PR 688 au C4 sont tous revus, le plus petit à 4 carrés. Pas rejoué : l'essai de la chaîne et de la tour.
