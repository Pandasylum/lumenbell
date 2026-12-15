# Hauts faits (« Feats ») : règles et socle commun (14 déc. 2026)

Planche validée par Kevin le 14 déc. 2026 (planches/missions.html du projet) : elle fait foi pour le rendu, les textes et les règles.

## Règles validées
- Tout haut fait se valide en réessayant : aucun n'est manquable pour de bon.
- « Sans être touché » = en Normal ou plus.
- Les défis « chapitre entier » sont liés aux Épreuves (qui forcent à recommencer depuis la phase I).
- Un cumulatif = une seule cloche à paliers (encoches sur la lèvre) ; sur Steam, un succès par palier ; chaque nouveau chapitre ajoute un palier.
- Toutes les cloches : se rééteint en jeu quand un chapitre ajoute des hauts faits ; sur Steam, un palier par chapitre (jamais de succès retiré).
- La lanterne se rallume toujours = battre un boss après au moins 20 défaites cumulées contre lui (jamais remises à zéro).
- Carillon de nuit : gardé éteint pour quand les six chapitres seront sortis (hors de Toutes les cloches, pas encore sur Steam).

## Socle (lot 1)
- Module commun `shared/js/31-feats.js` : table `LB.FEATS` (48 cloches, 56 succès), état dans la clé commune `lb-feats` (jamais effacé, même par « Réinitialiser la progression »), API `LB.feats.unlock / add / state`.
- Hub : bouton « Hauts faits / Achievements » en haut à gauche (miroir de la roue) ; carte sous le titre LumenBell ; carillon de 6 poutres ; appui = la cloche se balance et sonne, titre + indice à droite. Sur téléphone en portrait, le bouton perd son libellé (cloche seule) s'il toucherait le titre.
- Combat : plaque aux couleurs du chapitre, en bas de l'arène, mini-cloche qui sonne + titre seul, environ 4,5 s, en file, jamais pendant une cinématique. Son : la cloche du hub (`shared/sounds/haut-fait.mp3`).
- Branchés : les 7 compétences (premier blocage, esquive, dôme tenu jusqu'au bout, relâcher, reflet laissé passer, première riposte, première défaite) et Veille (hub trois minutes sans rien toucher). Les autres sont affichés éteints, sans déclencheur (lot 2).

## Conditions et compteurs (lot 2)
- Suivi de l'essai dans `shared/js/31-feats.js` (mémoire de la page ; seuls les déblocages et compteurs vont dans `lb-feats`). Le chapitre annonce `phase`, `hit`, `lost`, `won` ; tables `PHF` (phase gagnée → haut fait, genres de coups exclus) et `CHF` (fin, Difficile, Épreuve). Un chapitre de plus = une entrée dans `CHAPS`, `CHF`, `PHF` et ses hauts faits dans `LB.FEATS`.
- Un essai de phase remet les coups à zéro (tout se refait en réessayant). « Sans être touché » : Normal ou plus. Le C3 : la partie 2 (le cerf) reprend sans effacer les coups de la souche.
- Genres de coups : Touche pas à ma boule = boule à chaîne de la phase I ; Pas dupe = un reflet esquivé (pas un coup) ; Même pas mouillé = vague ou Lame de fond ; Pas de strike = Boule ; Pas de bras, pas de chocolat = Fouet.
- Sorts jugés par le chapitre : Au cœur de l'Embrasement (Embrasement ou Embrasement final, la rage entière sans coup, enchaînement compris), Hors de portée (Danse des chaînes, Difficile), Marée montante et Tempête de cloches (le sort entier arrêté), L'œil du cyclone (une série avec tenir à vortex, sans coup), La tête hors de l'eau (forme I du Phare sans coup).
- Fin de chapitre = chute du boss de la phase III (le final du C1, la sortie du C2, la chute du cerf au C3) ; en Épreuve, la même chute vaut Épreuve réussie. Difficile = Difficile ou Épreuve Difficile.
- Coups arrêtés (100 / 500 / 1 000) : garde, esquive, tenue et relâcher ; un reflet laissé passer n'en est pas un. Longue série : 50 coups arrêtés d'affilée en Normal ou plus, sans coup reçu ni défaite, d'une phase à l'autre.
- La lanterne se rallume toujours : les défaites sont comptées par phase de chaque chapitre (un boss = une phase) et jamais remises à zéro ; la victoire de cette phase, après 20 défaites, allume la cloche.
- Épreuve : la cape intacte et la lanterne sans rouge se jugent sur la dernière traversée (une mort ramène à la phase I) ; Revenant = tomber en phase III puis réussir la même Épreuve, sans repasser par le menu.
- Toute l'histoire : intro et outro de chaque chapitre vus jusqu'au bout (Passer ne compte pas ; rejouer depuis le menu compte). Toutes les cloches : allumée seulement si tous les autres (sauf Carillon de nuit) sont complets ; rééteinte au chargement quand un chapitre en ajoute.
- Épreuve de la terre (C3) : créée le 14 déc. (docs/decisions/2026-12-14-epreuve-terre.md) ; elle passe `trial:true` au suivi (`CHF[3].trial`), donc Passé par la terre, le 3e palier d'Une épreuve et Toutes les cloches peuvent s'allumer.
- Réglages du hub : bouton « Réinitialiser les hauts faits » / « Reset achievements » sous « Réinitialiser la progression » (même appui maintenu 2 s, efface `lb-feats` seul). Test : `tests/feats.js` (règles) et `tests/hub.js` (bouton).

