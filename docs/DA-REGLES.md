# Règles visuelles : la seule page à lire avant de dessiner

Pour tous les chapitres, planches comprises. Les mots de Kevin sont entre guillemets ; « n fois » = remarques notées en mémoire du 21 au 26 décembre 2026. Les sujets sont dans l'ordre de ce qui revient le plus.
Pièces déjà validées, avec leur image et leur fonction : `docs/catalogue/README.md`. **On les reprend, on ne les redessine pas.** Mise à jour de cette page : une remarque de Kevin s'ajoute dans son sujet, à la place d'une ligne qu'elle remplace.

## 1. Perspective et raccords (8 fois)
« très bien mais pas la perspective (comme d'hab) » · « pleins de soucis de jonction moche […] au niveau des piliers surtout » · « ils tiennent plus la terrasse ? »
- **Plan** : chaque objet a une profondeur sur le sol du décor, la même ligne d'horizon, une taille selon sa distance. Il ne glisse jamais à taille fixe.
- **Appui** : pieds, ombre et lueur au même endroit du sol ; en l'air, l'ombre reste au sol ; dans l'eau, le corps est coupé à la ligne d'eau.
- **Ordre** devant et derrière juste pendant tout le mouvement ; l'esprit géant ne couvre jamais le Veilleur ; de derrière à devant, un fondu.
- **Jonctions** : un pilier a un seul axe du pied au sommet, chaque pièce posée sur la précédente ; arc, poutre et nervure partent du tailloir, mince et centré ; ce qui est porté file d'un seul tenant. Rien ne finit coupé dans le vide, ni au bord d'une toile trop petite.
- **Premier plan** ancré dans le lieu quand la caméra bouge ou tremble ; une éclaboussure part d'un choc visible.
- Validé : ![](catalogue/pilier-salle.webp) Refusé (« redevenu moche ») : ![](catalogue/refuse-pilier.webp)
- Vérifié : **à l'œil surtout**, carreaux agrandis puis ralenti. L'ordinateur voit seulement qu'une image validée a changé.

## 2. DA (5 fois)
« Coucher et anneau pas dans la DA... » · « ça se détache trop » · « hors DA »
- **Aucun contour noir**, blanc ou épais : la matière fait le bord. Métal = vieux fer rouillé (« effet chaîne, crochet 100% mieux »).
- **Dorure** : `LB.laiton` (`shared/js/33-laiton.js`), une seule pour tout le jeu : filet, rivet, bague, bord de médaillon. Laiton terni et plat, tranche, ombre, usure, reflet court et cassé. Jamais un tube jaune (trait à bouts ronds, reflet clair d'un bout à l'autre), ni une boule à point blanc, ni un filet doré autour d'un arc ou d'une fenêtre : là, c'est la pierre qui fait le bord (Kevin, 28 décembre : « contours qui font autocolant ou l'effet dorée qui fait bizarre », « beaucoup de boss ont ce soucis de tubes jaunes »).
- **Pierre, bille, écusson** : `LB.joyau` (`shared/js/33-joyau.js`). Une pierre ou un symbole naît de la pièce qui le porte : les moulures font le tour du chaton, la pierre taillée est enfoncée et tenue par des griffes, le signe est en relief au fond d'un creux. Jamais une boule à point blanc, ni un losange ou un médaillon posé par-dessus, ni une teinte plus vive que la salle (Kevin, « On dirait que c st simplement posé hors da », puis « Parfait », 28 déc. 2026).
- **Matière peinte** : grandes formes en tons posés, touches de pinceau coupées dans leur forme, arête claire du côté de la lumière. Jamais de masse brillante, d'aplat vide ni de texture à plat sur tout l'écran.
- **Une lumière chaude**, celle du Veilleur (et la braise au C1) ; les autres sont froides ou éteintes. Pas de grand halo qui noie le plan.
- **Palette** du chapitre en peu de tons désaturés ; le saturé est réservé à ce qui doit être lu. Un boss s'accorde à son fond sans s'y fondre.
- Validé : ![](catalogue/fers.webp) Refusé : ![](catalogue/refuse-fers.webp)
- Vérifié : cerne noir, tube ou boule dorés écrits dans le code (`tests/pieces.js`, bloque), halos (`tests/da-static.js`, bloque), clarté et couleurs criardes (`tests/squelette.js`, bloque) ; le reste à l'œil.

## 3. Effets des sorts (5 fois)
« je peux pas avoir des effets differents par chapitre » · « les branches se découpent trop d'un coup » · « faut que tout les effets soit pareil partout x) Et que ça reste fluide comme ça mais dans la DA »
- **Un seul dessin par matière** dans tout le jeu : feu, explosion, vague, glace, plante, foudre, vortex, poussière. Un chapitre garde sa couleur, pas sa façon de dessiner. Jamais un feu, une chaîne ou une explosion dessinés exprès pour une planche.
- Plusieurs couches peintes, des bords qui se déchirent ; quatre temps : annonce, trajet, impact, retombée. Rien n'apparaît ni ne disparaît en une image (0,12 s au moins).
- **Se lit par sa matière** et par ce qu'il dérange (eau, fumée, feuilles). Ne jamais enlaidir le boss ou le fond pour le détacher. Pas de geste de lancer sans projectile.
- **Tenir, quatre images, partout les mêmes** (modèle : la cour d'entraînement, ![](catalogue/tenir.webp) ; suites et temps : `docs/GRAMMAIRE-SORTS.md`) :
  - réussi : dès qu'il touche le **bord** du dôme, le sort passe par-dessus ou tourne autour ; jamais dedans, jamais arrêté net ; la matière touche la vitre partout, sa base n'est pas coupée ;
  - sans dôme : le même sort **traverse le Veilleur et le touche** ; ce qui tourne se referme sur lui. Un coup compté sans rien sur lui est un défaut ;
  - relâché trop tôt : le dôme se brise **toujours**, et on le voit se briser ; puis le sort touche sans coupure. Levé trop tard : le sort l'a déjà touché, et le dôme éclate dès l'appui ;
  - tenir puis relâcher : le vortex commun grossit avec ce qu'il absorbe, jamais d'un coup, jamais pour un saut (saut chargé du C4 : aucun vortex) ; dernier geste d'un sort, il repart dans la **tête** du boss.
- Le contre répond dans la forme et le ton du sort.
- Validé : ![](catalogue/feu.webp) Refusé (feu et chaîne refaits pour la planche) : ![](catalogue/refuse-feu-chaine.webp)
- Vérifié : pièce refaite ou feu écrit sur place (`tests/pieces.js`, bloque, planches comprises), sort validé qui change (`tests/references.js`, bloque), suites et PV d'un tenir (`tests/tenirs.js`, bloque ; il ne voit pas l'image) ; la beauté à l'œil, au ralenti.

## 4. Animation (5 fois)
« pourquoi mon esprit fait un énorme bascule sans animation du bas du corps » · « les bras fonctionnent mal, que ça manque de peps » · modèle : le C2, « tellement absolute cinema »
- **Un corps qui frappe fait un vrai pas** : appui, fente, genou, bassin. Jamais un bloc qui bascule, pivote ou flotte.
- **Demi-tour** par des poses intermédiaires dessinées ; jamais un corps écrasé en largeur, jamais de modèle 3D (« horrible »).
- **Mains, le défaut le plus fréquent** : épaule, coude, poignet, prise ; un objet tenu l'est par une main visible.
- Anticipation, impact, réaction : le boss réagit de tout son corps à chaque contre et vit au repos. Il paraît blessé après chaque rage, et le reste aux phases suivantes.
- Saut, coup reçu, marteler, défaite du Veilleur : les gestes communs, jamais les siens propres à un chapitre.
- Validé (« exactement ce que je veux ») : ![](catalogue/mains.webp) Refusé : l'esprit qui bascule d'un bloc, saut du Grand Blanc et esprits du C7, 25 décembre (pas d'image : cela ne se voit qu'en mouvement).
- Vérifié : **à l'œil, au ralenti**. L'ordinateur voit seulement le corps écrasé en largeur (avis) et un chapitre qui n'emploie pas le geste commun (`tests/pieces.js`, bloque).

## 5. Décors (4 fois)
« je le redit depuis toujours » · la crypte repeinte du C5 : « c'est le jour et la nuit, tellement mieux » · « ma salle parfait ç changé »
- **Le niveau de la crypte du C5 s'applique d'office** à tout décor, objet, menu et scène.
- **Volume** : épaisseur, faces éclairées et à l'ombre, fenêtres creusées, lumière des sorts sur les reliefs. Sol avec de la matière. Cinq plans (source, lointain, structure, sol, air) ; le lointain se fond dans la brume.
- **Un décor validé ne se refait pas** sans que Kevin le demande pour ce décor-là ; une retouche ne dépasse pas le défaut nommé et se compare à la version acceptée.
- Menus : le boss dans l'ombre, à moitié caché.
- Validé : ![](catalogue/crypte.webp) Refusé (avant) : ![](catalogue/refuse-crypte.webp)
- Vérifié : décor validé qui change (`tests/references.js`, bloque) ; volume et matière à l'œil.

## 6. Effets intégrés, rien de collé par-dessus (4 fois)
« effets qui fait pas cole » · « si ça fait simplement posé c'est pas beau » · « les symboles ont l'air posés dessus » · pas « une simple image moche dessus »
- **Une trace suit la surface** : matière, perspective, épaisseur, ombre. Jamais des lignes posées. Les traces restent, il aime « quand ça laisse un effet ».
- **La pièce cassée manque vraiment** : silhouette changée, bord déchiré, creux visible ; le morceau qui vole est celui qui manque. Jamais d'explosion sans cause visible. Un ultime assez énorme marque le décor, jusqu'à la scène de fin.
- **Un symbole plie avec son tissu**, ses plis, sa lumière. Aucun repère posé sur le Veilleur ni sur sa lanterne.
- Validé : ![](catalogue/plaie.webp) Refusé : ![](catalogue/refuse-symbole.webp)
- Vérifié : **à l'œil**, carreaux agrandis. Rien d'automatique ne le voit.

## Avant de montrer
1. Planche validée avant tout code ; un correctif visuel ne touche ni timing, ni PV, ni fenêtre. Ce qui ne bouge pas est cuit dans un calque ; coût par image donné avant et après (`tests/draw-cost.js`).
2. `node tools/gros-plans.js …` pour chaque scène touchée : téléphone, pleine définition, carreaux, bords, mains, effets, ralenti.
   Un sort tenu touché : `node tools/tenirs-images.js chN phase normal dossier`, tous ses cas en une page.
3. **Un fil qui n'a pas dessiné** remplit `docs/FICHE-VISUELLE.md` ; il relit aussi après les corrections. Une relecture du code ou d'une image réduite ne compte pas.
4. **Toute remarque de Kevin se cherche tout de suite dans toutes les scènes semblables**, et la fiche dit lesquelles.
5. On compare à l'œil avec la référence d'abord, on coche ensuite : appliquer la liste à la lettre a déjà fait refuser une planche. Si une image validée contredit une règle, l'image gagne.

## Contradictions réglées (26 décembre : la parole la plus récente de Kevin prime)
- **Sorts** : peints en couches, partout. Les « aplats découpés » du 7 décembre ne valent plus.
- **Liseré clair** : sur la pierre et le bois seulement, jamais sur un sort ni sur un fer.
- **Halo** : seule la lanterne du Veilleur garde le sien.
- **Décor arraché par un boss** : il reste cassé jusqu'à la fin du combat, scène de fin comprise (Kevin, « ui pour c5 », 26 décembre). Modèle : la phase II du C5, `docs/decisions/2026-12-24-c5-decor-arrache.md`.

## Références
Décors : `c1-p1-da-plus.html`, `c1-fonds.html`, `c2-fonds.html`, `c3-fonds-cines.html`. Personnages : `c2-voix.html`, `veilleur.html`, `c1-colosse.html`, `c2-ancien.html`, `c3-chef-ramures.html`. Menus : `hub-affiche.html`, `ui-charte.html` (tous dans `docs/planches/`). Dessin commun : `shared/js/22-da-kit.js`, `23-fx-kit.js`, `33-volume.js`, `33-bati.js`, `20-watcher.js`. Placements et échelles : `docs/PRINCIPES.md`.
