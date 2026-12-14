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
- Hub : bouton « Hauts faits / Feats » en haut à gauche (miroir de la roue) ; carte sous le titre LumenBell ; carillon de 6 poutres ; appui = la cloche se balance et sonne, titre + indice à droite. Sur téléphone en portrait, le bouton perd son libellé (cloche seule) s'il toucherait le titre.
- Combat : plaque aux couleurs du chapitre, en bas de l'arène, mini-cloche qui sonne + titre seul, environ 4,5 s, en file, jamais pendant une cinématique. Son : la cloche du hub (`shared/sounds/haut-fait.mp3`).
- Branchés : les 7 compétences (premier blocage, esquive, dôme tenu jusqu'au bout, relâcher, reflet laissé passer, première riposte, première défaite) et Veille (hub trois minutes sans rien toucher). Les autres sont affichés éteints, sans déclencheur (lot 2).
