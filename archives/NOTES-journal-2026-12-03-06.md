# Archive de NOTES.md : journal du 3 au 6 déc. 2026

Déplacé tel quel (nettoyage du 7 déc. 2026).

- 2026-12-03 : CLAUDE.md allégé pour sessions doc (lecture ciblée, grep CHANGEMENTS/LORE, ajout en fin de fichier, tests seulement règle 10).
- 2026-12-06 · fix/hub-ecran-noir : « Commencer » masque l'écran et lève le voile avant le son, chaque étape est isolée ; la boucle de dessin se réarme toujours et saute un calque vide ; filet HUB_T.safe (1,2 s) qui force la mise en page et le dessin. Test : tests/hub-launch.js.
- 2026-12-06 · fix/hub-ecran-noir (2) : bouton « Commencer » visible par défaut (plus de visibility:hidden), clic lié en tête du script. Cas « script interrompu » ajouté à tests/hub-launch.js.
- 2026-12-06 : `LB.da.glow`/`vign` en sprites (`LB.DA_T`) ; `LB.cine` attache `LB.quality` au canvas et libère `LB.da` en fin de cinématique. Non repris : `lg` (C1 intro/outro), `glow`/dégradés propres du C2 (`41-beacon-da.js`, `63-cine-da.js`, `53`, `54`, `52`), arrêts différents.
- 2026-12-06 · c2/intro-ombre : ombre vague du Sans-nom dans l'intro C2 plans 4 et 5 (63-cine-da.js, ombreSN), fondu 0 → 35 % de 22 s à 33 s, une image, sans nouveau canvas, fixe en mouvement réduit. Rythme inchangé. Site reconstruit.
- 2026-12-06 : code mort C2 retiré (rendu inchangé, smoke ch2 OK) ; docs/C3-AJOUT-CHAPITRE.md et C3-FICHE-MODELE.md ajoutés. Doublons C1/C2 à mutualiser : voir DEMANDES.md.
- 2026-12-06 · Onde sonore : l'ancienne onde `sonic` n'est plus lancée en forme II depuis le 17/11 (decisions 2026-11-17) ; #252 n'avait touché que drawEclGame (rendu inactif). Ce qu'on voit comme onde en forme II = Tempête de cloches (`sring`, `SP.storm`). Lisibilité ajoutée dans `tempeteFx` / `tempeteFile` (43-sans-fond-da.js), puis 4 anneaux en Normal, `SP.storm.gap` 0,5, pointillés retirés (decision 2026-12-06-c2-onde-sonore).
- 2026-12-06 · son C2 (claude/project-thread-uoeind) : 75 bruitages Earshot (SND_FX, synthèse en repli), musiques en fichiers par scène (MFILE2, scene2Tick), paliers P3 sur 4 fichiers, intro/outro par MUSIC.score. Dôme resté synthétique. Scripts tools/son-c2/. Site reconstruit.
- 2026-12-06 · son C2, retour Kevin : outils audio communs LB.audio.limiter / tours / sceneIf (C1 et C2), bruitages C2 raccourcis et rangés par scène (mémoire décodée du commun ≈ 10 Mo au lieu de 27,7).
- 2026-12-06 · C2 P3 planche appliquée (claude/project-thread-qzgric) : aides d'eau dans DA3 (ride, cratere, traceEclair, reflet, lisiere, braises, 41-beacon-da.js), parade commune P3DA.garde() (42) appelée par les deux formes ; contres Sans-Fond 'gulf' (rage 1) et 'wheel' (rage 2) dans RIPKEY (43) au lieu de 'Cloches rendues' / 'Cloche piège' (ST.piegeT périmé). Vidéos faites avec une copie du site à crochets (sorts forcés par window.__P), hors dépôt.
- 2026-12-06 · son C2 lot 2 : Cri de la Voix sonorisé, 7 attaques muettes, cri de rage des 4 boss (rageCry), intro enrichie (PSFX). 8 sons Earshot de plus.
- 2026-12-06 · C2 P1 / P2 planches appliquées (claude/project-thread-qzgric) : nouveau 46-water-fx.js (table WX, réactions d'eau de la Voix et de l'Ancien, film de rouille, objets flottants), garde commune WX.garde appelée par P3DA.garde, S.arc posé aussi en phases I et II, cloKick (24), S.echoT (36), tracé de l'onde de la plainte modifié (44).
- 2026-12-06 · son C2 lot 3 : sons Earshot des nouveaux sorts et contres de la P3 (planche PR 259), 7 fichiers phase3.
- 2026-12-06 : intro C1 sur mobile, image recalée sur la musique (shared/js/24-cine.js), à tester sur APK.
