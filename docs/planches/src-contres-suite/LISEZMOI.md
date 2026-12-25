# Planche `contres-finaux-suite.html`

Avant / après, à juger par Kevin : Colosse (rage et ultime, C1 phase III). La Sans-Fond garde son contre du jeu (Kevin, 24 déc. 21 h 33 UTC : « Sans fond, on ne touche pas »).
`python3 build.py ../contres-finaux-suite.html <dossier>` glisse les contres (`contres1.js`) dans la vraie page `site/ch1` ; `accroches1.py` donne les endroits du jeu à changer au codage. Outils communs : `LB.grands`.

`degats1.js` : le décor garde les coups (`CFK.deg` 1 après la rage, 2 après l'ultime) : créneaux arrachés, toit troué, dalles soulevées, rebord mordu.

24 déc., 22 h 08 UTC, Kevin : « Bizarre que le feu blesse le Colosse alors qu'il est déjà tombé dans la lave. Propose autre chose (les deux) ». La fonte et la trempe sont retirées (dans git, commit précédent). À la place : `CFK.masse` (rage, sa masse lui retombe dessus) et `CFK.chaines` (ultime, les chaînes de son serment).

24 déc., 22 h 16 UTC, Kevin : « propose aussi pour P1 ». Colosse sur le pont (phase I), rage et ultime : sources dans `../src-contres-debuts/` (`CD.geant`, `CD.lame`, `accroches1.py`). La Fonderie et l'Ancien de Rouille gardent leurs contres (« Pas besoin »).
24 déc., 22 h 29 UTC, Kevin refuse la rage aux piliers de pierre (dans git, commit précédent). À la place : le Veilleur de lumière, géant, qui répète les gestes du Veilleur. Son premier coup tombe 0,25 s plus tard que le coup du jeu (`CD.geant.combat`), à décaler au codage.

24 déc., 22 h 40 et 22 h 43 UTC, Kevin adore le géant et le demande pour la fin de la phase III « avec l'aide de la cloche ». `CFK.cloche` remplace les chaînes (dans git) : trois coups de cloche le dressent, il abat la cloche de lumière. Le coup du jeu tombe 1,3 s plus tard (`CFK.cloche.combat`), à décaler au codage. Pont, ultime : la lame fend aussi la lune, elle se referme ensuite.

`CFK.masse` refaite au même niveau : la masse est le battant, le Colosse la cloche. Le coup du jeu tombe 1,3 s plus tard (`CFK.masse.combat`).

25 déc., 2 h 33 à 2 h 38 UTC, Kevin : rages 2 du Difficile manquantes, Clocher rage 1 « tour de magie », pont rage 1 sans blessure visible, « l'usure des boss doit être propre et se poursuivre ». Faits : `po2` (pont), `masse` et `masse2` (Clocher, `rages1.js`), `chef2`, `souche2`, `cerf2` (`../src-contres-rages/contres7r.js`), plaies du Colosse gardées d'une phase à l'autre (`../src-contres-debuts/plaies.js`), flanc de l'Ancien ouvert dès sa rage 1 (`BEL_`, `contres2.js`), trous du Phare gardés (`PLP`, `contres2r.js`).
Au codage : contre du pont rage 2 allongé de 0,7 s, Clocher rages 1 et 2 à 3,9 s, élan des Frères à 1,5 s.

25 déc., 2 h 38 UTC, Kevin : les blessures de la rage 2 « se répercutent en finish normal si besoin ». Chaque ultime a deux états, clé `k` (Normal) et `k~d` (Difficile, `window.__DV`), boutons Normal et Difficile sur la page. En Normal, la blessure tombe sous un coup visible : bras de la Souche au premier coup de hache, bois du Cerf à la première flèche, cage de l'Ancien au dernier tour de l'ancre, robe puis capuche de la Voix, crâne de la Sans-Fond à la lance, torse du Chef au coup de côté, épaule du Colosse sous la cloche, nageoire du Grand Blanc au harpon, sa queue au dernier coup. Même corps à la fin dans les deux modes.
Ancien, rage 2 : les mâts entrent par la plaie du bélier et par la cage, puis tombent ; la cage défoncée reste jusqu'à sa fin (plus de trou qui disparaît). Fonderie, ultime (`fu`) : scène du jeu avec les plaies, le four troué et le creuset laissés par les rages. Contres du jeu montrés tels quels (`jeu`) : Égarés rage 1 et ultime, Sentinelle rage 1, rages de la Voix et de la Sans-Fond.

25 déc., 10 h 31 à 10 h 58 UTC, retours de Kevin. RÈGLE : un objet qui frappe est un vrai élément du décor, visible avant le coup, et il manque après ; à défaut, on l'ajoute au décor dès le début de la phase.
- C2 : Ancien rage 1 (membrure de la brèche), rage 2 (sa vague, retournée et dorée) ; Voix rage 1 (`contres2v.js`, le cri renvoyé), rage 2 (reflets animés) ; naissance (`contres2n.js`, la Sans-Fond s'extirpe, +1,9 s) ; Phare rage 2 (haubans du quai), ultime (grosse foudre, arcs pendant la chute) ; Sans-Fond rages 1 et 2 (`contres2s.js`). Le Phare de pierre et les haubans manquent ensuite en Difficile.
- C3 : Égarés rage 2 (`CFK.arbre7`, même arbre qu'ARBRE_FEU de `../src-c3-spectacle/s7-difficile.js`, cassé à y 352) ; Cerf rage 1 (le bras de la Souche, `armDown`, sert de tronc et n'est plus dessiné ensuite).
- C4 : Grand Blanc, quatre rages (`contres9r.js`) et dernier coup (`CFK.finCoup`) ; Sentinelle rage 2 : quatre stalactites à ajouter au décor dès le début de la phase.

25 déc., 11 h 20 à 11 h 24 UTC, retours de Kevin.
- Voix rage 2 (`CFK.perce`, `contres2v.js`) : chaque reflet perce l'eau. Naissance (`CFK.cage`, `contres2n.js`) : les vrais barreaux ploient, celui du milieu casse, aucun métal ajouté.
- Grand Blanc rage 2 (`contres9r.js`) : saut entier et explosion ; phase II rage 1 : la lame de fond suit l'horizon (`prof`, `plan`).
- Ordre des plans, à garder au codage : décor, boss, esprit, Veilleur, éclats. L'esprit ne passe JAMAIS devant le Veilleur (corrigé : Clocher rages 1 et 2, Sentinelle rage 2, Grand Blanc rage 2). La toile de l'esprit fait 940 de large : à 720, le bâton tendu était coupé net (Fonderie rage 2).
