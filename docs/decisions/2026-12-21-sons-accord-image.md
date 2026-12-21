# Chaque bruitage accordé à son image (21 déc. 2026)

Kevin (20 déc. ~23 h 30, après les PR 407, 420, 429) : l'armement de la chaîne est « hors propos » et trop long ; à la rage du C1 P1, « même pas un léger bruit d'embrasement, et un tout riquiqui bruit de grognement » ; bruitages un peu plus forts face à la musique (« pas beaucoup ») ; ne plus juger son par son. Les passes d'avant choisissaient les sons sur leur titre ou leur volume, sans les confronter à l'image.

Méthode : revue de tous les déclenchements des C1 à C3 et du hub (tables `SFX`, `SND_FX`, appels), sujet visible et durée du geste relevés dans le code ; sons choisis sur Freesound (CC0) après mesure de leur enveloppe et de leur spectre, coupés à la durée du geste.

## C1 (le plus de défauts : beaucoup de gestes du Colosse jouaient l'enclume ou l'épée par défaut)
- Chaîne armée (P1, `windup` 0,75 s) : grosse chaîne qui s'écrase 1,3 s → cliquetis de chaîne 0,7 s (`chaine-arme`, Freesound 593458), un peu plus grave ; la chaîne double (Difficile) : un second cliquetis plus vif.
- Chaîne lancée (`strike` 0,5 s) : enclume → sifflement de chaîne 0,55 s (`chaine-lance`, 733608).
- Marteau (attaque « épée » du code) : levé = épée tirée → montée sourde (`masse-leve`, fichier `charge`) ; coup = épée → enclume s'il est bloqué, coup sourd sinon ; élan = son grave presque inaudible → vrai élan (`grand-elan`, plus grave).
- Rage de la Forge : le cri partait au début du roulement, sans feu → cri et embrasement au moment où il se redresse et où les flammes montent (`COL_R.cri0`, 0,35 s) ; nouveau rugissement (« Dragon Roar », 442964, médiums audibles au téléphone, 1,6 s) ; embrasement = boule de feu 1,1 s (683179).
- Pas du Colosse : petit pas humain sur pierre → pas de géant 0,55 s (`pas-colosse`, 721601).
- Lancements P2 et P3 : griffes, ailes, débris, marteau, charge, boule enchaînée jouaient tous l'enclume → un son par geste (`SPELL_L`) : montée sourde, battement d'ailes (`ailes`, 389634), débris arrachés (`roche-arrache`, 262118), cliquetis de chaîne ; impacts propres (`SPELL_I`) : griffe = élan, rocher = pierre, charge et piétinement = choc lourd, queue = souffle de feu. Entrée de la P2 : le battement d'ailes quand elles s'ouvrent.
- Lancer de rocher de la fureur : enclume → élan.
- Durées : orbe 1,5 → 1,0 s (vol de l'orbe 0,95 s), jet de flamme 1,74 → 1,2 s.

## C2
- KO d'un boss : la chute du Veilleur jouait → grondement sourd (le boss s'effondre).
- L'Ancien arme son ancre : épée tirée → cliquetis de chaîne.
- Reflet esquivé : battement d'ailes → verre qui tinte. Arrivée de l'écho de la Voix : choc de métal → souffle qui monte.
- Allumage (lanternes du Phare) coupé à 0,8 s.

## C3
- Garde levée à chaque appui : épée tirée de 1,1 s → la garde du Veilleur (0,2 s).
- Coupés à la durée de leur image (`SND_MAX`) : chant d'invocation 0,8 s (avant la 1re cloche fêlée), souche qui jaillit 2,6 s (sans le bruit de chute de l'arbre), fusion des égarés 4,2 s, fente de la souche 2,5 s, départ du chef 2,4 s.

## Hub
Bouton (tape de bois 0,16 s), cloche, souffle d'entrée, vent : conformes à leur image, inchangés.

## Poids et volume
- Moments forts (`FORT`, `tools/son/fonte/fonte.py`) : cris de rage et d'entrée, chutes des boss, embrasement, explosion, foudre, tonnerre calés à 1,5 dB sous la musique au lieu de 5 à 6 dB.
- Tous les bruitages +1,5 dB face à la musique : bus sfx de `LB.setup` (C1 1,19 ; C2, C3 0,8) ; `RELIEF` dans `releve.py`, la fonte garde son calage.

## Outil
`liste.py` : `REF` donne le volume de référence d'un son né après la PR 407 ; `choix.py` : ids et coupes ci-dessus ; système de la PR 429 (fonte, teinte par chapitre) gardé.
