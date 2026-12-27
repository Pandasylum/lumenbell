/* ---------- intro et outro (LB.cine) ---------- l'intro : cinq plans dessinés (62-films-dessin.js, joués par 63-films.js), textes validés. Outro : BLOCS GRIS, à remplacer plan par plan ; les textes des trois fins sont validés (docs/decisions/2026-12-26-c7-textes-des-fins.md), lus dans FINS ; null : le plan se passe de texte.
   SOL_F : le sol est plus haut qu'en combat, pour que la légende ne couvre jamais les pieds en téléphone paysage. d : durée du plan (s), calée sur la musique. */
const FINS={
    partager:[
     ['At the top of the last tower, the Watcher has rung the great bell. The well has closed over the shadow, and the First is free of his chains.',
      "Au sommet de la dernière tour, le Veilleur a sonné la grande cloche. Le puits s'est refermé sur l'ombre, et les chaînes du Premier sont tombées."],
     ['On the mountain, the beacon burns brighter. In the villages, people heard the bell, and they are singing the lullaby again.',
      'Sur la montagne, le fanal brille plus fort. Dans les villages, on a entendu la cloche, et on reprend la berceuse.'],
     ['One by one, some of the towers answered the call. Others stayed silent.',
      "Une à une, des tours ont répondu à l'appel. D'autres sont restées muettes."],
     ['The villagers now know what the towers keep locked away. They set out for the peaks, each carrying a lantern. A few turn back.',
      'Les villageois savent maintenant ce que les tours retiennent. Ils prennent le chemin des sommets, une lanterne à la main. Quelques-uns font demi-tour.'],
     ['Beneath the great bell, villagers now keep watch. One day, others will have to climb up and take their place. The Watcher is back on the road.',
      "Sous la grande cloche, des villageois ont pris la veille. Après eux, d'autres devront monter. Le Veilleur a repris la route."],
     null],
    briser:[
     ['At the top of the last tower, the Watcher has broken the seal. The great bell cracked, and every tower heard it.',
      "Au sommet de la dernière tour, le Veilleur a rompu le sceau. La grande cloche s'est fendue, et toutes les tours l'ont entendue."],
     ['On the mountain, the black stone has crumbled into the snow. In tower after tower, the chains are falling, and the ones they held can finally rest in peace.',
      "Sur la montagne, la pierre noire s'est défaite dans la neige. De tour en tour, les chaînes tombent, et ceux qu'elles retenaient reposent enfin en paix."],
     ["One by one, the Watchers' lanterns have gone out. No one will ever swear the order's oath again.",
      "Une à une, les lanternes des Veilleurs se sont éteintes. Le serment de l'ordre ne sera plus prononcé."],
     ['The shadow has risen from the well and is spreading across the land. In the villages, people now know who was chained beneath the towers.',
      "L'ombre est sortie du puits et gagne les terres. Dans les villages, on sait maintenant qui était enchaîné sous les tours."],
     null],
    porter:[
     ['At the top of the last tower, beneath the great bell, the Watcher has locked the shadow in his lantern.',
      "Au sommet de la dernière tour, sous la grande cloche, le Veilleur a enfermé l'ombre dans sa lanterne."],
     ['The First had been chained there for a thousand winters. Now the chains close around the Watcher, who takes his place.',
      'Depuis mille hivers, le Premier était enchaîné là. Les chaînes se referment sur le Veilleur, qui prend sa place.'],
     ['At dawn, the old man walks down the tower stairs. He has not been outside since the day of the oath.',
      "À l'aube, le vieil homme descend l'escalier de la tour. Il n'en était pas sorti depuis le jour du serment."],
     ['From the mountain to the forest, the towers shine brighter. In the villages below, people sleep without fear. They do not know that a man is in chains up there.',
      "De la montagne à la forêt, la lumière des tours est plus vive. À leur pied, les villages dorment sans crainte. Ils ne savent pas qu'un homme est enchaîné là-haut."],
     null,
     ['Beneath the great bell, a white light pulses faintly. Some nights, it grows dark.',
      "Sous la grande cloche, une lumière blanche bat faiblement, et certaines nuits elle s'assombrit."]]};
const FILM=(()=>{const SOL_F=372;
  const plan=(ph,x,suite)=>(p,t,lt,st,c)=>{c.save();c.translate(0,SOL_F-HY);DECOR.fond(c,ph);LB.da.rect(c,-200,H,W+400,HY,'#232a38');const u=LB.da.ez(lt/3);LB.watcherShadow(c,x*u,HY);LB.drawWatcher(c,x*u,HY,u<1?'walk':'idle',lt);c.restore();LB.da.vign(c,.25);if(suite)suite(c,lt)};
  /* un plan de l'intro : le dessin validé (docs/planches/src-c7-films) */const film=(i,suite)=>(p,t,lt,st,c)=>{if(i<3||FILMS7.pret('intro'))FILMS7.peint('intro',i,c,lt);else{c.fillStyle=F7_T.nuit;c.fillRect(-200,0,W+400,H)}if(suite)suite(c,lt)};
  const plans=L=>()=>L.map(([d,draw,en,fr])=>({d,en,fr,draw}));
  /* le dernier carton : le jeu se ferme sur un seul mot */const carton=(c,lt)=>{const T=LB.NEXT_T;LB.charte.mots(c,'fin7',[[_('The End','Fin'),LB.BRAND.bell]],T.size2,T.x,T.y2,lt-T.delay,{ls:T.ls2,maxW:T.maxW})};
  /* la fin choisie (finChoisie, 53-final.js) ; rejouée du menu sans choix gardé : la première */const fins=()=>{const L=FINS[finChoisie()]||FINS.partager;return plans([...L.map((x,i)=>[x?8:5,plan(1+i%3,180+30*i),...(x||['',''])]),[6,plan(3,300,carton),'','']])()};
  return{/* bruitages : discrets sous la musique, qui porte déjà les cloches et le grondement de la brèche */
  intro:LB.cine.create({key:'intro',son,onStart(){FILMS7.charge('intro');FILMS7.batis()},onEnd(){if(S.mode==='menu')FILMS7.rend()},scenes:()=>[
    {sons:[['vent',.4,.45]],d:9.4,en:'No map showed this tower, yet all the others stood around it.',
     fr:"Aucune carte ne montrait cette tour. Toutes les autres, pourtant, l'entouraient.",draw:film(0)},
    {sons:[['ailes',5.6,.35]],d:8,en:'The order had never sent anyone there. Even the Priors avoided talking about it.',
     fr:"L'ordre n'y avait jamais envoyé personne. Même les Doyens évitaient d'en parler.",draw:film(1)},
    {d:8.6,en:'People said the first bell had rung there, and that all the others had learned from it.',
     fr:"On disait que la première cloche y avait sonné, et que toutes les autres avaient appris d'elle.",draw:film(2)},
    {sons:[['vent',.2,.5],['pas',3.8,0.25],['pas',4.6,0.27],['pas',5.4,0.29],['pas',6.2,0.31],['pas',7.0,0.33],['pas',7.8,0.35],['pas',8.6,0.37],['pas',9.4,0.39],['pas',10.2,0.41],['pas',11.0,0.43],['pas',11.8,0.45],['pas',12.6,0.47],['pas',13.4,0.49],['pas',14.2,0.51],['pas',15.0,0.53],['pas',15.8,0.55]],d:17.8,en:'The door is not locked. Up there, someone has been waiting a long time for it to open.',
     fr:"La porte n'est pas fermée. Là-haut, quelqu'un attend depuis longtemps qu'on la pousse.",dit:[[5.800,12.200,2]],/* le chemin et la porte en vue ; partie avant qu'il arrive au bas de l'image */draw:film(3)},
    {d:6.500,en:'',fr:'',draw:film(4,(c,lt)=>LB.title(c,lt,.7,{col:CHAPTER.color,sub:_('Chapter ','Chapitre ')+LB.ROMAN[CHAPTER.n]+' · '+CHAPTER.title}))}]}),
    outro:LB.cine.create({tale:'outro',scenes:fins})}})();
