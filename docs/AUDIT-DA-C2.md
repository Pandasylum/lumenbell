# Recensement DA du Chapitre II (7 déc. 2026) : écarts avec le C1

Lecture du code seulement (pas de capture, pas de comparaison à l'écran) : « écart » = critère de `docs/DA-REGLES.md` absent du code ; à confirmer à l'œil par Kevin. Rien n'est corrigé : aucun graphique sans planche validée.

## Décors
| # | Lieu | Constat (code) | Critères |
|---|---|---|---|
| D1 | **Phase II, salle des miroirs** (`24-backgrounds.js`, `mirFrame`, `pilier`, `miroirFele`, `escalier`) | Mur, piliers, voûte, miroirs : dégradés linéaires à 3 tons ; assises en rectangles translucides ; aucun `brush` ; un grand halo ambre en `screen` (rayon 330) pour la lanterne ; peu de liseré | 1, 2, 3, 4 |
| D2 | **Phase II, sol inondé et brume** (`mirFloor`, `mirrorFloor`, `mirMist`) | Sol = dégradé lisse ; brume = dégradés radiaux dessinés à chaque image (pas de sprite) | 1, 7, 8 |
| D3 | **Phase II, trappe** (`drawHatch`) | 4 dégradés par image, hors calque | 1, 8 |
| D4 | **Phase I, cale** (`coque`, `membrures`, `sol`) | Coque : dégradé 3 tons + assises + 260 rayures ; sol : dégradé + traits `screen` ; pas de `brush` clippé ; liseré présent sur les couples (OK) ; calques pré-rendus présents (OK) | 1, 2, 7 |
| D5 | **Phase I, lueurs** (`lights`) | Deux halos radiaux dessinés en direct | 4, 8 |
| D6 | **Menu et cinématiques** (`61-menu-scene.js`, `63-cine-da.js`, `64-prologue.js`) | Ciels et halos en dégradés en direct, 21 halos dans `63-cine-da.js` ; ciel en dégradé = permis (critère 1), halos à vérifier | 4, 8 |
| D7 | **Code mort** | `bg3` : tout ce qui suit `return` (ancien décor P3) est inatteignable ; à retirer au prochain lot | nettoyage |

Conforme (structure comparée au C1) : **Phase III**, décor A19 (`41-beacon-da.js`) : calques `calque`, `lisere`, `touches`, ombres portées ; même famille que le pont du C1.

## Sorts et contres
Indice utilisé : halos en dégradé (`glow…(`) par fichier, 0 pour les rendus de sorts du C1 contre :

| # | Élément | Halos | Constat |
|---|---|---|---|
| S1 | **Contres du C2** (`44-counters-help-frame.js`) | 21 | Contres bâtis sur des lueurs radiales plutôt que des formes en aplats |
| S2 | **Sorts de la Voix** : larmes, orbes, éclats (`64-prologue.js` : `orbMenace`, `ghostOrb`, `tearDrop`, `glassShard`, `shardSprite`) | 39 | Éclats et orbes à dégradé violet/blanc, halo sur chaque orbe |
| S3 | **Sorts de l'Ancien de Rouille** (`32-boss-rust-king.js`) | 14 | Lueurs de rouille et d'ancre en halo |
| S4 | **Sorts du Phare Noyé** : faisceau, pièces, bouée (`40-boss-drowned-beacon.js`) | 18 | Idem ; pièces lancées encore peu lisibles (décision C2 du 6 déc.) |
| S5 | **Réactions dans l'eau** (`46-water-fx.js`) | 6 | Anneaux en halos ; cohérent avec la planche validée, à juger à l'œil |
| S6 | **Forme II du Phare** (`56-form2-render.js`) | 8 | Halos autour de l'arme |

Hors C2 (autre fil) : C3 `06-da.js` (12 dégradés, 0 calque) et `40-draw.js` (26 halos) ; les sorts du C3 P1 (`38-fx.js`) suivent déjà le pinceau validé.

## Ordre proposé (un lot par session, planche d'abord, Opus sur accord de Kevin)
1. Phase II : D1 + D2 + D3 (le plus visible, le plus loin du C1).
2. Contres du C2 (S1) puis sorts Voix / Ancien / Phare (S2 à S4), une phase par lot.
3. Phase I cale (D4, D5), menu et cinématiques (D6), nettoyage D7.
