# Nettoyage C2 et préparation du C3 (6 déc. 2026)

- Code mort C2 retiré (jamais appelé, repéré par recherche des noms définis une seule fois) : BARN, heartSeams, HEART_GLOW, limb, ancreS, anneauA, deadLantern, drawTransform, spikeTell, ecFinale, ecTransition, echoWisp, feuTour, hullDebris, DEBRIS, moonCone, moonOnKing. `MSC2` gardé : son initialisation démarre la scène du menu.
- Doublons C1/C2 (hero-draw, menu-scene, cloche, brume, deathCard, retryPhase…) : pas mutualisés ici, car cela touche le moteur et le rendu ; à demander dans `DEMANDES.md`, un lot par famille.
- C3 : `docs/C3-AJOUT-CHAPITRE.md` (checklist technique) et `docs/C3-FICHE-MODELE.md` (modèle vide). Aucun contenu de jeu.
