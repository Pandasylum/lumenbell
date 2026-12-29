/* ---------- Hauts faits (« Achievements ») : commun à la série (décisions docs/decisions/2026-12-14-hauts-faits.md, 2026-12-22-succes.md) ----------
   Planches validées par Kevin le 22 déc. (docs/planches/succes.html) et le 26 déc. 2026 (Chapitres V et VI, docs/planches/succes-c5-c6.html) : textes FR+EN, conditions, rangement (12 par chapitre).
   Chapitre VII et remplaçants des C1, C5, C6 : docs/decisions/2026-12-27-succes-c7.md.
   LB.FEATS : un haut fait par entrée (id : ne change jamais, il est dans les sauvegardes ; grp : la page où il est rangé, k compétences, 1 à 7 chapitres,
   L longue haleine, V veillées ; g : gravure, 40-cloches.js ; t : titre, ou tiers : un titre par palier (un succès Steam par palier) ; h : phrase ; c : comment le gagner ;
   q : seuils des paliers, u : compteur lu dans n ; s : titre caché tant qu'il n'est pas gagné). L'ordre de la table est celui des cloches.
   État (clé commune lb-feats, LB.store) : {got:{id:paliers atteints (1 pour un simple)}, n:{compteur:valeur}}. Jamais effacé par le jeu.
   Tours ouvertes (clé lb-feats-tours, écrite par le hub) : les hauts faits d'un chapitre pas encore ouvert (id 4-…) n'existent nulle part, palier compris.
   API : LB.feats.unlock(id) (renvoie vrai au premier déblocage, puis la cloche en combat), LB.feats.add(compteur,n), LB.feats.state(),
   LB.feats.gesture(geste) (appelé par LB.hero.stopped et le « reflet laissé passer » du Chapitre II), LB.feats.toast(id),
   LB.feats.busy (fonction du chapitre : vrai pendant ses cinématiques de combat ; la cloche attend), .liste(), .lit(f), .rang(f), .paliers(f), .titre(f), .avance(f), .compte() (page du hub, site/src/js/09-carillon.js).
   Conditions : suivi de l'essai en cours en mémoire de la page (rien d'écrit avant un déblocage ou un compteur). Le chapitre annonce :
   phase(chap,n,{dk,trial}) à chaque départ d'essai d'une phase (dk easy/normal/hard ; n = rang de la phase dans le chapitre) ; hit(genre) à chaque coup reçu ;
   spoil(genre) pour un raté qui n'est pas un coup (reflet esquivé, feinte, souvenir) ; award(id) quand il a jugé lui-même une condition propre (sort ou rage traversé sans coup) ;
   lost(chap,n) à une défaite ; won(chap,n,{hp,final}) à la victoire d'une phase (final : dernière phase du chapitre) ; hits() = coups reçus depuis phase().
   Tables : PHF (phases et genres de coups exclus), RIRE (gagné par un raté), CHF (fin, Difficile, Épreuve par chapitre) ; un chapitre de plus = une entrée dans CHF, PHF, et sa tour ouverte par le hub. */
LB.FEATS=[
 {id:"k-guard",grp:"k",g:"guard",t:{en:"En Garde!",fr:"En garde !"},h:{en:"The attack came. The lantern held.",fr:"Le coup est venu. La lanterne a tenu."},c:{en:"Block an attack.",fr:"Bloque un coup."}},
 {id:"k-dodge",grp:"k",g:"dodge",t:{en:"Missed Me!",fr:"Raté !"},h:{en:"The best shield is not being there.",fr:"Le meilleur bouclier, c’est de ne pas être là."},c:{en:"Dodge an attack.",fr:"Esquive un coup."}},
 {id:"k-dome",grp:"k",g:"dome",t:{en:"You Shall Not Pass!",fr:"Ça ne passera pas !"},h:{en:"Raise your light, and keep it up until the end.",fr:"Lève la lumière, et garde-la levée jusqu’au bout."},c:{en:"Hold your guard through a whole spell.",fr:"Tiens ta garde pendant tout un sort."}},
 {id:"k-return",grp:"k",g:"return",t:{en:"Return to Sender",fr:"Retour à l’envoyeur"},h:{en:"That spell was not yours. Give it back.",fr:"Ce sort n’était pas à toi. Rends-le."},c:{en:"Hold a spell, then release it.",fr:"Tiens un sort, puis relâche-le."}},
 {id:"k-riposte",grp:"k",g:"riposte",t:{en:"My Turn",fr:"À mon tour"},h:{en:"One flawless combo, and the light strikes back.",fr:"Une série sans faute, et la lumière répond."},c:{en:"Stop every hit in a combo.",fr:"Arrête tous les coups d’une série."}},
 {id:"4-saut",grp:"k",g:"saut",t:{en:"Let’s-a Go!",fr:"Let’s-a go!"},h:{en:"Both boots off the ground for the very first time.",fr:"Les deux bottes en l’air, pour la toute première fois."},c:{en:"Jump once.",fr:"Fais un saut."}},
 {id:"4-bond",grp:"k",g:"bond",t:{en:"One Giant Leap",fr:"Un bond de géant"},h:{en:"One small press for the lantern.",fr:"Un petit appui pour la lanterne."},c:{en:"Clear an ice wall with a charged jump.",fr:"Franchis un mur de glace d’un saut chargé."}},
 {id:"5-percer",grp:"k",g:"percer",t:{en:"How the Light Gets In",fr:"Touché, coulé !"},h:{en:"He dropped his guard for a second. That was enough.",fr:"Il a baissé sa garde une seconde. C’était assez."},c:{en:"Strike a weak spot.",fr:"Frappe dans une ouverture."}},
 {id:"6-marteler",grp:"k",g:"marteler",t:{en:"Stop! Hammer Time",fr:"Enfoncer le clou"},h:{en:"The flame pushed. You pushed harder.",fr:"La flamme poussait. Tu as poussé plus fort."},c:{en:"Mash the button to push back a blast.",fr:"Repousse un jet en martelant."}},
 {id:"6-kungfu",grp:"k",g:"ceinture",t:{en:"I Know Kung Fu",fr:"Je connais le kung-fu"},h:{en:"Nine moves, one button.",fr:"Neuf gestes, un seul bouton."},c:{en:"Land every move at least once.",fr:"Réussis tous les gestes au moins une fois."}},
 {id:"k-fall",grp:"k",g:"fall",t:{en:"I’ll Be Back",fr:"Je reviendrai"},h:{en:"A lantern goes out. It lights up again.",fr:"Une lanterne s’éteint. Elle se rallume."},c:{en:"Fall in a fight.",fr:"Tombe au combat."}},
 {id:"1-flame",grp:1,g:"flame",t:{en:"The Beacon Is Lit!",fr:"Le fanal est allumé !"},h:{en:"Up there, a light was waiting for its flame.",fr:"Là-haut, une lumière attendait sa flamme."},c:{en:"Finish Chapter I.",fr:"Termine le Chapitre I."}},
 {id:"1-arch",grp:1,g:"bain",t:{en:"Hot Foot",fr:"Bain de pieds"},h:{en:"The metal was closer than it looked.",fr:"La coulée était plus près qu’elle n’en avait l’air."},c:{en:"Get hit by a wave.",fr:"Prends une vague."}},
 {id:"1-crucible",grp:1,g:"fesse",t:{en:"Whipping Boy",fr:"Père Fouettard"},h:{en:"That one, you will remember.",fr:"Celui-là, tu t’en souviendras."},c:{en:"Get hit by the whip.",fr:"Prends un coup de fouet."}},
 {id:"1-bell",grp:1,g:"bell",t:{en:"For Whom the Bell Tolls",fr:"Pour qui sonne le glas"},h:{en:"At the top of the Bell Tower, your guard never broke.",fr:"Au sommet du Clocher, ta garde n’a jamais cédé."},c:{en:"Win Phase III without being hit. Normal or higher.",fr:"Gagne la phase III sans être touché. Normal ou plus."}},
 {id:"1-flames",grp:1,g:"flames",t:{en:"Ring of Fire",fr:"Allumez le feu"},h:{en:"When everything catches fire, only one path stays clear.",fr:"Quand tout s’embrase, un seul chemin reste sans braise."},c:{en:"Get through the Blaze without being hit. Normal or higher.",fr:"Traverse l’Embrasement sans être touché. Normal ou plus."}},
 {id:"1-chain",grp:1,g:"chain",t:{en:"Unchained",fr:"Déchaîné"},h:{en:"The chains are dancing. Without you.",fr:"Les chaînes mènent la danse. Sans toi."},c:{en:"Get through the Chain Dance without being hit. Hard.",fr:"Traverse la Danse des chaînes sans être touché. Difficile."}},
 {id:"1-spiked",grp:1,g:"spiked",t:{en:"Hands Off the Ball",fr:"Touche pas à ma boule"},h:{en:"It swept the whole bridge and never found you.",fr:"Elle a balayé tout le pont sans te trouver."},c:{en:"Win Phase I without being hit by the ball and chain. Normal or higher.",fr:"Gagne la phase I sans que la boule à chaîne te touche. Normal ou plus."}},
 {id:"1-horns",grp:1,g:"horns",t:{en:"The Harder They Fall",fr:"Plus dure sera la chute"},h:{en:"No mercy, and he still went down.",fr:"Sans pitié, et pourtant il a plié."},c:{en:"Finish Chapter I on Hard.",fr:"Termine le Chapitre I en Difficile."}},
 {id:"1-trialF",grp:1,g:"trialF",t:{en:"Tried by Fire",fr:"Passé par le feu"},h:{en:"Three fights without a break. The fire was not enough.",fr:"Trois combats d’un seul souffle. La braise n’a pas suffi."},c:{en:"Complete the Trial by Fire.",fr:"Réussis l’Épreuve du feu."}},
 {id:"1-wave",grp:1,g:"wave",t:{en:"Make No Waves",fr:"Pas de vague"},h:{en:"The Foundry overflows. Just not on you.",fr:"La Fonderie déborde. Pas sur toi."},c:{en:"Win Phase II without being hit by a wave. Normal or higher.",fr:"Gagne la phase II sans recevoir de vague. Normal ou plus."}},
 {id:"1-whip",grp:1,g:"whip",t:{en:"Whip It",fr:"Fouette, cocher !"},h:{en:"It cracked everywhere except where you were standing.",fr:"Il a claqué partout, sauf là où tu étais."},c:{en:"Win Phase III without being hit by the whip. Normal or higher.",fr:"Gagne la phase III sans recevoir de coup de fouet. Normal ou plus."}},
 {id:"1-boulet",grp:1,g:"boulet",t:{en:"Wrecking Ball",fr:"Quel boulet !"},h:{en:"You had plenty of time to see it coming.",fr:"Elle arrivait pourtant de loin."},c:{en:"Get hit by the ball and chain.",fr:"Prends la boule à chaîne en pleine cape."}},
 {id:"2-tower",grp:2,g:"tower",t:{en:"Fluctuat Nec Mergitur",fr:"Fluctuat nec mergitur"},h:{en:"Tossed by the waves, but never sunk.",fr:"Battu par les flots, jamais englouti."},c:{en:"Finish Chapter II.",fr:"Termine le Chapitre II."}},
 {id:"2-eye",grp:2,g:"eye",t:{en:"Fool Me Once",fr:"On ne me la fait pas"},h:{en:"In the Mirror Hall, not one reflection made you move.",fr:"Dans la salle des reflets, aucun ne t’a fait bouger."},c:{en:"Win Phase I without dodging a single reflection. Normal or higher.",fr:"Gagne la phase I sans esquiver un seul reflet. Normal ou plus."}},
 {id:"k-mirror",grp:2,g:"mirror",t:{en:"Not Even Worth Dodging",fr:"Même pas la peine d’esquiver"},h:{en:"A reflection never hurt anyone.",fr:"Un reflet n’a jamais blessé personne."},c:{en:"Let a reflection pass without moving. Chapter II.",fr:"Laisse passer un reflet sans bouger. Chapitre II."}},
 {id:"2-harpoon",grp:2,g:"harpoon",t:{en:"Rust Never Sleeps",fr:"La rouille ne dort jamais"},h:{en:"In the Hold, the Elder left nothing on your cloak.",fr:"Dans la cale, l’Ancien n’a rien laissé sur ta cape."},c:{en:"Win Phase II without being hit. Normal or higher.",fr:"Gagne la phase II sans être touché. Normal ou plus."}},
 {id:"2-head",grp:2,g:"head",t:{en:"Head Above Water",fr:"La tête hors de l’eau"},h:{en:"The Lighthouse rises. You just keep breathing.",fr:"Le Phare se dresse. Toi, tu respires."},c:{en:"Get through the first half of Phase III without being hit. Normal or higher.",fr:"Passe la première moitié de la phase III sans être touché. Normal ou plus."}},
 {id:"2-lowtide",grp:2,g:"lowtide",t:{en:"Parting the Sea",fr:"Et la mer s’ouvrit"},h:{en:"The tide rises. It stops at your boots.",fr:"La marée monte. Elle s’arrête à tes bottes."},c:{en:"Get through the Rising Tide without being hit. Normal or higher.",fr:"Traverse la Marée montante sans être touché. Normal ou plus."}},
 {id:"2-bells3",grp:2,g:"bells3",t:{en:"Calm After the Storm",fr:"Le calme après la tempête"},h:{en:"Every bell rings at once. A single lantern answers.",fr:"Toutes les cloches sonnent à la fois. Une seule lanterne répond."},c:{en:"Get through the Bell Storm without being hit. Normal or higher.",fr:"Traverse la Tempête de cloches sans être touché. Normal ou plus."}},
 {id:"2-nowet",grp:2,g:"nowet",t:{en:"Not Even Wet",fr:"Même pas mouillé"},h:{en:"In the Hold, the water rises twice. You stay dry.",fr:"Dans la cale, l’eau se lève deux fois. Tu restes au sec."},c:{en:"Win Phase II without being hit by a wave. Normal or higher.",fr:"Gagne la phase II sans recevoir de vague. Normal ou plus."}},
 {id:"2-jelly",grp:2,g:"jelly",t:{en:"Twenty Thousand Leagues",fr:"Vingt mille lieues"},h:{en:"No mercy, all the way down.",fr:"Sans pitié, jusqu’au fond."},c:{en:"Finish Chapter II on Hard.",fr:"Termine le Chapitre II en Difficile."}},
 {id:"2-trialW",grp:2,g:"trialW",t:{en:"Tried by Water",fr:"Passé par l’eau"},h:{en:"Three fights without a break. The tide was not enough.",fr:"Trois combats d’un seul souffle. La marée n’a pas suffi."},c:{en:"Complete the Trial by Water.",fr:"Réussis l’Épreuve de l’eau."}},
 {id:"2-beam",grp:2,g:"beam",t:{en:"Don’t Go into the Light",fr:"Ne va pas vers la lumière"},h:{en:"The Lighthouse searches. It never finds you.",fr:"Le Phare cherche. Il ne te trouve pas."},c:{en:"Win Phase III without being hit by a beam. Normal or higher.",fr:"Gagne la phase III sans recevoir de faisceau. Normal ou plus."}},
 {id:"2-miroir",grp:2,g:"miroir",t:{en:"Mirror, Mirror",fr:"Miroir, mon beau miroir"},h:{en:"Tell me, who did you just dodge?",fr:"Dis-moi, qui viens-tu d’esquiver ?"},c:{en:"Dodge a reflection by mistake.",fr:"Esquive un reflet par erreur."}},
 {id:"3-antlers",grp:3,g:"antlers",t:{en:"The Silence of the Woods",fr:"Le silence des bois"},h:{en:"Deep in the woods, something still had antlers.",fr:"Au cœur du bois, quelque chose portait encore des bois."},c:{en:"Finish Chapter III.",fr:"Termine le Chapitre III."}},
 {id:"3-nine",grp:3,g:"nine",t:{en:"And Then There Were None",fr:"Et il n’en resta aucun"},h:{en:"Three, then six, then nine. And not one mark on your cloak.",fr:"Trois, puis six, puis neuf. Et pas une ombre sur ta cape."},c:{en:"Win Phase I without being hit. Normal or higher.",fr:"Gagne la phase I sans être touché. Normal ou plus."}},
 {id:"3-staff",grp:3,g:"staff",t:{en:"Pruned",fr:"Élagué"},h:{en:"The chief raised his staff. He hit nothing but air.",fr:"Le chef a levé son bâton. Il n’a frappé que du vent."},c:{en:"Win Phase II without being hit. Normal or higher.",fr:"Gagne la phase II sans être touché. Normal ou plus."}},
 {id:"3-ball",grp:3,g:"ball",t:{en:"No Strike",fr:"Pas de strike"},h:{en:"It rolls, it disappears, it comes back. It never hits you.",fr:"Elle roule, disparaît, revient. Jamais sur toi."},c:{en:"Win Phase II without being hit by the rolling ball. Normal or higher.",fr:"Gagne la phase II sans que la boule te renverse. Normal ou plus."}},
 {id:"3-spiral",grp:3,g:"spiral",t:{en:"Eye of the Storm",fr:"L’œil du cyclone"},h:{en:"Everything spins, but the center is calm.",fr:"Au centre de ce qui tourne, tout est calme."},c:{en:"Get through a whole vortex combo without being hit. Normal or higher.",fr:"Traverse toute une série à vortex sans être touché. Normal ou plus."}},
 {id:"3-stump",grp:3,g:"stump",t:{en:"Knock on Wood",fr:"Touchons du bois"},h:{en:"The forest tried everything. Nothing touched you.",fr:"Le bois a tout essayé. Rien ne t’a atteint."},c:{en:"Win Phase III without being hit. Normal or higher.",fr:"Gagne la phase III sans être touché. Normal ou plus."}},
 {id:"3-nostaff",grp:3,g:"nostaff",t:{en:"Whiplash",fr:"Pas de bras, pas de chocolat"},h:{en:"His whip keeps cracking. It never hits you.",fr:"Son fouet claque sans cesse. Jamais sur toi."},c:{en:"Win Phase II without being hit by the whip. Normal or higher.",fr:"Gagne la phase II sans recevoir de coup de fouet. Normal ou plus."}},
 {id:"3-roots",grp:3,g:"roots",t:{en:"Root of All Evil",fr:"La racine du mal"},h:{en:"No mercy, right down to the root.",fr:"Sans pitié, jusqu’à la racine."},c:{en:"Finish Chapter III on Hard.",fr:"Termine le Chapitre III en Difficile."}},
 {id:"3-trialE",grp:3,g:"trialE",t:{en:"Tried by Earth",fr:"Passé par la terre"},h:{en:"Three fights without a break. The earth was not enough.",fr:"Trois combats d’un seul souffle. La terre n’a pas suffi."},c:{en:"Complete the Trial by Earth.",fr:"Réussis l’Épreuve de la terre."}},
 {id:"3-vine",grp:3,g:"vine",t:{en:"Leaf Me Alone",fr:"Lâche-moi les lianes"},h:{en:"They are looking for an ankle to grab. Not yours.",fr:"Elles cherchent une cheville. Pas la tienne."},c:{en:"Win Phase I without being caught by a vine. Normal or higher.",fr:"Gagne la phase I sans te faire prendre par une liane. Normal ou plus."}},
 {id:"3-seed",grp:3,g:"seed",t:{en:"Bad Seed",fr:"Mauvaise graine"},h:{en:"The seeds fall. None of them grow on you.",fr:"Les graines tombent. Aucune ne prend sur toi."},c:{en:"Win Phase III without being hit by a seed. Normal or higher.",fr:"Gagne la phase III sans recevoir de graine. Normal ou plus."}},
 {id:"3-strike",grp:3,g:"quille",t:{en:"Strike!",fr:"Strike !"},h:{en:"Only one pin left standing, and it was you.",fr:"Il ne restait qu’une quille debout, et c’était toi."},c:{en:"Get knocked over by the rolling ball.",fr:"Fais-toi renverser par la boule."}},
 {id:"4-hiver",grp:4,g:"flocon",t:{en:"Winter Has Come",fr:"L’hiver est venu"},h:{en:"Snow had covered the road. You left footprints in it.",fr:"La neige avait recouvert la route. Tu y as laissé des pas."},c:{en:"Finish Chapter IV.",fr:"Termine le Chapitre IV."}},
 {id:"4-glisse",grp:4,g:"crevasse",t:{en:"Watch Your Step",fr:"J’ai glissé, chef"},h:{en:"The crevasse was right there. So were you.",fr:"La crevasse était juste là. Toi aussi."},c:{en:"Fall into a crevasse.",fr:"Tombe dans une crevasse."}},
 {id:"4-freres",grp:4,g:"freres",t:{en:"O Brother, Where Art Thou?",fr:"Mes bien chers frères"},h:{en:"They reached out a hand. You kept your distance.",fr:"Ils t’ont tendu la main. Tu as gardé tes distances."},c:{en:"Win Phase I without being hit. Normal or higher.",fr:"Gagne la phase I sans être touché. Normal ou plus."}},
 {id:"4-repos",grp:4,g:"heaume",t:{en:"At Ease, Soldier",fr:"Repos, soldat"},h:{en:"The watch has never stopped. Neither has yours.",fr:"La garde n’a jamais cessé. La tienne non plus."},c:{en:"Win Phase II without being hit. Normal or higher.",fr:"Gagne la phase II sans être touché. Normal ou plus."}},
 {id:"4-piege",grp:4,g:"piege",t:{en:"It’s a Trap!",fr:"C’est un piège !"},h:{en:"Some attacks are just waiting for you to fall for them.",fr:"Certains coups attendent seulement que tu y croies."},c:{en:"Win Phase II without reacting to a single feint. Normal or higher.",fr:"Gagne la phase II sans répondre à une seule feinte. Normal ou plus."}},
 {id:"4-douze",grp:4,g:"douze",t:{en:"Twelve Angry Men",fr:"Douze hommes en colère"},h:{en:"Twelve reflections around you. Only one strikes.",fr:"Douze reflets autour de toi. Un seul frappe."},c:{en:"Get through the ring of reflections without being hit. Normal or higher.",fr:"Traverse la ronde des reflets sans être touché. Normal ou plus."}},
 {id:"4-copie",grp:4,g:"plume",t:{en:"Spotless Copy",fr:"Zéro faute"},h:{en:"He keeps copying the same page. Not a drop of ink on your cloak.",fr:"Il recopie toujours la même page. Pas une goutte d’encre sur ta cape."},c:{en:"Get through the first part of Phase III without being hit. Normal or higher.",fr:"Passe la première partie de la phase III sans être touché. Normal ou plus."}},
 {id:"4-libere",grp:4,g:"souvenir",t:{en:"Let It Go",fr:"Libérée, délivrée"},h:{en:"A memory asks for nothing. It just wants to pass.",fr:"Un souvenir ne demande rien. Seulement à passer."},c:{en:"Win Phase III without pushing back a single memory. Normal or higher.",fr:"Gagne la phase III sans repousser un seul souvenir. Normal ou plus."}},
 {id:"4-oups",grp:4,g:"oups",t:{en:"Did I Do That?",fr:"C’est moi qui ai fait ça ?"},h:{en:"You pushed a memory away. Someone caught it.",fr:"Tu as repoussé un souvenir. Quelqu’un l’a rattrapé."},c:{en:"Push back a memory.",fr:"Repousse un souvenir."}},
 {id:"4-mordu",grp:4,g:"dents",t:{en:"You Call Those Jaws?",fr:"C’est ça, les dents de la mer ?"},h:{en:"All those teeth, and not one mark on your cloak.",fr:"Une si grande gueule, et pas une marque sur ta cape."},c:{en:"Beat the Great White without being hit. Normal or higher.",fr:"Bats le Grand Blanc sans être touché. Normal ou plus."},s:1},
 {id:"4-bateau",grp:4,g:"aileron",t:{en:"A Bigger Boat",fr:"Un plus gros bateau"},h:{en:"You did not even have a small one. And no mercy.",fr:"Tu n’en avais même pas un petit. Et aucune pitié."},c:{en:"Finish Chapter IV on Hard.",fr:"Termine le Chapitre IV en Difficile."},s:1},
 {id:"4-trialG",grp:4,g:"trialG",t:{en:"Tried by Frost",fr:"Passé par le givre"},h:{en:"Three fights without a break. The cold was not enough.",fr:"Trois combats d’un seul souffle. Le froid n’a pas suffi."},c:{en:"Complete the Trial by Frost.",fr:"Réussis l’Épreuve du givre."}},
 {id:"5-poussiere",grp:5,g:"toit",t:{en:"Ashes to Ashes",fr:"Tu redeviendras poussière"},h:{en:"Up there, the snow fell gray.",fr:"Là-haut, la neige tombait grise."},c:{en:"Finish Chapter V.",fr:"Termine le Chapitre V."}},
 {id:"5-vieux",grp:5,g:"cvague",t:{en:"New Wave",fr:"Nouvelle vague"},h:{en:"The ash rolled in. Not on you.",fr:"La cendre a déferlé. Pas sur toi."},c:{en:"Win Phase I without being hit by the ash wave. Normal or higher.",fr:"Gagne la phase I sans être pris par la vague. Normal ou plus."}},
 {id:"5-baton",grp:5,g:"carotte",t:{en:"All Stick, No Carrot",fr:"Le bâton, sans la carotte"},h:{en:"One swing out, one swing back, and neither hit you.",fr:"Un coup à l’aller, un coup au retour, et rien pour toi."},c:{en:"Win Phase I without being hit by the staff. Normal or higher.",fr:"Gagne la phase I sans recevoir de coup de bâton. Normal ou plus."}},
 {id:"5-main",grp:5,g:"main",t:{en:"Need a Hand?",fr:"Un coup de main"},h:{en:"The hand was as big as you. It missed.",fr:"La main était grande comme toi. Elle ne t’a pas eu."},c:{en:"Get through the first rage of Phase I without being hit. Normal or higher.",fr:"Traverse la première rage de la phase I sans être touché. Normal ou plus."},s:1},
 {id:"5-marche",grp:5,g:"marches",t:{en:"Mind the Gap",fr:"Attention à la marche !"},h:{en:"The stairs fell apart. You landed on your feet.",fr:"L’escalier s’écroule. Toi, tu retombes sur tes pieds."},c:{en:"Win Phase II without missing a jump. Normal or higher.",fr:"Gagne la phase II sans rater un saut. Normal ou plus."}},
 {id:"5-goliath",grp:5,g:"barre",t:{en:"Raise the Bar",fr:"La barre est haute"},h:{en:"It passed over you, or under. Never through.",fr:"Elle est passée dessus, ou dessous. Jamais à travers."},c:{en:"Win Phase II without being hit by the bar. Normal or higher.",fr:"Gagne la phase II sans recevoir de coup de barre. Normal ou plus."},s:1},
 {id:"5-deux",grp:5,g:"crosse",t:{en:"Senior Moment",fr:"Coup de vieux"},h:{en:"His stick still works very well.",fr:"Son bâton marche encore très bien."},c:{en:"Get hit by the staff.",fr:"Prends un coup de bâton."},s:1},
 {id:"5-vie",grp:5,g:"anneaux",t:{en:"Till Death Do Us Part",fr:"À la vie, à la mort"},h:{en:"Even fallen, the old man still fights at her side.",fr:"Même tombé, le vieil homme se bat encore à ses côtés."},c:{en:"Beat Silvergrave without being hit. Normal or higher.",fr:"Bats Cendre-Argent sans être touché. Normal ou plus."},s:1},
 {id:"5-cendres",grp:5,g:"phenix",t:{en:"Rise from the Ashes",fr:"Renaître de ses cendres"},h:{en:"No mercy, from the first hit to the last.",fr:"Sans pitié, du premier coup au dernier."},c:{en:"Finish Chapter V on Hard.",fr:"Termine le Chapitre V en Difficile."}},
 {id:"5-trialC",grp:5,g:"trialC",t:{en:"Tried by Ash",fr:"Passé par la cendre"},h:{en:"Three fights without a break. The ash was not enough.",fr:"Trois combats d’un seul souffle. La cendre n’a pas suffi."},c:{en:"Complete the Trial by Ash.",fr:"Réussis l’Épreuve de la cendre."}},
 {id:"5-ferme",grp:5,g:"pancarte",t:{en:"Sorry, We’re Closed",fr:"Revenez aux heures d’ouverture"},h:{en:"His guard opened, then closed. You were looking elsewhere.",fr:"Sa garde s’est ouverte, puis refermée. Tu regardais ailleurs."},c:{en:"Let a weak spot close.",fr:"Laisse une ouverture se refermer."}},
 {id:"5-cendrillon",grp:5,g:"pantoufle",t:{en:"Cinderella",fr:"Cendrillon"},h:{en:"Ash from head to boots.",fr:"De la cendre de la tête aux bottes."},c:{en:"Let an ash spell cover you.",fr:"Laisse un sort de cendre te recouvrir."}},
 {id:"6-porte",grp:6,g:"porte",t:{en:"Knock Before Entering",fr:"Frappez avant d’entrer"},h:{en:"The door had been shut for ages. Someone wanted it open.",fr:"Une porte close depuis des âges. Quelqu’un voulait l’ouvrir."},c:{en:"Finish Chapter VI.",fr:"Termine le Chapitre VI."}},
 {id:"6-boomer",grp:6,g:"encensoir",t:{en:"Holy Smoke",fr:"Sans encens ni trompette"},h:{en:"He swung it for you. You declined the honour.",fr:"Il l’a balancé pour toi. Tu as décliné l’honneur."},c:{en:"Win Phase I without being hit by the censer. Normal or higher.",fr:"Gagne la phase I sans recevoir l’encensoir. Normal ou plus."}},
 {id:"6-nu",grp:6,g:"cle",t:{en:"Key Lesson",fr:"Clé de bras"},h:{en:"That key opens nothing. It closes accounts.",fr:"Cette clé n’ouvre rien. Elle règle des comptes."},c:{en:"Get hit by the key.",fr:"Prends un coup de clé."},s:1},
 {id:"6-echec",grp:6,g:"pierre",t:{en:"Rolling Stone",fr:"Pierre qui roule"},h:{en:"Stones rolled. You gathered no moss.",fr:"Les pierres ont roulé. Tu n’as rien amassé."},c:{en:"Win Phase II without being hit by a stone. Normal or higher.",fr:"Gagne la phase II sans recevoir de pierre. Normal ou plus."},s:1},
 {id:"6-silence",grp:6,g:"chut",t:{en:"The Sound of Silence",fr:"Le roi du silence"},h:{en:"He stares at you. You stay perfectly still.",fr:"Il te fixe. Tu ne bouges pas un cil."},c:{en:"Win Phase II without moving while he looks at you. Normal or higher.",fr:"Gagne la phase II sans bouger quand il te regarde. Normal ou plus."}},
 {id:"6-dragon",grp:6,g:"dragon",t:{en:"Here Be Dragons",fr:"Donjon et dragon"},h:{en:"A tower, a dragon, and not one burn on your cloak.",fr:"Une tour, un dragon, et pas une brûlure sur ta cape."},c:{en:"Win Phase III without missing a single hammering. Normal or higher.",fr:"Gagne la phase III sans rater un seul martèlement. Normal ou plus."},s:1},
 {id:"6-peur",grp:6,g:"fantome",t:{en:"I Ain’t Afraid of No Ghost",fr:"Même pas peur !"},h:{en:"Wings, claws, an eye in his chest. So what?",fr:"Des ailes, des griffes, un œil dans la poitrine. Et alors ?"},c:{en:"Beat Vharos, the Devoured, without being hit. Normal or higher.",fr:"Bats Vharos, le Dévoré, sans être touché. Normal ou plus."},s:1},
 {id:"6-esperance",grp:6,g:"enfer",t:{en:"Abandon All Hope",fr:"Laissez toute espérance"},h:{en:"No mercy, all the way to the door.",fr:"Sans pitié, jusqu’à la porte."},c:{en:"Finish Chapter VI on Hard.",fr:"Termine le Chapitre VI en Difficile."}},
 {id:"6-trialO",grp:6,g:"trialO",t:{en:"Tried by Shadow",fr:"Passé par l’ombre"},h:{en:"Three fights without a break. The shadow was not enough.",fr:"Trois combats d’un seul souffle. L’ombre n’a pas suffi."},c:{en:"Complete the Trial by Shadow.",fr:"Réussis l’Épreuve de l’ombre."}},
 {id:"6-choix",grp:6,g:"choix",t:{en:"The Road Not Taken",fr:"Un choix cornélien"},h:{en:"Strike, or hold back. You have seen both.",fr:"Frapper, ou retenir son bras. Tu as vu les deux."},c:{en:"See both endings of Chapter VI.",fr:"Vois les deux fins du Chapitre VI."},s:1},
 {id:"6-soleil",grp:6,g:"soleil",t:{en:"Red Light, Green Light",fr:"Un, deux, trois, soleil !"},h:{en:"He was looking at you. You moved.",fr:"Il te regardait. Tu as bougé."},c:{en:"Move while he looks at you.",fr:"Bouge quand il te regarde."}},
 {id:"6-mou",grp:6,g:"fanee",t:{en:"Out of Steam",fr:"Un petit coup de mou"},h:{en:"You stopped pressing. He did not.",fr:"Tu as arrêté d’appuyer. Pas lui."},c:{en:"Stop mashing and let the blast wash over you.",fr:"Arrête de marteler, et laisse le jet te passer dessus."}},
 {id:"7-mot",grp:7,g:"premiere",t:{en:"The Last Word",fr:"Le mot de la fin"},h:{en:"The first bell. The last word.",fr:"La première cloche. Le dernier mot."},c:{en:"Finish Chapter VII.",fr:"Termine le Chapitre VII."}},
 {id:"7-musee",grp:7,g:"tableau",t:{en:"Night at the Museum",fr:"La nuit au musée"},h:{en:"Every portrait had something to show you.",fr:"Chaque portrait avait quelque chose à te montrer."},c:{en:"Face all fourteen combos of the climb, over as many runs as it takes.",fr:"Affronte les quatorze combos de la montée, sur autant de parties qu’il faut."}},
 {id:"7-avril",grp:7,g:"poisson",t:{en:"April Fools",fr:"Poisson d’avril"},h:{en:"It was only a shadow. You fell for it.",fr:"Ce n’était qu’une image. Tu y as cru."},c:{en:"Fall for a feint.",fr:"Fais-toi avoir par une feinte."}},
 {id:"7-premier",grp:7,g:"trone",t:{en:"The First Shall Be Last",fr:"Le premier sera le dernier"},h:{en:"He was first. Today he was not.",fr:"Il était le premier. Pas aujourd’hui."},c:{en:"Win Phase II without being hit. Normal or higher.",fr:"Gagne la phase II sans être touché. Normal ou plus."}},
 {id:"7-chutes",grp:7,g:"chutes",t:{en:"Third Time’s the Charm",fr:"Jamais deux sans trois"},h:{en:"Climb, fall, climb again.",fr:"Monter, tomber, remonter."},c:{en:"Fall at least once in each of the three phases.",fr:"Tombe au moins une fois dans chacune des trois phases."}},
 {id:"7-pantin",grp:7,g:"pantin",t:{en:"Puppet on a String",fr:"Comme un pantin"},h:{en:"For a moment, someone else moved you.",fr:"Un instant, un autre t’a fait bouger."},c:{en:"Get caught by the strings. Hard.",fr:"Laisse-toi prendre par les fils. Difficile."},s:1},
 {id:"7-duo",grp:7,g:"duo",t:{en:"Dynamic Duo",fr:"Un duo de choc"},h:{en:"Two lights, one beat.",fr:"Deux lumières, un seul battement."},c:{en:"In the second part of Phase III, stop every hit in a combo at the perfect moment.",fr:"Dans la deuxième partie de la phase III, arrête toute une série au moment parfait."},s:1},
 {id:"7-mal",grp:7,g:"indemne",t:{en:"Not a Scratch",fr:"Même pas mal"},h:{en:"Eight blows. None of them landed.",fr:"Huit coups. Aucun n’a porté."},c:{en:"Get through the third part of Phase III without being hit. Normal or higher.",fr:"Passe la troisième partie de la phase III sans être touché. Normal ou plus."},s:1},
 {id:"7-fins",grp:7,g:"voies",t:{en:"Collect ’Em All",fr:"La totale"},h:{en:"Every road, to the end.",fr:"Tous les chemins, jusqu’au bout."},c:{en:"See all three endings.",fr:"Vois les trois fins."},s:1},
 {id:"7-hesite",grp:7,g:"balance",t:{en:"Analysis Paralysis",fr:"L’embarras du choix"},h:{en:"The world waits. It has time.",fr:"Le monde attend. Il a tout son temps."},c:{en:"Stay one minute before the final choice without choosing.",fr:"Reste une minute devant le choix final sans choisir."},s:1},
 {id:"7-gateau",grp:7,g:"gateau",t:{en:"Piece of Cake",fr:"Les doigts dans le nez"},h:{en:"Hard, they said.",fr:"Difficile, qu’ils disaient."},c:{en:"Finish Chapter VII on Hard.",fr:"Termine le Chapitre VII en Difficile."}},
 {id:"7-trialL",grp:7,g:"trialL",t:{en:"Tried by Light",fr:"Passé par la lumière"},h:{en:"Three fights without a break. The light was not enough.",fr:"Trois combats d’un seul souffle. La lumière n’a pas suffi."},c:{en:"Complete the Trial by Light.",fr:"Réussis l’Épreuve de la lumière."}},
 {id:"L-spires",grp:"L",g:"spires",tiers:[{en:"One Spire",fr:"Une flèche"},{en:"Two Spires",fr:"Deux flèches"},{en:"Three Spires",fr:"Trois flèches"},{en:"Four Spires",fr:"Quatre flèches"},{en:"Five Spires",fr:"Cinq flèches"},{en:"Six Spires",fr:"Six flèches"},{en:"Seven Spires",fr:"Sept flèches"}],h:{en:"One by one, the spires light up again.",fr:"Une à une, les flèches se rallument."},c:{en:"Finish chapters.",fr:"Termine des chapitres."},q:[1,2,3,4,5,6,7],u:"fin"},
 {id:"L-tally",grp:"L",g:"tally",tiers:[{en:"A Hundred Blows",fr:"Cent coups"},{en:"More Than 400 Blows",fr:"Plus de quatre cents coups"},{en:"A Thousand Blows",fr:"Mille coups"},{en:"Who’s Counting?",fr:"On ne compte plus"}],h:{en:"Every hit you stop leaves a mark on the lantern.",fr:"Chaque coup arrêté laisse une trace sur la lanterne."},c:{en:"Stop hits in total.",fr:"Arrête des coups, au total."},q:[100,500,1000,2500],u:"tally"},
 {id:"L-glass",grp:"L",g:"glass",tiers:[{en:"No Mercy",fr:"Sans pitié"},{en:"Still No Mercy",fr:"Toujours sans pitié"},{en:"Never Any Mercy",fr:"Jamais de pitié"},{en:"Mercy? Never Heard of It",fr:"Pitié ? Connais pas"},{en:"Mercy Is Overrated",fr:"La pitié, c’est surfait"},{en:"Take No Prisoners",fr:"Pas de quartier"},{en:"Mercy Is Dead",fr:"La pitié est morte"}],h:{en:"The same fight, but nothing is forgiven.",fr:"Le même combat, et plus rien n’est pardonné."},c:{en:"Finish chapters on Hard.",fr:"Termine des chapitres en Difficile."},q:[1,2,3,4,5,6,7],u:"hard"},
 {id:"L-trials",grp:"L",g:"trials",tiers:[{en:"One Trial",fr:"Une épreuve"},{en:"Two Trials",fr:"Deux épreuves"},{en:"Three Trials",fr:"Trois épreuves"},{en:"Four Trials",fr:"Quatre épreuves"},{en:"Five Trials",fr:"Cinq épreuves"},{en:"Six Trials",fr:"Six épreuves"},{en:"Pub Crawl",fr:"Tournée des bars"}],h:{en:"Without a break, and with no going back.",fr:"D’un seul souffle, sans retour en arrière."},c:{en:"Complete Trials.",fr:"Réussis des Épreuves."},q:[1,2,3,4,5,6,7],u:"trial"},
 {id:"L-perfect",grp:"L",g:"perfect",tiers:[{en:"Right on Time",fr:"Pile à l’heure"},{en:"Split Second",fr:"À la seconde près"},{en:"Clockwork",fr:"Comme une horloge"},{en:"Time Stands Still",fr:"Ô temps, suspends ton vol"}],h:{en:"Stop the hit at the last second.",fr:"Arrête le coup au dernier souffle."},c:{en:"Stop hits at the perfect moment.",fr:"Arrête des coups au moment parfait."},q:[25,100,250,500],u:"perfects"},
 {id:"L-crit",grp:"L",g:"crit",tiers:[{en:"Double Strike",fr:"Coup double"},{en:"Double Helping",fr:"Double ration"},{en:"Double or Nothing",fr:"Quitte ou double"}],h:{en:"A whole combo with perfect timing, and you strike back twice.",fr:"Toute une série parfaite, et la réponse frappe deux fois."},c:{en:"Stop every hit in a combo at the perfect moment.",fr:"Arrête tous les coups d’une série au moment parfait."},q:[1,10,50],u:"crits"},
 {id:"L-cloak",grp:"L",g:"cloak",t:{en:"Can’t Touch This",fr:"Intouchable"},h:{en:"A whole Trial, and not a scratch on your cloak.",fr:"Toute une Épreuve, et la cape intacte."},c:{en:"Complete a Trial without being hit.",fr:"Réussis une Épreuve sans être touché."}},
 {id:"L-lantern",grp:"L",g:"lantern",t:{en:"Keep Calm and Carry On",fr:"Garder son sang-froid"},h:{en:"A whole Trial, and the lantern never turned red.",fr:"Toute une Épreuve, et pas une fois la lanterne n’a rougi."},c:{en:"Complete a Trial without ever pressing too early.",fr:"Réussis une Épreuve sans un seul appui trop tôt."}},
 {id:"L-relit",grp:"L",g:"relit",t:{en:"The Lantern Always Relights",fr:"La lanterne se rallume toujours"},h:{en:"It went out twenty times. And the twenty-first…",fr:"Vingt fois éteinte. Et la vingt et unième…"},c:{en:"Beat a boss that has defeated you at least 20 times.",fr:"Bats un boss qui t’a vaincu au moins 20 fois."}},
 {id:"L-allbells",grp:"L",g:"allbells",t:{en:"One Bell to Rule Them All",fr:"Une cloche pour les gouverner toutes"},h:{en:"All the bells ring together.",fr:"Le carillon entier sonne."},c:{en:"Light all the other bells.",fr:"Rallume toutes les autres cloches."}},
 {id:"V-thread",grp:"V",g:"thread",t:{en:"Stayin’ Alive",fr:"Toujours vivant"},h:{en:"You had one hit point left. It was enough.",fr:"Il ne restait qu’une vie. Elle a suffi."},c:{en:"Win a phase with only one hit point left.",fr:"Gagne une phase avec une seule vie."}},
 {id:"1-grown",grp:"V",g:"grown",t:{en:"Big Boy Now",fr:"Je suis un grand garçon"},h:{en:"The bridge, the Foundry, the Bell Tower. And no one holding your hand.",fr:"Le pont, la Fonderie, le Clocher. Et personne pour te tenir la main."},c:{en:"Win all three phases of Chapter I without visual cues.",fr:"Gagne les trois phases du Chapitre I sans l’aide visuelle."}},
 {id:"V-series",grp:"V",g:"series",t:{en:"Don’t Stop Me Now",fr:"On ne m’arrête plus"},h:{en:"Fifty hits in a row. The lantern never moved.",fr:"Cinquante coups d’affilée. La lanterne n’a pas bougé."},c:{en:"Stop 50 hits in a row without being hit. Normal or higher.",fr:"Arrête 50 coups de suite sans être touché. Normal ou plus."}},
 {id:"V-revenant",grp:"V",g:"revenant",t:{en:"The Revenant",fr:"Le Revenant"},h:{en:"You fell at the very top. You got back up and finished it.",fr:"Tombé tout en haut. Relevé jusqu’au bout."},c:{en:"Fall in Phase III of a Trial, then complete it on the next run.",fr:"Tombe en phase III d’une Épreuve, puis réussis-la à la suite."}},
 {id:"V-vigil",grp:"V",g:"vigil",t:{en:"And Now My Watch Begins",fr:"Et maintenant, ma garde commence"},h:{en:"Sometimes a Watcher just watches.",fr:"Parfois, un Veilleur se contente de veiller."},c:{en:"Do not touch anything for three minutes, in front of the towers.",fr:"Ne touche à rien pendant trois minutes, face aux tours."}},
 {id:"V-tale",grp:"V",g:"tale",t:{en:"Once Upon a Time",fr:"Il était une fois"},h:{en:"Some stories are worth hearing to the end.",fr:"Certaines histoires s’écoutent jusqu’au bout."},c:{en:"Watch every chapter’s intro and outro without skipping.",fr:"Regarde l’intro et l’outro de chaque chapitre sans les passer."}},
 {id:"V-cafe",grp:"V",g:"tasse",t:{en:"Coffee Break",fr:"Pause café"},h:{en:"The boss can wait.",fr:"Le boss attendra."},c:{en:"Leave a fight paused for one minute.",fr:"Laisse un combat en pause pendant une minute."}},
 {id:"V-tortue",grp:"V",g:"tortue",t:{en:"Slow and Steady",fr:"Rien ne sert de courir"},h:{en:"If you rush the lantern, it turns red.",fr:"La lanterne rougit quand on la presse."},c:{en:"Press too early 5 times in the same phase.",fr:"Appuie trop tôt 5 fois dans la même phase."}},
 {id:"V-cour",grp:"V",g:"cour",t:{en:"The Good Old Days",fr:"Souvenir de jeunesse"},h:{en:"A yard, a branch, and one tiny flame.",fr:"Une cour, une branche, une toute petite flamme."},c:{en:"Land one move in the training yard.",fr:"Réussis un geste dans la cour d’entraînement."}},
 {id:"V-presque",grp:"V",g:"presque",t:{en:"So Close!",fr:"Si près du but"},h:{en:"One hit point from victory, and he was still standing.",fr:"Un seul point de vie de la victoire, et il tenait encore."},c:{en:"Fall when the boss has only one hit point left.",fr:"Tombe alors qu’il ne reste qu’un point de vie au boss."}},
 {id:"V-bis",grp:"V",g:"rocher",t:{en:"I’m Not Stubborn, I’m a Perfectionist",fr:"C’est pas de l’acharnement, c’est du perfectionnisme"},h:{en:"You already did it. You did it again anyway.",fr:"Déjà fait. Refais-le quand même."},c:{en:"Finish a chapter you have already finished.",fr:"Termine un chapitre que tu as déjà fini."}},
 {id:"V-fan",grp:"V",g:"applaudir",t:{en:"Fan Club",fr:"Fan club"},h:{en:"She never gets tired of it.",fr:"Elle ne s’en lasse pas."},c:{en:"Get applauded ten times by the little girl on the rampart in the training yard.",fr:"Fais-toi applaudir dix fois par la petite fille du rempart, dans la cour d’entraînement."}},
 {id:"V-ici",grp:"V",g:"carte",t:{en:"You Are Here",fr:"Vous êtes ici"},h:{en:"It’s not the destination that matters. But you got here.",fr:"Ce n’est pas la destination qui compte. Mais tu y es arrivé."},c:{en:"Open the map once every tower is lit.",fr:"Ouvre la carte une fois toutes les tours rallumées."},s:1},
 {id:"V-etages",grp:"V",g:"bougie",t:{en:"The Lights Are On, but Nobody’s Home",fr:"Pas la lumière à tous les étages"},h:{en:"Your master sighed. Five times.",fr:"Le maître a soupiré. Cinq fois."},c:{en:"Let your master down five times in the training yard.",fr:"Déçois ton maître cinq fois dans la cour d’entraînement."}},
 {id:"V-chimes",grp:"V",g:"chimes",t:{en:"Night Chimes",fr:"Carillon de nuit"},h:{en:"Every spire has a voice. Listen to them all.",fr:"Chaque flèche a sa voix. Écoute-les toutes."},c:{en:"Ring the bells of all seven towers in a single visit to the hub.",fr:"Fais sonner les sept tours en une seule visite du hub."},s:1}
];
{
const NT={in:.3,hold:3.6,out:.55,rise:10,delay:.4,wait:.5,swing:{dur:1.8,amp:.38,speed:10},snd:{rate:1.15,vol:.8},matter:'#2a3150',   // cloche en combat (s, px) ; wait : nouvel essai pendant une cinématique (s)
  bell:{w:128,x:64,y:12}};   // mini-cloche : largeur du repère, point d'attache
const FT={ring:{len:1.4,fade:.3},snd:['haut-fait','cloche'],ev:'lb-feat',gest:{block:'k-guard',dodge:'k-dodge',hold:'k-dome',release:'k-return',still:'k-mirror'}};   // ring : un seul coup court par balancement (s avant l'extinction, constante du fondu) ; sons essayés dans l'ordre ; événement émis au déblocage ; geste -> haut fait
const CLO={rate:1.7,vol:.45,off:{rate:.7,vol:.35}};   // voix de la cloche (vitesse, niveau) ; off : cloche éteinte, page du hub
const byId=id=>LB.FEATS.find(f=>f.id===id)||null;
/* ---------- état ---------- */
function read(){try{const o=JSON.parse(LB.store.get(LB.key('feats'),'{}'));return{got:o&&typeof o.got==='object'&&o.got||{},n:o&&typeof o.n==='object'&&o.n||{}}}catch(e){return{got:{},n:{}}}}
const save=s=>LB.store.set(LB.key('feats'),JSON.stringify(s));
/* tours ouvertes : écrit par le hub (LB.feats.tours), 3 sans lui ; dans un chapitre, au moins ce chapitre */
const DEF_TOURS=3,chapIci=()=>+(/^ch(\d)/.exec(LB.id||'')||[0,0])[1];
const tours=()=>Math.max(DEF_TOURS,chapIci(),+LB.store.get(LB.key('feats-tours'),DEF_TOURS)||0);
/* une tour reste à venir (écrit par le hub, 2e argument de LB.feats.tours) : la dernière cloche l'attend, sans que rien ne l'annonce */
const suite=()=>tours()<7&&LB.store.get(LB.key('feats-suite'),'0')==='1';
const CHAPS=()=>Array.from({length:tours()},(_,i)=>i+1);   // chapitres sortis
const ouvert=f=>!(parseInt(f.id,10)>tours());
const PAR_CHAP=['fin','hard','trial'];   // compteurs « un palier par chapitre »
const nPal=f=>!f.tiers?1:PAR_CHAP.includes(f.u)?Math.min(f.tiers.length,tours()):f.tiers.length;
const tiersOf=(f,s)=>Math.max(0,Math.min(f.tiers?f.tiers.length:1,+(s.got[f.id]||0)));
const litOf=(f,s)=>tiersOf(f,s)>0;
const titleOf=(f,s)=>f.tiers?f.tiers[Math.max(0,tiersOf(f,s)-1)]:f.t;   // cumulatif : dernier palier atteint (ou le premier)
const say=o=>LB._(o.en,o.fr);
function sound(o){if(!LB.audio)return;const n=FT.snd.find(k=>LB.audio.has(k));const h=n&&LB.audio.play(n,{vol:o.vol,rate:o.rate});if(h)h.stop(LB.audio.now()+FT.ring.len,FT.ring.fade)}
/* ---------- cloche en combat : plaque .mbtn en bas de l'arène, centrée ; mini-cloche qui sonne + titre seul ; une à la fois, en file ----------
   Dans un chapitre : dans #stage, aux couleurs du chapitre (--lis, --matter de la page). Ailleurs (hub) : en bas de l'écran, aux couleurs du groupe.
   Jamais pendant une cinématique (LB.cine, ou LB.feats.busy du chapitre) ni sous la phrase d'une leçon (LB.consigne) : la cloche attend la fin. */
const CSS='.lbfeatw{position:absolute;inset:0;z-index:30;container-type:inline-size;pointer-events:none;overflow:hidden}\n'+
 '.lbfeatw.fix{position:fixed;z-index:40}\n'+
 '#lbFeat{position:absolute;left:50%;top:79.5%;transform:translate(var(--fx,-50%),var(--fy,0));display:flex;align-items:center;gap:.5cqw;padding:max(.35cqw,3px) max(1.6cqw,14px) max(.35cqw,3px) max(.6cqw,6px);opacity:0;pointer-events:none;white-space:nowrap;min-height:0}\n'+
 '#lbFeat.grp{--lis:var(--mc);--matter:var(--mm)}\n'+
 '#lbFeat canvas{width:max(4cqw,24px);height:max(4.2cqw,25.2px);display:block;clip-path:none}\n'+
 '#lbFeat b{font:800 clamp(14px,1.55cqw,22px)/1 var(--font-display);letter-spacing:.03em;color:var(--lis)}\n';
const Q=[];let tEl=null,tCv=null,tCx=null,tOn=false;
function tMount(){const st=LB.$('stage');if(tEl&&tEl.isConnected)return;
  if(!document.getElementById('lbFeatCss')){const s=document.createElement('style');s.id='lbFeatCss';s.textContent=CSS;document.head.appendChild(s)}
  const w=document.createElement('div');w.className='lbfeatw'+(st?'':' fix');w.setAttribute('aria-hidden','true');
  w.innerHTML='<div id="lbFeat" class="mbtn"><canvas></canvas><b></b></div>';(st||document.body).appendChild(w);
  tEl=w.firstChild;tCv=tEl.firstChild;tCx=tCv.getContext('2d');tEl.classList.toggle('grp',!st)}
const quiet=()=>{try{return document.hidden||!!(LB.cine&&LB.cine.active&&LB.cine.active())||!!(LB.feats.busy&&LB.feats.busy())||!!document.querySelector('.lbcons,#lbCarte')}catch(e){return false}};
function pump(){if(tOn||!Q.length)return;if(quiet()){setTimeout(pump,NT.wait*1000);return}
  const f=byId(Q.shift());if(!f)return pump();tOn=true;tMount();const s=read();let sp=null;
  tEl.style.setProperty('--mc',LB.cloches.PG[f.grp].lis);tEl.style.setProperty('--mm',NT.matter);tEl.lastChild.textContent=say(titleOf(f,s));
  const t0=performance.now()+NT.delay*1000;let rang=false;
  const step=now=>{const t=(now-t0)/1000,tot=NT.in+NT.hold+NT.out;
    if(t<0){tEl.style.opacity=0;requestAnimationFrame(step);return}
    const a=t<NT.in?t/NT.in:t<NT.in+NT.hold?1:Math.max(0,1-(t-NT.in-NT.hold)/NT.out),e=1-Math.pow(1-Math.min(1,t/NT.in),3);
    tEl.style.opacity=a;tEl.style.setProperty('--fy',((1-e)*NT.rise)+'px');
    if(!rang){rang=true;sound({rate:CLO.rate*NT.snd.rate,vol:CLO.vol*NT.snd.vol})}
    const W=NT.swing,swing=t<W.dur+.05;
    if(swing){const ang=t<W.dur?W.amp*Math.sin(t*W.speed)*Math.pow(1-t/W.dur,2):0,r=tCv.getBoundingClientRect(),d=LB.dpr;
      if(tCv.width!==Math.round(r.width*d)){tCv.width=Math.max(1,Math.round(r.width*d));tCv.height=Math.max(1,Math.round(r.height*d))}
      tCx.setTransform(1,0,0,1,0,0);tCx.clearRect(0,0,tCv.width,tCv.height);const k=tCv.width/NT.bell.w;tCx.setTransform(k,0,0,k,0,0);
      if(!sp||sp.k!==k){sp=LB.cloches.sprite(f,{on:true,k,jet:true});sp.k=k}
      LB.cloches.pose(tCx,sp,NT.bell.x,NT.bell.y,1,ang,-.9*ang)}
    if(t<tot){requestAnimationFrame(step);return}
    tOn=false;tEl.style.opacity=0;tCv.width=tCv.height=1;if(sp)sp.e.width=0;pump()};
  requestAnimationFrame(step)}
/* ---------- conditions : suivi de l'essai en cours (décision docs/decisions/2026-12-14-hauts-faits.md) ----------
   « Sans être touché » ne compte qu'en Normal ou plus (award, won) ; un haut fait se gagne toujours en réessayant : phase() remet les coups à zéro. */
const CHF={1:{end:'1-flame',hard:'1-horns',trial:'1-trialF'},2:{end:'2-tower',hard:'2-jelly',trial:'2-trialW'},3:{end:'3-antlers',hard:'3-roots',trial:'3-trialE'},
  4:{end:'4-hiver',hard:'4-bateau',trial:'4-trialG'},5:{end:'5-poussiere',hard:'5-cendres',trial:'5-trialC'},6:{end:'6-porte',hard:'6-esperance',trial:'6-trialO'},
  7:{end:'7-mot',hard:'7-gateau',trial:'7-trialL'}};   // fin, fin en Difficile, Épreuve
/* victoire de la phase n du chapitre c : [haut fait, genres de coups exclus] ; sans genre : aucun coup reçu de la phase ; avec : aucun de ces genres (coup reçu ou raté déclaré par spoil) */
const PHF={'1:1':[['1-spiked','ball']],'1:2':[['1-wave','wave']],'1:3':[['1-bell'],['1-whip','whip']],
  '2:1':[['2-eye','fooled']],'2:2':[['2-harpoon'],['2-nowet','wave','lame']],'2:3':[['2-beam','beam','lbeam']],
  '3:1':[['3-nine'],['3-vine','liane']],'3:2':[['3-staff'],['3-ball','boule'],['3-nostaff','fouet']],'3:3':[['3-stump'],['3-seed','semis']],
  '4:1':[['4-freres']],'4:2':[['4-repos'],['4-piege','feinte']],'4:3':[['4-libere','souvenir']],
  '5:1':[['5-vieux','s-vague'],['5-baton','baton']],'5:2':[['5-goliath','s-barre'],['5-marche','saut']],
  '6:1':[['6-boomer','s-encensoir']],'6:2':[['6-echec','s-pierres'],['6-silence','bouge']],'6:3':[['6-dragon','mou']],
  '7:2':[['7-premier']]};
/* gagné en se trompant, toute difficulté : chapitre:genre (coup reçu ou raté) */
const RIRE={'1:ball':'1-boulet','1:wave':'1-arch','1:whip':'1-crucible','2:fooled':'2-miroir','3:boule':'3-strike','4:souvenir':'4-oups','5:hold':'5-cendrillon','6:bouge':'6-soleil','6:mou':'6-mou',
  '5:baton':'5-deux','6:s-cle':'6-nu','7:feinte':'7-avril','7:fils':'7-pantin'};
/* les neuf gestes, chacun réussi une fois : « Je connais le kung-fu » */
const GESTES=['k-guard','k-dodge','k-dome','k-return','k-riposte','4-saut','4-bond','5-percer','6-marteler'];
/* regardé à chaque geste réussi, même déjà gagné : qui les avait tous avant l'ajout de cette cloche la gagne au geste suivant */
const gestes=(id,s)=>{if(GESTES.includes(id)&&!s.got['6-kungfu']&&GESTES.every(g=>s.got[g]))LB.feats.unlock('6-kungfu')};
const CNT={streak:50,relit:20,tot:5,cafe:60,fan:10,decu:5};   // série d'affilée, défaites avant la victoire, appuis refusés dans une phase, combat en pause (s) ; les paliers sont dans LB.FEATS (q)
const RUN={help:false,ch:0,ph:0,dk:'normal',trial:false,hits:0,kinds:{},streak:0,runHits:0,denied:0,tot:0,fell3:false};
const helpOn=()=>!!(LB.help&&LB.help.on());
const flag=k=>{const s=read();if(s.n[k]!==1){s.n[k]=1;save(s)}};
const flags=p=>{const n=read().n;return CHAPS().filter(c=>n[p+c]===1).length};
function finish(c){const C=CHF[c],F=LB.feats;if(!C)return;
  const deja=read().n['fin'+c]===1||tiersOf(byId(C.end),read())>0;   // chapitre déjà fini avant celui-ci : « C’est pas de l’acharnement… »
  F.unlock(C.end);flag('fin'+c);if(deja)F.unlock('V-bis');F.unlock('L-spires',flags('fin'));
  if(RUN.dk==='hard'){F.unlock(C.hard);flag('hard'+c);F.unlock('L-glass',flags('hard'))}
  if(RUN.trial){F.unlock(C.trial);flag('trial'+c);F.unlock('L-trials',flags('trial'));
    if(!RUN.runHits)F.unlock('L-cloak');if(!RUN.denied)F.unlock('L-lantern');if(RUN.fell3)F.unlock('V-revenant');RUN.fell3=false}}
/* un compteur vaut t : tous les paliers qu'il a passés sont gagnés, même ceux ajoutés après (une vieille sauvegarde n'en manque aucun) */
const palier=(id,t)=>{const n=byId(id).q.filter(q=>t>=q).length;if(n)LB.feats.unlock(id,n)};
const rire=k=>{const id=RIRE[RUN.ch+':'+k];if(id)LB.feats.unlock(id)};
let cafe=0;
/* Carillon de nuit demande les sept tours : il ne compte (compte, dernière cloche) qu'une fois la septième ouverte */
const carillonDu=()=>tours()>=7;
const tardif=f=>f.id==='V-chimes'||f.id==='V-ici';   // cloches qui attendent la septième tour : hors du compte et de la dernière cloche jusque-là
/* Une cloche pour les gouverner toutes (L-allbells) : tous les autres hauts faits, tous paliers. Se rééteint quand un chapitre en ajoute (grant faux : sans la rallumer) */
function syncAll(grant){const s=read(),f0=byId('L-allbells');if(!f0)return;
  const full=!suite()&&LB.FEATS.every(f=>f.id==='L-allbells'||tardif(f)&&!carillonDu()||!ouvert(f)||tiersOf(f,s)>=nPal(f)),was=litOf(f0,s);
  if(full&&!was){if(grant)LB.feats.unlock('L-allbells')}else if(!full&&was){delete s.got['L-allbells'];save(s)}}
/* ---------- API ---------- */
LB.feats={state(){return read()},
  /* premier déblocage (ou palier suivant d'un cumulatif, tier = paliers atteints) : mémorise, émet FT.ev, sonne la cloche en combat */
  unlock(id,tier){const f=byId(id);if(!f)return false;const s=read(),was=tiersOf(f,s),now=f.tiers?Math.min(f.tiers.length,Math.max(was,tier||1)):1;
    if(now<=was){gestes(id,s);return false}s.got[id]=now;save(s);
    try{window.dispatchEvent(new CustomEvent(FT.ev,{detail:{id}}))}catch(e){}LB.feats.toast(id);gestes(id,s);if(id!=='L-allbells')syncAll(true);return true},
  add(k,n){const s=read();s.n[k]=(+s.n[k]||0)+(n==null?1:n);save(s);return s.n[k]},
  /* geste réussi (LB.hero.stopped) : haut fait de compétence, compteur de coups arrêtés (paliers), série d'affilée (Normal ou plus) ; un reflet laissé passer n'est ni l'un ni l'autre */
  gesture(g){const id=FT.gest[g];if(id)LB.feats.unlock(id);if(g==='still')return;
    palier('L-tally',LB.feats.add('tally',1));
    if(RUN.dk!=='easy'&&++RUN.streak>=CNT.streak)LB.feats.unlock('V-series')},
  phase(chap,n,o){o=o||{};RUN.ch=chap;RUN.help=helpOn();RUN.ph=n;RUN.dk=o.dk||'normal';RUN.trial=!!o.trial;RUN.hits=0;RUN.kinds={};RUN.tot=0;if(n===1){RUN.runHits=0;RUN.denied=0}},
  newRun(){RUN.fell3=false},   // nouvelle partie choisie dans le menu (pas un « Recommencer » d'Épreuve) : « Revenant » repart de zéro
  /* arrêt parfait (appui dans la fenêtre perf du geste) : compteur cumulé (paliers). Compte même si le seuil de rage plafonne les dégâts */
  perfect(){palier('L-perfect',LB.feats.add('perfects',1))},
  crit(){palier('L-crit',LB.feats.add('crits',1))},   // contre critique réussi (2 PV retirés)
  hit(kind){RUN.hits++;RUN.runHits++;RUN.streak=0;if(kind){RUN.kinds[kind]=(RUN.kinds[kind]||0)+1;rire(kind)}},
  spoil(kind){if(kind){RUN.kinds[kind]=(RUN.kinds[kind]||0)+1;rire(kind)}},
  hits(){return RUN.hits},
  /* une fin vue (v), parmi toutes celles du chapitre (fins) : toutes vues, en jouant ou depuis le menu, id se gagne */
  vu(id,v,fins){flag(id+':'+v);const n=read().n;if(fins.every(x=>n[id+':'+x]===1))LB.feats.unlock(id)},
  denied(){if(!RUN.ph)return;if(RUN.trial)RUN.denied++;if(++RUN.tot===CNT.tot)LB.feats.unlock('V-tortue')},   // appui refusé (lanterne rouge), appelé par LB.hero.press
  pause(on){clearTimeout(cafe);cafe=on&&RUN.ph?setTimeout(()=>LB.feats.unlock('V-cafe'),CNT.cafe*1000):0},   // LB.pause ouverte ou fermée : « Pause café »
  /* cour d'entraînement : la petite fille applaudit ('bravo', dix fois), Vharos soupire ('non', cinq fois) ; compteurs cumulés, jamais remis à zéro */
  cour(k){if(k==='bravo'&&LB.feats.add('fan',1)>=CNT.fan)LB.feats.unlock('V-fan');else if(k==='non'&&LB.feats.add('decu',1)>=CNT.decu)LB.feats.unlock('V-etages')},
  carte(n){if(n>=7)LB.feats.unlock('V-ici')},   // carte ouverte une fois la septième tour allumée (bouton du hub ou arrivée)
  award(id){return id&&RUN.dk!=='easy'?LB.feats.unlock(id):false},
  lost(chap,n,o){LB.feats.unlock('k-fall');if(o&&o.bossHp>0&&o.bossHp<=LB.BOSS_RULES.finalHp)LB.feats.unlock('V-presque');   // tombé alors qu'il ne reste qu'un point de vie au boss
   LB.feats.add('def-'+chap+'-'+n,1);if(chap===7&&[1,2,3].every(p=>read().n['def-7-'+p]>0))LB.feats.unlock('7-chutes');   // tombé dans ses trois phases
   RUN.streak=0;if(RUN.trial&&n===3)RUN.fell3=true},
  won(chap,n,o){o=o||{};LB.phases.gagne(RUN.dk,n);   // ouvre la phase suivante
    if(RUN.dk!=='easy')for(const e of PHF[chap+':'+n]||[]){const ks=e.slice(1);if(ks.length?ks.every(k=>!RUN.kinds[k]):!RUN.hits)LB.feats.unlock(e[0])}
    if(chap===1&&n<=3&&!RUN.help&&!helpOn()){flag('nohelp'+n);const f=read().n;if(f.nohelp1===1&&f.nohelp2===1&&f.nohelp3===1)LB.feats.unlock('1-grown')}   // sans aide, tous modes ; une phase gagnée reste acquise
    if(o.hp===1)LB.feats.unlock('V-thread');
    if((+read().n['def-'+chap+'-'+n]||0)>=CNT.relit)LB.feats.unlock('L-relit');
    if(o.final)finish(chap)},
  /* intro ou outro vu jusqu'au bout (LB.cine, sans Passer) : kind 'intro' ou 'outro', chapitre = LB.id */
  tale(kind){const c=+(/\d+/.exec(LB.id)||[0])[0];if(!CHAPS().includes(c))return;flag('tale'+c+kind);const n=read().n;
    if(CHAPS().every(x=>n['tale'+x+'intro']===1&&n['tale'+x+'outro']===1))LB.feats.unlock('V-tale')},
  /* « Réinitialiser les hauts faits » (réglages du hub) : efface cloches et compteurs ; la progression du jeu reste */
  reset(){save({got:{},n:{}});RUN.streak=0;try{window.dispatchEvent(new CustomEvent(FT.ev,{detail:{reset:true}}))}catch(e){}},
  sync(){syncAll(false)},
  toast(id){Q.push(id);pump()},
  busy:null,annonce:()=>tOn||!!Q.length,   /* annonce : une cloche s'affiche ou attend */
  /* page des hauts faits (hub) */
  /* appelé par le hub : la dernière cloche s'y rallume s'il ne manque plus rien */
  tours(n,reste){if(n>0){LB.store.set(LB.key('feats-tours'),String(n));LB.store.set(LB.key('feats-suite'),reste?'1':'0');syncAll(true)}return tours()},
  liste:()=>LB.FEATS.filter(ouvert),rang:f=>Math.min(nPal(f),tiersOf(f,read())),paliers:nPal,lit:f=>litOf(f,read()),
  titre(f){const s=read();return f.s&&!litOf(f,s)?LB._('Locked','À débloquer'):say(titleOf(f,s))},
  avance(f){return PAR_CHAP.includes(f.u)?flags(f.u):+read().n[f.u]||0},
  compte(){const s=read(),L=LB.FEATS.filter(f=>ouvert(f)&&(!tardif(f)||carillonDu()||litOf(f,s)));return{got:L.filter(f=>litOf(f,s)).length,all:L.length}},
  sonne(on){sound(on?CLO:{rate:CLO.rate*CLO.off.rate,vol:CLO.vol*CLO.off.vol})}};
if(LB.help)for(const k of['set','enable'])if(LB.help[k]){const f=LB.help[k];LB.help[k]=function(){const r=f.apply(this,arguments);if(helpOn())RUN.help=true;return r}}   // aide allumée en plein essai : l'essai ne compte pas pour « Je suis un grand garçon »
LB.feats.sync();   // une cloche « Toutes les cloches » rallumée avant l'ajout d'un chapitre se rééteint dès le chargement
}
