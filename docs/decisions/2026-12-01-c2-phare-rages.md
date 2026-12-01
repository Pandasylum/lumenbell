# 2026-12-01 · Chapitre II, phase III : refonte des rages du Phare (trois étapes) et Rouille unique de l'Ancien

Branche `c2/phare-refonte-rages`. Classe logique + visuel. Périmètre : `chapters/ch2-silent-bells/` seulement, rien dans `shared/`.
Règles tenues : aucun mot à l'écran, aucune aide visuelle ajoutée, fenêtres et dégâts du jeu (tap = fenêtre du geste ; maintien = `ta`..`tb`), récupération du jeu, mêmes rythmes en Facile, Normal et Difficile (aucun multiplicateur), aucune attaque ordinaire supprimée. Les six rages gardent leur contre de rage actuel (foudre de la forme I, contres de rage de la Sans-Fond). Réglages dans les tables : `BEACON_FX` (`40-boss-drowned-beacon.js`), `CINE_FALL` (`52-cine-phases.js`).

## Étape 1 · partie 1 (le Phare)
- **Rage 1, Nuit du Phare** (`BEACON_FX.night`) : il plonge (`dive`), noir ; les lampes rôdent sous l'eau et jaillissent une à une, chacune tire son éclair (taps inchangés : `n` et `lit` de `PHARE_DIFF`) ; puis un balayage au ras de l'eau (maintien, `sweep`) et un **mur d'eau** (nouveau maintien, `wall`, même course que la vague du Phare). Il remonte pendant le mur (`rise`).
- **Rage 2 (Difficile), Morse** : mer plate et noire. Long : il tourne tout entier, le faisceau creuse un sillon dans la mer (maintien inchangé). Courts : les lampes claquent, une colonne d'eau se lève sur le Veilleur ; elles restent debout et retombent ensemble à la fin (`morse.fall`, dessin seul). Menaces et instants inchangés.
- **Ultime** : les balayages actuels, puis il se dresse (`dazzle.giant.rise`) et verse un faisceau géant à maintenir (`giant.hold`, 1 s) ; la lanterne boit le faisceau. Le sort reste `dazzle` (même contre).
- **Bug de bord (Nuit)** : cause = le voile de la Nuit était un rectangle du repère maquette, dessiné dans le repère de la tour décalé de `LX-686` = 74 px à droite et de `ACT_DY + GY-424` = 38 px vers le bas : bande nue de 54 px à gauche et 18 px en haut (plus le tremblement). Correction : voile en repère écran plein canevas (`pleinCadre`, même opacité .72) ; le décor pose aussi un fond plein canevas sous tout (quatre bords couverts, tremblement et zoom compris). Noirceur et rythme inchangés.

## Étape 2 · transition forme I → forme II (cinématique `3:p2`, 13 s, une seule scène)
1 gros plan : la lanterne avale le faisceau, noir, seule la petite flamme ; 2 le Veilleur frappe le sol de son bâton, la lumière part d'un trait jusqu'au pied du Phare ; 3 ralenti, une fissure blanche monte le long du Phare ; 4 plan large, les deux moitiés tombent dans la mer, vague énorme ; 5 épaves, brume, lueur sous l'eau ; 6 la Sans-Fond jaillit vers la caméra, se déploie devant la lune, aspire les débris et reconstruit sa tour de cloches ; 7 retour au combat. Caméra : zoom ≥ 1, toujours dans le cadre. Titre « La Sans-Fond » au début de la reconstruction. `ecTransition` (ancienne) n'est plus appelée.

## Étape 3 · partie 2 (la Sans-Fond)
- **Rage 1, Le Gouffre** (maquette c2-grands-sorts-fx `SC.p4`, `BEACON_FX.gulf`) : maintien (grande aspiration, 3 cloches avalées, `hold` 1,2 s), la gueule claque, puis 3 cloches recrachées à bloquer (taps, la dernière la plus grosse). Remplace l'ancienne pluie de petites cloches comme rage 1 ; contre de rage inchangé (sort `rain`).
- **Rage 2 (Difficile), Pluie de cloches** : ronde de cloches autour d'elle, lancées une à une au rythme de l'ancienne pluie (`BEACON_FX.rain.pattern`, `PHARE_DIFF.rain`), chacune revient à sa place ; puis la ronde devient une roue de lumière qui roule sur le Veilleur (maintien, `BEACON_FX.wheel`). La grosse cloche n'est plus dans la rage (elle reste dans la rotation). Contre de rage inchangé (`bell`, rage 2).
- **Ultime, Glas** : elle laisse tout tomber au sol, chevauche la grande cloche et la fait sonner ; glas de plus en plus lents (taps inchangés), puis maintenir et relâcher (implosion inchangée).
- **Fin** : l'onde d'or brise la cloche sous elle, elle tombe dans ses débris, la lumière volée revient à la lanterne ; puis la fin actuelle du chapitre (KO, cinématique de mort).
- **Ancre** : au premier coup (le maintien), l'ancre tournoie, rase le Veilleur et le dépasse, puis remonte par l'arrière : le geste se lit comme un balayage à tenir. Instants inchangés.

## Ancien (phase II) · Lame de fond en rage 1, Rouille sort unique (demandes du 1er décembre 2026)
- **Rage 1 = Lame de fond** (grand sort, maquette c2-grands-sorts-fx `SC.p2`, `SP.lame`) : il arme le poing et frappe la coque derrière lui, une fissure descend jusqu'au plancher, l'eau jaillit et devient une vague (blocage 1) ; second coup plus fort, la fissure s'élargit, grosse lame (blocage 2) qui porte une planche, éjectée sur le Veilleur (blocage 3). Pas d'ancre. Relance habituelle (`LB.rageState`) tant qu'il n'est pas touché. Contre : le contre de rage de l'ancienne rage 1 (charge, éclair, apothéose ; sort `lame`).
- **Rouille** : n'est plus une rage. Premier sort une fois la rage 1 passée (boss touché), lancée une seule fois (`!S.rust`). Contre raté : le nuage reste, le sort suivant est tiré au hasard. Elle garde son contre (le nuage se déchire). Aucune exception à la relance de rage.
- Geste du poing : le bras gauche existant (`larm`) s'arme puis retombe à l'impact, la cloche de tête sonne ; le coup lui-même se lit par l'impact sur la coque (secousse, anneau, gerbe). Un vrai coup de poing vers l'arrière demanderait de toucher le dessin de l'Ancien (`32-boss-rust-king.js`).

## À valider
- Fatigue du maintien : `holdNeed` prend les nouveaux maintiens ; le plus long devient le Gouffre (1,2 s) au lieu de ~0,66 s : le plafond de fatigue (`fatMax`) monte d'autant pour tout le combat du Phare.
- Durées provisoires (à l'œil) : `night`, `gulf`, `wheel`, `dazzle.giant`, `CINE_FALL`.
- Lame de fond : durées provisoires (`SP.lame`) ; geste du poing simplifié (ci-dessus).
- Non vérifié à l'œil ni à l'exécution des rages (smoke n'atteint pas les rages) : à juger sur l'aperçu.
