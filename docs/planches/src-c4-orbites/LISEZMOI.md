# Ce qui tourne autour du Veilleur (C4) : sources de la planche
`python3 build.py <racine du dépôt> <sortie.html>` accroche `orbite.js` (`ORB`) au vrai jeu (`site/ch4/index.html`). Règles d'orbite reprises de `src-c3-cerf-gestes/lecture.js`.
Trois sorts : ronde des douze reflets (phase II), copies du Scribe, tempête du Grand Blanc, plus son contre (brasier, dessin de `src-c4-sorts`, avec la profondeur). Impacts et fenêtres inchangés.
`accroches.py` : points à coder. La place du reflet qui frappe suit la nouvelle ronde (`place`) ; sans effet sur le jeu.
Coût par image, serveur 960×540, médiane avant puis après : ronde 22 et 25 ms, copies 21 et 21, tempête 21 et 21, brasier 24 et 24. Pas mesuré sur Redmi.
Bâtie sur la branche des blessures (site du 23 déc.).

Ajouts du 23 décembre, soir
- Ronde des reflets en volume : `O.vues` cuit seize dessins du reflet (un tous les 22,5 degrés), `O.poser` choisit selon la place sur l'orbite. Il regarde toujours le Veilleur. Celui qui frappe garde le dessin du jeu. Mémoire à surveiller au codage (squelette du C4 à 21 Mo sur 22).
- Vortex de la Sentinelle : `O.boule`, aligné sur celui du C3 (la larme et l'étoile y étaient déjà conformes).
- Coût médian par image sur serveur : ronde 31,4 à 35,9 ms, vortex 19,7 à 20,1 ms.

Tenirs du Grand Blanc et départ du tenir (Kevin, 23 décembre, 16 h 37 à 16 h 42)
- Tempête et flanc ouvert : la garde n'était contrôlée qu'à l'instant du choc. Elle se tient maintenant 1,2 s (0,9 s en Facile), dont 0,3 s de marge pour appuyer, avec la règle `P3T.de` des rages. Table `DE`, `O.LT`.
- Le tenir commence quand le sort arrive sur lui, sans attente. `SORTIE` : 0,5 s du premier feuillet à la garde ; `ASPIRE` : 0,3 s. Même réglage pour la ronde (`DEB`, `FERME`) et les copies (`D0`, `D1`).
- Au codage : `P3T.de` par difficulté, `LEAD` tempete et flanc, poses avancées (`ORB.av`), bruits de `BRUIT3` à recaler, décision c4-p3-sorts à compléter, tests ch4-p3 à ajuster. Vérifier aussi les rages et ultimes qui contiennent ces deux sorts.
- Simulé dans les trois difficultés : tenu jusqu'au choc = réussi ; lâché trop tôt, pris trop tard ou pas pris = touché.
- Relevé des autres : flot de pages et souffle des Frères, chute des livres, vague : le tenir part avec l'effet, rien à changer.

Lame et page qui pèsent (proposition du 23 décembre, validée et codée le 23 décembre)
- Grande taille (Sentinelle) et grand feuillet (Scribe) : contact au même instant, puis 0,6 s d'appui sur le dôme (`PESE`, `O.appui`, `O.racle`, `O.drape`). `b.t` devient l'instant où ça cède ; taille = `long` de la phase II, feuillet = `P3T.de` (0,3 s de marge avant le contact).
- Simulé dans les trois difficultés. Coût : 0 à 1 ms.
- Au codage : décaler rage 2 et ultime de la phase II (coups suivants), sons, et l'image d'un lâcher trop tôt.
