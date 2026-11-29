# 2026-11-28 · Chaque scène ne charge que ce qui lui sert (son et image)

Validée par Kevin le 28 novembre 2026 : chaque scène ne charge que ce qui lui sert ; les sons sortent de la page, ce qui remplace « un seul fichier » de `2026-11-28-son-moteur.md`. Branches `engine/son-par-scene` (moteur), puis `engine/sons-hors-page` (fichiers hors de la page, Chapitre I branché).

## Décision
Une scène ne charge et ne garde en mémoire que les sons (et, plus tard, les images) qui lui servent. Les groupes sont déclarés par scène ; un groupe commun garde les bruitages courts du Veilleur et des menus ; la scène suivante se charge en avance ; le reste est libéré.

## Pourquoi
Le Chapitre I embarque une quarantaine de MP3 décodés d'un coup : lourd en mémoire sur téléphone, et le décodage au premier geste retarde le menu.

## Règles
- Sans groupe déclaré : comportement inchangé.
- Un son pas encore décodé reste muet, jamais joué en retard.
- Fait ici : sons, dans `shared/js/12-audio.js` (API dans `shared/NOTES.md`). Images : pas encore, même principe à appliquer plus tard.
- Branchement des scènes du Chapitre I (menu, intro, phases 1 à 3, outro) : fait le 29 novembre, voir ci-dessous.

## Sons hors de la page (29 novembre 2026, `engine/sons-hors-page`)
- **Pourquoi** : chaque page du Chapitre I portait ses 40 sons en base64 (≈ 3 Mo sur 3,4 Mo) : tout était lu et analysé au démarrage, même ce que la scène n'utilise pas.
- **Où** : `sounds/<groupe>/*.mp3` (chapitre ou `shared/`), la racine de `sounds/` = groupe commun. Le build écrit un petit `.js` par groupe à côté de la page (`site/ch1/sounds/<groupe>.js`, base64 dedans) ; la page ne porte que la liste des groupes. Aucun son dans les `index.html` des chapitres. Le hub garde ses sons (inchangé), le Chapitre II n'en a pas.
- **Chargement** : balise script ajoutée par `LB.audio` quand une scène demande le groupe (`scene`, `preload`, `pack`) ; le groupe commun dès le départ. Adresse relative à la page : hors ligne, fichier local, APK (copie de `site/`, CSP `script-src 'self'`), zip itch.io (le build l'y met).
- **Mémoire** : le fichier compressé (base64) reste en mémoire ; seul le tampon décodé est libéré au changement de scène (un retour sur la scène redécode, sans redemander le fichier).
- **Échecs** : un fichier absent ou illisible laisse son groupe muet, rien ne casse ; il est redemandé au prochain `scene` / `preload`. Un son pas prêt reste muet, jamais joué en retard.
- **Chapitre I** : menu (`musique-menu`), intro (`musique-intro`), phase1 (`musique-p1`, `elan-masse`, `pont-brise`), phase2 (`musique-p2`, `esquiver`, `veilleur-esquive`, `plongeon`), phase3 (`musique-p3-1` à `4`, `bombe`, `cloche-sourde`), outro (`musique-outro`, `glas`) ; commun = les 22 bruitages qui servent dans plusieurs scènes (Veilleur, cris, feu, impacts). Fin du combat (finale), plan large et outro = scène `outro`. Les noms de sons, les volumes et la programmation des boucles ne changent pas.
- **Scène en avance** : menu → partie reprenable + (intro tant qu'elle n'est pas vue, sinon phase1) ; intro → phase1 ; phase1 → phase2 ; phase2 → phase3 ; phase3 → outro ; outro → menu. « ▶ Intro » et « ▶ Outro » du menu attendent le décodage de leur bande son (2 s au plus) avant de lancer la cinématique.
- **À valider** : le commun est gardé dans toutes les scènes, menu compris (≈ 22 bruitages courts) ; une scène isolée ne le libère pas.
