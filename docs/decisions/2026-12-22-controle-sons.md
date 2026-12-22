# 22 déc. 2026 · Contrôle de tous les sons

Demande de Kevin (22 déc., 1 h 23) : « check tout les sons, dans le thème, bien coupé et bien choisis du jeu. Vérifier que rien de synthétique ne joue encore. » Musiques non touchées (validées).

Contrôle fait au spectrogramme et à l'enveloppe, sans oreille : le choix final se juge sur téléphone.

- **Plus rien de fabriqué** : `LB.audio.tone` et `LB.audio.noise` retirés, repli synthétique des bruitages et ambiances de cinématique du Chapitre II aussi. Un fichier absent = silence, jamais un son de remplacement. Seule exception, voulue par Kevin : la clochette du parfait.
- **Sources** : les bruitages dont l'enregistrement d'origine était lui-même fabriqué (synthé, IA) ou hors sujet sont remplacés par de vrais enregistrements CC0 ; liste dans `tools/son/cc0/choix.py`, bloc du 22 déc., crédits complets.
- **Coupe** : l'attaque tombe au déclenchement (0,02 s au plus), un seul coup par geste, fin en fondu ; ambiances en long fondu (genre `fond`).
- **Chutes et silences** : cinq bruitages du C2 et du C3 étaient demandés dans une phase qui ne les chargeait pas ; ils passent en `commun`. `tests/audio.js` le vérifie désormais.
- **Niveau** : les nouvelles musiques étant 2,7 à 3,3 dB plus fortes, le bus des bruitages monte d'autant (C1 1,62 ; C2 1,17 ; C3 1,095) : même équilibre qu'avant la refonte.
- **Sortie** : plafond doux commun (`PLAFOND`, `12-audio.js`). Mesuré au pire cas (coup fort sur un sommet de musique), la somme dépassait le maximum de 2,3 dB au C1 et 1,1 dB au C2 ; elle reste désormais dessous. Sous −2,5 dB le signal est inchangé : la musique seule n’est jamais touchée.
- **Mémoire** : bruitages décodés à 24 kHz (`BRUIT_HZ`, `12-audio.js`), soit moitié moins ; ils sont déjà coupés dans les aigus par la fonte. Musiques à la cadence de l'appareil.
- **Orphelins** : 21 fichiers qu'aucun chapitre ne jouait sont retirés de `shared/sounds/`.
- Hub (22 déc., retour de Kevin sur APK : « on entend rien ») : les cloches jouaient 8 à 15 dB sous la musique ; niveaux de `HUB_T.snd`, `VFX_T.spark.bell` remontés de 7,4 à 12,8 dB (cloches ; toujours plus sourdes au loin), 5 à 9 dB (souffle, boutons, vent). Musique inchangée.
- Chapitres (22 déc., question de Kevin « tout les autres sons auront ce soucis ? ») : 255 bruitages mesurés au-dessus de 250 Hz face à la musique de combat la plus forte du chapitre ; 34 étaient à 8 dB dessous ou plus. Remontés : ceux qui portent le jeu (garde, épée, impacts, orbes, verre, signaux du tenir au C3) et quelques sons de cinématique. Restent bas exprès : pas, vent, braises, flamme qui baisse, bois qui craque, matin, sommeil. Chocs très brefs limités par leur crête. Repère : un son qui doit s'entendre reste à moins de 8 dB sous cette musique.
