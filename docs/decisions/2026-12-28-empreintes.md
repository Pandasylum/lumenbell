# Images de référence jugées sur une empreinte sans compression (28 décembre)

Remplace la méthode de `2026-12-28-images-sans-perte.md` (quelques images passées à la main en `.png`).

- Cause des échecs « pour rien » : d'un processeur à l'autre (Intel, AMD, avec ou sans AVX-512), le navigateur peint quelques pixels un ton à côté. Le test comparait deux images compressées, et la compression fait de ces pixels des blocs entiers. 54 images sur 217 pouvaient échouer au hasard de la machine.
- Essayé sans succès : couper AVX-512 dans le navigateur de test. Intel et AMD arrondissent encore autrement.
- Choix : chaque instant garde son `.webp` (l'image validée, inchangée) et une empreinte `.blocs` (couleur moyenne et détail de chaque bloc de 8 × 8, relevés sur la photo sans compression, environ 12 Ko). Le verdict se lit sur l'empreinte, au seuil « sans perte » (2 tons, un seul bloc), plus sévère que l'ancien.
- Aucune image validée n'est remplacée. Les empreintes des 217 instants ont été relevées seulement là où le jeu rendait encore l'image validée.
- Un instant neuf ou repris par `--accord` écrit son empreinte tout seul. Une branche qui a pris des images avant cette règle : `node references.js chN --blocs`.
