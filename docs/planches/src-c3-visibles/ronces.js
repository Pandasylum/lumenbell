/* RF : les ronces des rages de la phase I (rageBack, rageFront), même tracé, mêmes instants (VT1, VT1F). Elles poussent en pointe ; le feu les prend par le haut et descend ;
   elles noircissent, rougeoient par leurs gerçures, cassent en tronçons et tombent. TG : la liste de mkTangle ; nk : rameaux par tige ; gros : premier plan */
const RF=(()=>{const {cl,sm,eo,w:fen,lp,HZ,braises}=LB.grands;let K=null;
  const PAL={f:{t:['#080b06','#141b10','#232d1b','#35412a'],l:'214,214,160',a:.36},d:{t:['#161c11','#28321f','#374428','#4b5a36'],l:'214,214,160',a:.36},b:['#070504','#140c07','#26150b','#3b2212']};
  const lisse=(b,k)=>b._l||(b._l=(RAM.kit.spl(b.pts,k)));
  const coupe=(P,a,z)=>{const n=P.length-1,i=Math.round(a*n),j=Math.max(i+1,Math.round(z*n));return P.slice(i,j+1)};
  /* la tige, de a à z (parts de sa longueur) ; pointe : effilée au bout qui pousse ; feuT(u) : secondes depuis que le feu a pris à cet endroit (négatif : intacte) */
  function tige(c,b,a,z,o){const {band,edge}=RAM.kit,L=lisse(b,3),P=coupe(L,a,z),n=P.length-1;if(n<2)return;const at=v=>a+(z-a)*v,ep=(u)=>(b.w0+(b.w1-b.w0)*u)*(1+.05*Math.sin(u*31+b.w0)+.04*Math.sin(u*67)),lon=o.lon||1,
      w=v=>{const g=ep(at(v));return o.pointe?g*Math.pow(Math.min(1,(1-v)*lon/(g*2.6)),.62):g},T=o.T,ft=o.feuT;
    if(b.thorn){const pas=o.gros?46:26,m=Math.floor(b.lg/pas);for(let q=1;q<m;q++){const u=q/m;if(u<=a||u>=z)continue;const i=Math.round((u-a)/(z-a)*n),p=P[i],r=P[Math.min(n,i+1)],e=P[Math.max(0,i-1)],l=Math.hypot(r[0]-e[0],r[1]-e[1])||1,dx=(r[0]-e[0])/l,dy=(r[1]-e[1])/l,s=q%2?1:-1,nx=-dy*s,ny=dx*s,W=w(i/n)*.44;if(W<1.6)continue;const H=(o.gros?17:8)*(.7+.5*HZ(q,b.w0))*Math.min(1,W/(o.gros?9:3)),x=p[0]+nx*W,y=p[1]+ny*W,X1=x+nx*H+dx*H*.8,Y1=y+ny*H+dy*H*.8,k=H*.36;
        c.fillStyle=T[1];c.beginPath();c.moveTo(x-dx*k,y-dy*k);c.quadraticCurveTo(x+nx*H*.6,y+ny*H*.6,X1,Y1);c.quadraticCurveTo(x+nx*H*.4+dx*k,y+ny*H*.4+dy*k,x+dx*k,y+dy*k);c.fill();c.fillStyle=T[3];c.beginPath();c.moveTo(x-dx*k*.6,y-dy*k*.6);c.quadraticCurveTo(x+nx*H*.6,y+ny*H*.6,X1,Y1);c.quadraticCurveTo(x+nx*H*.45,y+ny*H*.45,x,y);c.fill()}}
    band(c,P,w,0,1,T[0]);band(c,P,w,.2,.72,T[1]);band(c,P,w,.44,.42,T[2]);band(c,P,w,.66,.16,T[3]);
    /* écorce : des creux effilés dans le sens de la tige */
    if(b.w0>20)for(let q=0;q<Math.floor(b.lg/34);q++){const u=(q+.5+.4*HZ(q,3))/(b.lg/34);if(u<a+.02||u>z-.12)continue;const i=Math.round((u-a)/(z-a)*n),m=Math.min(n-1,i+3+Math.round(3*HZ(q,5))),z0=(HZ(q,7)-.5)*.62;if(m-i<3)continue;const Q=P.slice(i,m).map((p,j)=>{const r=P[i+j+1],l=Math.hypot(r[0]-p[0],r[1]-p[1])||1,W=w((i+j)/n)*z0;return[p[0]-(r[1]-p[1])/l*W,p[1]+(r[0]-p[0])/l*W]});band(c,Q,v=>4.4*Math.sin(Math.PI*Math.min(1,v+.03)),0,1,'rgba(3,4,2,.55)')}
    c.save();if(o.rim)edge(c,P,w,o.rim,o.gros?1.8:1.3);c.restore();
    if(!ft&&o.rg>0&&n>5){c.strokeStyle='rgba(120,150,60,'+.55*o.rg+')';c.lineCap='round';c.lineWidth=Math.max(1,b.w0*.045);c.beginPath();for(let q=0;q<5;q++){const i=Math.floor(n*(q+.12)/5),j=Math.min(n-2,Math.floor(n*(q+.7)/5));for(let m=i;m<=j;m++){const p=P[m];m===i?c.moveTo(p[0],p[1]):c.lineTo(p[0]+Math.sin(m*2.1)*b.w0*.05,p[1])}}c.stroke()}
    if(!ft)return;
    /* la braise : gerçures courtes, blanches au passage du feu, puis rouges ; le bois autour reste noir */
    const G=Math.max(3,Math.round(b.lg*(z-a)/(o.gros?26:20)));for(let q=0;q<G;q++){const v=(q+.5)/G,u=at(v),d=ft(u);if(d<=0)continue;const vif=Math.exp(-d*2.6),i=Math.round(v*n),L_=2+Math.round(2*HZ(q,b.w0+1)),m=Math.min(n,i+L_),z0=(HZ(q,b.w0+2)-.5)*.66;if(m-i<2)continue;
      const Q=P.slice(i,m+1).map((p,j)=>{const r=P[Math.min(n,i+j+1)],e=P[Math.max(0,i+j-1)],l=Math.hypot(r[0]-e[0],r[1]-e[1])||1,W=w((i+j)/n)*(z0+(HZ(q*7+j,4)-.5)*.2);return[p[0]-(r[1]-e[1])/l*W,p[1]+(r[0]-e[0])/l*W]}),g=Math.min(1,d*9)*(o.gros?1:.62)*Math.min(1,b.w0/40+.3),on=v=>Math.sin(Math.PI*Math.min(1,v+.03)),bat=.8+.2*Math.sin(TN*9+q);
      band(c,Q,v=>9*g*on(v),0,1,'rgba(150,46,14,'+(.55+.4*vif)*bat+')');band(c,Q,v=>5*g*on(v),0,1,'rgba(240,'+Math.round(110+90*vif)+',40,'+(.6+.4*vif)*bat+')');if(vif>.25)band(c,Q,v=>2.4*g*on(v),0,1,'rgba(255,240,190,'+vif+')')}
    /* le dessus éclairé par ses propres flammes */
    const i0=Math.round(n*cl((o.front-a)/(z-a)));if(n-i0>2)RAM.k2&&(()=>{const Q=P.slice(i0),m=Q.length-1;c.strokeStyle='rgba(255,150,60,.55)';c.lineWidth=o.gros?2:1.2;c.lineJoin='round';c.beginPath();Q.forEach((p,j)=>{const r=Q[Math.min(m,j+1)],e=Q[Math.max(0,j-1)],l=Math.hypot(r[0]-e[0],r[1]-e[1])||1;let nx=-(r[1]-e[1])/l,ny=(r[0]-e[0])/l;if(ny>0){nx=-nx;ny=-ny}const W=w((i0+j)/n)*.47;j?c.lineTo(p[0]+nx*W,p[1]+ny*W):c.moveTo(p[0]+nx*W,p[1]+ny*W)});c.stroke()})()}
  /* le feu : des langues à large pied, prises dans la tige, derrière le bois ; le bois noir reste devant, une langue sur six le lèche par-devant. h_ : le haut du monde, vu de la tige (elle peut tomber) */
  function flammes(c,b,a,z,ft,gros,k,dev,h_){const P=lisse(b,3),n=P.length-1,pas=gros?25:19,G=Math.max(2,Math.round(b.lg*(z-a)/pas)),L=[],[hx,hy]=h_||[0,-1];
    for(let q=0;q<=G;q++){if((q%6===3)!==dev)continue;const u=a+(z-a)*(q+.7*(HZ(q,b.w0+6)-.5))/G;if(u<a||u>z)continue;const d=ft(u);if(d<=0)continue;
      const i=Math.round(u*n),W=b.w0+(b.w1-b.w0)*u,g=HZ(q,b.w0),e=eo(Math.min(1,d/.16))*(.5+.5*Math.exp(-d*1.1)),bat=.84+.16*Math.sin(TN*(11+5*g)+q*2.3),H=(gros?34+W*(.55+1.9*g*g):12+W*(.8+2.6*g*g))*e*k*bat*(dev?.75:1),
        dm=(gros?17:10)*(1+.6*g)*(b.lg/n>0?n/b.lg:1),i0=Math.max(0,Math.round(i-dm)),i1=Math.min(n,Math.round(i+dm)),A=P[i0],B=P[i1];if(i1-i0<1)continue;
      /* le pied : le long de la tige si elle est couchée, en travers et caché derrière le bois si elle est droite ; la langue monte toujours */
      const l=Math.hypot(B[0]-A[0],B[1]-A[1])||1,s=q%2?1:-1,tx=(B[0]-A[0])/l,ty=(B[1]-A[1])/l,nx=-ty*s,ny=tx*s,m=nx*hx+ny*hy,ec=m<-.3?0:.26,v=Math.hypot(hx+nx*ec,hy+ny*ec),vx=(hx+nx*ec)/v,vy=(hy+ny*ec)/v,cr=ty*vx-tx*vy,pr=Math.abs(cr),sg=cr<0?-1:1,D=l*.5*pr*sg,k_=W*.34*(1-pr),ex=tx*D-vy*k_,ey=ty*D+vx*k_,o=dev?0:W*(m<-.3?-.1:.24),M=[P[i][0]+nx*o,P[i][1]+ny*o];
      L.push([M,ex,ey,vx,vy,H+W*.4,(q%2?1:-1)*.13+Math.sin(TN*7+q*1.9)*.13])}
    for(const [col,la,ha]of[['#c4531a',1,1],['#f0912e',.72,.72],['#ffd987',.4,.42]]){c.fillStyle=col;c.beginPath();for(const [M,ex,ey,vx,vy,H,on]of L){const h=H*ha,g=(e,f,j)=>[M[0]+ex*la*e+vx*h*f-vy*on*h*j,M[1]+ey*la*e+vy*h*f+vx*on*h*j],p=g(-1,0,0),r=g(1,0,0),p1=g(-1.5,.3,-.5),p2=g(-.5,.6,-1.2),T=g(0,1,1),r2=g(.55,.62,-.7),r1=g(1.6,.34,-.4);
        c.moveTo(p[0],p[1]);c.bezierCurveTo(p1[0],p1[1],p2[0],p2[1],T[0],T[1]);c.bezierCurveTo(r2[0],r2[1],r1[0],r1[1],r[0],r[1]);c.closePath()}c.fill()}}
  /* g : âge de la pousse ; v : secondes depuis le départ du contre (null : aucun) ; fin : dernier assaut ; fall : secondes depuis le coup */
  function peint(c,TG,nk,g,o){const gros=o.gros,pal=PAL[gros?'f':'d'];
    for(let m=0;m<TG.length;m+=nk+1){const A=TG[m],kids=TG.slice(m+1,m+1+nk);for(const b of[A,...kids])if(b.lg==null){b.lg=0;for(let i=1;i<b.pts.length;i++)b.lg+=Math.hypot(b.pts[i][0]-b.pts[i-1][0],b.pts[i][1]-b.pts[i-1][1])}
      const pris=o.v==null?null:o.v-(o.fin?.8:.66)-A.t0*.3,ftA=pris==null||pris<=0?null:u=>pris-(1-u)*.42,front=pris==null?1:1-cl(pris/.42),
        kf=j=>gros?[.5,.78][j]:.55,ftK=j=>ftA?u=>ftA(kf(j))-u*.12:null;
      const pousse=b=>{const rv=cl((g-b.t0)/b.dur);return 1-Math.pow(1-rv,1.35)};
      const une=(b,a,z,ft,fr)=>{const rv=pousse(b);if(rv<=.02)return;const zz=Math.min(z,rv),pris_=ft&&ft(b===A?1:0)>0;tige(c,b,a,zz,{pointe:z>=1,lon:(zz-a)*b.lg,T:pris_&&fr<.5?PAL.b:pal.t,rim:pris_?.14:pal.a,rg:o.rg,gros,feuT:pris_?ft:null,front:fr})};
      if(!(o.fall>0)){const fe=dev=>{if(ftA){kids.forEach((b,j)=>flammes(c,b,0,1,ftK(j),gros,.6,dev));flammes(c,A,0,1,ftA,gros,1,dev)}};fe(false);kids.forEach((b,j)=>une(b,0,1,ftK(j),0));une(A,0,1,ftA,front);fe(true);continue}
      /* il casse au milieu et bascule vers le dehors, loin du Veilleur : le pied pivote dans la terre, le haut plie à la cassure et suit en retard */
      const f=Math.max(0,o.fall-(m/(nk+1))*.05),P=lisse(A,3),n=P.length-1,sg=A.pts[0][0]<480?-1:1,CU=.56,iC=Math.round(CU*n),B0=P[0],C0=P[iC],al=gros?1:1-sm(cl((f-.55)/.5)),bas_=(gros?1.5:1.45)*Math.pow(cl(f/(gros?.95:.75)),2.1),pli=.55*sm(cl(f/.3))*(1-.4*cl(f/.9));if(al<=0||gros&&f>.98)continue;
      for(const q of[1,0]){const a=q?CU:0,z=q?1:CU,an=sg*(bas_-(q?pli:0)),ha=[-Math.sin(an),-Math.cos(an)],cu=(b,x,y,ft,fr)=>{if(ft)flammes(c,b,x,y,ft,gros,.85,false,ha);une(b,x,y,ft,fr);if(ft)flammes(c,b,x,y,ft,gros,.85,true,ha)};c.save();c.globalAlpha*=al;c.translate(B0[0]+sg*(gros?170*f*f:0),B0[1]+(gros?60*f*f:0));c.rotate(sg*bas_);c.translate(-B0[0],-B0[1]);if(q){c.translate(C0[0],C0[1]);c.rotate(-sg*pli);c.translate(-C0[0],-C0[1])}
        kids.forEach((b,j)=>{if((kf(j)>=CU)===!!q)cu(b,0,1,ftK(j),0)});cu(A,a,z,ftA,front);
        {/* la cassure : échardes, cœur encore rouge */const s=q?-1:1,r=C0,y=P[iC-1],l=Math.hypot(r[0]-y[0],r[1]-y[1])||1,ux=(r[0]-y[0])/l*s,uy=(r[1]-y[1])/l*s,W=(A.w0+(A.w1-A.w0)*CU)*.5*Math.min(1,f/.08);for(let j=-3;j<=3;j++){const o_=(j+.7*(HZ(j+9,m+q)-.5))/3.3*W,h=W*(.12+.75*Math.pow(HZ(j+4,m+q),2)),bx=r[0]-uy*o_-ux*W*.35,by=r[1]+ux*o_-uy*W*.35,k=W*(.22+.2*HZ(j+14,m+q));c.fillStyle=j%2?'#1c0e06':'#4a1c0a';c.beginPath();c.moveTo(bx-uy*k,by+ux*k);c.lineTo(bx+ux*h,by+uy*h);c.lineTo(bx+uy*k,by-ux*k);c.fill();if(j%2)continue;c.fillStyle='#e0762a';c.beginPath();c.moveTo(bx-uy*k*.4,by+ux*k*.4);c.lineTo(bx+ux*h*.7,by+uy*h*.7);c.lineTo(bx+uy*k*.3,by-ux*k*.3);c.fill()}}c.restore()}
      braises(c,C0[0],C0[1],f,gros?16:7,gros?130:70,m*7,-Math.PI/2,3.4,1)}}
  return{peint}})();
