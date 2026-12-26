# Ce qui est commun l'est pour de vrai (26 déc. 2026)
Demande de Kevin : tout ce qui est dit « commun » doit l'être dans tout le jeu. Relevé : `/mnt/project-files/verrous/commun-ecarts.md`.
Corrigé : cour du Hub sur `LB.saut` ; C5 et C6, lanterne d'appui refusé par `LB.watcherLanternCol` ; C5 et C6, teinte de récupération (C3 et C4 : plus tard, une petite PR à part, car leurs images de référence validées changent et la prise du C4 dépend de l'ordre des sorts) ; C4 à C6, sons communs `bloquer` et `encaisser` (volumes de C2/C3, ceux des sons propres ne changent pas) ; C6, `LB.hero.saute()` sur un saut réussi ; marteler = `LB.marteler` (shared/js/39-marteler.js), repris de la cour, utilisé par la cour et le C6.
Pas fait (image non identique, ou effets d'un autre fil) : passage du sort sur le dôme C5/C6 (`LB.flot`), esprit de lumière C5/C6, vortex en double du C6, ombre au sol, arrêt sur image C1/C2.

## Teinte de récupération de la lanterne aux C3 et C4 (suite de la PR 683)
Kevin, 26 déc. 2026, 18 h 06 UTC, devant l'avant / après (/mnt/project-files/commun-ecarts/lanterne-c3-c4-avant-apres-final.jpg) : « c'est différent du rouge de l'erreur, ça indique la recup, ça me va pour uniformiser ça ». Règle : la teinte de récupération reste différente du rouge de l'appui refusé.
Images de référence qui changent exprès (seul le verre de la lanterne, environ 15 pixels de côté) : ch3 p2-boule, ch4 p1-pagesflot, p2-taille, p3-feuillet. Prise du C4 : chaque sort part d'un Veilleur neuf (tools/timings/ch4.js) ; l'ordre des prises ne change aucun pixel.
