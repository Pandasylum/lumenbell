# Bibliothèque d'instruments libres (rendu des musiques)

- Source : VCSL (Versilian Community Sample Library), licence CC0, https://github.com/sgossner/VCSL. Non copiée dans le dépôt (3 Go) : `git clone --depth 1 --filter=blob:none --sparse https://github.com/sgossner/VCSL.git` puis `git sparse-checkout set` sur les dossiers de `INST` (`bib.py`).
- `bib.py` : table `INST` (nom français → dossier, filtre, décalage d'octave) ; `note(nom, midi)` rend l'échantillon le plus proche recalé sur la note ; `hit(nom)` pour les percussions. Le décalage d'octave de vibraphone, verre et orgue est vérifié au spectre (le nom du fichier est écrit une octave sous le son).
- `p1.py` : thème P1 du C1 avec les notes exactes (MCH3 Dm·Si♭·Sol m·La, mélodie MLEAD3, 100 BPM, 8 mesures = 19,2 s, boucle repliée sans queue). Variantes de mélodie : verre, vibraphone, piano.
- Piano d'essai de la planche : Splendid Grand (Akai, domaine public), pas utilisé ici.
- Instruments absents de VCSL (cordes frottées, chœur, contrebasse) : orgue doux et pédale d'orgue les remplacent pour la nappe et la basse.
- `musique_c1.py` : menu (66 BPM), P2 (112), P3 en 4 paliers (124/142/150/160) avec les notes exactes (recettes de l'export ; la P2 du fichier suit la même mélodie MLEAD3). Mélodie = harpe de folk + saxophone ténor (choix de Kevin, 20 déc.). Périodes identiques aux fichiers du jeu. Pas refaits : intro et outro (partition introuvable).
- `cinematiques_c1.py` : intro (37 s) et outro (46,5 s) du C1, notes RELEVÉES À L'ANALYSE des mp3 (partition introuvable) : similarité des harmonies avec l'original 0,70 (intro) et 0,78 (outro) en moyenne. Approchées, à juger à l'oreille.
