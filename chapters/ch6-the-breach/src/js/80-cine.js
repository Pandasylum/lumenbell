/* ---------- intro et outro (LB.cine) : BLOCS GRIS, à remplacer par la planche validée, plan par plan ----------
   SOL_F : le sol est plus haut qu'en combat, pour que la légende ne couvre jamais les pieds en téléphone paysage. d : durée du plan (s), calée sur la musique. */
const FILM=(()=>{const SOL_F=372,COLS=LB.CH_COL,suivant=6+1;
  const plan=(ph,x,suite)=>(p,t,lt,st,c)=>{c.save();c.translate(0,SOL_F-HY);GRIS.DECOR.fond(c,ph);LB.da.rect(c,-200,H,W+400,HY,'#232a38');const u=LB.da.ez(lt/3);LB.watcherShadow(c,x*u,HY);LB.drawWatcher(c,x*u,HY,u<1?'walk':'idle',lt);c.restore();LB.da.vign(c,.25);if(suite)suite(c,lt)};
  const plans=L=>()=>L.map(([d,draw])=>({d,en:'TO WRITE',fr:'À ÉCRIRE',draw}));
  return{intro:LB.cine.create({key:'intro',scenes:plans([[6,plan(1,200)],[6,plan(2,260)],[7,plan(3,300,(c,lt)=>LB.title(c,lt,1,{col:CHAPTER.color,sub:_('Chapter ','Chapitre ')+LB.ROMAN[CHAPTER.n]+' · '+CHAPTER.title}))]])}),
    outro:LB.cine.create({tale:'outro',scenes:plans([[6,plan(3,300)],[7,plan(1,230)],[7,plan(2,180,(c,lt)=>LB.nextCard(c,lt,{n:suivant,name:_('TO WRITE','À ÉCRIRE'),col:COLS[suivant]||CHAPTER.color}))]])})}})();
