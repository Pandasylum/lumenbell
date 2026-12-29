# Catalogue des pièces validées

Une pièce, un dessin. On reprend la fonction, on change la couleur au besoin, on ne redessine pas : ni dans un chapitre, ni dans une planche. Contrôle : `node tests/pieces.js` (données : `tests/pieces.json`). Règles : `docs/DA-REGLES.md`.

| Pièce | Image | Dessin à reprendre | Accord de Kevin |
|---|---|---|---|
| Crochet, anneau, platine : vieux fer rouillé | ![](fers.webp) | `shared/js/33-bati.js#crochet6`<br>`shared/js/33-bati.js#anneauMur6`<br>`shared/js/33-bati.js#anneauSol6`<br>`shared/js/33-bati.js#platine6`<br>`shared/js/33-bati.js#tige6` | « effet chaîne, crochet 100% mieux », 2026-12-26 |
| Anneau au nom effacé, main du Colosse | ![](anneau-nom.webp) | `shared/js/33-anneau.js` | « anneau oui », 2026-12-27 |
| Chaîne : maillons posés un à un | ![](chaine.webp) | `shared/js/33-chaine.js#fil` (`LB.chaine`)<br>`ch1-ember-bridge/26-boss-body.js#chaine` | « effet chaîne, crochet 100% mieux », 2026-12-26 |
| Dorure : filet, rivet, bague, bord de médaillon | ![](dorure.webp) | `shared/js/33-laiton.js` (`LB.laiton`) | « C7 ok », 2026-12-28 |
| Pierre sertie et relief ciselé | ![](joyau.webp) | `shared/js/33-joyau.js` (`LB.joyau`) | « Parfait », 2026-12-28 |
| Bronze des cloches | ![](bronze.webp) | `shared/js/33-bronze.js` (`LB.bronze`) | « le reste ok », 2026-12-28 |
| Bois, hublot, échelle, caisse, tonneau, corde, organeau | ![](bois.webp) | `shared/js/33-bois.js` (`LB.bois`)<br>`shared/js/33-objets.js` (`LB.objets`) | « Aaaah, voilà, la ça commence a être top », 2026-12-27 |
| Feu : flamme, souffle, braises | ![](feu.webp) | `shared/js/29-matiere.js` | « feu et d'explosion tres beau, on part sur ce modèle? », 2026-12-26 |
| Explosion et coup | ![](explosion.webp) | `shared/js/29-matiere.js` | « feu et d'explosion tres beau, on part sur ce modèle? », 2026-12-26 |
| Vague : corps et reflets d'origine, écume neuve | ![](vague.webp) | `shared/js/29-matiere-eau.js#vague` | « Oui, bien la », 2026-12-26 |
| Glace, givre, cristaux | ![](glace.webp) | `shared/js/29-matiere-glace.js#cristal` | « glace, plante ect à mettre sur ce modèle », 2026-12-26 |
| Ronce, liane, pousse | ![](plante.webp) | `shared/js/29-matiere-plante.js#ronce` | « glace, plante ect à mettre sur ce modèle », 2026-12-26 |
| Foudre | ![](foudre.webp) | `shared/js/29-matiere-foudre.js#foudre` | « glace, plante ect à mettre sur ce modèle », 2026-12-26 |
| Vortex du Veilleur | ![](vortex.webp) | `shared/js/39-vortex.js#make`<br>`shared/js/29-matiere-vortex.js#boule` | « vorxte inclu », 2026-12-26 |
| Pilier et voûte | ![](crypte.webp) | `ch5-ashen-vigil/09-decor-kit.js#pilier` | « c'est le jour et la nuit, tellement mieux », 2026-12-26 |
| Voûte et nef | ![](crypte.webp) | `ch5-ashen-vigil/09-decor-kit.js#voute` | « c'est le jour et la nuit, tellement mieux », 2026-12-26 |
| Porte, vantaux, ferrures | ![](porte.webp) | `ch6-the-breach/14-decors.js#porteMur` | « Ok », 2026-12-25 |
| Tour et rempart | ![](tour.webp) | `ch1-ember-bridge/22-p1-decor.js#tour` | « nickel », 2026-12-21 |
| Plaie, cassure du corps | ![](plaie.webp) | `ch6-the-breach/18-elements.js#plaie`<br>`ch1-ember-bridge/27-plaies.js#PLAIES` | « c'est ça que je veux », 2026-12-26 |
| Mains du Veilleur | ![](mains-veilleur.webp) | `shared/js/19-mains.js` | « main nickel », 2026-12-27 |
| Mains et prise | ![](mains.webp) | `ch6-the-breach/11-kit6.js#main` | « exactement ce que je veux », 2026-12-26 |
| Poudre en paquets (neige, spores), mur de poussière qui roule | ![](poussiere-debris.webp) | `shared/js/29-matiere-poussiere.js` (`LB.matiere.paquets`, `deferle`) | « Tout ok », 2026-12-28 |
| Débris de pierre : tas au sol, éclats qui volent | ![](poussiere-debris.webp) | `shared/js/33-debris.js` (`LB.pierre.tas`, `vole`, `volee`, `gravat`, `moellon`, `plaque`) | « Tout ok », 2026-12-28 |

- **Tenir et relâcher** : la cour d'entraînement (`site/src/js/09-cour-jeu.js`) montre les six cas justes : ![](tenir.webp) En haut, réussi : le sort passe par-dessus (`LB.flot`) ou tourne autour. Au milieu, sans dôme : il traverse et touche ; relâché trop tôt : le dôme se brise, puis le sort touche. En bas, `LB.vortex` : la boule grossit avec ce qu'elle absorbe, jamais pour un saut, et repart dans la tête du boss ; relâchée trop tôt, elle retombe sur lui.
- **Escalier** : aucun dessin commun validé. Le plus abouti est celui de la salle du C2 (`17-decors.js`) : ![](escalier.webp)
- **Poussière** : `LB.matiere.poussiere` et `bouffee`, une seule du C1 au C6, chaque chapitre garde sa couleur : ![](poussiere.webp)
- **Flammèche, goutte en feu** : `LB.matiere.flammeche` (`shared/js/29-matiere.js`), tête claire, queue qui traîne, bord fondu ; jamais une goutte cernée.
- **Souffle sur le dôme** (C5 et C6 ; le vent du C3 garde le sien) : `LB.passe` (`shared/js/29-passe.js`). **Lumière qui court, choc, cri, aspiration** : `LB.matiere.coule`, `lueur`, `file` (`shared/js/29-matiere-lumiere.js`) ; jamais un trait ni un anneau.
- **Vraie lumière** (choc, son, rayon, lame, riposte) : `LB.matiere.eclaire`, `choc`, `cercle`, `gerbes`, `tenu`, `darde`, `lame` (`shared/js/29-matiere-vraie-lumiere.js`), planche `docs/planches/lumiere-commune.html` ; elle éclaire ce qu'elle touche, jamais une aiguille, un arc ni un éventail au trait.
- **Nappe à bords nets** : `LB.matiere.nappe` (`shared/js/29-matiere-nappe.js`), poussière, rouille ou pétales qui filent le long d'un trajet ; la rampe donne la teinte.
- **Porte** : les bustes de l’arc (`shared/js/33-bati.js#cleMuette6`) sont choisis par Kevin, « Mais bien » (`docs/decisions/2026-12-26-raccords-c5-c6-bis.md`).
- **Mains** : chaque boss a les siennes ; celle-ci est le modèle de prise et d’articulation, pas un dessin à recopier.
- Même fer, posé au sol : ![](fers-sol.webp)

## Ajouter une pièce
1. Kevin l’a validée : ses mots sont dans une décision (`docs/decisions/`).
2. Une entrée dans « catalogue » de `tests/pieces.json`, une image ici (480 px au plus), une ligne dans ce tableau.
3. Un dessin neuf qui n’est pas une pièce commune (la porte d’un nouveau lieu) : une ligne dans « neuves », avec les mots de Kevin.

## Pièce commune du moteur ou du Veilleur (`shared/js/`)
Une fonction `LB.x` neuve s’inscrit dans « commun » avec les chapitres qui ne s’en servent pas. Un chapitre neuf emploie tout ce que la moitié des autres emploient (saut, dôme, lanterne…). Les façons connues de passer à côté sont dans « contourne ». Relevé complet du 26 décembre : quatorze écarts, tolérés jusqu’au lot de correction.

Corrigés le 26 décembre (PR 683) : saut de la cour (`LB.saut`), lanterne d’appui refusé (C5, C6) et teinte de récupération (C3 à C6) (`LB.watcherLanternCol`), sons `bloquer` et `encaisser` aux C4 à C6, saut compté au C6 (`LB.hero.saute`), marteler (`LB.marteler`, cour et C6).

Exceptions assumées, laissées telles quelles (image validée, on ne la change pas) :
- esprit de lumière : corps redessiné aux C5 et C6, seuls les appuis viennent de `LB.esprit` ;
- ombre au sol du Veilleur : ovales à la main au C1 et dans les films des C4, C5, C6 (`LB.watcherShadow` sert aux menus) ;
- arrêt sur image du coup porté : compteur `hitstop` propre aux C1 et C2, plus ancien que `LB.impact.hold` ;
- vortex fabriqué deux fois au C6 : au fil « Unifier les effets de tout le jeu ».
À faire après la PR des tenirs ratés, en petite PR à part : le passage du sort sur le dôme des C5 et C6 (`LB.flot`), si l’image reste identique au pixel.
