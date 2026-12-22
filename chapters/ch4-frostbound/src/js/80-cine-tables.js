/* ---------- tables des films (planche validée docs/planches/c4-cines-da.html) ----------
   Durées des plans : dans FILM (84-cine.js).
   CT4 : gestes et cadrages, un groupe par plan. z : agrandissement du début à la fin ; fx, fy : point visé ; [a, b] seul : du temps a au temps b (s). */
const CT4={
  i1:{z:[1,1.06],fx:[480,460],fy:[270,262],tw:[470,338,.8]},                                   /* la tour IV de loin ; tw : pied et taille de la tour */
  i2:{z:1.42,fx:[296,330],fy:340,cyc:2.4},                                                     /* les novices ; cyc : un aller de plume (s) */
  i3:{z:[1.04,1.12],line:[.8,6.6]},                                                            /* la même page ; line : la ligne du jour s'écrit */
  i4:{walk:[.2,6.6],from:-60,to:600,y:448,s:.82,ice:250,step:21,tw:[830,300]},                 /* le bout des glaces ; ice : là où la neige commence, step : un pas */
  i4fin:{t:[2.4,3.2,5.6,6.5],x:[905,705],y:392,sillon:120},                                    /* l'aileron, au loin : sort, fend la neige vers la gauche, s'enfonce */
  i5:{walk:3.6,from:-70,titre:.15,bas:32,lune:[902,150],mats:[168,800,1290]},                  /* la terrasse et le titre ; bas : descente du cadre, lune et réverbères déplacés pour ce plan */
  o1:{z:1.45,fx:470,fy:322,va:[.4,2.6],x:440,part:[4.6,7]},                                    /* la lanterne du Scribe ; va : il s'approche, part : il s'en va */
  o2:{z:[1,1.07],gel:[.3,.72]},                                                                /* une seule ligne ; gel : part de la page prise, au début et à la fin */
  o3:{monte:[.2,7.2],cloche:4.9},                                                              /* le givre monte ; cloche : il atteint la chambre de la cloche */
  o4:{tw:[560,368],flick:[2.3,.7]},                                                            /* la tour V ; flick : battements de la lueur */
  o5:{montee:2.2,flocons:46,chute:[.02,.035]}                                                  /* à suivre ; la cendre retombe : apparition (s), nombre, vitesse */
};
