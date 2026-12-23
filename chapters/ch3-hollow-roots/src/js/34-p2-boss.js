/* ---------- Boss de la P2 : le chef aux ramures. De trois quarts, tourné vers le Veilleur (gauche). Origine : le sol sous ses pieds.
   Ici, le squelette des ramures et l'accès commun (P2, réveil de la P3) ; le dessin est dans 35-chef-corps.js. ---------- */
const CH=(()=>{
  const rot=(p,a)=>[p[0]*Math.cos(a)-p[1]*Math.sin(a),p[0]*Math.sin(a)+p[1]*Math.cos(a)];
  /* ---------- ramures : deux merrains, andouillers aux jointures, mousse pendue. Repère de la tête. ---------- */
  /* merrain = une courbe lisse (rib) ; andouillers = membres de l'égaré. Coordonnées « debout » : le repère annule l'inclinaison de la tête. */
  const BN={base:[-10,-22],pts:[[-36,-50],[-74,-70],[-104,-98],[-116,-136]],w:[24,5],tines:[[.16,-2.85,46,12],[.42,-1.45,72,11],[.68,-1.6,60,9],[1,-2.2,36,6],[1,-1.25,30,5]]};
  const BF={base:[8,-24],pts:[[34,-52],[72,-72],[100,-100],[110,-138]],w:[22,5],tines:[[.18,-2.55,40,11],[.44,-1.75,70,10],[.7,-1.95,58,8],[1,-1.0,32,5],[1,-2.0,28,4.5]]};
  /* ramure proche, blessée par les rages (planche docs/planches/blessures-rages.html) : 1 = brisée à mi-longueur, 2 = arrachée, il reste la souche ; bois frais à la cassure (cas, wf = largeur) */
  const BR=[BN,{base:BN.base,pts:[[-36,-50],[-70,-68],[-90,-84]],w:[24,5],wf:19,cas:1,tines:[[.2,-2.85,46,12],[.62,-1.45,58,11]]},{base:BN.base,pts:[[-18,-33],[-29,-43]],w:[24,5],wf:27,cas:2,tines:[]}];
  /* les deux morceaux tombés, cassure en 0 : 1 = le bout, 2 = le merrain (deb : cassé aussi à la base, w0 = sa largeur) */
  const MOR=[null,{base:[0,0],pts:[[-26,-18],[-50,-52],[-56,-80]],w:[24,5],w0:18,deb:1,tines:[[.12,-1.6,52,9],[1,-2.2,36,6],[1,-1.25,30,5]]},{base:[0,0],pts:[[-22,-16],[-46,-24],[-64,-38]],w:[24,5],w0:27,wf:19,cas:1,deb:1,tines:[[.2,-2.85,46,12],[.62,-1.45,58,11]]}];
  /* o.brk : 0 entière, 1 ou 2 comme ci-dessus */
  const BF2={base:BF.base,pts:[[34,-52],[66,-69],[80,-80]],w:BF.w,wf:17,cas:1,tines:[[.26,-2.55,40,11],[.74,-1.75,56,10]]};const draw=(c,o)=>RAM.chef(c,o,{BN:BR[o.brk|0],BF:(o.brk|0)>1?BF2:BF});
  /* bâton lâché ou posé : talon b, tête du côté de tp */
  const staffDown=(c,b,tp,t)=>{X=c;RAM.staff(c,b,Math.atan2(tp[1]-b[1],tp[0]-b[0]),t,0,0,0)};
  return{draw,morceau:(c,n,x,y,a,s)=>RAM.morceau(c,MOR[n],n,x,y,a,s),staffDown,toG:(o,p)=>{const r=rot(p,-o.lean);return[o.hip[0]+r[0],o.hip[1]+r[1]]}};
})();
