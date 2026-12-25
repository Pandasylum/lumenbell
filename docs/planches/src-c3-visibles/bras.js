/* Rage 1 du chef : les bras-racines partent du sol, au pied de la masse, et poussent d'un seul mouvement.
   Le code du jeu (37-chef-sorts.js, « LES BRAS-RACINES ») est repris tel quel ; seules ces lignes changent. k garde son sens (0 : ancien départ, 1 : griffe) ; le pied va de -F à 0. */
const fs=require('fs'),path=require('path');
module.exports=()=>{
  const src=fs.readFileSync(path.join(__dirname,'../../../chapters/ch3-hollow-roots/src/js/37-chef-sorts.js'),'utf8'),a=src.indexOf('/* ================= RAGE 1 : LES BRAS-RACINES'),b=src.indexOf('/* ================= LE VORTEX DE LA PHASE II');
  let s=src.slice(a,b);const R=(x,y,n)=>{const m=s.split(x).length-1;if(m!==(n||1))throw new Error('bras : '+m+' fois '+x.slice(0,90));s=s.split(x).join(y)};
  /* le tronc épaissit jusqu'au sol */
  R("const wM=(A,k)=>A.w*mx(31,12.5,Math.pow(k,.8))*","const wM=(A,k)=>A.w*mx(31,12.5,Math.pow(Math.max(0,k),.8))*(1+1.15*Math.pow(Math.min(1,Math.max(0,-k)/.3),1.7))*");
  R("a._nv)return a._nv","a._nv2)return a._nv2");
  /* le pied : la courbe se prolonge vers la terre, dans le même élan */
  R("return a._nv={A,E,P,D}}",`const S0=P[0],d0=D[0],h=GY+3-S0[1],c0=[S0[0]-d0[0]/Math.abs(d0[1])*h*.52,S0[1]+h*.52],f0=[c0[0]+(c0[0]-S0[0])*.35,GY+3],LF=Math.hypot(f0[0]-S0[0],f0[1]-S0[1]);
    let LA=0;for(let j=1;j<=N;j++)LA+=Math.hypot(P[j][0]-P[j-1][0],P[j][1]-P[j-1][1]);const M=Math.max(6,Math.round(N*LF/LA)),PP=[];for(let j=0;j<M;j++)PP.push(bz2(f0,c0,S0,j/M));P.unshift(...PP);D.length=0;
    for(let j=0;j<P.length;j++){const p=P[Math.max(0,j-1)],q=P[Math.min(P.length-1,j+1)],l=Math.hypot(q[0]-p[0],q[1]-p[1])||1;D.push([(q[0]-p[0])/l,(q[1]-p[1])/l])}
    return a._nv2={A,E,P,D,F:M/N,B:f0}}`);
  R("const {A,E,P,D}=G,B=BR[b],Q=[],Z=[],n=Math.max(8,Math.round(N*u)),K0=mx(.8,.885,pl),td=lire(D,N*u);","const {A,E,P,D,F}=G,U=u+F,B=BR[b],Q=[],Z=[],n=Math.max(8,Math.round(N*U)),K0=mx(.8,.885,pl),td=lire(D,N*U);");
  R("const v=j/n,k=v*u,p=lire(P,k*N),d=lire(D,k*N)","const v=j/n,k=v*U-F,p=lire(P,(k+F)*N),d=lire(D,(k+F)*N)");
  R("*Math.min(1,.45+k*4):0;let","*Math.min(1,Math.max(.62,.45+k*4)):0;let");
  /* plus de brins ouverts dans le vide : au ras du sol, chaque brin devient une racine qui s'ancre dans la terre */
  R("if(k<.17&&b){const e=Math.pow(1-k/.17,1.5),s=[0,-1,1,-.55,.6][b];x+=nx*s*46*e-d[0]*-10*e;y+=ny*s*46*e+Math.abs(s)*16*e*e}","{const z=GY+3-p[1];if(z<46&&k<0&&b){const e=Math.pow(1-z/46,1.6),s=[0,-1,1,-.6,.62][b];x+=s*44*e*A.w;y=Math.min(GY+6+Math.abs(s)*3,mx(y,p[1]+6*e,e))}}");
  R("Math.min(1,.35+u*2)","Math.min(1,.4+U*1.6)");R("h=lire(P,N*u*K0)","h=lire(P,N*U*K0)");
  R("const w=v=>{const k=v*u,","const w=v=>{const k=v*U-F,");
  R("if(b&&k<.1)g*=.12+.88*Math.pow(k/.1,.7);if(!b&&k<.07)g*=.4+.6*k/.07;","if(k<0&&b){g*=1+.5*Math.min(1,-k/F);const z=(k+F)/F;if(z<.22)g*=.2+.8*Math.pow(z/.22,.7)}");
  R("const at=k=>k>=u?null:lire(M.Q,k/u*M.n),dir=k=>lire(G.D,k*N)","const at=k=>k>=u?null:lire(M.Q,(k+G.F)/(u+G.F)*M.n),dir=k=>lire(G.D,(k+G.F)*N)");
  /* l'ombre : au pied, dans la masse */
  R("p1=lire(G.P,N*.2)","p1=lire(G.P,N*(G.F+.06))");R("Math.ceil(.2/u*B.n)","Math.ceil((G.F+.06)/(u+G.F)*B.n)");R("'rgba(5,6,4,.72)'","'rgba(5,6,4,'+.6*cl((u+.2)/.5)+')'");
  R("const p=lire(G.P,k*N),d=lire(D,k*N),W=wM(A,k)*z","const p=lire(G.P,(k+G.F)*N),d=lire(D,(k+G.F)*N),W=wM(A,k)*z");
  R("[[.07,.17],[.2,.31]","[[-.16,-.03],[.05,.17],[.2,.31]");
  R("Q=lig(.02,","Q=lig(-G.F*.8,");
  R("LB.mem.set('c3-bras'","LB.mem.set('c3-bras2'");R("LB.mem.use('c3-bras')","LB.mem.use('c3-bras2')");R("'bras'+i","'brasT'+i");
  R("x1+=70;","x1+=96;");R("terre(q,G,i,1);","terre(q,G,i,1);pied(q,G,i,1);");
  /* la terre soulevée au pied */
  R("  const HT=[];",`  function pied(c,G,i,k){const x0=G.B[0],r=rndS(77+i*5);c.fillStyle='rgba(3,5,2,'+.5*k+')';c.beginPath();c.ellipse(x0,GY+9,74*k,6,0,0,TAU);c.fill();for(let q=0;q<13;q++){const x=x0+((q-6)*10+(r()-.5)*10)*(.5+.5*k),y=GY+5+r()*7,s=(5+r()*8)*k,T=['#17150c','#3a331d','#5b5130'];c.fillStyle=T[0];c.beginPath();c.moveTo(x-s*1.1,y+3);c.lineTo(x-s*.5,y-s);c.lineTo(x+s*.6,y-s*.7);c.lineTo(x+s*1.1,y+3);c.fill();c.fillStyle=T[1];c.beginPath();c.moveTo(x-s*.9,y+2);c.lineTo(x-s*.4,y-s*.9);c.lineTo(x+s*.6,y-s*.6);c.lineTo(x+s*.9,y+2);c.fill();c.fillStyle=T[2];c.beginPath();c.moveTo(x-s*.4,y-s*.9);c.lineTo(x+s*.6,y-s*.6);c.lineTo(x+s*.2,y-s*.1);c.fill()}}
  const HT=[];
  RAM.brasPied=(a,i)=>geo(a,i);`);
  R("RAM.armQ=(c,a,i,u,sap,amb,fall,t)=>{if(u<=0){HT[i]=null;return}","RAM.armQ2=(c,a,i,u,sap,amb,fall,t)=>{if(u==null){HT[i]=null;return}");
  R("p=lire(G.P,N*.5),d=lire(G.D,N*.5)","p=lire(G.P,N*(.5+G.F)),d=lire(G.D,N*(.5+G.F))");
  /* brisé : la moitié plantée dans la masse bascule sur son pied, elle ne tombe plus à travers le sol */
  R("c.translate(0,520*fall*fall*(k?1:.7));c.translate(p[0],p[1]);c.rotate((k?-1:1)*(.6+i*.1)*fall);","if(k){c.translate(0,520*fall*fall);c.translate(p[0],p[1]);c.rotate(-(.6+i*.1)*fall)}else{c.translate(G.B[0],G.B[1]);c.rotate((.5+i*.08)*fall*fall);c.translate(p[0]-G.B[0],p[1]-G.B[1])}");
  R("if(pl>.4)terre(c,G,i,pl);bras(c,G,i,u,op,pl)}","if(pl>.4)terre(c,G,i,pl);bras(c,G,i,u,op,pl);pied(c,G,i,sm((u+G.F)/(G.F*.8)))}");
  R("RAM.armVide=t=>{","RAM.armVide2=t=>{");
  return s};
