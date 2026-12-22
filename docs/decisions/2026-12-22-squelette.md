# Squelette des chapitres (22 déc. 2026, demande de Kevin)

Demande : « créer un squelette pour maintenir la cohérence DA et sonore sur les futurs chapitres et tester ceux existants », pour ne plus comparer à la main à chaque fois.

## 1. Le modèle : `tools/modele-chapitre/`
`python3 tools/nouveau_chapitre.py ch4-frostbound "Frostbound"` crée un chapitre qui se joue du menu à l'outro : trois phases, trois difficultés, Épreuve, rages, dernier assaut, contres, aide visuelle, hauts faits, téléphone paysage. Tout vient de `shared/`. Rien n'y est inventé : dessins en blocs gris, textes « À ÉCRIRE », musiques prêtées par le Chapitre I. La fiche `CLAUDE.md` créée avec lui liste ce qu'il reste à remplir. Un chapitre existant n'est jamais écrasé.

## 2. Le contrôle : `tests/squelette.js`
| Volet | Ce qui est mesuré |
|---|---|
| Code (`statique`) | 36 pièces communes utilisées, lignes recopiées de `shared/` ou d'un autre chapitre, numéros de fichiers, vortex redessiné, son fabriqué, réverbération, boucle à part, son listé jamais joué, musique absente d'une scène, repère « À ÉCRIRE » |
| Jeu (`ch1`, `ch2`, `ch3`), téléphone paysage | menu, 9 s de chaque phase, intro, outro : pixels recopiés, tracés, mémoire des calques, clarté, couleurs criardes, part de tons chauds, sons fabriqués vraiment entendus, légende sur les jambes du Veilleur |
| Sons (`sons`, `statique`) | durée, silence au départ et à la fin, volume sur haut-parleur de téléphone, fichiers orphelins ou en double. Musiques : seulement leur présence par scène (elles sont en refonte) |
| Modèle (`modele`) | un chapitre neuf est créé et mesuré : zéro écart exigé |

Les limites sont dans les tables en tête du fichier. **Un écart déjà présent est noté dans `tests/squelette-ecarts.json` et ne bloque pas ; un écart nouveau, ou qui grossit de plus de 15 %, fait échouer la CI.** Écart réglé : `--update` l'enlève. Relever un écart est une décision.

## 3. Ce qu'il ne fait pas
Il ne juge ni la beauté, ni la ressemblance à la planche : l'œil et `docs/DA-REGLES.md` restent la preuve. Le temps par image est donné à titre indicatif (il dépend de la machine). Les légendes ne sont contrôlées que contre le Veilleur dessiné en direct. Le final du C1 n'est vu que dans le code, pas à l'écoute.

## 4. Écarts trouvés le 22 déc.
- C1 : synthèse dans `64-music` (final, plan large) ; 2 lignes de `shared/` recopiées (`21-decor-kit`) ; Fonderie (P2) plus chaude que le reste (fond validé, gardé) ; légende sur les jambes du Veilleur (intro, plan 3) ; intro 8 Mpx, outro 51 Mo de calques.
- C2 : foudre recopiée ; repli synthétique jamais entendu et réverbération dans `04-sfx`, `64-music` ; P3 46 Mo de calques.
- C3 : vortex rangé dans le chapitre (dessin validé ; à passer dans `shared/` avant qu'un autre chapitre s'en serve) ; P2 5,6 Mpx, outro 36 Mo.
- Sons : 20 fichiers qu'aucun chapitre ne prend ; 4 partent avec un silence ; 2 trop faibles, 1 trop fort.
Repère de poids : 3 Mpx recopiés par image et 20 Mo de calques (`docs/PRINCIPES.md`).
