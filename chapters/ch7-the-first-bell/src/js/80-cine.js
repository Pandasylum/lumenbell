/* ---------- intro et outro (LB.cine) ---------- les plans sont dessinés (62-films-dessin.js, joués par 63-films.js), les textes validés (docs/decisions/2026-12-26-c7-textes-des-fins.md).
   FINS : sept plans par fin, [durée (s), anglais, français, {de, sons, mer, fin, haut}] ; durée : celle du dessin. de : la légende attend cet instant (.5 sinon), pour ne pas couvrir le coup ; dit : une phrase à la fois, chacune sa fenêtre : la légende tient sur une ligne, sous les personnages ; sons : [bruit de SFX, instant] ; mer : la mer s'entend tant que le plan dure ; fin : le dernier mot du jeu paraît, le plan dure alors FIN7.reste s de plus. */
const FIN7={reste:4,mer:.35,ecart:.15},FINS={
    partager:[
     [15,'At the top of the last tower, the Watcher has rung the great bell. The well has closed over the shadow, and the First is free of his chains.',
      "Au sommet de la dernière tour, le Veilleur a sonné la grande cloche. Le puits s'est refermé sur l'ombre, et les chaînes du Premier sont tombées.",{dit:[[5.4,9.9,1],[10,14.5,1]],sons:[['grosse',3.55],['chaineF',9.3]]}],
     [15,'On the mountain, the beacon burns brighter. In the villages, people heard the bell, and they are singing the lullaby again.',
      'Sur la montagne, le fanal brille plus fort. Dans les villages, on a entendu la cloche, et on reprend la berceuse.'],
     [9,'One by one, some of the towers answered the call.',
      "Une à une, des tours ont répondu à l'appel.",{de:.6,sons:[['reponse',1.1],['reponse',2.9],['reponse',4.7]]}],
     [9,'Others stayed silent.',
      "D'autres sont restées muettes.",{de:1.2,mer:1,sons:[['felee',5.2]]}],
     [12.5,'The villagers now know what the towers keep locked away. They set out for the peaks, each carrying a lantern. A few turn back.',
      'Les villageois savent maintenant ce que les tours retiennent. Ils prennent le chemin des sommets, une lanterne à la main. Quelques-uns font demi-tour.'],
     [13,'Beneath the great bell, villagers now keep watch. One day, others will have to climb up and take their place. The Watcher is back on the road.',
      "Sous la grande cloche, des villageois ont pris la veille. Après eux, d'autres devront monter. Le Veilleur a repris la route.",{dit:[[.5,4.4,1],[4.5,8.4,1],[8.5,12.5,1]]}],
     [15,'','',{fin:12.3}]],
    briser:[
     [15,'At the top of the last tower, the Watcher has broken the seal. The great bell cracked, and every tower heard it.',
      "Au sommet de la dernière tour, le Veilleur a rompu le sceau. La grande cloche s'est fendue, et toutes les tours l'ont entendue.",{dit:[[6,10.1,1],[10.2,14.5,1]],sons:[['lourdF',3.1],['grondeF',4.3],['fendue',5.3]]}],
     [5.4,'','',{sons:[['chaineF',.5]]}],
     [12.6,'On the mountain, the black stone has crumbled into the snow. In tower after tower, the chains are falling, and the ones they held can finally rest in peace.',
      "Sur la montagne, la pierre noire s'est défaite dans la neige. De tour en tour, les chaînes tombent, et ceux qu'elles retenaient reposent enfin en paix.",{de:1,sons:[['braisesF',2.9]]}],
     [8.5,"One by one, the Watchers' lanterns have gone out. No one will ever swear the order's oath again.",
      "Une à une, les lanternes des Veilleurs se sont éteintes. Le serment de l'ordre ne sera plus prononcé.",{de:.6,sons:[['eteintF',.6],['eteintF',1.3],['eteintF',3],['eteintF',4.7],['eteintF',5.8]]}],
     [10,'','',{sons:[['eteintF',1.1],['pose',4.9]]}],
     [16,'The shadow has risen from the well and is spreading across the land. In the villages, people now know who was chained beneath the towers.',
      "L'ombre est sortie du puits et gagne les terres. Dans les villages, on sait maintenant qui était enchaîné sous les tours.",{de:.8}],
     [11,'','',{fin:8.4,/* le mot et ses deux lignes dans le ciel, au-dessus de la lanterne et des tours */haut:-76}]],
    porter:[
     [14,'At the top of the last tower, beneath the great bell, the Watcher has locked the shadow in his lantern.',
      "Au sommet de la dernière tour, sous la grande cloche, le Veilleur a enfermé l'ombre dans sa lanterne.",{de:5,sons:[['ferme',2.4],['grondeF',3.8],['ferme',10.3]]}],
     [11.5,'The First had been chained there for a thousand winters. Now the chains close around the Watcher, who takes his place.',
      'Depuis mille hivers, le Premier était enchaîné là. Les chaînes se referment sur le Veilleur, qui prend sa place.',{dit:[[1.2,4.4,1],[4.5,11,1]],sons:[['chaineF',1.5],['pose',4.75],['chaineF',5.7]]}],
     [11.5,'At dawn, the old man walks down the tower stairs. He has not been outside since the day of the oath.',
      "À l'aube, le vieil homme descend l'escalier de la tour. Il n'en était pas sorti depuis le jour du serment.",{de:.8}],
     [7.4,'From the mountain to the forest, the towers shine brighter. In the villages below, people sleep without fear.',
      "De la montagne à la forêt, la lumière des tours est plus vive. À leur pied, les villages dorment sans crainte.",{sons:[['allumeF',2.6]]}],
     [7.6,'They do not know that a man is in chains up there.',
      "Ils ne savent pas qu'un homme est enchaîné là-haut.",{sons:[['allumeF',1.2],['allumeF',3]]}],
     [6.4,'','',{sons:[['tombe',1.2]]}],
     [12.2,'Beneath the great bell, a white light pulses faintly. Some nights, it grows dark.',
      "Sous la grande cloche, une lumière blanche bat faiblement, et certaines nuits elle s'assombrit.",{de:.8,fin:9.6,sons:[['coeur',1],['coeur',3],['coeur',5],['sourd',7.1]]}]]};
const FILM=(()=>{
  /* un plan de l'intro : le dessin validé (docs/planches/src-c7-films) */const film=(i,suite)=>(p,t,lt,st,c)=>{if(i<3||FILMS7.pret('intro'))FILMS7.peint('intro',i,c,lt);else{c.fillStyle=F7_T.nuit;c.fillRect(-200,0,W+400,H)}if(suite)suite(c,lt)};
  /* le merci sous « Fin » : dy sous sa ligne de base, corps et interlettrage ; il paraît en in (s), apres (s) après le mot. « Un jeu de Pandasylum » n'y est plus : la signature vient juste après (79-signature.js) */const MERCI={dy:40,corps:22,ls:2,apres:1.4,in:.9};
  /* le dernier mot du jeu */const mot=(c,u,dy=0)=>{const T=LB.NEXT_T,y=T.y2+dy;LB.charte.mots(c,'fin7',[[_('The End','Fin'),LB.BRAND.bell]],T.size2,T.x,y,u,{ls:T.ls2,maxW:T.maxW});LB.charte.ligne(c,[[_('Thank you for playing','Merci d’avoir joué'),LB.BRAND.bell]],T.x,y+MERCI.dy,MERCI.corps,MERCI.ls,(u-MERCI.apres)/MERCI.in)};
  /* la fin choisie (finChoisie, 53-final.js) ; rejouée du menu sans choix gardé : la première */const nomFin=()=>FINS[finChoisie()]?finChoisie():'partager';
  /* la fin attend dans le noir, son heure à zéro : que le combat ait rendu sa mémoire, que ses images soient là, que sa première image soit peinte. heure : celle du film (s), null tant qu'il n'est pas parti ; la musique part dessus (64-music.js) */let heure=null,cours=null;
  /* x : l'heure de sa musique ; au-delà de FIN7.ecart s, l'image s'y remet */const cale=x=>{if(cours&&heure!=null&&Math.abs(x-cours.t)>FIN7.ecart)cours.t=heure=x};
  const attend=st=>{if(st.va)return false;st.t=0;st.last=performance.now();if((st.vues=(st.vues||0)+1)<3||!FILMS7.pret('fins'))return true;FILMS7.fin();return false};
  /* la signature : un appui n'importe où la passe, le film compte alors comme vu ; elle a son heure à elle, la musique du film est finie */const signature={d:SIGNATURE.T.fin,net:1,franc:1,passe:1,en:'',fr:'',dit:[],sons:[['signature',SIGNATURE.T.bruit]],/* rangée ici, dans le noir, sans que son heure avance : l'image et le bruit restent ensemble */enter(st){SIGNATURE.prepare();st.last=performance.now()},draw(p,t,lt,st,c){const k=SIGNATURE.peint(c,lt);if(st===cours)SIGNATURE.autour(k*st.al)}},signe=()=>!!(cours&&cours.sc[cours.i]===signature);
  const fins=()=>{const n=nomFin();return[...FINS[n].map(([d,en,fr,o={}],i)=>{const D=d+(o.fin?FIN7.reste:0);return{d:D,net:1,en,fr,dit:o.dit||[[o.de||.5,o.fin||D-.5,3]],sons:o.sons,
    enter(st){if(st.mer){st.mer.stop(0,FIN7.mer);st.mer=null}if(o.mer)st.joue.push(st.mer=son('mer'))},
    draw(p,t,lt,st,c){if(attend(st))return;FILMS7.peint(n,i,c,Math.min(st.va?lt:0,d-.001));if(!st.va){st.va=true;st.last=performance.now()}if(st===cours)heure=st.t;/* pas au dessin à blanc */if(o.fin)mot(c,lt-o.fin,o.haut)}}}),signature]};
  return{/* bruitages : discrets sous la musique, qui porte déjà les cloches et le grondement de la brèche */
  intro:LB.cine.create({key:'intro',son,amorce:[()=>FILMS7.introP(),...[0,1,2,3,4].flatMap(i=>[[i,0],[i,2.2],[i,4],[i,6]]),[3,10],[3,14]],onStart(){FILMS7.charge('intro');FILMS7.batis()},onEnd(){if(S.mode==='menu')FILMS7.rend()},scenes:()=>[
    {sons:[['vent',.4,.45]],d:9.4,en:'No map showed this tower, yet all the others stood around it.',
     fr:"Aucune carte ne montrait cette tour. Toutes les autres, pourtant, l'entouraient.",draw:film(0)},
    {sons:[['ailes',5.6,.35]],d:8,en:'The order had never sent anyone there. Even the Priors avoided talking about it.',
     fr:"L'ordre n'y avait jamais envoyé personne. Même les Doyens évitaient d'en parler.",draw:film(1)},
    {d:8.6,en:'People said the first bell had rung there, and that all the others had learned from it.',
     fr:"On disait que la première cloche y avait sonné, et que toutes les autres avaient appris d'elle.",draw:film(2)},
    {sons:[['vent',.2,.5],['pas',3.8,0.25],['pas',4.6,0.27],['pas',5.4,0.29],['pas',6.2,0.31],['pas',7.0,0.33],['pas',7.8,0.35],['pas',8.6,0.37],['pas',9.4,0.39],['pas',10.2,0.41],['pas',11.0,0.43],['pas',11.8,0.45],['pas',12.6,0.47],['pas',13.4,0.49],['pas',14.2,0.51],['pas',15.0,0.53],['pas',15.8,0.55]],d:17.8,en:'The door is not locked. Up there, someone has been waiting a long time for it to open.',
     fr:"La porte n'est pas fermée. Là-haut, quelqu'un attend depuis longtemps qu'on la pousse.",dit:[[5.800,12.200,2]],/* le chemin et la porte en vue ; partie avant qu'il arrive au bas de l'image */draw:film(3)},
    {d:6.500,en:'',fr:'',draw:film(4,(c,lt)=>LB.title(c,lt,.7,{col:CHAPTER.color,sub:_('Chapter ','Chapitre ')+LB.ROMAN[CHAPTER.n]+' · '+CHAPTER.title}))}]}),
    outro:LB.cine.create({tale:'outro',son,amorce:[()=>FILMS7.finP(nomFin(),FILM.outro.blanc)],onStart(st){cours=st;FILMS7.charge('fins');SIGNATURE.charge()},onEnd(){heure=cours=null;FILMS7.rend();SIGNATURE.rend();SIGNATURE.autour()},scenes:fins}),nomFin,cale,signe,heure:()=>heure}})();
