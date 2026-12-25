/* ---------- Chapitre VII · The First Bell : le sommet vide (salle de la planche c7-sommet) ----------
   Choix de Kevin, 25 déc. 2026 : « juste la lune ? Sans Ombre mais une fumée lègere qui sort du sol ? ». Personne. La lune entière dans l'arche ; une fumée fine sort des joints de la dalle, monte en se tordant et passe devant la lune.
   La grande cloche, dans l'axe du puits : son bas dépasse du haut de l'écran, à contre-jour, presque immobile, loin du titre et des boutons de langue. À juger avec ou sans (window.CLOCHE). */
const M7_T={y:412,vue:{x:513,y:318},cloche:{k:.74,y:97,fond:'#10132f',rive:'#f6ead2'},lent:.13,
  /* fumerolles : pied (X, Z au sol de la salle), hauteur, dérive, largeur, force, retard */
  f:[[-118,34,300,46,17,.8,.1],[-62,-44,215,-26,13,.6,.45],[-14,52,345,-34,21,1,.0],[40,-30,250,40,14,.65,.7],[92,40,320,-58,18,.85,.3],[150,-6,205,30,12,.55,.85]]};
LB.menuScene('mScene',A=>{const {cl,ez,lp}=MENU7,V=M7_T.vue;let x=168,br=null,nuit=null,bell=null;
  PR.init();SL.init({ferme:1});
  const teinte=(c,y0,y1,rgb,a)=>{const g=c.createLinearGradient(0,y0,0,y1);for(const [u,k] of [[0,0],[.07,1],[.4,.72],[.75,.3],[1,0]])g.addColorStop(u,`rgba(${rgb},${a*k})`);return g},
    trace=(c,G)=>{const n=G.length;c.beginPath();c.moveTo((G[n-1][0]+G[0][0])/2,(G[n-1][1]+G[0][1])/2);for(let j=0;j<n;j++){const g=G[j],h=G[(j+1)%n];c.quadraticCurveTo(g[0],g[1],(g[0]+h[0])/2,(g[1]+h[1])/2)}c.fill()};
  /* une fumerolle : un voile mince qui se vrille ; il se montre de face, puis de profil, ses bords roulent, et il s'efface en haut */
  function fumerolle(c,t,[X,Z,h,dx,w,f,q]){const [px,py,s]=SL.pj(785+X,0,Z),H=h*s,v=t*M7_T.lent,N=40,P=[],souffle=.78+.22*Math.sin(t*.31+q*9);
    for(let j=0;j<=N;j++){const u=j/N,o=Math.pow(u,.75),X_=px+dx*Math.pow(u,1.5)+(Math.sin(u*7.5-v*7+q*9)*17+Math.sin(u*15-v*11+q*5)*6*(1-.4*u))*o,W=w*s*(.16+1.25*Math.pow(u,.8)),vr=Math.cos(u*7.4-v*5+q*7);P.push([X_,py-H*u,W*vr,W,u])}
    const roule=(p,k)=>1+.3*Math.sin(p[4]*17-v*13+q*4+k)*p[4],pan=(a,b,al,rgb)=>{c.fillStyle=teinte(c,py,py-H,rgb,al*f*souffle);trace(c,[...P.map(p=>[p[0]+a(p),p[1]]),...P.map(p=>[p[0]+b(p),p[1]]).reverse()])};
    pan(p=>-p[3]*1.25*roule(p,0)-3,p=>p[3]*1.2*roule(p,2)+3,.13,'112,122,184');pan(p=>-p[3]*.8*roule(p,1),p=>p[3]*.75*roule(p,3),.17,'108,118,182');pan(p=>-p[2]*.95,p=>p[2]*.55,.34,'104,114,178');
    pan(p=>-p[2]*.95-.8,p=>-p[2]*.62+.8,.42,'158,168,218');pan(p=>p[2]*.42-.5,p=>p[2]*.6+.6,.34,'92,102,168')}
  /* au ras de la dalle, la fumée s'étale avant de monter : nappes minces couchées, étirées, qui glissent vers le dehors */
  function nappe(c,t){for(let i=0;i<16;i++){const v=(t/17+i/16)%1,a=i*2.4,r=40+v*190,[px,py,s]=SL.pj(785+Math.cos(a)*r,0,Math.sin(a)*r*.8),al=.3*Math.sin(Math.PI*v),L=(46+60*v)*s;c.save();c.translate(px,py-5);c.rotate(.05*Math.sin(t*.4+i));c.scale(L,7+5*v);const g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,`rgba(176,186,228,${al})`);g.addColorStop(.6,`rgba(150,160,212,${al*.4})`);g.addColorStop(1,'rgba(150,160,212,0)');c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore()}}
  return{max:160,
    build(){x=MENU7.place(A);br=A.brume('176,184,224',3,440,60,14,.26);nuit=MENU7.nuit('10,14,44',.5);
      const B=M7_T.cloche,X=785-V.x+480;bell=MENU7.ombre(A,c=>{c.translate(X,B.y-219*B.k);c.scale(B.k,B.k);S7.sonne(c,0,0)},{x0:X-130,x1:X+130,y0:-10,y1:170,k:2.4,fond:B.fond,rive:B.rive,dx:-1,dy:-1.2,a:.5,mat:.4})},
    libere(){br=nuit=bell=null},
    lent(c,t,R){c.save();SL.cx=V.x;c.translate(480-V.x,270-V.y);SL.fond(c,t*.6,{t:t*.6},{sc:0,toile:0,vide:1});SL.rais(c,t,{t});nappe(c,t);if(window.CLOCHE!==false){const X=785,Y=-150+V.y-270;c.save();c.translate(X,Y);c.rotate(.011*Math.sin(t*.7));c.translate(-X,-Y);c.translate(V.x-480,V.y-270);A.pose(bell,0,0);c.restore()}
      M7_T.f.slice().sort((a,b)=>a[1]-b[1]).forEach(f=>fumerolle(c,t,f));SL.avant(c,t,1);c.restore();
      A.file(br,R?0:t,404,3,2,.7,9);c.drawImage(nuit,0,0,960,540)},
    vif(c,t,R){MENU7.veilleur(c,x,M7_T.y,t,R,'10,12,36')}}});
