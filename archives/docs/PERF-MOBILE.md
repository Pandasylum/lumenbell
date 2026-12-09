# Audit performance mobile (lecture seule)

Méthode : `git grep` ciblés + lecture d'environ 30 lignes autour de chaque résultat. Aucun code modifié, aucun build, aucun test. Rien n'a été mesuré sur téléphone : les gains sont des estimations à confirmer par un profil réel.

## Déjà en place (ne pas refaire)
- Plafond de résolution tactile : `LB.DPR_COARSE_MAX=1.5` (`shared/js/00-lb.js`), repris par `fitMain` du Chapitre II (`92-events.js`).
- `shadowBlur` réduit à ×0,5 sur tactile, avec baisse adaptative (`shared/js/14-quality.js`, `LB.quality.watch` à chaque image).
- Veilleur (`shared/js/20-watcher.js`) : sur téléphone, ni `filter` ni `shadowBlur`, chemins `Path2D` et dégradés fixes mis en cache.
- Sons : fichiers en groupes `sounds/<groupe>.js` chargés par scène (+ avance), tampons décodés libérés quand la scène change (`12-audio.js`).
- Phare : tour fixe, ciel, mer, bâton et fenêtres sont des calques pré-calculés (`calqueFixe`, `calqueRogne`, `pharePose` mémorisé).

## Tableau (gain décroissant)

| Où | Problème | Gain | Risque | Classe |
|---|---|---|---|---|
| `41-beacon-da.js` `ciel` : `brumeVie`, `ecume`, `halo` | 14 dégradés radiaux recréés à chaque image (9 brumes + 5 écumes) + `rnd(seed)` relancé par nuage et par brume | fort | faible | visuel |
| `41-beacon-da.js` `gl`, `oeil`, `glow`, `faisceau`, `vague` (appelés par image) | `createRadialGradient` / `createLinearGradient` par appel ; plusieurs `gl` par image dans `sceneTour` et les sorts | fort | faible | visuel |
| `41-beacon-da.js` `nuages`, `merVagues` | `new Path2D(chaîne SVG)` reconstruit et reparsé à chaque image (7 nuages + vagues) | moyen | faible | visuel |
| `41-beacon-da.js` `chair` / `brin` / `racines` (tentacules) | courbes de Bézier + dégradés refaits à chaque image ; la partie fixe est déjà en calque (`STAT`), pas la partie animée | moyen | moyen | visuel |
| `42-beacon-da-game.js:46` et `40-boss-drowned-beacon.js:263` | `ctx.filter='brightness(1.9)'` sur toute la tour pendant 0,15 s après un coup (`hasFilter` ne coupe que les navigateurs sans filtre, pas les téléphones) ; à confirmer : saccade au coup sur mobile | moyen | faible | visuel |
| `41-beacon-da.js` `sceneTour` | `POSE0()` recrée l'objet de pose (`LISTE.forEach` + `abs({...T})`), `LQ.filter` ×3, `{...pose}` + `delete`, `Math.max(...map)` dans `gueule` : allocations à chaque image → ramasse-miettes | moyen | faible | logique |
| `42-beacon-da-game.js` `etat(D)` | nouvel objet d'état, fermetures et tableaux (`cast`, `vise`, `fouets`, `vagues`, `pierres`) recréés à chaque image | faible | faible | logique |
| `41-beacon-da.js:23-28` `pc`, `feu` | `shadowBlur` et `filter=blur()` : à confirmer qu'ils ne servent qu'à la fabrication des calques (cache), pas par image | faible | faible | visuel |
| `12-audio.js` `raw` / `bufs` | le base64 de chaque groupe reste en mémoire (≈ +33 % du fichier) en plus du tampon décodé PCM ; `raw` n'est pas libéré après décodage | moyen | moyen | moteur |
| `12-audio.js` `play` | aucun plafond de voix simultanées trouvé (un `createBufferSource` + `createGain` par son) ; sons en rafale en rage = pic de CPU | moyen | moyen | moteur |
| Sons au démarrage (`sounds/*.js`) | plus gros : `phase3.js` 811 Ko, `outro.js` 630 Ko, `intro.js` 395 Ko, `menu.js` 343 Ko, `commun.js` 308 Ko, `phase1.js` 265 Ko, `phase2.js` 251 Ko (Chapitre I) ; `intro` et `outro` pourraient attendre leur scène si l'avance (`ahead`) les charge trop tôt | faible | faible | moteur |
| `site/index.html` 916 Ko, `site/ch2/index.html` 706 Ko, `site/ch1/index.html` 637 Ko | pages HTML monolithiques : analyse et exécution du JS au démarrage, avant le menu | faible | moyen | moteur |
| `apk/assets/icon-only.png` 463 Ko, `icon-background.png` 366 Ko | gros PNG d'icônes (poids de l'APK, pas de la fluidité) | faible | faible | doc |
| `shared/js/00-lb.js` `LB.dpr` | plafond tactile à 1,5 ; passer à 1 sur les téléphones lents réduit fortement le remplissage (à décider avec le visuel) | fort | moyen | moteur |

## Réponses aux 5 questions
1. **Boucle de dessin** : l'essentiel du coût restant est dans le phare (voir lignes 1 à 7). Le Chapitre I et le Veilleur sont déjà passés par `cacheLayer`.
2. **Canvas / DPR** : plafond présent (1,5 tactile, 2 ailleurs) ; pas de plafond en pixels absolus ni de mode « basse résolution » automatique selon le temps d'image.
3. **Chargement** : sons en groupes par scène, déjà paresseux ; reste le poids des groupes et du HTML monolithique. Les sons du Chapitre II n'ont pas été listés (dossier `site/ch2/sounds` non trouvé par `ls -S`, à vérifier).
4. **Audio** : décodage unique par contexte, libération à la sortie de scène ; base64 conservé et pas de plafond de voix.
5. **Phare « pas lisse »** : par image, dégradés recréés (`halo`, `gl`, `glow`), `Path2D` reparsés (nuages, vagues), tentacules animés non cachés, allocations dans `sceneTour` / `etat`, et `filter` au coup. Piste douce : mettre les halos et brumes en sprites pré-rendus (comme `GLC` dans `64-prologue.js`) puis les dessiner avec `drawImage`.

## Limites
Rien mesuré sur appareil ; `hasFilter` et le contexte de `pc` / `feu` (cache ou image) non vérifiés ligne à ligne ; `docs/` seul modifié.
