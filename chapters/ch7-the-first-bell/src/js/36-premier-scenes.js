/* ---------- le Premier : son entrée et sa fin (planche, scenes.js : « Il se lève », « Il nous éprouve », « Vers la phase III ») ----------
   L'entrée. S.p.sc = { u l'heure de la planche, calme (mouvement réduit : pas de marche, il est déjà debout, la vue ne bouge pas), marche (le Veilleur entre à pied), E l'éclat qui nous éprouve }.
     Le passage du Dragon l'a laissé assis (29-passage.js) : elle reprend à P2E.vu, sans noir. Depuis le menu, elle s'ouvre du noir. Il se lève, vient, parle ; du noir, puis un seul éclat, que le Veilleur arrête seul ; il salue, la carte.
   La fin. S.p.so = { o l'instant de la suite F où elle commence } : elle prend la suite de l'ultime, sans coupe. En Épreuve, aucune des deux. */
const sonsE=()=>{const E=C7P.EA;return[[E.T.leve,'chaine',.5],[E.AC,'chaine',.9],[E.TI,'chaine',1],[C7P.VO,'premier1',1]]};
function ouvreScene(){const p=S.p,C=C7P,calme=LB.motion.reduced();p.sc={u:calme?C.EA.arrive:p.vient?P2E.vu:0,calme,marche:!calme&&!p.vient,E:null};if(calme)ouvreP();else{p.F=null;if(!p.vient)C.EA.neuf()}}
function avanceEntree(dt){const p=S.p,C=C7P;if(!p.sc)ouvreScene();const s=p.sc,u=s.u;
  if(!s.E){s.u+=dt;for(const [t,n,v] of sonsE())if(u<t&&s.u>=t)son(n,v);if(s.u<C.EA.len)return;
    ouvreP();const E=s.E=C.EPR(),F=p.F;F.keys=E.cles;F.P=C.piste(E.cles,C.B0,C.RET);F.ar=E.ar;F.grand.relit(0);p.sons=C.IMP_.sons({bruits:[{t:E.h,son:'eclat',v:.9}]});return}
  const T=heureP(),h=s.E.h;sonneP(T);LB.hero.step(S.pl,dt);
  if(!s.leve&&T>=h-P2E.appui){s.leve=1;LB.hero.press(S.pl,'block',gt)}if(!s.pris&&T>=h){s.pris=1;LB.hero.stopped(S.pl);son('arret')}
  if(T>=h+P2E.salut)carteEntree()}
function peintEntree(c,t){const p=S.p,s=p.sc,C=C7P,SL=C.SL,E=LB.ailes.E,u=s.u,V=C.cadre1(u),z=1+(V.z-1)*(1-P2E.recul*Math.min(1,E/119)),w=(480+E)/z,h=270/z,X=Math.max(-166+w,Math.min(1126-w,V.X)),k=u/P2E.marche,x=s.marche&&k<1?-230+(C.HX+230)*k:C.HX;
  SL.cx=X;SL.zoom=z;SL.vent=[0,0];c.save();c.translate(480,270);c.scale(z,z);c.translate(-X,-Math.max(h-140,Math.min(540-h,V.Y)));
  SL.decor(c,t,{sc:.5,ba:.012*Math.sin((gt-p.o)*.7)});C.EA.peint(c,u,t);LB.watcherShadow(c,x,C.GY,.38);LB.drawWatcher(c,x,C.GY,x<C.HX?'walk':'idle',t,x<C.HX?{vit:(C.HX+230)/P2E.marche}:{});SL.avant(c,t);c.restore();
  C7M.noir(c,Math.max(s.marche?1-u/.9:0,C.w(u,C.EA.len-P2E.noir,C.EA.len)));ditP(c)}
/* sa phrase, puis son nom */
function ditP(c){const u=S.p.sc.u,C=C7P,[d,a,b]=P2E.voix,v=u-C.VO,X=TXT[2];if(v>0&&v<d)C.dire(c,X.dit(),doux(v/a)*doux((d-v)/b),508);if(u>C.NO)LB.scene.nom(c,u-C.NO,X.eye(),X.boss(),CHAPTER.color,C.NO+P2E.nom-u)}
/* vrai tant que la scène de fin tient la main */
function sortP(T){const p=S.p,F=p.F,C=C7P,R=p.R;if(S.d.trial||!R||R.k!=='ult'||R.v.nc)return false;const o=R.t0+R.r.t2+P2E.sortie,V=C.VP;
  if(!p.so&&T>=o+P2E.prise){p.so={o};pose2(F,[[T,Object.assign({},F.P(T))],...decale(V.cles,o).filter(k=>k[0]>T+.05)],T);F.av=F.av.concat(decale2(V.av,o));F.grand.relit(T);F.coupe=o+V.cut;F.chocs=F.chocs.concat(decale(V.chocs,o));
    p.sons=p.sons.concat(C.IMP_.sons({bruits:[[C.VT.T0,'vortex',.8],[C.VT.T1,'chaine',1],[6.3,'chaine',.8],[7.5,'chaine',1]].map(([t,son,v])=>({t:o+t,son,v}))})).sort((a,b)=>a[0]-b[0])}
  if(T>=o+C.VT.fin)cartePhase();return true}
const noirSortie=()=>{const p=S.p;return p.so?doux((heureP()-p.so.o-C7P.VT.fin+P2E.noirS)/P2E.noirS):0};
