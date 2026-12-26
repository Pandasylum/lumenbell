/* ================= Première partie : le Premier, sa marionnette ================= */
/* où les fils le tiennent : la main de l'arme, l'épaule du dos, la tête, la nuque, la main de la chaîne */
const attP=(F,t)=>{const q=corps(F,t);return[q.poi||[q.fer[0],q.fer[1]],q.dos,[q.tete[0]+4,q.tete[1]-26],[q.cou[0]+20,q.cou[1]-6],q.main]};
function scene1(c,F,t,a,D){const V=IMP_.cam(F,t,F.cam?F.cam(t):[1,480,270]);SL.zoom=V[0];SL.cam(c,...V);SL.vent=F.vent?F.vent(t):[0,0];SL.vent=[Math.max(SL.vent[0],IMP_.vent(F,t)),SL.vent[1]];const sx=[...(F.sec||[]),...IMP_.secousse(F)].reduce((m,[h,k])=>{const d=t-h;return d>0&&d<.5?m+Sn(d*70)*k*Math.pow(1-d/.5,2):m},0);c.translate(sx,Math.abs(sx)*.5);
 const s=US_.etat(a,F.um?F.um(t):{});US_.lieu(c,F,t,a,s);IMP_.dos(c,F,t);if(D.fond)D.fond(c);IMP_.dev(c,F,t,1);if(D.marque)D.marque(c);const r=premier(c,F,t,a);US_.fils(c,s,attP(F,t));if(D.mil)D.mil(c,r);const v=veilleur(c,F,t,a);defenses(c,F,t,a,v);IMP_.dev(c,F,t);if(D.dev)D.dev(c,r,v);SL.avant(c,a)}
const PLANS=[{g:'Essai',id:'a',lab:'essai',rate:1,fait:m=>suite(['chaine'],m,{scene:scene1,us:2})},{g:'Essai',id:'a',lab:'essai',rate:1,fait:m=>suite(['rayon'],m,{scene:scene1,us:2})}];
