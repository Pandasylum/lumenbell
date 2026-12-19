# Aide visuelle : une frise commune, adaptée à chaque sort (19 déc. 2026)

Décision de Kevin du 19 décembre 2026 sur planche Avant/Après (`docs/planches/aide-visuelle-c1.html`, `-c2.html`, `-c3.html`, sources `src-aide-visuelle/`) : v1 « ça me plaît, plus dans la DA du jeu », v2 « ok ». Suite du point 4 de `2026-12-19-tuto-difficulte.md`.

## Ce qui ne change pas
- Option « Aide visuelle » : Facile et Normal, décochée par défaut, verrouillée en Difficile et en Épreuve, proposée à la 3e défaite en Facile (`LB.help`).
- Aucune valeur de jeu (fenêtres, durées, PV). La barre de récupération sous les pieds reste.

## La frise (`LB.cue.track`, `shared/js/28-ui.js`, table `LB.CUE_T`)
Une seule pièce aux trois chapitres, au-dessus du Veilleur. Les marques glissent de la droite vers une aiguille ; toute la série est visible d'avance.
| Marque | Geste |
|---|---|
| éclat plein | appuyer (bloquer, esquiver) |
| éclat puis lame | tenir tant que la lame passe l'aiguille |
| lame puis étoile | relâcher à l'étoile |
| éclat creux | ne rien faire (reflet, rose) |

- La dalle claire à droite de l'aiguille est la fenêtre du geste, à l'échelle (plus large en Facile).
- Rendu dans la DA : monture de pierre taillée, éclats à facettes (assise, masse, touche), liseré clair, couleur du Veilleur du chapitre (`--ward`), aucun halo.

## Repères retirés
- C1 : barre et cercle (`LB.cue`, `LB.cue.bar`, `LB.cue.ring`), pastilles de série du pont.
- C2 : demi-cercle des tenues, anneau pointillé des reflets, anneau blanc permanent, ellipse sous les pieds des faisceaux.
- C3 : anneau qui se referme, arc du dôme, ellipse sous les promeneurs. Le C3 n'avait aucun repère pour les appuis, les roses et les tenues : la frise les couvre.

## Sorts couverts
- C1 : pont (combo de marteau, flamme, jets et rochers de la fureur, frappe), Fonderie et Clocher (tous les coups de la série en cours).
- C2 : toute menace de `S.threats` (appui, tenue de `ta` à `tb`, reflet `real:false`).
- C3 : toute menace de `S.th` (`tap`, `rel`, `pass`, `rose`), phases I à III.
