/* ---------- phase III : tables (décisions docs/decisions/2026-12-21-c4-p3-sorts.md et 2026-12-22-c4-p3-code.md) ----------
   Trois parties : le Scribe, le Grand Blanc, le Grand Blanc avancé. L'avance et la durée de chaque coup sont dans P3 (49 : LEAD, TAIL, K) ; les PV et les rages dans LB.BOSS_OVERRIDE (shared/js/18-boss-diff.js). */
const P3T={
  debut:1,                                    /* calme avant la première attaque */
  suite:{signe:.7},serre:.55,                           /* la pause est commune (LB.RECUP) ; un tour commence signe secondes avant son premier signe ; serre : le coup suivant se prépare pendant que le précédent finit, et le contre part sans attendre */
  souv:{avant:.5,apres:.3,gain:1.05},         /* un appui dans cette fenêtre le renvoie ; quand le requin l'avale */
  vue:{tap:1.4,saut:1.5,tenir:2.3,relache:2.2},   /* le geste attendu se voit de cette avance : c'est lui que le bouton fait */
  saut:.62,cast:.6,touche:.5,                 /* durées des poses du Veilleur */
  tir:{meche:0,rature:0,couture:.22,hamecon:.12,comete:.32,const:.05},   /* contres qu'il lance de tout son corps : part du contre à laquelle la lumière quitte la lanterne (LB.contre.corpsTir) */
  entree:{marche:4.5,len:10.2,oeil:3.35,fend:6.12,nom:6.9,clair:.5},
  reprise:2,                                  /* partie où l'on reprend après une défaite contre le Grand Blanc, avant ou après la lune */
  ultime:2,                                   /* PV enlevés par le contre d'un ultime */
  avance:2,                                   /* PV du boss d'où l'on cuit le décor de la partie suivante */
  /* la fin, depuis le dernier contre : la plaie du dos s'ouvre, la lune en sort, il lâche, le nez puis le corps touchent, la queue retombe ; il se traîne deux fois, la tête tombe ; il part en feuillets, la plume tombe et se casse ;
     la salle revient, le visage du Scribe, le nom s'écrit (0,6 s après nom). musique : celle de la fin remplace celle de l'ultime ; d : la carte */
  fin:{creve:1.05,lune:1.78,lache:2.12,nez:2.66,sol:2.84,queue:3.12,tir1:[3.78,4.16],tir2:[4.42,4.86],tete:[5.28,5.5],feuilles:[5.75,8],plume:[7.55,8,8.22],salle:[8.4,11.4],visage:[11.5,13.5],nom:14.7,musique:2.1,d:18.9},
  /* un tenir commence quand le sort est sur lui, et dure vraiment ; jamais au bout de la garde : prise dès que l'effet l'entoure, elle garde 0,3 s avant la fatigue (4, 2,5 et 2 s) (Kevin, 23 déc.). feuillet : pese s d'appui sur le dôme, plus la marge de la garde */
  pese:.6,de:{copie:{easy:.9,normal:1.2,hard:1.2},chute:{easy:1.1,normal:1.4,hard:1.4},vague:{easy:.9,normal:1.2,hard:1.2},feuillet:.9,tempete:{easy:.9,normal:1.2,hard:1.2},flanc:{easy:.9,normal:1.2,hard:1.2}},
  appel:{tempete:{sort:.5,crache:.8},flanc:.3,copie:{part:.5,ferme:.6}}};   /* autour du début du tenir : les feuillets sortent de sa gueule, pendant ce temps ; l'aspiration s'ouvre ; la première copie part, l'anneau se ferme */
/* un tour : ses coups, son contre ; f : en Facile (deux gestes au plus) ; d : en Difficile s'il diffère */
const SORTS3={
  fouet:{b:'fouet plume',c:'meche'},feuillet:{b:'feuillet fouet',c:'oiseau'},plumes:{b:'dard dard fauche',f:'dard fauche',c:'rature'},
  plongee:{b:'aileron surgit',c:'colonne'},flanc:{b:'flanc croc',c:'couture'},larme:{b:'larme gicle',c:'comete'},livre:{b:'livre livre',c:'livre'},rase:{b:'livre livre rase',f:'livre livre',c:'livre'},
  miroir:{b:'mirF mirB retour',f:'mirF mirB',c:'pages'},double:{b:'mach mach queue',f:'mach mach',c:'hamecon'},tempete:{b:'tempete croc aileron',f:'tempete croc',c:'brasier'},etoile:{b:'etoile croc croc',f:'etoile croc',c:'const'}};
/* sorts : par paliers de tirage (20-p1-logic.js) ; combo : nombre de sorts enchaînés, avant et après la rage 1, un seul contre pour la série ; en Facile un sort, dans l'ordre écrit */
/* POIDS3 : vif, moyen (par défaut) ou lourd (LB.RECUP), d'après le dernier sort de la série */
const POIDS3={plumes:'vif',feuillet:'lourd',rase:'vif',livre:'vif',larme:'lourd',double:'vif',tempete:'lourd'};
const PARTIES={
  1:{w:'arch',boss:'scribe',combo:[[1,2]],sorts:[['fouet','feuillet','plumes']],rages:[],ult:{b:'copie dard dard fouet plume',f:'copie dard dard',c:'delie',o:{script:'copie',toTr:1}}},
  2:{w:'void',boss:'requin',combo:[[1,2],[2]],sorts:[['plongee','rase'],['flanc','larme'],['rase','plongee','flanc','larme']],bl:[],
    rages:[{b:'chute livre livre aileron surgit',f:'chute livre livre',c:'foudre',o:{script:'biblio'},bl:'mus'},{b:'aileron surgit vague livre rase croc',c:'foudre',o:{script:'maree'},bl:'nag'}],
    ult:{b:'flanc lune aileron lune larme livre souv lune croc',f:'flanc lune lune larme lune croc',c:'eclat',o:{script:'ult2'},im:'cloche',bl:'dos'}},
  3:{w:'adv',boss:'lune',combo:[[1,2],[2,3]],sorts:[['miroir','double'],['etoile','tempete'],['rase','miroir','double','flanc','etoile','tempete','larme','plongee']],
    rages:[{b:'flanc mach mach queue etoile croc',f:'flanc mach mach',c:'foudre',o:{script:'ventre'},bl:'fin'},{b:'mirF mirB retour tempete mach mach',c:'foudre',o:{script:'nuit'},bl:'queue'}],
    ult:{b:'tempete aileron etoile livre souv croc',f:'tempete etoile croc',c:'fin',o:{script:'ult3'},im:'visage'}}};
/* souvenirs seuls, avant le sort de ce rang (Facile : rares) ; en Difficile ils sont arrachés après un dernier coup à bloquer : toujours en partie 3, un sort sur trois en partie 2 */
const SOUV3={easy:{2:[2],3:[1]},normal:{2:[1,3,5],3:[1,3,5]},hard:{2:[],3:[]}};
const DESSINS=['visage','oiseau','enfant','main','maison','cloche'];
/* bruits : [son, écart en secondes avec l'instant du coup, 1 : compté depuis le début de la tenue] ; _nom : pendant un passage, depuis son début */
/* contres : la matière du sort qui revient, [son, écart avec l'impact (s)] ; l'éclat de feu de l'impact est commun (frappe3) */
const CONTRE3={meche:['prend',-.6],oiseau:['froisse',-1.1],rature:['fouet',-.55],colonne:['prend',-.65],livre:['froisse',-.9],couture:['plume',-.9],comete:['prend',-.7],pages:['froisse',-.95],hamecon:['fouet',-.5],brasier:['prend',-.8],const:['etoile',-.7]};
const BRUIT3={fouet:[['fouet',-.08]],plume:[['plume',-.32]],feuillet:[['froisse',-.8,1],['rafale',.05,1],['froisse',0]],dard:[['plume',-.32]],fauche:[['fouet',-.1]],
  aileron:[['gerbe',-1.55],['sillage',-1.3],['sillage',-.6],['gerbe',-.08]],surgit:[['surgit',-.2]],croc:[['croc',-.03]],flanc:[['ventre',-.45,1],['rafale',.1,1]],larme:[['goutte',-1.5],['gerbe',-1.2],['sillage',-.95],['sillage',-.4]],gicle:[['gerbe',-.12]],livre:[['gratte',-.8],['claque',-.05]],rase:[['froisse',-.4]],
  mirF:[['gel',-1.5],['croc',-.03]],mirB:[['gel',-.8],['croc',-.03]],retour:[['sillage',-.5]],mach:[['bond',-.25],['croc',-.03]],queue:[['queue',-.65]],tempete:[['rafale',-.5,1],['froisse',.2,1],['rafale',-.45]],etoile:[['etoile',-2.3],['eclats',-1.85],['ronde',-1.1]],
  souv:[['appel',-2.2]],arrache:[['froisse',-1.9]],lune:[['croque',-.02]],
  copie:[['gratte',-.55,1],['gratte',.4,1]],chute:[['rafale',-.95,1],['froisse',.2,1]],vague:[['rafale',0,1],['gerbe',.9,1]],
  _entree:[['gratte',.1],['gratte',1.5],['plume',4],['froisse',4.85],['froisse',5.3],['fouet',6.04],['rafale',6.15],['gel',6.2],['gratte',7.6]],
  _naissance:[['plume',.4],['gratte',2.1],['gerbe',4.02],['sillage',6.4],['sillage',7.4],['brisure',8.28],['surgit',9.1],['hurle',9.45],['gerbe',10.34],['surgit',10.8]],
  _lune:[['surgit',1.7],['gerbe',3],['sillage',3.6],['sillage',4.3],['surgit',5.05],['gronde',5.86],['croque',7.05],['vide3',7.3],['ventre',9.8],['froisse',10.1],['claque',10.42],['claque',10.67],['claque',10.92],['claque',11.17],['hurle',11.55]],
  _fin:[['casse',.1],['gronde',.4],['ventre',1.05],['brisure',1.77],['vide3',2.66],['croc',2.84],['casse',2.86],['froisse',2.9],['queue',2.95],['froisse',3.78],['froisse',4.42],['croc',5.42],['rafale',5.75],['froisse',6.9],['claque',8],['rafale',8.5],['lettres',11.5],['ecrit',15.3]]};
