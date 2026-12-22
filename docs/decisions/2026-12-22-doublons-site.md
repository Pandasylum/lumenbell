# Doublons retirés du site (22 déc. 2026)

Demande de Kevin : n'embarquer dans l'APK que l'utile sur mobile, dans le futur .exe que l'utile sur PC. Relevé : le code propre à un appareil pèse environ 0,1 % de l'APK, et la mise en page PC sert aussi aux tablettes. Choix de Kevin : ne pas séparer, alléger les doublons.

- `build/build_site.py` : polices en un seul `site/fonts.css` ; sons pris par plusieurs chapitres en un seul `site/sons.js`.
- Les zips d'un chapitre seul restent autonomes.
- Gain : zip du site de 19,9 à 18,3 Mo. Rien ne change à l'écran ni à l'oreille.
