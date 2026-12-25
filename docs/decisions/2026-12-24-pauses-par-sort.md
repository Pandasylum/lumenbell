# 2026-12-24 · Une pause fixe par type de sort, chapitres I à IV

Kevin, 24 déc. : « changer les timings entre 2 attaques, pas toujours le même timing », puis, sur une pause tirée au hasard : « non, fixe tout le temps, mais pas pareil entre 2 types de sorts ». Table validée à 17 h 08 (« ui bien »). Remplace la pause unique de `2026-12-24-rythme-commun.md` ; le reste du rythme commun ne bouge pas.

La pause suit le dernier sort joué, toujours la même pour un même sort. Comptée de l'impact du contre (contré) ou du dernier coup (raté) au premier signe du sort suivant.

| Type | Contré | Raté | Facile, contré / raté |
|---|---|---|---|
| Vif | 1,95 s | 1,2 s | 3 / 1,8 s |
| Moyen (comme avant) | 2,4 s | 1,2 s | 3 / 1,8 s |
| Lourd | 2,85 s | 1,65 s | 3,45 / 2,25 s |

| Phase | Vif | Moyen | Lourd |
|---|---|---|---|
| C1 Pont | Souffle | Boule enchaînée | Marteau |
| C1 Fonderie | Griffes | Débris | Coup d'ailes |
| C1 Clocher | Griffes, Souffle | Boule, Pierres, Grêle | Marteaux, Charge, Ondes d'ailes |
| C2 Voix | Éclats | Volée | Plainte |
| C2 Ancien | Harpon | Vague et planche | Ancre, Rouille |
| C2 Phare | Foudre, Tentacule | Pics, Pierres | Faisceau, Vague du Roi, Marée |
| C2 Sans-Fond | Anneaux | Cloche-piège, Éclat, Reformation | Lune et ancre, Aller-retour, Tempête |
| C3 Égarés | Écorce, Roses | Liane, Promeneur | Cortège |
| C3 Chef | Fouet | Racines, Marcheurs | Boule |
| C3 Souche | Vesses | Ronde, Porteurs | Semis |
| C3 Cerf | Lucioles | Bois, Brame | Charge |
| C4 Scribe | Plumes | Fouet et plume | Grand feuillet |
| C4 Grand Blanc | Livres | Aileron, Flanc | Larme |
| C4 Grand Blanc avancé | Double mâchoire | Miroir, Étoile | Tempête |

- Rages, derniers assauts et leçons : inchangés (moyen).
- Pont du C4 et Sentinelle : leur enchaînement est déjà plus rapide que la règle (`2026-12-24-rythme-commun.md`), rien n'y est raccourci. Seuls les lourds y gagnent 0,45 s : un Frère dont le combo porte une grosse boule, un mur ou un long flot ; une série de la Sentinelle qui finit sur la grande taille ou l'ombre.
- Rouille du C2 ratée : elle avait déjà sa propre attente, rien n'est ajouté.
- 0,45 s est la pulsation du C3 : ses coups restent sur la musique.
- Code : `LB.RECUP`, `LB.recup(k, poids)`, `LB.repitLourd()` (`shared/js/18-boss-diff.js`) ; le poids des sorts dans le chapitre, `POIDS` (C1 `08-state.js`, C2 `12-update.js`, C3 `06-tables.js`), `LOURD1`, `LOURD2`, `POIDS3` (C4).
