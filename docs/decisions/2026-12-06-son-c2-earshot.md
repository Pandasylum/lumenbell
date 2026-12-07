# 2026-12-06 · Son du Chapitre II : bruitages et musiques Earshot

## Décision (Kevin)

- Bruitages du C2 : tout en Earshot (7a7f7c5, seed 3), en reprenant d'abord le stock du C1, intégrés sans écoute préalable.
- Musiques du C2 : thème « Les cloches noyées », validé à l'écoute (« parfait, je prends tout »). Méthode de l'ancienne P3 du C1 : percussions et notes Earshot, nappes, cuivres et chœurs synthétiques.
- Licences : Earshot (MIT), aucun son extérieur.

## Contenu

- `chapters/ch2-silent-bells/sounds/` (racine = groupe commun) : 75 bruitages, dont 17 copiés du C1 (bloquer, esquiver, encaisser, toucher, impact, riposte, pas, coup-sourd, frappe, grand-elan, orbe, chaine, veilleur-blocage / esquive / touche / chute, cloche-sourde).
- Musiques par scène : `menu/` (60 BPM, 32 s), `phase1/` la Voix (100 BPM, tempo fixe), `phase2/` l'Ancien (112 BPM, tempo fixe), `phase3/` le Phare en 4 paliers 124 / 142 / 150 / 160 (comme le C1), `intro/` et `outro/` (bandes-son de 33 s, jouées une fois).
- Motif commun : la-do-mi-si bémol-la (l'arpège de l'ancien thème 3), la phrygien ; l'outro le résout en majeur.

## Mise en œuvre

- `04-audio-sfx.js` : table `SND_FX` (effet → couches fichier, volume, vitesse, décalage), `SND_PERFECT`, `SFX_MASTER` 0,7 et écarts minimaux comme `snd()` du C1. `play(k)` et `MUSIC.fx(nom)` jouent le fichier, sinon la synthèse d'origine.
- `60-music.js` : `MFILE2` (fichier et période par thème), lecture tour par tour comme le C1 ; si le fichier n'est pas là, synthèse d'origine, puis bascule sur le fichier dès qu'il est décodé. Scènes sonores (`scene2Tick`) : chaque scène ne décode que son groupe, la suivante en avance.
- Paliers de la phase III (`72-flow.js`, `MUSIC.tierSrc`) : forme I = 1er fichier, naissance de la forme II = 2e (l'équivalent du regain de vie du C1), après la rage 1 = 3e, après la rage 2 = 4e. Le palier ne redescend pas pendant un combat. La montée synthétique (`p3swell`) marque chaque passage.
- Prologue et épilogue : `MUSIC.score('musique-intro' | 'musique-outro')` ; sans fichier, l'ambiance et le thème du menu d'origine.
- Restés synthétiques : bourdon du dôme de la garde (boucle continue), musiques internes aux thèmes de repli, `hush`.
- Scripts de rendu : `tools/son-c2/`.

## À valider

- Volumes des bruitages réglés sans écoute (table `SND_FX`), à juger sur APK.
- Rage 2 de la phase III : 4e palier seulement dans les modes qui ont une deuxième rage.

## Retour de Kevin (même jour) : système commun avec le C1, mobile en priorité

- Outils audio communs dans `shared/js/12-audio.js`, utilisés par les deux chapitres : `LB.audio.limiter()` (écart minimal, 4 départs en 0,1 s), `LB.audio.tours()` (musique en fichier tour par tour), `LB.audio.sceneIf()` (scènes). Les copies locales (snd du C1, sndFx et musique du C2) sont retirées.
- Mobile : bruitages raccourcis (queues coupées avec fondu) et rangés par scène comme au C1 (Voix → phase1, Ancien → phase2, Phare → phase3). Mémoire décodée du groupe commun : 27,7 Mo → environ 10 Mo ; pic en phase III (commun + phase III + outro en avance) du même ordre que le C1.

## Lot 2 (même soir) : Cri de la Voix, silences du C2

Demande de Kevin : un cri pour la 1re rage de la Voix, du son sur la cinématique d'intro, revoir tout le C2. Intégré sans écoute, comme les bruitages.
- Le Cri de la Voix (`k:'cri'`, rage 1) était muet : inspiration (`voix-inspire`), cri (`voix-rage`, plus loin et plus doux pour un reflet), impact.
- Attaques muettes sonorisées (`80-sfx-combat.js`) : vague finale de la Voix (`cwave`), crachats de la Sans-Fond (`spit`), gouffre, rayon géant, mur, roue (attaques tenues : `SFX_HOLD` au moment où elles frappent).
- Cri de rage à l'annonce de chaque rage et du dernier assaut (`rageCry`) : Ancien (grondement de fer), Voix (son cri), Phare (corne de brume), Sans-Fond (mugissement grave). La rage 1 de la Voix garde son Cri.
- Intro du chapitre (33 s, `PSFX`) : corne de brume au loin (plan A), cloche fêlée « aucune cloche ne lui répond » (B), bateaux qui grincent (C), la lueur vibre (D), pas du Veilleur sur le sable (E).
- Vérifié sans manque : entrées et sorties des phases (`CSFX`), épilogue (bande-son de l'outro par-dessus).

## Lot 3 (même soir) : sons des sorts de la P3 (planche, PR 259)

Intégré sans écoute. Contres forme I : lampe éteinte (`lampOut`), braises sur l'eau (`embers`), anneau qui tinte (`ringTink`). Forme II : renvoi doré des contres de rage de la Sans-Fond (`goldReturn`, à la place du tonnerre), cloche de pluie qui s'allume (`bellLight`), traînée d'eau de la roue (`waterTrail`). Garde brisée : gerbe d'écume (`foamBurst`). 7 sons Earshot (groupe phase3).
