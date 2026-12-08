# 2026-12-08 · Nettoyage et audit de cohérence C1 / C2 / C3

Session de nettoyage. Le C1 fait foi ; aucune règle ni valeur de jeu validée n'est changée.

## Fait
- Code mort retiré : `chestT` (C1 phase II), `BARKM`, `chefRest`, `LAUNCH3` (C3).
- Verrous des boutons de phase : plus aucun code local. `LB.hud.track(n,{trial})` laisse les trois phases ouvertes (option `unl` supprimée de `shared/js/28-ui.js`, `unlocked()` et `UNLOCK_ALL` supprimés du C2 et du C3). Les clés `lb-chN-unl` restent écrites.
- Fenêtres de garde du C3 (`DG.act`, `win`, `perfect`) : copies locales supprimées ; elles viennent de `LB.hero.dur` comme au C1 et au C2 (écart de 3 ms : 0,333 s au lieu de 0,33 s en Normal).
- Réussite d'un arrêt au C3 : `LB.hero.stopped` (retour à prêt commun, relevé du Tuto) au lieu d'un retour à la main.
- Dépôt : `archives/chapters` (import C2 et captures), `archives/build`, `archives/planches` supprimés (l'historique git les garde). Notes DA consolidées dans `docs/DA-REGLES.md` et `CLAUDE.md`.

## Vérifié, déjà commun
Machine à états du Veilleur et durées (`LB.hero`, `LB.HERO_T`), PV du Veilleur et retour entre phases (`LB.HERO_DIFF`, `LB.healFor` : C1 phases neuves, C2 et C3 `heal:true`), PV, seuils et rages des boss (`LB.BOSS_DIFF`, `LB.rageState`), HUD (`LB.hud`), dessin du Veilleur (`LB.drawWatcher`), aide visuelle (`LB.cue`, absente du C3 sur les villageois par décision).

## Écarts à valider (rien n'est changé)
1. **Position du Veilleur** : C1 x 250, pieds y 410 (pont) ; C2 x 230, y 430 ; C3 x 230, y 470 (champ, profondeur validée le 8 déc.). Le C1 fait foi : aligner x sur 250 au C2 et au C3 ? Le sol diffère par décor, à ne pas toucher sans planche.
2. **Musique à l'entrée de phase** : C1 et C3 lancent la musique de combat dès la cinématique d'entrée ; le C2 ne joue qu'un lit sonore pendant la cinématique et lance le morceau au bouton « Commencer ».
3. **Garde au C3** : jugée au tap sur le villageois avec son propre test de fenêtre (`resolveTap`), pas par `LB.hero.stops` (mécanique différente du C1/C2 : cible, pas impact de projectile) ; fenêtres et récupération communes.
4. **Exceptions C2 locales à garder** : `RAIN.grace`, `foolRec` (reflets), contre de rage 2,2 s (règle déjà validée).

## Suite (décisions de Kevin, 8 déc.)
- Position du Veilleur : inchangée.
- Musique C2 : le morceau de combat démarre dès la cinématique d'entrée (comme C1 et C3) ; la carte d'ouverture est silencieuse, le morceau repart au bouton.
- Relâcher (C3) : le geste n'était ni dans `shared/` ni au Tuto. `LB.hero.stopped(p,'release')` le signale, entrée « Relâcher / Release » et son animation dans `shared/js/30-tuto.js`, rattrapage de fin du C3 dans le hub (`TUTO_CATCH`). Le jugement du relâcher (fenêtre de contact, tenue minimale) reste dans `30-p1.js` du C3, car il dépend de la table de sorts du chapitre.
