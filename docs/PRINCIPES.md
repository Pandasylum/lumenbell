# Principes communs à tous les chapitres

Règles de Kevin, déjà tranchées : elles ne se redemandent pas, un nouveau chapitre les applique d'office. `AGENTS.md` est la loi courte, ce fichier le détail. À jour au 22 déc. 2026. La méthode de la refonte graphique (`docs/decisions/2026-12-21-refonte-da.md`) prime pour le rendu.

## Cohérence
- Le Chapitre I fait foi : valeurs de jeu, rythme des attaques, rendu, technique. Tout écart est écrit dans `docs/decisions`.
- Un besoin commun se code une fois dans `shared/` ; les copies locales sont supprimées. Une mécanique a un seul fonctionnement partout (`docs/GRAMMAIRE-SORTS.md`) : seule la matière change.
- Un objet redessiné remplace l'ancien partout : combats, menus, cinématiques, hub. « Reprendre » un objet = reprendre l'ensemble, jamais en recomposer des morceaux. En retouche, partir du jeu actuel et ne changer que le demandé.
- Une planche ne fait pas foi pour les valeurs communes. Le Veilleur se place comme au C1 (échelle 1, pieds sur le sol du décor, x 230). Un audit d'alignement couvre placements, échelles, sol et HUD, pas seulement le code.

## Difficulté (`docs/decisions/2026-12-19-tuto-difficulte.md`, `2026-12-20-facile-doux.md`)
| | Facile | Normal | Difficile |
|---|---|---|---|
| Rythme interne, écarts entre impacts | ceux du Normal | référence | ceux du Normal |
| Combos, pauses, nombre d'éléments | allégés | référence | ceux du Normal |
| Fenêtre / PV du Veilleur | 0,666 s / 6 | 0,333 s / 4 | 0,25 s / 3 |
| Fatigue du tenir | 4 s | 2,5 s | 2 s |
| Durée d'un tenir | plus courte | celle du Difficile | calée sur sa fatigue, 0,3 s de reste |
| Boss, phases I-II (III) | 8 PV (6), 1 rage | 10 PV, 1 rage | 14 PV (12), 2 rages |

- Difficile se distingue par ces valeurs et par un sort plus complexe ou une mécanique par boss, avec modération.
- Aucune accélération par difficulté ni par rage ; un accélérateur de boss ≠ 1 s'écrit dans `docs/decisions`. Seule exception : la durée d'un contre suit son animation. Planchers d'écart entre impacts : ceux du C1.
- Combos (`2026-12-28-combos-communs.md`) : `LB.combo` ; deux sorts au plus, trois seulement en Difficile à la partie 2 d'un boss en deux parties après sa rage 2. Facile : un sort.
- Rage : elle se relance tant que le boss n'a pas été touché. Une rage validée ne se retouche pas sans Kevin.
- Leçons en combat (`2026-12-23-lecons.md`) : premier bloquer du C1, première vague de larmes du C2 (phase I, tout premier sort), premier relâcher du C3 et du C4, premier Percer du C5 et premier Marteler du C6 (phase I) ; Facile et Normal, jamais en Épreuve. Même recette : elle attend la réussite, puis ne revient plus (`LB.lecon`, effacée avec la progression) ; phrase (`LB.consigne`), pointillés (`LB.drawBlockHint`, `LB.drawDomeHint`) et bouton qui bat (`LB.leconBouton`). Aucune pour l'esquive ni le parfait.

## Sorts, rages, contres
- Un sort vient du boss, un geste = une chose qui arrive. Une seule annonce lisible par coup, qui grandit et culmine au coup ; elle dit le geste (taper, tenir, relâcher, ne rien faire), pas seulement le moment, par l'image et par le son. Les éléments de rage (nuit, voile, ronces) sont de l'ambiance, pas une annonce.
- Attaque du sol : un sillon ou une pousse qui progresse jusqu'au point d'impact, jamais un surgissement d'un coup.
- Aucune aide ajoutée : ni halo, ni arc, ni anneau, ni repère sur le Veilleur ou sa lanterne. Seule exception : la frise « Aide visuelle » (`LB.cue`), option du joueur, Facile et Normal, éteinte par défaut.
- Un contre joli et lisible par sort, dans la DA (ambre = Veilleur). Les rages sont ce qu'on rend spectaculaire. L'échec d'un « tenir » est la continuité du sort en cours.
- Quel geste pour quelle image, vortex, durée d'un tenir : `docs/GRAMMAIRE-SORTS.md`, une page, valable dans tous les chapitres.
- Fluidité : tout glisse, de l'arrivée du sort au contre.
  - Le dessin réagit au geste à son heure réelle, jamais à l'heure prévue du contact ; il lit l'issue réelle (bloqué, manqué, raté).
  - Un projectile suit un trajet continu et touche pile à l'impact : il accélère vers le coup, il n'attend pas devant le Veilleur.
  - Un coup reçu passe le point de blocage et touche le Veilleur à l'instant où la blessure compte (C1, C3 : il glisse dans ses 0,09 dernières secondes) ; un coup bloqué repart loin de lui.
  - Ce qui annonce le moment d'agir arrive exactement à l'ouverture de la fenêtre.
- Rythme (`2026-12-19-c1-dynamique.md`) : un boss n'attend jamais debout.
  - Pauses habitées : il prépare ou porte le coup. Dessin seul, éteint en glissant avant l'annonce ; des pieds posés ne glissent pas.
  - Temps forts communs (`LB.fx.temps`) : caméra resserrée au boss touché et au cri de rage, gerbe de braises au contre. Pendant un zoom ou une secousse, le premier plan du décor ne bouge pas.
  - Entre deux attaques, une pause fixe selon le type du dernier sort, jamais tirée au hasard : vif 1,95 s, moyen 2,4 s, lourd 2,85 s après l'impact du contre ; 1,2 s après un raté, lourd 1,65 s ; plus long en Facile (`LB.RECUP`, `2026-12-24-pauses-par-sort.md`). Dynamiser ne touche ni fenêtres, ni annonces, ni dégâts.
- Parfait (0,13 s partout) et critique (`2026-12-19-parfait-critique.md`, `LB.parfait`) : ils se voient et s'entendent sans un mot. Une série entière en parfaits frappe le boss une seconde fois (2 PV). Une leçon ne compte jamais comme parfait.

## Image et son
- Critères du rendu : `docs/DA-REGLES.md`. Tout visuel nouveau : planche avant / après validée avant le code, faite dans le vrai écran du jeu.
- Jeu en 2.5D : boss, petit ennemi, Ancien ou Veilleur qui se tourne donne du volume, par des poses intermédiaires dessinées à la main. Jamais un dessin écrasé puis retourné, jamais de modèle 3D (Kevin, 21 déc.).
- Décor vivant (vent, oiseaux, balancements), jamais rogné, prolongé pour le paysage par un vrai dessin, jamais en miroir (`LB.ailes`). APK en paysage seul.
- Tours : non découverte = silhouette sombre à la forme du hub (`2026-12-20-tours-ombres-c1.md`) ; celle du chapitre en cours = vraie tour dans son thème. L'état se lit à la seule fenêtre du clocher : grise si la tour est éteinte, colorée si elle est allumée (jaune ou couleur du chapitre) ; la tour elle-même ne devient pas grise (Kevin, 21 déc.). La lueur est à la baie de la cloche ou à la fenêtre, jamais à la pointe.
- Couleurs : V = argent `#c9ced3` ; comme couleur de chapitre, le violet est réservé au VI.
- Menu d'un chapitre : un fragment du boss dans la brume, jamais le boss entier.
- Son : vrais enregistrements CC0, sans réverbération, sous l'ambiance, accordés au sujet et à la durée du geste à l'image. Un lot son revoit tous les bruitages d'un coup. Musiques actuelles gardées.
- Textes d'un chapitre : chaque indice écrit doit être visible en jeu.

## Performance
1. Une seule boucle (`LB.loop`). Rien ne tourne caché ; un menu fermé arrête sa scène et libère ses calques. Pause : scène figée (`LB.still`), remise à zéro quand le canevas change de taille.
2. Calques pré-rendus, créés une fois, jamais dans une boucle d'image. Tout calque cuit passe par `LB.cacheLayer`, un ensemble `LB.mem` ou `LB.mem.onLost` (`shared/js/09-mem.js`) : libéré hors de son écran, refait tout seul si le navigateur le vide (`LB.mem.lost`). Contrôle : `node tests/calques.js [ch1|ch2|ch3|hub]`, lancé par la CI. Un module garde un accesseur, jamais une référence.
3. Budget d'un nouveau chapitre : proche du C1, environ 20 Mo de calques et moins de 3 Mpx recopiés par image (`node tests/draw-cost.js chN menu|1|2|3`). Couches statiques fondues en bandes (`bandes`, `42-p3-da.js`), seul le vivant est redessiné.
4. Tout lot visuel mesure avant et après, et l'écrit dans son rapport : mémoire (`DPR=2 LOOPS=1 node tests/mem-probe.js all`), temps par image, rendu en téléphone paysage.
5. Rendu censé être identique : le prouver par images (`tests/da3-compare.js`, écart moyen sous 0,05 sur 255 ; `mem-ab.js`, `mem-roundtrip.js`).
6. Sons hors de la page, un seul contexte audio, lectures programmées, plafond de voix. `setInterval` permanent : la musique seulement.
7. Nouveau chapitre : `mem-probe.js`, `soak-probe.js chN 3 150`, `pause-still.js`, à comparer au C1. Mesures d'origine : `docs/decisions/2026-12-13-audit-perf.md`, `2026-12-14-memoire-calques.md`.

## Façon de travailler
- Kevin teste sur APK (Redmi Note 13 Pro, paysage) : jamais de console ni de DevTools. Grouper les correctifs visuels avant un build Android.
- Écrire « conforme » seulement pour un élément réellement comparé.
- Où vit le commun : `shared/CLAUDE.md` (fiche), `shared/NOTES.md` (API).
