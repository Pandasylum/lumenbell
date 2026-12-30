# Attentes du lancement : Hub et carte de la tour (30 déc. 2026)

Kevin, sur téléphone (APK 177) : « presque 2 s avant que la carte s'ouvre après avoir cliqué sur une tour » et « quasi 2 s entre mon panda et le bouton Commencer ». « Le hub est pas si lourd si ? »

## Ce qui pesait (serveur sans carte graphique, processeur ralenti 4x, 915 x 412 ; rien mesuré sur le Redmi)
- Hub : le script prenait 3,4 s avant « Commencer ». La première image cuisait tout le décor d'un trait (ciel, mer, tours, rempart, nuages : 2,3 s d'un seul arrêt) AVANT que le bouton paraisse.
- Tour : appui, 1 s de cloche et de zoom voulu au Hub (rythme gardé), puis la page du chapitre : 0,3 à 0,6 s à vitesse normale, 1,5 à 3,8 s à 4x selon le chapitre. C'est surtout le code de la page à lire (2 à 4,6 Mo de script, une seule page) ; C1 : le décor du pont cuisait avant la carte (1,5 s sur 2,1 s).

## Fait
- Hub : `construit()` (09-hub-scene.js) cuit le décor une pièce par image sous l'écran de garde (`HB.prechauffe`), puis dessine comme avant. Même image du Hub. Script avant « Commencer » 3,4 s à 0,8 s ; plus long arrêt 2,3 s à 0,6 s (4x).
- C1 : depuis le Hub, le pont n'est plus cuit avant la carte (72-boot.js) ; la scène du menu le cuit sous la carte, comme les autres préparations. Première image de la carte 3,8 s à 1,9 s (4x), 0,6 s à 0,4 s (normal).

## Ajouté le même soir
- Panda : dessiné par un worker (OffscreenCanvas) sur la page même du Hub (`depart.html` = Hub + bloc de signature, `depart-signature.js`). Le code du Hub se lit dessous, sans toucher le panda (plus long intervalle entre deux images 17 ms à 1x, 4x, 6x) ; le logo tient jusqu'à « Commencer » prêt ; un appui ou une touche le passe sans toucher le Hub. `tests/depart.js`. L'emballage Android minifie le code mis de côté (`#hubjs`).
- Tours (Kevin : « le zoom faisait le petit plus », il reste identique, avec la cloche) : pendant la lecture de la carte de la tour au Hub, la première image de la soie est rendue à part (`LB.carte`, option `pose`, à `POSE_AT`) ; à l'appui elle part en sessionStorage, et la page de la tour la montre dès son premier dessin (bloc `poseTete`, en tête de chaque page de tour), lanterne qui bat par CSS comprise ; la carte reprend de cette image (`t0`), sans fondu, puis la soie posée s'efface (`onPret`). Le bruit de soie reste au dépliage. `tests/pose-carte.js`. Pas prête à l'appui : comme avant, fond noir.
- À 4x, la soie paraît 0,12 à 0,25 s après l'ouverture de la page dans les sept tours (avant : noir jusqu'à la carte, 1,3 à 3,8 s). Le dépliage, lui, attend toujours la broderie de la carte (6 à 9 s à 4x, inchangé).

## Pas fait (à décider)
- La cloche d'une seconde au Hub (rythme voulu) ; le code de chaque chapitre, qui est lu d'un bloc (C7 : 3,8 s à 4x avant la carte, C1 1,9 s, C2 1,8 s, C4 1,8 s, C6 2,0 s) ; le panda, page à part, avant le Hub.
