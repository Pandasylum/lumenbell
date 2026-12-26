/* ---------- LB.flot : un sort soufflé, la seconde façon de lire un tenir (docs/GRAMMAIRE-SORTS.md ; Kevin, 23 déc. 2026, 22 h 33) ----------
   Il vient du boss, touche le bord du dôme, l'épouse par-dessus et s'en va derrière lui ; rien n'entre. Sans dôme, il traverse le Veilleur.
   Commun au brame et à la charge du cerf (C3) et à l'encre du requin (C4) : seule la matière change. X, Y : pied du dôme ; R : son rayon ; D : durées du vol, du passage sur le dôme, de la sortie.
   passe : sans dôme, ce qui sort de la source est sur le Veilleur ce temps après le bord du dôme, à l'heure où le coup compte ; absent, il traverse d'un pas égal.
   l : couloir (0 au ras du dôme, 1 le plus haut), ep : épaisseur du flot, a : âge en s depuis la source, k : dôme (1 levé, 0 absent). */
LB.flot=(X,Y,R,D,passe)=>{const lp=(a,b,k)=>a+(b-a)*k,cos=Math.cos,sin=Math.sin,BAS=-2.42,fin=D[0]+D[1]+D[2],
  bz=(a,b,c,d,t)=>{const v=1-t,p=v*v*v,q=3*v*v*t,r=3*v*t*t,s=t*t*t;return[p*a[0]+q*b[0]+r*c[0]+s*d[0],p*a[1]+q*b[1]+r*c[1]+s*d[1]]};
  const sur=(S,l,ep,a,Z)=>{const r=R+7+l*ep,a0=-.3-.95*l;
    if(a<D[0]){const C=[X+cos(a0)*r,Y+sin(a0)*r],d=Math.hypot(C[0]-S[0],C[1]-S[1]),z=Math.min(64,d*.36);return bz(S,[lp(S[0],C[0],.4),lp(S[1],C[1],.4)-10],[C[0]-sin(a0)*z,Math.min(Y-5,C[1]+cos(a0)*z)],C,a/D[0])}
    if(a<D[0]+D[1]){const g=lp(a0,BAS,(a-D[0])/D[1]);return[X+cos(g)*r,Y+sin(g)*r]}
    const E=[X+cos(BAS)*r,Y+sin(BAS)*r];return bz(E,[E[0]+sin(BAS)*80,E[1]-cos(BAS)*80],[Z[0]+200,Z[1]],Z,Math.min(1,(a-D[0]-D[1])/D[2]))};
  /* part du trajet sans dôme parcourue à l'âge a */
  const part=(S,a)=>{if(passe==null)return Math.min(1,a/fin);let x=0,y=1;for(let i=0;i<14;i++){const m=(x+y)/2;bz([S[0],0],[lp(S[0],X+40,.62),0],[X-20,0],[X-R-340,0],m)[0]>X+18?x=m:y=m}const c=D[0]+passe;return a<c?x*a/c:Math.min(1,x+(1-x)*(a-c)/(fin-c))};
  return{D,fin,R,X,Y,
    chemin:(S,l,ep,a,k)=>{const Z=[X-R-340,Y-16-l*(30+ep*.75)];if(k>=1)return sur(S,l,ep,a,Z);
      const h=Y-30-l*Math.min(ep,95),q=bz(S,[lp(S[0],X+40,.62),lp(S[1],h,.8)],[X-20,h+16],Z,part(S,a));if(k<=0)return q;const p=sur(S,l,ep,a,Z);return[lp(q[0],p[0],k),lp(q[1],p[1],k)]},
    /* aspiré : k de 0 (sur le flot) à 1 (rangé en c, dans la boule), en vrille ; du bord droit, jamais à travers le dôme */
    happe:(p,B,c,k)=>{const dx=p[0]-B[0],dy=p[1]-B[1],d=Math.hypot(dx,dy),g=Math.pow(k,1.2),b=Math.atan2(dy,dx)-2.6*g,r=d*(1-g);return[B[0]+cos(b)*r+(c[0]-B[0])*g,B[1]+sin(b)*r+(c[1]-B[1])*g]},
    /* une lame effilée le long de points [x, y, demi-largeur] */
    lame:(c,P,q,col)=>{const n=P.length;if(n<3)return;c.fillStyle=col;c.beginPath();for(const sd of[1,-1])for(let j=0;j<n;j++){const i=sd>0?j:n-1-j,a=P[Math.max(0,i-1)],b=P[Math.min(n-1,i+1)],x=b[0]-a[0],y=b[1]-a[1],m=Math.hypot(x,y)||1,e=P[i][2]*q*sd;j||sd<0?c.lineTo(P[i][0]-y/m*e,P[i][1]+x/m*e):c.moveTo(P[i][0]-y/m*e,P[i][1]+x/m*e)}c.closePath();c.fill()}}};
