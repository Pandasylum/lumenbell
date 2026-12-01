# 2026-12-01 · C2 : parade et contres alignés sur le Chapitre I

Périmètre : `chapters/ch2-silent-bells/` (rien dans `shared/`). Le Chapitre I fait foi. Comparaison : fenêtres, récupération, étourdissement, riposte, contre de rage, pause.

## Identiques (aucun écart)
- Fenêtres de bloquer / esquiver, grâce, parfait, récupération, étourdissement (base, plancher, marge) : même code partagé `LB.hero`.
- Riposte après série sans faute : C1 `miss===0`, C2 `pat.ok` (un coup reçu la casse) ; dégâts 1.
- Rage : relance, rugissement, plafond de soin : `LB.rageState` / `LB.BOSS_RULES` (partagé).
- Éclats de pluie en Difficile : grâce +0,13 s et étourdissement 0,14 s = `DG.wide` / `DG.fall` du C1.

## Écart trouvé et corrigé
1. **Pause après un contre réussi.** `R_CNT.next` (1,45 s) était compté depuis le début de la riposte : après un contre ordinaire (1,3 s) la série suivante repartait 0,15 s après sa fin, après un contre de rage (2,2 s) sans aucune pause, pendant l'étourdissement du boss (0,55 s). Au C1 : fin du contre → boss étourdi 0,55 s → attente rand(0,8 ; 1,4) (Difficile rand(0,5 ; 0,9)). Maintenant : pause comptée depuis la fin de la riposte, table `R_CNT.rest` = 1,65 s Facile/Normal, 1,25 s Difficile (0,55 + moyenne de l'attente C1). Fixe, non aléatoire. Fenêtres, durées de riposte, dégâts inchangés.

## Écarts gardés (à valider)
- Pause après une série ratée (`nextFail` 0,95 s depuis la fin) : au C1, boss « raté » 0,9–1,0 s puis attente. Non modifiée (comportement validé, effet sur le rythme de l'échec).
- Plancher d'étourdissement : C1 phase III 0,22 s (`R_T.min`), C2 0,14 s (défaut partagé). Non modifié (toucherait la difficulté des anneaux, 0,34 s d'écart).
- Pluie d'éclats : un éclat touché supprime la riposte (au C1 le cri ne donne jamais de riposte) ; spécifique C2, gardé.
- Contres : C2 ordinaire 0,55 / 1,3 s, harpon 0,7 / 1,7 s, rage 1,25 / 2,2 s (gardé, voir ci-dessous ; décision `2026-12-01-c2-phare-rages`) ; C1 0,35–1,0 / 1,15–1,9 s. Dans la fourchette, non touchés. Valeurs déjà validées non modifiées : rage 2 Difficile de la Voix 1,16 s, éclair de riposte du harpon, double onde en rage 2. 

## Mise à jour : durée du contre de rage (même jour) — 2,2 s gardée
- Un passage à 1,9 s (durée du `bolt` du C1, phase III) avait été fait puis **annulé** : la durée du contre de rage du C2 dépend de son animation (impact 1,25 s, queue 0,95 s, maquettes), pas d'un alignement sur le C1. C1 n'a d'ailleurs pas de durée unique (phase III 1,9 s, phase II 5,55 / 5,65 s, phase I ≈ 1,05 s).
- `R_CNT.rage` = 2,2 s, impact 1,25 s : valeurs de la décision `2026-12-01-c2-phare-rages`, inchangées.
- Pause : `gt + c.dur + R_CNT.rest` suit la durée sans réglage ; avec 2,2 s : fin de riposte + 1,65 s (Facile/Normal) ou 1,25 s (Difficile), soit 3,85 s / 3,45 s après le départ du contre de rage. Cohérent.
- Non touchés : rage 2 Difficile de la Voix (1,16 s), éclair de riposte du harpon, double onde en rage 2.
