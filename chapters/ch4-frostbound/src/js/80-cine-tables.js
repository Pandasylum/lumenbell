/* ---------- tables des films (planche validée docs/planches/c4-films.html) ----------
   Durées des plans : dans FILM (84-cine.js) ; ici, tous les instants partent du début du plan, en secondes.
   CT4 : gestes et cadrages, un groupe par plan. cam : le cadre, trois pistes (z agrandissement ; x, y point visé). [a, d] : départ et durée. */
const cam4=(z,x,y)=>({z:piste(z),x:piste(x),y:piste(y)});
const CT4={
  /* la route, puis la tour IV ; tw : pied et taille de la tour */
  i1:{tw:[470,338,.8],cam:cam4([[0,2.05],[2.7,2.2],[4.6,1.95],[5.8,1.75],[7.6,1.06]],[[0,232],[2.7,226],[4.6,392],[5.8,470],[7.6,460]],[[0,420],[2.7,424],[4.6,316],[5.8,170],[7.6,262]]),
    /* la lettre arrive avec le vent (pose), la neige la prend (prise), elle n'est plus là (sous) ; amas : la neige monte contre les bornes ; vent : la rafale retombe */
    lettre:{x:piste([[0,-90],[.55,30,'l'],[1,96,'l'],[1.25,126,'d'],[1.55,121],[8,121]]),y:piste([[0,330],[.35,392,'a'],[.75,372,'d'],[1.05,440,'a'],[1.25,441],[1.8,441],[2.7,458],[8,458]]),a:piste([[0,-3.2],[1.05,1.4,'l'],[1.25,.34,'d'],[1.5,.2],[8,.2]])},
    pose:1.25,prise:[1.7,1.5],sous:2.75,amas:[.2,4.4],vent:[3.2,1.6]},
  /* les novices ; cyc : un aller de plume ; page : une page du registre se soulève ; leve : le premier relève la tête ; sursaut : le dernier se réveille
     un novice : pen, nod penchent le corps et la tête ; leve : hauteur de la plume ; ecrit : sa plume court */
  i2:{cyc:2.4,page:[.3,1.7],leve:3.55,sursaut:4.34,cam:cam4([[0,2.5],[1.6,2.3],[3.2,1.8],[4.9,1.78],[7,1.4]],[[0,192],[1.6,214],[3.2,330],[4.9,424],[7,350]],[[0,334],[1.6,336],[3.2,350],[7,342]]),
    novices:[
      {pen:piste([[0,.09],[3.1,.09],[3.55,-.03,'d'],[5,-.04],[5.6,.1],[7,.09]]),nod:piste([[0,.04],[3,.04],[3.45,-.16,'d'],[4.9,-.15],[5.5,.06],[7,.04]]),ecrit:t=>t<3.05||t>5.7,leve:piste([[3.05,0],[3.4,13,'d'],[5.2,12],[5.7,0]])},
      {pen:piste([[0,.09],[4,.1],[7,.09]]),nod:piste([[0,.03],[7,.05]]),ecrit:()=>true,leve:()=>0},
      {pen:piste([[0,.09],[2.2,.11],[4.2,.2],[4.36,0,'d'],[4.8,.06],[5.4,.1],[7,.09]]),nod:piste([[0,.05],[2.2,.1],[3,.16],[3.3,.13],[4.2,.33],[4.34,-.14,'d'],[4.7,-.04],[5.4,.05],[7,.05]]),ecrit:t=>t<2.6||t>5.1,leve:piste([[4.2,0],[4.34,16,'d'],[4.9,5],[5.1,0]])}]},
  /* trois jours, la même page ; un jour : e, l'écriture (début, fin) ; l, de quelle ligne à quelle ligne ; pousse : la feuille part sur la pile ; vient : la neuve arrive
     lune : la flaque de la fenêtre traverse la table, un passage par jour ; givre, flamme : la lanterne gèle, sa flamme se fige ; lent : la dernière écriture ralentit */
  i3:{jours:[{e:[0,1.45],l:[11,16],pousse:1.6,vient:2.2},{e:[2.95,4.1],l:[0,16],pousse:4.22,vient:4.72},{e:[5.35,7.75],l:[0,5]}],pousse:.36,vient:.42,lune:[-1.1,2.35,4.9,9.4],givre:[2.3,3.1],flamme:[2.6,2.3],lent:piste([[5.35,0],[6.1,.6],[7.75,1]]),
    cam:cam4([[0,1.12],[4.2,1.05],[5.3,1.1],[7.9,1.34]],[[0,560],[4.4,520],[7.9,560]],[[0,310],[4.4,300],[7.9,300]])},
  /* le bout des glaces ; ice : là où la neige commence, step : un pas ; il marche de de à a, s'arrête, lève sa lanterne ; vit : vitesse de ses pas */
  i4:{y:448,s:.82,ice:250,step:21,tw:[830,300],de:96,a:560,arret:5.05,vit:112,leve:5.45,marche:piste([[0,96],[5.05,560,'l']]),cam:cam4([[0,2.3],[1.9,2.25],[4.5,1],[7,1]],[[0,232],[1.9,262],[4.5,480]],[[1.9,126],[4.5,178]])},   /* cam.y : hauteur de ses pieds sous le milieu de l'écran, voir plus bas */
  i4fin:{t:[3.7,4.4,6,6.8],x:[905,705],y:392,sillon:120},                                      /* l'aileron, au loin : sort, fend la neige vers la gauche, s'enfonce */
  /* la terrasse et le titre ; bas : descente du décor, lune et réverbères déplacés pour ce plan */
  i5:{walk:3.6,from:-70,titre:.15,bas:32,lune:[902,150],mats:[168,800,1290],vent:[2.6,2],cam:cam4([[0,1.2],[1,1.17],[4.4,1]],[[0,400],[1,412],[4.4,480]],[[0,338],[1.2,336],[4.4,270]])},
  /* la lanterne du Scribe ; va : il s'approche, offre et baisse : sa flamme, tour : il se retourne, part : il s'en va ; pleure, reprend : la glace de la lanterne ; tete : le Scribe le suit */
  o1:{x:496,va:piste([[.1,0],[1.95,1]]),offre:[2.05,.5],baisse:[3.6,.4],tour:4.05,part:4.75,vit:150,pleure:2.75,reprend:[5.1,.9],tete:piste([[0,0],[1.9,.02],[2.7,.07,'d'],[3.7,.05],[5,.12],[7,.15]]),
    cam:cam4([[0,1.45],[1.4,1.5],[2.6,1.95],[3.9,2],[4.9,1.7],[7,2.7]],[[0,452],[1.4,480],[2.6,592],[3.9,596],[4.9,596],[7,694]],[[0,322],[1.4,326],[2.6,352],[3.9,352],[4.9,352],[7,388]])},
  /* une seule ligne ; rangs : [ligne de la page, instant où le gel la prend], boit : durée ; tente : le givre essaie la dernière ligne et recule ; lampe : la lumière du Veilleur s'en va */
  o2:{rangs:[[12,.7],[2,1.05],[11,1.7],[3,2.1],[10,2.8],[4,3.2],[9,3.9]],boit:1.15,tente:[4.6,2.1],gel:[.2,7],lampe:.3,cam:cam4([[0,1],[4.4,1.06],[8,1.36]],[[0,480],[4.4,470],[8,446]],[[0,280],[4.4,276],[8,276]])},
  /* le givre monte, le cadre avec lui, puis s'ouvre (large) ; cloche : il atteint la chambre de la cloche */
  o3:{monte:[.3,5.8],cloche:4,z:piste([[0,2.4],[4.7,2.3],[7.4,1]]),large:piste([[4.4,0],[6.6,1]]),vent:[4.6,2.6]},
  /* la tour V ; comble : la cendre remplit les pas, des plus proches aux plus lointains ; lueur : la fenêtre faiblit par à-coups */
  o4:{tw:[560,368],comble:[.3,2.4],neige:[.2,1.6],cendre:[1.2,3],lueur:piste([[0,.95],[3.2,.95],[3.5,.6,'a'],[3.62,.9,'d'],[4.4,.85],[4.55,.35,'a'],[4.75,.7,'d'],[5.5,.6],[5.7,.12,'a'],[6,.3,'d'],[7,.16]]),
    cam:cam4([[0,2.3],[1.3,2.2],[3.5,1.85],[4.6,1.85],[7,1.12]],[[0,292],[1.3,318],[3.5,552],[4.6,560],[7,520]],[[0,470],[1.3,462],[3.5,292],[4.6,284],[7,268]])},
  /* à suivre ; choc : le tas s'affaisse, deux fois ; buche : le bois du creux bascule ; la cendre retombe : apparition (s), nombre, vitesse */
  o5:{montee:2.2,flocons:46,chute:[.02,.035],choc:[2.6,5.4],buche:piste([[2.5,0],[2.78,1,'a'],[2.95,.86,'d'],[3.15,1],[5.35,1],[5.6,1.35,'a'],[5.8,1.28]]),z:piste([[0,1.32],[3.2,1.2],[8,1]]),y:piste([[0,372],[3.2,350],[8,270]])}
};
/* intro 4 : le cadre s'ouvre autour de lui, ses pieds descendent sans jamais passer sous la légende */
{const A=CT4.i4,pieds=A.cam.y,z=A.cam.z;A.cam.y=t=>A.y-pieds(t)/z(t)}
