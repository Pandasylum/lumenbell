# 2026-12-23 · Tenirs et vortex : la même base, gardée et testée pour la suite

Kevin, 23 déc. 2026, 22 h 45 : « gère toutes les fusions sur la cohérence des sorts. Et que ça soit convenablement gardé et testé pour C5, C6, C7 quand on fera les sorts ».

1. **Règles** : une page, `docs/GRAMMAIRE-SORTS.md`.
2. **Règle commune** : `LB.tenir` (`shared/js/29-tenir.js`) dit quand le dôme se brise et quand le coup compte. Le chapitre modèle s'en sert : C5, C6 et C7 naîtront avec un sort qui passe sur le dôme, un sort qui tourne et un vortex, déjà conformes. C2, C3 et C4 gardent leur code.
3. **Contrôle automatique** : `tests/tenirs.js`, un robot joue le vrai combat et prend chaque tenir de six façons, dans les trois difficultés. Un tenir non déclaré, ou un chapitre sans sa ligne, fait échouer la CI. Tolérances dans la table `T` du test.
4. **Écarts trouvés par le robot et corrigés**
   - C4, étoile du Grand Blanc et ombre de la Sentinelle : prises trop tard, le dôme n'éclatait pas à l'appui. Il éclate.
   - C4, vortex : bouton gardé en avance, rien n'était absorbé. Le dôme se lève et la boule se forme, comme au C3.
   - C4, vortex jamais relâché : le coup touchait sous un dôme intact. Le dôme se brise, la boule retombe, comme au C3.
   - Calme avant la première attaque : 1 s partout. C1 phase II 0,6 s et phase III 0,7 s, C4 phase III 0,5 s avant.
5. **Planches des sorts du C5 et du C6**, déjà faites : à relire face à la page des règles au moment de les coder, pas avant.

Aucune durée de sort, aucun PV ne change.
