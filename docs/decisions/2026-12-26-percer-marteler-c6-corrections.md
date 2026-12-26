# Percer et Marteler au tutoriel, corrections du C6 (26 déc. 2026)

Kevin : « oui », puis « sinon apporte toute les corrections proposé ». Remplace les points 1 à 4 « À trancher » de `2026-12-26-relecture-oeil-neuf.md`, et « le dernier choix compte » (`2026-12-25-c6-films-menu-code.md`) pour le film revu depuis le menu.

## Percer (C5) et Marteler (C6)
- Leçon en combat, règles de `2026-12-23-lecons.md` : phase I, Facile et Normal, jamais en Épreuve, jusqu'à la première réussite. L'ouverture reste ouverte, le jet pousse sans briser le bouclier, sans limite de temps. Phrase (`LB.consigne`) et bouton qui bat. Difficile : rien n'attend, la phrase précède chaque occurrence jusqu'à la première réussite.
- Les phrases sont celles déjà validées pour la cour ; elles vivent dans `LB.CONSIGNE`. Aucun texte nouveau.
- Écran Tutoriel : onze entrées. Les deux scènes sont celles de la cour (`cour:` dans `09-tuto.js`), jouées par un robot. Une entrée s'ouvre au premier geste réussi, la cour aussi ; qui a fini le C5 ou le C6 les a déjà.
- « Entraîne-toi » tire aussi Percer et Marteler, une fois ouverts.

## C6
- Scène de fin de la phase I : le Doyen garde les blessures de la fin du combat.
- Noms de la phase III : « Nocthrys », puis « Vharos, le Roi Spectral » (Vharos, the Spectral King), puis « Vharos, le Dévoré » (Vharos, the Devoured ; Kevin, 26 déc. : pas « le Monstre »).
- Nom de la phase et du boss aux dernières secondes de chaque entrée, et des passages de la phase III (`LB.scene.nom`, `TPS.nom`).
- Défaite en phase II ou III : reprise au début de la partie atteinte, PV pleins des deux côtés. Choisir la phase la reprend du début.
- Revoir la fin depuis le menu ne change pas le choix gardé pour le C7 ; finir le chapitre l'écrit.

## Aide visuelle
- C6 : la frise montre l'ouverture (même éclat qu'au C5), « ne rien faire » (éclat creux) et marteler (un éclat par appui restant).
- C4 : le leurre (phase II) et le souvenir (phase III) paraissent en éclat creux, comme les reflets du C2 et les roses du C3.
- C4, phase III, aide visuelle active : les sorts à tenir arrêtaient l'image (table effacée, `P3T.tenue`). Corrigé ; `tests/ch4-p3.js` joue désormais avec l'aide.
- C1 à C4 : le contre part seul, il n'y a pas d'ouverture à signaler.
