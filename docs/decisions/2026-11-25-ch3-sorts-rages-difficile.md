# C3 · Hollow Roots (Bois-Sourd) : sorts, rages et systèmes de Difficile (v2 finale)

Décision de Kevin du 25 novembre 2026. Remplace `2026-11-25-ch3-attaques.md` (absent du dépôt). Documentation seule : rien n'est codé. Valeurs provisoires, en secondes réelles depuis le départ du sort, à ranger dans une table `SP` du chapitre. Aucun texte affiché nouveau (noms de sorts = noms de code). Pas de « parasite », pas de « Lié » à l'écran.

## 1. Règles générales
- Aucune esquive au C3. P1 et P2 : blocage. P3 : tap et tenir.
- PV et seuils : `LB.BOSS_DIFF`, aucun override. P1 et P2 : 8 / 10 / 14, rages [4] / [5] / [10, 5]. P3 (chaque partie, PV remis à neuf) : 8 / 10 / 12, rages [4] / [5] / [8, 5].
- Facile et Normal = rage 1 + dernier assaut. Difficile = rage 1 + rage 2 + dernier assaut. Relance et soin : `LB.rageState`, `LB.healFor`, `LB.BOSS_RULES`. Dernier assaut rejoué tant que le boss n'est pas tombé.
- 4 sorts de base par phase (par partie en P3 ; P1 : 5 avec le Promeneur) + un système propre à la Difficile qui change la façon de jouer sans rien accélérer.
- Pulsation 0,45 s identique F/N/D : la berceuse est le métronome. Impacts sur un multiple : 0,45 / 0,9 / 1,35 / 1,8 / 2,25 / 2,7 / 3,15 / 3,6 / 4,05 / 4,5.
- Signal : racines tendues (tell 0,8 s), enfoncées (0,2 s) juste avant le coup. Tells et écarts internes identiques F/N/D.
- La difficulté joue sur : nombre d'éléments, système de Difficile, fenêtres, pauses, plancher entre impacts. Jamais sur la vitesse.

| Réglage | Facile | Normal | Difficile |
|---|---|---|---|
| Action (appui avant l'impact) | 0,67 | 0,33 | 0,20 |
| Fenêtre de tap (action + grâce) | 0,726 | 0,393 | 0,26 |
| Parfait | 0,16 | 0,08 | 0,048 |
| Plancher entre impacts réels de sorts différents | 0,6 | 0,75 | 1,05 |
| Pause après série réussie / ratée | 1,45 / 0,95 | 1,20 / 0,80 | 0,95 / 0,60 |
| Tenue maximale continue (FATIGUE) | 2,10 | 1,46 | 1,24 |
| Tenue exigée la plus longue | 0,6 | 0,6 | 0,6 |

- Séries (un contre par série, sur le dernier sort) : Facile = un sort par série. Normal = 3 simples sur 6 avant la rage 1, que des combos après (dont un à 3 sorts). Difficile = combos de 2 avant et après la rage 1, combos de 3 après la rage 2.
- Riposte : durée 1,05, impact à 0,42, 1 dégât (2 si tous les arrêts sont parfaits).
- Contres (visuels) : cloche = physique ; éclats = distance ; rayon au sol = arme et racine ; onde douce = villageois (jamais de dégât) ; tir de lanterne = dernier assaut.
- Un impact décalé par le plancher n'est jamais supprimé.

## 2. Les gestes
Quatre gestes : tap, tenir, relâcher, ne rien faire. « Bloquer » partout, jamais « parer ».
- Lecture : point (poing, épine, racine) → tap, note frappée. Masse qui traverse (balayage, étau, boule, pétales, charge) → tenir, note tenue. Marcheur sans racines (villageois) → relâcher. Ce qui approche et qu'on repousse (boule, étau, charge) → tenir puis relâcher au contact.
- Tap : appui bref juste avant l'impact.
- Tenir : rester appuyé pendant un balayage ou un englobement (dôme, comme au C2).
- Relâcher : maintenir ≥ 0,3 s pendant qu'un villageois approche, relâcher au contact (fenêtre du geste + 0,06 s de grâce). Repoussé et couché, 0 dégât, compte dans la série. Trop tôt : il continue. Trop tard ou appui tenu : il saisit le Veilleur, 1 PV. Tap : il tombe mal, série cassée, 0 PV.
- Tenir puis relâcher : tenir ≥ 0,3 s, relâcher au contact : repoussée, 0 dégât. Appui tenu à l'impact : 1 PV. Même fenêtre que le relâcher.
- Ne rien faire : laisser passer une rose (arrêt réussi), connu du C2.
- Garde-fous : chargeur et villageois dans la même séquence séparés d'au moins 1,4 s (1,5 en D). Pas de relâcher et de tenir dans la même série en F/N ; en D, mêlés seulement au dernier assaut. Boule, Étau, Charge mêlent tenir et relâcher par définition.
- Apprentissage : le premier villageois de la P1 attend le joueur en F/N (comme BEACON_LEARN). Aucun texte.
- Code : dans le chapitre (paramètre « fenêtre de relâchement » sur la menace), sans toucher à `shared/`.

## 3. P1 · Les Égarés (tap / relâcher / ne rien faire)
1. Écorce vive (tap). Impact 1,35. F/N/D : 1 / 1 / 2 (le 2e à +0,9). Bloqué : écorce en éclats ; parfait : étourdi. Contre : cloche. D : tronc fendu, 2e égaré.
2. Roses et épines (tap / rien). Un projectile toutes les 0,9. F/N/D : 2 / 3 / 4 ; roses 0 / 0-1 / 1-2, toujours ≥ 1 épine réelle. Rose passée : fanée, arrêt réussi. Rose bloquée (erreur) : éclate 0,45 derrière le Veilleur et lance une épine de retour à bloquer 0,9 après. La rose ne blesse jamais ; la série n'est cassée que si l'épine de retour est reçue (règle des illusions du C2). Contre : éclats. D : rose entre deux épines (tap, rien, tap).
3. Liane-lasso (tap). Impact 1,8, 1 / 1 / 1. Bloqué : l'égaré tombe aux pieds du Veilleur. Raté : accroché, 1 PV. Contre : rayon au sol. D : liane plantée, rappelée 0,9 après, 2e blocage (comme le harpon du C2).
4. Cortège (relâcher ou tap). Un contact toutes les 1,8. Racines tendues : égaré, tap. Sans racines : villageois, relâcher. F/N/D : 2 villageois / 3 dont 1 égaré caché / 4 dont 2. Villageois repoussé parfait : fait trébucher le suivant. Contre : onde douce.
5. Promeneur (relâcher). Villageois isolé, contact 1,8 après le dernier impact précédent (≥ 1,4 ; 1,5 en D). Contre : onde douce. F : 1, seul entre deux séries, apparaît 0,8 avant. N : 1, en fin de combo après Écorce ou Roses. D : 2 en combo espacés de 1,8, le 2e peut être un égaré caché. Apparition aléatoire (graine fixée).
- Séries : « Meute » = Écorce, Écorce, Cortège. « Promenade » = Roses, Promeneur (N), Écorce, Promeneur, Promeneur (D).
- Système D · Semis : chaque épine ou liane bloquée plante une graine ; 1,8 s plus tard elle germe en ronce (un tap de plus). Blocage parfait = graine brûlée. Max 2 graines. La ronce respecte le plancher.
- Rage 1 · Sentier de ronces (tap) : pas 0,45 depuis 1,35, 4 / 5 / 6 ronces, la 3e est une rose. Contre : rayon au sol.
- Rage 2 (D) · Procession : contacts 1,8 / 3,6 / 5,4 / 7,2, un égaré caché au 3e rang. Contre : onde douce.
- Dernier assaut (PV 1) : Écorce, Cortège, Épines avec rose, Écorce, Villageois. F 5, N 6, D 8 éléments. Contre : tir de lanterne.

## 4. P2 · La Ramure (tap / tenir / relâcher)
1. Marcheur de la ramure (relâcher). Contact 1,8, un toutes les 1,8. F/N/D : 1 / 2 / 3. Contre : onde douce. D : le dernier porte une racine tendue : tap. Remplace le Coup de branche.
2. Fouet à contretemps (tap). Coups à 0,9 / 1,35 / 2,25 / 2,7. F/N/D : 2 / 3 / 4. Contre : rayon au sol.
3. Racine remontante (tap). Sillon de mousse lumineuse, impacts 1,35 et 2,25. Contre : éclats. D : 3e à 3,15.
4. Boule (tenir, relâcher, tenir). Sans racines ni signal. Tenir 1,8-2,4 ; contact 3,6 : relâcher (repoussée, 0 dégât) ; tenir 4,05-4,65. Durée 5,1. Tap pendant un passage ou appui tenu au contact : 1 PV. Fatigue remise à zéro au relâcher. Contre : onde douce.
- Système D · Relâche piégée : pendant la relâche de la Boule, racine à 3,15 : tenir, relâcher, tap, tenir. 0,45 s pour retrouver l'appui. Seul sort mêlant tap et tenir.
- Rage 1 · Étreinte : racines alternées G/D, pas 0,45 depuis 1,35, 3 / 4 / 5 ; un villageois 1,8 après la dernière. Contre : cloche.
- Rage 2 (D) · Pluie de glands : 5 glands en « 2 + 1 », tous à bloquer. Contre : éclats.
- Dernier assaut · Double Ramure : Fouet, Racine, Boule, Fouet. F 3 sorts, N 4, D 4 avec Fouet à 4 coups et villageois final. Contre : rayon au sol.

## 5. P3 partie 1 · Le Bois-Sourd (tap / tenir)
1. Poing de souche (tap + tap). Poing 1,35, onde 0,9 après. F/N/D : onde seule / onde / onde et 2e poing. Contre : cloche.
2. Balayage de ramure (tenir 1,8-2,4). Contre : rayon au sol. D : retour après 0,9 de relâche.
3. Racines surgies (tap). Une toutes les 0,45 depuis 1,35, la dernière sous le Veilleur. F/N/D : 2 / 3 / 4. Contre : éclats.
4. Étau de racines (tenir puis relâcher). Tenir 1,8-2,4, relâcher à 2,4. Contre : cloche. D : 2 étaux, le 2e à 3,6, relâche 1,2 s obligatoire.
- Système D · Cadence cassée (optionnel, voir § 9) : la rafale perd un temps, trou de 0,45 au milieu ; tap trop tôt = tombe dans la récupération.
- Rage 1 · Racines en série : pas 0,45, 4 / 5 / 6. Contre : rayon au sol.
- Rage 2 (D) · Étau puis poing : étau 1,8, poing 3,6. Contre : cloche.
- Dernier assaut · Il s'arrache : Étau, Poing, Racines, villageois, Balayage. F 4, N 5, D 5 avec Racines à 4. Contre : tir de lanterne. Le villageois forme sa propre série.

## 6. P3 partie 2 · Le cerf de bois
1. Tempête de pétales (tenir 1,8-2,4). Contre : cloche. D : deux vagues séparées de 0,9 de relâche.
2. Bois du cerf (tap). Pas 0,45 depuis 1,35. F/N/D : 3 / 4 / 5. Contre : éclats. D : dernier coup retardé de 0,9.
3. Pas du cerf (tap). Impacts 1,35 et 2,25, tous à bloquer. F/N/D : 2 / 2 / 3 (3e à 2,7). Contre : rayon au sol.
4. Charge du cerf (tenir puis relâcher). Tenir dès le tell, relâcher au contact à 1,8. Contre : rayon au sol. D : cabrage, contact à 2,7 ; appuyer dès le tell dépasse 1,24 et fait éclater le dôme.
- Système D · Le chant s'arrête : en D, le chant se coupe pendant le sort ; tells visuels conservés.
- Rage 1 · Pétales longs : 2 vagues, 0,9 de relâche. Contre : cloche.
- Rage 2 (D) · Bois en rafale : 6 coups au pas 0,45. Contre : éclats.
- Dernier assaut · Le chant s'arrête : Pétales, Rafale, Charge, Pas ; chant coupé dès le 3e sort. F 3, N 4, D 4 avec Rafale à 5. Rejoué : le chant revient puis se recoupe. Contre : tir de lanterne.

## 7. Retirés, corrigés
Compter, Lire le sol, Feinte supprimés (Feinte notée pour le C4, page Notion « LumemBell Idée »). Gland doré non retenu. Liane-lasso reste un tap. Coup de branche (P2) remplacé par le Marcheur de la ramure. Procession à 1,8 d'écart. Boule : retour à 4,05.

## 8. Lisibilité du relâcher (sans texte)
- Villageois : lueur douce qui pulse, bougie, aucune racine tendue, marche lente ; à l'oreille, note longue qui s'approche.
- Racines tendues = frapper, bougie = repousser ; un égaré caché ne l'est que par ses racines (tell 0,8).
- Montée visuelle : la masse ou le villageois grossit jusqu'au contact ; un halo se referme sur le Veilleur à l'instant du relâcher.
- Apprentissage : anneau « tenir puis relâcher » (jamais le cercle d'esquive).

## 9. À valider
- Direction : berceuse = métronome, chant coupé au dernier assaut de la P3 partie 2.
- Tenir dès la P2 (Boule) ; relâcher en P2 seulement dans la Boule et les rages.
- Trois systèmes D (Semis, Relâche piégée, Cadence cassée) : trop à apprendre ? Si l'un saute, garder Semis et Relâche piégée.
- Toutes les valeurs (provisoires).
- Tutoriel : « Rester en place » se débloque aussi par la rose (P1).
- Aide visuelle : repère de blocage en P1 et P2, jamais le cercle d'esquive ; verrouillée en Difficile et en Épreuve.

## Point pour le projet Lore (non modifié ici)
Les « égarés » et les villageois ne sont pas définis dans `docs/LORE.md`. Lecture recommandée : égarés = corruption de la forêt sans parasite, lueur faible et pulsante comme le Colosse ; seul le signal jouable (racines tendues) les distingue. À valider : titres « Bois-Sourd » / « The Deafwood », « The Boughs », texte du tutoriel « Repousser » (FR + EN).
