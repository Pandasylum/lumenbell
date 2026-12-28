/* ---------- phase III, deuxième partie : l'image, dans l'ordre des plans de la planche (partie2.js, scene2) ---------- */
function sceneD(c,t){const p=S.p,F=p.F,C=C7D,I=C.IMP_,U=C.US_,{L,vus,T,fait}=cadreP(c,C,.6);
  /* un sort raté rentre d'où il vient ; un percer manqué ne part pas */for(const o of L){if(p.rate&&o.q.der&&!o.x.rate)o.x.rate=1;o.q.vu=o.x}
  C.lieu2(c,F,T,t);I.dos(c,F,T);I.dev(c,F,T,1);
  const v0=p.vieux;if(v0){const k=1-borne((T-v0.t)/D3T.restes);if(k<=0)p.vieux=null;else{c.save();c.globalAlpha=k;for(const {q,x} of v0.L)if(q.s.reste&&x)q.s.reste(c,T-q.t0,F,x);c.restore()}}
  for(const o of L)if(o.s.reste)o.s.reste(c,p.mort==null?o.u:o.u-Math.max(0,T-p.mort),F,o.x);
  fait(()=>{for(const o of vus)if(o.s.marque)o.s.marque(c,o.u,o.x)});
  C.corps2(c,F,T,t);
  fait(()=>{for(const o of vus)if(o.s.dos)o.s.dos(c,o.u,o.x)});
  const v=F.v=veilleurP(c,t,T),b=p.mort==null&&F.beats.find(b=>T>b.t-.25&&T<b.t1+1);
  /* le sort nous traverse : notre silhouette y reste lisible */if(F._tb===T||b&&b.tot&&T>=b.t1)U.silhouette(c,h=>veilleurP(h,t,T));if(b)U.garde(c,T,b);
  I.dev(c,F,T);fait(()=>devantP(c,C,vus,T,v));p.coups=p.coups.filter(h=>T-h<2);C.SL.avant(c,t)}
