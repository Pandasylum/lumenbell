# État au 26 déc. 2026
Les SIX SALLES sont VALIDÉES par Kevin (« Ui », 26 déc., 13 h 21 UTC) : `docs/decisions/2026-12-26-c7-salles-montee.md`. Une salle validée ne change pas, sauf ce qu'il demande pour elle.
**Sorts et contres de la page : REMPLACÉS, voir le fil des sorts (« Refaire les sorts de la montée »).** `sorts.js` et `contres.js` restent pour leurs outils. L'entrée, l'escalier, les pièges, la défaite et la fin sont encore dans l'ancien style, pas validés.
- L'état de la page (difficulté, réussi ou raté) s'appelle `EJ` dans les sources, `PL.ET` au dehors : `ET` est pris par `src-c6-persos/etoffes.js`.
- `temple.js` (TP) : matières et architecture en vraie perspective, à reprendre pour chaque salle ; `salle1.js` (S1) : la salle I, ses rais, l'impact et la blessure du sol (les vraies dalles découpées). Une salle neuve : un fichier, une ligne dans `SA` (palier.js).
- `vif1.js` (VI) : ce qui vit dans la salle : feu (mêmes tons mats emboîtés que le jet du C1, en langues souples, bords fondus par de petites toiles réagrandies), matière et réactions du fantôme, arrivée et modelé du géant et lumière du coup. Les dessins communs validés ne sont pas modifiés : `build.py` y pose des crochets, actifs seulement dans les salles de `SA`.
- Perspective (corrigée le 26 déc., idée validée par Kevin) : un seul horizon, à hauteur des yeux du Veilleur, un seul point de fuite (VX, VY). Au-dessus des colonnes, une poutre continue (`poutre`) porte la voûte, jamais de blocs empilés. Bord du puits droit (`margelle`), joints dans le prolongement des dalles. Le Veilleur entre et sort sur sa ligne de sol : `devant` repasse la première colonne et son mur par-dessus la scène. Rien n'est plus près que ce bord.
- `niches.js` (NCH) : les alcôves, vraies formes creuses calculées depuis l'œil (tranche du mur, fond rond, voûte à côtes, bandeau d'or), avec l’ombre de la statue. La statue est une vraie ronde-bosse calculée dans le repère de la niche : dos au mur, tournée vers le milieu de la salle, donc vue de trois quarts sur les côtés et de face à l’autel ; capuche, halo, lanterne, plis et socle tournent ensemble. Jamais tournée vers la caméra. À reprendre pour les autres salles : `NCH.creuse(c, {mur, plan, u, q, h0, hs, ht…})`. À droite, une seule statue, dans la première travée : entière en grand écran, hors champ au cadre PC (jamais un morceau au bord). Baies de gauche : elles s’arrêtent à l’appui (`APP`), le mur continue dessous. Un seul médaillon, au milieu du ciel étoilé.
- La masse d'où sort le géant (`peau`, vif1.js) : un drap mouillé dont le relief est calculé puis éclairé en tons posés ; plis irréguliers depuis deux appuis, crête lissée. Le manteau du fantôme ne se relève presque pas au choc (`souffle`), sinon ses jambes restent nues.
- Pas de chaîne au premier plan dans les salles du temple (jugée hors DA). Pour une tour perdue, l'encre du géant devra couler ailleurs : à dessiner avec ces salles.
- Page de la salle I seule : `python3 build.py ../c7-salle-colosse.html --salle1`.

# C7, phase I : la montée (planche)

Page : `docs/planches/c7-montee.html`. Construction : `python3 build.py` (`--muet` sans musique ; les musiques viennent du dossier partagé `son/theme-c7/mp3/choeur/`). Fantômes, géants, esprits : ceux de `src-c7-communs/`, appelés tels quels. Requin : le vrai du C4. Escalier : `src-c7-premier/`.

| Fichier | Contenu |
|---|---|
| `lieu.js`, `volee.js`, `tour.js` | paliers et lumière (`PA`), escalier (`VO`), tour en coupe (`TO`) |
| `jeu.js` | gestes du Veilleur, difficultés (`NIV`), flot par-dessus le dôme, marques qui restent |
| `sorts.js` | remplacés, voir le fil des sorts : `SO7[k][v]` : deux sorts par Veilleur, instants dans `mk(D, d)` |
| `contres.js` | remplacés, voir le fil des sorts : six contres (`EK`), lumière (`monteeL`) et encre (`encre`) |
| `palier.js`, `pieges.js` | déroulé d'un palier (`suite`), cinq pièges (`piegeT`) |
| `scenes.js` | entrée, défaite, fin, montée entière, liste des boutons |

## Proposé, pas encore validé
- REMPLACÉ, voir le fil des sorts. Douze sorts, un des deux tiré par palier : I feu du corps, danse des chaînes ; II lame de fond, rouille puis ancre ; III harde, chant qui s'arrête ; IV page recopiée, requin des feuillets ; V marches arrachées, secousse à deux mains ; VI vent des ailes, souffle d'obsidienne.
- REMPLACÉ, voir le fil des sorts. Marteler contre le souffle d'obsidienne : écart à écrire dans `docs/GRAMMAIRE-SORTS.md` si la planche est validée.
- REMPLACÉ, voir le fil des sorts. Une arme par contre : bâton, hache, faux, lame, ancre, harpon.
- Ombre brisée : elle devient lumière si la tour est gardée (I, III, VI scellée), elle coule entre les dalles vers le puits si la tour est perdue (II, IV, V, VI sacrifiée) ; la chaîne s'assombrit.
- Pièges : la marche, le bloc, le vent du vitrail, la chaîne puis le maillon, deux marches puis le vent. Ratés : un lumen, sans reprise. En Facile, les deux derniers gardent leur premier geste.
- PV du Veilleur 6, 4, 3 ; appui 0,67, 0,33, 0,25 s. En Difficile, un geste de plus par sort.
- Défaite : les lanternes s'éteignent une à une, il se relève en bas ; la marche tombée le reste.
- Fin : fenêtre sur le ciel, la cloche sonne deux fois plus haut, il monte vers la lumière.

## Les cinq autres salles du temple (26 déc. 2026, validées)
- Même temple que la salle du Colosse (validée), une idée par salle : l'Ancien (`salle2.js`, rotonde, chutes d'eau, coupole d'écailles, lentille de phare), le Cerf (`salle3.js`, colonnes en arbres de marbre), le Scribe (`salle4.js`, bibliothèque de glace à deux étages, livre ouvert), le Désenchaîné (`salle5.js`, sanctuaire aux cierges, soleil d'épées), le Dragon (`salle6.js`, voûte en ailes de verre, géodes, rose).
- `galbe.js` : colonnes, socles et disques en volume calculé (`GB.fut`, `GB.disque`), teintes par salle (`GB.teinte`).
- Décors cuits d'avance : `cuire.js` peint chaque salle vide et la range dans `cuites/N.webp`. Après toute retouche d'une salle : `python3 build.py /tmp/cru.html --muet --cru`, puis `node cuire.js /tmp/cru.html N`, puis reconstruire. Sinon la page montre l'ancienne image.
- `--cru` : sans les images cuites (la page les repeint, lent). `--salle1` : la salle du Colosse seule.
- Encre d'une tour perdue : épaisse, elle suit les joints des dalles et reflète un peu la salle. Dalles arrachées : découpées dans le vrai sol de la salle. Poussière et rouille : des voiles et des grains.
- Un arc se découpe plus fin vers ses pieds (sinus), sinon il paraît cassé. Une porte ouverte montre toujours un lieu derrière.

## Jonctions des piliers (Kevin, 26 déc. 2026)
- Un pilier = un seul axe du pied au sommet ; bague, corbeille et tailloir centrés dessus. Ce qui est porté (arc, poutre, nervure) part du tailloir, à sa largeur, avec une ombre de contact.
- Une feuille ou une griffe de chapiteau se place par rapport à l'axe du fût (`P(X,0,Z)`), jamais par la perspective de sa propre profondeur : sinon toute la couronne glisse d'un côté.
- `TP.tas` : pile de blocs dans le bon ordre de peinture. `TP.bloc` : bloc tourné. `TP.fondu` : pièce qui se fond dans la suivante. `TP.met` : pose l'image cuite réduite proprement (sinon lignes en escalier sur téléphone).
- Mur du fond : il s'arrête à `W*F/(F+ZE)`, même plinthe que les côtés, un pilier dans l'angle.
- `page.html` refait l'image plus fine quand on agrandit la page avec les doigts.
- `GB.fut` : `sous` (demi-largeur du fût) peint le dessous d'une bague plus haute que l'œil, sinon elle finit en crochets sur les côtés ; `or` peut rendre une valeur entre 0 et 1 pour un bord doré fondu.
- PORTER (Kevin, 26 déc. 2026, « ils tiennent plus la terrasse ? ») : ce qui est porté passe d'un seul tenant au-dessus du chapiteau, visible devant ; aucun dé ni tambour ne le coupe. La face de la poutre passe à l'aplomb du chapiteau (`AP` plus petit que le fût). Tailloir mince, centré à l'écran (`GB.fut` ou `tail`), jamais une dalle carrée en perspective : elle paraît de travers.
