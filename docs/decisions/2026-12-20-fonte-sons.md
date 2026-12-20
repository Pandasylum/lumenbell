# Fondre les bruitages dans l'ambiance (20 déc. 2026)

Demande de Kevin : « tous les nouveaux sons sont mal gérés : volume, intégration, trop propres par rapport à l'ambiance, trop cristallins parfois, ou sans rapport ». Règle son en vigueur : il ne valide pas chaque son (« gère tous les sons »), vrais CC0, sans réverb, sous l'ambiance, musiques gardées.

## Constat (relevé mesuré, `tools/son/fonte/RELEVE.md`)
- Les musiques sont sombres (centroïde ~430 Hz) ; beaucoup de bruitages étaient très brillants (chaîne du C1 à 14 kHz, étoiles 8 kHz, carillons, verre) : ils perçaient.
- Les volumes avaient été calés en RMS brut sur les anciens sons : sur un haut-parleur de téléphone, un coup tout en graves (impact) sortait 13 dB sous un carillon de même RMS. Écart à la musique : ±5 à ±10 dB dans une même famille.
- Sons hors sujet par leur titre ou leur timbre : laser, « power up », zap électrique, carillons à vent, bouteille, bol chantant, « magic » synthétiques.

## Décidé (appliqué sans validation, règle son)
- 23 sons rechoisis (CC0, sur titre + mesures : centroïde, queue, téléchargements) : chaîne, rayon (souffle de feu), charge (souffle qui monte), recharge (chalumeau), décharge (coup de tonnerre), surcharge (crépitement), étoiles (braises qui sifflent), scintille (verres), carillon et cascade (vraies cloches d'église), cloche sourde C2, renvoi doré (impact métal résonant), leurre (battement d'ailes), dissolution (sable), anneau, lumière de la tour (torche), yeux (souffle de bête), transformation (bois qui craque), résonance (cloche d'église), onde (chute lourde), graine (cosses), haut fait (cloche d'église), racines brisées (branche). Ids dans `tools/son/cc0/choix.py`.
- Fonte de tous les bruitages (`tools/son/fonte/fonte.py`, depuis le brut, relançable) : saturation douce, assise chaude, aigus et passe-bas par famille, volume « téléphone » sous la musique : cris −5 dB, grands événements −6, coups et cloches −9, bruits de vie −13 (au volume de leur table). Écart dans une famille : ±1 à ±3 dB.
- Teinte par chapitre en jeu (bus des bruitages, `LB.setup`) : C1 chaude, C2 plus sourde, C3 mate ; compresseur doux commun. Hub sans teinte.
- Gardés exprès : le tintement du parfait (clochette, validé en PR 404), les musiques, les boucles d'ambiance et le hub (timbre seul retouché, niveau gardé).

## À juger sur APK
Choix faits sans écoute (mesures et titres) : changer un son = son id dans `choix.py`, puis `cc0.py make <nom>`. Régler une famille : `OFF` / `FAM` dans `fonte.py`.
