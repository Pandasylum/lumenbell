# Planche `contres-finaux-suite.html`

Avant / après, à juger par Kevin : Colosse (rage et ultime, C1 phase III). La Sans-Fond garde son contre du jeu (Kevin, 24 déc. 21 h 33 UTC : « Sans fond, on ne touche pas »).
`python3 build.py ../contres-finaux-suite.html <dossier>` glisse les contres (`contres1.js`) dans la vraie page `site/ch1` ; `accroches1.py` donne les endroits du jeu à changer au codage. Outils communs : `LB.grands`.

`degats1.js` : le décor garde les coups (`CFK.deg` 1 après la rage, 2 après l'ultime) : créneaux arrachés, toit troué, dalles soulevées, rebord mordu.

24 déc., 22 h 08 UTC, Kevin : « Bizarre que le feu blesse le Colosse alors qu'il est déjà tombé dans la lave. Propose autre chose (les deux) ». La fonte et la trempe sont retirées (dans git, commit précédent). À la place : `CFK.masse` (rage, sa masse lui retombe dessus) et `CFK.chaines` (ultime, les chaînes de son serment).

24 déc., 22 h 16 UTC, Kevin : « propose aussi pour P1 ». Colosse sur le pont (phase I), rage et ultime : sources dans `../src-contres-debuts/` (`CD.geant`, `CD.lame`, `accroches1.py`). La Fonderie et l'Ancien de Rouille gardent leurs contres (« Pas besoin »).
24 déc., 22 h 29 UTC, Kevin refuse la rage aux piliers de pierre (dans git, commit précédent). À la place : le Veilleur de lumière, géant, qui répète les gestes du Veilleur. Son premier coup tombe 0,25 s plus tard que le coup du jeu (`CD.geant.combat`), à décaler au codage.

24 déc., 22 h 40 et 22 h 43 UTC, Kevin adore le géant et le demande pour la fin de la phase III « avec l'aide de la cloche ». `CFK.cloche` remplace les chaînes (dans git) : trois coups de cloche le dressent, il abat la cloche de lumière. Le coup du jeu tombe 1,3 s plus tard (`CFK.cloche.combat`), à décaler au codage. Pont, ultime : la lame fend aussi la lune, elle se referme ensuite.

`CFK.masse` refaite au même niveau : la masse est le battant, le Colosse la cloche. Le coup du jeu tombe 1,3 s plus tard (`CFK.masse.combat`).
