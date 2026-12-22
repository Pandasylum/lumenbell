/* ---------- Hauts faits (« Feats ») : commun à la série (décision docs/decisions/2026-12-14-hauts-faits.md) ----------
   Planche validée par Kevin le 14 déc. 2026 (planches/missions.html) : données, textes FR+EN, dessin des cloches, carillon, cloche en combat.
   LB.FEATS : un haut fait par entrée (id = groupe-glyphe ; grp : k compétences, 1 à 3 chapitres, L longue haleine, V veillées ; g : gravure ;
   t : titre, ou tiers : un titre par palier d'un cumulatif (une cloche, un succès Steam par palier) ; h : indice). Condition en commentaire.
   État (clé commune lb-feats, LB.store) : {got:{id:paliers atteints (1 pour un simple)}, n:{compteur:valeur}}. Jamais effacé par le jeu.
   API : LB.feats.unlock(id) (renvoie vrai au premier déblocage, puis la cloche en combat), LB.feats.add(compteur,n), LB.feats.state(),
   LB.feats.gesture(geste) (appelé par LB.hero.stopped et le « reflet laissé passer » du Chapitre II), LB.feats.toast(id),
   LB.feats.busy (fonction du chapitre : vrai pendant ses cinématiques de combat ; la cloche attend), LB.feats.hall(canvas, info) (carillon du hub).
   Conditions (lot 2) : suivi de l'essai en cours en mémoire de la page (rien d'écrit avant un déblocage ou un compteur). Le chapitre annonce :
   phase(chap,n,{dk,trial}) à chaque départ d'essai d'une phase (dk easy/normal/hard ; n = rang de la phase dans le chapitre) ; hit(genre) à chaque coup reçu ;
   spoil(genre) pour un raté qui n'est pas un coup (reflet esquivé) ; award(id) quand il a jugé lui-même une condition propre (sort ou rage traversé sans coup) ;
   lost(chap,n) à une défaite ; won(chap,n,{hp,final}) à la victoire d'une phase (final : dernière phase du chapitre) ; hits() = coups reçus depuis phase().
   Tables : PHF (phases et genres de coups exclus), CHF (fin, Difficile, Épreuve par chapitre) ; un chapitre de plus = une entrée dans CHAPS, CHF, PHF.
   Rendu dans la DA du C1 : aplats mats (base, assise claire, ombre, lèvre), liseré clair côté lumière, touches de pinceau clippées dans la forme,
   aucune lueur. Seule chaleur : le bronze des cloches rallumées. Rien ne tourne au repos. */
LB.FEATS=[
 {id:"k-guard",grp:"k",g:"guard",t:{en:"First Guard",fr:"Première garde"},h:{en:"The blow came. The lantern did not let it through.",fr:"Le coup est venu. La lanterne ne l’a pas laissé passer."}},   // Bloquer un coup.
 {id:"k-dodge",grp:"k",g:"dodge",t:{en:"Sidestep",fr:"Pas de côté"},h:{en:"Some blows are not taken. They are let past.",fr:"Certains coups ne se prennent pas : ils se laissent passer à côté."}},   // Esquiver un coup.
 {id:"k-dome",grp:"k",g:"dome",t:{en:"You Shall Not Pass!",fr:"Ça ne passera pas !"},h:{en:"Keep the light raised, as long as it takes.",fr:"Garder la lumière levée, aussi longtemps qu’il le faut."}},   // Tenir le dôme jusqu’au bout.
 {id:"k-return",grp:"k",g:"return",t:{en:"Return to Sender",fr:"Retour à l’envoyeur"},h:{en:"What you hold close is bound to go back.",fr:"Ce qu’on garde contre soi finit par repartir."}},   // Relâcher un sort tenu.
 {id:"k-mirror",grp:"k",g:"mirror",t:{en:"Not Even Worth Dodging",fr:"Ça ne vaut même pas la peine de l’esquiver"},h:{en:"Not everything that strikes can hurt.",fr:"Tout ce qui frappe ne blesse pas."}},   // Laisser passer un reflet sans esquiver.
 {id:"k-riposte",grp:"k",g:"riposte",t:{en:"My Turn",fr:"À mon tour"},h:{en:"After a flawless series, the light answers on its own.",fr:"Après une série sans faute, la lumière répond d’elle-même."}},   // Première riposte.
 {id:"k-fall",grp:"k",g:"fall",t:{en:"Even Watchers Fall",fr:"Même les Veilleurs tombent"},h:{en:"A lantern goes out. It lights again.",fr:"Une lanterne s’éteint. Elle se rallume."}},   // Première défaite.
 {id:"1-flame",grp:1,g:"flame",t:{en:"The Beacon Relit",fr:"Le fanal rallumé"},h:{en:"Up there, a light waits for its flame.",fr:"Là-haut, une lumière attend qu’on lui rende sa flamme."}},   // Finir le Chapitre I.
 {id:"1-arch",grp:1,g:"arch",t:{en:"Not a Scratch",fr:"Pas une égratignure"},h:{en:"The bridge keeps no trace of your passing.",fr:"Le pont ne garde aucune trace de ton passage."}},   // Phase I (le pont) sans être touché, Normal ou plus.
 {id:"1-crucible",grp:1,g:"crucible",t:{en:"Not Even Singed",fr:"Pas même roussi"},h:{en:"The Foundry burns everything, except what never lingers.",fr:"La Fonderie brûle tout, sauf ce qui ne s’y attarde pas."}},   // Phase II (la Fonderie) sans être touché, Normal ou plus.
 {id:"1-bell",grp:1,g:"bell",t:{en:"The Bell Never Shook",fr:"La cloche n’a pas tremblé"},h:{en:"At the top of the Bell Tower, not once did the guard give way.",fr:"Au sommet du Clocher, pas une fois la garde n’a cédé."}},   // Phase III (le Clocher) sans être touché, Normal ou plus.
 {id:"1-flames",grp:1,g:"flames",t:{en:"Heart of the Blaze",fr:"Au cœur de l’Embrasement"},h:{en:"When everything catches fire, one path stays free of embers.",fr:"Quand tout s’embrase, il reste un chemin sans braise."}},   // Traverser l’Embrasement sans être touché, Normal ou plus.
 {id:"1-chain",grp:1,g:"chain",t:{en:"Out of Reach",fr:"Hors de portée"},h:{en:"The chains dance. They never found you.",fr:"Les chaînes dansent. Elles ne t’ont jamais trouvé."}},   // Traverser la Danse des chaînes (Difficile) sans être touché.
 {id:"1-spiked",grp:1,g:"spiked",t:{en:"Hands Off the Ball",fr:"Touche pas à ma boule"},h:{en:"The chain swings wide. The ball never finds you.",fr:"La chaîne fouette large. La boule ne te trouve jamais."}},   // Phase I sans un seul coup de boule à chaîne reçu, Normal ou plus.
 {id:"1-horns",grp:1,g:"horns",t:{en:"The Colossus Kneels",fr:"Le Colosse à genoux"},h:{en:"No mercy, and still he knelt.",fr:"Sans pitié, et pourtant il a plié."}},   // Finir le Chapitre I en Difficile.
 {id:"1-trialF",grp:1,g:"trialF",t:{en:"Tried by Fire",fr:"Passé par le feu"},h:{en:"Three fights in one breath, and the ember was not enough.",fr:"Trois combats d’un seul souffle, et la braise n’a pas suffi."}},   // Réussir l’Épreuve du feu.
 {id:"1-grown",grp:1,g:"grown",t:{en:"Big Boy Now",fr:"Je suis un grand garçon"},h:{en:"The bridge, the Foundry, the Bell Tower: no track to guide you.",fr:"Le pont, la Fonderie, le Clocher : sans frise pour te guider."}},   // Gagner chacune des 3 phases du Chapitre I sans aide visuelle pendant l’essai, dans l’ordre et le mode qu’on veut (chaque phase acquise reste acquise).
 {id:"1-wave",grp:1,g:"wave",t:{en:"Make No Waves",fr:"Pas de vague"},h:{en:"The Foundry overflows. Not onto you.",fr:"La Fonderie déborde. Pas sur toi."}},   // Phase II (la Fonderie) sans une seule vague reçue, Normal ou plus.
 {id:"1-whip",grp:1,g:"whip",t:{en:"The Whip Cracks on Nothing",fr:"Le fouet claque dans le vide"},h:{en:"It struck everywhere but where you stood.",fr:"Il a frappé partout, sauf là où tu étais."}},   // Phase III (le Clocher) sans un coup de fouet reçu, Normal ou plus.
 {id:"2-tower",grp:2,g:"tower",t:{en:"Last Tide",fr:"La dernière marée"},h:{en:"Beneath the reefs, a drowned light waits for its last tide.",fr:"Sous les récifs, une lumière noyée attend sa dernière marée."}},   // Finir le Chapitre II.
 {id:"2-eye",grp:2,g:"eye",t:{en:"Not Fooled",fr:"Pas dupe"},h:{en:"In the Mirror Hall, not one reflection made you move.",fr:"Dans la salle des reflets, aucun ne t’a fait bouger."}},   // Phase I sans mordre à un seul reflet, Normal ou plus.
 {id:"2-harpoon",grp:2,g:"harpoon",t:{en:"Not a Speck of Rust",fr:"Pas une tache de rouille"},h:{en:"In the Hold, the Elder left nothing on your cloak.",fr:"Dans la cale, l’Ancien n’a rien laissé sur ta cape."}},   // Phase II (l’Ancien de Rouille) sans être touché, Normal ou plus.
 {id:"2-head",grp:2,g:"head",t:{en:"Head Above Water",fr:"La tête hors de l’eau"},h:{en:"The Lighthouse rises. You stay dry.",fr:"Le Phare se dresse. Toi, tu restes au sec."}},   // Phase III, forme I, sans être touché, Normal ou plus.
 {id:"2-lowtide",grp:2,g:"lowtide",t:{en:"Low Tide",fr:"Marée basse"},h:{en:"The tide rises, and never reaches you.",fr:"La marée monte, et ne t’atteint pas."}},   // Traverser la Marée montante sans être touché, Normal ou plus.
 {id:"2-bells3",grp:2,g:"bells3",t:{en:"After the Storm",fr:"Après la tempête"},h:{en:"When every bell rings at once, one lantern is enough.",fr:"Quand toutes les cloches sonnent à la fois, une seule lanterne suffit."}},   // Traverser la Tempête de cloches sans être touché, Normal ou plus.
 {id:"2-nowet",grp:2,g:"nowet",t:{en:"Not Even Wet",fr:"Même pas mouillé"},h:{en:"In the Hold, the water rises twice. You stay dry.",fr:"Dans la cale, l’eau se lève deux fois. Tu restes au sec."}},   // Phase II (la cale) sans une seule vague reçue (lame de fond, double vague), Normal ou plus.
 {id:"2-jelly",grp:2,g:"jelly",t:{en:"Rock Bottom",fr:"Toucher le fond"},h:{en:"No mercy, all the way down.",fr:"Sans pitié, jusqu’au fond."}},   // Finir le Chapitre II en Difficile.
 {id:"2-trialW",grp:2,g:"trialW",t:{en:"Tried by Water",fr:"Passé par l’eau"},h:{en:"Three fights in one breath, and the tide was not enough.",fr:"Trois combats d’un seul souffle, et la marée n’a pas suffi."}},   // Réussir l’Épreuve de l’eau.
 {id:"2-beam",grp:2,g:"beam",t:{en:"Out of the Beam",fr:"Hors du faisceau"},h:{en:"The Lighthouse searches. It never finds you.",fr:"Le Phare cherche. Il ne te trouve pas."}},   // Phase III (le Phare) sans un faisceau reçu, Normal ou plus.
 {id:"3-antlers",grp:3,g:"antlers",t:{en:"The Wood Falls Silent",fr:"Le bois se tait"},h:{en:"At the heart of the wood, something still bears antlers.",fr:"Au cœur du bois, quelque chose porte encore des bois."}},   // Finir le Chapitre III.
 {id:"3-nine",grp:3,g:"nine",t:{en:"Nine Shadows",fr:"Neuf ombres"},h:{en:"Three, then six, then nine. And not one shadow on your cloak.",fr:"Trois, puis six, puis neuf. Et pas une ombre sur ta cape."}},   // Phase I (les égarés) sans être touché, Normal ou plus.
 {id:"3-staff",grp:3,g:"staff",t:{en:"Pruned",fr:"Élagué"},h:{en:"The chief raised his staff. It struck nothing.",fr:"Le chef a levé son bâton. Il n’a rien touché."}},   // Phase II (le chef) sans être touché, Normal ou plus.
 {id:"3-ball",grp:3,g:"ball",t:{en:"No Strike",fr:"Pas de strike"},h:{en:"It rolls, it vanishes, it comes back. Never onto you.",fr:"Elle roule, elle disparaît, elle revient. Jamais sur toi."}},   // Aucune Boule reçue sur toute la phase II, Normal ou plus.
 {id:"3-spiral",grp:3,g:"spiral",t:{en:"Eye of the Storm",fr:"L’œil du cyclone"},h:{en:"At the centre of what spins, all is still.",fr:"Au centre de ce qui tourne, tout est calme."}},   // Traverser le vortex sans être touché, Normal ou plus.
 {id:"3-stump",grp:3,g:"stump",t:{en:"Deadwood",fr:"Bois mort"},h:{en:"The stump, then the stag. Neither reached you.",fr:"La souche, puis le cerf. Ni l’un ni l’autre ne t’a atteint."}},   // Phase III (souche puis cerf) sans être touché, Normal ou plus.
 {id:"3-nostaff",grp:3,g:"nostaff",t:{en:"No Arms, No Candy",fr:"Pas de bras, pas de chocolat"},h:{en:"The whip cracks so often, and never once on you.",fr:"Le fouet claque tant de fois, et jamais sur toi."}},   // Phase II sans un seul coup de Fouet reçu, Normal ou plus.
 {id:"3-roots",grp:3,g:"roots",t:{en:"Uprooted",fr:"Déraciné"},h:{en:"No mercy, down to the root.",fr:"Sans pitié, jusqu’à la racine."}},   // Finir le Chapitre III en Difficile.
 {id:"3-trialE",grp:3,g:"trialE",t:{en:"Tried by Earth",fr:"Passé par la terre"},h:{en:"Three fights in one breath, and the earth was not enough.",fr:"Trois combats d’un seul souffle, et la terre n’a pas suffi."}},   // Réussir l’Épreuve de la terre.
 {id:"3-vine",grp:3,g:"vine",t:{en:"Let Go of the Vines",fr:"Lâche-moi les lianes"},h:{en:"The vines reach for an ankle. Never yours.",fr:"Les lianes cherchent une cheville. Pas la tienne."}},   // Phase I (les égarés) sans une liane reçue, Normal ou plus.
 {id:"3-seed",grp:3,g:"seed",t:{en:"Nothing Took Root",fr:"Rien n’a germé"},h:{en:"Seeds fall. None take hold of you.",fr:"Les graines tombent. Aucune ne prend sur toi."}},   // Phase III (la souche, puis le cerf) sans un semis reçu, Normal ou plus.
 {id:"L-spires",grp:"L",g:"spires",tiers:[{en:"One Spire",fr:"Une flèche"},{en:"Two Spires",fr:"Deux flèches"},{en:"Three Spires",fr:"Trois flèches"}],h:{en:"One by one, the spires light again.",fr:"Une à une, les flèches se rallument."}},   // Chapitres finis, dans n’importe quel ordre ; un palier de plus par nouveau chapitre.
 {id:"L-tally",grp:"L",g:"tally",tiers:[{en:"A Hundred Blows",fr:"Cent coups"},{en:"Five Hundred Blows",fr:"Cinq cents coups"},{en:"A Thousand Blows",fr:"Mille coups"},{en:"Twenty-Five Hundred Blows",fr:"Deux mille cinq cents coups"}],h:{en:"Every blow stopped leaves a mark on the lantern.",fr:"Chaque coup arrêté laisse une trace sur la lanterne."}},   // Coups bloqués ou esquivés, au total : 100, 500, 1 000, 2 500.
 {id:"L-glass",grp:"L",g:"glass",tiers:[{en:"No Mercy",fr:"Sans pitié"},{en:"Still No Mercy",fr:"Toujours sans pitié"},{en:"Never Any Mercy",fr:"Jamais de pitié"}],h:{en:"The same fight, without one more second to breathe.",fr:"Le même combat, sans une seconde de plus pour respirer."}},   // Chapitres finis en Difficile : 1, 2, 3 ; un palier de plus par nouveau chapitre.
 {id:"L-trials",grp:"L",g:"trials",tiers:[{en:"One Trial",fr:"Une épreuve"},{en:"Two Trials",fr:"Deux épreuves"},{en:"Three Trials",fr:"Trois épreuves"}],h:{en:"In one breath, with no going back.",fr:"D’un seul souffle, sans retour en arrière."}},   // Épreuves réussies : 1, 2, 3 ; un palier de plus par nouveau chapitre.
 {id:"L-perfect",grp:"L",g:"perfect",tiers:[{en:"On the Beat",fr:"Pile au temps"},{en:"Split Second",fr:"À la seconde près"},{en:"Clockwork",fr:"Comme une horloge"},{en:"Time Stands Still",fr:"Le temps suspendu"}],h:{en:"Stop the blow at the last breath.",fr:"Arrête le coup au dernier souffle."}},   // Parfaits (arrêt dans la fenêtre parfaite du geste), au total : 25, 100, 250, 500.
 {id:"L-cloak",grp:"L",g:"cloak",t:{en:"Unscathed",fr:"Sans une égratignure"},h:{en:"A whole Trial, and the cloak untouched.",fr:"Toute une Épreuve, et la cape intacte."}},   // Réussir une Épreuve sans être touché (une mort ramène à la phase I).
 {id:"L-lantern",grp:"L",g:"lantern",t:{en:"The Lantern Never Wavers",fr:"La lanterne ne vacille pas"},h:{en:"A whole Trial, and not once did the lantern turn red.",fr:"Toute une Épreuve, et pas une fois la lanterne n’a rougi."}},   // Réussir une Épreuve sans un seul appui refusé.
 {id:"L-relit",grp:"L",g:"relit",t:{en:"The Lantern Always Relights",fr:"La lanterne se rallume toujours"},h:{en:"Out twenty times before the same foe. And the twenty-first…",fr:"Vingt fois éteinte devant le même. Et la vingt et unième…"}},   // Battre un boss après au moins 20 défaites contre lui, au total (défaites jamais remises à zéro).
 {id:"V-thread",grp:"V",g:"thread",t:{en:"By a Thread",fr:"À un souffle"},h:{en:"One life left, and it was enough.",fr:"Il ne restait qu’une vie, et elle a suffi."}},   // Gagner une phase avec une seule vie, toute difficulté.
 {id:"V-series",grp:"V",g:"series",t:{en:"Unbroken",fr:"Longue série"},h:{en:"Fifty blows in a row, and the lantern never moved.",fr:"Cinquante coups d’affilée, et la lanterne n’a pas bougé."}},   // 50 coups arrêtés d’affilée, Normal ou plus ; la série continue d’une phase à l’autre et ne repart à zéro que sur un coup reçu.
 {id:"V-revenant",grp:"V",g:"revenant",t:{en:"Revenant",fr:"Revenant"},h:{en:"Fallen at the very top. Back on your feet, all the way.",fr:"Tombé tout en haut. Relevé jusqu’au bout."}},   // Dans une même Épreuve : tomber en phase III, repartir de la phase I, puis la réussir.
 {id:"V-vigil",grp:"V",g:"vigil",t:{en:"Vigil",fr:"Veille"},h:{en:"Sometimes a Watcher simply watches.",fr:"Parfois, un Veilleur se contente de veiller."}},   // Laisser le hub trois minutes sans rien toucher.
 {id:"V-chimes",grp:"V",g:"chimes",t:{en:"Night Chimes",fr:"Carillon de nuit"},h:{en:"Every spire has a voice. Listen to them all.",fr:"Chaque flèche a sa voix. Écoute-les toutes."}},   // Plus tard : faire sonner les six tours du hub, une fois les six chapitres sortis. D’ici là, cloche éteinte, hors de Toutes les cloches et pas encore publié sur Steam.
 {id:"V-tale",grp:"V",g:"tale",t:{en:"The Whole Tale",fr:"Toute l’histoire"},h:{en:"Some stories are best heard to the end.",fr:"Certaines histoires s’écoutent jusqu’au bout."}},   // Voir l’intro et l’outro de chaque chapitre sans les passer (rejouables depuis le menu du chapitre).
 {id:"L-crit",grp:"L",g:"crit",tiers:[{en:"Double Strike",fr:"Coup double"},{en:"Double Helping",fr:"Double ration"},{en:"Double or Nothing",fr:"Quitte ou double"}],h:{en:"A whole series on the beat, and the answer strikes twice.",fr:"Toute une série pile, et la réponse frappe deux fois."}},   // Contres critiques (toute la série en parfaits), au total : 1, 10, 50.
 {id:"L-allbells",grp:"L",g:"allbells",t:{en:"Every Bell",fr:"Toutes les cloches"},h:{en:"The whole carillon rings.",fr:"Le carillon entier sonne."}}    // Tous les autres hauts faits sortis. Un nouveau chapitre en ajoute : la cloche se rééteint jusqu’à ce qu’ils soient faits. Sur Steam : un palier de plus par chapitre (le succès déjà gagné reste).
];
{
const MT={   // carillon du hub (unités logiques du canvas) : une poutre par groupe, 8 cloches au plus ; swing balancement (s, rad, rad/s) ; snd cloche (vitesse, niveau)
  W:508,row:100,top:24,posts:[16,492],x0:46,dx:52,hang:9,bell:.92,hit:{dx:25,dy:66},
  swing:{dur:1.8,amp:.32,speed:9},snd:{rate:1.7,vol:.45,off:{rate:.7,vol:.35}}};
const NT={in:.3,hold:3.6,out:.55,rise:10,delay:.4,wait:.5,swing:{dur:1.8,amp:.38,speed:10},snd:{rate:1.15,vol:.8},   // cloche en combat (s, px) ; wait : nouvel essai pendant une cinématique (s)
  bell:{w:60,x:30,y:3,s:.86}};   // mini-cloche : largeur du repère, point d'attache, échelle
const FT={ring:{len:1.4,fade:.3},snd:['haut-fait','cloche'],ev:'lb-feat',gest:{block:'k-guard',dodge:'k-dodge',hold:'k-dome',release:'k-return',still:'k-mirror'}};   // ring : un seul coup court par balancement (s avant l'extinction, constante du fondu) ; sons essayés dans l'ordre ; événement émis au déblocage ; geste -> haut fait
const CH={   // teintes : gravure allumée (= --lis du chapitre), repère de poutre
  k:{lis:LB.BRAND.lantern,mark:'lantern',name:{en:'Skills',fr:'Compétences'},matter:'#2a3150'},
  1:{lis:'#f3b072',num:'I',name:{en:'Chapter I · Ember Bridge',fr:'Chapitre I · Ember Bridge'},matter:'#34233c'},
  2:{lis:'#a6e3cc',num:'II',name:{en:'Chapter II · Silent Bells',fr:'Chapitre II · Silent Bells'},matter:'#1c2f33'},
  3:{lis:'#cfe7a8',num:'III',name:{en:'Chapter III · Hollow Roots',fr:'Chapitre III · Hollow Roots'},matter:'#1d2a1c'},
  L:{lis:'#c9d4f0',mark:'spires',name:{en:'The long road',fr:'Longue haleine'},matter:'#2a3150'},
  V:{lis:'#d9c7a6',mark:'vigil',name:{en:'Vigils',fr:'Veillées'},matter:'#2a3150'}};
const GROUPS=['k',1,2,3,'L','V'];
const ROWS=[];GROUPS.forEach(g=>{const it=LB.FEATS.map((f,i)=>i).filter(i=>LB.FEATS[i].grp===g);for(let i=0;i<it.length;i+=9)ROWS.push({g,it:it.slice(i,i+9),first:i===0})});   // une poutre porte 9 cloches au plus : un groupe plus long continue sur une poutre de plus (repère sur la première)
const byId=id=>LB.FEATS.find(f=>f.id===id)||null;
const rnd=seed=>()=>{seed=(seed*16807)%2147483647;return(seed-1)/2147483646};
const brush=(c,path,box,n,col,seed,ang,len,w)=>{const r=rnd(seed);c.save();c.clip(path);c.lineCap='round';
  for(let i=0;i<n;i++){const x=box[0]+r()*box[2],y=box[1]+r()*box[3],l=len*(.4+r()),a=ang+(r()-.5)*.5;c.strokeStyle=col;c.globalAlpha=.25+r()*.75;c.lineWidth=w*(.4+r());
   c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+Math.cos(a)*l*.5+(r()-.5)*3,y+Math.sin(a)*l*.5,x+Math.cos(a)*l,y+Math.sin(a)*l);c.stroke()}c.restore()};
const BRONZE={base:'#87643f',lite:'#a77d4c',shade:'#5b4231',lip:'#6c5036',lipTop:'rgba(255,214,160,.35)',lis:'rgba(255,206,150,.55)',
  tA:'rgba(58,38,24,.38)',tB:'rgba(255,222,176,.16)',cut:'#2f2118',clap:'#3a2a1e'};
const IRON={base:'#363d56',lite:'#454d6a',shade:'#252a3d',lip:'#2d3349',lipTop:'rgba(201,212,240,.14)',lis:'rgba(201,212,240,.26)',
  tA:'rgba(14,17,32,.4)',tB:'rgba(201,212,240,.07)',cut:'#181c2b',clap:null};
function bellPath(){const p=new Path2D();
  p.moveTo(-10,16);p.bezierCurveTo(-10.5,10.5,10.5,10.5,10,16);
  p.bezierCurveTo(12,30,15,44,21,51);p.quadraticCurveTo(26,55,26.5,58);p.quadraticCurveTo(0,62.5,-26.5,58);p.quadraticCurveTo(-26,55,-21,51);
  p.bezierCurveTo(-15,44,-12,30,-10,16);p.closePath();return p}
const BELL=bellPath();
function glyph(c,g){c.beginPath();
  const fl=(x,y,s)=>{c.moveTo(x,y-9*s);c.bezierCurveTo(x+6*s,y-3*s,x+6.5*s,y+3*s,x+2.5*s,y+7*s);c.quadraticCurveTo(x,y+8.5*s,x-2.5*s,y+7*s);c.bezierCurveTo(x-6.5*s,y+3*s,x-4*s,y-2*s,x,y-9*s)},
    ring=r=>{c.moveTo(r,34);c.arc(0,34,r,0,6.283)},
    wv=(y,a)=>{c.moveTo(-a,y);c.quadraticCurveTo(-a/2,y-5,0,y);c.quadraticCurveTo(a/2,y+5,a,y)},
    leaf=(x,y,s)=>{c.moveTo(x,y-7*s);c.quadraticCurveTo(x+6*s,y,x,y+7*s);c.quadraticCurveTo(x-6*s,y,x,y-7*s);c.moveTo(x,y-5*s);c.lineTo(x,y+7*s)},
    bl=(x,y,s)=>{c.moveTo(x-2.5*s,y-4*s);c.quadraticCurveTo(x,y-7*s,x+2.5*s,y-4*s);c.lineTo(x+4.5*s,y+3*s);c.lineTo(x-4.5*s,y+3*s);c.closePath()},
    lan=(fx)=>{c.moveTo(-3,24);c.lineTo(3,24);c.moveTo(-5.5,28);c.lineTo(5.5,28);c.lineTo(4.5,41);c.lineTo(-4.5,41);c.closePath();c.moveTo(0,21);c.lineTo(0,24);if(fx)fl(0,35,.42)};
  switch(g){
   case'guard':c.moveTo(-2,24);c.lineTo(-2,44);c.moveTo(4,25);c.quadraticCurveTo(10,34,4,43);break;
   case'dodge':c.moveTo(-9,40);c.quadraticCurveTo(-8,26,6,27);c.moveTo(2,23.5);c.lineTo(6.5,27);c.lineTo(2.5,31);break;
   case'dome':c.moveTo(-11,41);c.lineTo(11,41);c.moveTo(-9,41);c.arc(0,41,9,Math.PI,0);break;
   case'return':c.moveTo(9,40);c.lineTo(-3,40);c.quadraticCurveTo(-10,40,-10,33);c.quadraticCurveTo(-10,26,-2,26);c.lineTo(7,26);c.moveTo(3,22.5);c.lineTo(7,26);c.lineTo(3,29.5);break;
   case'mirror':c.ellipse(0,34,6.5,9.5,0,0,6.283);c.moveTo(0,25);c.lineTo(0,43);break;
   case'riposte':for(let i=0;i<8;i++){const a=i*.785;c.moveTo(Math.cos(a)*3.5,34+Math.sin(a)*3.5);c.lineTo(Math.cos(a)*(i%2?7:10),34+Math.sin(a)*(i%2?7:10))}break;
   case'fall':c.save();c.translate(0,34);c.rotate(.5);c.translate(0,-34);lan(false);c.restore();c.moveTo(-11,44);c.lineTo(11,44);break;
   case'perfect':ring(10);c.moveTo(3,34);c.arc(0,34,3,0,6.283);c.moveTo(0,20.5);c.lineTo(0,24);break;
   case'flame':fl(0,34,1.1);break;
   case'wave':c.moveTo(-11,43);c.quadraticCurveTo(-9,28,1,27);c.quadraticCurveTo(10,27,10,35);c.quadraticCurveTo(6,32,3,35);c.moveTo(-11,43);c.lineTo(11,43);break;
   case'whip':c.moveTo(-10,43);c.quadraticCurveTo(-9,25,3,29);c.quadraticCurveTo(10,32,5,38);c.moveTo(8,26);c.lineTo(12,23);c.moveTo(10,31);c.lineTo(14,31);break;
   case'beam':c.moveTo(-10,34);c.lineTo(11,25);c.moveTo(-10,34);c.lineTo(11,34);c.moveTo(-10,34);c.lineTo(11,43);c.moveTo(-6,34);c.arc(-8,34,2,0,6.283);break;
   case'vine':c.moveTo(0,21);c.bezierCurveTo(-10,27,10,35,0,42);c.quadraticCurveTo(-3,45,-4,48);leaf(7,28,.6);leaf(-7,36,.6);break;
   case'seed':c.moveTo(-9,44);c.lineTo(9,44);c.moveTo(-5,44);c.quadraticCurveTo(0,38,5,44);c.moveTo(0,40);c.lineTo(0,32);c.moveTo(0,32);c.quadraticCurveTo(-8,31,-9,23);c.quadraticCurveTo(-1,24,0,32);c.moveTo(0,32);c.quadraticCurveTo(8,31,9,23);c.quadraticCurveTo(1,24,0,32);break;
   case'crit':c.moveTo(-9,44);c.lineTo(-1,24);c.moveTo(1,44);c.lineTo(9,24);c.moveTo(-4,24);c.lineTo(-1,24);c.lineTo(-2,27);c.moveTo(6,24);c.lineTo(9,24);c.lineTo(8,27);break;
   case'grown':c.moveTo(-11,44);c.lineTo(11,44);c.moveTo(3,44);c.lineTo(0,41);c.lineTo(-3,44);c.lineTo(0,47);c.closePath();lan(false);break;
   case'arch':c.moveTo(-11,28);c.lineTo(11,28);c.moveTo(-9,42);c.lineTo(-9,33);c.quadraticCurveTo(0,24,9,33);c.lineTo(9,42);break;
   case'crucible':c.moveTo(-8,28);c.lineTo(8,28);c.lineTo(6,40);c.quadraticCurveTo(0,44,-6,40);c.closePath();c.moveTo(8,28);c.lineTo(11,26);fl(0,24.5,.3);break;
   case'bell':bl(0,35,1.6);c.moveTo(1.6,42.5);c.arc(0,42.5,1.6,0,6.283);break;
   case'flames':fl(-7.5,36,.55);fl(0,32,.7);fl(7.5,36,.55);break;
   case'chain':c.ellipse(-4,31,4.5,3,-.6,0,6.283);c.moveTo(8.5,37);c.ellipse(4,37,4.5,3,-.6,0,6.283);break;
   case'horns':c.moveTo(-3,36);c.quadraticCurveTo(-11,33,-9,23);c.moveTo(3,36);c.quadraticCurveTo(11,33,9,23);c.moveTo(-3,36);c.quadraticCurveTo(0,44,3,36);break;
   case'trialF':ring(11);fl(0,35,.65);break;
   case'trialW':ring(11);wv(31,6.5);wv(37.5,6.5);break;
   case'trialE':ring(11);leaf(0,34,.95);break;
   case'tower':c.moveTo(-4.5,43);c.lineTo(-2.6,29);c.lineTo(2.6,29);c.lineTo(4.5,43);c.closePath();c.moveTo(-3.5,29);c.lineTo(0,23.5);c.lineTo(3.5,29);c.moveTo(-10,27);c.lineTo(-6,28);c.moveTo(10,27);c.lineTo(6,28);break;
   case'eye':c.moveTo(-11,34);c.quadraticCurveTo(0,24,11,34);c.quadraticCurveTo(0,44,-11,34);c.moveTo(3,34);c.arc(0,34,3,0,6.283);break;
   case'harpoon':c.moveTo(-8,42);c.lineTo(7,25);c.moveTo(1,25);c.lineTo(7,25);c.lineTo(7,31);c.moveTo(-3,36);c.lineTo(-6,33);break;
   case'head':c.moveTo(3,29);c.arc(0,29,3,0,6.283);wv(38,10);break;
   case'lowtide':wv(40,10);c.moveTo(0,24);c.lineTo(0,34);c.moveTo(-3.5,30.5);c.lineTo(0,34);c.lineTo(3.5,30.5);break;
   case'bells3':bl(-7,31,.75);bl(7,31,.75);bl(0,40,.75);break;
   case'jelly':c.moveTo(-8,32);c.quadraticCurveTo(0,20,8,32);c.closePath();for(const x of[-5,0,5]){c.moveTo(x,33);c.quadraticCurveTo(x+2,38,x,43)}break;
   case'antlers':c.moveTo(0,44);c.lineTo(0,37);for(const k of[-1,1]){c.moveTo(0,37);c.quadraticCurveTo(k*7,34,k*8,24);c.moveTo(k*4.5,33);c.lineTo(k*10.5,31);c.moveTo(k*7.4,28);c.lineTo(k*3.5,25)}break;
   case'nine':for(let i=0;i<3;i++)for(let j=0;j<3;j++){const x=(i-1)*6,y=34+(j-1)*6;c.moveTo(x+1.5,y);c.arc(x,y,1.5,0,6.283)}break;
   case'staff':c.moveTo(-3,44);c.lineTo(3,26);c.moveTo(3,26);c.quadraticCurveTo(6,22,9,24);c.moveTo(3,26);c.quadraticCurveTo(-1,22,-4,24);c.moveTo(4.5,29);c.lineTo(9,29);break;
   case'ball':c.moveTo(7,35);c.arc(0,35,7,0,6.283);c.moveTo(-5,30);c.lineTo(5,40);c.moveTo(5,30);c.lineTo(-5,40);c.moveTo(-11,26);c.lineTo(-8,26);c.moveTo(-12,30);c.lineTo(-9,30);break;
   case'spiral':for(let a=0;a<14.5;a+=.25){const r=.75*a,x=Math.cos(a)*r,y=34+Math.sin(a)*r;a?c.lineTo(x,y):c.moveTo(x,y)}break;
   case'stump':c.moveTo(-6,40);c.lineTo(-5,28);c.lineTo(5,28);c.lineTo(6,40);c.moveTo(-5,28);c.quadraticCurveTo(0,25,5,28);c.moveTo(-6,40);c.quadraticCurveTo(-9,42,-11,44);c.moveTo(6,40);c.quadraticCurveTo(9,42,11,44);c.moveTo(-1,40);c.lineTo(-1,44);break;
   case'roots':c.moveTo(-11,27);c.lineTo(11,27);c.moveTo(0,27);c.lineTo(0,34);c.quadraticCurveTo(-6,38,-8,44);c.moveTo(0,34);c.quadraticCurveTo(6,38,8,44);c.moveTo(0,34);c.lineTo(0,44);break;
   case'spires':for(const[x,h]of[[-7,13],[0,18],[7,13]]){c.moveTo(x-2.6,43);c.lineTo(x,43-h);c.lineTo(x+2.6,43)}c.moveTo(-11,43);c.lineTo(11,43);break;
   case'tally':for(const x of[-7,-3.5,0,3.5])  {c.moveTo(x,26);c.lineTo(x,42)}c.moveTo(-10,39);c.lineTo(7,28);break;
   case'glass':c.moveTo(-6.5,25);c.lineTo(6.5,25);c.lineTo(-6.5,43);c.lineTo(6.5,43);c.closePath();break;
   case'trials':for(const x of[-7,0,7]){c.moveTo(x+3.2,34);c.arc(x,34,3.2,0,6.283)}c.moveTo(-11,40);c.lineTo(11,40);break;
   case'cloak':c.moveTo(0,23);c.quadraticCurveTo(-4,24,-5,29);c.lineTo(-10,43);c.lineTo(10,43);c.lineTo(5,29);c.quadraticCurveTo(4,24,0,23);c.moveTo(-1,30);c.lineTo(1,30);break;
   case'lantern':lan(true);break;
   case'relit':lan(true);c.moveTo(-10,25);c.lineTo(-8,27);c.moveTo(10,25);c.lineTo(8,27);c.moveTo(-11,33);c.lineTo(-8.5,33);c.moveTo(11,33);c.lineTo(8.5,33);break;
   case'spiked':c.moveTo(5.5,35);c.arc(0,35,5.5,0,6.283);for(let i=0;i<8;i++){const a=i*.785;c.moveTo(Math.cos(a)*5.5,35+Math.sin(a)*5.5);c.lineTo(Math.cos(a)*9,35+Math.sin(a)*9)}c.moveTo(-6,28);c.lineTo(-10,23);break;
   case'nowet':c.moveTo(0,24);c.bezierCurveTo(6,32,6,40,0,41);c.bezierCurveTo(-6,40,-6,32,0,24);c.moveTo(-10,25);c.lineTo(10,43);break;
   case'nostaff':c.moveTo(-3,44);c.lineTo(3,26);c.moveTo(3,26);c.quadraticCurveTo(6,22,9,24);c.moveTo(3,26);c.quadraticCurveTo(-1,22,-4,24);c.moveTo(-10,25);c.lineTo(10,43);break;
   case'thread':c.moveTo(0,40);c.bezierCurveTo(-11,32,-6,23,0,29);c.bezierCurveTo(6,23,11,32,0,40);c.moveTo(0,40);c.lineTo(0,45);break;
   case'series':for(let i=0;i<5;i++){const x=-10+i*5;c.moveTo(x+1.6,34);c.arc(x,34,1.6,0,6.283)}c.moveTo(-11,39);c.lineTo(11,39);break;
   case'revenant':c.moveTo(-9,44);c.lineTo(9,44);c.moveTo(-4,44);c.lineTo(-4,30);c.quadraticCurveTo(-4,24,2,24);c.quadraticCurveTo(8,24,8,30);c.lineTo(8,36);c.moveTo(4.5,33);c.lineTo(8,36.5);c.lineTo(11,33);break;
   case'onego':c.moveTo(-11,34);c.lineTo(10,34);c.moveTo(5,29);c.lineTo(10,34);c.lineTo(5,39);for(const x of[-8,-3,2]){c.moveTo(x,31.5);c.lineTo(x,36.5)}break;
   case'vigil':c.moveTo(6,25);c.arc(0,34,10,-1,1);c.arc(4.5,34,7.6,.85,-.85,true);break;
   case'chimes':for(let i=0;i<6;i++){const a=i*1.047+.3,x=Math.cos(a)*9,y=34+Math.sin(a)*5;c.moveTo(x+1.6,y);c.arc(x,y,1.6,0,6.283)}c.moveTo(1,34);c.arc(0,34,1,0,6.283);break;
   case'tale':c.moveTo(0,27);c.quadraticCurveTo(-5,24,-11,26);c.lineTo(-11,41);c.quadraticCurveTo(-5,39,0,42);c.quadraticCurveTo(5,39,11,41);c.lineTo(11,26);c.quadraticCurveTo(5,24,0,27);c.lineTo(0,42);break;
   case'allbells':bl(0,33,1.8);c.moveTo(-11,43);c.lineTo(11,43);break}
}
/* cloche : x,y = point d'attache ; s = échelle ; lit = rallumée ; ang = balancement (rad) ; tint = gravure allumée */
function drawBell(c,x,y,s,lit,ang,tint,g,sel,tiers){const P=lit?BRONZE:IRON,seed=(x*7+y*13)|0;
  c.save();c.translate(x,y);c.scale(s,s);c.rotate(ang||0);
  // attache : étrier de fer
  c.fillStyle='#1c2030';c.fillRect(-2,0,4,8);c.lineWidth=2.4;c.strokeStyle=lit?'#4a3828':'#262b3e';c.beginPath();c.arc(0,10.5,4,Math.PI*1.05,Math.PI*1.95);c.stroke();
  // battant (cloche allumée seulement : la cloche « sonne »)
  if(P.clap){c.fillStyle=P.clap;c.beginPath();c.arc(Math.sin(-(ang||0))*6,61,3.2,0,6.283);c.fill()}
  // masses
  c.fillStyle=P.base;c.fill(BELL);
  c.save();c.clip(BELL);
  c.fillStyle=P.lite;c.beginPath();c.moveTo(-30,10);c.lineTo(-3,10);c.bezierCurveTo(-5,30,-8,44,-12,60);c.lineTo(-30,60);c.fill();   // assise claire, côté lumière (gauche)
  c.fillStyle=P.shade;c.beginPath();c.moveTo(5,10);c.lineTo(30,10);c.lineTo(30,64);c.lineTo(13,64);c.bezierCurveTo(12,44,8,28,5,10);c.fill();    // ombre propre
  c.fillStyle=P.lip;c.fillRect(-30,52.5,60,12);   // lèvre
  c.fillStyle=P.lipTop;c.fillRect(-30,52.5,60,1.2);
  c.fillStyle=P.shade;c.globalAlpha=.6;c.fillRect(-30,18,60,1.4);c.globalAlpha=1;   // filet d'épaule
  c.restore();
  brush(c,BELL,[-27,12,54,50],26,P.tA,seed,1.45,9,1.6);
  brush(c,BELL,[-24,14,26,40],12,P.tB,seed+5,1.5,8,1.3);
  // liseré clair, côté lumière
  c.save();c.clip(BELL);c.strokeStyle=P.lis;c.lineWidth=1.6;c.beginPath();c.moveTo(2,12);c.bezierCurveTo(-6,11.6,-10.4,12.6,-10,16);c.bezierCurveTo(-12,30,-15,44,-21,51);c.quadraticCurveTo(-26,55,-26.5,58);c.stroke();
  c.restore();
  // gravure : incision sombre, lèvre claire dessous ; rallumée : couleur du chapitre dans l'incision
  c.lineCap='round';c.lineJoin='round';
  c.save();c.translate(0,.9);glyph(c,g);c.strokeStyle=lit?'rgba(255,214,160,.32)':'rgba(201,212,240,.13)';c.lineWidth=2.2;c.stroke();c.restore();
  glyph(c,g);c.strokeStyle=P.cut;c.lineWidth=2.4;c.stroke();
  if(lit){glyph(c,g);c.strokeStyle=tint;c.lineWidth=1.3;c.stroke()}
  if(tiers)for(let i=0;i<tiers[0];i++){const tx=(i-(tiers[0]-1)/2)*8,ty=57.5;c.beginPath();c.moveTo(tx,ty-2.6);c.lineTo(tx+2.6,ty);c.lineTo(tx,ty+2.6);c.lineTo(tx-2.6,ty);c.closePath();
    c.fillStyle=P.cut;c.fill();if(i<tiers[1]){c.fillStyle=tint;c.save();c.translate(tx,ty);c.scale(.6,.6);c.translate(-tx,-ty);c.fill();c.restore()}}   // paliers d'un cumulatif : encoches sur la lèvre
  c.restore();
  if(sel){c.save();c.translate(x,y);c.fillStyle='#c9d4f0';c.beginPath();c.moveTo(0,-3.5);c.lineTo(3.5,0);c.lineTo(0,3.5);c.lineTo(-3.5,0);c.fill();c.restore()}   // repère de sélection sur la poutre
}
function beam(c,x0,x1,y){const p=new Path2D();p.moveTo(x0,y-6);p.lineTo(x1,y-7);p.lineTo(x1+1,y+7);p.lineTo(x0-1,y+6.5);p.closePath();
  c.fillStyle='#3a3344';c.fill(p);c.save();c.clip(p);c.fillStyle='#4a4255';c.fillRect(x0-2,y-8,x1-x0+4,5);c.fillStyle='#29232f';c.fillRect(x0-2,y+3.5,x1-x0+4,5);c.restore();
  brush(c,p,[x0,y-7,x1-x0,14],70,'rgba(20,16,26,.45)',(x0+y)|0,0,22,1.4);brush(c,p,[x0,y-7,x1-x0,6],26,'rgba(201,212,240,.10)',(x1+y)|0,0,18,1.2);
  c.strokeStyle='rgba(201,212,240,.28)';c.lineWidth=1.2;c.beginPath();c.moveTo(x0,y-6);c.lineTo(x1,y-7);c.stroke()}
function post(c,x,y0,y1){const p=new Path2D();p.moveTo(x-6,y0);p.lineTo(x+6,y0+1);p.lineTo(x+6.5,y1);p.lineTo(x-6.5,y1);p.closePath();
  c.fillStyle='#2f2938';c.fill(p);c.save();c.clip(p);c.fillStyle='#3d3548';c.fillRect(x-7,y0,5,y1-y0);c.restore();
  brush(c,p,[x-6,y0,12,y1-y0],40,'rgba(18,14,24,.45)',x|0,1.57,22,1.3);
  c.strokeStyle='rgba(201,212,240,.22)';c.lineWidth=1.1;c.beginPath();c.moveTo(x-6,y0);c.lineTo(x-6.5,y1);c.stroke()}
function numeral(c,txt,x,y,col){if(!txt)return;c.save();c.font='800 13px "Alegreya SC",Georgia,serif';c.textAlign='center';c.textBaseline='middle';
  c.fillStyle='rgba(10,8,16,.7)';c.fillText(txt,x,y+1);c.fillStyle=col;c.globalAlpha=.8;c.fillText(txt,x,y);c.restore()}
/* ---------- état ---------- */
function read(){try{const o=JSON.parse(LB.store.get(LB.key('feats'),'{}'));return{got:o&&typeof o.got==='object'&&o.got||{},n:o&&typeof o.n==='object'&&o.n||{}}}catch(e){return{got:{},n:{}}}}
const save=s=>LB.store.set(LB.key('feats'),JSON.stringify(s));
const tiersOf=(f,s)=>Math.max(0,Math.min(f.tiers?f.tiers.length:1,+(s.got[f.id]||0)));
const litOf=(f,s)=>tiersOf(f,s)>0;
const titleOf=(f,s)=>f.tiers?f.tiers[Math.max(0,tiersOf(f,s)-1)]:f.t;   // cumulatif : dernier palier atteint (ou le premier)
const say=o=>LB._(o.en,o.fr);
function sound(o){if(!LB.audio)return;const n=FT.snd.find(k=>LB.audio.has(k));const h=n&&LB.audio.play(n,{vol:o.vol,rate:o.rate});if(h)h.stop(LB.audio.now()+FT.ring.len,FT.ring.fade)}
/* ---------- cloche en combat : plaque .mbtn en bas de l'arène, centrée ; mini-cloche qui sonne + titre seul ; une à la fois, en file ----------
   Dans un chapitre : dans #stage, aux couleurs du chapitre (--lis, --matter de la page). Ailleurs (hub) : en bas de l'écran, aux couleurs du groupe.
   Jamais pendant une cinématique (LB.cine, ou LB.feats.busy du chapitre) : la cloche attend la fin. */
const CSS='.lbfeatw{position:absolute;inset:0;z-index:30;container-type:inline-size;pointer-events:none;overflow:hidden}\n'+
 '.lbfeatw.fix{position:fixed;z-index:40}\n'+
 '#lbFeat{position:absolute;left:50%;top:79.5%;transform:translate(var(--fx,-50%),var(--fy,0));display:flex;align-items:center;gap:.5cqw;padding:.35cqw 1.6cqw .35cqw .6cqw;opacity:0;pointer-events:none;white-space:nowrap;min-height:0}\n'+
 '#lbFeat.grp{--lis:var(--mc);--matter:var(--mm)}\n'+
 '#lbFeat canvas{width:4cqw;height:4.2cqw;display:block;clip-path:none}\n'+
 '#lbFeat b{font:800 clamp(14px,1.55cqw,22px)/1 var(--font-display);letter-spacing:.03em;color:var(--lis)}\n';
const Q=[];let tEl=null,tCv=null,tCx=null,tRaf=0,tOn=false;
function tMount(){const st=LB.$('stage');if(tEl&&tEl.isConnected)return;
  if(!document.getElementById('lbFeatCss')){const s=document.createElement('style');s.id='lbFeatCss';s.textContent=CSS;document.head.appendChild(s)}
  const w=document.createElement('div');w.className='lbfeatw'+(st?'':' fix');w.setAttribute('aria-hidden','true');
  w.innerHTML='<div id="lbFeat" class="mbtn"><canvas></canvas><b></b></div>';(st||document.body).appendChild(w);
  tEl=w.firstChild;tCv=tEl.firstChild;tCx=tCv.getContext('2d');tEl.classList.toggle('grp',!st)}
const quiet=()=>{try{return document.hidden||!!(LB.cine&&LB.cine.active&&LB.cine.active())||!!(LB.feats.busy&&LB.feats.busy())}catch(e){return false}};
function pump(){if(tOn||!Q.length)return;if(quiet()){setTimeout(pump,NT.wait*1000);return}
  const f=byId(Q.shift());if(!f)return pump();tOn=true;tMount();const s=read(),C=CH[f.grp];
  tEl.style.setProperty('--mc',C.lis);tEl.style.setProperty('--mm',C.matter);tEl.lastChild.textContent=say(titleOf(f,s));
  const tint=getComputedStyle(tEl).getPropertyValue('--lis').trim()||C.lis,t0=performance.now()+NT.delay*1000;let rang=false;
  const step=now=>{const t=(now-t0)/1000,tot=NT.in+NT.hold+NT.out;
    if(t<0){tEl.style.opacity=0;tRaf=requestAnimationFrame(step);return}
    const a=t<NT.in?t/NT.in:t<NT.in+NT.hold?1:Math.max(0,1-(t-NT.in-NT.hold)/NT.out),e=1-Math.pow(1-Math.min(1,t/NT.in),3);
    tEl.style.opacity=a;tEl.style.setProperty('--fy',((1-e)*NT.rise)+'px');
    if(!rang){rang=true;sound({rate:MT.snd.rate*NT.snd.rate,vol:MT.snd.vol*NT.snd.vol})}
    const W=NT.swing,swing=t<W.dur+.05;
    if(swing){const ang=t<W.dur?W.amp*Math.sin(t*W.speed)*Math.pow(1-t/W.dur,2):0,r=tCv.getBoundingClientRect(),d=LB.dpr;
      if(tCv.width!==Math.round(r.width*d)){tCv.width=Math.max(1,Math.round(r.width*d));tCv.height=Math.max(1,Math.round(r.height*d))}
      tCx.setTransform(1,0,0,1,0,0);tCx.clearRect(0,0,tCv.width,tCv.height);const k=tCv.width/NT.bell.w;tCx.setTransform(k,0,0,k,0,0);
      drawBell(tCx,NT.bell.x,NT.bell.y,NT.bell.s,true,ang,tint,f.g,false,null)}
    if(t<tot){tRaf=requestAnimationFrame(step);return}
    tRaf=0;tOn=false;tEl.style.opacity=0;tCv.width=tCv.height=1;pump()};
  tRaf=requestAnimationFrame(step)}
/* ---------- carillon du hub : 6 poutres (Compétences, I, II, III, Longue haleine, Veillées) ----------
   hall(cv, info) : cv canvas du carillon, info bloc titre + indice (.mie, h3, .mti, p). Renvoie {open, close, texts, count}.
   Poteaux, poutres et repères : un calque pré-rendu (LB.cacheLayer) par mise en page, libéré à la fermeture. Le canvas ne se redessine que
   pendant le balancement d'une cloche (puis s'arrête). Appui : la cloche se balance et sonne (son de cloche du hub), titre et indice à droite. */
function mark(c,g,x,y){const C=CH[g];if(C.num)return numeral(c,C.num,x,y,C.lis);c.save();c.translate(x,y-34*.75);c.scale(.75,.75);glyph(c,C.mark);c.strokeStyle=C.lis;c.globalAlpha=.75;c.lineWidth=1.6;c.lineJoin='round';c.lineCap='round';c.stroke();c.restore()}
function hall(cv,info){const cx=cv.getContext('2d'),SL=[],sw={};let sel=-1,raf=0,scale=1,dpr=1,bg=null,st=read(),on=false;
  ROWS.forEach((R,gi)=>{const it=R.it,off=(9-it.length)*MT.dx/2;
    it.forEach((fi,j)=>SL.push({fi,x:MT.x0+off+j*MT.dx,y:MT.top+gi*MT.row+MT.hang}))});
  const H=MT.top+(ROWS.length-1)*MT.row+MT.hang+68;
  function frame(c){post(c,MT.posts[0],6,H-4);post(c,MT.posts[1],6,H-4);
    ROWS.forEach((R,gi)=>{const y=MT.top+gi*MT.row;beam(c,MT.posts[0]-8,MT.posts[1]+8,y);if(R.first)mark(c,R.g,MT.x0+4*MT.dx,y-15)})}
  function layout(){const r=cv.getBoundingClientRect();if(!(r.width>0))return;dpr=LB.dpr;scale=r.width/MT.W;
    cv.width=Math.round(r.width*dpr);cv.height=Math.round(r.width*H/MT.W*dpr);bg=LB.cacheLayer(MT.W,H,frame,{k:dpr*scale});draw(performance.now())}
  function draw(now){if(!on)return;const c=cx;c.setTransform(dpr*scale,0,0,dpr*scale,0,0);c.clearRect(0,0,MT.W,H);if(bg)c.drawImage(bg,0,0,MT.W,H);
    let busy=false;
    SL.forEach(p=>{const f=LB.FEATS[p.fi],s0=sw[f.id];let a=0;
      if(s0){const t=(now-s0)/1000;if(t<MT.swing.dur){a=MT.swing.amp*Math.sin(t*MT.swing.speed)*Math.pow(1-t/MT.swing.dur,2);busy=true}else delete sw[f.id]}
      drawBell(c,p.x,p.y,MT.bell,litOf(f,st),a,CH[f.grp].lis,f.g,sel===p.fi,f.tiers?[f.tiers.length,tiersOf(f,st)]:null)});
    raf=busy?requestAnimationFrame(draw):0}
  const kick=()=>{if(!raf&&on)raf=requestAnimationFrame(draw)};
  function pick(fi,ring){sel=fi;const f=LB.FEATS[fi],L=litOf(f,st);sw[f.id]=performance.now();
    if(ring)sound(L?MT.snd:{rate:MT.snd.rate*MT.snd.off.rate,vol:MT.snd.vol*MT.snd.off.vol});texts();kick()}
  function texts(){if(sel<0)return;const f=LB.FEATS[sel],C=CH[f.grp];info.style.setProperty('--mc',C.lis);info.classList.toggle('off',!litOf(f,st));
    info.querySelector('.mie').textContent=say(C.name);info.querySelector('h3').textContent=say(titleOf(f,st));info.querySelector('p').textContent=say(f.h);
    const ti=info.querySelector('.mti');ti.innerHTML='';ti.hidden=!f.tiers;if(f.tiers)f.tiers.forEach((t,i)=>{const e=document.createElement('span');e.textContent=say(t);e.className=i<tiersOf(f,st)?'on':'';ti.appendChild(e)})}
  cv.addEventListener('click',e=>{const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/scale,y=(e.clientY-r.top)/scale;
    const p=SL.find(p=>Math.abs(x-p.x)<MT.hit.dx&&y>p.y&&y<p.y+MT.hit.dy);if(p)pick(p.fi,true)});
  addEventListener(FT.ev,()=>{st=read();if(on){texts();draw(performance.now())}});
  return{
    open(){on=true;st=read();layout();if(sel<0){const i=LB.FEATS.findIndex(f=>litOf(f,st));pick(i<0?0:i,false)}else texts()},
    close(){on=false;cancelAnimationFrame(raf);raf=0;for(const k in sw)delete sw[k];bg=null;cv.width=cv.height=1},   // calques libérés
    layout(){if(on)layout()},texts,
    count(){const s=read();return{got:LB.FEATS.reduce((n,f)=>n+tiersOf(f,s),0),all:LB.FEATS.reduce((n,f)=>n+(f.tiers?f.tiers.length:1),0)}}}}
/* ---------- conditions : suivi de l'essai en cours (décision docs/decisions/2026-12-14-hauts-faits.md) ----------
   « Sans être touché » ne compte qu'en Normal ou plus (award, won) ; un haut fait se gagne toujours en réessayant : phase() remet les coups à zéro. */
const CHAPS=[1,2,3];   // chapitres sortis
const CHF={1:{end:'1-flame',hard:'1-horns',trial:'1-trialF'},2:{end:'2-tower',hard:'2-jelly',trial:'2-trialW'},3:{end:'3-antlers',hard:'3-roots',trial:'3-trialE'}};   // fin, fin en Difficile, Épreuve ; l'Épreuve du Chapitre III n'existe pas encore
/* victoire de la phase n du chapitre c : [haut fait, genres de coups exclus] ; sans genre : aucun coup reçu de la phase ; avec : aucun de ces genres (coup reçu ou raté déclaré par spoil) */
const PHF={'1:1':[['1-arch'],['1-spiked','ball']],'1:2':[['1-crucible'],['1-wave','wave']],'1:3':[['1-bell'],['1-whip','whip']],
  '2:1':[['2-eye','fooled']],'2:2':[['2-harpoon'],['2-nowet','wave','lame']],'2:3':[['2-beam','beam','lbeam']],
  '3:1':[['3-nine'],['3-vine','liane']],'3:2':[['3-staff'],['3-ball','boule'],['3-nostaff','fouet']],'3:3':[['3-stump'],['3-seed','semis']]};
const CNT={tally:[100,500,1000,2500],perf:[25,100,250,500],crit:[1,10,50],streak:50,relit:20};   // coups arrêtés (paliers), série d'affilée, défaites avant la victoire
const RUN={help:false,ch:0,ph:0,dk:'normal',trial:false,hits:0,kinds:{},streak:0,runHits:0,denied:0,fell3:false};
const helpOn=()=>!!(LB.help&&LB.help.on());
const flag=k=>{const s=read();if(s.n[k]!==1){s.n[k]=1;save(s)}};
const flags=p=>{const n=read().n;return CHAPS.filter(c=>n[p+c]===1).length};
function finish(c){const C=CHF[c],F=LB.feats;if(!C)return;
  F.unlock(C.end);flag('fin'+c);F.unlock('L-spires',flags('fin'));
  if(RUN.dk==='hard'){F.unlock(C.hard);flag('hard'+c);F.unlock('L-glass',flags('hard'))}
  if(RUN.trial){F.unlock(C.trial);flag('trial'+c);F.unlock('L-trials',flags('trial'));
    if(!RUN.runHits)F.unlock('L-cloak');if(!RUN.denied)F.unlock('L-lantern');if(RUN.fell3)F.unlock('V-revenant');RUN.fell3=false}}
/* Toutes les cloches : tous les autres hauts faits (sauf Carillon de nuit), tous paliers. Se rééteint quand un chapitre en ajoute (grant faux : sans la rallumer) */
function syncAll(grant){const s=read(),f0=byId('L-allbells');if(!f0)return;
  const full=LB.FEATS.every(f=>f.id==='L-allbells'||f.id==='V-chimes'||tiersOf(f,s)>=(f.tiers?f.tiers.length:1)),was=litOf(f0,s);
  if(full&&!was){if(grant)LB.feats.unlock('L-allbells')}else if(!full&&was){delete s.got['L-allbells'];save(s)}}
/* ---------- API ---------- */
LB.feats={state(){return read()},
  /* premier déblocage (ou palier suivant d'un cumulatif, tier = paliers atteints) : mémorise, émet FT.ev, sonne la cloche en combat */
  unlock(id,tier){const f=byId(id);if(!f)return false;const s=read(),was=tiersOf(f,s),now=f.tiers?Math.min(f.tiers.length,Math.max(was,tier||1)):1;
    if(now<=was)return false;s.got[id]=now;save(s);
    try{window.dispatchEvent(new CustomEvent(FT.ev,{detail:{id}}))}catch(e){}LB.feats.toast(id);if(id!=='L-allbells')syncAll(true);return true},
  add(k,n){const s=read();s.n[k]=(+s.n[k]||0)+(n==null?1:n);save(s);return s.n[k]},
  /* geste réussi (LB.hero.stopped) : haut fait de compétence, compteur de coups arrêtés (paliers), série d'affilée (Normal ou plus) ; un reflet laissé passer n'est ni l'un ni l'autre */
  gesture(g){const id=FT.gest[g];if(id)LB.feats.unlock(id);if(g==='still')return;
    const t=LB.feats.add('tally',1),i=CNT.tally.indexOf(t);if(i>=0)LB.feats.unlock('L-tally',i+1);
    if(RUN.dk!=='easy'&&++RUN.streak>=CNT.streak)LB.feats.unlock('V-series')},
  phase(chap,n,o){o=o||{};RUN.ch=chap;RUN.help=helpOn();RUN.ph=n;RUN.dk=o.dk||'normal';RUN.trial=!!o.trial;RUN.hits=0;RUN.kinds={};if(n===1){RUN.runHits=0;RUN.denied=0}},
  newRun(){RUN.fell3=false},   // nouvelle partie choisie dans le menu (pas un « Recommencer » d'Épreuve) : « Revenant » repart de zéro
  /* arrêt parfait (appui dans la fenêtre perf du geste) : compteur cumulé (paliers). Compte même si le seuil de rage plafonne les dégâts */
  perfect(){const t=LB.feats.add('perfects',1),i=CNT.perf.indexOf(t);if(i>=0)LB.feats.unlock('L-perfect',i+1);},
  crit(){const t=LB.feats.add('crits',1),i=CNT.crit.indexOf(t);if(i>=0)LB.feats.unlock('L-crit',i+1)},   // contre critique réussi (2 PV retirés)
  hit(kind){RUN.hits++;RUN.runHits++;RUN.streak=0;if(kind)RUN.kinds[kind]=(RUN.kinds[kind]||0)+1},
  spoil(kind){if(kind)RUN.kinds[kind]=(RUN.kinds[kind]||0)+1},
  hits(){return RUN.hits},
  denied(){if(RUN.trial&&RUN.ph)RUN.denied++},   // appui refusé (lanterne rouge), appelé par LB.hero.press
  award(id){return id&&RUN.dk!=='easy'?LB.feats.unlock(id):false},
  lost(chap,n){LB.feats.unlock('k-fall');LB.feats.add('def-'+chap+'-'+n,1);RUN.streak=0;if(RUN.trial&&n===3)RUN.fell3=true},
  won(chap,n,o){o=o||{};
    if(RUN.dk!=='easy')for(const e of PHF[chap+':'+n]||[]){const ks=e.slice(1);if(ks.length?ks.every(k=>!RUN.kinds[k]):!RUN.hits)LB.feats.unlock(e[0])}
    if(chap===1&&n<=3&&!RUN.help&&!helpOn()){flag('nohelp'+n);const f=read().n;if(f.nohelp1===1&&f.nohelp2===1&&f.nohelp3===1)LB.feats.unlock('1-grown')}   // sans aide, tous modes ; une phase gagnée reste acquise
    if(o.hp===1)LB.feats.unlock('V-thread');
    if((+read().n['def-'+chap+'-'+n]||0)>=CNT.relit)LB.feats.unlock('L-relit');
    if(o.final)finish(chap)},
  /* intro ou outro vu jusqu'au bout (LB.cine, sans Passer) : kind 'intro' ou 'outro', chapitre = LB.id */
  tale(kind){const c=+(/\d+/.exec(LB.id)||[0])[0];if(!CHAPS.includes(c))return;flag('tale'+c+kind);const n=read().n;
    if(CHAPS.every(x=>n['tale'+x+'intro']===1&&n['tale'+x+'outro']===1))LB.feats.unlock('V-tale')},
  /* « Réinitialiser les hauts faits » (réglages du hub) : efface cloches et compteurs ; la progression du jeu reste */
  reset(){save({got:{},n:{}});RUN.streak=0;try{window.dispatchEvent(new CustomEvent(FT.ev,{detail:{reset:true}}))}catch(e){}},
  sync(){syncAll(false)},
  toast(id){Q.push(id);pump()},
  busy:null,hall,
  title(id){const f=byId(id);return f?say(titleOf(f,read())):''}};
if(LB.help)for(const k of['set','enable'])if(LB.help[k]){const f=LB.help[k];LB.help[k]=function(){const r=f.apply(this,arguments);if(helpOn())RUN.help=true;return r}}   // aide allumée en plein essai : l'essai ne compte pas pour « Je suis un grand garçon »
LB.feats.sync();   // une cloche « Toutes les cloches » rallumée avant l'ajout d'un chapitre se rééteint dès le chargement
}
