# Bible du jeu – LumenBell

Référence : si une conversation la contredit, c'est la conversation qui se trompe. Gérée par la session « 00 · Direction ». Lore détaillé : `docs/LORE.md`.

## Pitch et identité
- **Série** : *LumenBell* est le nom du jeu et de la série. À la fin de l'intro il s'affiche en grand ; « Chapitre I – Ember Bridge » marque seulement le début du premier chapitre.
- **Chapitre I** : Ember Bridge, le Veilleur contre le Colosse de braise (*Ember Colossus*), en trois décors : le pont de pierre, la Fonderie, puis le Clocher.
- **Chapitre II** : Silent Bells (fusionné, menu commun).
- **Format** : HTML5 canvas 960 × 540, itch.io puis Android (Capacitor, `com.emberbridge.game`, nom d'app *LumenBell*), peut-être Google Play et iOS.
- **Langues** : anglais et français, chaque texte dans les deux via `_('anglais','français')`.

## Univers et ton
- **Principe directeur** : le jeu se comprend par l'image et la voix ; le texte est un renfort. Si ça peut être montré, ça l'est ; si c'est montré, ce n'est pas redit.
- Ouverture du chapitre : « Le Colosse a atteint le pont. Derrière le Veilleur, il n'y a plus que la route des vallées. Une seule règle : ne pas reculer d'un pas. »
- Ton grave et sobre, pas d'humour. **Aucun mot d'annonce à l'écran** : aucune onomatopée non plus (décision du 30 novembre 2026, harmonisé sur le Chapitre I : le retour passe par le son, les particules et les secousses) ; seuls restent les titres de phase. Les phrases descriptives ne servent qu'au lecteur d'écran.
- Le Veilleur ne parle pas. Le Colosse rugit, il ne s'explique pas.
- **Propriété intellectuelle** : aucun nom, citation, plan fidèle, musique ou icône tirés d'une œuvre existante.
- **Épuré** : ce qui se déduit du combat doit rester déduit ; pas de texte qui explique ce que l'image montre.

## Lore de fond (validé le 26 octobre 2026)
- **Le secret** : les Veilleurs croient garder la lumière du monde ; ils gardent le monde fermé. Les tours forment la *Couronne d'ancrage* : six en cercle, une au centre.
- **Les Scellés** : sous chaque tour, un ancien Veilleur enchaîné pour tenir l'*Umbryn* fermée, puis corrompu par elle. Les Veilleurs disent « les Scellés » ; leur vrai nom, « les Liés » (*The Bound*), n'apparaît que dans des textes écrits. Le Colosse de braise est le premier.
- **Vocabulaire** : tour/flèche (*The Bound Spires*, « Flèches liées »), Scellé, Couronne d'ancrage, *Lumen* : flamme du Veilleur. Sa vraie couleur est le blanc ; chaque tour le teinte de son élément. Le héros a un jaune neutre, qui vire au jaune-blanc dans ses tirs. Cloche (le verrou).
- **La vérité n'est jamais dite** : le joueur la reconstitue par fragments (objets, lieux, détails). Un fragment principal par chapitre (le fil du lore principal), davantage au chapitre I qui plante le monde. Le reste d'un chapitre est de la construction, qui ne compte pas dans la règle. Aucun texte ne formule « les Scellés étaient des Veilleurs ».
- **Arc** : sept chapitres en trois actes ; seuls I et II existent. Fin choisie par la famille du dernier contre : verrouiller (cloche), briser (rayon), porter (éclats).
- **À ne pas employer** : « Gloamfall », « Mournhold », « Watchlight » comme terme.
- Noms : LumenBell est validé. Ember Bridge, Umbryn, Anchor Crown, Bound Spires et Lumen sont des noms communs, risque jugé faible par Kevin ; vérification possible avant la sortie publique.
- Nom anglais du Phare Noyé : the Drowned Lighthouse, partout (jamais Beacon, mot jugé peu joli). Le mot « beacon » reste employé pour le fanal du Clocher (Chapitre I).

## Le Veilleur et ses règles
- **Un seul bouton** : Espace, flèche haut, Z ou W, ou toucher l'écran. P pause, R recommencer.
- Le même bouton bloque ou esquive selon le moment : jeu de timing.
- **Le sceptre-lanterne** est son seul outil ; tous ses contres viennent de lui.
- Après un combo bloqué, orbe de lumière ; après un souffle bloqué, il fonce sur le Colosse.

## Difficultés
| Mode | PV Veilleur | PV Colosse | Fenêtres de blocage | Particularités |
|---|---|---|---|---|
| Facile | 6 | 8 | × 2 | Aides actives, jets de feu réduits |
| Normal | 4 | 10 | × 1 | Référence de l'équilibrage |
| Difficile | 3 | 14 (12 en phase III) | × 0,6 | Pas d'aide, attaques de base modifiées, rages en deux temps, souffles enchaînés |

**Épreuve du feu** : les trois phases d'affilée, 4 PV au départ, +1 PV entre les phases (plafond : les 4 PV de départ), PV conservés, une mort ramène à la phase I. Normal et Difficile.

## Le Colosse de braise
- **Silhouette** : le `COLOSSE` (`chapters/ch1-ember-bridge/src/js/28-boss-body.js`), dessiné une seule fois et partagé par les trois phases (direction artistique du 2026-11-27 : `docs/decisions/2026-11-27-direction-artistique.md` ; phase III : `docs/decisions/2026-11-27-clocher.md`).
- **Équipement** : bandoulière de chaîne, épaulettes en enclume, boule hérissée à la chaîne (la boule enchaînée), marteau à deux mains, queue. En phase III, marteau rangé dans le dos et boule en bandoulière hors de leurs attaques.
- **Boule enchaînée** : la chaîne du torse ne se déroule plus, dans aucune phase ; en phase III, il décroche la boule de sa bandoulière, la fait tournoyer et la lance (attaque « La boule enchaînée » ; en Difficile « Double lancer », « Quatre lancers »).
- **Blessures (phase III)** : à la première foudre, la grande enclume de l'épaule cède (le bec tombe, cassure de braise) ; à la foudre qui le ramène à la vie, les ailes sont rongées (trous au liseré de braise, membrane déchirée, os à nu) et retombent ; à la première foudre de la seconde vie, la grande corne (à droite de l'écran) se brise et tombe. Tout reste brisé jusqu'à la fin ; fissures de braise ; la scène de fin coupe ensuite les ailes. Les ailes sont les mêmes en phases I et III.
- **Rages** : Râle d'agonie, Fureur, Embrasement ; en Difficile : Fureur de braise, Danse des chaînes, Embrasement final.

## Les trois phases
| Phase | Décor | Fin de phase |
|---|---|---|
| I | Le pont de pierre | Il plonge par la brèche dans la fonderie cachée sous l'arche ; le Veilleur saute à sa poursuite |
| II | La Fonderie (chaînes, lac de lave) | Le grand four engloutit le Colosse ; ravivé, il s'envole par la cheminée |
| III | Le sommet du Clocher | Scène de fin |

Textes exacts : `docs/TEXTES-CH1.md`.

## Les contres de la phase III
**Le physique se contre à la cloche, la distance avec des comètes, les armes avec le rayon du sceptre, la rage avec la cloche puis la foudre.**

| Famille | Contre du Veilleur | Attaques concernées |
|---|---|---|
| Physique | La grande cloche sonne : ses ondes roulent jusqu'à sa tête, KO auditif mains sur la tête (1,3 s), sans étoiles ni éclats d'impact (le son étourdit) | Griffes ; charge, piétinement, geyser ; cri (Difficile) |
| Distance | Cinq comètes de lumière, de la lanterne à son cœur | Grêle de braise, chute de pierres, souffle de flamme, ondes d'ailes |
| Armes | Le rayon du sceptre frappe le marteau qui retombe sur un faux coup de plus et le repousse, il encaisse ; la boule enchaînée, cueillie au sol, lui est renvoyée en plein torse | Marteau de guerre, combo, boule enchaînée |
| Rage | La cloche l'étourdit dans sa furie, puis la foudre s'abat (tête et cœur ; la grande corne à la première foudre de la seconde vie) | Toutes les rages |

Rage : il se ramasse, pousse son cri (ondes et éclats de braise au sol, la nuit rougit), fissures de braise et flammes jusqu'à la foudre, comme en phase I.

Le Colosse a deux armes : la boule hérissée à la chaîne et le marteau à deux mains ; les noms affichés « marteau » sont corrects. Le nom affiché d'une attaque doit toujours correspondre à l'arme et au contre réellement utilisés.

## La scène de fin
1. Le Colosse lève sa masse. 2. La grande cloche répond et le désarme. 3. Un tir de lanterne dans chaque aile. 4. Coup final, effondrement, cloche, fondu, invitation à appuyer sur Espace. Puis l'outro (cartons) : le Colosse est une statue de pierre noire face à la cloche, les Flèches répondent, le Phare Noyé reste muet, le Veilleur part vers la côte. La musique suit la séquence.

## Direction artistique et son
- **Tout est dessiné par le code** (canvas) : pas d'image de décor ni de sprite.
- **Le son vient de la synthèse ou de fichiers courts rendus avec Earshot et embarqués** (mp3 ou m4a, lisibles sur iOS, scripts et sources suivis dans le dépôt, licence de chaque source vérifiée avant publication), y compris la berceuse du chapitre III (chant formantique, vocalises sans paroles intelligibles, paroles écrites à l’écran). Seule exception : la voix du Roi Spectral (chapitre VI), un enregistrement court embarqué en base64, toujours sous-titré, modulé en jeu par LB.audio (hauteur, filtre, réverbération). Format lisible partout, iOS compris (mp3 ou m4a), fichier source suivi dans le dépôt. L’audio se met en pause en arrière-plan.
- **Aucune onomatopée à l’écran**, cris compris : chaque coup se comprend par le son et la réaction de dégâts. Retrait dans le code après intégration du son et des réactions (Chapitres I et II), voir `docs/decisions/2026-11-27-son-et-onomatopees.md`.
- Palette et rendu : voir `docs/decisions/2026-11-27-charte-graphique.md`. La lanterne reste la lumière la plus vive, et la seule lumière chaude propre au joueur.
- Polices Alegreya SC et Alegreya Sans (licence OFL ; le hub garde Big Shoulders Display et DM Sans), intégrées : aucun appel à Google Fonts en version publiée.

## Réglages sensibles (ne pas toucher sans validation)
- Fenêtre de blocage du souffle de flamme : 0,2 s ; préparation du souffle phase III Normal : 0,9 s ; phase I inchangée en Normal.
- Garde en phase III : 0,333 s avec 0,06 s de grâce.
