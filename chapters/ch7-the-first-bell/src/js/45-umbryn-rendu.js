/* ---------- phase III, première partie : l'image, dans l'ordre des plans de la planche (partie1.js, scene1) ---------- */
function sceneU(c,t){const p=S.p,F=p.F,C=C7U,I=C.IMP_,U=C.US_,SO=C.SORTS,{L,vus,T,fait}=cadreP(c,C),{s,M,XC,gc,fo}=C.tireU(F,T,t);
  const O=F.opt;F.ba=O.ba?h=>O.ba(h,F):undefined;U.lieu(c,F,T,t,s,{cloche:O.cloche&&(c=>O.cloche(c,T,F))});I.dos(c,F,T);I.dev(c,F,T,1);
  /* le claveau arraché et la brèche restent d'un sort à l'autre ; battus avant qu'il tombe, il ne tombe pas */const ch=L.find(o=>o.q.n==='chaineU');if(ch)ch.s.reste(c,p.mort==null?ch.u:ch.u-Math.max(0,T-p.mort),F,ch.x);else if(F.deja)SO.chaineU.reste(c,-1,F,{});
  fait(()=>{for(const o of vus)if(o.s.marque)o.s.marque(c,o.u,o.x);if(gc>=0&&F.ct.dos)F.ct.dos(c,gc,XC)});
  C.neufs(c,F,T,s,1);U.fils(c,s,M.A,{...fo,cote:0});C.premier(c,F,T,t);U.fils(c,s,M.A,{...fo,cote:1});C.neufs(c,F,T,s);
  fait(()=>{for(const o of vus)if(o.s.dos)o.s.dos(c,o.u,o.x)});
  const v=F.v=veilleurP(c,t,T),b=p.mort==null&&F.beats.find(b=>T>b.t-.25&&T<b.t1+1);
  if(b){/* la colonne nous traverse : notre silhouette y reste lisible */if(b.tot&&T>=b.t1)U.silhouette(c,h=>veilleurP(h,t,T));U.garde(c,T,b)}
  I.dev(c,F,T);fait(()=>devantP(c,C,vus,T,v));p.coups=p.coups.filter(h=>T-h<2);if(p.mort!=null)C.acheve(c,F,T,p.mort+P2T.mort.coup);C.SL.avant(c,t)}
