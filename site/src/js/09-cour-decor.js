/* ---------- la cour d'entraînement : décor (docs/planches/entrainement.html ; docs/decisions/2026-12-24-entrainement.md) ----------
   Monde 960 x 540, marges de 160 de chaque côté. Une seule perspective : tout ce qui file en profondeur va au point de fuite (VX, HZ).
   P(X, Z, h) : du sol de la cour (X en px à la hauteur des personnages, Z profondeur, h hauteur) à l'image.
   Fin du jour : la lune se lève derrière le mannequin, tout ce qui la regarde prend un bord pêche ; le vent va vers la gauche, pour tout le monde (cape, feuilles, fumée, bannière, nuages).
   Calques cuits, du fond vers nous : ciel, citadelle, cour, branche. Entre eux, le vivant : nuages, oiseaux, fumée, fanions, novices, mer de nuages, bannière, cloche, chat, corbeau, brume, feuilles. */
const COUR_D=(()=>{const {TAU,cl,ez,lp,rn,mk,mx,lg,poly,B,css,ramp,teinte,lune,piton,decoupe,pose}=LB.vol;
const SOL=436,HZ=258,VX=480,D_=900,MG=160,L=[668,150,122],W=960+2*MG;
const F=Z=>D_/(D_+Z),P=(X,Z,h)=>{const f=F(Z);return[VX+(X-VX)*f,HZ+(SOL-HZ-(h||0))*f]};
/* tons, de l'ombre à la lumière */
const PI_=['#140d21','#281a37','#432c4c','#704a66','#b48083','#ffdcbf'],DA=['#170e21','#2c1c38','#4b3150','#7a5269','#ba8883','#ffe0c4'],BO=['#150c12','#321f22','#573831','#84583f','#b98659','#f0c890'],AR=['#150f26','#251b3b','#3b2c52','#5d466c','#a07a8a','#f3cdb8'],
  LO=['#57406a','#6c4c70','#8d627d','#b98088','#e0a894','#ffe6ca'],NU=['#3a2b56','#55406a','#7d587c','#b67f8a','#eab79f','#fff0da'],FE=['#1d1429','#392036','#62323f','#91504b','#c08069','#ffd3ab'],LI=['#181223','#2a2036','#443642','#675250','#9b7c69','#e8c4a0'];
const T=(c,p)=>{c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath()};
const trait=(c,p,col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.stroke()};
const RIM='rgba(255,214,182,';
/* la pierre de la cour : celle du Hub (09-hub-pierre.js), à la lumière du soir */
const {bloc,pave,fil}=HUB_P,LUNE=[255,214,182];for(const [R,g] of[[PI_,.4],[DA,.22]])HUB_P.pal(R,'255,222,196','18,8,30',g);
const grain=h=>Math.max(.36,Math.min(1.05,h/17));
/* la même planche pour ce qui bouge à chaque image (le mannequin) : cuite une fois par graine s, posée sur le quadrilatère, puis éclaircie ou assombrie jusqu'à v. L : longueur vraie, si p peut la raccourcir */
function boisVif(c,p,v,s,n,L){if(!S.pl)S.pl={};let q=S.pl[s];const a=dis(p[0],p[1]),b=dis(p[0],p[3]),V0=.42;if(!q){const w=a>=b?Math.max(L||0,a):a,h=b;q=S.pl[s]=calque(0,0,w,h,Math.max(1,Math.min(3,K*1.5)),x=>bois(x,[[0,0],[w,0],[w,h],[0,h]],V0,s));q.W=w;q.H=h;(S.plq=S.plq||[]).push(q)}
  c.save();T(c,p);c.clip();c.transform((p[1][0]-p[0][0])/q.W,(p[1][1]-p[0][1])/q.W,(p[3][0]-p[0][0])/q.H,(p[3][1]-p[0][1])/q.H,p[0][0],p[0][1]);c.drawImage(q.e,0,0,q.w,q.h);c.restore();const d=v-V0;if(Math.abs(d)>.015)poly(c,p,d<0?css(BO[0],Math.min(.85,-d*2)):css(BO[5],Math.min(.6,d*1.1)))}
/* rond de pierre au centre de la cour : anneaux de pavés, usés là où l'on se tient depuis toujours */
const CR=[0,46,98,154,214,280,352],CX=484;
const rond=cb=>{const r=rn(23);for(let j=0;j<CR.length-1;j++){const a=CR[j],b=CR[j+1],n=j?Math.round(TAU*(a+b)/2/(56+j*5)):6,o=r()*TAU;for(let i=0;i<n;i++){const g=.7/((a+b)/2),u=o+i*TAU/n+g,v=o+(i+1)*TAU/n-g,K=3,q=[];for(let k=0;k<=K;k++){const t=lp(u,v,k/K);q.push([CX+Math.cos(t)*(b-.7),Math.sin(t)*(b-.7)])}for(let k=K;k>=0;k--){const t=lp(u,v,k/K);q.push([CX+Math.cos(t)*(a+.7),Math.sin(t)*(a+.7)])}cb(q.map(p=>P(p[0],-p[1],0)),CX+Math.cos((u+v)/2)*(a+b)/2,Math.sin((u+v)/2)*(a+b)/2,j,r())}}};
/* dalles autour du rond : bandes parallèles au rempart */
const RZ=[800,640,500,376,266,168,78,-4,-78,-146,-208,-266,-320,-372];
const dalles=cb=>{const r=rn(51);for(let j=0;j<RZ.length-1;j++){const z0=RZ[j],z1=RZ[j+1],pas=92;for(let X=-900+(j%2)*46,st=0;X<1900;X+=st){st=pas*(.75+r()*.5);const x1=X+st-1.4,m=(X+x1)/2,z=(z0+z1)/2;const p=[P(X,z0),P(x1,z0),P(x1,z1+1.6),P(X,z1+1.6)];if(p[1][0]<-MG-8&&p[2][0]<-MG-8||p[0][0]>960+MG+8&&p[3][0]>960+MG+8)continue;cb(p,m,-z,j,r())}}};
const horsRond=(x,z)=>Math.hypot(x-CX,z)>CR[6]-20;
/* appareil de pierre sur un plan quelconque : G(u, h) rend l'image du point ; u de ua à ub, h de h0 à h1 ; v clarté, o(u, h) correction */
function appareil(c,G,ua,ub,h0,h1,v,s,R,hh,lw,o){poly(c,[G(ua,h0),G(ua,h1),G(ub,h1),G(ub,h0)],css(ramp(R,Math.max(.05,v*.5))));const r=rn(s),n=Math.max(1,Math.round((h1-h0)/hh));for(let i=0;i<n;i++){const a=lp(h0,h1,i/n),b=lp(h0,h1,(i+1)/n);for(let X=ua-(i%2)*lw*.4;X<ub;){const w=lw*(.7+r()*.7),u=Math.max(X,ua),z=Math.min(X+w,ub);X+=w;if(z-u<lw*.08)continue;const m=r(),vif=m<.3?.08:m<.72?.34:.7;const e=lw*.008,p=[G(u+e,b-.4),G(z-e,b-.4),G(z-e,a+.3),G(u+e,a+.3)];if(Math.min(p[0][1],p[1][1])>545||Math.max(p[2][1],p[3][1])<-6||Math.max(p[0][0],p[1][0])<-MG-4)continue;
  bloc(c,p,v+(r()-.5)*.2+(o?o((u+z)/2,(a+b)/2):0),r,1,R,grain(Math.abs(p[3][1]-p[0][1])),vif)}}}
/* des pierres de couvrement, une à une, de a à b : Q(a, b) rend le dessus [fond gauche, fond droit, devant droit, devant gauche] */
function couvre(c,Q,a,b,l,v,s,R){const r=rn(s);for(let x=a;x<b-.5;){let w=l*(.75+.5*r());if(b-x-w<l*.4)w=b-x;const p=Q(x+.4,x+w-.4);bloc(c,p,v+(r()-.5)*.1,r,1,R||PI_,grain(Math.abs(p[3][1]-p[0][1])*1.6));x+=w}}
/* l'arête d'un mur au jour, brisée par l'usure */const usee=(c,a,b,n,al,w,s)=>{const r=rn(s);fil(c,Array.from({length:n+1},(_,i)=>[lp(a[0],b[0],i/n),lp(a[1],b[1],i/n)+(r()-.5)*.7]),LUNE,al,w,s)};
const face=Z=>(X,h)=>P(X,Z,h),cote=X=>(Z,h)=>P(X,Z,h);
function touffe(c,x,y,s,sd){const g=rn(sd);c.lineCap='round';for(let i=0;i<13;i++){const a=(g()-.5)*1.7-.25,l=s*(7+g()*13);c.strokeStyle=i%4?css(ramp(LI,.3+g()*.25)):css(ramp(LI,.9));c.lineWidth=1.3;c.beginPath();c.moveTo(x+(g()-.5)*11*s,y);c.quadraticCurveTo(x+Math.sin(a)*l*.4,y-l*.7,x+Math.sin(a)*l*1.1,y-Math.cos(a)*l);c.stroke()}}
/* lierre : une tige maîtresse le long du chemin pts, des rameaux qui en partent, des feuilles lobées qui pendent au bout de leur queue ; tout porte son ombre sur la pierre. larg : écart des rameaux, n : nombre de feuilles, z : leur taille */
const FL=[[0,0],[-.2,.34],[.1,.86],[.36,.46],[.66,.58],[.76,.26],[1.28,0]];
function lierre(c,pts,larg,n,sd,z){const r=rn(sd),m=pts.length-1,axe=u=>{const j=Math.min(m-1,u|0),f=u-j,g=f*f*(3-2*f);return[lp(pts[j][0],pts[j+1][0],g)+Math.sin(u*5.3+sd)*larg*.16,lp(pts[j][1],pts[j+1][1],f)]},
    ligne=(f,k)=>Array.from({length:k+1},(_,i)=>f(i/k)),maitre=ligne(t=>axe(t*m),26),B=[],F_=[],nb=Math.round(n/6);
  for(let i=0;i<nb;i++){const u=m*(i+.2+.6*r())/nb,o=axe(u),d=i%2?1:-1,w=larg*(.55+.6*r())*(1-.3*u/m),ch=w*(.2+.8*r()),b=t=>[o[0]+d*w*t,o[1]-w*.35*Math.sin(t*2.6)+ch*t*t];B.push(ligne(b,5));for(let k=0;k<5;k++){const q=b(.2+.2*k+.06*r());F_.push([q[0],q[1],d])}}
  while(F_.length<n){const q=axe(r()*m);F_.push([q[0],q[1],r()<.5?-1:1])}
  F_.sort((a,b)=>b[1]-a[1]);const G=F_.map(([x,y,d])=>{const s=z*(.95+.75*r()),a=Math.PI/2-d*(.25+.75*r()),t=.8+.9*r();return{x,y,X:x+d*s*.35*t,Y:y+s*.3*t,s,a,v:.3+.3*r()+.1*d,pl:.55+.45*r()}});
  const feuille=(g,dx,dy,a,b,k)=>{const C=Math.cos(g.a)*g.s,S_=Math.sin(g.a)*g.s,P_=([t,q],e)=>[g.X+dx+t*C-e*q*g.pl*S_,g.Y+dy+t*S_+e*q*g.pl*C];if(k){poly(c,[...FL.map(q=>P_(q,1)),...FL.slice(1,-1).reverse().map(q=>P_(q,-1))],k);return}poly(c,FL.map(q=>P_(q,1)),a);poly(c,FL.map(q=>P_(q,-1)),b);trait(c,[P_([.05,0],1),P_([1.05,0],1)],css(ramp(LI,.1),.6),.35)};
  /* l'ombre portée */c.save();c.globalCompositeOperation='source-atop';for(const l of[maitre,...B])trait(c,l.map(p=>[p[0]-1.6,p[1]+2]),'rgba(20,9,32,.4)',1.5);for(const g of G)feuille(g,-2.2,2.9,0,0,'rgba(20,9,32,.4)');c.restore();
  for(const l of B){trait(c,l,css(ramp(LI,.14)),.95);trait(c,l.map(p=>[p[0]+.2,p[1]-.3]),css(ramp(LI,.62),.6),.35)}trait(c,maitre,css(ramp(LI,.1)),2);trait(c,maitre.map(p=>[p[0]+.45,p[1]-.2]),css(ramp(LI,.6),.75),.6);
  for(const g of G){trait(c,[[g.x,g.y],[g.X,g.Y]],css(ramp(LI,.34)),.55);const l=Math.sin(g.a-Math.PI/2)<0?.13:-.03;feuille(g,0,0,css(ramp(LI,g.v-l)),css(ramp(LI,g.v+l+.04)))}}
/* planche ou poutre : le bois commun (shared/js/33-bois.js), dans les tons de la cour ; le fil suit le grand côté, le jour vient d'en haut ou de la lune. Rien que dans des calques */
const LBO=LB.bois.de({bois:BO,fer:['#0e0a12','#1c1320','#33263a','#56445a','#927a84','#e8c8ba']}),dis=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
function bois(c,p,v,s,o){const a=(dis(p[0],p[1])+dis(p[3],p[2]))/2,b=(dis(p[0],p[3])+dis(p[1],p[2]))/2;LBO.planche(c,LB.bois.pose(a>=b?[p[0],p[3],p[2],p[1]]:[p[0],p[1],p[2],p[3]]),Math.max(a,b)*1.6,Math.min(a,b)*1.6,v,s,o&&o.j!=null?o:{})}
const sciage=(c,p,v,s)=>LBO.bout(c,LB.bois.pose([p[0],p[3],p[2],p[1]]),v,s);
/* une équerre de fer, clouée */const ferrure=(c,p,v,s,n=2)=>{const a=dis(p[0],p[1]),b=dis(p[0],p[3]),P_=LB.bois.pose(a>=b?[p[0],p[3],p[2],p[1]]:[p[0],p[1],p[2],p[3]]),L_=Math.max(a,b);LBO.bande(c,P_,L_,Math.min(a,b),v,s,{});for(let i=0;i<n;i++){const q=P_(((i+.5)/n),.5);LBO.clou(c,q[0],q[1],1.3,v+.2,s+i,0)}}
/* ---------- 1. le ciel, la lune, les montagnes ---------- */
function ciel(c){c.fillStyle=lg(c,0,0,0,316,[[0,'#0c1131'],[.26,'#23264f'],[.5,'#4a3560'],[.72,'#814c66'],[.9,'#bd766c'],[1,'#dc9f7c']]);c.fillRect(-MG,0,W,400);
  {const g=c.createRadialGradient(L[0],L[1],L[2]*.9,L[0],L[1],L[2]*2.5);g.addColorStop(0,'rgba(255,176,146,.17)');g.addColorStop(.45,'rgba(240,150,140,.06)');g.addColorStop(1,'rgba(240,150,140,0)');c.fillStyle=g;c.fillRect(-MG,0,W,400)}
  /* de longues nuées très fines, sans bord */for(const [x,y,w,h,s,a] of[[-150,176,430,34,61,.3],[330,196,360,26,67,.26],[760,206,380,30,71,.32]])LB.vol.nues(c,x,y,w,h,s,'214,134,128','146,88,116',a,1);
  const r=rn(7);for(let i=0;i<150;i++){const x=-MG+r()*W,y=r()*r()*190,z=r()<.88?1:1.7;if(Math.hypot(x-L[0],y-L[1])<L[2]*1.1)continue;c.fillStyle='#fff0dc';c.globalAlpha=(.2+r()*.6)*(1-y/260);c.beginPath();c.arc(x,y,z*.65,0,TAU);c.fill()}c.globalAlpha=1;
  lune(c,L[0],L[1],L[2],['#f6d6b2','#e2ae95','#bb7f7d','#96606f'],9);const Lm=[L[0],L[1]],fd='#c98a78';
  for(const [x,w,h,s,v,k] of [[-60,330,124,41,.16,.4],[1070,330,128,43,.18,.5],[250,300,92,11,.2,.5],[905,250,96,37,.22,.6],[455,190,50,23,.28,.6]])HB.amas(c,x,298,w,h,s,NU,v,k,Lm,fd);
  HB.bancN(c,L[0]+118,L[1]+70,220,24,11,NU,.4,.5,Lm);
  HB.monts(c,[-MG,960+MG],278,44,11,.46,Lm,LO,'#dba086');c.fillStyle=lg(c,0,238,0,300,[[0,'rgba(232,166,134,0)'],[1,'rgba(236,172,138,.72)']]);c.fillRect(-MG,238,W,100);
  HB.monts(c,[-MG,960+MG],304,32,29,.26,Lm,LO,'#a2707e');c.fillStyle=lg(c,0,278,0,332,[[0,'rgba(214,146,128,0)'],[1,'rgba(222,154,132,.7)']]);c.fillRect(-MG,278,W,70)}
/* ---------- 2. la citadelle des Veilleurs, sur son éperon ---------- */
const CI=['#33234a','#4a3259','#6a4769','#93647a','#cf957f','#ffe2c4'];
/* les pierres et les ardoises sont celles du bâti commun (shared/js/33-bati.js), noyées dans l'air du soir ; la lune est à droite */
const RC={pierre:CI,laiton:BO,bure:['#1c1330','#33234a','#543a63','#7a5472','#b07f86','#f0c8ae'],toit:['#241a3e','#3b2b56','#5a4270','#86607f','#c69189','#ffe0c4'],corne:BO,ombre:CI,etole:['#4a3259','#7c5772','#b3808a','#dba690','#f6cdaa','#fff0da'],fer:['#1c1330','#33234a','#5a4270','#93647a','#cf957f','#ffe2c4'],lum:['#3a1a1c','#7a3a24','#c9743c','#f3b56a','#ffd999','#fff3d6']},OEIL=(x,y)=>LB.vol.vue({x,y,s:1,hy:HZ});
/* une tour au loin : x, b son pied, w demi-largeur, top - toit la pointe ; o.f : ses fenêtres, [de côté, sous la corniche] */
function tourL(c,x,b,w,top,toit,sd,o){o=o||{};const q=w*.84,h=b-top+toit-17-q*2.9,k=o.k||0;LB.vol.tourelle6(c,OEIL(x,b),0,0,q,h,{R:RC,v:.36,cote:1,seed:sd,k:1,rond:1,hh:4.6,sw:7.5,voile:()=>['#c98a78',.1+k*.9],fen:(o.f||[]).map(([d,y])=>[h-8-y,d/q])})}
function murL(c,x0,x1,b,top,v){LB.vol.nappe(c,(u,z)=>[x0+u,b-z],x1-x0,b-top,{R:CI,hh:5.4,sw:10,j:.5,seed:x0|0,ton:(u,z)=>v+.05*z/(b-top)});poly(c,[[x0,top+3],[x0,top+6],[x1,top+6],[x1,top+3]],css(ramp(CI,.06),.7));poly(c,[[x0-1,top+3],[x0-1,top],[x1+1,top],[x1+1,top+3]],css(ramp(CI,v+.16)));trait(c,[[x0-1,top],[x1+1,top]],css(ramp(CI,.86),.8),.8);
  /* merlons : face, flanc que prend la lune, chaperon */for(let x=x0;x<x1-6;x+=10){poly(c,[[x,top],[x,top-6],[x+5,top-6],[x+5,top]],css(ramp(CI,v+.06)));poly(c,[[x+5,top],[x+5,top-6],[x+7,top-6.6],[x+7,top-.6]],css(ramp(CI,.7)));poly(c,[[x-.6,top-6],[x+1.2,top-7.8],[x+7.6,top-7.8],[x+5.6,top-6]],css(ramp(CI,.92)));trait(c,[[x+.4,top-3],[x+4.6,top-3]],css(ramp(CI,v-.14),.7),.6)}}
const TER=[424,560,266],BEF=[318,150],FAN=[[268,112,-1],[356,92,1],[846,140,1]],CHEM=[391,196];
function citadelle(c){
  c.save();c.translate(330,250);piton(c,{seed:19,w:118,h:92,R:teinte(CI,'#b9796f',.18),side:1,n:15,y:0,fond:'#cf8f7c'});c.restore();
  /* la terrasse : arches qui plongent dans les nuages, puis un pont */
  const [a,b,y]=TER;for(let i=0;i<5;i++){const x=a-6+i*29,w=29;poly(c,[[x,y+6],[x+w,y+6],[x+w,340],[x,340]],css(ramp(CI,.26)));c.fillStyle=css(ramp(teinte(CI,'#d79a82',.55),.62));c.beginPath();c.moveTo(x+6,340);c.lineTo(x+6,y+27);c.quadraticCurveTo(x+w/2+1,y+9,x+w-3,y+27);c.lineTo(x+w-3,340);c.fill();c.fillStyle=css(ramp(CI,.74));c.fillRect(x+w-3,y+22,3,90);c.fillStyle=css(ramp(CI,.12));c.fillRect(x+3.4,y+20,2.6,90)}
  poly(c,[[a-14,y+8],[a-14,y-1],[b+2,y-1],[b+2,y+8]],css(ramp(CI,.4)));poly(c,[[a-14,y-1],[a-6,y-5],[b-4,y-5],[b+2,y-1]],css(ramp(CI,.8)));trait(c,[[a-14,y-1],[b+2,y-1]],css(ramp(CI,1),.8),1);
  /* corps de la citadelle */
  tourL(c,268,300,15,158,44,3,{f:[[1,16]],k:.12});tourL(c,392,300,11,206,24,5,{k:.1});murL(c,250,420,300,222,.24);
  tourL(c,356,300,21,152,58,7,{f:[[-5,18],[5,42]]});
  /* le petit beffroi : quatre piliers, un toit, et le vide où pend la cloche */
  {const [x,q]=BEF,V=OEIL(x,300),R=RC,U=(t,a)=>css(ramp(CI,t),a),y1=q+36,h=300-y1,o_={R:CI,hh:4.6,sw:7.5,cote:1,n:14,rond:1,seed:9,voile:()=>['#c98a78',.1]};LB.vol.fut(c,V,0,0,()=>14,0,h-6,{...o_,v:.36});LB.vol.fut(c,V,0,0,Y=>14+3.4*cl((Y-h+6)/6),h-6,h,{...o_,hh:3,sw:4,v:.24});LB.vol.fut(c,V,0,0,()=>17.4,h,h+4,{...o_,hh:4,v:.44});
   LB.vol.fente6(c,(X,Y,Z)=>[x-2+X+(Z||0)*.3,300-Y],0,h-26,2.1,12,(t,a)=>css(ramp(CI,t),a==null?1:a),R,.42,1,1);
   /* la chambre ouverte : le plancher, les piliers du fond dans l'ombre, l'intérieur du toit, puis les piliers de devant, face et flanc */const pi=(X,w,y,z,f,g)=>{poly(c,[[X,z],[X,y],[X+w,y],[X+w,z]],U(f));poly(c,[[X+w,z],[X+w,y],[X+w+2,y-.8],[X+w+2,z-.8]],U(g));for(let Y=y+4;Y<z;Y+=5){trait(c,[[X+.4,Y],[X+w-.2,Y]],U(f-.14,.8),.6);trait(c,[[X+w+.2,Y],[X+w+1.8,Y-.6]],U(g-.2,.7),.6)}for(const Y of[y,z-2.2]){poly(c,[[X-1,Y+2.2],[X-1,Y],[X+w+1,Y],[X+w+1,Y+2.2]],U(f+.16));poly(c,[[X+w+1,Y+2.2],[X+w+1,Y],[X+w+3,Y-.8],[X+w+3,Y+1.4]],U(Math.min(1,g+.14)))}};
   poly(c,[[x-15,y1-4],[x-12,y1-7],[x+18,y1-7],[x+15,y1-4]],U(.5));for(const d of[-10.5,8.5])pi(x+d,2.6,q+4,y1-6,.12,.34);poly(c,[[x-17,q+6],[x-12,q+1],[x+14,q+1],[x+18,q+6]],U(.03));for(let i=0;i<6;i++)trait(c,[[x-14+i*5.4,q+6],[x-10+i*4.4,q+2]],U(.2),.8);
   /* la poutre qui porte la cloche */poly(c,[[x-14,q+7],[x-14,q+3.6],[x+14,q+3.6],[x+14,q+7]],css(ramp(BO,.2)));trait(c,[[x-14,q+3.8],[x+14,q+3.8]],css(ramp(BO,.62)),.7);
   for(const d of[-16,11])pi(x+d,3.6,q+4,y1-3,.3,.78);
   /* sablière à deux faces, bouts de chevrons, puis le toit : deux versants d'ardoises, l'arête, son épi */poly(c,[[x-19,q+6],[x-19,q+2.6],[x+16,q+2.6],[x+16,q+6]],U(.3));poly(c,[[x+16,q+6],[x+16,q+2.6],[x+20.5,q+1],[x+20.5,q+4.2]],U(.72));for(let i=0;i<8;i++)poly(c,[[x-18+i*4.4,q+4],[x-18+i*4.4,q+1.6],[x-16+i*4.4,q+1.6],[x-16+i*4.4,q+4]],U(.52));
   const cb=(a,b,u)=>[lp(a[0],b[0],u)-Math.sin(Math.PI*u)*(a[0]-b[0])*.17,lp(a[1],b[1],u)],s0=[x-1,q-30],A=[x-23,q+3],B_=[x+15,q+3.6],C_=[x+24,q+.6],pan=(P0,P1,v,sd)=>LB.vol.nappe(c,(u,z)=>{const a=cb(P0,s0,z/34),b=cb(P1,s0,z/34);return[lp(a[0],b[0],u/40),lp(a[1],b[1],u/40)]},40,33.6,{R:RC.toit,hh:4,sw:5.4,j:.3,ecaille:1,bruit:.14,seed:sd,ton:()=>v});pan(A,B_,.34,5);pan(B_,C_,.74,8);
   {const L_=[];for(let i=0;i<=8;i++)L_.push(cb(B_,s0,i/8));trait(c,L_,css(ramp(RC.toit,.95),.8),1);const M_=[];for(let i=0;i<=8;i++)M_.push(cb(C_,s0,i/8));trait(c,M_,css(ramp(RC.toit,1),.8),.9);trait(c,[A,B_],U(.06),1.2);trait(c,[B_,C_],U(.3),1)}trait(c,[s0,[s0[0],s0[1]-9]],U(.3),1.4);c.fillStyle=U(.86);c.beginPath();c.arc(s0[0],s0[1]-3,1.8,0,TAU);c.fill()}
  /* logis bas : une vraie maison du bâti commun, trois fenêtres allumées */
  {const M=LB.vol.maison6(c,383,248,34,19,17,.4,{R:RC,type:1,d:-1,lune:-1});for(const f of M){const [X,Y,q]=f;c.fillStyle='#f3b56a';c.fillRect(X-1.5,Y-2.2,3,4.4);c.fillStyle='#ffe2ac';c.fillRect(X-1.5,Y-2.2,1.2,4.4)}if(M.ch){CHEM[0]=M.ch[0];CHEM[1]=M.ch[1]}}/* le mur passe devant elle */murL(c,366,424,300,240,.34);
  /* tout au bout, une tour seule : une autre maison des Veilleurs */
  tourL(c,846,330,9,184,44,13,{k:.42,f:[[0,12]]});
  /* la brume monte du vide et mange les pieds */
  c.save();c.globalCompositeOperation='source-atop';c.fillStyle=lg(c,0,226,0,316,[[0,'rgba(222,154,132,0)'],[.6,'rgba(222,154,132,.42)'],[1,'rgba(230,166,140,.9)']]);c.fillRect(-MG,220,W,130);c.restore()}
/* ---------- 3. la cour ---------- */
/* rempart du fond : merlons vus en perspective, flanc tourné vers le point de fuite ; un pan est tombé */
const ZR=800,ZR2=884,H0=78,XG=60,XD=1180,MER=[];for(let x=74,i=0;x<1180;x+=150,i++)MER.push([x,x+92,i===3?102:142,i===3]);
function rempart(c){const w=(a,b,Z,h,p,q)=>[P(a,Z,h),P(b,Z,h),P(b,p,q),P(a,p,q)];
  const dessus=(a,b,h,v,s)=>couvre(c,(x,y)=>w(x,y,ZR2,h,ZR,h),a,b,44,v,s);poly(c,w(XG-200,XD+80,ZR2,H0,ZR,H0),css(ramp(PI_,.3)));dessus(XG-200,XD+80,H0,.7,41);
  for(const [a,b,h,k] of MER){const e=k?b-30:b,s=(a+e)/2<VX?1:-1,x=s>0?e:a;
    /* flanc : à gauche on voit le côté droit (à la lune), à droite le côté gauche (dans l'ombre) */
    if(!k){const v=x<L[0]-60?.62:.4,r=rn(x|0);poly(c,[P(x,ZR2,H0),P(x,ZR2,h),P(x,ZR,h),P(x,ZR,H0)],css(ramp(PI_,v-.3)));for(let i=0;i<4;i++){const a0=lp(H0,h,i/4)+.4,b0=lp(H0,h,(i+1)/4)-.4;bloc(c,s>0?[P(x,ZR,b0),P(x,ZR2,b0),P(x,ZR2,a0),P(x,ZR,a0)]:[P(x,ZR2,b0),P(x,ZR,b0),P(x,ZR,a0),P(x,ZR2,a0)],v+(r()-.5)*.12,r,1,PI_,.5)}}
    appareil(c,face(ZR),a,e,H0,h,.24,(a|0)+3,PI_,15,34);dessus(a,e,h,.8,(a|0)+7);usee(c,P(a,ZR,h),P(e,ZR,h),7,.95,1.1,(a|0)+5);
    if(k){{const r=rn(77);bloc(c,[P(e,ZR,H0+13),P(e+13,ZR,H0+10),P(e+15,ZR,H0),P(e,ZR,H0)],.3,r,1,PI_,.5);bloc(c,[P(e+15,ZR,H0+8),P(e+22,ZR,H0+6),P(e+25,ZR,H0),P(e+15.5,ZR,H0)],.36,r,1,PI_,.45)}trait(c,[P(e,ZR,h),P(e-4,ZR,h-12),P(e,ZR,H0+13),P(e+14,ZR,H0+9),P(e+24,ZR,H0)],RIM+'.75)',1.1)}}
  appareil(c,face(ZR),XG-200,XD+80,0,H0,.2,31,PI_,15,34,(x,h)=>.07*(h/H0));usee(c,P(XG-200,ZR,H0),P(XD+80,ZR,H0),64,.8,1,37);
  lierre(c,[P(572,ZR,80),P(554,ZR,66),P(556,ZR,44),P(536,ZR,20)],13,66,5,2.5);{const [a,b,h]=MER[3],e=b-30;dessus(a,e,h,.8,(a|0)+7);usee(c,P(a,ZR,h),P(e,ZR,h),7,.95,1.1,(a|0)+5)}lierre(c,[P(270,ZR,120),P(262,ZR,90),P(276,ZR,50),P(268,ZR,10)],13,64,8,2.4);
  /* éboulis au pied du pan tombé */
  for(const [x,z,s] of [[610,752,12],[632,732,8],[590,738,7],[650,760,6]]){const p=P(x,z),q=s*F(z)*1.5;const r=rn(x),D=(u,v)=>[p[0]+q*u,p[1]+q*v];c.fillStyle='rgba(12,5,20,.42)';c.beginPath();c.ellipse(p[0]-q*.1,p[1]+q*.05,q*1.35,q*.28,0,0,TAU);c.fill();bloc(c,[D(-.86,-.78),D(.12,-.52),D(.1,.06),D(-.95,-.04)],.24,r,1,PI_,.45);bloc(c,[D(.12,-.52),D(.98,-.72),D(1,-.1),D(.1,.06)],.5,r,1,PI_,.45);bloc(c,[D(-.1,-1.02),D(.98,-.72),D(.12,-.52),D(-.86,-.78)],.72,r,1,PI_,.45)}}
/* la tour, à gauche : un corps carré ; sa façade file en profondeur, à la lune ; la porte y est percée, dans la même perspective */
const ZT0=-44,ZT1=560,PO=[112,214,132];
function tour(c){const S=cote(XG),Fa=face(ZT0),HT=520;
  poly(c,[S(ZT0,0),S(ZT0,HT),S(ZT1,HT+120),S(ZT1,0)],css(ramp(PI_,.16)));
  appareil(c,S,ZT0,ZT1,0,HT+100,.36,5,PI_,21,58,(z,h)=>.12*Math.exp(-Math.pow((h-250)/170,2))-.1*cl((60-h)/60)+.05*(z/ZT1));
  /* touches de lune qui glissent sur la pierre */
  c.save();T(c,[S(ZT0,0),S(ZT0,HT),S(ZT1,HT+120),S(ZT1,0)]);c.clip();{const g=c.createRadialGradient(170,150,10,170,150,150);g.addColorStop(0,'rgba(255,206,176,.13)');g.addColorStop(1,'rgba(255,206,176,0)');c.fillStyle=g;c.fillRect(20,0,240,320)}c.restore();
  /* façade de face, dans l'ombre */
  poly(c,[Fa(-500,0),Fa(-500,HT),Fa(XG,HT),Fa(XG,0)],css(ramp(PI_,.06)));appareil(c,Fa,-240,XG,0,HT,.11,6,PI_,21,52);
  /* chaînage d'angle : grosses pierres, une arête nette */
  for(let i=0,h=0;h<HT;i++,h+=27){const a=i%2?34:20,b=i%2?22:38;const r=rn(i*7+3);bloc(c,[S(ZT0,h+26.6),S(ZT0+b*1.4,h+26.6),S(ZT0+b*1.4,h+.4),S(ZT0,h+.4)],.5+(i%3)*.05,r,1,PI_,1.05);bloc(c,[Fa(XG-a,h+26.6),Fa(XG,h+26.6),Fa(XG,h+.4),Fa(XG-a,h+.4)],.2+(i%2)*.03,r,1,PI_,1.05)}
  usee(c,S(ZT0,0),S(ZT0,HT),34,.7,1.4,19);
  /* soubassement et cordon */
  for(const [h,e,v] of[[24,10,.5],[212,7,.6]]){const bas=h===24?0:h-15;couvre(c,(z0,z1)=>[P(XG,z0,h),P(XG,z1,h),P(XG+e,z1-e,h-6),P(XG+e,z0-e,h-6)],ZT0,ZT1,62,v+.18,h+3);couvre(c,(z0,z1)=>[P(XG+e,z0-e,h-6),P(XG+e,z1-e,h-6),P(XG+e,z1-e,bas),P(XG+e,z0-e,bas)],ZT0,ZT1,62,v-.06,h+3);couvre(c,(x0,x1)=>[P(x0,ZT0-e*.5,h-5),P(x1,ZT0-e*.5,h-5),P(x1,ZT0-e*.5,bas),P(x0,ZT0-e*.5,bas)],XG-260,XG+e,54,.17,h+9);usee(c,P(XG+e,ZT0-e,h-6),P(XG+e,ZT1,h-6),16,.8,1,h)}
  /* une archère, une lueur au fond */
  for(const [z,h] of[[330,262],[330,392]]){poly(c,[S(z-12,h+50),S(z+12,h+50),S(z+12,h),S(z-12,h)],css(ramp(PI_,.7)));poly(c,[S(z-5,h+45),S(z+8,h+45),S(z+8,h+5),S(z-5,h+5)],'#170c1a');poly(c,[S(z-1,h+40),S(z+6,h+40),S(z+6,h+8),S(z-1,h+8)],'#c9824e')}
  porte(c);lierre(c,[P(XG,520,330),P(XG,500,250),P(XG,530,170),P(XG,480,90),P(XG,520,20)],17,165,14,3)}
function porte(c){const S=cote(XG),[a,b,h]=PO,m=(a+b)/2,q=(b-a)/2,arc=(e,n,up)=>{const p=[S(a-e,up||0),S(a-e,h*.62)];for(let i=0;i<=n;i++){const t=Math.PI*i/n;p.push(S(m-Math.cos(t)*(q+e),h*.62+Math.sin(t)*(h*.38+e*.8)))}p.push(S(b+e,h*.62),S(b+e,up||0));return p};
  poly(c,arc(17,14),css(ramp(PI_,.2)));
  /* claveaux et piédroits, en perspective */
  const r=rn(9);for(let i=0;i<11;i++){const u=Math.PI*(i+.06)/11,v=Math.PI*(i+.94)/11,g=(t,e)=>S(m-Math.cos(t)*(q+e),h*.62+Math.sin(t)*(h*.38+e*.8));pave(c,(a_,b_)=>g(lp(u,v,a_),lp(1,16,b_)),16,14,.56+(r()-.5)*.14-.12*cl(-Math.sin(u)+.6),r,1,PI_,.7)}
  for(let i=0;i<5;i++)for(const s of[0,1]){const x0=s?b+1:a-16,x1=s?b+16:a-1,y0=i*h*.124+1,y1=(i+1)*h*.124-1;bloc(c,[S(x0,y1),S(x1,y1),S(x1,y0),S(x0,y0)],.52+(r()-.5)*.12,r,1,PI_,.8)}
  /* embrasure : on voit l'épaisseur du mur côté loin, dans l'ombre ; vantail un peu en retrait */
  poly(c,arc(0,14),'#120a14');c.save();T(c,arc(0,14));c.clip();const X2=XG-11,V=cote(X2);poly(c,[S(b,0),S(b,h),V(b,h),V(b,0)],css(ramp(PI_,.34)));
  for(let i=0;i<6;i++){const z0=lp(a,b,i/6)+1,z1=lp(a,b,(i+1)/6)-.5;bois(c,[V(z0,h+4),V(z1,h+4),V(z1,0),V(z0,0)],.4+(i%2)*.05,20+i,3)}
  for(const y of[26,82]){poly(c,[V(a,y+4),V(b-14,y+3),V(b-8,y),V(b-14,y-3),V(a,y-4)],'#1c1320');trait(c,[V(a,y+4),V(b-14,y+3)],RIM+'.5)',1)}c.restore();
  {const p=V(b-26,56);c.strokeStyle='#1c1320';c.lineWidth=2;c.beginPath();c.ellipse(p[0],p[1],2.600,4.400,0,0,TAU);c.stroke();c.strokeStyle=RIM+'.7)';c.lineWidth=.9;c.beginPath();c.ellipse(p[0],p[1],2.600,4.400,0,-1.200,.8);c.stroke()}
  /* deux marches devant le seuil, contre le mur : le dessus usé au jour, le nez qui déborde, la contremarche, le bout */
  for(const [e,y0,y1,k,s] of[[46,0,10,2,61],[23,10,20,0,67]]){const z0=a-20-k*6,z1=b+18+k*6,N_=3.4,d=2,r=rn(s),X=XG+e;
    /* l'ombre au pied */poly(c,[P(XG,z0-5,y0),P(X+3,z0-5,y0),P(X+7,z0+4,y0),P(X+7,z1+2,y0),P(X,z1,y0),P(XG,z0,y0)],'rgba(14,6,24,.5)');
    couvre(c,(a,b)=>[P(X,a,y1-N_),P(X,b,y1-N_),P(X,b,y0),P(X,a,y0)],z0,z1,64,.36,s+1);bloc(c,[P(XG,z0,y1-N_),P(X,z0,y1-N_),P(X,z0,y0),P(XG,z0,y0)],.17,r,1,PI_,.8);
    /* l'ombre sous le nez */poly(c,[P(X,z0,y1-N_),P(X,z1,y1-N_),P(X,z1,y1-N_-2),P(X,z0,y1-N_-2)],'rgba(14,6,24,.55)');poly(c,[P(XG,z0,y1-N_),P(X,z0,y1-N_),P(X,z0,y1-N_-1.6),P(XG,z0,y1-N_-1.6)],'rgba(14,6,24,.5)');
    /* les dalles du dessus, puis leur tranche */
    for(const [u,v] of[[0,.36],[.36,.7],[.7,1]]){const A=lp(z0-d,z1,u)+.5,B_=lp(z0-d,z1,v)-.5,t=.8+(r()-.5)*.1;bloc(c,[P(XG,B_,y1),P(X+d,B_,y1),P(X+d,A,y1),P(XG,A,y1)],t,r,1,PI_,.8,.35);bloc(c,[P(X+d,A,y1),P(X+d,B_,y1),P(X+d,B_,y1-N_),P(X+d,A,y1-N_)],.56,r,1,PI_,.45,.5)}
    bloc(c,[P(XG,z0-d,y1),P(X+d,z0-d,y1),P(X+d,z0-d,y1-N_),P(XG,z0-d,y1-N_)],.27,r,1,PI_,.45,.5);
    /* là où l'on pose le pied, la pierre est creusée et lisse */{const q=P(XG+e*.72,(a+b)/2,y1),g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,'rgba(255,220,192,.3)');g.addColorStop(.6,'rgba(255,220,192,.12)');g.addColorStop(1,'rgba(255,220,192,0)');c.save();T(c,[P(XG,z0,y1),P(XG,z1,y1),P(X+d,z1,y1),P(X+d,z0,y1)]);c.clip();c.translate(...q);c.scale(17,7);c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore()}
    /* l'ombre du mur, ou de la marche du dessus */poly(c,k?[P(XG,z0,y1),P(XG+26,z0,y1),P(XG+28,z1,y1),P(XG,z1,y1)]:[P(XG,z0,y1),P(XG+4,z0,y1),P(XG+4,z1,y1),P(XG,z1,y1)],'rgba(20,9,32,.34)');usee(c,P(X+d,z0-d,y1),P(X+d,z1,y1),7,.75,.8,s)}}
/* le dé de pierre sous un poteau : une base large, un fût chanfreiné, chacun ses trois faces, ses éclats et sa mousse */
function deP(c,z){const f=F(z),b=(e,h0,h1,s,v)=>{const r=rn(s),A=[P(GX0-e,z+e,h1),P(GX0+e,z+e,h1),P(GX0+e,z-e,h1),P(GX0-e,z-e,h1)],D=[P(GX0-e,z+e,h0),0,P(GX0+e,z-e,h0),P(GX0-e,z-e,h0)],pan=(Q,t)=>{poly(c,Q,css(ramp(PI_,t)));c.save();T(c,Q);c.clip();const x0=Math.min(...Q.map(q=>q[0])),x1=Math.max(...Q.map(q=>q[0])),y0=Math.min(...Q.map(q=>q[1])),y1=Math.max(...Q.map(q=>q[1]));for(let i=0;i<16;i++){const X=lp(x0,x1,r()),Y=lp(y0,y1,r()),l=(2+5*r())*f;c.fillStyle=css(ramp(PI_,t+(r()<.55?-.13:.13)),.5);c.beginPath();c.ellipse(X,Y,l,l*.3+.4,0,0,TAU);c.fill()}c.fillStyle=lg(c,0,y0,0,y1,[[0,'rgba(14,6,24,0)'],[1,'rgba(14,6,24,.4)']]);c.fillRect(x0,y0,x1-x0,y1-y0);const u=lp(x0,x1,.3+.4*r());trait(c,[[u,y0],[u+2*f,lp(y0,y1,.4)],[u-1*f,lp(y0,y1,.75)]],css(ramp(PI_,.04),.7),.9);c.restore()};
    pan([A[3],A[2],D[2],D[3]],v);pan([A[0],A[3],D[3],D[0]],v+.36);poly(c,A,css(ramp(PI_,v+.52)));trait(c,[A[0],A[3],A[2]],RIM+'.7)',1);trait(c,[A[3],D[3]],RIM+'.45)',.8);/* un coin parti */const g=A[2];poly(c,[g,[g[0]-5*f,g[1]],[g[0]-2*f,g[1]+3.500*f],[g[0],g[1]+4.500*f]],css(ramp(PI_,v+.16)))};
  {const O=[P(GX0-17,z+17,0),P(GX0-17,z-17,0),P(GX0+17,z-17,0)];poly(c,[[O[0][0]-3*f,O[0][1]],[O[1][0]-3*f,O[1][1]+3*f],[O[2][0]+5*f,O[2][1]+3*f],[O[2][0]+3*f,O[2][1]-6*f]],'rgba(12,5,20,.5)')}b(15.500,0,7,z+3|0,.18);b(11.500,7,17,z+9|0,.24);/* l'ombre du poteau, serrée au contact */{const s=9.500,q=[P(GX0-s,z+s,17.5),P(GX0-s,z-s,17.5),P(GX0+s,z-s,17.5)];trait(c,q,'rgba(12,5,20,.6)',2.200*f)}
  const g=rn(z*3+5|0);for(let i=0;i<9;i++){const p=P(GX0-15+g()*30,z-15.500,g()*3);c.fillStyle=css(ramp(LI,.3+.35*g()));c.beginPath();c.ellipse(p[0],p[1],(1.500+2*g())*f,1.200*f,0,0,TAU);c.fill()}}
/* la galerie, à droite : appentis contre le mur, poteaux alignés, tout file au même point */
const GX0=1030,GZ=[700,470,240,10],HE=156,HF=252;
function galerie(c){const M=cote(XD),z0=GZ[3]-60,z1=760,r=rn(63);
  /* mur du fond de la galerie, dans l'ombre, et son sol */
  poly(c,[P(GX0-10,ZR),P(XD,ZR),P(XD,-420),P(GX0-10,-420)],'rgba(14,8,26,.5)');poly(c,[M(ZR,0),M(ZR,HF),M(-420,HF),M(-420,0)],css(ramp(PI_,.05)));appareil(c,M,-420,ZR,0,HF-6,.1,88,PI_,21,60);
  /* râtelier contre le mur : bâtons d'exercice, une petite lanterne de bois au bout */
  const A=cote(XD-14);bois(c,[A(690,84),A(250,84),A(250,76),A(690,76)],.38,5,3);trait(c,[A(690,84),A(250,84)],css(ramp(BO,.7),.7),1);{/* son dessus, son ombre au mur, les consoles qui le portent, la lisse du bas où s'appuient les bâtons */poly(c,[A(690,75),A(250,75),A(250,66),A(690,68)],'rgba(8,4,16,.45)');for(const z of[640,500,360]){const p=[A(z,76),A(z-9,76),A(z-9,58),A(z,64)];bois(c,p,.3,z|0);trait(c,[p[0],p[1]],css(ramp(BO,.66)),.8)}const Bz=cote(XD-52);poly(c,[Bz(690,0),Bz(250,0),M(250,0),M(690,0)],'rgba(8,4,16,.3)');bois(c,[Bz(690,9),Bz(250,9),Bz(250,0),Bz(690,0)],.34,29);trait(c,[Bz(690,9),Bz(250,9)],css(ramp(BO,.66),.7),.9)}
  for(let i=0;i<8;i++){const z=670-i*56,a=P(XD-44,z,0),b=P(XD-12,z-6,128+((i*37)%5)*6),f=F(z);/* un bâton rond taillé à la main : son ombre au mur, le bois commun, son reflet, la poignée de cuir */{const n=[-(b[1]-a[1]),b[0]-a[0]],l=Math.hypot(...n),w=3.300*f,X=n[0]/l*w,Y=n[1]/l*w,q=[[a[0]+X,a[1]+Y],[b[0]+X*.8,b[1]+Y*.8],[b[0]-X*.8,b[1]-Y*.8],[a[0]-X,a[1]-Y]];poly(c,q.map(p=>[p[0]+5*f,p[1]+1.500*f]),'rgba(8,4,16,.45)');bois(c,q,.42+.05*(i%3),i*5+90,{j:n[0]>0?1:0});poly(c,[q[0],q[1],[lp(q[1][0],q[2][0],.34),lp(q[1][1],q[2][1],.34)],[lp(q[0][0],q[3][0],.34),lp(q[0][1],q[3][1],.34)]],X>0?'rgba(12,5,20,.4)':'rgba(255,206,160,.16)');for(let j=0;j<5;j++){const u=.46+j*.028,g=[lp(a[0],b[0],u),lp(a[1],b[1],u)];trait(c,[[g[0]-X*1.150,g[1]-Y*1.150-.8],[g[0]+X*1.150,g[1]+Y*1.150+.8]],j%2?'#2a1920':'#7a4a3c',2*f)}}c.save();c.translate(b[0],b[1]);c.scale(f*1.300,f*1.300);c.strokeStyle=css(ramp(BO,.4));c.lineWidth=2.400;c.beginPath();c.moveTo(0,1);c.quadraticCurveTo(-1,-9,-8,-8);c.stroke();lanterneBois(c,-8,-7,.55,0,.48);c.restore()}
  /* paille, à l'abri */
  const OL=(x,z,w,d,k)=>{const a=P(x-w,z),b=P(x+w,z),e=P(x+w,z+d),l=p=>[L[0]+(p[0]-L[0])*k,HZ+(p[1]-HZ)*k],A=l(a),B2=l(b),E2=l(e);c.fillStyle=lg(c,0,a[1],0,A[1],[[0,'rgba(14,6,26,.62)'],[.5,'rgba(14,6,26,.4)'],[1,'rgba(14,6,26,0)']]);T(c,[a,A,B2,E2,e,b]);c.fill()};
  for(const z of GZ)OL(GX0,z-12,12,24,1.45);OL(CHAT_B[0],CHAT_B[1],46.4,44,1.3);botte(c,1106,560,0,.86,5);botte(c,1108,561,36,.82,3);botte(c,1112,430,0,.9,8);
  /* poteaux, sablière, liens */
  for(const z of GZ){const s=8,q=[P(GX0-s,z-s,HE),P(GX0+s,z-s,HE),P(GX0+s,z-s,0),P(GX0-s,z-s,0)],l=[P(GX0-s,z+s,HE),q[0],q[3],P(GX0-s,z+s,0)];bois(c,q,.24,(z*3+7)|0);bois(c,l,.6,(z*5+3)|0,{j:0});{/* le lien de fer au pied, sur les deux faces */const w=8.6,f=h=>[P(GX0-w,z+w,h),P(GX0-w,z-w,h),P(GX0+w,z-w,h)],A=f(30),B=f(24);poly(c,[A[0],A[1],B[1],B[0]],LBO.M(.5));poly(c,[A[1],A[2],B[2],B[1]],LBO.M(.26));trait(c,A,LBO.M(.86,.8),.9)}deP(c,z);
    for(const d of[-1,1]){const u=P(GX0-3,z,HE-46),v=P(GX0-3,z+d*42,HE-6),t=5*F(z);/* l'aisselier : son épaisseur dessous, puis sa face */poly(c,[[u[0],u[1]+t],[v[0],v[1]+t],[v[0]+5*F(z),v[1]+t+1],[u[0]+5*F(z),u[1]+t+1.5]],css(ramp(BO,.08)));bois(c,[[u[0],u[1]-t],[v[0],v[1]-t],[v[0],v[1]+t],[u[0],u[1]+t]],d<0?.36:.52,(z+d*9)|0)}}
  /* pignon de devant : l'épaisseur du toit, vue en bout */
  const E=(u,z)=>P(lp(GX0-34,XD,u),z,lp(HE-6,HF,u));poly(c,[P(GX0-20,z0,HE-4),P(XD,z0,HF-10),P(XD,z0,HE-4)],css(ramp(BO,.08)));
  /* le dessous du toit, vu d'en bas : voliges dans l'ombre, chevrons, puis la sablière, sa face et son dessous */const D_1=(u,z,d)=>{const p=P(lp(GX0-34,XD,u),z,lp(HE-6,HF,u)-d);return p};
  for(let z=z1-10,i=0;z>z0+8;z-=46,i++){const a=D_1(.005,z,5),b=D_1(.005,z-11,5);poly(c,[a,b,P(GX0-6,z-11,HE-1),P(GX0-6,z,HE-1)],css(ramp(BO,.12)));sciage(c,[a,b,D_1(.005,z-11,13),D_1(.005,z,13)],.5,i+3)}
  poly(c,[P(GX0-8,z1,HE-12),P(GX0-8,z0,HE-12),P(GX0+8,z0,HE-12),P(GX0+8,z1,HE-12)],css(ramp(BO,.06)));bois(c,[P(GX0-8,z1,HE+2),P(GX0-8,z0,HE+2),P(GX0-8,z0,HE-12),P(GX0-8,z1,HE-12)],.44,71,{j:1});sciage(c,[P(GX0-8,z0,HE+2),P(GX0+8,z0,HE+2),P(GX0+8,z0,HE-12),P(GX0-8,z0,HE-12)],.34,9);{const g=[P(GX0-8,z1,HE+1),P(GX0-8,z0,HE+1),P(GX0-8,z0,HE-5),P(GX0-8,z1,HE-5)];poly(c,g,'rgba(12,6,20,.45)')}
  /* toit : bardeaux par rangs parallèles à l'égout */
  poly(c,[E(0,z1),E(0,z0),E(1,z0),E(1,z1)],css(ramp(AR,.14)));const n=8;for(let i=n-1;i>=0;i--)for(let z=z1+(i%2)*20;z>z0;){const w=34+r()*18,a=Math.min(z,z1),b=Math.max(z0,z-w+2.500);z-=w;if(a-b<5)continue;const k=.4+(r()-.5)*.16+.1*(1-i/n)+.08*((z1-a)/800),u0=i/n-(r()*.014),p=[E(u0,a),E(u0,b),E((i+1.300)/n,b),E((i+1.300)/n,a)];poly(c,p,css(ramp(AR,k)));trait(c,[p[0],p[1]],css(ramp(AR,k+.32),.7),1.100)}
  const v=(u,z,d)=>{const p=E(u,z);return[p[0],p[1]+d]};bois(c,[E(0,z0),E(1,z0),v(1,z0,11),v(0,z0,9)],.3,77,4);trait(c,[E(0,z0),E(1,z0)],RIM+'.75)',1.500);trait(c,[E(0,z1),E(0,z0)],RIM+'.6)',1.500);
  /* mousse et feuilles tombées sur les bardeaux */
  for(let i=0;i<34;i++){const p=E(r()*.9,lp(z1,z0,r()));c.fillStyle=css(ramp(i%3?LI:FE,.35+r()*.35));c.beginPath();c.ellipse(p[0],p[1],2.400+r()*2.400,1.300,.1,0,TAU);c.fill()}
  /* une botte devant, sur la cour : la place du chat */
  botte(c,...CHAT_B)}
const CHAT_B=[962,300,0,.86,12];
/* une botte : elle gonfle entre ses deux liens, ses brins sont couchés, coupés net au bout ; ombre dessous */
function botte(c,x,z,h,s,sd){const r=rn(sd),w=54*s,d=44,H=42*s,ST=['#1e1224','#402939','#6b4a4b','#9e705d','#d4a07d','#ffdab4'],LI_=[.26,.74],bo=u=>{const q=Math.min(...LI_.map(l=>Math.abs(u-l)));return cl(q/.16)*3.200*s},U=(k,a)=>css(ramp(ST,k),a);
  const top=u=>P(lp(x-w,x+w,u),z,h+H+bo(u)-2),bas=u=>P(lp(x-w,x+w,u),z,h+(u<.03||u>.97?1.500:0)),arr=u=>P(lp(x-w,x+w,u),z+d,h+H+bo(u)-2),L_=(f,n)=>Array.from({length:n+1},(_,i)=>f(i/n)),N=20,A=L_(top,N),B0=L_(bas,N),C0=L_(arr,N),fa=[...A,...B0.slice().reverse()],de=[...A,...C0.slice().reverse()];
  if(h<2){const a=bas(0),b=bas(1);poly(c,[[a[0]-4,a[1]+1],[b[0]+9,b[1]+1],[b[0]+4,b[1]+5],[a[0]+2,a[1]+5]],'rgba(12,5,20,.5)')}
  /* le bout : des centaines de brins coupés */if(x-w>VX){const g=P(x-w,z+d,h+H-2),l=P(x-w,z+d,h),q=[l,g,A[0],B0[0]];poly(c,q,U(.5));c.save();T(c,q);c.clip();for(let i=0;i<130;i++){const u=r(),v=r(),X=lp(l[0],B0[0][0],u),Y=lp(lp(g[1],A[0][1],u),lp(l[1],B0[0][1],u),v),k=r();c.fillStyle=U(k<.4?.24:k<.75?.66:.9,.85);c.beginPath();c.ellipse(X,Y,.8,1.100,0,0,TAU);c.fill()}c.fillStyle=lg(c,0,g[1],0,B0[0][1],[[0,'rgba(20,8,26,0)'],[1,'rgba(20,8,26,.5)']]);c.fillRect(l[0],g[1]-4,B0[0][0]-l[0]+2,B0[0][1]-g[1]+8);c.restore()}
  /* le dessus, puis la face */for(const [Q,k,n,y0,y1] of[[de,.7,70,C0[0][1],A[0][1]+2],[fa,.44,230,A[0][1]-3,B0[0][1]]]){poly(c,Q,U(k));c.save();T(c,Q);c.clip();c.lineCap='round';if(Q===fa)for(let i=0;i<5;i++){const Y=lp(y0,y1,(i+.5)/5);c.fillStyle=U(i%2?.38:.5,.5);c.beginPath();c.ellipse(lp(A[0][0],A[N][0],r()),Y,w*.7,H*.09,0,0,TAU);c.fill()}
    for(let i=0;i<n;i++){const X=lp(A[0][0]-4,A[N][0],r()),v=r(),Y=lp(y0,y1,v),l=6+r()*16,b=(r()-.5)*3,t=r();c.strokeStyle=U(k+(t<.3?-.17:t<.8?.09:.3)-(Q===fa?.1*v:0),.72);c.lineWidth=.7+r()*.8;c.beginPath();c.moveTo(X,Y);c.quadraticCurveTo(X+l/2,Y+b,X+l,Y+b*.6+(r()-.5)*2);c.stroke()}
    if(Q===fa){c.fillStyle=lg(c,0,y0,0,y1,[[0,'rgba(20,8,26,0)'],[.5,'rgba(20,8,26,.06)'],[1,'rgba(20,8,26,.55)']]);c.fillRect(A[0][0]-4,y0-4,2*w+8,y1-y0+8)}/* le creux que serre chaque lien */for(const u of LI_){const X=lp(A[0][0],A[N][0],u),q=c.createLinearGradient(X-9*s,0,X+9*s,0);q.addColorStop(0,'rgba(20,8,26,0)');q.addColorStop(.5,'rgba(20,8,26,.42)');q.addColorStop(1,'rgba(20,8,26,0)');c.fillStyle=q;c.fillRect(X-9*s,y0-5,18*s,y1-y0+10)}c.restore()}
  /* les liens : deux brins de ficelle tordue, un noeud */for(const u of LI_){const t=top(u),b=bas(u),g=arr(u),q=[[b[0],b[1]],[t[0]+.8,(t[1]+b[1])/2],[t[0],t[1]],[g[0],g[1]]];trait(c,q.map(p=>[p[0]+1.200,p[1]+.8]),'rgba(16,6,22,.6)',2.600);trait(c,q,'#4a3230',2.200);c.save();c.setLineDash([1.800,2.200]);trait(c,q,'#d8a884',1.100);c.restore()}{const u=LI_[1],t=top(u),b=bas(u),Y=lp(t[1],b[1],.3);c.fillStyle='#4a3230';c.beginPath();c.ellipse(t[0]+.6,Y,2.600,2.200,0,0,TAU);c.fill();trait(c,[[t[0]+1,Y],[t[0]+5,Y+4],[t[0]+4.500,Y+7]],'#a87c66',1);trait(c,[[t[0],Y],[t[0]-3,Y+5]],'#d8a884',.9)}
  /* l'arête prend le jour, des brins dépassent partout */trait(c,C0,RIM+'.6)',.9);for(let i=0;i<34;i++){const u=r(),h_=r()<.6,p=h_?top(u):bas(u),l=3+r()*8,a=(h_?-1:1)*(.15+r()*.7)+(r()<.5?Math.PI:0);trait(c,[p,[p[0]+Math.cos(a)*l,p[1]-Math.abs(Math.sin(a))*l*(h_?.7:.15)]],U(.42+r()*.45),.9)}}
/* petite lanterne taillée dans le bois : la lanterne de l'ordre, même chapeau, même cage, mais pas de verre et rien dedans. s échelle, a balancement, v clarté */
const LAN=['M-14 -8.6Q-8.6 -11.6 -6.2 -17.4L6.2 -17.4Q8.6 -11.6 14 -8.6Q0 -5.6 -14 -8.6Z','M-6.8 -17Q-3 -20.6 -1.6 -26L1.6 -26Q3 -20.6 6.8 -17Q0 -15.4 -6.8 -17Z','M-10.6 11.4Q0 14.4 10.6 11.4L8 16.4Q0 18.8 -8 16.4Z'].map(d=>new Path2D(d));
function lanterneBois(c,x,y,s,a,v){v=v==null?.5:v;const U=(k,z)=>css(ramp(BO,cl(v+k)),z);c.save();c.translate(x,y);c.rotate(a||0);c.scale(s*.86,s*.86);c.translate(0,34);
  /* le fond de la cage, dans l'ombre, et ses barreaux de derrière */poly(c,[[-10.6,-9],[10.6,-9],[8.8,12],[-8.8,12]],U(-.44));for(const d of[-2.2,2.6])poly(c,[[d-1,-8],[d+1,-8],[d*.9+.9,12],[d*.9-.9,12]],U(-.28));poly(c,[[-10,9],[10,9],[8.8,12.6],[-8.8,12.6]],U(-.12));
  /* quatre montants, deux faces chacun, et la traverse du milieu */for(const [a0,a1,w] of[[-10.4,-8.700,2.4],[-4.9,-4.2,2],[4.9,4.2,2],[10.4,8.700,2.4]]){poly(c,[[a0-w/2,-9],[a0+w/2,-9],[a1+w/2,12.4],[a1-w/2,12.4]],U(a0<0?.12:-.06));poly(c,[[a0-w/2,-9],[a0-w/2+.8,-9],[a1-w/2+.8,12.4],[a1-w/2,12.4]],U(a0<0?.4:.2));poly(c,[[a0+w/2-.7,-9],[a0+w/2,-9],[a1+w/2,12.4],[a1+w/2-.7,12.4]],U(-.3))}
  /* chapeau, col et socle : bois tourné, clair d'un côté, sombre de l'autre, une veine */LAN.forEach((p,i)=>{c.fillStyle=U(.04);c.fill(p);c.save();c.clip(p);c.fillStyle=U(.26);c.fillRect(-15,-27,11,46);c.fillStyle=U(-.22);c.fillRect(5,-27,12,46);c.strokeStyle=U(-.2,.7);c.lineWidth=.8;const y=[-11.500,-20,14.6][i];for(const d of[0,2.6]){c.beginPath();c.moveTo(-14,y+d);c.quadraticCurveTo(0,y+d+2.6,14,y+d);c.stroke()}c.restore()});
  c.lineCap='round';c.strokeStyle='rgba(12,5,18,.5)';c.lineWidth=2;c.beginPath();c.moveTo(-10.500,-6.800);c.quadraticCurveTo(0,-4,10.500,-6.800);c.stroke();c.strokeStyle=U(.42);c.lineWidth=1.200;c.beginPath();c.moveTo(-14,-8.600);c.quadraticCurveTo(0,-5.400,14,-8.600);c.stroke();c.strokeStyle='#1c1320';c.lineWidth=2.8;c.beginPath();c.arc(0,-30,3.6,0,TAU);c.stroke();c.strokeStyle=U(.2);c.lineWidth=1.500;c.beginPath();c.arc(-.2,-30.2,3.6,0,TAU);c.stroke();c.restore()}
/* sol, ombres portées comprises */
function sol(c){c.fillStyle=css(ramp(DA,.12));c.fillRect(-MG,P(0,800)[1],W,540);const r=rn(12),lu=(x,z)=>.1*Math.exp(-Math.pow((x-640)/380,2))+.05*cl(-z/500);
  dalles((p,x,z,j,q)=>{if(!horsRond(x,z))return;const v=.24+lu(x,z)+(q-.5)*.12;bloc(c,p,v,rn((q*9e4|0)+1),x<640?1:-1,DA,grain((p[2][1]-p[0][1])*1.5))});
  c.fillStyle=css(ramp(DA,.1));T(c,Array.from({length:60},(_,i)=>P(CX+Math.cos(i/60*TAU)*(CR[6]+4),-Math.sin(i/60*TAU)*(CR[6]+4))));c.fill();
  rond((p,x,z,j,q)=>{const us=Math.exp(-Math.pow((x-300)/64,2)-Math.pow(z/60,2)),v=(j===5?.42:.29+(j%2)*.035)+lu(x,z)+(q-.5)*.12+.1*us;const m=p.length/2,E=(i,u)=>{const t=u*(m-1),k=Math.min(m-2,t|0),A=i?p[2*m-1-k]:p[k],D=i?p[2*m-2-k]:p[k+1];return[lp(A[0],D[0],t-k),lp(A[1],D[1],t-k)]},o=z<0?0:1,s=E(0,0)[0]<E(0,1)[0]?1:-1,F_=(u,w)=>{const t=s>0?u:(1-u),a=E(1-o,t),b=E(o,t);return[lp(a[0],b[0],w),lp(a[1],b[1],w)]},a=F_(.5,0),b=F_(.5,1),h=Math.hypot(a[0]-b[0],a[1]-b[1]),l=Math.hypot(F_(0,.5)[0]-F_(1,.5)[0],F_(0,.5)[1]-F_(1,.5)[1]);pave(c,F_,l,h,v,rn((q*9e4|0)+1),x<640?1:-1,DA,grain(Math.min(l,h)*1.3))});
  c.save();c.globalAlpha=.5;for(const [x,z,a,b] of[[300,2,44,20],[286,-8,20,9],[322,-6,18,8]]){const p=P(x,-z);c.fillStyle='rgba(255,206,176,.16)';c.beginPath();c.ellipse(p[0],p[1],a,b*.42,0,0,TAU);c.fill()}c.restore();
  B(c,null,[-MG,350,W,190],70,'rgba(18,8,30,.16)',67,.02,60,4);
  /* la lune passe entre les merlons : des bandes de lumière viennent vers nous, l'ombre du rempart couvre le fond */
  const om=lg(c,0,352,0,424,[[0,'rgba(20,9,34,.6)'],[.6,'rgba(20,9,34,.4)'],[1,'rgba(20,9,34,0)']]);c.fillStyle=om;c.fillRect(-MG,352,W,80);
  const V=[L[0],HZ],y0=402,y1=548,ray=(X,y)=>{const q=P(X,ZR);return[V[0]+(q[0]-V[0])*(y-HZ)/(q[1]-HZ),y]};c.save();c.beginPath();c.moveTo(...P(XG+4,ZR));c.lineTo(...P(GX0,ZR));c.lineTo(...P(GX0,-420));c.lineTo(...P(XG+4,-420));c.clip();
  for(let i=0;i<MER.length-1;i++){const a=MER[i][3]?MER[i][1]-26:MER[i][1]+4,b=MER[i+1][0]-4;c.fillStyle=lg(c,0,y0,0,y1,[[0,'rgba(255,190,150,0)'],[.16,'rgba(255,190,150,.2)'],[.6,'rgba(255,184,150,.13)'],[1,'rgba(255,180,150,.03)']]);T(c,[ray(a,y0),ray(b,y0),ray(b,y1),ray(a,y1)]);c.fill()}c.restore();
  /* ombre de la tour et de la galerie sur les dalles */
  poly(c,[P(XG,ZT1),P(XG+16,ZT1-50),P(XG+30,ZT0),P(-300,-400),P(-600,ZT0),P(XG,ZT0)],'rgba(18,8,32,.4)');
  for(const [x,z,s,d] of[[104,420,.8,5],[610,-262,.9,9],[812,120,.7,13],[96,-190,1,17],[905,-120,.9,21],[330,770,.6,25],[520,775,.55,27],[846,765,.6,31],[1000,620,.6,35]]){const p=P(x,z);touffe(c,p[0],p[1],(s*.3+.7)*F(z),d)}
  const g=rn(33);for(let i=0;i<54;i++){const a=g()*TAU,d=Math.sqrt(g()),x=660+Math.cos(a)*d*150,z=Math.sin(a)*d*110+20,p=P(x,z),l=(4+g()*8)*F(z),t=g()*TAU;trait(c,[[p[0],p[1]],[p[0]+Math.cos(t)*l,p[1]+Math.sin(t)*l*.35]],css(ramp(['#332130','#7a544f','#b98a6e','#f2c6a2'],g())),1.2)}
  for(let i=0;i<60;i++){const x=100+g()*900,z=g()<.55?520+g()*260:-g()*280,p=P(x,z),s=(2.4+g()*2.6)*F(z);c.fillStyle=css(ramp(FE,.35+g()*.4));c.beginPath();c.ellipse(p[0],p[1],s*1.5,s*.6,g()*3,0,TAU);c.fill()}}
/* la potence de levage, fixée à la façade, au-dessus du joueur ; sa poulie, et la cloche de la cour */
const POU=[300,98],CLO=[190,96];
function potence(c){const y=84,y0=y-14,y1=y+92,M0=54,M1=69,O=[7,9];/* une seule charpente, dans un seul plan, à quelques pouces du mur : un montant, la poutre et la jambe qui s'y emboîtent */
  const jambe=[[M1-1,y+62],[134,y+6],[148,y+6],[M1-1,y+77]],corps=[[[M0,y0],[M1,y0],[M1,y1],[M0,y1]],[[M1,y-8],[322,y-7],[322,y+7],[M1,y+8]],jambe];
  /* son ombre sur la façade : toute la charpente, d'un seul tenant */{const p=new Path2D(),XM=P(XG,ZT1)[0];for(const L of corps){L.forEach((q,i)=>{const a=[Math.min(XM,q[0]+O[0]),q[1]+O[1]];i?p.lineTo(...a):p.moveTo(...a)});p.closePath()}c.save();c.globalCompositeOperation='source-atop';c.fillStyle='rgba(20,9,32,.4)';c.fill(p);c.restore()}
  /* la jambe : son dessous, sa face */poly(c,[[M1-1,y+77],[148,y+6],[151,y+7.5],[M1-1,y+81]],css(ramp(BO,.05)));bois(c,jambe,.36,43);trait(c,[jambe[0],jambe[1]],RIM+'.35)',.8);
  /* le montant : sa joue au jour, son pied, sa tête */poly(c,[[M1,y0],[M1+2.6,y0+1.6],[M1+2.6,y1+1.6],[M1,y1]],css(ramp(BO,.2)));poly(c,[[M0,y1],[M1,y1],[M1+2.6,y1+1.6],[M0+2.6,y1+2.6]],css(ramp(BO,.05)));bois(c,corps[0],.38,47,6);trait(c,[[M0,y0],[M1,y0]],RIM+'.85)',1.3);trait(c,[[M1-.4,y0+1],[M1-.4,y1-1]],RIM+'.3)',.7);
  /* la poutre : son dessous, sa face, le bout scié */poly(c,[[M1,y+8],[322,y+7],[328,y+9.5],[M1+2.6,y+11]],css(ramp(BO,.05)));bois(c,[[M1-.5,y-8],[322,y-7],[322,y+7],[M1-.5,y+8]],.38,41,6);trait(c,[[M1,y-8],[322,y-7]],RIM+'.85)',1.3);sciage(c,[[322,y-7],[329,y-4.6],[329,y+9.6],[322,y+7]],.74,4);
  /* les ferrures : elles passent d'un bois sur l'autre et les tiennent ensemble ; deux colliers scellent le montant au mur */
  const plaque=(p,s,n)=>{poly(c,p.map(q=>[q[0]+1.3,q[1]+1.7]),'rgba(12,6,16,.6)');ferrure(c,p,.36,s,n);trait(c,[p[0],p[1]],RIM+'.7)',.9)};
  plaque([[M0+1,y-4.6],[M1+20,y-4.6],[M1+20,y+4.4],[M0+1,y+4.4]],61,4);{const a=[M0+2,y+74],d=[.76,-.65],n=[.65,.76],q=(u,v)=>[a[0]+d[0]*u+n[0]*v,a[1]+d[1]*u+n[1]*v];plaque([q(0,-4.4),q(30,-4.4),q(30,4.4),q(0,4.4)],67,3)}
  for(const h of[y+26,y+85]){poly(c,[[M0-4,h],[M0,h-1],[M0,h+7],[M0-4,h+8]],LBO.M(.12));plaque([[M0-1,h-1],[M1+1,h-1],[M1+1,h+7],[M0-1,h+7]],h|0,2);poly(c,[[M1+1,h-1],[M1+3.4,h+.4],[M1+3.4,h+8.2],[M1+1,h+7]],LBO.M(.55))}
  for(const x of[137,187,226,290]){ferrure(c,[[x,y-8.6],[x+7,y-8.6],[x+7,y+8.6],[x,y+8.6]],.36,x,2);poly(c,[[x,y+8.6],[x+7,y+8.6],[x+9,y+11.6],[x+2,y+11.6]],LBO.M(.06));trait(c,[[x,y-8.6],[x+7,y-8.6]],RIM+'.8)',1)}
  /* la poulie : une chape de fer à deux joues, un rouet de bois entre les deux, sa gorge et son axe */c.save();c.translate(...POU);const disque=(x,y,q,col)=>{c.fillStyle=col;c.beginPath();c.ellipse(x,y,q*.92,q,0,0,TAU);c.fill()};
  poly(c,[[5,-10],[9,-10],[10,8],[6,8]],LBO.M(.1));/* joue du fond, la gorge en creux où passe la corde, joue de devant */disque(5.4,5,9.6,css(ramp(BO,.16)));disque(4.6,4.8,8.8,css(ramp(BO,.42)));disque(3.4,4.6,6.8,css(ramp(BO,.02)));disque(2,4.4,6.6,css(ramp(BO,.12)));
  {const A=[];for(let i=0;i<=12;i++){const g=-Math.PI*1.02+i/12*Math.PI*1.12;A.push([2.8+Math.cos(g)*7.4,4.5+Math.sin(g)*7.9])}trait(c,A,'#2a1920',4.2);trait(c,A,'#6e4e44',3);c.save();c.setLineDash([2.2,3.2]);trait(c,A,'#c79a78',1.500);c.restore()}
  disque(-1.8,4,9.6,css(ramp(BO,.14)));{const r_=9.2,Q_=(u,v)=>{const a=u*TAU,d=r_*(1-.6*v);return[-2.2+Math.cos(a)*d*.92,3.8+Math.sin(a)*d]};LBO.planche(c,Q_,58,8,.52,17,{net:1,noeud:0})}for(let i=0;i<4;i++){const g=i*Math.PI/2+.5;trait(c,[[-2.2+Math.cos(g)*4,3.8+Math.sin(g)*4],[-2.2+Math.cos(g)*8.2,3.8+Math.sin(g)*8.6]],css(ramp(BO,.04)),.9)}disque(-2.2,3.8,3.9,css(ramp(BO,.3)));c.strokeStyle=RIM+'.8)';c.lineWidth=1;c.beginPath();c.ellipse(-2.2,3.8,8.4,9.1,0,Math.PI*1.02,Math.PI*1.75);c.stroke();
  poly(c,[[-5,-10],[0,-10],[.2,6.500],[-4.6,6.500]],LBO.M(.34));trait(c,[[-5,-10],[-4.6,6.500]],LBO.M(.8,.8),.8);LBO.clou(c,-2.2,4,2.2,.55,3,0);c.restore()}
/* ---------- 4. la branche devant nous, feuilles d'automne : trois masses qui respirent chacune à leur rythme ---------- */
const TU=[[1052,34,176,96,3],[930,14,150,72,8],[1010,92,120,62,12],[1118,108,110,80,17]];
function touffeF(q,w,h,sd){const r=rn(sd),cx=w*.75,cy=h*.8;for(let j=0;j<3;j++)for(let i=0;i<90;i++){const a=r()*TAU,d=Math.pow(r(),.6)*(1-.16*j),x=cx+Math.cos(a)*d*w*.5-j*2,y=cy+Math.sin(a)*d*h*.5+j*1.500,s=5+r()*5,t=r()*TAU,b=cl(.5-Math.cos(a)*d*.6+Math.sin(a)*d*.4),C=Math.cos(t)*s,S=Math.sin(t)*s;poly(q,[[x-C,y-S],[x-S*.6-C*.1,y+C*.6-S*.1],[x+C*1.300,y+S*1.300],[x+S*.6-C*.1,y-C*.6-S*.1]],css(ramp(FE,[.06,.22,.36][j]+b*[.06,.18,.4][j]+(r()-.5)*.1)))}}
function branche(c){const R=(p,w,v)=>{for(let i=0;i<p.length-1;i++){const a=p[i],b=p[i+1],wa=lp(w,1.500,i/(p.length-1)),wb=lp(w,1.500,(i+1)/(p.length-1)),l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=[-(b[1]-a[1])/l,(b[0]-a[0])/l];poly(c,[[a[0]-n[0]*wa,a[1]-n[1]*wa],[b[0]-n[0]*wb,b[1]-n[1]*wb],[b[0]+n[0]*wb,b[1]+n[1]*wb],[a[0]+n[0]*wa,a[1]+n[1]*wa]],css(ramp(BO,v)));trait(c,[[a[0]-n[0]*wa,a[1]-n[1]*wa],[b[0]-n[0]*wb,b[1]-n[1]*wb]],css(ramp(BO,v+.42),.7),1)}};
  R([[1140,92],[1086,66],[1030,56],[978,36],[926,40],[884,30],[846,40]],9,.12);R([[1030,56],[1000,84],[962,98]],4,.12);R([[978,36],[950,14],[918,2]],4,.12)}
/* ---------- calques ---------- */
let K=1,S={};
/* posé au pixel près : la copie d'un calque reste une simple recopie, bien moins chère sur téléphone */
const calque=(x,y,w,h,k,f)=>{const X=Math.floor(x*k)/k,Y=Math.floor(y*k)/k;w+=x-X;h+=y-Y;x=X;y=Y;const e=LB.mem.watch(mk(Math.ceil(w*k),Math.ceil(h*k))),c=e.getContext('2d');c.setTransform(k,0,0,k,-x*k,-y*k);f(c);return{e,x,y,w:e.width/k,h:e.height/k}};
const met=(c,s,x,y)=>{const X=x==null?s.x:x,Y=y==null?s.y:y;s.bx?pose(c,s.e,s.bx,X,Y,s.w,s.h):c.drawImage(s.e,X,Y,s.w,s.h)};
const utile=s=>{s.bx=decoupe(s.e);return s};
/* les deux cloches de la cour : la cloche commune (LB.cloches), en bronze, à deux finesses */
const bronze=k=>{const p=LB.cloches.sprite({grp:'k'},{on:true,nue:1,k,jet:true});return{e:p.e,p}};
function cuit(k){K=k;libere();S.clo=bronze(k*.3);S.clp=bronze(k*.8);S.ciel=calque(-MG,0,W,322,k,ciel);S.cita=utile(calque(196,84,680,236,k,citadelle));
  /* nuages qui passent, mer de nuages en deux bandes */
  const q=Math.min(k,2);S.nu=[[300,34,5],[210,24,17],[250,28,29]].map(([w,h,s])=>calque(0,0,w*1.300,h*2.400,q,c=>{HB.amas(c,w*.65,h*1.700,w,h,s,NU,.34,.55,[w*2.200,-90],ramp(NU,.34));c.setTransform(q,0,0,q,0,0);c.globalCompositeOperation='destination-out';c.fillStyle=lg(c,0,h*1.050,0,h*1.720,[[0,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,1)']]);c.fillRect(0,h*1.050,w*1.300,h*2);c.fillStyle=lg(c,0,0,w*1.300,0,[[.08,'rgba(0,0,0,1)'],[.3,'rgba(0,0,0,0)'],[.7,'rgba(0,0,0,0)'],[.92,'rgba(0,0,0,1)']]);c.fillRect(0,0,w*1.300,h*3)}));
  const R=['#5b4068','#7b5672','#a4707e','#d0968a','#f2c4a4','#fff0d8'];S.mer=[[13,14,.42],[31,17,.3]].map(([s,z,b])=>calque(0,0,W+80,64,q,c=>{const r=rn(s),fd=ramp(R,b*.9+.1),A=[];for(let j=0;j<2;j++)for(let x=-40;x<W+120;){const g=.55+.8*r(),l=z*(4+3.4*r())*g;A.push([x+l*.4,z*(1.9+j*1.15)+4*r(),l,z*g*(j?.95:1.3)]);x+=l*(.42+.3*r())}c.fillStyle=lg(c,0,z*1.2,0,z*2.6,[[0,css(fd,0)],[1,css(fd)]]);c.fillRect(0,z*1.2,W+80,64);/* six modèles peints, recopiés à leur taille */const M=[0,1,2,3,4,5].map(i=>{const e=mk(Math.ceil(z*9*q),Math.ceil(z*3*q)),g=e.getContext('2d');g.scale(q,q);HB.amas(g,z*4.5,z*2.4,z*6,z*1.6,s*31+i*97,R,b,.62,[z*(i<3?14:-5),-60],null,i<4?1:0);return e});for(const [x,y,l,h] of A){const i=(r()*3|0)+(x>L[0]+MG+40?3:0),u=l/(z*6),v=h/(z*1.6);c.drawImage(M[i],x-z*4.5*u,y-z*2.4*v,z*9*u,z*3*v)}M.forEach(e=>{e.width=0})}));
  S.cour=utile(calque(-MG,0,W,540,k,c=>{rempart(c);sol(c);galerie(c);tour(c);potence(c);
    /* les bords et le bas s'assombrissent, comme au Chapitre I */
    c.globalCompositeOperation='source-atop';c.fillStyle=lg(c,-MG,0,60,0,[[0,'rgba(12,5,24,.55)'],[1,'rgba(12,5,24,0)']]);c.fillRect(-MG,0,230,540);c.fillStyle=lg(c,930,0,1120,0,[[0,'rgba(12,5,24,0)'],[1,'rgba(12,5,24,.55)']]);c.fillRect(920,0,200,540);c.fillStyle=lg(c,0,464,0,540,[[0,'rgba(12,5,24,0)'],[1,'rgba(12,5,24,.55)']]);c.fillRect(-MG,464,W,80)}));
  S.br=utile(calque(830,0,300,120,k,branche));S.tu=TU.map(([x,y,w,h,s])=>calque(0,0,w*1.500,h*1.600,k,c=>touffeF(c,w,h,s)));
  /* bouffées de brume */
  S.br2=calque(0,0,320,60,1,c=>{c.translate(160,30);c.scale(1,.19);const g=c.createRadialGradient(0,0,0,0,0,158);g.addColorStop(0,'rgba(240,176,152,.5)');g.addColorStop(.55,'rgba(236,166,150,.2)');g.addColorStop(1,'rgba(230,160,150,0)');c.fillStyle=g;c.fillRect(-160,-160,320,320)});
  lumiere(k)}
/* la lumière de la lanterne sur les dalles */
function lumiere(k){const N=cb=>{const co=(p,x,z)=>{const y=p.reduce((s,a)=>s+a[1],0)/p.length,m=p.reduce((s,a)=>s+a[0],0)/p.length;cb(p,m,y)};dalles((p,x,z)=>{if(horsRond(x,z))co(p,x,z)});rond((p,x,z)=>co(p,x,z))};
  /* une seule flaque, qui s'éteint en s'éloignant ; les joints restent dans l'ombre */
  const [cx_,cy_,rx,ry]=[346,SOL+4,176,48];S.lan=calque(cx_-rx-4,cy_-ry-4,2*rx+8,2*ry+8,k,q=>{q.beginPath();N(p=>{p.forEach((a,i)=>i?q.lineTo(a[0],a[1]):q.moveTo(a[0],a[1]));q.closePath()});q.clip();q.translate(cx_,cy_);q.scale(1,ry/rx);const g=q.createRadialGradient(0,0,0,0,0,rx);g.addColorStop(0,'rgba(255,212,128,.46)');g.addColorStop(.35,'rgba(255,190,106,.32)');g.addColorStop(.7,'rgba(242,152,94,.13)');g.addColorStop(1,'rgba(240,150,92,0)');q.fillStyle=g;q.fillRect(-rx,-rx,2*rx,2*rx)})}
function libere(){const v=s=>{if(Array.isArray(s))s.forEach(v);else if(s&&s.e)s.e.width=0};for(const n in S)v(S[n]);S={}}
/* ---------- le vivant ---------- */
/* vent : une houle lente et ses rafales, la même pour tout ce qui bouge */
const vent=t=>.62+.24*Math.sin(t*.41)+.14*Math.sin(t*.97+1.300);
function oiseaux(c,t){const per=31,u=((t+9)%per)/15;if(u>1)return;const n=((t+9)/per|0)%2,x0=lp(900,150,u),y0=lp(n?96:62,n?70:104,u);c.lineCap='round';c.lineJoin='round';for(let i=0;i<7;i++){const a=Math.ceil(i/2),s=i%2?1:-1,x=x0+a*15+(i%3)*3+Math.sin(t*.9+i)*2,y=y0+a*7*s+Math.sin(t*1.300+i*2)*2,pl=Math.sin(t*(7.600+i%3*.5)+i*1.900),pa=.5+.5*Math.sin(t*.7+i),b=pl*(pa>.25?1:.25),z=4.400-.25*a;c.strokeStyle='rgba(48,26,60,.8)';c.lineWidth=1.500;c.beginPath();c.moveTo(x-z,y-b*3.400-.6);c.quadraticCurveTo(x-z*.4,y-1.400-b,x,y);c.quadraticCurveTo(x+z*.4,y-1.400-b,x+z,y-b*3.400-.6);c.stroke()}}
/* fumée du logis : bouffées mates, elles s'étirent et se perdent vers la gauche */
function fumee(c,t){for(let i=8;i>=0;i--){const u=((t*.075+i/9)%1),x=CHEM[0]-62*u*u-10*u+3*Math.sin(u*9+i),y=CHEM[1]-2-58*u,q=2.200+9*u,a=.55*Math.min(1,u*8)*(1-u);c.fillStyle='rgba(122,86,116,'+a+')';c.beginPath();c.ellipse(x,y,q*1.250,q,0,0,TAU);c.fill();c.fillStyle='rgba(236,176,152,'+a*.8+')';c.beginPath();c.ellipse(x+q*.34,y-q*.3,q*.75,q*.55,0,0,TAU);c.fill()}}
function fanions(c,t){for(const [x,y,s] of FAN){const v=vent(t+x*.01),p=[],q=[];trait(c,[[x,y+3],[x,y-14]],css(ramp(CI,.62)),1.100);for(let i=0;i<=5;i++){const u=i/5,dx=-19*u*(.8+.2*v),w=Math.sin(t*4.200*(.8+.3*v)-u*4.500+x)*2.600*u,o=6*u*(1-v)*1.600;p.push([x+dx,y-13+w+o]);q.push([x+dx,y-13+6.500*(1-u*.82)+w+o])}poly(c,p.concat(q.reverse()),x>800?'#a9606c':'#3d3f86');trait(c,p,'rgba(255,214,182,.7)',.8)}}
/* la petite cloche du beffroi */
function clocheL(c,t){const a=.26*Math.sin(t*2.100)*(.55+.45*Math.sin(t*.23));if(S.clo)LB.cloches.pose(c,S.clo.p,BEF[0],BEF[1]+8,.15,a,-a*.6)}
/* les novices sur la terrasse : leçon du soir. Un ancien donne le mouvement, le rang suit ; le dernier est toujours en retard */
function novices(c,t){const Y=TER[2]-2,geste=u=>{const p=((u%5.200)+5.200)%5.200;return ez((p-.4)/.35)*(1-ez((p-1.700)/.3))+.75*ez((p-2.700)/.18)*(1-ez((p-3.300)/.5))};
  const un=(x,h,g,a,dos)=>{const k=h/22,s=dos?-1:1,b=.6*Math.sin(t*1.600+x);c.save();c.translate(x,Y);c.scale(k*s,k);c.fillStyle='rgba(50,28,60,.35)';c.beginPath();c.ellipse(0,.6,6,1.300,0,0,TAU);c.fill();const lean=.12*g;c.rotate(lean);
    c.fillStyle=a?'#4a3a63':'#3b3f7c';c.beginPath();c.moveTo(-5.500-.8*vent(t),0);c.quadraticCurveTo(-4,-9,-3,-14+b*.2);c.lineTo(3,-14+b*.2);c.quadraticCurveTo(4,-8,4,0);c.fill();c.beginPath();c.ellipse(0,-17+b*.2,3.500,4.400,0,0,TAU);c.fill();c.fillStyle='#1b1230';c.beginPath();c.ellipse(1.700,-16.600+b*.2,1.700,2.500,0,0,TAU);c.fill();
    const m=[6+3*g,-10-7*g],an=-1.500+.95*g,l=11;trait(c,[[1,-12],m],a?'#4a3a63':'#3b3f7c',2.200);trait(c,[[m[0]-Math.cos(an)*l*.9,m[1]-Math.sin(an)*l*.9],[m[0]+Math.cos(an)*l,m[1]+Math.sin(an)*l]],'#4a2f35',1.300);c.restore();
    /* bord vers la lune, à droite */trait(c,[[x+2.600*k,Y-19*k],[x+3.600*k,Y-13*k],[x+4.200*k,Y-1]],'rgba(255,216,184,.75)',1)};
  for(let i=0;i<4;i++)un(446+i*19,19.500+(i%2)*1.500,geste(t-(i===0?.55:.05*i)),0,0);un(541,24,geste(t+.55)*.8,1,1)}
/* corbeau sur le rempart : il regarde, sautille. Le chaton ou un grand choc le fait partir : un seul envol, une vraie boucle (derrière la façade, devant la citadelle, virage devant la lune), et il revient se poser.
   Un choc pendant son vol, ou juste après, ne le fait que sursauter. VC : dur = durée du vol, calme = repos avant de s'effrayer encore (s), pts = trajet depuis son perchoir (px) */
const VC={dur:8.6,calme:11,pts:[[0,0],[-26,-34],[-100,-58],[-196,-92],[-286,-138],[-262,-186],[-150,-190],[-20,-176],[96,-150],[158,-104],[130,-58],[62,-30],[20,-12],[0,0]]};
const PER=P(424,ZR+30,142),VOL=(()=>{const Q=VC.pts,q=i=>Q[Math.max(0,Math.min(Q.length-1,i))],L=[[0,0,0]];let d=0;for(let i=0;i<Q.length-1;i++)for(let k=1;k<=12;k++){const t=k/12,t2=t*t,t3=t2*t,A=q(i-1),B=q(i),C=q(i+1),D=q(i+2),f=n=>.5*(2*B[n]+(C[n]-A[n])*t+(2*A[n]-5*B[n]+4*C[n]-D[n])*t2+(3*B[n]-A[n]-3*C[n]+D[n])*t3),x=f(0),y=f(1),z=L[L.length-1];d+=Math.hypot(x-z[0],y-z[1]);L.push([x,y,d])}
  return v=>{const w=cl(v)*d;let i=1;while(i<L.length-1&&L[i][2]<w)i++;const a=L[i-1],b=L[i],k=(w-a[2])/((b[2]-a[2])||1);return[lp(a[0],b[0],k),lp(a[1],b[1],k)]}})();
let envol=-99,sursaut=-99;
/* ch : âge du dernier choc, cha : âge de la charge du chaton. Le chaton passe avant : le corbeau est à son poste quand il bondit */
function effraie(t,ch,cha){if(t<envol)envol=sursaut=-99;const libre=t-envol>VC.dur+VC.calme;if(cha<.5&&t-envol>VC.dur){envol=t-cha;return}
  if(ch<.5&&t-ch-sursaut>.6&&t-envol>VC.dur){const q=CHATON.cal(t).q,att=CHATON.TC.corbeau-q;if(libre&&!(att>0&&att<VC.dur+1.500))envol=t-ch;else sursaut=t-ch}}
/* derr : au loin, il passe derrière la façade et le rempart (dessiné avant eux) ; près du perchoir, devant */
function corbeau(c,t,derr){const f=t-envol-.03,vol=f>0&&f<VC.dur;let x=PER[0],y=PER[1],s=1,an=0,z=1,aile=0;
  if(vol){const u=f/VC.dur,/* il accélère, vole, puis freine */pos=w=>{const a=w<.02?w*w/.04*1.110:w>.8?lp(.877,1,1-Math.pow(1-(w-.8)/.2,1.800)):.0111+(w-.02)*1.110;return VOL(a)};
    const p=pos(u),q=pos(Math.min(1,u+.008)),r=pos(Math.max(0,u-.008)),vx=q[0]-r[0],vy=q[1]-r[1];x+=p[0];y+=p[1]+1.500*Math.sin(t*3.100)*cl(f)*cl(VC.dur-f);s=u<.08||u>.86?1:Math.max(-1,Math.min(1,-vx/9));if(Math.abs(s)<.3)s=s<0?-.3:.3;an=Math.max(-.5,Math.min(.5,Math.atan2(vy,Math.abs(vx)+4)))*-1;
    z=lp(1,.78,Math.sin(Math.PI*cl(u)));/* il bat fort en montant et pour se poser, plane entre deux */aile=u<.3||u>.88?Math.sin(t*19):(t%2.300)<.9?Math.sin(t*15):.35+.1*Math.sin(t*5)}
  const loin=vol&&Math.hypot(x-PER[0],y-PER[1])>30;if(loin!==!!derr)return;
  const d=t-sursaut,h=Math.sin(t*.63)+Math.sin(t*1.370)>.5?-1:1,sa=vol?0:d<.34?-7*Math.sin(Math.PI*d/.34):(t%7.300)<.3?-3*Math.sin(Math.PI*(t%7.300)/.3):0;c.save();c.translate(x,y+sa);
  if(vol){c.scale(s*1.150*z,1.150*z);c.rotate(an);c.fillStyle='#120a1c';c.beginPath();c.moveTo(-1,-4);c.quadraticCurveTo(2,-4-9*aile,6,-4-12*aile);c.quadraticCurveTo(7,-3-5*aile,5,-3);c.fill();
    c.fillStyle='#1c1128';c.beginPath();c.ellipse(0,-3,6.500,2.600,.15,0,TAU);c.fill();c.beginPath();c.moveTo(-3.500,-4);c.quadraticCurveTo(-2.500,-4-8*aile,1,-4-14*aile);c.quadraticCurveTo(5,-4-8*aile,4.500,-3.500);c.fill();c.beginPath();c.arc(-6.500,-4.500,2.200,0,TAU);c.fill();poly(c,[[-8,-5],[-12,-4],[-8,-3.300]],'#1c1128');poly(c,[[5,-3],[11,-4.500],[11,-1.500]],'#1c1128');
    trait(c,[[-4,-5.500],[4,-5]],'rgba(255,214,182,.75)',1)}
  else{if(d<.34){/* sursaut : il ouvre à peine les ailes */c.fillStyle='#120a1c';poly(c,[[-5,-6],[-9,-15],[1,-8]],'#120a1c')}c.fillStyle='#1c1128';c.save();c.scale(h,1);c.beginPath();c.moveTo(-9,-1);c.quadraticCurveTo(-6,-6,-1,-9);c.quadraticCurveTo(3,-11,4,-7);c.quadraticCurveTo(4,-2,-2,-1.500);c.closePath();c.fill();c.beginPath();c.arc(3.600,-10.500,2.700,0,TAU);c.fill();poly(c,[[5.600,-11.500],[10,-9.800],[5.600,-9]],'#1c1128');trait(c,[[0,-2],[0,.5]],'#1c1128',1);c.fillStyle='#ffd9a0';c.fillRect(4,-11.500,1,1);c.restore();
    trait(c,h>0?[[5,-12.500],[2,-9.500]]:[[-3,-12.500],[-6,-9.500]],'rgba(255,214,182,.75)',1)}
  c.restore()}
/* bannière de l'ordre, pendue à la façade, dans sa perspective ; le vent la soulève par le bas */
function banniere(c,t){const za=300,zb=420,h1=214,h0=62,v=vent(t),N=9,G=(u,k)=>{const s=k*k,w=Math.sin(t*2.300-k*3.600+u*1.400)*(2+4*v)*s,d=(5+7*v)*s+w;return P(XG+6+Math.max(1,d),lp(za,zb,u)-10*s*v,lp(h1,h0,k)+6*s*v)};
  const {0:p}=[P(XG+4,za-8,h1+3)],q=P(XG+4,zb+8,h1+3);trait(c,[p,q],css(ramp(BO,.3)),5);trait(c,[[p[0],p[1]-1.500],[q[0],q[1]-1.500]],css(ramp(BO,.8)),1.200);
  const bas=u=>1-(Math.abs(u-.5)<.02?-.02:.09*(1-Math.abs(u-.5)*2)*0+ .1*Math.abs(Math.sin(u*Math.PI*2)));
  const A=u=>{const a=[];for(let i=0;i<=N;i++)a.push(G(u,i/N*bas(u)));return a},tr=[[0,'#2c3a86',.0],[.2,'#4355b0',0],[.38,'#27347a',0],[.6,'#3b4ca4',0],[.82,'#222d6c',0],[1,'',0]];for(let i=0;i<5;i++){const a=A(tr[i][0]),b=A(tr[i+1][0]);poly(c,a.concat(b.reverse()),tr[i][1]);c.strokeStyle=tr[i][1];c.lineWidth=.7;c.stroke()}
  trait(c,A(.07),'#d9a656',1.500);trait(c,A(.93),'#a87c46',1.500);{const p=[];for(let i=0;i<=8;i++){const u=i/8;p.push(G(u,bas(u)-.03))}trait(c,p,'#d9a656',1.500)}
  /* l'emblème, tissé dans l'étoffe : il prend le ton de chaque pli et se creuse à ses arêtes */LB.tisse(c,EMB_C,(x,y)=>{const u=.5+x/60,i=u<.2?0:u<.38?1:u<.6?2:u<.82?3:4,a=tr[i][0],r=(u-a)/(tr[i+1][0]-a),p=G(u,.36+y/110);return[p[0],p[1]-.5*Math.cos(r*TAU),TON_C[i]+(r<.12?.12:r>.86?-.12:0)]},EMB_C)}
const TON_C=[-.2,.16,-.18,.06,-.3],EMB_C={l:[[[[-14,-6],[0,-19],[14,-6]],1],[[[-10,-5],[-9,17],[9,17],[10,-5]],0]],p:[[[0,-1],[4.5,7],[0,13],[-4.5,7]]],w:2.6,pas:2,ton:l=>css(l<0?mx('#e9bd70','#7a5468',-l*1.7):mx('#e9bd70','#ffe6a8',l*2.4))};
/* la cloche de la cour, sous la potence ; un choc la met en branle */
const branle=(t,ch)=>.05*Math.sin(t*1.700)*vent(t)+(ch>0&&ch<7?.3*Math.exp(-.55*ch)*Math.sin(ch*5.400):0);
function cloche(c,t,ch){const a=branle(t,ch),/* le battant pend tout seul : il part après la cloche, va plus loin qu'elle et bute sur le bord */bt=Math.max(-.3,Math.min(.3,1.500*branle(t-.2,ch-.2)+.075*Math.sin(t*1.700-1.100)-a));/* l'étrier de la poutre, l'anneau, puis la cloche commune */const X=CLO[0],Y=CLO[1]-1,q=(r,w,k,x,y,h)=>{c.strokeStyle=LBO.M(k);c.lineWidth=w;c.beginPath();c.ellipse(x,y,r,h||r,0,0,TAU);c.stroke()};q(3.4,3,.06,X,Y+2,5);q(3.4,1.500,.5,X-.2,Y+1.8,5);LB.cloches.pose(c,S.clp.p,X,Y+5,.36,a,bt);c.strokeStyle=LBO.M(.62);c.lineWidth=1.500;c.beginPath();c.ellipse(X-.2,Y+1.8,3.400,5,0,Math.PI*.55,Math.PI*1.45);c.stroke()}
/* le chat de la cour, tigré gris-brun comme celui de Kevin : il dort sur sa botte ; un choc lui fait lever la tête */
function chat(c,t,ch){const [x,z,h,s]=CHAT_B,p=P(x-6,z+24,42*s),e=ch<4.500?ez(ch/.14)*(1-ez((ch-2.800)/1.200)):cl((Math.sin(t*.37)-.93)*14),r=Math.sin(t*1.500)*.5,N='#8d716d',n1='#5f4850',ra='#321f2d',cr='#ecd0bf',bo='rgba(255,228,200,.95)';c.save();c.translate(p[0],p[1]+1);c.scale(1.050,1.050);
  c.fillStyle='rgba(30,14,24,.45)';c.beginPath();c.ellipse(1,.6,19,2.600,0,0,TAU);c.fill();
  /* queue annelée qui bat au bord de la botte */const q=Math.sin(t*1.100)*4+Math.sin(t*2.700)*1.500+CHATON.queue(t),Q=new Path2D();Q.moveTo(15,-3);Q.bezierCurveTo(23,-1,22,8,17+q*.4,12);Q.quadraticCurveTo(15+q*.6,16,11+q,15);c.lineWidth=4.200;c.lineCap='round';c.strokeStyle=N;c.stroke(Q);c.lineCap='butt';c.strokeStyle=ra;c.setLineDash([1.900,3.600]);c.lineDashOffset=-3;c.stroke(Q);c.setLineDash([]);
  /* corps : ventre ombré, rayures qui suivent le dos */const B=new Path2D();B.moveTo(-14,0);B.bezierCurveTo(-17,-10-r*.6,-2,-15-r,8,-12-r);B.bezierCurveTo(17,-9,19,-2,16,0);B.closePath();c.fillStyle=N;c.fill(B);c.save();c.clip(B);c.fillStyle=n1;c.beginPath();c.ellipse(2,1.500,19,4.200,0,0,TAU);c.fill();
  c.strokeStyle=ra;c.lineCap='round';c.lineWidth=1.700;for(const [a,l] of[[-7,5],[-3.200,6.500],[.8,7],[4.800,6]]){c.beginPath();c.moveTo(a,-15);c.quadraticCurveTo(a+2.400,-11,a+1.200,-14+l+2);c.stroke()}
  c.fillStyle='#9f817a';c.beginPath();c.ellipse(10,-4,7,5.200,0,0,TAU);c.fill();for(const [a,l] of[[8,3.600],[11.200,4.200],[14.200,3.600]]){c.beginPath();c.moveTo(a,-9.200);c.quadraticCurveTo(a+1.700,-7.500,a+1.300,-9+l);c.stroke()}c.restore();
  c.strokeStyle=bo;c.lineWidth=1.200;c.beginPath();c.moveTo(-8,-11.500-r*.7);c.bezierCurveTo(-2,-14.500-r,5,-14-r,11,-10.500-r*.6);c.stroke();
  c.fillStyle=cr;c.beginPath();c.ellipse(-11,-1.200,4.600,1.700,0,0,TAU);c.fill();
  c.translate(-13,-5-7*e);c.rotate(-.12*e+.1*(1-e));const o=(t%5.700)<.12?1:0;for(const d of[-1,1]){poly(c,[[d*5.600,-2],[d*(5.400-o*1.500),-9.500+o],[d*.8,-4.600]],d<0?N:n1);if(!o)poly(c,[[d*4.700,-3.600],[d*4.700,-7.800],[d*2.200,-4.900]],'#8a5a5c')}c.fillStyle=N;c.beginPath();c.ellipse(0,0,6.600,5.400,0,0,TAU);c.fill();c.fillStyle=n1;c.beginPath();c.ellipse(4.400,.6,2.300,4.200,0,0,TAU);c.fill();
  c.strokeStyle=ra;c.lineWidth=1.100;for(const k of[-2.100,-.3,1.500]){c.beginPath();c.moveTo(k,-5.100);c.lineTo(k*.8,-2.700);c.stroke()}for(const y of[.6,2.400]){c.beginPath();c.moveTo(6.300,y-.5);c.lineTo(4,y);c.stroke()}
  c.fillStyle=cr;c.beginPath();c.ellipse(-1.200,2.700,3,2.100,0,0,TAU);c.fill();c.fillStyle='#7a3230';c.beginPath();c.ellipse(-1.300,1.700,.95,.65,0,0,TAU);c.fill();
  trait(c,[[-5.200,-9],[-1,-4.900],[1,-4.900],[5.200,-9]],bo,1);
  if(e>.3){for(const d of[-3,1.900]){c.fillStyle='#ffe59a';c.beginPath();c.ellipse(d-.2,-.6,1.350,1.600*e,0,0,TAU);c.fill();c.fillStyle='#2a1218';c.beginPath();c.ellipse(d-.4,-.6,.6,1.250*e,0,0,TAU);c.fill()}}else for(const d of[-3,1.900])trait(c,[[d-1.600,-.1],[d,.6],[d+1.200,-.1]],'#4a1f24',1);c.restore()}
/* brume basse, au pied du rempart, et sur la cour */
function brume(c,t){for(const [y,s,v,a,o] of[[346,1.500,7,.5,0],[352,1.150,11,.42,410],[366,1.700,5,.3,820],[344,1.250,8,.45,1080]]){const w=320*s,x=960+MG-((t*v+o)%(W+w));c.globalAlpha=a*(.8+.2*Math.sin(t*.3+o));c.drawImage(S.br2.e,x,y-30*s*.8,w,60*s*.8)}c.globalAlpha=1}
/* une feuille qui tombe : elle glisse, bascule, se pose */
function feuilles(c,t,dev){const n=dev?3:10;for(let i=0;i<n;i++){const T_=(dev?9:12)+i%3*1.700,u0=t/T_+i*.618,u=u0%1,g=u0|0,r=rn(i*37+g*101+(dev?7:1)),x0=dev?760+r()*380:640+r()*440,z=dev?1.250:lp(.5,.95,r()),y0=dev?70:110-30*z,y1=dev?560:lp(356,452,(z-.5)/.45),ch=cl(u/.82),y=lp(y0,y1,ch),x=x0-(230+170*r())*ch*(dev?1.500:.8+.4*z)+Math.sin(u*17+i)*16*z*(1-ch*.6),a=u<.82?u*21+i:.82*21+i,al=Math.min(1,u*14)*(u>.92?1-(u-.92)/.08:1);
    c.save();c.globalAlpha=al*(dev?.9:.95);c.translate(x,y);c.rotate(ch<1?Math.sin(a*.6)*1.200+i:.1);const s=(dev?6.500:5.500)*z;c.scale(s,s*(ch<1?.3+.7*Math.abs(Math.sin(a*.8)):.35));const k=.42+.3*r();c.fillStyle=css(ramp(FE,dev?k*.5:k));c.beginPath();c.moveTo(-1.300,0);c.quadraticCurveTo(-.2,-1,1.300,0);c.quadraticCurveTo(-.2,1,-1.300,0);c.fill();c.fillStyle=css(ramp(FE,dev?k*.8:k+.26));c.beginPath();c.moveTo(-1.200,-.05);c.quadraticCurveTo(-.1,-.9,1.200,-.05);c.closePath();c.fill();c.restore()}}
/* poussière d'or dans la lumière */
function poussiere(c,t){for(let i=0;i<20;i++){const v=(i*.7548)%1,w=(i*.5698)%1,x=960+80-((t*(5+9*v)+w*1100)%1100),y=300+150*v-14*Math.sin(t*.5+i*2),a=.5*(.5+.5*Math.sin(t*(1.100+v)+i*3));c.fillStyle='rgba(255,220,168,'+a+')';c.fillRect(x,y,1.700,1.700)}}
let RM=null;const fixe=()=>{if(RM===null)try{RM=matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){RM=false}return RM};
/* ch : secondes depuis le dernier grand choc dans la cour */
function dessine(c,lum,t,ch){if(fixe())t=3;t=t||0;ch=ch==null?99:ch;met(c,S.ciel);oiseaux(c,t);
  for(const [i,y,v,o,s] of[[0,206,3.200,0,1],[1,120,5,520,1],[2,232,4,930,.9],[1,178,4.300,1240,1.250]]){const e=S.nu[i],w=e.w*s;met(c,{e:e.e,w,h:e.h*s,x:960+MG-((t*v+o)%(W+w)),y:y-e.h*s*.7})}
  met(c,S.mer[0],-MG-40+22*Math.sin(t*.06),268+1.500*Math.sin(t*.23));fumee(c,t);fanions(c,t);met(c,S.cita);clocheL(c,t);novices(c,t);met(c,S.mer[1],-MG-40+34*Math.sin(t*.085+2),286+2*Math.sin(t*.31+1));
  effraie(t,ch,CHATON.corbeau(t));corbeau(c,t,true);met(c,S.cour);corbeau(c,t);banniere(c,t);cloche(c,t,ch);brume(c,t);chat(c,t,Math.min(ch,CHATON.chat(t)));{const D=RIEUSE.devant(t);if(!D)RIEUSE.peint(c,t);CHATON.dessine(c,t,ch);if(D)RIEUSE.peint(c,t)}c.save();c.globalAlpha*=lum;met(c,S.lan);c.restore();feuilles(c,t,false)}
/* devant tout le monde */
function devant(c,t){if(fixe())t=3;poussiere(c,t);const v=vent(t);c.save();c.translate(1140,92);c.rotate(-.008*v-.006*Math.sin(t*.9));c.translate(-1140,-92);met(c,S.br);TU.forEach(([x,y,w,h],i)=>{const e=S.tu[i];c.save();c.translate(x,y);c.rotate(-.05*v+.035*Math.sin(t*(1.100+i*.23)+i*2)*(.5+v));c.drawImage(e.e,-w*.75-3*v,-h*.8,e.w,e.h);c.restore()});c.restore();feuilles(c,t,true)}
LB.mem.onLost(libere);   /* vidés par le navigateur : la cour les recuit à l'image suivante */
return{cuit,dessine,devant,vent,envol:()=>envol,P,F,SOL,MG,POU,L,BO,RIM,lanterneBois,bois:boisVif,trait,libere,get pret(){return!!S.ciel}}})();
