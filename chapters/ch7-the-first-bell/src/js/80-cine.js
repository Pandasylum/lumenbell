/* ---------- intro et outro (LB.cine) : BLOCS GRIS, à remplacer par la planche validée, plan par plan. Les textes de l'intro sont validés ; ceux des trois fins aussi (docs/decisions/2026-12-26-c7-textes-des-fins.md), ils viendront avec leurs plans ----------
   SOL_F : le sol est plus haut qu'en combat, pour que la légende ne couvre jamais les pieds en téléphone paysage. d : durée du plan (s), calée sur la musique. */
const FILM=(()=>{const SOL_F=372,COLS=LB.CH_COL,suivant=7+1;
  const plan=(ph,x,suite)=>(p,t,lt,st,c)=>{c.save();c.translate(0,SOL_F-HY);DECOR.fond(c,ph);LB.da.rect(c,-200,H,W+400,HY,'#232a38');const u=LB.da.ez(lt/3);LB.watcherShadow(c,x*u,HY);LB.drawWatcher(c,x*u,HY,u<1?'walk':'idle',lt);c.restore();LB.da.vign(c,.25);if(suite)suite(c,lt)};
  const plans=L=>()=>L.map(([d,draw,en,fr])=>({d,en:en==null?'TO WRITE':en,fr:fr==null?'À ÉCRIRE':fr,draw}));
  return{intro:LB.cine.create({key:'intro',scenes:plans([
    [7,plan(1,200),'No map showed this tower, yet all the others stood around it.',"Aucune carte ne montrait cette tour. Toutes les autres, pourtant, l'entouraient."],
    [7,plan(2,260),'The order had never sent anyone there. Even the Priors avoided talking about it.',"L'ordre n'y avait jamais envoyé personne. Même les Doyens évitaient d'en parler."],
    [7,plan(3,300),'People said the first bell had rung there, and that all the others had learned from it.',"On disait que la première cloche y avait sonné, et que toutes les autres avaient appris d'elle."],
    [7,plan(1,300),'The door is not locked. Up there, someone has been waiting a long time for it to open.',"La porte n'est pas fermée. Là-haut, quelqu'un attend depuis longtemps qu'on la pousse."],
    [7,plan(3,300,(c,lt)=>LB.title(c,lt,1,{col:CHAPTER.color,sub:_('Chapter ','Chapitre ')+LB.ROMAN[CHAPTER.n]+' · '+CHAPTER.title})),'','']])}),
    outro:LB.cine.create({tale:'outro',scenes:plans([[6,plan(3,300)],[7,plan(1,230)],[7,plan(2,180,(c,lt)=>LB.nextCard(c,lt,{n:suivant,name:_('TO WRITE','À ÉCRIRE'),col:COLS[suivant]||CHAPTER.color}))]])})}})();
