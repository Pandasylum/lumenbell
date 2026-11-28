---
# 2026-11-28 · Son : bruitages du Chapitre I (branche `son/ch1-bruitages`)

## Décision

Les bruitages synthétisés du Chapitre I sont remplacés par les 30 fichiers Earshot (MP3 mono, CC0 / libres d'usage) posés dans `chapters/ch1-ember-bridge/sounds/` (dossier prévu par le moteur, décision `2026-11-28-son-moteur.md`). La musique ne change pas (session suivante). Le Chapitre II n'est pas touché. Les onomatopées du Chapitre I sont retirées (décision du 27 novembre) ; les titres « PHASE II » et « PHASE III » restent.

## Mise en œuvre

- `04-audio-sfx.js` : table `SFX` (volume de base et écart minimal par son), table `SFX_T` (écourtage de la cloche, délai de la chute) et `snd(nom, coef, options)` ; au plus 4 départs en 0,1 s et un écart minimal par son : aucun empilement saturé. Les anciens `thud`, `boom`, `whoosh`, `footfall`, `anvil`, `painCry`, `roar` gardent leur nom et leurs appels, mais jouent des fichiers (`impact`, `coup-sourd`, `grand-elan`, `pas`, `frappe`, `cri-chute`, `cri-entree` / `cri-rage`).
- Feu du Colosse (`feu-*`) et respirations du Veilleur (`veilleur-*`) sont distingués : blocage = `bloquer` + `veilleur-blocage` ; esquive = `esquiver` + `veilleur-esquive` ; coup reçu = `encaisser` + `veilleur-touche` ; chute = `veilleur-chute` (0,3 s après le coup fatal). Veilleur et Veilleure : mêmes sons.
- Au simple appui (garde ou esquive levée), seule la respiration `veilleur-*` joue : le son plein arrive à la réussite.
- Cloche : `cloche-sourde` discrète et coupée à 2,4 s à l'intro P3 ; `glas` à la cloche finale.
- Retrait des onomatopées : plus de texte flottant pour coups, cris, « CLANG », « BOOM », « COUP ULTIME » ; `CRIES`, `ONOSZ`, `float` et `HTXT` supprimés. Aucune règle, aucun rythme, aucun autre texte changé (les annonces `say` restent).
- Anciens bruitages supprimés : tout ce que la table remplace (tons et bruits des blocages, coups reçus, coups au Colosse, cris, chaînes, souffles, bombe, pont, plongeon, riposte, orbe) et la voix synthétisée des cris du Colosse (`cryVoice` reste, utilisé par le cri de la foudre).
- `tests/audio.js` : le Chapitre I intègre désormais ses fichiers (le Chapitre II toujours aucun) ; chaque `snd('nom')` a son fichier ; le bruitage du C1 se vérifie par fichier et sans empilement.

## Appels sans correspondance dans la table (laissés synthétisés)

Cloche en jeu en phase III (`ringBell` : onde de la cloche, foudre, contre) ; cri de la foudre (`megaCry`) ; carillons et grondements d'intro, de titre de phase et de cinématiques (intro, outro) ; sons de poses des attaques de phase III (piétinement, charge, queue) ; contre en anneau et chocs de la phase I (bague) ; charge, explosions et éclats du coup ultime de la phase II ; soin du Colosse (notes) ; fanal, flèches et pierre de la fin.

## À valider

1. `finEcho` : le `glas` dure 15 s et contient déjà sa résonance ; les quatre échos synthétisés sont supprimés au lieu de rejouer le fichier.
2. Pont brisé : `pont-brise` ne joue qu'à F.s ; les sons de F.j et F.c sont retirés (le fichier de 2 s couvre la séquence).
3. `resolveSword` : la table dit `epee` et `frappe` (anvil) ; seul `epee` joue à l'impact, `frappe` reste aux autres départs de frappe.
4. `rDamage` (P3) est rangé dans « encaisser + veilleur-touche » par la table, mais c'est un dégât au Colosse : joué en `toucher`, comme `rCnStep`.
5. `pas` et `impact` très discrets (0,22 et 0,4), à régler à l'oreille.
