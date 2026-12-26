/* ---------- FI5 : les cinq plans de l'intro (planche validée docs/planches/c5-intro-outro.html), repris trait pour trait ----------
   Un plan = f(c, t) : t secondes dans le plan. Textes et durées : FILM (80). Lieu : NEIGE et X5 (81). Fondu au noir et légende : LB.cine.
   pieces : ce que chaque plan garde en mémoire (CINE5.garde). */
const FI5=(()=>{const {cl,lp}=K5,D=D5,{cad,cadrer,pas:S,tremble,heurt}=CINE5,poly=K5.poly;
/* cadrages : [instant, agrandissement, x visé, y visé] ; i4 vise un peu plus bas que la planche, pour que la légende du téléphone ne touche pas les pieds du Veilleur */
const CAM={i1:cad([0,1.12,520,268],[6.6,1.5,548,226]),
  i2:cad([0,1.42,430,260],[2.9,1.62,240,350],[4.6,1.55,262,356],[7.7,1.2,460,300]),
  i3:cad([0,2.3,690,170],[1.7,2.3,690,170],[4,2.15,690,235],[6.6,2.7,676,345],[8.3,2.9,672,352],[10.2,3.05,670,354]),
  i4:cad([0,2.5,690,165],[1.7,2.4,690,170],[4,1.3,560,309],[6.6,1.42,560,322]),
  i5:cad([0,2.15,520,180],[7.2,2.35,532,172])};
/* le Veilleur sur le chemin : place, taille selon la distance */
const surC=u=>{const p=X5.surCh(u);return[p[0],p[1]+2,.56*(p[1]-380)/92]};
/* sa silhouette de dos, et son ombre */
const veil=(c,x,y,s,t,pose,o)=>{c.save();c.translate(x,y);c.scale(s,s);K5.ombre(c,0,1,(42)*1.25,(5)*1.5,0.59);const r=LB.drawWatcher(c,0,0,pose,t,{id:'c5',lanternCol:LB.BRAND.lantern,...o});c.restore();return r};
/* sa lanterne, dans son repère : la lueur du chemin part d'elle, pas de sa tête */const LAMPE=[44,-139];
/* un front de cendre roule d'un bord à l'autre, devant tout ; v négatif : il vient de la droite.
   Une seule masse : de grands bourrelets fondus ensemble, un voile qui la précède et la suit, des traînes couchées par le vent. Jamais des boules séparées */
const front=(c,t,t0,y,h,v,k,seed)=>{if(t<t0||t>t0+7)return;const s=v>0?1:-1,x0=v>0?-330:1290,T0=t-t0,X=x0+v*T0,L=620,G=[],B=[],F=[];
  const cr=u=>Math.pow(Math.sin(PI*Math.min(1,.16+u*.86)),.7)*(1-.35*u),fin=1-S(T0,4.6,6.6),/* rien ne se peint hors de l'écran */vu=(x,r)=>x+r>-190&&x-r<W+190;if(fin<=0)return;c.save();
  /* le voile : la cendre fine, haute et légère, sans bord */for(let i=-5;i<9;i++){const u=i*1.65/14,x=X-s*u*L*1.25+30*Math.sin(t*.8+i),r=h*(.74+.36*H2(i+9,seed+20)),q=u<0?Math.min(1,1.25*.72*Math.pow(1+i/6,1.25)):Math.min(1,1.25*cr(u)),yy=y-h*(.35+.75*Math.max(q,.3))+12*Math.sin(t*1.1+i*2);/* devant elle, il s'amincit sur une longue distance : un mur sombre s'y efface peu à peu */if(!vu(x,1.5*r))continue;c.globalAlpha=fin*q;c.drawImage(CINE5.Q.voile5,x-1.5*r,yy-r,3*r,2*r)}
  c.globalAlpha=fin;/* la masse, en trois rangs : le fond plus clair et plus haut, le devant plus sombre et plus bas */for(const [rg,n,hh,dy,ton,al] of [[0,16,1,-10,.6,.72],[1,18,.72,4,.5,.95],[2,8,.5,22,.49,.65]]){const M=[];for(let i=0;i<n;i++){const u=(i+.7*H2(i,seed+rg*9))/n,q=cr(u),b=H2(i,seed+rg*9+1),ro=T0*(1.1+.5*b)+i*2.1,R=h*hh*(.2+.2*H2(i,seed+rg*9+2))*(.45+.75*q);const x=X-s*(u*L+rg*26)+s*Math.cos(ro)*R*.35;if(vu(x,R*4.4))M.push([x,y+dy-h*hh*q*(.12+.78*b)+Math.sin(ro)*R*.22,R*k*.86,i+rg*40,s])}M.sort((a,b)=>a[1]-b[1]);CD.nuage(c,M,ton,al)}
  /* le pied se fond dans la neige : une brume rase, aucune pointe */for(let i=0;i<9;i++){const u=(i+.5)/9,x=X-s*(u*L*1.05-10),r=h*.62,yy=y+h*.2,q=.62*Math.min(1,cr(u)*1.2);if(!vu(x,1.5*r))continue;c.globalAlpha=fin*q;c.drawImage(CINE5.Q.rase5,x-1.5*r,yy-.42*r,3*r,.84*r)}
  c.globalAlpha=fin;/* traînes et grains arrachés à la crête */for(let i=0;i<150;i++){const a=H2(i,seed+1),u=H2(i,seed+2),x=X-s*u*L*1.2+s*(40+90*a)*Math.sin(t*2+i)*.4,q=cr(u);G.push([x,y-h*(.15+1.45*H2(i,seed+3))*q+14*Math.sin(t*3+i),(1.3+3.2*a)*k,i+t*6])}CD.grains(c,G,.95,.85);
  c.lineCap='round';for(let i=0;i<16;i++){const u=H2(i,seed+6),x=X-s*u*L*1.1,yy=y-h*(.25+1.0*H2(i,seed+7))*cr(u),l=70+120*H2(i,seed+8),g=c.createLinearGradient(x,yy,x-s*l,yy);g.addColorStop(0,'rgba(206,203,207,0)');g.addColorStop(.3,'rgba(206,203,207,.3)');g.addColorStop(1,'rgba(206,203,207,0)');c.strokeStyle=g;c.lineWidth=1.5+3*H2(i,seed+9);c.beginPath();c.moveTo(x,yy);c.quadraticCurveTo(x-s*l*.5,yy-9,x-s*l,yy+5);c.stroke()}c.restore()};
/* la charge d'un toit : la nappe glisse du bord, se casse de gauche à droite, tombe en se défaisant en poudre, et le tas grossit au pied du mur */
const NAP={n:5,fente:.5,glisse:.3,chute:113},pile=(c,x0,x1,y,h)=>{if(h>.6)K5.tas(c,[[x0-8,y],[lp(x0,x1,.5),y+2],[x1+10,y+1]],h,163,{v:.62,sol:1})};
const charge=(c,t,t0,x0,x1,y0,y1)=>{const d=t-t0;if(d<-.7)return;const L=x1-x0,fil=(X,Y,l,r,n,v,a)=>{/* poudre qui file vers le bas, sa queue reste en l'air */c.save();c.translate(X,Y);c.rotate(PI/2);CD.nuage(c,[[0,0,r,n,1],[-l*.5,r*.2,r*.8,n+3,1]],v,a);c.restore()};
  if(d<0){/* un filet de poudre annonce la chute */for(let i=0;i<4;i++){const u=cl((d+.7)/.7-.12*i);if(u>0)fil(x0+L*(.08+.2*i),y0+10+26*u,26,5+3*u,i+40,.8,.55*u)}return}
  X5.nu(c,cl(d/NAP.fente));/* là où elle tenait : le bord du toit, nu */
  const NX=i=>x0+L*(i+(i&&i<NAP.n?(H2(i,61)-.5)*.6:0))/NAP.n;let pose=0;const Bk=[];
  for(let i=0;i<NAP.n;i++){const a=NX(i),b=NX(i+1),w=b-a,e=d-NAP.fente*(i+.4*H2(i,62))/NAP.n;if(e<=0){continue}
    const g=Math.max(0,e-NAP.glisse),y=y0+7*Math.pow(Math.min(1,e/NAP.glisse),2)+46*g+430*g*g,u=cl((y-y0)/(y1-y0));if(u>=1){pose+=1;continue}
    const X=(a+b)/2+(H2(i,63)-.5)*22*g,q=(H2(i,64)-.5)*1.3*g+.12*Math.min(1,e/NAP.glisse)*(i%2?1:-1);
    /* la poudre arrachée au bord, qui suit */for(let k=0;k<3;k++){const z=u*(.25+.3*k);if(u>.04)Bk.push([X+(H2(i*3+k,65)-.5)*w*1.2,lp(y0+6,y,.2+.38*k)-4,12+15*u+6*H2(i*3+k,66),i*3+k,.7*Math.min(1,u*5)*(1-.25*k)])}
    /* le pan : un vrai morceau de la nappe du bord. Deux voisins partagent la même cassure, oblique ; il ne se fend en deux qu'une fois dans le vide, puis se défait */
    const casse=(x,n)=>{const s=(H2(n,80)-.5)*26;return[0,1,2,3,4,5].map(j=>[x+s*(j/5-.5)+(H2(j+n*7,81)-.5)*9,y0-20+j*8])},ouvre=S(g,0,.16);
    for(let m=0;m<2;m++){const mi=lp(a,b,.42+.2*H2(i,83)),A=m?mi:a,Z=m?b:mi,mx=(A+Z)/2,s=m?1:-1;
      c.save();c.globalAlpha*=1-S(u,.86,1)*.9;/* il reste plein jusqu'au sol, où la poudre l'avale */c.translate(X+(mx-(a+b)/2)+s*9*ouvre*u,y+(m?16:-4)*ouvre*u*(H2(i,67)-.2)*2);c.rotate(q*.7+s*.3*ouvre*u);c.scale(1-.35*u,1-.3*u);c.translate(-mx,-y0);poly(c,[...casse(m?mi:a,m?i+20:i),...casse(m?b:mi,m?i+1:i+20).reverse()],'rgba(0,0,0,0)');c.clip();X5.nappe(c);c.restore()}
    const G=[];for(let j=0;j<9;j++)G.push([X+(H2(j,i+7)-.5)*w*(1.4+u),y-(4+60*H2(j,i+11))*Math.min(1,g*3.5),(.7+1.3*H2(j,i+15))*Math.min(1,g*6),e*7+j]);CD.grains(c,G,.92,.85)}
  for(const [X,Y,r,n,a] of Bk)fil(X,Y,22,r,n,.74,a*.8);
  /* le tas grossit à mesure qu'ils arrivent */const tb=NAP.glisse+.41,b=d-tb;if(b>0){const m=Math.pow(cl(b/(NAP.fente+.35)),.8);c.save();c.globalAlpha*=cl(b/.25);pile(c,x0+4,x1*.96,y1+16,6+17*m);c.restore();/* le nuage porte son ombre sur la neige, au-delà des murs : il se lit devant la maison comme devant le sol */const om=S(b,0,.5)*(1-S(b,1.1,2.3));if(om>0)for(const [k,l,a] of [[.02,150,.3],[.5,190,.34],[.95,150,.3]])K5.ombre(c,x0+L*k,y1+22,l,22,a*om);
    for(const [k,dt,l,h] of [[.26,0,70,50],[.5,.2,96,70],[.76,.42,76,52]])CD.bouffee(c,x0+L*k,y1+10,b-dt,l,h,301+k*20|0,{dur:2.1,n:18,g:14,v:.5,vx:(k-.5)*70})}};
/* la couronne de la tour lâche sa cendre */
const couronne=(c,t,t0,k)=>{const [x,y]=X5.pt(0,-243);D.lache(c,x,y,38,t-t0,31,.62*k)};
/* i3 : la lumière descend l'escalier ; temps de passage derrière chaque ouverture */
const DE={ch:1.9,f:[2.5,3.05,3.55],v:[3.9,5.3],g:[5.75,6.15],bas:6.7,voix:7.2,rep:8.5};
const passe=(t,a,l)=>S(t,a-l,a)*(1-S(t,a,a+l));
return{pieces:[[...NEIGE.pieces,'voile5','rase5'],X5.pieces,[...X5.pieces,'rase5'],[...X5.pieces,'voile5','rase5'],X5.pieces],plans:[
/* la neige grise : un front de cendre passe devant elle */
(c,t)=>{const K=CAM.i1;NEIGE.dessine(c,t+20,t+7,q=>K(q-7),tremble(t,.62));c.save();cadrer(c,K,t);D.cendres(c,t,{n:90,z:1.7,vy:24,vx:16,v:.5,a:.7*S(t,.2,3),seed:21});c.restore();/* la cendre arrive : un front qui passe devant la neige, et ne laisse que du gris */const a=S(t,1.6,2.8);D.cendres(c,t,{n:Math.round(110*a),z:3.2,vy:70,vx:190,v:.75,a:.85*a*(1-.5*S(t,4.4,6)),seed:23});front(c,t,1.2,470,210,520,1.2,401);front(c,t,1.75,540,170,430,1.5,441)},
/* les maisons vides : un toit cède sous sa charge */
(c,t)=>{c.save();heurt(c,t,[[3.85,5]]);cadrer(c,CAM.i2,t);X5.lieu(c,t,{k:tremble(t,.55)});charge(c,t,3.4,28,212,343,456);c.restore();D.cendres(c,t*1.2,{n:16,z:5.5,vy:46,vx:22,v:.6,a:.6,seed:25})},
/* une autre voix : la lumière descend l'escalier, de fente en fente, jusqu'au soupirail */
(c,t)=>{c.save();heurt(c,t,[[DE.rep,7],[DE.rep+.66,9]]);cadrer(c,CAM.i3,t);const n=.66,q=DE,m=lp(1,.3,S(t,q.ch-.5,q.ch+.6)),dit=t>q.voix&&t<q.rep-.15?.5+.5*Math.abs(Math.sin((t-q.voix)*9)*Math.sin((t-q.voix)*3.7+1)):0,re=t>q.rep?Math.max(0,Math.sin(Math.PI*cl((t-q.rep)/.62)),.9*Math.sin(Math.PI*cl((t-q.rep-.66)/.75))):0;
  X5.lieu(c,t,{nuit:n,k:tremble(t,m),sou:S(t,q.bas,q.bas+.5)*(.62+.25*dit+.38*re),d(c){q.f.forEach((a,i)=>X5.fente(c,...X5.FEN[i],passe(t,a,.34)));q.g.forEach((a,i)=>X5.fente(c,...X5.FE2[i],passe(t,a,.34)));X5.verriere(c,S(t,q.v[0]-.2,q.v[0]+.2)*(1-S(t,q.v[1]-.15,q.v[1]+.25)),1-cl((t-q.v[0])/(q.v[1]-q.v[0])));
   /* l'autre voix : grave ; la cendre du sol saute à chaque mot */if(t>q.rep){const [x0,y0]=X5.pt(X5.SOU[0],X5.SOU[1]+8);for(let j=0;j<2;j++)for(let i=0;i<46;i++){const d=t-q.rep-.06-j*.66-H2(i,j+3)*.09,D_=.34+.3*H2(i,j+5);if(d<0||d>D_)continue;const u=d/D_,x=x0+(H2(i,j+7)-.42)*120+(H2(i,9)-.5)*8*u,y=y0+4+12*H2(i,j+11)-4*(9+13*H2(i,j+13))*u*(1-u),r=.5+.9*H2(i,15);c.fillStyle=T('cendre',.36+.3*H2(i,17),.9);c.fillRect(x-r,y-r*.7,2*r,1.4*r)}
     for(const [e,k,g] of [[0,1,311],[.66,1.3,331]]){const [x,y]=X5.pt(...X5.SOU);for(const w of [-1,1])CINE5.rase(c,x+w*24,y+17,t-q.rep-e-.04,k,g+w,1.1);couronne(c,t,q.rep+e+.12,.8*k)}}}});c.restore()},
/* le chemin de la tour : une rafale tombe, sa lampe baisse et tient */
(c,t)=>{const vf=S(t,3.5,4.1)*(1-S(t,4.6,5.9)),br=1-.68*vf*(.8+.2*Math.sin(t*31));c.save();cadrer(c,CAM.i4,t);const u=lp(.93,.5,cl((t-.4)/8)),[x,y,s]=surC(u);X5.lieu(c,t,{nuit:.3,k:tremble(t,.6),d(c){const [lx,ly]=LAMPE;LB.da.glow(c,x+lx*s,y+ly*s,150*s,'255,214,120',.34*br);const r=veil(c,x,y,s,t,'walk',{k:t,lamp:br});LAMPE[0]=r.lx;LAMPE[1]=r.ly}});c.restore();/* la rafale descend de la tour ; sa lampe baisse, et tient */front(c,t,3.0,470,190,-560,1.2,501);D.cendres(c,-t,{n:Math.round(90*vf),z:3.4,vy:-60,vx:330,v:.9,a:.8*vf,seed:27});/* on la devine encore à travers */if(vf>0){c.save();cadrer(c,CAM.i4,t);const lx=x+LAMPE[0]*s,ly=y+LAMPE[1]*s;LB.da.glow(c,lx,ly,120*s,'255,214,120',.75*vf);LB.da.glow(c,lx,ly,26*s,'255,240,190',.9*vf);c.restore()}},
/* le titre, sur l'accord : la tour s'illumine avec lui */
(c,t)=>{c.save();cadrer(c,CAM.i5,t);const e=t-2.3,pl=e>0?Math.exp(-e*1.5):0;heurt(c,t,[[2.3,5]]);X5.lieu(c,t+3,{nuit:.42*(1-.7*pl),k:Math.min(1,tremble(t+7,.66)+.5*pl),ecl:.8*pl});/* l'accord : la tour s'illumine d'un coup, sa cendre se détache */if(pl>.02){const [x,y]=X5.pt(0,-284);const G=[];for(let i=0;i<80;i++){const a=TAU*H2(i,31),v=60+190*H2(i,32),q=1-Math.exp(-e*2.2);G.push([x+Math.cos(a)*(26+v*q),y+Math.sin(a)*(22+v*q*.7)+34*e*e,(1+1.8*H2(i,33))*Math.max(0,1-e/3),i+e*3])}CD.grains(c,G,1,.95);couronne(c,t,2.36,1.1)}c.restore();const g=c.createRadialGradient(400,220,40,400,220,520);g.addColorStop(0,'rgba(8,9,16,.66)');g.addColorStop(1,'rgba(8,9,16,0)');c.fillStyle=g;c.fillRect(-170,-20,1300,580);LB.title(c,t,2.3,{col:LB.CH_COL[5],sub:_('Chapter ','Chapitre ')+LB.ROMAN[CHAPTER.n]+' · '+CHAPTER.title})}]}})();
