/* ---------- tables du chapitre (secondes réelles ; règle 6 : aucun timing en dur ailleurs) ---------- */
/* Pulsation de la berceuse : 0,45 s, identique en Facile, Normal et Difficile. Tous les impacts tombent sur un multiple. */
const PULSE=.45;
/* DG : réglages de geste par difficulté (fiche § 1). act = appui avant l'impact, win = fenêtre de tap (action + grâce), perfect = parfait,
   floor = plancher entre impacts réels de sorts différents, pause = [après série réussie, ratée], hold = tenue maximale continue (FATIGUE),
   holdReq = tenue exigée la plus longue. Valeurs provisoires. Aucune de ces valeurs ne change le rythme interne des attaques. */
const DG={
  easy:  {act:.67,win:.726,perfect:.16, floor:.6, pause:[1.45,.95],hold:2.10,holdReq:.6},
  normal:{act:.33,win:.393,perfect:.08, floor:.75,pause:[1.20,.80],hold:1.46,holdReq:.6},
  hard:  {act:.20,win:.26, perfect:.048,floor:1.05,pause:[.95,.60], hold:1.24,holdReq:.6}
};
/* SP : sorts, rages et dernier assaut par phase (p1, p2, p3a, p3b), valeurs de la fiche docs/decisions/2026-11-25-ch3-sorts-rages-difficile.md (secondes réelles
   depuis le départ du sort, toutes sur la pulsation PULSE). Les trois valeurs d'une ligne {easy, normal, hard} ne changent jamais le rythme : seulement le nombre d'éléments. */
const SP={p1:{
  walk:3.6,                    /* un villageois met 3,6 s du bord au contact (contact toutes les 1,8 s, planche P1) */
  gap:1.8,                     /* écart entre deux contacts d'un cortège, d'une procession, d'un promeneur */
  guard:{normal:1.4,hard:1.5}, /* garde-fou : un villageois et un égaré ou une épine séparés d'au moins ce délai (arrondi sur la pulsation) */
  holdMin:.3,                  /* tenue minimale avant de relâcher au contact */
  tell:.8,press:.2,            /* signal : racines tendues (tell), enfoncées (press) juste avant le coup */
  ecorce:{at:1.35,again:.9,n:{easy:1,normal:1,hard:2}},
  roses:{at:1.35,step:.9,seq:{easy:['t','t'],normal:['t','r','t'],hard:['t','r','t','t']},rose:{burst:.45,back:.9}},
  liane:{at:1.8,again:.9,n:{easy:1,normal:1,hard:2}},
  cortege:{n:{easy:2,normal:3,hard:4},hid:{easy:[],normal:[1],hard:[1,3]}},
  promeneur:{n:{easy:1,normal:1,hard:2},hid:{easy:[],normal:[],hard:[1]}},
  semis:{delay:1.8,max:2},
  /* séries : un contre par série, sur le dernier sort. Facile : un sort par série ; Normal : 3 simples sur 6 avant la rage 1, que des combos après ; Difficile : combos de 2, de 3 après la rage 2 */
  series:{
    easy:[[['ecorce'],['roses'],['liane'],['cortege'],['promeneur']]],
    normal:[[['ecorce'],['roses'],['liane'],['ecorce','liane'],['roses','promeneur'],['cortege'],['ecorce','roses']],
            [['ecorce','ecorce','cortege'],['roses','promeneur'],['liane','ecorce'],['cortege','roses']]],
    hard:[[['ecorce','liane'],['roses'],['liane','roses'],['ecorce','roses','promeneur'],['cortege','ecorce'],['cortege','liane']],
          [['ecorce','liane'],['roses','promeneur'],['cortege','ecorce'],['liane','roses'],['ecorce','promeneur'],['cortege','liane']],
          [['ecorce','ecorce','cortege'],['roses','ecorce','promeneur'],['liane','roses','cortege'],['ecorce','liane','promeneur']]]},
  rage1:{at:1.35,step:.45,n:{easy:4,normal:5,hard:6},rose:2},   /* Sentier de ronces : la 3e est une rose */
  rage2:{at:1.8,n:4,hid:2},                                      /* Procession (Difficile) : un égaré caché au 3e rang */
  final:{easy:['ecorce','cortege','roses','ecorce','promeneur'],normal:['ecorce','cortege','roses','liane','ecorce','promeneur'],
         hard:['ecorce','cortege','roses','liane','ecorce','roses','cortege','promeneur']},   /* 5 / 6 / 8 éléments ; les épines du dernier assaut portent toujours une rose */
  riposte:{dur:1.05,hit:.42,go:.12,dmg:1,dmgPerfect:2},
  ko:{step:.28,end:3.4},       /* fin de phase : les égarés se couchent un à un (0,28 s), puis la carte */
  band:9,
  groups:[[0,1,2],[3,4,5],[6,7,8]], size:.6, arrive:{delay:.35,step:.4,dur:1.3},                       /* la bande : neuf égarés ; chaque PV perdu en couche un (le meneur en dernier) */
},p2:{},p3a:{},p3b:{}};
