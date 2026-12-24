/* Vharos veille : où il se tient, ce qui le fait réagir. Un geste sans appui ne le fait jamais réagir (il ne juge pas qui n'essaie pas).
   VT : secondes ; PL : ses places dans la cour, s = 1 il regarde à droite, -1 à gauche. Loin des murs : sa robe ne touche ni plinthe ni poteau */
const VEILLE=window.VEILLE=(()=>{const {cl,ez}=LB.vol,PL={grange:{x:900,z:40,s:-1},porte:{x:130,z:20,s:1}},VT={place:'grange',taille:.92,apres:.35,oui:1.500,non:1.700,front:2.600,barbe:2.800,serie:3},w=(u,d,m,n)=>ez(u/m)*(1-ez((u-d+n)/n));
let vu=null,juge=false,suite=0,G=null;
/* fin du geste : réussi, raté, ou rien encore */
function lit(J){const r=[].concat(J.res),fait=r.every(x=>x);if(J.g==='jump'?J.res2:fait){const ok=r.every(x=>x&&x!=='rate')&&(J.g!=='jump'||J.res2==='ok');return ok?(J.g==='parfait'&&r.every(x=>x==='parfait')?'parfait':'oui'):'non'}return J.touche>0?'non':null}
function suit(J){if(vu!==J){vu=J;juge=false}if(juge||!J.app.length)return;const q=lit(J);if(!q)return;juge=true;const t=J.b+J.u+VT.apres;
  suite=q==='non'?Math.min(suite,0)-1:Math.max(suite,0)+1;const k=q==='parfait'||suite>=VT.serie?'barbe':q==='oui'?'oui':suite<=-VT.serie?'front':'non';if(k==='barbe'||k==='front')suite=0;G={k,t}}
function peint(c,J,t,fixe){if(!VJ.Q.tete)VJ.init();if(fixe)G=null;else suit(J);const L=PL[VT.place],o={s:VT.taille*COUR_D.F(L.z)},u=G?J.b+J.u-G.t:-1,d=G?VT[G.k]:0;
  if(u>0&&u<d){if(G.k==='oui'){o.hoche=w(u,.75,.22,.35)+.6*w(u-.65,.7,.2,.4)}
    else if(G.k==='non'){const a=w(u,d,.35,.5);o.clos=a;o.hoche=.7*a;o.soupir=a}
    else if(G.k==='front'){const a=w(u,d,.5,.6);o.front=a;o.clos=cl(a*1.500);o.soupir=a}
    else{const a=w(u,d,.55,.6);o.barbe=a;o.sour=a;o.tete=.04*a}}
  o.rx=.7*Math.sin(t*.8);const p=COUR_D.P(L.x,L.z,0);c.save();c.translate(p[0],p[1]);c.scale(L.s,1);VJ.dessine(c,0,0,t,o);c.restore()}
return{VT,PL,peint,force(k,J){G={k,t:J.b+J.u}},get G(){return G}}})();
