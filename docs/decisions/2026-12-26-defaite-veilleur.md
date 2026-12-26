# 26 décembre 2026 · Défaite du Veilleur, une seule chute pour tout le jeu

**Kevin** : « Une belle animation commune, on se prend pas la tête », puis « Parfait défaite » (16 h 17 UTC) devant la planche `docs/planches/defaite-veilleur.html`.

**La chute** : le coup le rejette, un genou au sol (0,44 s), puis l'autre, la lanterne heurte le sol (0,84 s), il s'affaisse et la lumière faiblit. Même chute debout, dôme levé ou en plein saut (il retombe d'abord).

**Recette commune** : pose `chute` de `LB.drawWatcher`, temps et courbes dans `LB.CHUTE_T` (`shared/js/20-chute.js`). Un chapitre dessine la pose, attend `LB.CHUTE_T.ecran` avant sa carte et liste `veilleur-chute` (groupe commun). Rien d'autre.

**Durée** : 1,3 s avant l'écran de défaite partout (C1 phase I, C2 et C3 : 1,1 s avant). Écart au Chapitre I validé avec la planche.

**Son** : `veilleur-chute` part de la pose, dans les six chapitres (il manquait aux C4, C5 et C6). Ses deux chocs tombent sur le genou et la lanterne.

**C1 phase II** : il s'écroule sur son bloc au lieu de basculer dans le vide.
