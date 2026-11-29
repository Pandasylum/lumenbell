# 2026-11-28 · `son/moteur-fichiers` : LB.audio joue des fichiers son

Suite de la décision du 2026-11-27 (`2026-11-27-son.md` : refonte du son avec des fichiers audio). Moteur seul : **aucun son du jeu ne change** (aucun dossier `sounds/` n'existe encore, les builds sont identiques hors code partagé).

## Ce qui change
- **Build** (`build/build_chapter.py`) : les `.mp3` **mono** de `shared/sounds/` puis de `chapters/<id>/sounds/` sont intégrés en base64 dans `window.LB_SND`, en tête du script du jeu (après le retrait des commentaires). Même nom : celui du chapitre l'emporte. Ordre trié : build reproductible. Aucun dossier ou aucun fichier : sortie inchangée. Le jeu reste un seul fichier, hors ligne.
- **Moteur** (`shared/js/12-audio.js`) : `LB.audio.play(nom, {vol, bus, when, rate, loop})` → `{stop(when)}` ou `null` ; `add(nom, données)`, `has(nom)`, `names()`. API détaillée dans `shared/NOTES.md`.
- **Test** (`tests/audio.js`) : un son de test de 627 octets (`tests/fixtures/audio-test-bip.mp3`, jamais intégré au jeu) est ajouté aux copies de test des deux chapitres, décodé et joué (bus sfx / musique / nœud, `when`, `rate`, boucle, arrêt) ; nom absent ou donnée illisible : `null` sans erreur ; Son coupé : rien. Les `dist` ne contiennent aucun son. Le bloc est en fin de boucle : placé en tête, son délai décalait le test du fondu de la musique du Chapitre II, qui échouait.

## Choix
- **Décodage une seule fois, au premier geste** (ou à l'ajout s'il a déjà eu lieu) ; cache vidé si le contexte est recréé, redécodé au geste suivant.
- **Un son demandé avant la fin de son décodage ne joue pas** (pas de départ en retard, qui décalerait une note de musique).
- **Réglages** : bus `sfx` et Son coupé, ou bus `mus` et Musique coupée → rien ; **arrière-plan** → rien (une source programmée sur un contexte suspendu partirait au retour).
- **Build strict** : un `.mp3` stéréo, sans trame MPEG lisible ou au nom hors `a-z 0-9 _ -` fait échouer le build (plutôt qu'un son ignoré en silence).
- **Arrêt** : fondu de 15 ms puis arrêt, pour éviter un clic.

## Poids
Base64 = +33 % sur le mp3. Par seconde de son mono : **≈ 8 Ko à 48 kbps, ≈ 10,7 Ko à 64 kbps, ≈ 16 Ko à 96 kbps** dans `index.html` ; dans le zip itch.io, le base64 se recompresse (≈ 7,9 Ko/s à 64 kbps). Recommandation : mono 48 à 64 kbps pour les bruitages, 64 à 96 kbps pour les notes d'instrument.

## À valider
- Build qui échoue sur un fichier non conforme (au lieu de l'ignorer).
- Silence plutôt que départ en retard pour un son pas encore décodé.
