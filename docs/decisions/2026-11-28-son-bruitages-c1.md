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

## Retours d'écoute (même branche, même PR passée en brouillon)

1. **Cri du Colosse** : trois couches (`CRY` : fichier à 0,92 de vitesse, doublure à 0,74 décalée de 15 ms, choc `impact` à 0,7) et volume de base relevé ; `cry()` sert `hurtCry`, `roar` et `painCry`.
2. **Sorts** : lancement selon l'attaque (`SPELL_L` : `feu-annonce`, `feu-preparation`) et impact selon le coup (`SPELL_I` : `feu-jet`, `grand-elan`) à la résolution des souffles, jets, flammes, geysers, déflagrations, glace et vagues ; sorts du Veilleur : `orbe` au lancement (orbe, bague, rayon, foudre) et `orbe` plus aigu à l'impact (`sOrbHit`).
3. **Volume** : un seul réglage, `SFX_MASTER` = 0,7 (−30 %), appliqué à `snd`, `tone` et `noise`. Cris, sorts et orbe ont un volume de base relevé pour rester présents. La musique et l'ambiance des cinématiques (`toneA`) n'en dépendent pas.
4. **Pierre** : tout coup sur le Colosse (phases I, II, III, coup ultime) joue `toucher` + la recette du contre du marteau P3 (`stoneHit`, reprise telle quelle et laissée intacte pour le marteau) ; la chauve-souris de P3 (tons métalliques) prend la même recette. Reste du métal : le coup du creuset (voulu) et la cloche.
5. **Phase II, fin de la 2e rage** : `RIP_SND` sonorise sept temps forts (arrivée du creuset, coup, charge du rayon, câble tranché, creuset sur la tête et lave, bascule, plongeon dans la lave), calés sur `DG.rip` et la maquette (c.t = temps de la maquette − 1,05 s). La 1re rage est sonorisée de la même façon (`RIP_SND[1]`).
6. **Calages** : silence ou montée en début de fichier mesurés ; rognés sans réencodage (`ffmpeg -c copy`) : `cri-chute` −0,10 s, `cri-entree` −0,08, `cri-rage` −0,05, `feu-annonce` −0,24, `feu-preparation` −0,16, `orbe` −0,13, `grand-elan` −0,10. Les autres départent à moins de 50 ms ; `coup-sourd` (0,3 s), `toucher` et `cri-touche` montent dès l'attaque.

## Sons à fournir pour mieux rendre

- `cri-colosse` : rugissement très grave (30–120 Hz), attaque sèche, 1,5 s, pour remplacer les couches.
- `pierre-coup` : coup sur pierre massive, craquement net et grondement, 0,5 s, pour remplacer `toucher` + synthèse.
- `creuset-cogne` : grand creuset de fonte qui heurte, métal sourd, 0,8 s ; `cable-tranche` : câble qui claque, 0,4 s ; `lave-versee` : fonte qui se déverse et éclabousse, 1,5 s ; `creuset-chute` : chute puis plongeon dans la lave, 2 s.
- `sort-impact-feu` et `sort-impact-lumiere` : impact net d'un sort de feu (0,8 s) et d'un sort de lumière (0,8 s).

## À valider

- Le réglage −30 % touche aussi les sons encore synthétisés du jeu (cloche en jeu, foudre) ; les cinématiques gardent leur niveau.
- Rage 1 de la phase II sonorisée à son tour (huit temps forts, `RIP_SND[1]`) ; aucun saut dans les deux séquences. Le −30 % sur les sons synthétisés est validé.
