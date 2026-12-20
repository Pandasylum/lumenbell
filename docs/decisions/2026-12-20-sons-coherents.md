# Bruitages cohérents avec l'image (20 déc. 2026)

Kevin (20 déc. soir) : la chaîne fait « un petit crac ridicule », la cloche qui se balance joue « une symphonie », le Colosse hurle trop longtemps quand il fuit. Consigne : garder les CC0, chercher dans une base de sons un vrai son qui correspond à ce qu'on voit.

- Chaîne (`chaine-c1`, C1 et C2) : vraie grosse chaîne (Freesound 199282, « Big Metal Chain », CC0), passage grave, 1,3 s au lieu de 0,65 s.
- Haut fait : un seul coup de cloche grave (Freesound 554655, celle du carillon du hub), 3 s au lieu d'un carillon de 10 s ; en jeu et au carillon, chaque balancement = un coup qui s'éteint en fondu après 1,4 s (`FT.ring`, `shared/js/31-feats.js`).
- Cloche des C2 et C3 (`cloche`) : même cloche grave, 1,6 s, au lieu d'une clochette aiguë (1,8 kHz) pour de grandes cloches.
- Cris : ils s'éteignent (C1 : aussi le cri du Colosse touché, 0,9 s au lieu de 2 s) en fondu quand l'image a fini. C1 : `CRY.dur` et `CRY.pain` (`04-sfx.js`), `painCry(d)` respecte enfin sa durée (le cri de chute durait ~6 s avec la couche grave). C2, C3 : `SND_MAX` (durée par fichier de cri de rage).
- Commun : `LB.audio.play(...).stop(quand, fondu)` accepte une constante de fondu.
- Outil : `choix.py` accepte `(id, début, durée)` ; `cc0.py make <nom>` refait le son.
