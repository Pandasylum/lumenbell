/* ---------- scène du menu : le sommet vide sous la lune (planche validée docs/planches/menus-c5-c7.html, décision 2026-12-25-menus-c5-c7.md) ----------
   Personne : ni Premier, ni cloche, ni portrait, « justement, ça fait partie de la découverte » (Kevin). La lune entière dans l'arche, le trône vide ; une fumée fine sort des joints de la dalle, monte en se tordant et passe devant la lune.
   La salle (images/menu) et ce qui est derrière (images/menu-loin, rangé en bandes) sont peintes d'avance par tools/c7_menu.py ; le reste est dessiné par C7N (60-menu-dessin.js). Tant qu'elles n'arrivent pas : la nuit seule.
   Le décor est remonté (vue.y) : la rencontre du mur et du sol passe derrière le Veilleur, il pose les pieds sur la dalle comme en jeu. */
const M7N={y:412,vue:{x:470,y:318},lent:.13,images:['menu','menu-loin'],nuit:'#0a0e28',encore:120,
  titre:[120,-62,720,389],   /* la même nuit, resserrée derrière le titre : bannières et médaillons clairs y passent */
  salle:.75,   /* sur téléphone, la salle est gardée à cette part de sa définition : celle de la scène (LB.MENU_SCENE_T.S) */
  /* bande de images/menu-loin -> [x, y, largeur, hauteur], donnés par tools/c7_menu_cuire.js */
  bandes:{ciel:[0,0,1690,481],tours:[0,483,1950,255],n0:[0,740,1500,164],n1:[0,906,1500,126],n2:[0,1034,1500,86]},
  /* fumerolles : pied (X, Z au sol de la salle), hauteur, dérive, largeur, force, retard */
  f:[[-62,-44,215,-26,13,.6,.45],[-118,34,300,46,17,.8,.1],[40,-30,250,40,14,.65,.7],[150,-6,205,30,12,.55,.85],[92,40,320,-58,18,.85,.3],[-14,52,345,-34,21,1,.0]].sort((a,b)=>a[1]-b[1])};
LB.menuScene('mScene',A=>{const {SL,MENU7}=C7N,V=M7N.vue;let x=168,br=null,nuit=null,pret=false,veut=false,att=0;
  /* les deux images, demandées à chaque ouverture ; prêtes, la scène les garde et les rendra elle-même */
  const coupe=(e,[X,Y,w,h],k)=>{const n=document.createElement('canvas');n.width=Math.round(w*k);n.height=Math.round(h*k);n.getContext('2d').drawImage(e,X,Y,w,h,0,0,n.width,n.height);return n};
  function attend(){att=0;if(!veut||pret)return;if(!M7N.images.every(IMAGES.pret)){M7N.images.forEach(IMAGES.charge);att=setTimeout(attend,M7N.encore);return}
    const [a,e]=M7N.images.map(IMAGES.prends),I={salle:a};if(!LB.pc){I.salle=coupe(a,[0,0,a.width,a.height],M7N.salle);LB.mem.zero(a)}for(const n in M7N.bandes)I[n]=coupe(e,M7N.bandes[n],1);LB.mem.zero(e);SL.init(I);pret=true;
    if(LB.motion.reduced())dispatchEvent(new Event('resize'))/* image fixe : la redemander, une fois */}
  const teinte=(c,y0,y1,rgb,a)=>{const g=c.createLinearGradient(0,y0,0,y1);for(const [u,k] of [[0,0],[.07,1],[.4,.72],[.75,.3],[1,0]])g.addColorStop(u,`rgba(${rgb},${a*k})`);return g},
    trace=(c,G)=>{const n=G.length;c.beginPath();c.moveTo((G[n-1][0]+G[0][0])/2,(G[n-1][1]+G[0][1])/2);for(let j=0;j<n;j++){const g=G[j],h=G[(j+1)%n];c.quadraticCurveTo(g[0],g[1],(g[0]+h[0])/2,(g[1]+h[1])/2)}c.fill()};
  /* une fumerolle : un voile mince qui se vrille ; il se montre de face, puis de profil, ses bords roulent, et il s'efface en haut */
  function fumerolle(c,t,[X,Z,h,dx,w,f,q]){const [px,py,s]=SL.pj(785+X,0,Z),H_=h*s,v=t*M7N.lent,N=40,P=[],souffle=.78+.22*Math.sin(t*.31+q*9);
    for(let j=0;j<=N;j++){const u=j/N,o=Math.pow(u,.75),X_=px+dx*Math.pow(u,1.5)+(Math.sin(u*7.5-v*7+q*9)*17+Math.sin(u*15-v*11+q*5)*6*(1-.4*u))*o,L=w*s*(.16+1.25*Math.pow(u,.8)),vr=Math.cos(u*7.4-v*5+q*7);P.push([X_,py-H_*u,L*vr,L,u])}
    const roule=(p,k)=>1+.3*Math.sin(p[4]*17-v*13+q*4+k)*p[4],pan=(a,b,al,rgb)=>{c.fillStyle=teinte(c,py,py-H_,rgb,al*f*souffle);trace(c,[...P.map(p=>[p[0]+a(p),p[1]]),...P.map(p=>[p[0]+b(p),p[1]]).reverse()])};
    pan(p=>-p[3]*1.25*roule(p,0)-3,p=>p[3]*1.2*roule(p,2)+3,.13,'112,122,184');pan(p=>-p[3]*.8*roule(p,1),p=>p[3]*.75*roule(p,3),.17,'108,118,182');pan(p=>-p[2]*.95,p=>p[2]*.55,.34,'104,114,178');
    pan(p=>-p[2]*.95-.8,p=>-p[2]*.62+.8,.42,'158,168,218');pan(p=>p[2]*.42-.5,p=>p[2]*.6+.6,.34,'92,102,168')}
  /* au ras de la dalle, la fumée s'étale avant de monter : nappes minces couchées, étirées, qui glissent vers le dehors */
  function nappe(c,t){for(let i=0;i<16;i++){const v=(t/17+i/16)%1,a=i*2.4,r=40+v*190,[px,py,s]=SL.pj(785+Math.cos(a)*r,0,Math.sin(a)*r*.8),al=.3*Math.sin(Math.PI*v),L=(46+60*v)*s;c.save();c.translate(px,py-5);c.rotate(.05*Math.sin(t*.4+i));c.scale(L,7+5*v);const g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,`rgba(176,186,228,${al})`);g.addColorStop(.6,`rgba(150,160,212,${al*.4})`);g.addColorStop(1,'rgba(150,160,212,0)');c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore()}}
  return{max:160,
    build(){x=MENU7.place(A);br=A.brume('176,184,224',3,440,60,14,.26);nuit=MENU7.nuit('10,14,44',.5);veut=true;clearTimeout(att);attend()},
    pret:()=>pret,   /* ses images peintes sont là (LB.seuil l'attend) */
    libere(){veut=false;clearTimeout(att);br=null;LB.mem.zero(nuit);nuit=null;if(pret)SL.rends();pret=false},
    lent(c,t,R){if(!pret){c.fillStyle=M7N.nuit;c.fillRect(-A.E,0,W+2*A.E,H);return}
      c.save();SL.cx=V.x;c.translate(480-V.x,270-V.y);SL.fond(c,t*.6);SL.rais(c,t,{t});nappe(c,t);for(const f of M7N.f)fumerolle(c,t,f);SL.avant(c,t);c.restore();
      A.file(br,R?0:t,404,3,2,.7,9);c.drawImage(nuit,0,0,W,H);c.drawImage(nuit,...M7N.titre)},
    vif(c,t,R){MENU7.veilleur(c,x,M7N.y,t,R,'10,12,36')}}});
