# C7, phase III : les trois parties s'enchaînent (27 décembre 2026)

Rien ne change à l'écran tant que les parties 2 et 3 ne sont pas dans le jeu. Code : `chapters/ch7-the-first-bell/src/js/40-parties.js`.

## Appliqué (déjà décidé, `docs/C7-FICHE.md`)
- Aucun panneau entre les parties. La jauge de l'Umbryn repart pleine à chaque partie.
- PV du Veilleur : gardés de la partie 1 à la partie 2, rendus au début de la partie 3.
- Tombé en partie 1 ou 2 : on reprend en partie 1. Texte de la défaite 2 : celui de `2026-12-22-lore-c7.md`.
- Phase gagnée, ouverture de la suite et vraie fin : à la dernière partie seulement.

## Proposé, à valider en jouant
- Tombé en partie 3 : partie 1 en Normal et Difficile, partie 3 en Facile (`PART.reprise`, une valeur à changer).

## Pour coder une partie
`S.part` vaut 1, 2 ou 3. Une partie s'inscrit dans `PARTIES[n]`, dans son propre fichier ; le moteur du Premier et le déroulé n'ont plus à changer. Les images d'une autre partie sont rendues au passage.
