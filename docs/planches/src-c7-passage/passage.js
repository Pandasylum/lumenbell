/* ================= PS : d'une salle à l'autre, une courte montée =================
   Un seul mouvement : la salle suivante est posée en haut à droite de celle qu'on quitte (DX, DY), une cage de marbre les relie, la caméra suit le Veilleur de l'une à l'autre. Pas de noir.
   Rien de neuf dans la matière : marbre, moulures, frise et vitrail du temple (TP), aux teintes des deux salles ; les marches sont taillées dans la bordure peinte de chaque salle.
   PS.pose(k) : bâtit la cage (k -> k+1). PS.image(c, u, a, I) : l'image à u secondes du départ ; I : la salle quittée, déjà peinte. PS.duree : tout le passage. */
const PS=(()=>{const {cl,lp,sm,w}=OM,{lg,poly,ligne}=K6,{arc}=S7,T=TP.T,L=50,H=29,N=6,CY=2*L,B0=ZV-12,
 TI=[null,{temple:['#0f1c38','#20405f','#4a7488','#8fa8a8','#cfd3c2','#f2ead4','#fffcf0'],orT:['#132a30','#24544f','#48907c','#8dbd8c','#e6d592','#fff6d2']}],VE=['I','II'];
let k0=-1,E=0,PI_=64,XA,XB,X0,DX,DY,CG=null,CD=null,TP_=null;
const VITE=335,LENT=V_*.7,PART=.35;
/* ---- la cage : le mur, son vitrail, la rampe et les marches, peints une fois ---- */
function mesures(){E=Math.min(170,Math.max(0,LB.ailes?LB.ailes.X:0));XA=974+E;/* 14 : le débord des moulures, hors de l'image quand la caméra est posée */X0=XA+PI_+16;XB=X0+N*L+30+PI_;DX=XB+E+14;DY=N*H}
const haut=x=>{const n=cl((x-X0)/(N*L));return -DY*n};
function mur(c){const x0=XA-14,x1=XB+14,y0=-DY-60,y1=620,W_=x1-x0,m=(X0+N*L*.5);
 TP.marbre(c,null,[x0,y0,W_,y1-y0],34,74,(x,y)=>.3+.26*Math.exp(-Math.pow((x-m-(y+60)*.12)/150,2))*Math.exp(-Math.pow((y-90)/260,2)),41,{va:.35});
 /* le vitrail, dans l'axe de la volée */}
function vitre(c,n){const m=X0+N*L*.5,yb=ZV-DY*.5-128,g=(q,v,r)=>{c.fillStyle=T(r||'temple',v);c.fill(arc(m,q,yb+12+(q-66)*.4,yb-150,yb-262-(q-66)*1.15))};g(92,.1);g(88,.62);g(76,.2);g(73,.6,'orT');g(69,.08);TP.vitrail(c,m,62,yb,yb-150,yb-250,n,75,{med:2});TP.moulure(c,m-98,m+98,yb+10,10,.66);TP.moulure(c,m-84,m+84,yb+22,6,.5,{r:'orT'})}
/* corniche rampante : elle monte comme les marches, au-dessus de sa tête, et la plinthe à leur pied */
function rampe(c){const a=X0-30,b=X0+N*L+30,p=(x,d)=>[x,ZV+haut(x)+d],trait=(d,h,v,r)=>{const P=[[XA-14,ZV+d],[X0,ZV+d],[X0+N*L,ZV-DY+d],[XB+14,ZV-DY+d]];poly(c,[...P,...P.slice().reverse().map(([x,y])=>[x,y+h])],T(r||'temple',v))};
 for(const [d,h,v,r] of [[-62,3,.1],[-60,4,.86],[-56,7,.6],[-49,3,.3],[-46,3.4,.62,'orT'],[-42.6,1.6,.2,'orT'],[-41,5,.16]])trait(d,h,v,r)}
/* une marche : la bordure peinte de la salle (dalle claire, filet, perles d'or), prise entre deux joints, sur un seul mur de marbre dans l'ombre */
function marches(c,im){const q=im.width/1300,Y=481,h=42,bande=(s,x,y,l)=>c.drawImage(im,(s+170)*q,(Y+70)*q,l*q,h*q,x,y+3,l+.5,h),P=[[XA-14,ZV]];for(let i=1;i<=N;i++)P.push([X0+(i-1)*L,ZV-(i-1)*H],[X0+(i-1)*L,ZV-i*H]);P.push([XB+14,ZV-DY],[XB+14,700],[XA-14,700]);
 const m=new Path2D();P.forEach(([x,y],i)=>i?m.lineTo(x,y+18):m.moveTo(x,y+18));m.closePath();TP.marbre(c,m,[XA-14,ZV-DY,XB-XA+28,700-ZV+DY],40,92,(x,y)=>.24-.1*cl((y-ZV-haut(x)-30)/170),23,{va:.2});
 const pal=(xa,xb,y)=>{for(let x=xa;x<xb;x+=190)bande(388,x,y,Math.min(190,xb-x))};
 pal(XA-14,X0,ZV);
 for(let i=1;i<N;i++){const x=X0+(i-1)*L,y=ZV-i*H;bande(486,x,y,L);
  /* l'ombre de la marche suivante sur la dalle, la tranche claire de celle-ci, et son ombre portée sur le mur */{c.fillStyle=lg(c,x+L-20,0,x+L,0,[[0,'rgba(24,20,60,0)'],[1,'rgba(24,20,60,.5)']]);c.fillRect(x+L-20,y+3,20,16)}
  c.fillStyle=lg(c,0,y+45,0,y+62,[[0,'rgba(14,12,44,.5)'],[1,'rgba(14,12,44,0)']]);c.fillRect(x,y+45,L,17);
  c.fillStyle=T('temple',.95,.85);c.fillRect(x,y+3,1.5,H);c.fillStyle='rgba(14,12,44,.5)';c.fillRect(x-2.4,y+5,2.4,H-3)}
 pal(X0+(N-1)*L,XB+14,ZV-DY)}
/* un pilier d'angle, au premier plan : il cache le bord coupé de chaque salle, le Veilleur passe derrière */
function pilier(c,x,l,y0,y1,cha,bas){const m=x+l/2;c.save();c.beginPath();c.rect(x-12,y0,l+24,y1-y0);c.clip();c.fillStyle=lg(c,x,0,x+l,0,[[0,T('temple',.78)],[.16,T('temple',.62)],[.7,T('temple',.42)],[1,T('temple',.2)]]);c.fillRect(x,y0,l,y1-y0);
 c.save();c.beginPath();c.rect(x,y0,l,y1-y0);c.clip();for(let i=0;i<5;i++){const X=x+9+i*(l-18)/5,W_=(l-18)/5;c.fillStyle=lg(c,X,0,X+W_,0,[[0,T('temple',.3-.03*i)],[.45,T('temple',.52-.05*i)],[.86,T('temple',.72-.07*i)],[1,T('temple',.4-.04*i)]]);c.fillRect(X+1,y0,W_-2,y1-y0)}TP.veines(c,[x,y0,l,y1-y0],12,x|0,.2);c.restore();
 for(const [y,h,d,v,r] of [[cha,7,9,.72],[cha+7,5,6,.5],[cha+12,12,3,.56,'orT'],[cha+24,3,1,.2],[bas-96,5,2,.56,'orT'],[bas-6,8,4,.6,'orT'],[bas+2,10,7,.6],[bas+12,18,10,.5]])TP.moulure(c,x-d,x+l+d,y,h,v,r?{r}:{});c.restore()}
/* au-dessus de la salle quittée, sous la salle où l'on arrive : l'épaisseur du temple */
function plein(c,x0,x1,y0,y1,v){TP.marbre(c,null,[x0,y0,x1-x0,y1-y0],40,96,()=>v,17,{va:.2})}
function pose(k){if(k0===k)return;libere();k0=k;mesures();const x0=XA-14,x1=XB+14,y0=-DY-64,y1=620,z=Math.min(2,LB.dpr||2),
  un=(j,f)=>{const e=document.createElement('canvas');LB.mem.watch&&LB.mem.watch(e);e.width=Math.ceil((x1-x0)*z);e.height=Math.ceil((y1-y0)*z);const c=e.getContext('2d');c.imageSmoothingQuality='high';c.setTransform(z,0,0,z,-x0*z,-y0*z);TI[k+j]?GB.teinte(TI[k+j],()=>f(c,j)):f(c,j);return e},
  mele=(A,B)=>{const g=B.getContext('2d');g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='destination-in';const q=g.createLinearGradient(B.width*.3,B.height*.62,B.width*.7,B.height*.38);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(1,'#000');g.fillStyle=q;g.fillRect(0,0,B.width,B.height);const h=A.getContext('2d');h.setTransform(1,0,0,1,0,0);h.drawImage(B,0,0);LB.mem.zero(B);return A};
 const fond=(c,j)=>{mur(c);vitre(c,VE[j]);rampe(c);marches(c,CUITES[k+1+j]);/* le haut de la cage se perd dans l'ombre */c.fillStyle=lg(c,0,y0,0,y0+190,[[0,T('temple',.02,.8)],[1,T('temple',.02,0)]]);c.fillRect(x0,y0,x1-x0,190)};
 CG=mele(un(0,fond),un(1,fond));CG.b=[x0,y0,x1-x0,y1-y0];
 const pil=(c,j)=>j?pilier(c,XB-PI_,PI_,y0,y1,-DY+42,ZV-DY-24):pilier(c,XA,PI_,y0,y1,42,ZV-24);
 CD=un(0,pil);const b=un(1,pil);CD.getContext('2d').setTransform(1,0,0,1,0,0);CD.getContext('2d').drawImage(b,0,0);LB.mem.zero(b);CD.b=CG.b;
 /* les deux massifs : au-dessus de la salle quittée, sous celle qui vient */TP_=[0,1].map(j=>{const e=document.createElement('canvas');LB.mem.watch&&LB.mem.watch(e);e.width=1330;e.height=Math.ceil(DY+120);const c=e.getContext('2d'),f=()=>{plein(c,0,1330,0,e.height,j?.12:.2);TP.moulure(c,0,1330,j?0:e.height-16,14,j?.3:.5);TP.moulure(c,0,1330,j?16:e.height-24,6,.5,{r:'orT'})};TI[k+j]?GB.teinte(TI[k+j],f):f();return e})}
function libere(){for(const e of [CG,CD,...(TP_||[])])if(e)LB.mem.zero(e);CG=CD=TP_=null;k0=-1}
/* ---- sa marche : du pas de la salle au pas des marches, sans changer de cadence ---- */
const DEB=HX,FIN=()=>DX+HX;let LUT=null;
function trajet(){if(LUT&&LUT.k===k0&&LUT.DX===DX)return LUT;const P=[],dt=1/120;let x=DEB,v=0;for(let i=0;i<120*14;i++){P.push(x);const reste=FIN()-x,vv=reste<HX+190?Math.max(LENT,Math.sqrt(Math.max(0,LENT*LENT+2*180*(reste-(HX+20))))):VITE;const cible=Math.min(VITE,vv);v+=Math.max(-420*dt,Math.min(520*dt,cible-v));x+=v*dt;if(x>=FIN()){P.push(FIN());break}}P.k=k0;P.DX=DX;P.DY=DY;P.X0=X0;P.XA=XA;P.XB=XB;P.T=(P.length-1)*dt;/* la caméra part quand il a passé le milieu de la salle, et s'arrête quand il est entré dans l'autre */const quand=X=>P.findIndex(q=>q>=X)*dt;P.c0=quand(800);P.c1=quand(DX-50);return LUT=P}
const ou=u=>{const P=trajet(),i=cl(u/P.T)*(P.length-1),n=Math.floor(i);return lp(P[n],P[Math.min(P.length-1,n+1)],i-n)};
/* en largeur, un seul élan ; en hauteur, elle suit ses pieds, en plus rond */const cam=u=>{const P=trajet(),x=ou(u);return[DX*sm(w(u,P.c0,P.c1)),-DY*sm(w(x,X0-110,X0+N*L+110))]};
function veil(c,u,a){const x=ou(u),z=KV,ph=(x-X0+1.1*L)/CY,D=.6,sw=q=>q<D?0:sm(cl((q-D)/.2)),b=v=>Math.max(0,Math.min(N,v)),n=Math.floor(ph),m=Math.floor(ph+.5),La=b(2*(n+sw(ph-n))),Lb=b(2*(m+sw(ph+.5-m))-1),Lc=b((x-X0)/L+.2),
  corps=lp(Math.min(La,Lb)+.2*Math.abs(La-Lb),Lc,.65),y=ZV-corps*H+9*sm(cl(corps*1.5))*sm(cl((N-corps)*1.5)),h=corps>0&&corps<N?H/z:0;
 const mar=cl(Math.min(corps,N-corps)*9),air=v=>h?16*Math.min(1,Math.abs(v-Math.round(v))*8):0;
 /* sur le sol, l'ombre de la salle ; sur les marches, celle de chaque botte suffit */c.save();c.fillStyle='rgba(6,8,24,'+.45*(1-mar)+')';c.beginPath();c.ellipse(x+3,ZV-corps*H+1,46-14*mar,4.5,0,0,7);c.fill();LB._mo={ph,h:h*.6,pas:D*CY/z/2,yr:-(La-corps)*H/z,yv:-(Lb-corps)*H/z,or:air(La),ov:air(Lb)};LB.drawWatcher(c,x,y,'walk',a,{id:'v',lanternCol:LB.WATCHER_T.lantern.idle,scale:z});LB._mo=null;c.restore();return[x,y]}
/* ---- l'image ---- */
const salle=(c,k,a,I)=>{if(I)c.drawImage(I,...I.b);else{SA[k].decor(c,a);FA.toile(c,k,CAD(k),a,{la:1,lum:0})}SA[k].air(c,a)};
function image(c,u,a,I){const [X,Y]=cam(u),g=-E-4,d=960+E+4,vu=(x0,x1)=>x1-X>g&&x0-X<d;c.save();c.translate(-X,-Y);
 if(vu(g-200,XA+20)){c.drawImage(TP_[0],XA-1320,-70-TP_[0].height);c.save();c.beginPath();c.rect(-200,-70,XA+210,700);c.clip();salle(c,k0,a,I);c.restore()}
 if(vu(XB-20,DX+1200)){c.save();c.beginPath();c.rect(XB-10,-DY-70,1500,682);c.clip();c.translate(DX,-DY);salle(c,k0+1,a);c.restore();c.drawImage(TP_[1],XB-10,-DY+546)}
 if(vu(CG.b[0],CG.b[0]+CG.b[2])){c.save();c.beginPath();{const g=Math.min(XA+5,1129),d=Math.max(XB-5,DX-169);c.rect(g,-DY-80,d-g,1000)};c.clip();c.drawImage(CG,...CG.b);c.restore()}
 const [x]=veil(c,u,a);
 /* les colonnes de devant de chaque salle, sans déborder dans la cage */if(x<HX+220)SA[k0].devant(c);if(x>DX-320){c.save();c.beginPath();c.rect(XB-10,-DY-70,1500,700);c.clip();c.translate(DX,-DY);SA[k0+1].devant(c);c.restore()}
 if(vu(CD.b[0],CD.b[0]+CD.b[2]))c.drawImage(CD,...CD.b);c.restore()}
/* la salle quittée, une fois pour toutes : ses blessures y restent */
function garde(Q,t,a){const e=document.createElement('canvas'),z=Math.min(2,LB.dpr||2);LB.mem.watch&&LB.mem.watch(e);e.b=[-170,-70,1300,680];e.width=1300*z;e.height=680*z;const c=e.getContext('2d');c.setTransform(z,0,0,z,170*z,70*z);palier(c,t,a,Q,{long:1,pas:1});return e}
return{pose,image,libere,garde,cam,ou,trajet}})();
