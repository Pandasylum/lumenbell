/* ======================= Phase III · les blessures du Grand Blanc =======================
   Même règle que le Colosse : une vraie pièce cède à la foudre de chaque rage, tombe, et manque jusqu'à la fin. Jamais deux à la fois, rien ne repousse, même après la lune.
   mus : museau brisé (rage de la bibliothèque) · nag : nageoire arrachée (marée, Difficile) · dos : dos ouvert (ultime de la lune dévorée) · fin : aileron tranché (lune dans le ventre) · queue : queue coupée (yeux de la nuit, Difficile). */
const BLP={rage1:[[],'mus'],maree:[['mus'],'nag'],ult1:[['mus'],'dos'],lune:[['mus','dos']],design:[['mus','dos']],miroir:[['mus','dos']],machoire:[['mus','dos']],tempete:[['mus','dos']],etoile:[['mus','dos']],rage3:[['mus','dos'],'fin'],nuit:[['mus','dos','fin'],'queue'],ult2:[['mus','dos','fin']]};
const BLW=(()=>{const {T,poly,brise,ligne,forme,lisse,B}=K4,G=620;const C={};
/* découpes : museau et dos dans le repère du corps, aileron et queue en parts de la plume */
const MUS=[[2,-40],[11,-21],[19,-13],[27,-19],[34,-8],[45,-14],[52,-25],[63,-20],[70,-33],[80,-37],[83,-80],[2,-80]],
  DOS=[[208,-90],[216,-36],[227,-20],[237,-23],[249,-10],[263,-13],[277,-5],[291,-10],[304,-7],[318,-90]],
  /* une grande déchirure en biais, une seule fente profonde le long d'une barbe */
  FIN=[[-.4,-.6],[.15,-.62],[.25,-.6],[.33,-.52],[.36,-.34],[.4,-.47],[.52,-.44],[.64,-.31],[.8,-.27],[1.3,-.24],[1.3,-1.5],[-.4,-1.5]],
  QUE=[[.3,-1.6],[.31,-.8],[.4,-.74],[.45,-.6],[.37,-.42],[.5,-.52],[.6,-.4],[.64,-.24],[.72,-.1],[.7,.5],[2,.5],[2,-1.6]];
const dedans=(P,x,y)=>{let k=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],b=P[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])k=!k}return k};
const creve=(x,y)=>dedans(MUS,x,y-3)||dedans(MUS,x,y+3);
const bordM=MUS.slice(1,10),bordD=DOS.slice(1,9);
/* côte effilée, large au pied, en pointe (ou cassée net) au bout */
const cote=(c,P,w,net,col,m)=>{const A=[],Z=[];for(let i=0;i<=8;i++){const k=i/8,q=1-k,x=q*q*P[0][0]+2*q*k*P[1][0]+k*k*P[2][0],y=q*q*P[0][1]+2*q*k*P[1][1]+k*k*P[2][1],W=w*(net?1-.25*k:1-Math.pow(k,1.7))+(m||0)*(k<1?1:.4)*.5;A.push([x-W,y]);Z.push([x+W,y])}poly(c,[...A,...Z.reverse()],col)};
/* dans le calque du corps : la matière part vraiment, dessous l'encre et l'os */
function plaies(c,A,bl,p){const troue=P=>{c.save();c.globalCompositeOperation='destination-out';c.fillStyle='#000';c.fill(forme(P));c.restore()};
  if(bl.mus){troue(MUS);const M=bordM,O=M.map((q,i)=>[q[0]+(i%2?1.6:-1),q[1]+(i%2?12:8)]);poly(c,[...M,...O.slice().reverse()],T('encre',.05));
    for(let i=0;i<M.length-1;i++){const a=M[i],b=M[i+1],k=[lp(a[0],b[0],.5),lp(a[1],b[1],.5)+6];poly(c,[a,b,k],T('os',i%2?.62:.36))}
    brise(c,M,T('os',1),1.9);
    for(const L of [[[34,-6],[38,6],[33,13],[37,21]],[[63,-18],[72,-6],[69,4],[80,16],[78,27]],[[80,-36],[96,-30],[103,-18],[118,-14]],[[19,-12],[17,-3],[22,4]]]){brise(c,L,T('encre',0),3.4);brise(c,L.map(q=>[q[0]+1.7,q[1]+.9]),T('os',.98,.85),1.1)}}
  if(bl.dos){troue(DOS);const M=bordD;
    /* fond de la plaie : l'intérieur de l'autre flanc, plus bas que l'échine */
    const F=[];for(let i=0;i<=10;i++){const x=lp(216,304,i/10);F.push([x,-hw(x/SL)*(.66+.08*Math.sin(i*2.3))])}poly(c,[...F,...M.slice().reverse()],T('encre',.04));
    if(A){const g=c.createRadialGradient(262,-12,2,262,-12,46);g.addColorStop(0,'rgba(236,250,240,.98)');g.addColorStop(.4,'rgba(140,200,222,.8)');g.addColorStop(1,'rgba(20,60,110,0)');c.save();c.clip(forme([...F,...M.slice().reverse()]));c.fillStyle=g;c.fillRect(200,-80,120,90);c.restore()}
    /* côtes à nu : deux sont cassées */
    for(let i=0;i<5;i++){const x=226+i*16.5,h=hw(x/SL),ca=i===2,y0=-h*.1,y1=ca?-h*.78:-h*(1.18+.1*(i%2)),P=[[x+4,y0],[x-5,lp(y0,y1,.45)],[x+(ca?0:7),y1]];cote(c,P,4.2,ca,T('encre',.02),1.6);cote(c,P,2.9,ca,T('os',.46),0);cote(c,P.map(q=>[q[0]-.7,q[1]]),1.3,ca,T('os',1),0);if(ca)poly(c,[[x-3,y1+2],[x-1.4,y1-5],[x+.6,y1-1],[x+3,y1-4],[x+3,y1+3]],T('os',.95))}
    /* lèvres de la plaie : l'encre, l'arête claire, des pages qui pendent */
    const O=M.map((q,i)=>[q[0]+(i%2?1:-1),q[1]+(i%2?8:5)]);poly(c,[...M,...O.slice().reverse()],T('encre',.06));brise(c,M,T('os',.95),1.2);
    for(const [x,y,a,l] of [[217,-31,2.3,19],[256,-11,1.35,16],[302,-8,.75,19]]){c.save();c.translate(x,y);c.rotate(a);poly(c,[[0,-4.4],[l,-3],[l*.86,1],[l*.95,4.4],[0,4.6]],T('papier',.62));poly(c,[[0,-4.4],[l,-3],[l*.6,.2],[0,.6]],T('papier',.92));c.restore()}}}
const corps=(A,bl)=>{const k=A+'-'+(bl.mus|0)+(bl.dos|0);return C[k]||(C[k]=GB4.corps(A,bl))},nag=f=>C['nag'+(f|0)]||(C['nag'+(f|0)]=GB4.nageoire(f|0,1));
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
  if(e<.9){LB.fx.gerbe(c,b[0],b[1],e/.9,26,150,'#8fc4d8',5);LB.fx.gerbe(c,b[0],b[1]+3,Math.min(1,e/.8),22,120,T('encre',.05),9)}
  const L=M_[kind]||[[bout[kind],bruit[kind][0],bruit[kind][1],kind==='fin'?[70,-230]:[120,-160],kind==='fin'?1.5:2.1,.7]];
  L.forEach(([f,x,y,v,w,fr],i)=>{const p=W(x,y),fall=fr?1/(1+fr*e*.9):1,sol=HY+2+(i*7)%16,k=1-S01(e,1.75,.5);if(k<=0)return;let X=p[0]+v[0]*S.fl*e*fall*(fr?1.2:1),Y=p[1]+v[1]*e*fall+.5*G*e*e*fall*(fr?.62:1),R=w*e;if(fr)X+=Math.sin(e*5+i)*14*Math.min(1,e);
    if(X<796&&Y>sol){/* posé sur l'île : il glisse un peu puis s'arrête */let a=0,z=e;for(let j=0;j<9;j++){const m=(a+z)/2,q=1/(1+fr*m*.9);(p[1]+v[1]*m*(fr?q:1)+.5*G*m*m*(fr?q*.62:1)>sol)?z=m:a=m}const d=e-z;Y=sol-Math.max(0,Math.sin(Math.min(1,d/.22)*Math.PI))*9;R=lp(w*z,Math.round(w*z/Math.PI)*Math.PI+(i%2?.14:-.1),S01(d,0,.28));/* à plat */X=p[0]+v[0]*S.fl*z*(fr?1.2/(1+fr*z*.9):1)+v[0]*S.fl*.07*Math.min(1,d/.3)}
    c.save();c.globalAlpha*=k;c.translate(X,Y);c.rotate(R*S.fl);c.scale(s*S.fl,s);f(c,s);c.restore()})}
/* appelée par render juste après le requin */
function scene(c,sg,t,T0){if(SANS_||!sg.gain||sg.th==null||t<sg.th)return;const S=sampleS(sg.keys,sg.th-.001,sg.th);chute(c,sg.gain,t-sg.th,S,sg.th)}
function init(){if(SANS_)return;corps(0,{mus:1});corps(0,{mus:1,dos:1});corps(1,{mus:1,dos:1});nag()}
return{init,cote,bordM,plaies,corps,nag,fin,queue,creve,suinte,chute,scene,FIN,hors,get C(){return C}}})();
{const w0=world;world=function(sg){w0(sg);const b={};for(const k of sg.bl||[])b[k]=1;if(sg.gain&&sg.th!=null&&BLT>=sg.th)b[sg.gain]=1;W_.bl=SANS_?{}:b}}
/* contre final : l'aileron, déjà tranché, casse pour de bon */
{const f0=finBreak;finBreak=function(e,glow){if(!(W_.bl&&W_.bl.fin))return f0(e,glow);return(c,L,H)=>{for(const [P,vx,vy,w] of FPIECES.slice(1)){c.save();if(e>0){c.translate(vx*e,vy*e+520*e*e);c.translate(.5*L,-.4*H);c.rotate(w*e);c.translate(-.5*L,.4*H);c.globalAlpha=1-S01(e,1.5,.5)}const pa=PP(P.map(q=>[q[0]*L,q[1]*H])),f=PP(VANE.map(([u,v])=>[u*L,v*H]));c.clip(pa);if(e>0)c.clip(f);BLW.fin(c,L,H,{deep:e>0?0:40,eye:e>0?0:1});c.clip(BLW.hors(BLW.FIN,L,H),'evenodd');if(glow>0||e>0){c.clip(f);if(glow>0){c.fillStyle='rgba(255,196,96,'+.42*glow+')';c.fillRect(-L,-2*H,4*L,4*H)}if(glow>.3||e>0){c.strokeStyle='rgba(255,251,234,'+Math.min(1,glow+.4)+')';c.lineWidth=3;c.stroke(pa)}}c.restore()}}}}
/* les paliers, l'un après l'autre : plan de contrôle */
const PALI=[['mus',0],['nag',0],['dos',0],['fin',1],['queue',1]],PALT={pas:3,coup:1};
const paliers=()=>({w:'void',beats:[],len:PALT.pas*PALI.length+.6,draw:(c,t,T)=>{const i=Math.min(PALI.length-1,Math.floor(t/PALT.pas)),e=t-i*PALT.pas-PALT.coup,b={};for(let k=0;k<i;k++)b[PALI[k][0]]=1;const av=PALI[i][1];W_.adv=av;W_.moon=av?0:1;W_.dark=av?.2:0;W_.bl=SANS_?{}:b;
  const S={X:500,Y:206+Math.sin(T*.9)*4,a:0,jaw:.32+.06*Math.sin(T*2),bite:0,gash:av?.8:.45,tear:0,eyesK:1,fl:1,sc:1.32};if(e>0){const h=Math.exp(-e*2.4)*Math.sin(Math.min(1,e/.08)*1.57);S.a+=.2*h;S.X+=34*h;S.Y-=14*h;S.jaw=lp(S.jaw,1,h);S.eyesK=1-.9*h;b[PALI[i][0]]=1}
  const sh=e>0?6*Math.exp(-e*7):0;c.save();c.translate(Math.sin(T*91)*sh,Math.cos(T*73)*sh*.6);voidBack(c,T);put(c,ISLEL);chains(c,T);snow(c,T,.35);drawShark(c,S,T);if(e>0&&!SANS_)BLW.chute(c,PALI[i][0],e,Object.assign({},S,{X:500,Y:206,a:0}),t-e);c.restore();voidFront(c,T);D.vign(c,.45)}});
PLANS.forEach(p=>{const q=BLP[p.id];if(!q)return;const f=p.segs;p.segs=()=>f().map(s=>Object.assign(s,{bl:q[0],gain:q[1]}))});
const PLAN_PALIERS={id:'paliers',g:'Blessures',label:'Les cinq, l’une après l’autre',note:'',segs:()=>[paliers()]};
