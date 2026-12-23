/* Planche : les tenirs de la Sans-Fond. Rien n'est touché au moment où il faut tenir : seul le chemin des cloches change, et en Facile la durée.
   Avant et Après gardent les gestes validés de la Sans-Fond (G_SF). */
const MG=(()=>{const cl=NV.cl,lp=NV.lp,S01=(t,a,d)=>cl((t-a)/d),sm=k=>k*k*(3-2*k);
  /* durées à tenir en Facile (s) ; Normal et Difficile : celles du jeu */
  const FACILE={geant:.7,gouffre:.8,eclat:.4,tempete:.35},JEU={geant:1,gouffre:1.2,eclat:.6,tempete:.5};
  const regle=dk=>{const V=X.on&&dk==='easy'?FACILE:JEU;BEACON_FX.dazzle.giant.hold=V.geant;BEACON_FX.gulf.hold=V.gouffre;BEACON_FX.shard.blast=V.eclat;SP.storm.trapTb=SP.storm.trapTa+V.tempete};
  /* cloche-piège : les cloches s'écartent, se referment toutes ensemble autour de lui, puis marquent un arrêt (attente, s) avant le premier coup : le temps de comprendre (Kevin, 23 déc.) */
  const VOL={attente:.35,ferme:.30,ecart:[[-34,-84],[0,-70],[84,-44]]};
  /* rend [place 0..1 vers son poste, écart restant 1..0] ; ta = premier coup */
  const vol=(t,t0,ta,tOut)=>{const f=ta-VOL.attente,z=f-VOL.ferme,a=sm(S01(t,t0,Math.max(.2,z-t0+.12))),d=sm(S01(t,z,VOL.ferme));return[a*(1-sm(S01(t,tOut,.75))),1-d]};
  /* l'ombre des trois cloches glisse sous lui et se resserre : elle remplace le cercle au sol */
  const ombres=(c,D,T,t)=>{T.forEach(q=>{const b=Math.max(0,q.v),x=lp(q.x,D.HXM(),.35),pr=cl(1-q.e);c.save();c.globalAlpha=b*(.16+.34*pr);c.fillStyle='#04141c';c.beginPath();c.ellipse(x,D.G+5,64-18*pr,7+2*pr,0,0,6.2832);c.fill();c.restore()})};
  /* le coup : des lames d'eau ouvertes sortent de la cloche vers lui et s'écrasent sur sa lumière (plus d'anneau fermé autour de lui) */
  const coup=(c,D,q,u)=>{const[mx,my]=q.m,X0=D.IMP.x-30,Y0=D.IMP.y+6,a=Math.atan2(Y0-my,X0-mx),L=Math.max(34,Math.hypot(X0-mx,Y0-my)-34);c.save();c.lineCap='round';
    for(let j=0;j<4;j++){const k=cl(u*1.5-j*.15);if(k<=0||k>=1)continue;const d=L*(1-(1-k)**2),r=24+44*k,e=.98-.22*k,al=(1-k**3)*(1-j*.18),x=mx+Math.cos(a)*(d-r*.8),y=my+Math.sin(a)*(d-r*.8);
      for(let i=0;i<9;i++){const b=a-e+i*2*e/9,g=Math.sin(Math.PI*(i+.5)/9);c.globalAlpha=al*Math.min(1,g*1.3);c.strokeStyle=j%2?'#8fe6df':'#e2fffa';c.lineWidth=(j%2?5:8.5)*g*(1-.45*k)+.6;c.beginPath();c.arc(x,y,r,b,b+2*e/9+.03);c.stroke()}}
    /* éclaboussures : elles repartent vers la cloche et retombent */
    const w=cl((u-.34)/.66);if(w>0&&w<1)for(let i=0;i<18;i++){const b=a+Math.PI+(i-8.5)*.17,v=52+((i*37)%46),x=mx+Math.cos(a)*L+Math.cos(b)*v*w,y=my+Math.sin(a)*L+Math.sin(b)*v*w+74*w*w;c.globalAlpha=(1-w)*.95;c.fillStyle=i%3?'#a9ece6':'#f0fffb';c.beginPath();c.ellipse(x,y,4.6*(1-w)+1,2.2*(1-w)+.7,Math.atan2(Math.sin(b)*v+148*w,Math.cos(b)*v),0,6.2832);c.fill()}
    c.restore()};
  const X={on:true,regle,vol,VOL,ombres,coup,neuf(){G_SF.neuf()}};return X})();
const G_TN=MG;   // MG est un nombre dans le dessin de la phase III
