const BLW=(()=>{const {T,poly,brise,ligne,forme}=K4,G=620;/* un seul corps blessé en mémoire, deux le temps d'un passage ; cuit par prevoir() pendant la pause d'avant la rage */
let C={},vus=[];LB.mem.set('p3-blessures',{uses:['p3'],free(){for(const k in C)LB.mem.zero(C[k]);C={};vus=[]}});
/* découpes : museau et dos dans le repère du corps, aileron et queue en parts de la plume */
const MUS=[[2,-40],[11,-21],[18,-13],[25,-16],[29,-26],[38,-31],[49,-30],[57,-25],[61,-15],[67,-19],[71,-33],[80,-37],[83,-80],[2,-80]],   /* la glace tient encore autour de l'orbite : l'œil reste logé dans son os */
  CREVE=[[2,-40],[11,-21],[19,-13],[27,-19],[34,-8],[45,-14],[52,-25],[63,-20],[70,-33],[80,-37],[83,-80],[2,-80]],   /* les petits yeux partis avec le front */
  DOS=[[208,-90],[216,-36],[227,-20],[237,-23],[249,-10],[263,-13],[277,-5],[291,-10],[304,-7],[318,-90]],
  /* une grande déchirure en biais, une seule fente profonde le long d'une barbe */
  FIN=[[-.4,-.6],[.15,-.62],[.25,-.6],[.33,-.52],[.36,-.34],[.4,-.47],[.52,-.44],[.64,-.31],[.8,-.27],[1.3,-.24],[1.3,-1.5],[-.4,-1.5]],
  QUE=[[.3,-1.6],[.31,-.8],[.4,-.74],[.45,-.6],[.37,-.42],[.5,-.52],[.6,-.4],[.64,-.24],[.72,-.1],[.7,.5],[2,.5],[2,-1.6]];
const dedans=(P,x,y)=>{let k=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],b=P[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])k=!k}return k};
const creve=(x,y)=>dedans(CREVE,x,y-3)||dedans(CREVE,x,y+3)||dedans(CREVE,x-6,y);
const bordM=MUS.slice(1,12),bordD=DOS.slice(1,9);
/* côte effilée, large au pied, en pointe (ou cassée net) au bout */
const cote=(c,P,w,net,col,m)=>{const A=[],Z=[];for(let i=0;i<=8;i++){const k=i/8,q=1-k,x=q*q*P[0][0]+2*q*k*P[1][0]+k*k*P[2][0],y=q*q*P[0][1]+2*q*k*P[1][1]+k*k*P[2][1],W=w*(net?1-.25*k:1-Math.pow(k,1.7))+(m||0)*(k<1?1:.4)*.5;A.push([x-W,y]);Z.push([x+W,y])}poly(c,[...A,...Z.reverse()],col)};
/* dans le calque du corps : la matière part vraiment, dessous l'encre et l'os */
function plaies(c,A,bl,p){const troue=P=>{c.save();c.globalCompositeOperation='destination-out';c.fillStyle='#000';c.fill(forme(P));c.restore()};
  if(bl.mus){troue(MUS);const M=bordM,H=LB.matiere.H,F=M.map((q,i)=>[q[0]+2.5+2*H(i,3),q[1]-5-5*H(i,4)]),d=A?-.1:0;
    /* derrière le bord, le creux du crâne, puis l'autre joue, cassée plus haut : on voit l'épaisseur de la tête */
    c.save();c.clip(p);c.globalCompositeOperation='destination-over';poly(c,[...M,...M.map((q,i)=>[q[0]+1,q[1]-2.6-1.6*H(i,5)]).reverse()],T('encre',.03));for(let i=0;i<M.length-1;i++)poly(c,[M[i],M[i+1],F[i+1],F[i]],T('peau',.2+.16*H(i,6)+d));brise(c,F,T('os',.5),2);c.restore();
    /* la tranche de la glace : une facette par éclat, plus haute là où il en est parti davantage, et son ombre dessous */
    const e=M.map((q,i)=>3.4+4.4*H(i,7)),O=M.map((q,i)=>[q[0]+(H(i,8)-.5)*3,q[1]+e[i]]);poly(c,[...M,...O.map(q=>[q[0]+1,q[1]+1.8]).reverse()],T('encre',.06,.7));
    for(let i=0;i<M.length-1;i++){const a=M[i],b=M[i+1],m=b[1]<a[1]?.42:.78;poly(c,[a,b,O[i+1],O[i]],T('peau',m-.14+d));poly(c,[a,b,[lp(O[i][0],O[i+1][0],.35),lp(O[i][1],O[i+1][1],.35)]],T('peau',m+.1+d))}
    brise(c,M,T('os',1),1.1)}
  if(bl.dos){troue(DOS);const M=bordD;
    /* fond de la plaie : l'intérieur de l'autre flanc, plus bas que l'échine */
    const F=[];for(let i=0;i<=10;i++){const x=lp(216,304,i/10);F.push([x,-hw(x/SL)*(.66+.08*Math.sin(i*2.3))])}poly(c,[...F,...M.slice().reverse()],T('encre',.04));
    if(A){const g=c.createRadialGradient(262,-12,2,262,-12,46);g.addColorStop(0,'rgba(236,250,240,.98)');g.addColorStop(.4,'rgba(140,200,222,.8)');g.addColorStop(1,'rgba(20,60,110,0)');c.save();c.clip(forme([...F,...M.slice().reverse()]));c.fillStyle=g;c.fillRect(200,-80,120,90);c.restore()}
    /* côtes à nu : deux sont cassées */
    for(let i=0;i<5;i++){const x=226+i*16.5,h=hw(x/SL),ca=i===2,y0=-h*.1,y1=ca?-h*.78:-h*(1.18+.1*(i%2)),P=[[x+4,y0],[x-5,lp(y0,y1,.45)],[x+(ca?0:7),y1]];cote(c,P,4.2,ca,T('encre',.02),1.6);cote(c,P,2.9,ca,T('os',.46),0);cote(c,P.map(q=>[q[0]-.7,q[1]]),1.3,ca,T('os',1),0);if(ca)poly(c,[[x-3,y1+2],[x-1.4,y1-5],[x+.6,y1-1],[x+3,y1-4],[x+3,y1+3]],T('os',.95))}
    /* lèvres de la plaie : l'encre, l'arête claire, des pages qui pendent */
    const O=M.map((q,i)=>[q[0]+(i%2?1:-1),q[1]+(i%2?8:5)]);poly(c,[...M,...O.slice().reverse()],T('encre',.06));brise(c,M,T('os',.95),1.2);
    for(const [x,y,a,l] of [[217,-31,2.3,19],[256,-11,1.35,16],[302,-8,.75,19]]){c.save();c.translate(x,y);c.rotate(a);poly(c,[[0,-4.4],[l,-3],[l*.86,1],[l*.95,4.4],[0,4.6]],T('papier',.62));poly(c,[[0,-4.4],[l,-3],[l*.6,.2],[0,.6]],T('papier',.92));c.restore()}}}
const corps=(A,bl)=>{const k=A+'-'+(bl.mus|0)+(bl.dos|0);LB.mem.use('p3-blessures');if(vus[0]!==k){vus=[k,...vus.filter(x=>x!==k)];for(const x of vus.splice(2)){LB.mem.zero(C[x]);delete C[x]}}return C[k]||(C[k]=GB4.corps(A,bl))},
  nag=f=>{LB.mem.use('p3-blessures');return C['nag'+(f|0)]||(C['nag'+(f|0)]=GB4.nageoire(f|0,1))};
const prevoir=(A,bl)=>{if((bl.mus||bl.dos)&&!C[A+'-'+(bl.mus|0)+(bl.dos|0)]){corps(A,bl);return true}if(bl.nag&&!C.nag0){nag(0);return true}if(bl.nag&&!C.nag1){nag(1);return true}return false};
/* plume tranchée : ce qui reste, puis l'arête cassée ; reste=0 : le morceau tombé */
const P2=(P,L,H)=>forme(P.map(q=>[q[0]*L,q[1]*H]));
const hors=(P,L,H)=>{const q=new Path2D();q.rect(-L*3,-H*4,L*7,H*8);q.addPath(P2(P,L,H));return q};
/* bord arraché : pas de contour, des barbes de longueurs inégales qui dépassent, quelques-unes pendent */
function barbes(c,b,dx,dy,n,g){const r=LB.da.rn(g),Q=[];for(let i=0;i<b.length-1;i++){const p=b[i],q=b[i+1],l=Math.hypot(q[0]-p[0],q[1]-p[1]),m=Math.max(1,Math.round(l/n));for(let j=0;j<m;j++)Q.push([lp(p[0],q[0],j/m),lp(p[1],q[1],j/m)])}
  for(const [x,y] of Q){const k=r(),l=k>.86?15+7*r():4+8*r(),a=Math.atan2(dy,dx)+(r()-.5)*.34+(k>.86?.5:0),ux=Math.cos(a),uy=Math.sin(a),w=1.5+1.1*r(),v=r();c.fillStyle=v>.8?T('peau',.5):T('encre',v>.4?.3:.14);c.beginPath();c.moveTo(x-uy*w-ux*4,y+ux*w-uy*4);c.quadraticCurveTo(x+ux*l*.6-uy*w,y+uy*l*.6+ux*w,x+ux*l,y+uy*l+(k>.86?3:0));c.quadraticCurveTo(x+ux*l*.5+uy*w,y+uy*l*.5-ux*w,x+uy*w-ux*4,y-ux*w-uy*4);c.fill()}}
function tranche(c,P,L,H,o,reste,bord){const b=bord.map(q=>[q[0]*L,q[1]*H]),F=P===FIN,s=reste?1:-1;c.save();c.clip(P2(VANE,L*1.04,H*1.03));barbes(c,b,s*(F?.94:.72),s*(F?-.34:-.7),F?3.2:3,F?7:11);c.restore();
  c.save();if(reste)c.clip(hors(P,L,H),'evenodd');else c.clip(P2(P,L,H));vane(c,L,H,o);c.restore();
  /* le rachis cassé net : le seul blanc franc de la coupe */
  if(reste&&F){const k=[.2,-.62];poly(c,[[k[0]*L-3.4,k[1]*H+5],[k[0]*L-2.6,k[1]*H-3],[k[0]*L-.4,k[1]*H+.6],[k[0]*L+1.6,k[1]*H-5],[k[0]*L+3.6,k[1]*H+5]],T('os',1))}}
const fin=(c,L,H,o)=>tranche(c,FIN,L,H,o,1,FIN.slice(1,10)),queue=(c,L,H)=>tranche(c,QUE,L,H,{},1,QUE.slice(1,10));
/* l'encre goutte des plaies ; une fois la lune avalée, sa lumière en sort */
function suinte(c,t,bl,A,yAt,g0){const S=[];if(bl.mus)S.push([36,yAt(.08)-4,0],[74,yAt(.17)+22,1]);if(bl.nag)S.push([SL*.33+44,yAt(.33)+hw(.33)*.46+22,2],[SL*.33+26,yAt(.33)+hw(.33)*.46+30,3]);if(bl.dos)S.push([228,yAt(.52)+30,4],[286,yAt(.65)+20,5]);if(bl.queue)S.push([SL*.95+24,yAt(.95)-44,6]);
  if(bl.dos&&A>0){const k=.75+.25*Math.sin(t*1.7);c.globalAlpha=g0*A*k;for(let i=0;i<3;i++){const x=232+i*27,y=yAt(x/SL)-12,a=-.38+i*.34+.05*Math.sin(t*.9+i),l=92+((i*5)%3)*22,w=.1,X=x+Math.sin(a)*l,Y=y-Math.cos(a)*l,g=c.createLinearGradient(x,y,X,Y);g.addColorStop(0,'rgba(222,246,240,.62)');g.addColorStop(1,'rgba(150,206,226,0)');c.fillStyle=g;c.beginPath();c.moveTo(x-4,y);c.lineTo(x+Math.sin(a-w)*l,y-Math.cos(a-w)*l);c.lineTo(x+Math.sin(a+w)*l,y-Math.cos(a+w)*l);c.lineTo(x+4,y);c.fill()}c.globalAlpha=g0}
  for(const [x,y,i] of S){const u=(t*(.5+.06*i)+i*.37)%1,g=u<.4?u/.4:1,v=Math.max(0,(u-.4)/.6),yy=y+v*v*96,r=2.4*g;c.globalAlpha=g0*(u>.82?(1-u)*5.5:1);c.fillStyle=T('encre',.04);c.beginPath();c.moveTo(x,yy-r*(1.8+3*v));c.quadraticCurveTo(x+r*1.5,yy+r*.4,x,yy+r*1.3);c.quadraticCurveTo(x-r*1.5,yy+r*.4,x,yy-r*(1.8+3*v));c.fill();c.fillStyle='#8fc4d8';c.beginPath();c.ellipse(x-r*.4,yy+r*.1,r*.24,r*.6,0,0,TAU);c.fill()}c.globalAlpha=g0}
/* morceaux qui tombent : [dessin, départ x y (repère du corps), vitesse, rotation, freinage de l'air] */
const eclat=(n,s,v)=>c=>{const r=K4.rn?K4.rn(n):LB.da.rn(n),P=[];for(let i=0;i<6;i++){const a=i/6*TAU+r()*.5,l=s*(.6+.5*r());P.push([Math.cos(a)*l,Math.sin(a)*l*.8])}poly(c,P,T('peau',v));poly(c,[P[0],P[1],P[2],[0,0]],T('peau',v+.26));poly(c,[P[3],P[4],P[5],[0,0]],T('peau',v-.2));brise(c,[...P,P[0]],T('os',1,.9),1.3)};
const griffe=l=>c=>{ligne(c,[[0,0],[l*.5,-6],[l,2]],T('encre',.02),7);ligne(c,[[0,-.6],[l*.5,-6.8],[l,1.4]],T('os',.8),2.4);poly(c,[[l-2,-3],[l+17,6],[l-2,6]],T('encre',.05));brise(c,[[l,-1],[l+14,5]],T('os',1),1.1);poly(c,[[8,1],[l*.55,-3],[l*.4,20],[l*.2,12]],T('papier',.7))};
const page=v=>c=>{poly(c,[[-12,-8],[11,-9],[13,7],[-10,9]],T('papier',v));poly(c,[[-12,-8],[11,-9],[-2,1]],T('papier',v+.2));c.fillStyle=T('encre',.15,.6);for(let i=0;i<3;i++)c.fillRect(-7,-4+i*4,13-i*3,1.1)},livre=q=>c=>{poly(c,[[-9,-13],[8,-13],[8,13],[-9,13]],T(q,.42));poly(c,[[8,-13],[12,-11],[12,12],[8,13]],T('papier',.8));poly(c,[[-9,-13],[-5,-13],[-5,13],[-9,13]],T(q,.7))};
const osC=c=>{ligne(c,[[-14,4],[0,-6],[15,3]],T('encre',.02),6.4);ligne(c,[[-14,4],[0,-6],[15,3]],T('os',.8),3.8)},croc=c=>GB4.dent(c,0,-8,2,19,4.4,.05);
const M_={mus:[[eclat(3,20,.62),44,-34,[-150,-170],3.1,0],[eclat(5,15,.74),62,-34,[-40,-250],-4,0],[eclat(8,12,.5),20,-20,[-230,-90],5,0],[eclat(11,9,.8),74,-46,[70,-260],6,0],[croc,24,18,[-120,-40],7,0],[croc,36,22,[-50,-90],-6,0]],
  nag:[[griffe(62),176,30,[-130,-120],2.2,0],[griffe(50),180,40,[-20,-170],-2.6,0],[griffe(70),170,36,[-210,-40],1.5,0],[page(.6),186,44,[60,-120],1.2,1.6]],
  dos:[[livre('cuir1'),236,-44,[-60,-260],3.2,0],[livre('cuir2'),262,-36,[40,-300],-2.8,0],[livre('cuir0'),288,-26,[120,-230],4,0],[osC,250,-40,[-130,-220],5,0],[page(.7),230,-36,[-150,-170],2,1.7],[page(.6),256,-34,[-30,-220],-1.7,1.9],[page(.76),280,-28,[80,-190],2.3,1.6],[page(.66),300,-20,[160,-140],-2,1.8]]};
const bout={fin:(c,s)=>{const L=104*1.24,H=122*1.24;c.translate(-L*.5,H*.75);tranche(c,FIN,L,H,{},0,FIN.slice(1,10))},queue:c=>{const L=164,H=55;c.translate(-L*.8,H*.4);tranche(c,QUE,L,H,{},0,QUE.slice(1,10))}};
const bruit={mus:[52,-26],nag:[176,34],dos:[260,-28],fin:[SL*.33+60,-hw(.33)-70],queue:[SL*.95+36,-62]};
function chute(c,kind,e,S,T0){if(e<0)return;const s=S.sc||SC(),W=(x,y)=>{const u=cl(x/SL),X=(x-.45*SL)*s,Y=(spine(u,T0)+y)*s,ca=Math.cos(S.a),sa=Math.sin(S.a);return[S.X+(X*ca-Y*sa)*S.fl,S.Y+X*sa+Y*ca]},b=W(...bruit[kind]);
  /* l'éclat de la cassure : encre noire liserée de givre, puis poussière de glace */
  if(e<.9&&!CF4.k.startsWith('blanc')){LB.fx.gerbe(c,b[0],b[1],e/.9,26,150,'#8fc4d8',5);LB.fx.gerbe(c,b[0],b[1]+3,Math.min(1,e/.8),22,120,T('encre',.05),9)}
  const L=M_[kind]||[[bout[kind],bruit[kind][0],bruit[kind][1],kind==='fin'?[70,-230]:[120,-160],kind==='fin'?1.5:2.1,.7]];
  L.forEach(([f,x,y,v,w,fr],i)=>{const p=W(x,y),fall=fr?1/(1+fr*e*.9):1,sol=HY+2+(i*7)%16,k=1-S01(e,1.75,.5);if(k<=0)return;let X=p[0]+v[0]*S.fl*e*fall*(fr?1.2:1),Y=p[1]+v[1]*e*fall+.5*G*e*e*fall*(fr?.62:1),R=w*e;if(fr)X+=Math.sin(e*5+i)*14*Math.min(1,e);
    if(X<796&&Y>sol){/* posé sur l'île : il glisse un peu puis s'arrête */let a=0,z=e;for(let j=0;j<9;j++){const m=(a+z)/2,q=1/(1+fr*m*.9);(p[1]+v[1]*m*(fr?q:1)+.5*G*m*m*(fr?q*.62:1)>sol)?z=m:a=m}const d=e-z;Y=sol-Math.max(0,Math.sin(Math.min(1,d/.22)*Math.PI))*9;R=lp(w*z,Math.round(w*z/Math.PI)*Math.PI+(i%2?.14:-.1),S01(d,0,.28));/* à plat */X=p[0]+v[0]*S.fl*z*(fr?1.2/(1+fr*z*.9):1)+v[0]*S.fl*.07*Math.min(1,d/.3)}
    c.save();c.globalAlpha*=k;c.translate(X,Y);c.rotate(R*S.fl);c.scale(s*S.fl,s);f(c,s);c.restore()})}
/* appelée par render juste après le requin */
function scene(c,sg,t,T0){if(sg.plus&&sg.th!=null&&t>=sg.th)chute(c,sg.plus,t-sg.th,sampleS(sg.keys,sg.th-.001,sg.th),sg.th);if(!sg.gain||sg.th==null||t<sg.th)return;const S=sampleS(sg.keys,sg.th-.001,sg.th);chute(c,sg.gain,t-sg.th,S,sg.th)}
return{prevoir,cote,bordM,plaies,corps,nag,fin,queue,creve,suinte,chute,scene,FIN,hors}})();
const world=function(sg){world0(sg);const b={};for(const k of sg.bl||[])b[k]=1;if(sg.gain&&sg.th!=null&&BLT>=sg.th)b[sg.gain]=1;if(sg.plus&&sg.th!=null&&BLT>=sg.th)b[sg.plus]=1;W_.bl=b};
/* contre final : l'aileron, déjà tranché, casse pour de bon */
const finBreak=function(e,glow){if(!(W_.bl&&W_.bl.fin))return finBreak0(e,glow);return(c,L,H)=>{for(const [P,vx,vy,w] of FPIECES.slice(1)){c.save();if(e>0){c.translate(vx*e,vy*e+520*e*e);c.translate(.5*L,-.4*H);c.rotate(w*e);c.translate(-.5*L,.4*H);c.globalAlpha=1-S01(e,1.5,.5)}const pa=PP(P.map(q=>[q[0]*L,q[1]*H])),f=PP(VANE.map(([u,v])=>[u*L,v*H]));c.clip(pa);if(e>0)c.clip(f);BLW.fin(c,L,H,{deep:e>0?0:40,eye:e>0?0:1});c.clip(BLW.hors(BLW.FIN,L,H),'evenodd');if(glow>0||e>0){c.clip(f);if(glow>0){c.fillStyle='rgba(255,196,96,'+.42*glow+')';c.fillRect(-L,-2*H,4*L,4*H)}if(glow>.3||e>0){c.strokeStyle='rgba(255,251,234,'+Math.min(1,glow+.4)+')';c.lineWidth=3;c.stroke(pa)}}c.restore()}}};
const TOUR_T={retard:.36,persp:720,plonge:.2,gueule:.95,fouet:[.34,6.5,15]};   /* retard de la queue (part du geste) ; recul ; hauteur gagnée par la queue vers le fond ; ouverture de face ; claquement : ampleur, amorti, pulsation */
const TR=(()=>{const {T,poly,brise,ligne,forme,cristal}=K4,PV=124,N=30;let buf=null;LB.mem.set('p3-flanc',{uses:['p3'],free(){LB.mem.zero(buf);buf=null}});
const HAUT=[[-12,-1],[4,-14],[24,-28],[52,-42],[90,-55],[132,-65.5],[150,-66]],LEV=[[-12,1],[-8,4],[13,7],[30,14],[52,19],[72,23],[88,28],[112,52],[150,56]],
  /* largeur de face : arête du crâne, joue */
  ARETE=[[-12,1.5],[4,5],[24,9],[52,13],[90,15],[150,18]],LARG=[[-12,5],[4,11],[13,16],[30,24],[52,34],[72,42],[88,47],[112,55],[150,57]];
const lin=(L,x)=>{if(x<=L[0][0])return L[0][1];let i=1;while(i<L.length-1&&L[i][0]<x)i++;const a=L[i-1],b=L[i];return lp(a[1],b[1],cl((x-a[0])/(b[0]-a[0])))};
const larg=(x,y)=>{const h=lin(HAUT,x),m=lp(h,lin(LEV,x),.62);return lp(lin(ARETE,x),lin(LARG,x),Math.pow(cl((y-h)/(m-h)),.72))};
/* une tranche du corps vue de face : pages en éventail autour de l'échine, arête de lune en haut */
const tranche=()=>LB.cacheLayer(120,150,c=>{c.translate(60,75);const r=rn(77),E=(k,o)=>{const p=new Path2D();p.ellipse(0,o||0,56*k,70*k,0,0,TAU);return p};c.fillStyle=T('encre',.05);c.fill(E(1));
  for(let i=0;i<34;i++){const a=i/34*TAU+r()*.08,ca=Math.cos(a),sa=Math.sin(a),v=lp(.62,.16,cl((sa+1)/2))+(r()-.5)*.12,w=.12+r()*.05,R1=.985-r()*.05;poly(c,[[Math.cos(a-w)*56*.6,Math.sin(a-w)*70*.6],[Math.cos(a-w)*56*R1,Math.sin(a-w)*70*R1],[Math.cos(a+w*.8)*56*R1*.985,Math.sin(a+w*.8)*70*R1*.985],[Math.cos(a+w)*56*.6,Math.sin(a+w)*70*.6]],T('peau',v));brise(c,[[ca*33,sa*42],[ca*55*R1,sa*69*R1]],T('peau',Math.max(0,v-.26)),1.2)}
  c.lineCap='round';for(const [w,col,a0,a1] of [[3.2,T('peau',.1),0,Math.PI],[2.4,T('os',.96),Math.PI*1.12,Math.PI*1.88],[1.6,T('peau',.62),Math.PI*.12,Math.PI*.5]]){c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.ellipse(0,0,54.4,68.4,0,a0,a1);c.stroke()}},{k:1.6});
const Q=cuve('tour',{tr:tranche});
/* angles : 0 vers la gauche, PI vers la droite ; la tête mène, la queue suit */
const angle=(p,d,u)=>{const f=ez(cl((p-TOUR_T.retard*u)/(1-TOUR_T.retard)));return Math.PI*(d>0?f:1-f)};
/* le flanc, tel qu'il est peint de profil, sur une feuille à part */
function flanc(o){const k=Math.min(LB.dpr*1.1,1.6);if(buf&&buf._k===k&&buf._n<1&&Math.abs(o.t-buf._t)<.05){buf._n++;return buf}if(!buf||buf._k!==k){buf=document.createElement('canvas');buf.width=(SL+44)*k;buf.height=250*k;buf._k=k}buf._t=o.t;buf._n=0;const x=buf.getContext('2d');x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,buf.width,buf.height);x.setTransform(k,0,0,k,24*k,140*k);shark(x,SL*.45,0,Object.assign({},o,{a:0,part:'flanc'}));return buf}
const PLQ=[[[[-12,-1],[4,-14],[24,-28],[34,-11],[10,3]],.66],[[[24,-28],[52,-42],[64,-20],[34,-11]],.84],[[[52,-42],[90,-55],[98,-30],[64,-20]],.64],[[[90,-55],[140,-66],[140,-38],[98,-30]],.74],[[[-12,-1],[10,3],[34,-11],[64,-20],[60,5],[42,18],[13,8]],.52],[[[64,-20],[98,-30],[106,-2],[60,5]],.44],[[[98,-30],[140,-38],[132,12],[106,-2]],.5],[[[60,5],[106,-2],[132,12],[112,52],[88,30],[42,18]],.36]];
const MAC=[[8,-8],[-28,-3],[-64,-9],[-82,-6],[-77,6],[-54,18],[-18,27],[20,25],[24,2]],MF=[[[3,2,5,4],.72],[[2,1,6,5],.56],[[1,0,8,6],.4],[[8,7,6],.24]];
function draw(c,S,t){const {p,d}=S.tour,bl=W_.bl||{},A=W_.adv||0,dk=-.13*A,m=Math.sin(Math.PI*cl(p)),s0=S.sc||SC(),th=u=>angle(p,d,u);
  const jaw=Math.max(S.jaw||0,lp(S.jaw||0,TOUR_T.gueule,Math.pow(m,.8))),o={t,jaw,bite:S.bite,gash:S.gash,adv:A,eyesK:S.eyesK,tear:0,finEye:S.finEye,lan:(1-cl((S.X-SL*.45*s0-330)/250))*(1-S01(d>0?p:1-p,0,.25))};
  /* la courbe du corps, vue de dessus */
  const xs=[],zs=[],U=i=>i/N;{let x=0,z=0;xs.push(0);zs.push(0);for(let i=1;i<=N;i++){const a=th(U(i-.5));x+=Math.cos(a)*SL/N;z-=Math.sin(a)*SL/N;xs.push(x);zs.push(z)}const j=.45*N,i0=j|0,k=j-i0,x0=lp(xs[i0],xs[i0+1],k),z0=lp(zs[i0],zs[i0+1],k);for(let i=0;i<=N;i++){xs[i]-=x0;zs[i]-=z0}}
  const at=(L,u)=>{const j=cl(u)*N,i=Math.min(N-1,j|0);return lp(L[i],L[i+1],j-i)},px=u=>at(xs,u)*K(at(zs,u)),K=z=>1+z/TOUR_T.persp,py=(u,y)=>{const z=at(zs,u);return y*K(z)+z*TOUR_T.plonge},yAt=u=>spine(u,t);
  c.save();c.translate(S.X,S.Y);c.scale(s0,s0);c.rotate((S.a||0)*Math.cos(th(.45)));
  const im=flanc(o),ik=im._k,g0=c.globalAlpha;
  const part=(u,q)=>{const a=th(u),C=Math.cos(a),k=K(at(zs,u)),e=Math.abs(C)<.1?(C<0?-.1:.1):C;c.save();c.translate(px(u),py(u,0));c.transform(e*k,0,0,k,0,0);c.translate(-u*SL,0);shark(c,SL*.45,0,Object.assign({},o,{a:0,part:q}));c.restore()};
  const nag=cote=>{const u=.33,a=th(u),C=Math.cos(a),s=Math.sin(a),pres=cote*C>0,k=K(at(zs,u))*lp(.82,1,(1+cote*C)/2);let e=C+cote*s*.95;if(Math.abs(e)<.14)e=e<0?-.14:.14;const Z=cote>0&&bl.nag?BLW.nag(pres?0:1):pres?GB4.Q.n:GB4.Q.nf;c.save();c.translate(px(u)+cote*30*s*k,py(u,yAt(u)+hw(u)*.46));c.scale(e*k,k);c.rotate(.5+.22*s+Math.sin(t*1.3)*.12-.3*m*Math.sin(p*9));c.drawImage(Z,-14,-34,130,120);c.restore()};
  const Cn=Math.cos(th(.33)),pr=Cn>=0?1:-1;
  part(.95,'queue');nag(-pr);aileron();part(.77,'petites');
  /* le corps, de la queue vers la tête : la tranche, puis le flanc qu'on voit encore */
  /* dy2 : la hauteur au bord suivant ; chaque bande rejoint la voisine, sans marche */
  const bande=(xa,xb,off,k,dy,dy2)=>{const e=(xb[0]-xa[0])/(xb[1]-xa[1]);if(Math.abs(e)<.02)return;const X=(xa[1]+24)*ik,w=Math.min(im.width-X,(xb[1]-xa[1]+.9)*ik);c.save();c.transform(e,((dy2==null?dy:dy2)-dy)/(xb[1]-xa[1]),0,k,xa[0]+off,dy);c.drawImage(im,X,0,w,im.height,0,-140,w/ik,250);c.restore()};
  const M=24;
  for(let i=M;i>0;i--){const ub=lp(.27,1,i/M),ua=lp(.27,1,(i-1)/M),um=(ua+ub)/2,a=th(um),C=Math.cos(a),s=Math.sin(a),z=at(zs,um),k=K(z),h=hw(um),w=h*.7,cote=C>=0?1:-1,ouv=bl.dos&&um>.48&&um<.71;
    if(um<.96&&s>.16){const y=yAt(um)*k+z*TOUR_T.plonge,ht=(ouv?.34:1)*h*k,rx=w*s*k;c.save();c.translate(px(um),y);{const H1=(h+h*.84)*k*75/70,y0=-h*k*75/70,f=Math.max(0,(-ht-y0)/H1),W0=Q.tr.width,H0=Q.tr.height;if(ouv)c.drawImage(Q.tr,0,H0*f,W0,H0*(1-f),-rx*60/56,y0+H1*f,rx*2*60/56,H1*(1-f));else c.drawImage(Q.tr,-rx*60/56,y0,rx*2*60/56,H1)}
      if(ouv){c.fillStyle=T('encre',.04);c.beginPath();c.ellipse(0,-ht,rx*.92,4,0,0,TAU);c.fill();if(A>0){c.fillStyle='rgba(200,238,236,'+.5*A+')';c.beginPath();c.ellipse(0,-ht,rx*.6,2.4,0,0,TAU);c.fill()}if(i%2)for(const q of [-1,1])BLW.cote(c,[[q*rx*.8,-ht+4],[q*rx*1.04,-h*k*.8],[q*rx*.66,-h*k*1.14]],2.6,0,T('os',.9),0)}
      c.restore()}
    {const bord=u=>[px(u)+cote*hw(u)*.434*Math.sin(th(u))*K(at(zs,u)),u*SL],haut=u=>at(zs,u)*TOUR_T.plonge;bande(bord(ua),bord(ub),0,k,haut(ua),haut(ub))}}
  if(Math.abs(Cn)<.72)nag(pr);tete();if(Math.abs(Cn)>=.72)nag(pr);
  if(bl.dos||bl.mus){const C=Math.cos(th(.5)),q=S01(Math.abs(C),.55,.4);if(q>0){c.save();c.globalAlpha=g0*q;c.translate(px(.5),py(.5,0));c.scale(C,1);c.translate(-.5*SL,0);BLW.suinte(c,t,Object.assign({},bl,{mus:0,nag:0,queue:0}),A,yAt,g0*q);c.restore()}}
  /* des feuillets arrachés suivent la queue */
  for(let i=0;i<9;i++){const e=p-.3-i*.035;if(e<0||p>=1)continue;const a=d*(-1)*(.4+i*.16),R=60+e*230,q=at(xs,.95);c.save();c.globalAlpha=g0*(1-S01(e,.35,.4));leaf(c,q+Math.cos(a)*R*(d>0?1:-1)*.7,py(.9,-30)+Math.sin(i*2.3)*46+e*40-20,e*9+i,.8+.3*(i%3)/2,PAPER[i%4],i%2);c.restore()}
  c.restore();
  /* l'aileron : la plume de flanc s'amincit, son rachis passe devant */
  function aileron(){const u=.36,a=th(u+.05),C=Math.cos(a),s=Math.sin(a),creux=6+34*Math.max(0,C*Math.cos(th(.62))),k=K(at(zs,u)),L=104*(1+.24*A),H=122*(1+.24*A),pen=.2*d*m;c.save();c.translate(px(u)-.03*SL*C,py(u,yAt(u)-hw(u)+6));c.transform(k,0,-pen*k,k,0,0);c.beginPath();c.rect(-300,-300,600,300+creux);c.clip();
    if(s>.45){const hh=H*(bl.fin?.6:.99),w=9*s,tx=L*(bl.fin?.2:.5)*C,b=L*.05*C;c.globalAlpha=g0;const G=[[b-w,16],[b-w*.95,-hh*.3],[lp(b,tx,.55)-w*.6,-hh*.7],[tx-1.6,-hh],[tx+1.6,-hh],[lp(b,tx,.55)+w*.6,-hh*.7],[b+w*.95,-hh*.3],[b+w,16]];poly(c,G,T('encre',.14));for(let i=0;i<13;i++){const f=i/13,y=-hh*(.06+.86*f),X=lp(b,tx,Math.pow(f,1.5)),W1=w*(1-f*.72)*1.3;poly(c,[[X,y],[X-W1,y+9],[X-W1*.7,y+15],[X,y+8]],T('encre',.34+.05*(i%3)));poly(c,[[X,y],[X+W1,y+9],[X+W1*.7,y+15],[X,y+8]],T('encre',.2+.05*(i%2)))}
      const R=[[b,14],[lp(b,tx,.18),-hh*.4],[lp(b,tx,.55),-hh*.74],[tx,-hh]];ligne(c,R,T('encre',.02),6*s);ligne(c,R,T('os',.55),4*s);ligne(c,R.map(z=>[z[0]-.7,z[1]]),T('os',1),1.8*s);if(bl.fin)poly(c,[[tx-4,-hh+5],[tx-3,-hh-4],[tx-.4,-hh],[tx+1.6,-hh-6],[tx+4,-hh+5]],T('os',1))}
    if(Math.abs(C)>.06){c.scale(C,1);if(bl.fin)BLW.fin(c,L,H,{deep:40,eye:Math.abs(C)>.35?1:0});else vane(c,L,H,{deep:40,eye:Math.abs(C)>.35?1:0})}c.restore()}
  /* la tête : les mêmes plaques, de profil ou de face */
  function tete(){const a=th(.1),C=Math.cos(a),s=Math.sin(a),pr=C>=0?1:-1,xj=at(xs,PV/SL),zj=at(zs,PV/SL),yj=yAt(.12)*1,ab=Math.abs(C);
    const P=(x,y,q,l)=>{const dx=x-PV,z=zj-dx*s,k=K(z);return[xj*K(zj)+(dx*C+q*(l==null?larg(x,y):l)*s)*k,(y+yj)*k+z*TOUR_T.plonge]},kf=K(zj+100*s);
    const bM=bl.mus?BLW.bordM:null,haut=x=>bM&&x<80&&x>3?Math.max(lin(HAUT,x),lin(bM,x)):lin(HAUT,x),HX=[-12,-4,4,11,19,24,27,34,45,52,63,70,80,90,108,126,140],pli=(x,y)=>[x,Math.max(y,haut(x))];
    const sub=L=>{const R=[];L.forEach((q,i)=>{const n=L[(i+1)%L.length];R.push(pli(...q));if(Math.abs(q[1]-lin(HAUT,q[0]))<1.6&&Math.abs(n[1]-lin(HAUT,n[0]))<1.6)for(const x of HX)if(x>q[0]+1&&x<n[0]-1)R.push([x,haut(x)])});return R};
    const lum=q=>q*s<0?.07:-.05*s;   /* de face, la lune prend la joue gauche */
    const jo=jaw*.62,HGx=88,HGy=yAt(.2)-yAt(.12)+28,ca=Math.cos(jo),sa=Math.sin(jo),ML=x=>lin([[-82,8],[-64,19],[-28,31],[8,40],[24,42]],x),J=(i,q,f)=>{const [x,y]=typeof i==='number'?MAC[i]:i;return P(HGx+x*ca+y*sa,HGy-x*sa+y*ca,q,ML(x)*(f||(y>10?.8:1)))};
    /* gorge */
    const lev=[];for(let i=0;i<=12;i++)lev.push(lp(-9,96,i/12));const LV=q=>lev.map(x=>P(x,lin(LEV,x),q));
    {const G=[...LV(-pr).reverse(),...LV(pr),J(0,pr),J(1,pr),J(2,pr),J(3,pr),J(3,-pr),J(2,-pr),J(1,-pr),J(0,-pr)];c.fillStyle=T('encre',.01);c.fill(forme(G));c.save();c.clip(forme(G));const g=P(84,HGy+4+9*jaw,0,0),R=(30*jaw+9)*kf;for(let k=0;k<4;k++){const q=R*(1.3-k*.27);c.strokeStyle=T('encre',.3+.13*k,.9);c.lineWidth=3.2-k*.4;c.beginPath();c.ellipse(g[0],g[1]+k*2,q*lp(.6,1.15,s),q,0,Math.PI*.55*(1-s),lp(1.5*Math.PI,TAU,s));c.stroke()}
      if(A>0){c.fillStyle='rgba(150,206,226,'+.34*A*s+')';c.beginPath();c.ellipse(g[0],g[1]+6,R*.5,R*.42,0,0,TAU);c.fill()}c.fillStyle='#7cb8d0';c.beginPath();c.ellipse(g[0],g[1]+6,R*.17+1,R*.22+1,0,0,TAU);c.fill();c.fillStyle='#eaf8f2';c.beginPath();c.ellipse(g[0],g[1]+6,R*.09+.6,R*.13+.6,0,0,TAU);c.fill();
      /* langue de pages, muscles de la joue */
      for(const q of [-1,1])for(let k=0;k<3;k++)ligne(c,[P(92-k*7,lin(LEV,88)-2,q),P(90-k*7,HGy+8,q,40),J([4-k*9,-6],q)],T('encre',.26+.08*k),3.4-k*.7);c.restore()}
    const facette=(q,L,v,w)=>{const Z=L.map(z=>z.length===2&&typeof z[0]==='number'?P(z[0],z[1],q):z),mi=Z.reduce((r,z)=>[r[0]+z[0]/Z.length,r[1]+z[1]/Z.length],[0,0]),n=Z.length;poly(c,Z,T('peau',v));poly(c,[Z[0],Z[1],mi],T('peau',v+.16));if(n>3)poly(c,[Z[1],Z[2],mi],T('peau',v+.07));poly(c,[Z[n-1],Z[n-2],mi],T('peau',v-.12));brise(c,[...Z,Z[0]],T('peau',.04,.9),1.8);brise(c,Z.slice(0,w?Math.max(2,Z.length-2):3).map(z=>[z[0]+.5,z[1]+1.5]),T('os',1,.8),1.2)};
    /* la rangée de l'autre joue : dès que la tête tourne, plus courte, une dent sur deux, sans arête claire */const fondL=k=>k%2?1-S01(ab,.3,.3):lp(1,.55,S01(ab,.2,.4));
    const machoire=(q,loin)=>{const D=lum(q)+dk+(loin?-.16*ab:0);const B=(u,h)=>J(GB4.basAt(u,h),q);GB4.rangee(c,GB4.BASSES,B,{v:D+.04-(loin?.34*ab:0),cb:loin&&ab>.4?null:.13*C,k:kf*lp(1,.86,s),fond:!loin&&s<.12,l:k=>(k%2?1-S01(s,.5,.34):1)*(loin?fondL(k):1)});
      for(const [I,v] of MF)facetteJ(I.map(i=>J(i,q)),v+D);ligne(c,[0,1,2,3].map(i=>J(i,q)),T('encre',.02),5);if(s<.8)GB4.gencive(c,GB4.BASSES.length,B,loin?-.3:D);ligne(c,[0,1,2,3].map(i=>{const z=J(i,q);return[z[0],z[1]+2.2]}),T('os',.82+D,.85),1.2);if(!loin&&o.lan>.02){const g=c.globalAlpha;c.globalAlpha=g*o.lan;brise(c,[4,5,6].map(i=>J(i,q)),'#ffc27a',2.4);c.globalAlpha=g}};
    const facetteJ=(Z,v)=>{poly(c,Z,T('peau',v));poly(c,[Z[0],Z[1],[(Z[0][0]+Z[2][0])/2,(Z[0][1]+Z[2][1])/2]],T('peau',v+.14));brise(c,[...Z,Z[0]],T('peau',.04,.8),1.5)};
    const joue=(q,loin)=>{const D=lum(q)+dk*1.2+(loin?-.1*ab:0);for(const [L,v] of PLQ)facette(q,sub(L),v+D,L===PLQ[3][0]||L===PLQ[6][0]);GB4.feles(c,.55+D,(x,y)=>P(x,Math.max(y,haut(x)),q),bM)};
    const crocs=q=>{ligne(c,LV(q).map(z=>[z[0],z[1]+.5]),T('encre',.02),6.4*kf);{const B=(u,h)=>{const x=lp(-4,86,u),y=lin(LEV,x);return P(x+.2*h,y+h,q,larg(x,y)*(h>5?.97:1))};GB4.rangee(c,GB4.HAUTES,B,{v:lum(q)+.07-(q===pr?0:.5*ab),cb:q!==pr&&ab>.4?null:-.13*C,k:kf*lp(1,1.05,s),cas:bl.mus,fond:q===pr&&s<.12,l:k=>(k%2?1-S01(s,.5,.34):1+.15*s)*(q===pr?1:fondL(k))});if(s<.8)GB4.gencive(c,GB4.HAUTES.length,B,q===pr?0:-.3)}ligne(c,LV(q).map(z=>[z[0],z[1]-2.6]),T('os',.9,.8),1.3)};
    const loin=-pr;
    /* le noir de la gorge ferme l'autre joue : ses dents se posent dessus, plus sur la mer */{const F=[...lev.filter(x=>x>=26).map(x=>P(x,lin(LEV,x),loin)),J(0,loin),J(1,loin),J([-46,-6],loin)],a=F[F.length-1],b=F[0],m=P(52,(lin(LEV,26)+HGy)/2+6,loin);c.fillStyle=T('encre',.02);c.beginPath();F.forEach((z,i)=>i?c.lineTo(z[0],z[1]):c.moveTo(z[0],z[1]));c.quadraticCurveTo(m[0],m[1],b[0],b[1]);c.fill()}
    machoire(loin,1);joue(loin,1);crocs(loin);machoire(pr,0);
    /* menton, entre les deux branches */
    if(s>.15){const Z=[J(3,-1),J(3,1),J(4,1),J(5,1),J(5,-1),J(4,-1)];poly(c,[Z[0],Z[1],Z[2],Z[5]],T('peau',.72+dk));poly(c,[Z[5],Z[2],Z[3],Z[4]],T('peau',.46+dk));brise(c,[...Z,Z[0]],T('peau',.04,.8),1.6);brise(c,[Z[0],Z[1]],T('os',1),1.4);for(const x of [-.4,.4]){const b=J([-82,-6],x),e=J([-81,-19],x);GB4.dent(c,b[0],b[1],e[0]-b[0],e[1]-b[1],3.8*kf,dk)}}
    /* crête de glace, puis le dessus du museau entre les deux arêtes */
    if(A>0)for(const x of [136,118,100,84])if(!(bM&&x<76)){const z=P(x,haut(x)+5,0,0);cristal(c,z[0],z[1],(.34+(x%5)*.05)*C+(x%3-1)*.14*s,(24+(x%7)*3)*kf*A,5.6*kf,.06)}
    for(let i=HX.length-1;i>0;i--){const x1=HX[i],x0=HX[i-1],Z=[P(x0,haut(x0),-1),P(x1,haut(x1),-1),P(x1,haut(x1),1),P(x0,haut(x0),1)],pl=bM&&x0>=4&&x1<=80;poly(c,Z,pl?T('encre',i%2?.1:.2):T('peau',lp(.72,.9,i%2)+dk));if(!pl)poly(c,[Z[0],Z[1],Z[2]],T('peau',lp(.84,.98,i%2)+dk));else{const mi=[(Z[0][0]+Z[2][0])/2,(Z[0][1]+Z[2][1])/2+3*s];poly(c,[Z[0],Z[1],mi],T('peau',i%2?.34:.2));poly(c,[Z[2],Z[3],mi],T('peau',i%2?.12:.26));if(i%2)brise(c,[Z[1],mi,Z[2]],T('os',.55,.8),1)}if(pl)for(const q of [0,3])brise(c,[Z[q],Z[q?2:1]],T('os',1),1.8)}
    joue(pr,0);for(const q of [loin,pr])brise(c,HX.filter(x=>!bM||x>=80).map(x=>P(x,haut(x),q)),T('os',1,.95),1.4);
    /* bout du museau */
    {const Z=[P(-12,-1,-1),P(-12,-1,1),P(-8,5,1),P(-8,5,-1)];poly(c,Z,T('peau',.8+dk));brise(c,[Z[0],Z[1]],T('os',1),1.4);if(s>.3)for(const q of [-1,1]){const z=P(9,-5,q);c.fillStyle=T('encre',.02);c.beginPath();c.ellipse(z[0],z[1],2.6*s*kf,1.9*kf,q*.5,0,TAU);c.fill()}}
    /* yeux : chaque joue a les siens */
    for(const q of [loin,pr]){const vis=q===pr?ab*.85+s*.6:s*.6-ab*.85;if(vis<.14)continue;const vx=Math.min(1,vis)*S01(vis,.12,.36);/* vu par la tranche, l'œil rentre dans la glace */
      {const z=P(44,-13,q);c.save();c.translate(z[0],z[1]);const sg=q*C>=0&&ab>.2?pr:q*-1;c.scale(vx*sg,1);c.scale(kf,kf);const rg=cibleB(S,sg);orbiteN(c,0,0,1,rg,1);W_.yT.push([c.getTransform(),x=>orbiteN(x,0,0,1,rg,1,1)]);c.restore()}
      (A>0?BOSS_T.shark.eyes.concat(EYES3.slice(0,Math.round(EYES3.length*A))):BOSS_T.shark.eyes).forEach(([u,dy,r0],i)=>{const x=u*SL,h=lin(HAUT,x);if(bl.mus&&BLW.creve(x,dy))return;const z=P(x,Math.max(dy,h+5),q);c.save();c.translate(z[0],z[1]);c.scale(vx*pr,1);const s1=r0*.86*(1+.3*A)*kf,o1=(.8+.2*A)*(S.eyesK==null?1:S.eyesK),rg=regardB(t);oeil4(c,0,0,s1,-.5+i*.23,o1,rg);W_.yT.push([c.getTransform(),x=>oeil4(x,0,0,s1,-.5+i*.23,o1,Object.assign({nu:1},rg)),s1]);c.restore()})}
    /* de profil, la peinture du flanc revient par-dessus */
    const al=S01(ab,.86,.07);if(al>0){c.save();c.globalAlpha=g0*al;for(let i=0;i<16;i++){const xa=lp(-20,152,i/16),xb=lp(-20,152,(i+1)/16),y=lin(HAUT,xa)*.3,R=x=>{const f=S01(x,92,56),u=Math.max(0,x/SL),z=at(zs,u),zh=zj-(x-PV)*s,a2=th(u);return[lp(P(x,y,pr)[0],px(u)+pr*hw(u)*.434*Math.sin(a2)*K(z),f),lp(K(zh),K(z),f),lp(zh,z,f)*TOUR_T.plonge]},A1=R(xa),B1=R(xb);bande([A1[0],xa],[B1[0],xb],0,(A1[1]+B1[1])/2,A1[2],B1[2])}c.restore()}
    crocs(pr)}
}
return{draw,angle,Q}})();
/* où en est le demi-tour : lu dans les clés du requin, sans y toucher */
const sampleS=function(keys,t,T){const S=sampleS0(keys,t,T);W_.fouet=0;for(let i=1;i<keys.length;i++){const a=keys[i-1],b=keys[i],e=t-b[0];if(a[1].fl*b[1].fl>=0||b[4])continue;if(t>a[0]&&t<b[0]){S.tour={p:(t-a[0])/(b[0]-a[0]),d:a[1].fl>0?1:-1}}else if(e>=0&&e<.7){const [q,m,w]=TOUR_T.fouet;W_.fouet=q*Math.exp(-e*m)*Math.sin(e*w)}}return S};
const drawShark=function(c,S,T,al){if(!S||S.hide||!S.tour)return drawShark0(c,S,T,al);W_.S=S;c.save();if(al!=null)c.globalAlpha=al;clipS(c,S);W_.yT=[];TR.draw(c,S,T);c.restore()};
