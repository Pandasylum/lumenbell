# C3 · Phase I : sorts, contres, rages et cinématiques en jeu (7 déc. 2026)

Validé par Kevin : planche `/mnt/project-files/planches/c3-p1-sorts.html` (« Parfait. Je valide tout. »), avec ces règles pour le jeu :

- **Dessin** : la bande reprend le dessin et la place de la maquette validée `c3-boss-p1` (taille réelle, rangée de devant à x 500 / 735 / 938) ; remplace `P1.size` = 0,6 du lot précédent. Sorts et contres : pinceau de la planche (`38-fx.js` : aplats 4 tons écorce / sève du C1, traits d'ambre empilés du C2). Villageois : nouveau dessin, triés en profondeur avec les égarés.
- **Ordre d'arrivée** : ceux du milieu (3, 4, 5), puis du fond (rage 1), puis de devant (rage 2, ou dernier assaut en F/N). Le meneur est l'égaré debout le plus proche du Veilleur.
- **Lanceurs** : Écorce, épines, roses et lianes partent d'un égaré debout tiré au hasard.
- **Séries** : même mécanique que le C2 (PHARE_COMBO), pour les trois phases du C3 : taille tirée dans `P1.combo[dk][étape]`, puis autant de sorts différents tirés au hasard ; Facile 1 ; Normal 1 ou 2, puis 2 ou 3 ; Difficile 2, puis 3 après la rage 2 ; pause `P1.rest.hard` après un combo en Difficile. Aucun Cortège avant la 4e série.
- **Apprentissage du relâcher** (comme BEACON_LEARN du C2) : en Facile et Normal, la première série du combat est un Promeneur qui s'arrête et attend qu'on maintienne, puis marche au contact (`P1.learn`). Deux essais au plus ; jamais après « Réessayer la phase » ; ensuite le Promeneur est un sort ordinaire.
- **Contres** : la cloche (Écorce), les éclats (Roses), le rayon au sol (Liane), l'onde douce (Cortège), le ruban de pétales (Promeneur) ; rage 1 : grand rayon + réseau embrasé ; rage 2 : soleil des bougies + grande vague ; final : tir de lanterne + foudre pleine. Riposte des rages : `P1.riposte.durRage` = 1,6 s (pause).
- **Cinématique d'entrée** : trois villageois entrent, leurs racines jaillissent, ils deviennent égarés ; le meneur fredonne ; recul au cadre. Obligatoire la première fois, « Passer » ensuite. Les renforts arrivent de la même façon (en court).
- **Cinématique de fin** : après le tir final, le Veilleur canalise un bouclier immense qui explose ; l'onde les repousse et les couche à son passage ; glas de la cloche de la tour ; plan final (bandes noires, recul, silhouette). Pas de carte « à suivre ».

Valeurs : `SP.p1` (`04-tables.js`) : `pool`, `combo`, `rest`, `cortegeFrom`, `learn`, `groups`, `arrive`, `fx`, `intro`, `end`, `ko.end`.

## Retours Kevin (7 déc., 17 h 50)
- **Charge et relâcher** : dès qu'on maintient, le dôme se charge (`P1.holdMin` = 0,25 s, plein = éclat d'ambre) ; charge et maintien sont un simple tenir ; une fois chargée, la charge reste active `P1.charge` = 2 s (dôme ambre qui bat) ; il faut relâcher pendant ces 2 s au timing normal de parade (fenêtre `DG.act` avant le contact), sinon il passe le dôme et il est manqué, le halo se referme sur le dôme à ce moment-là et reste allumé. Repoussé, il se couche là où il était.
- **Apprentissage** : le Promeneur n'avance que tant qu'on maintient chargé, s'arrête si on relâche trop tôt, attend devant le Veilleur qu'on relâche ; aucun dégât tant qu'il n'est pas repoussé (pas de garde qui cède pendant l'apprentissage).
- **Rose bloquée** : elle explose sur la garde au moment du blocage (éclair, anneaux, gerbe de pétales), puis l'épine de retour.
- **Dégâts** : 1 PV par contre, parfait ou non, comme au C1 et au C2 (on verra plus tard pour l'activer).
- **Aide visuelle** : halo du relâcher et cercle au sol du villageois seulement avec l'aide visuelle (LB.help), désactivée par défaut.
- **Égaré caché** : il lève les bras pour saisir au moment du tap ; bloqué, choc sur la garde, étoile, il est rejeté et ses racines éclatent ; manqué, il saisit le Veilleur.
- **Liane en piège** : bloquée, elle tombe au sol ; `P1.liane.pull` = 1,35 s après, l'égaré la retire d'un coup sec et elle balaie la garde : second blocage (pas de retour si la première est manquée).
- **Pause** : « Reprendre » répond (la carte et la pause sont montées avant leurs rappels).
