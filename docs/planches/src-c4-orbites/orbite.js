/* ---------- ORB : ce qui entoure le Veilleur tourne vraiment (règles du C3, src-c3-cerf-gestes/lecture.js) ----------
   L'orbite est vue un peu d'en haut. z = -1 au plus loin : plus petit, plus sombre, peint AVANT le Veilleur ; z = 1 au plus près : plus grand, plus clair, peint APRÈS.
   L'anneau se ferme avant le tenir ; pendant le tenir, tout accélère et se resserre. Rien ne traverse le Veilleur. */
const ORB=(()=>{const TAU=Math.PI*2,sin=Math.sin,cos=Math.cos,cl=(v,a,b)=>Math.max(a==null?0:a,Math.min(b==null?1:b,v)),w=(t,a,b)=>cl((t-a)/((b-a)||1)),sm=v=>v*v*(3-2*v),lp=(a,b,u)=>a+(b-a)*u,HZ=(i,k)=>{const x=sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x)},AP=.3,O={on:false,w,sm,lp,HZ,TAU};
O.pt=(cx,sol,a,R,h)=>{const z=sin(a);return[cx+cos(a)*R*(1+.07*z),sol-h+z*R*AP,z]};
O.prof=z=>1+.42*z;
/* longs traits de vent couchés sur l'orbite, effilés aux deux bouts ; dos : la moitié lointaine */
O.vents=(c,cx,sol,t,o,dos)=>{if(o.al<=0)return;for(let i=0;i<o.n;i++){const e=HZ(i,1),q=HZ(i,2),a0=i/o.n*TAU+e*.5+o.a*(1+.1*q),R=o.R+e*30,h=8+((i*4)%o.n)/o.n*o.H,L=.75+q*.5,n=9,up=[],dn=[];
  for(let k=0;k<=n;k++){const g=a0-L*k/n,P=O.pt(cx,sol,g,R,h+k*1.5);if((P[2]<0)!==!!dos){if(up.length)break;continue}const y=sin(Math.PI*Math.min(1,k/n*1.15+.02))*(2.2+2.8*O.prof(P[2]));up.push([P[0],P[1]-y*.5]);dn.push([P[0],P[1]+y*.5])}
  if(up.length<2)continue;c.fillStyle='rgba('+(dos?'74,122,164,':'214,238,248,')+(dos?.5:.62)*o.al+')';c.beginPath();up.forEach((p,k)=>k?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));dn.reverse().forEach(p=>c.lineTo(p[0],p[1]));c.closePath();c.fill()}};
/* l'ombre que l'anneau pose sur la dalle */
O.ombre=(c,cx,sol,R,al)=>{if(al<=0)return;c.fillStyle='rgba(3,9,24,'+al+')';c.beginPath();c.ellipse(cx,sol+2,R*1.12,R*1.12*AP,0,0,TAU);c.ellipse(cx,sol+2,R*.72,R*.72*AP,0,0,TAU,true);c.fill('evenodd')};

/* ---- II · la ronde des douze reflets : elle se referme, puis file de plus en plus vite pendant le tenir, et ralentit pour frapper ---- */
O.rot=(s,t)=>{const R=P2T.r1,h1=R.h1,h=R.tenue[S.dk],a=h1-h,v0=.7,v1=3.3,A=u=>{let r=v0*Math.max(0,Math.min(u,a)-1.2);if(u>a){const d=Math.min(u,h1)-a;r+=v0*d+(v1-v0)*d*d/(2*h)}if(u>h1){const d=Math.min(u-h1,.7);r+=v1*d-(v1-.45)*d*d/1.4;r+=.45*Math.max(0,u-h1-.7)}return r};return s.p0+A(t)};
O.vit=t=>{const R=P2T.r1,h=R.tenue[S.dk];return w(t,R.h1-h,R.h1)*(1-w(t,R.h1,R.h1+.5))};
O.reflets=(s,j,t,df)=>{const f=j/12*TAU+.26+O.rot(s,t)+(df||0),r=rondeR(s,t),n=sin(f),k=cos(f);return{x:VX+k*r*1.1*(1+.05*n),y:VY+3+n*r*.34,s:.6*(1+.44*n),f,z:n,flip:k>0,mx:Math.max(.34,Math.min(1,Math.abs(k)*2.4))}};
/* ils tombent de la rosace derrière lui, touchent le fond de l'orbite et la descendent l'un après l'autre : le premier fait le tour, le dernier ferme l'anneau */
const DEB=1.38,PASD=.045,CHUTE=.72,FERME=2.85,DK=()=>P2T.r1.h1-P2T.r1.tenue[S.dk]-2.7;   /* DK : le tenir commence plus tôt en Facile, plus tard en Difficile ; la file le suit */
O.retard=(s,j)=>{const f=j/12*TAU+.26+O.rot(s,FERME+DK())+Math.PI/2;return((f%TAU)+TAU)%TAU};
O.arrive=(s,j,t)=>{const L=[];for(let i=0;i<12;i++)L.push(O.retard(s,i));const D=L[j],n=L.filter(d=>d>D).length,t0=DEB+DK()+n*PASD,u=sm(w(t,t0,t0+CHUTE)),v=w(t,t0+.45,FERME+DK()+.08),q=O.reflets(s,j,t,-D*(1-v*(1.55-.55*v)));q.u=u;return q};
/* ---- le reflet en volume : seize dessins de lui, un tous les 22 degrés ; il regarde toujours le Veilleur, donc de face au fond de la ronde, de profil sur les côtés, de dos devant.
   De face et de trois quarts : les poses du demi-tour (LB.watcherTour) ; de dos : LB.drawWatcher({dos}), dont le corps et le sceptre tournent séparément. Cuits une fois. ---- */
let VU=null;LB.mem.onLost(()=>{VU=null});
const PIV=Math.PI,NV=16,teinte=(x,q)=>{x.globalCompositeOperation='source-atop';x.fillStyle='rgba(58,134,180,.62)';x.fillRect(0,0,RF.w,RF.h);x.fillStyle=K4.lg(x,20,0,150,0,[[0,'rgba(10,33,72,.45)'],[.6,'rgba(120,188,212,.1)'],[1,'rgba(214,246,244,.6)']]);x.fillRect(0,0,RF.w,RF.h);if(q){x.fillStyle='rgba(5,17,46,.6)';x.fillRect(0,0,RF.w,RF.h)}x.globalCompositeOperation='source-over'};
const RF={w:200,h:220,ox:100,oy:204};
const feuille=(k,f)=>{const e=document.createElement('canvas');e.width=RF.w*k;e.height=RF.h*k;const x=e.getContext('2d');x.scale(k,k);f(x);return e};
const TP=['tete','baton','buste','bassin','pD','pG','cape'];
const face=(x,h,i)=>{const v=cl((h-32)/116),N={on:true,neuf:true,dir:v>.5?-1:1,face:1,v:{},p:Math.cos((32+116*v)*Math.PI/180)/Math.cos(32*Math.PI/180),lD:0,lG:0,lS:0,plie:0},e=h<32?(32-h)/32:h>148?(h-148)/32:0;for(const n of TP)N.v[n]=v;x.save();x.translate(RF.ox,RF.oy);x.scale(1-.2*e,1);LB.drawWatcher(x,0,0,'idle',2,{id:'vue'+i,k:1,fx:false,tour:N});x.restore()};
let DOS=null,COR=null;const dosV=(x,u,K)=>{const d=DOS||(DOS=feuille(K,q=>LB.drawWatcher(q,RF.ox,RF.oy,'idle',2,{dos:1,fx:false})));
  const bat=()=>{const X=u>=0?lp(37,43,u):-u<.5?lp(37,-10,-u*2):lp(-10,-40,(-u-.5)*2);x.save();x.translate(X-37,0);x.beginPath();x.rect(RF.ox+27,0,80,RF.h);x.rect(RF.ox+15,0,60,RF.oy-116);x.clip();x.drawImage(d,0,0,RF.w,RF.h);x.restore()};
  /* le corps seul, sans la lueur ni le bras du bâton ; le bras est repeint de l'épaule à la main, où que soit le sceptre */
  const corps=COR||(COR=feuille(K,q=>{q.beginPath();q.rect(RF.ox-19,0,38,RF.oy-86);q.rect(RF.ox-60,RF.oy-92,84.6,100);q.clip();q.drawImage(d,0,0,RF.w,RF.h)}));
  const bras=()=>{const m=RF.ox+(u>=0?lp(37,43,u):-u<.5?lp(37,-10,-u*2):lp(-10,-40,(-u-.5)*2))-2,e=RF.ox+(u>=0?lp(17,13,u):lp(17,-15,-u));x.lineCap='round';x.strokeStyle='#26306f';x.lineWidth=9;x.beginPath();x.moveTo(e,RF.oy-78);x.quadraticCurveTo((e+m)/2,RF.oy-63,m,RF.oy-68);x.stroke();x.strokeStyle='rgba(150,166,240,.6)';x.lineWidth=1.4;x.beginPath();x.moveTo(e,RF.oy-82);x.quadraticCurveTo((e+m)/2,RF.oy-67,m,RF.oy-72);x.stroke()};
  bat();bras();const R=46,th=u*.5,sq=1-.24*u*u,n=36;x.save();x.translate(RF.ox,0);x.scale(sq,1);x.translate(R*sin(th)*.75,0);
  for(let i=0;i<n;i++){const a0=lp(-1.35,.64,i/n),a1=lp(-1.35,.64,(i+1)/n),b0=Math.max(-1.57,a0-th),b1=Math.max(-1.57,a1-th),s0=R*sin(a0),s1=R*sin(a1),d0=R*sin(b0),d1=R*sin(b1);if(d1-d0<.05)continue;x.drawImage(corps,(RF.ox+s0)*K,0,Math.max(.5,(s1-s0)*K),RF.h*K,d0-.3,0,d1-d0+.6,RF.h)}x.restore()};
O.vues=()=>{if(VU)return VU;const K=1.15;DOS=COR=null;VU=[];for(let i=0;i<NV;i++){const h=i*360/NV,p=x=>h<=180?face(x,h,i):dosV(x,(h-270)/90,K);VU.push({e:feuille(K,x=>{p(x);teinte(x)}),n:h<=202&&h>=-1||h>337?feuille(K,x=>{p(x);teinte(x,1)}):null})}DOS=COR=null;return VU};
/* h : cap du reflet (radians, sens de l'écran) ; sans saut de largeur : l'écart au dessin le plus proche étire à peine */
O.vue=h=>{const q=((h/TAU*NV)%NV+NV)%NV;return O.vues()[Math.round(q)%NV]};
O.pose=(c,e,x,y,s,al,rot)=>{const g=c.globalAlpha,D=()=>c.drawImage(e,-RF.ox,-RF.oy,RF.w,RF.h);c.save();c.translate(x,y);if(rot)c.rotate(rot);c.save();c.scale(s,-s*.42);c.globalAlpha=g*al*.16;D();c.restore();c.scale(s,s);c.globalAlpha=g*al;D();c.restore()};
O.poser=(c,q)=>{const v=q.vit||0,rot=q.rot-(q.z>0?1:-1)*.12*v*Math.abs(q.z);
  if(q.net){SO4.poseReflet(c,q.e,q.x,q.y,q.s,q.flip,q.a,q.rot);return}   /* celui qui frappe : le dessin du jeu */
  const V=O.vue(q.f+PIV),al=q.a*lp(.82,1.12,(q.z+1)/2),n=V.n?w(-q.z,-.2,.7):0;O.pose(c,V.e,q.x,q.y,q.s,al,rot);if(n>0)O.pose(c,V.n,q.x,q.y,q.s,al*n,rot)};
/* l'ombre de la Sentinelle : le vortex du C3 à l'identique (taille d'absorption, lambeaux visibles dans la boule, éclatement en lambeaux) ; seule la matière change */
const NB=26,VB=[];O.boule=(c,t,o)=>{const {t0,tp,tr,C}=o,RB=27,tt=Math.min(t,tr),k=sm(w(tt,lp(t0,tp,.2),tp)),plein=tt>=tp,X=C[0]+(plein&&t<tr?sin(tt*70)*1.6:0),Y=C[1]+(plein&&t<tr?cos(tt*83)*1.1:0),r=RB*Math.pow(k,.55)*(1-.1*sm(w(tt,tp,tp+.08))),S=[C[0]-6,VY-4],d=t-tr;if(d>1.3)return;
  const P=i=>{const R=HZ(i,11),R2=HZ(i,12),s=sm(w(tt,lp(t0,tp,.02+.5*i/NB),lp(t0,tp,.46+.5*i/NB))),e=s*.55+s*s*.45,dx=S[0]+(R-.5)*34-X,dy=S[1]+(R2-.5)*10-Y,D=Math.hypot(dx,dy),q=lp(D,RB*.5,Math.pow(e,.62)),a=Math.atan2(dy,dx)-1.25*TAU*Math.pow(e,1.6),A=i*2.39996+(tt-tp)*3.4*(plein?.2:1),rr=RB*.86*Math.sqrt((i+.5)/NB),z=sm(w(s,.72,1));return[lp(X+cos(a)*q,X+cos(A)*rr,z),lp(Y+sin(a)*q*.86,Y+sin(A)*rr*.8,z),A+1.6,(.2+.13*R)*(1+.35*sin(Math.PI*s)),w(s,.01,.1)]};
  const {noyau,noyauDessus}=G4.VX4;if(d<0){if(r>1)noyau(c,'ombre',X,Y,r,{seed:7,time:tt,gy:VY+8});for(let i=0;i<NB;i++){const p=P(i);if(p[4]>0){c.globalAlpha=p[4];SO4.lambeau(c,p[0],p[1],p[2],p[3])}}c.globalAlpha=1;if(r>1)noyauDessus(c,'ombre',X,Y,r,plein?.45+.55*w(tt,tp,tp+.4):0,7);return}
  for(let i=0;i<NB;i++){const p=P(i),R=HZ(i,13),a=Math.atan2(p[1]-VY+80,p[0]-VX-18)+(HZ(i,14)-.5)*1.4,v=260+R*300,al=1-w(d,.45,.9);if(al<=0)break;c.globalAlpha=al;SO4.lambeau(c,p[0]+cos(a)*v*d,p[1]+sin(a)*v*d*.8+380*d*d,p[2]+d*9*(R-.5),p[3])}c.globalAlpha=1;
  if(d<.6){const T=G4.VX4.NOY.t.ombre;for(let i=0;i<16;i++){const a=-.45+(HZ(i,15)-.5)*2.2,v=320*(.4+HZ(i,16)),x=C[0]+cos(a)*v*d,y=C[1]+sin(a)*v*d+420*d*d,z=(3+HZ(i,17)*6)*(1-d/.6),q=HZ(i,18)*6+d*9;c.fillStyle=T[i%3===2?3:i%3];c.beginPath();c.moveTo(x+cos(q)*z,y+sin(q)*z);c.lineTo(x+cos(q+2.2)*z,y+sin(q+2.2)*z);c.lineTo(x+cos(q+4)*z*.7,y+sin(q+4)*z*.7);c.fill()}}};
/* la phase III a ses propres repères */
let HY=0,V3=0,S3=null;O.lie=(x,y,s)=>{V3=x;HY=y;S3=s};
/* ---- III · les copies du Scribe : elles sortent de son pupitre une à une, chacune prend sa place sur l'orbite ; l'anneau est fermé quand le tenir commence ---- */
let SOMB=null;LB.mem.onLost(()=>{SOMB=null});
const sombre=im=>{if(SOMB)return SOMB;const q=document.createElement('canvas');q.width=im.width;q.height=im.height;const x=q.getContext('2d');x.drawImage(im,0,0);x.globalCompositeOperation='source-atop';x.fillStyle='rgba(8,26,62,.86)';x.fillRect(0,0,q.width,q.height);return SOMB=q};
const pli=(c,im,x,y,s,sx,r,al,bo)=>{if(s<=0||al<=0)return;const n=Math.abs(sx)<.45?5:8,kx=im.width/244,g=c.globalAlpha;c.save();c.globalAlpha=g*al;c.translate(x,y);c.rotate(r);c.scale(s*sx,s*1.25);const f=u=>u*u*-14+bo*u;
  for(let i=0;i<n;i++){const u0=i/n*2-1,u1=(i+1)/n*2-1,X=-122+244*i/n,W=244/n+.8,m=(f(u1)-f(u0))/(244/n);c.save();c.transform(1,m,0,1,0,f(u0)-m*X);c.drawImage(im,(X+122)*kx,0,Math.min(im.width-(X+122)*kx,W*kx),im.height,X,-94,Math.min(W,122-X),188);c.restore()}c.restore()};
const N9=9,D0=.5,D1=-.6;                          /* la première part D0 avant le tenir et passe devant lui quand il faut tenir ; l'anneau se ferme 0,6 s après (Kevin, 23 déc. : pas d'attente entre les deux) */
O.copies=(t,b,copieP)=>{const f=b.from-D1,T=b.t,v0=TAU*(N9-1)/N9/(D0-D1-.45),v1=1.9,v2=5.2,H=T-f,
    /* tête de la file : vive à l'arrivée, elle freine au début du tenir, puis accélère jusqu'au bout */
    th=u=>{let a=v0*(Math.min(u,f)-(f+D1-D0));if(u>f){const d=Math.min(u,T)-f,br=Math.min(d,.35);a+=v1*d+(v0-v1)*(br-br*br/.7)+(v2-v1)*d*d*d/(3*H*H)}if(u>T){const d=Math.min(u-T,.8);a+=v2*(d-d*d/1.6)}return a},
    A0=-.28,q=[];for(let j=0;j<N9;j++)q.push({j,a:A0+th(t)-j*TAU/N9,af:A0+th(T+.34)-j*TAU/N9,ne:f+D1-D0+j*TAU/N9/v0});
  /* à la fin du tenir chacune monte se pendre à la place la plus proche : aucun croisement devant lui */
  [...q].sort((x,y)=>cos(x.af)-cos(y.af)).forEach((p,i)=>p.k=i);
  const R=lp(lp(196,158,sm(w(t,f-1,f))),141,sm(w(t,f,T))),op=sm(w(t,T+.05,T+.65));
  return q.map(p=>{const u=w(t,p.ne-.34,p.ne+.12),s=sm(u),P=O.pt(V3+10,HY,p.a,R+70*op,82+44*op-6*sin(t*9+p.j*2)*w(t,f,f+.4)*(1-op)),z=P[2],L=copieP(p.k,t),py=P[1]+z*12*(1-op),x=lp(lp(612,P[0],s),L[0],op),y=lp(lp(322,py,s)-46*sin(Math.PI*s),L[1],op);
    return{j:p.k,x,y,z:lp(s<.95?lp(.35,z,s):z,.2,op),s:lp(lp(.1,.335*O.prof(z),s),.31,op),sx:lp(lp(1,Math.max(.2,Math.abs(sin(p.a))),s),1,op),r:lp(lp(-1.1,.1*cos(p.a)+.05*sin(t*3+p.j),s),sin(t+p.j)*.07,op),v:u,op}}).filter(p=>p.v>0)};
O.copie=(c,p,X,end,burn)=>{if(end>=1)return;const pg=S3.pg,al=(1-end)*Math.min(1,p.v*5),y=p.y-end*70*p.op,bo=sin(X.T*2.4+p.j)*7;
  pli(c,pg[0],p.x,y,p.s,p.sx,p.r,al*(1-burn)*(p.z>0?.96:1),bo);if(burn>0)pli(c,pg[1],p.x,y,p.s,p.sx,p.r,al,bo);const d=w(-p.z,-.3,.85)*(1-p.op);if(d>0)pli(c,sombre(pg[0]),p.x,y,p.s,p.sx,p.r,al*.86*d,bo)};

/* ---- III · la tempête du Grand Blanc : les feuillets sortent de sa gueule, font le tour du Veilleur, et l'étau se resserre ---- */
const NT=132;let E0=1.52,E1=.62;                       /* il crache de E0 à E1 avant le choc ; l'anneau est fermé quand il s'arrête */
O.feuilles=(t,T,M)=>{const L=[],e=t-T,v0=TAU/(E0-E1),ac=(13.8-v0)/(2*E1),tour=u=>{const k=T-E1;let a=v0*(Math.min(u,k)-(T-E0));if(u>k){const d=Math.min(u,T)-k;a+=v0*d+ac*d*d}if(u>T){const d=Math.min(u-T,.9);a+=(v0+2*ac*E1)*(d-d*d/1.8)}return a},th=tour(t),R=lp(168,128,sm(w(t,T-E1-.1,T))),br=e>0?1-Math.pow(1-Math.min(1,e/1.1),2.2):0;
  for(let i=0;i<NT;i++){const n=i/NT,h0=((i*.618)%1),q=HZ(i,3),y=HZ(i,5),ne=T-E0+n*(E0-E1),u=t-ne;if(u<=0)continue;const a=-.42+th-tour(ne)+(q-.5)*.5,s=sm(w(u,0,.3)),z0=sin(a),H=(10+190*h0)*lp(.8,1.16,(1-z0)/2),P=O.pt(V3+6,HY+2,a,(R+y*30)*(1+(1.7+y)*br),H+70*br*(h0+.2)-120*Math.max(0,e-.35)*Math.max(0,e-.35)),z=lp(.25,P[2],s);
    L.push([lp(M[0],P[0],s),lp(M[1],P[1],s)-18*sin(Math.PI*s),z,a*1.7+i,(1.02+.42*q)*O.prof(z)*Math.min(1,.3+u*4)*(1-.35*br),i,e>0?1-w(e,.35,1.1):Math.min(1,u*9)])}
  return L.sort((p,q)=>p[2]-q[2])};
const PF=['#f1f7f0','#d5e8ea','#b5d3de','#9ac4d3'],PM=['#79a5bc','#6693ad','#5d8aa6','#79a5bc'],PD=['#23425f','#2a4d6c','#1d3853','#2f5473'];
/* tenir long (Kevin, 23 déc.) : la garde se prend quand l'anneau se ferme ou que l'aspiration commence, et se garde jusqu'au choc. LT : durée ; av : ce que le sort commence plus tôt ; la règle est celle des tenues de ses rages (P3T.de) */
/* DE : la garde demandée, selon la difficulté ; av : ce que le sort commence plus tôt qu'en jeu, pour que les feuillets ou l'aspiration arrivent sur lui à l'instant où il faut tenir (Kevin, 23 déc.) */
const DE={easy:.9,normal:1.2,hard:1.2},SORTIE=.5,CRACHE=.8,ASPIRE=.3;
O.LT={tempete:{lead:2.05,av:d=>d+SORTIE-1.52},flanc:{lead:1.95,av:d=>d+ASPIRE-1.35}};O.LEAD=null;let L0=null;
const lu=(o,k,f)=>Object.defineProperty(o,k,{get:f,configurable:true,enumerable:true});
O.long=on=>{L0=L0||{...O.LEAD};for(const k in O.LT){const q=O.LT[k];delete P3T.de[k];if(on){lu(P3T.de,k,()=>DE[S.dk]);lu(O.LEAD,k,()=>q.lead+Math.max(0,q.av(DE[S.dk])))}else lu(O.LEAD,k,()=>L0[k])}};
/* appui (proposition du 23 déc., à juger) : la grande taille et le grand feuillet ne frappent plus d'un coup, ils pèsent AP_ s sur le dôme avant de céder. Le contact garde sa place ; b.t devient l'instant où ça cède */
const PESE=.6;O.app=false;let T0_=null;
O.appui=on=>{O.app=on;T0_=T0_||{tete:P2S.taille.tete,suit:P2S.taille.suit,f:O.LEAD.feuillet};P2S.taille.tete=T0_.tete+(on?PESE:0);P2S.taille.suit=T0_.suit+(on?PESE:0);delete P3T.de.feuillet;if(on)P3T.de.feuillet=PESE+P3T.tenue.grace;lu(O.LEAD,'feuillet',()=>T0_.f+(on?PESE:0))};
O.pese=(b,k)=>b.k===k&&(k==='taille'?b.long:b.from!=null)?PESE:0;
O.APP={a:{H:[-92,-194],A:2.64,c:-.07},b:{H:[-94,-180],A:2.77,c:-.11},r:{H:[-74,-206],A:2.36,c:.03},f:{H:[-86,-150],A:2.62,c:-.07}};
/* la lame racle le dôme : contact, puis de petits éclats tout le long de l'appui */
O.racle=(c,t,b,fl)=>{const L=O.pese(b,'taille');if(!L)return;const t0=b.t-L,P=[VX+104,VY-90];SO4.choc(c,t-t0,P);SO4.eclats(c,P[0],P[1],t-t0,{n:8,v:220,s:6,seed:51,a0:-2.4,da:2.2,sol:fl,vie:.6});
  for(let i=1;i<6;i++)SO4.eclats(c,P[0]-2*i,P[1]+3*i,t-t0-i*.1,{n:3+(i>3?2:0),v:150+20*i,s:4+i*.5,seed:51+i,a0:-2.2,da:2.4,sol:fl,vie:.5})};
/* le feuillet épouse le dôme : la même page, pliée sur la courbe, de plus en plus tendue ; la déchirure s'ouvre au milieu */
let FC=null;LB.mem.onLost(()=>{FC=null});
O.drape=(c,x,y,s,r,sy,k,dech,pg)=>{const n=16,kx=pg.width/244,F=u=>u*u*92*k-8*k;c.save();c.translate(x,y);c.rotate(r*(1-k));c.scale(s,s);
  for(let i=0;i<n;i++){const u0=i/n*2-1,u1=(i+1)/n*2-1,X=-122+244*i/n,q=244/n+.8,m=(F(u1)-F(u0))/(244/n);c.save();c.transform(1,m,0,sy,0,F(u0)-m*X);c.drawImage(pg,(X+122)*kx,0,Math.min(pg.width-(X+122)*kx,q*kx),pg.height,X,-94,Math.min(q,122-X),188);c.restore()}
  if(dech>0){const h=80*sy*dech;c.fillStyle='#0a1c3a';c.beginPath();c.moveTo(-5*dech,-94*sy-6*k);c.lineTo(3,-94*sy+h*.55);c.lineTo(-3,-94*sy+h*.8);c.lineTo(2,-94*sy+h*1.6);c.lineTo(5,-94*sy+h*.75);c.lineTo(9*dech,-94*sy-6*k);c.closePath();c.fill();c.strokeStyle='#fdf9e8';c.lineWidth=1.6;c.stroke()}c.restore()};
O.av=b=>b.from!=null&&O.LT[b.k]?O.LT[b.k].av(b.t-b.from):0;
O.asp=(b,t)=>{if(b.from==null)return 0;const d=Math.max(0,Math.min(t,b.t)-b.from);return .55*d*d};   /* l'aspiration force pendant la tenue */
O.tempete=(c,b,t,X,M,leaf)=>{const lg=b.from!=null;E0=lg?b.t-b.from+SORTIE:1.52;E1=lg?E0-CRACHE:.62;const T=b.t,e=t-T;if(t<T-E0||e>1.12)return;const L=O.feuilles(t,T,M),k=w(t,T-E1-.35,T-E1)*(1-w(e,.05,.4)),R=lp(158,122,sm(w(t,T-E1,T)))+(e>0?230*e:0),a=(t-T+9)*(5+0)+(t>T-E1?3.2*Math.pow(Math.min(t,T)-T+E1,2):0),
  dr=d=>{for(const f of L){if((f[2]<0)!==d)continue;c.globalAlpha=f[6];leaf(c,f[0],f[1],f[3],f[4],(f[2]>.3?PF:f[2]>-.25?PM:PD)[f[5]%4],true)}c.globalAlpha=1};
  X.back.push(()=>{O.ombre(c,V3+6,HY,R,.3*k);O.vents(c,V3+6,HY,t,{n:9,R,H:180,a,al:k},true);dr(true)});X.front.push(()=>{dr(false);O.vents(c,V3+6,HY,t,{n:9,R,H:150,a,al:k},false)})};

/* ---- III · le brasier, son contre : la moitié lointaine de la spirale brûle derrière le Veilleur, puis la tornade marche sur la bête ---- */
O.brasier=(c,u,e,T,P,dos,o)=>{const {N,leaf,flame,choc,AMB}=o;if(e>=0){if(dos)return;if(e<.5)for(let i=0;i<4;i++){const a=i*TAU/4+T*3,r=40+e*230;N.flux(c,v=>[P[0]+cos(a+v*1.9)*r*(.5+.5*v),P[1]+sin(a+v*1.9)*r*.7*(.5+.5*v)],v=>15*sin(Math.PI*Math.min(1,.1+.85*v))*(1-e*1.4),w(e,.1,.5),1,T+i,{n:9,vol:3})}choc(c,e,P,1.15,10);return}
  const k=sm(w(u,.46,1)),fire=sm(w(u,.12,.46)),ar=sm(w(u,0,.26)),cx=lp(V3+6,P[0],k),y0=lp(HY+4,P[1]+120,k)-46*sin(Math.PI*k),H=lp(196,230,k),R=v=>lp(lp(300,126,ar),30+88*v,Math.min(1,k*2)),W0=T*8.4,loin=z=>k<.5&&z<0;
  const F=[];for(let i=0;i<78;i++){const v=(i*.618)%1,a=HZ(i,9)*TAU+W0*.92,z=sin(a),p=O.pt(cx,y0,a,R(v)+12*HZ(i,2),H*v+6);F.push([p[0],p[1],z,a,fire>v*.92,i])}F.sort((a,b)=>a[2]-b[2]);
  const fl=()=>{for(const [x,y,z,a,lit,i] of F){if(loin(z)!==!!dos)continue;const s=1.15*O.prof(z*(1-k*.6));c.globalAlpha=ar;leaf(c,x,y,a*1.3,s,lit?(i%3?AMB.b:AMB.d):(z>.3?PF:z>-.25?PM:PD)[i%4],!lit);if(lit&&i%4===0)flame(c,x,y+4,30*O.prof(z*.8),9,T,i,z<0?.8:.95)}c.globalAlpha=1};
  /* trois langues de feu montent en spirale ; chaque demi-tour est peint du bon côté du Veilleur */
  const G=()=>{const Z=[];for(let j=0;j<3;j++){const o1=j*TAU/3,A=v=>v*7.5-W0+o1,X=v=>{const p=O.pt(cx,y0,A(v),R(v),H*v);return[p[0]+16*sin(v*5-T*3)*v,p[1]]},Wd=v=>(5.5+6*v+(11.5+16*v)*Math.min(1,k*3))*(.4+.6*fire)*(.45+.55*Math.min(1,v*4))*(1+.32*sin(A(v))*(1-k));let v0=0;while(v0<fire-.01){let m=Math.floor(A(v0+1e-4)/Math.PI),v1=Math.min(fire,((m+1)*Math.PI+W0-o1)/7.5);if(k>=.5)v1=fire;const z=sin(A((v0+v1)/2));if(loin(z)===!!dos)Z.push([X,Wd,Math.max(0,v0-.012),Math.min(fire,v1+.012),j*.33]);v0=v1+1e-4}}return Z};
  if(!dos){O.ombre(c,cx,HY,126,.26*ar*(1-Math.min(1,k*3)))}
  if(dos)fl();if(fire>.03){const Z=G();if(Z.length)N.fondu(c,Z,T,{v:3.4,n:14,dents:dos?.4:.9,roule:.26,plein:k<.5?1:0,tons:dos?['#5e1a16','#a03a1a','#dc7a2c','#ffc468']:null})}
  if(!dos){if(k>.05)N.masse(c,cx,y0-H*.42,34*Math.min(1,k*2),T*2,{fy:-1.2,al:.95});fl();if(fire>.4)N.braises(c,cx,y0-H*.5,(T*1.5)%.6,{n:14,R:170,seed:3+((T*1.5/.6)|0)%9,vie:.6})}};
return O})();
