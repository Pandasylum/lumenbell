/* ---------- la ronde des douze reflets, en volume, et le vortex de l'ombre (planche docs/planches/c4-orbites.html) ----------
   La file tombe de la rosace derrière lui et descend l'orbite ; l'anneau fermé, il faut tenir : elle accélère jusqu'au bout, puis freine pour frapper. */
const RON=(()=>{const {w,sm,lp,HZ}=ORB,sin=Math.sin,cos=Math.cos,cl=ORB.cl;
/* angle de la ronde : vitesse de la file, accélération pendant le tenir, puis le pas des coups */
const rot=(s,t)=>{const R=P2T.r1,{lent,vite,pas,frein,des}=R.tour,h1=R.h1,h=R.tenue[S.dk],a=h1-h;let r=lent*Math.max(0,Math.min(t,a)-des);
  if(t>a){const d=Math.min(t,h1)-a;r+=lent*d+(vite-lent)*d*d/(2*h)}if(t>h1){const d=Math.min(t-h1,frein);r+=vite*d-(vite-pas)*d*d/(2*frein)+pas*Math.max(0,t-h1-frein)}return s.p0+r};
const vit=t=>{const R=P2T.r1,h=R.tenue[S.dk];return w(t,R.h1-h,R.h1)*(1-w(t,R.h1,R.h1+.5))};
const reflet=(s,j,t,df)=>{const f=j/12*TAU+.26+rot(s,t)+(df||0),r=rondeR(s,t),n=sin(f),k=cos(f);return{x:VX+k*r*1.1*(1+.05*n),y:VY+3+n*r*.34,s:.6*(1+.44*n),f,z:n,flip:k>0}};
/* l'arrivée : ils touchent le fond de l'orbite et la descendent l'un après l'autre, le premier fait le tour, le dernier ferme l'anneau quand il faut tenir */
const dec=()=>{const R=P2T.r1;return R.h1-R.tenue[S.dk]+R.file.apres};
const retard=(s,j)=>{const f=j/12*TAU+.26+rot(s,dec())+Math.PI/2;return((f%TAU)+TAU)%TAU};
const arrive=(s,j,t)=>{const F=P2T.r1.file,fin=dec(),D=retard(s,j);let n=0;for(let i=0;i<12;i++)if(retard(s,i)>D)n++;const t0=fin-F.des+n*F.pas,u=sm(w(t,t0,t0+F.chute)),v=w(t,t0+F.pose,fin+.08);return Object.assign(reflet(s,j,t,-D*(1-v*(1.55-.55*v))),{u,t0})};
/* ---- le reflet en volume : seize dessins de lui, un tous les 22 degrés ; il regarde toujours le Veilleur, donc de face au fond de la ronde, de profil sur les côtés, de dos devant.
   De face et de trois quarts : les poses du demi-tour (LB.watcherTour) ; de dos : LB.drawWatcher({dos}), dont le corps et le sceptre tournent séparément. Cuits une fois. ---- */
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
/* une vue par appel (vrai tant qu'il en manque) : cuites dans les moments calmes, avant la rage ; rendues quand la ronde est tombée */
/* CAD : la largeur utile de chaque vue (de, à), pour ne garder que le dessin */
const K=1.15,CAD=[[38,178],[28,192],[22,186],[32,164],[55,144],[35,167],[13,177],[8,172],[21,161],[50,138],[54,153],[53,177],[55,200],[58,200],[62,200],[68,200]],HAUT=[14,212],VU=[],
  serre=(i,f)=>{const [a,b]=CAD[i],e=document.createElement('canvas');e.width=Math.ceil((b-a)*K);e.height=Math.ceil((HAUT[1]-HAUT[0])*K);const x=e.getContext('2d');x.scale(K,K);x.translate(-a,-HAUT[0]);f(x);return{im:e,x:a-RF.ox,y:HAUT[0]-RF.oy,w:e.width/K,h:e.height/K}},
  vue1=i=>{const h=i*360/NV,p=x=>h<=180?face(x,h,i):dosV(x,(h-270)/90,K);VU[i]={e:serre(i,x=>{p(x);teinte(x)}),n:h<=202||h>337?serre(i,x=>{p(x);teinte(x,1)}):null}};
const prepare=()=>{let i=0;while(i<NV&&VU[i])i++;if(i>=NV)return false;vue1(i);if(i===NV-1)oublie();return true};
const oublie=()=>{for(const e of [DOS,COR])LB.mem.zero(e);DOS=COR=null},vide=()=>{for(const v of VU)if(v){LB.mem.zero(v.e.im);v.n&&LB.mem.zero(v.n.im)}VU.length=0;oublie()};
LB.mem.set('p2-ronde',{uses:['p2'],free:vide});
/* le dessin le plus proche du cap h (radians, sens de l'écran) */
const vue=h=>{const i=Math.round(((h/TAU*NV)%NV+NV)%NV)%NV;if(!VU[i])vue1(i);return VU[i]};
const pose=(c,v,x,y,s,al,rot)=>{const g=c.globalAlpha,D=()=>c.drawImage(v.im,v.x,v.y,v.w,v.h);c.save();c.translate(x,y);if(rot)c.rotate(rot);c.save();c.scale(s,-s*.42);c.globalAlpha=g*al*.16;D();c.restore();c.scale(s,s);c.globalAlpha=g*al;D();c.restore()};
const poser=(c,q)=>{const v=q.vit||0,rot=q.rot-(q.z>0?1:-1)*.12*v*Math.abs(q.z);
  if(q.net){SO4.poseReflet(c,q.e,q.x,q.y,q.s,q.flip,q.a,q.rot);return}   /* celui qui frappe : le dessin du jeu */
  const V=vue(q.f+PIV),al=q.a*lp(.82,1.12,(q.z+1)/2),n=V.n?w(-q.z,-.2,.7):0;pose(c,V.e,q.x,q.y,q.s,al,rot);if(n>0)pose(c,V.n,q.x,q.y,q.s,al*n,rot)};
/* l'ombre de la Sentinelle : le vortex du C3 à l'identique (taille d'absorption, lambeaux visibles dans la boule, éclatement en lambeaux) ; seule la matière change */
const NB=26;const boule=(c,t,o)=>{const {t0,tp,tr,C}=o,RB=27,tt=Math.min(t,tr),k=sm(w(tt,lp(t0,tp,.2),tp)),plein=tt>=tp,X=C[0]+(plein&&t<tr?sin(tt*70)*1.6:0),Y=C[1]+(plein&&t<tr?cos(tt*83)*1.1:0),r=RB*Math.pow(k,.55)*(1-.1*sm(w(tt,tp,tp+.08))),S=[C[0]-6,VY-4],d=t-tr;if(d>1.3)return;
  const P=i=>{const R=HZ(i,11),R2=HZ(i,12),s=sm(w(tt,lp(t0,tp,.02+.5*i/NB),lp(t0,tp,.46+.5*i/NB))),e=s*.55+s*s*.45,dx=S[0]+(R-.5)*34-X,dy=S[1]+(R2-.5)*10-Y,D=Math.hypot(dx,dy),q=lp(D,RB*.5,Math.pow(e,.62)),a=Math.atan2(dy,dx)-1.25*TAU*Math.pow(e,1.6),A=i*2.39996+(tt-tp)*3.4*(plein?.2:1),rr=RB*.86*Math.sqrt((i+.5)/NB),z=sm(w(s,.72,1));return[lp(X+cos(a)*q,X+cos(A)*rr,z),lp(Y+sin(a)*q*.86,Y+sin(A)*rr*.8,z),A+1.6,(.2+.13*R)*(1+.35*sin(Math.PI*s)),w(s,.01,.1)]};
  const {noyau,noyauDessus}=G4.VX4;if(d<0){if(r>1)noyau(c,'ombre',X,Y,r,{seed:7,time:tt,gy:VY+8});for(let i=0;i<NB;i++){const p=P(i);if(p[4]>0){c.globalAlpha=p[4];SO4.lambeau(c,p[0],p[1],p[2],p[3])}}c.globalAlpha=1;if(r>1)noyauDessus(c,'ombre',X,Y,r,plein?.45+.55*w(tt,tp,tp+.4):0,7);return}
  for(let i=0;i<NB;i++){const p=P(i),R=HZ(i,13),a=Math.atan2(p[1]-VY+80,p[0]-VX-18)+(HZ(i,14)-.5)*1.4,v=260+R*300,al=1-w(d,.45,.9);if(al<=0)break;c.globalAlpha=al;SO4.lambeau(c,p[0]+cos(a)*v*d,p[1]+sin(a)*v*d*.8+380*d*d,p[2]+d*9*(R-.5),p[3])}c.globalAlpha=1;
  if(d<.6){const T=G4.VX4.NOY.t.ombre;for(let i=0;i<16;i++){const a=-.45+(HZ(i,15)-.5)*2.2,v=320*(.4+HZ(i,16)),x=C[0]+cos(a)*v*d,y=C[1]+sin(a)*v*d+420*d*d,z=(3+HZ(i,17)*6)*(1-d/.6),q=HZ(i,18)*6+d*9;c.fillStyle=T[i%3===2?3:i%3];c.beginPath();c.moveTo(x+cos(q)*z,y+sin(q)*z);c.lineTo(x+cos(q+2.2)*z,y+sin(q+2.2)*z);c.lineTo(x+cos(q+4)*z*.7,y+sin(q+4)*z*.7);c.fill()}}};
return{rot,vit,reflet,arrive,poser,boule,prepare,vide}})();
