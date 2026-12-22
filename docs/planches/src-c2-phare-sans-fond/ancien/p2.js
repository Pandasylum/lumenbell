/* ---- mémoire : ressorts, pendules, pieds, étoffe ---- */
const Z={};let last=null,DT=0;
/* ressort : pulsation w, amortissement z ; rend la valeur, garde la vitesse */
const res=(n,to,w,z,v0)=>{let q=Z[n];if(!q)q=Z[n]={x:v0==null?to:v0,v:0};let t=DT;while(t>1e-5){const h=min(t,1/120);q.v+=((to-q.x)*w*w-2*z*w*q.v)*h;q.x+=q.v*h;t-=h}return q.x};
const suit=(n,to,k)=>{let q=Z[n];if(!q)q=Z[n]={x:to};q.x+=(to-q.x)*(1-Math.exp(-DT*k));return q.x};
const oubli=()=>{for(const k in Z)delete Z[k]};
/* bras ou jambe à deux os ; côté du coude s */
const ik=(ax,ay,bx,by,l1,l2,s)=>{const dx=bx-ax,dy=by-ay,d=max(abs(l1-l2)+3,min(l1+l2-.3,hyp(dx,dy))),a=at2(dy,dx),k=Math.acos(max(-1,min(1,(l1*l1+d*d-l2*l2)/(2*l1*d)))),a1=a+s*k,ex=ax+cos(a1)*l1,ey=ay+sin(a1)*l1,hx=ax+cos(a)*d,hy=ay+sin(a)*d;return{a1,ex,ey,hx,hy,a2:at2(hy-ey,hx-ex)}};
/* crans du mécanisme (mêmes instants que le jeu, boucle de 4,8 s) */
const ei=k=>k*k,meca=(t,pas)=>{const u=((t%4.8)+4.8)%4.8;let v=pas[pas.length-1][1];for(const[h,w]of pas){if(u<h)break;const k=(u-h)/.14;if(k<1){v=v+(w-v)*ei(k);break}const r=u-h-.14,d=w-v;v=w+(r<.3?sin(r*42)*d*.14*(1-r/.3):0)}return v};
const claque=(t,l)=>{const u=((t%4.8)+4.8)%4.8;for(const h of l){const d=u-h-.14;if(d>=0&&d<.35)return 1-d/.35}return 0};
const MECA={tr:[[.5,-.05],[1.9,.015],[3.1,.05],[4.3,0]],bras:[[1.2,.035],[1.6,.07],[2.0,.105],[2.9,0]],br:[[1.2,-1.5],[1.6,-3],[2.0,-4.5],[2.9,1.5],[3.5,0]],ancre:[[2.9,.025],[3.8,0]],coeur:[.5,1.9,2.9,3.1,4.3]};
const CR=[.5,1.2,1.6,2,2.9,3.1,3.8,4.3];
/* ---- repères du corps ---- */
const G0=[100,-312],R0=[127,-68],PHI=at2(282,-120),SN=[96,-238],SF=[-76,-250],L1=62.6,L2=112,FL1=79,FL2=89,FHN=[-175,-123],FHR=[-150,-218],AH=2.13;
const HIP=[[-44,-116],[46,-114]],PIED=[[-50,-6],[52,6]],JL=[48,50];
const CROWN={ok:false,x:0,y:0};
/* chaîne : suite de points, maillons à plat puis de chant */
function chaine(c,f,n,s){let q=f(0);for(let i=1;i<=n;i++){const r=f(i/n);c.save();c.translate((q[0]+r[0])/2,(q[1]+r[1])/2);c.rotate(at2(r[1]-q[1],r[0]-q[0]));c.scale(s,s);put(c,i%2?'m0':'m1');c.restore();q=r}}
const bz=(p,u)=>{const v=1-u;return[0,1].map(k=>v*v*v*p[0][k]+3*v*v*u*p[1][k]+3*v*u*u*p[2][k]+u*u*u*p[3][k])};
/* ombres douces : un seul sprite */
PIECES.omb=[[-64,-64,128,128],c=>{const g=c.createRadialGradient(0,0,0,0,0,64);g.addColorStop(0,'rgba(1,4,9,1)');g.addColorStop(.5,'rgba(1,4,9,.75)');g.addColorStop(1,'rgba(1,4,9,0)');c.fillStyle=g;c.fillRect(-64,-64,128,128)}];
const lueurP=rgb=>[[-64,-64,128,128],c=>{const g=c.createRadialGradient(0,0,0,0,0,64);g.addColorStop(0,`rgba(${rgb},1)`);g.addColorStop(.35,`rgba(${rgb},.4)`);g.addColorStop(1,`rgba(${rgb},0)`);c.fillStyle=g;c.fillRect(-64,-64,128,128)}];
PIECES.lT=lueurP('96,226,255');PIECES.lA=lueurP('255,190,110');
const tache=(c,key,x,y,rx,ry,a)=>{if(a<=0)return;const s=bake(key,PIECES[key][0],PIECES[key][1],null,1),o=c.globalAlpha;c.globalAlpha=o*min(1,a);c.drawImage(s.e,x-rx,y-ry,2*rx,2*ry);c.globalAlpha=o};
const lueur=(c,key,x,y,r,a)=>{const o=c.globalCompositeOperation;c.globalCompositeOperation='screen';tache(c,key,x,y,r,r,a);c.globalCompositeOperation=o};
/* ---- étoffe du lambeau de cape : deux pans de verlet, bleu et galon du Veilleur ---- */
const CN=7;
function etoffe(c,key,A,L,w0,w1,wind,front){let q=Z[key];if(!q||q.t0==null){q=Z[key]={p:[],t0:0};for(let i=0;i<CN;i++){const x=A[0]+i*1.2,y=A[1]+i*L;q.p.push([x,y,x,y])}}
  const p=q.p,dx=A[0]-p[0][0],dy=A[1]-p[0][1],kp=abs(dx)>70?1:.55;for(const v of p){v[0]+=dx*kp;v[2]+=dx*kp;v[1]+=dy*kp;v[3]+=dy*kp}
  let t=min(.05,DT);while(t>1e-4){const h=min(t,1/60),k=h*h;for(let i=1;i<CN;i++){const v=p[i],vx=(v[0]-v[2])*.945,vy=(v[1]-v[3])*.945;v[2]=v[0];v[3]=v[1];v[0]+=vx+(wind+sin(T_*1.7-i*.8+w0)*46*(i/CN))*k*2.2;v[1]+=vy+900*k}
    if(S.cp&&S.cp.cape)for(let i=1;i<CN;i++){const v=p[i],s=22+i*2.2;if(v[1]>s){v[1]=s;v[3]=s;v[2]=v[0]-(v[0]-v[2])*.35}}
    for(let n=0;n<4;n++){p[0][0]=A[0];p[0][1]=A[1];for(let i=1;i<CN;i++){const a=p[i-1],b=p[i],ex=b[0]-a[0],ey=b[1]-a[1],d=hyp(ex,ey)||1,m=(d-L)/d*(i===1?1:.5);if(i>1){a[0]+=ex*m;a[1]+=ey*m}b[0]-=ex*m;b[1]-=ey*m}}t-=h}
  const E=[[],[]];for(let i=0;i<CN;i++){const a=p[max(0,i-1)],b=p[min(CN-1,i+1)],ex=b[0]-a[0],ey=b[1]-a[1],d=hyp(ex,ey)||1,w=w0+(w1-w0)*i/(CN-1)+sin(T_*2.3-i*1.1+w0)*1.6*i/CN;E[0].push([p[i][0]-ey/d*w*-1,p[i][1]+ex/d*w*-1]);E[1].push([p[i][0]+ey/d*w*-1,p[i][1]-ex/d*w*-1])}
  const z=CN-1,l=E[0],r=E[1],crb=(P_,m)=>{m?c.moveTo(P_[0][0],P_[0][1]):c.lineTo(P_[0][0],P_[0][1]);for(let i=1;i<P_.length-1;i++)c.quadraticCurveTo(P_[i][0],P_[i][1],(P_[i][0]+P_[i+1][0])/2,(P_[i][1]+P_[i+1][1])/2);c.lineTo(P_[P_.length-1][0],P_[P_.length-1][1])};
  const mx=(a,b,k)=>[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k],ux=(p[z][0]-p[z-1][0])/L,uy=(p[z][1]-p[z-1][1])/L,bas=[[0,0],[.18,-13],[.34,5],[.52,-9],[.7,9],[.86,-6],[1,-1]].map(([k,h])=>{const m=mx(l[z],r[z],k);return[m[0]+ux*h,m[1]+uy*h]});
  c.beginPath();crb(l,1);bas.forEach(q=>c.lineTo(q[0],q[1]));crb(r.slice().reverse(),0);c.closePath();c.fillStyle=front?'#212a68':'#12163c';c.fill();
  c.save();c.clip();const pli=(k,col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();crb(l.map((a,i)=>mx(a,r[i],k)),1);c.stroke()};
  if(front){pli(.1,'rgba(112,130,214,.5)',5);pli(.42,'rgba(5,6,28,.6)',5);pli(.54,'rgba(104,124,216,.5)',2.4);pli(.86,'rgba(5,6,28,.6)',7)}else{pli(.3,'rgba(92,110,196,.35)',4);pli(.75,'rgba(3,4,20,.6)',7)}
  /* galon de laiton, en partie arraché */
  c.strokeStyle='rgba(214,172,96,.9)';c.lineWidth=2;c.beginPath();bas.slice(0,5).forEach((q,i)=>i?c.lineTo(q[0]-ux*4,q[1]-uy*4):c.moveTo(q[0]-ux*4,q[1]-uy*4));c.stroke();c.restore();
  c.strokeStyle='rgba(168,184,255,.7)';c.lineWidth=1.1;c.beginPath();crb(l,1);c.stroke()}
/* algue qui pend : ruban souple */
function algue(c,x,y,l,a,s){c.lineCap='round';for(const[col,w]of[['#2c4a3c',3.6],['#5f8a68',1.2]]){c.strokeStyle=col;c.lineWidth=w*s;c.beginPath();c.moveTo(x,y);c.bezierCurveTo(x+sin(a)*l*.2,y+l*.35,x+sin(a*1.6)*l*.5,y+l*.65,x+sin(a*2.2)*l*.6,y+l);c.stroke()}}
/* ---- pieds : plantés au sol pendant que le corps se déplace, ils font de vrais pas ---- */
function pieds(X,legs){const F=Z.F||(Z.F={x:X,p:[X+PIED[0][0],X+PIED[1][0]],s:[null,null],calme:0}),vx=DT>0?(X-F.x)/DT:0;if(abs(X-F.x)>160)F.p=[X+PIED[0][0],X+PIED[1][0]];F.x=X;
  if(legs){F.p=[X+PIED[0][0],X+PIED[1][0]];F.s=[null,null];return legs.map(l=>({dx:l.dx,dy:l.dy,r:l.r||0,tr:0}))}
  const out=[0,1].map(i=>{const but=X+PIED[i][0];let e=F.p[i]-but,ly=0,rr=0,tr=0;const s=F.s[i];
    if(s){s.t+=DT/s.d;const u=min(1,s.t),k=sm(u);F.p[i]=s.a+(but+s.av*(1-u)-s.a)*k;ly=sin(PI*u)*s.h;rr=sin(PI*u*2)*.14*s.sg;if(u>=1){F.s[i]=null;F.pose=F.pose||0;F.choc=1}}
    else{const au=F.s[1-i];if(abs(e)>30&&(!au||au.t>.55)&&(abs(e)>=abs(F.p[1-i]-(X+PIED[1-i][0]))-1||au))F.s[i]={t:0,d:abs(vx)>200?.17:.26,a:F.p[i],av:abs(vx)>200?max(-22,min(22,vx*.03)):0,h:abs(vx)>200?20:12,sg:e>0?-1:1};
      else if(abs(e)>4&&!au&&abs(vx)<30&&(F.calme+=DT)>.16){F.calme=0;F.s[i]={t:0,d:.24,a:F.p[i],av:0,h:8,sg:e>0?-1:1}}
      const M=78;if(e>M){F.p[i]=but+M;tr=1}else if(e<-M){F.p[i]=but-M;tr=1}}
    return{dx:F.p[i]-but,dy:ly,r:rr,tr}});return out}
let T_=0;
/* cinématiques : S.cp = pose demandée ; note = place exacte d'une pièce, pour qu'elle tombe de là où elle était */
const note=(c,id)=>{const k=S.cp;if(!k||!k.M0)return;const m=k.M0.multiply(c.getTransform());k.N[id]={x:m.e,y:m.f,r:at2(m.b,m.a),s:hyp(m.a,m.b),m}};
/* main ouverte : paume, trois doigts à deux phalanges, pouce ; f = 0 ouverte, 1 fermée */
function mainN(c,h,a,f,bal){c.save();c.translate(h[0],h[1]);c.rotate(a);
  const doigt=(x,y,a1,a2,s)=>{c.save();c.translate(x,y);c.rotate(a1);c.scale(s,s);c.save();c.translate(0,17);c.rotate(a2);put(c,'ph2');c.restore();put(c,'ph1');c.restore()};
  doigt(-20,-2,.75-f*.5,-.5-f*.7,.92);
  put2(c,'paumeN',a);
  [[-15,8],[0,11],[15,8]].forEach(([x,y],i)=>doigt(x,y,(i-1)*-.16*(1-f)+.12+f*.5+bal*(1+i*.25),.28+f*1.35+bal*.8,1));c.restore()}
/* le corps entier ; st = état donné par le jeu */
function corps(c,st,q){
  const {bb,X,ps,sp,F,hx}=q;
  /* repère du buste : tourne autour des hanches */
  const px=hx,py=-124+bb,ca=cos(sp),sa=sin(sp),B=p=>{const x=p[0]-0,y=p[1]+124;return[px+x*ca-y*sa,py+x*sa+y*ca]},dansB=f=>{c.save();c.translate(px,py);c.rotate(sp);c.translate(0,124);f();c.restore()};
  const cp=cos(ps),shN=B([SN[0]*cp+30*sin(-ps),SN[1]+6*sin(ps)]),shF=B([SF[0]*cp-34*sin(ps),SF[1]-4*sin(ps)]);
  q.B=B;
  /* ancre au dos */
  const dos=a=>{c.save();c.translate(px,py);c.rotate(sp+(st.ancre||0));c.translate(-22*sin(ps),124);c.translate(G0[0],G0[1]);c.rotate(PHI);note(c,'ancre');put2(c,'ancre',PHI);c.restore()};
  if(st.dos)dos();
  /* jambes */
  const jambe=i=>{const f=F[i],H=[hx*.9+HIP[i][0]+4*sin(ps)*(i?1:-1),HIP[i][1]+bb],fx=PIED[i][0]+f.dx,fy=PIED[i][1]-f.dy,an=[fx+(f.dy>0?4:0),fy-20],K=ik(H[0],H[1],an[0],an[1],JL[0],JL[1],i?-1:1),n=i?'N':'L',s=i?1.1:.98;
    /* le genou : hauteur gardée si la jambe s'étire */
    const kx=K.ex,ky=K.ey,ex=hyp(an[0]-H[0],an[1]-H[1])/(JL[0]+JL[1]);
    c.save();c.translate(H[0],H[1]);c.rotate(at2(ky-H[1],kx-H[0])-PI/2);c.scale(s,max(1,ex));put(c,'cuisse'+n);c.restore();
    c.save();c.translate(fx,fy);c.rotate(f.r);c.scale(s,s);put(c,'pied'+n);c.restore();
    c.save();c.translate(an[0],an[1]+8);c.rotate((at2(an[1]-ky,an[0]-kx)-PI/2)*(.8-.3*cl(f.dy/20)));c.scale(s,s*max(1,ex*.98));put(c,'tibia'+n);c.restore()};
  /* les jambes sortent de l'ouverture de la cloche du corps : le creux d'abord, les jambes, l'ombre du bord, puis la cloche devant */
  const creux=key=>{c.save();c.translate(hx*.94,bb-118);c.rotate(sp*.47+q.til*.94);c.translate(0,118);put(c,key);c.restore()};
  creux('jupeD');c.save();c.translate(hx*.9,bb);put(c,'moyeu');c.restore();
  jambe(0);
  /* bras lointain : manche, avant-bras, harpon */
  let hF;{const la=q.larm,rb=st.bras||0;let t=[FHN[0]+(FHR[0]-FHN[0])*la,FHN[1]+(FHR[1]-FHN[1])*la];{const dx=t[0]+70,dy=t[1]+250,co=cos(rb),si=sin(rb);t=[-70+dx*co-dy*si+(st.fh?st.fh[0]:0),-250+dx*si+dy*co+(st.fh?st.fh[1]:0)]}t=B(t);if(la>0){const g=[FHR[0],FHR[1]+bb];t[0]+=(g[0]-t[0])*la;t[1]+=(g[1]-t[1])*la}
    if(q.cp.hF){const g=q.cp.hF,w=q.cp.wF==null?1:q.cp.wF;t[0]+=(g[0]-t[0])*w;t[1]+=(g[1]-t[1])*w}
    const K=ik(shF[0],shF[1],t[0],t[1],FL1,FL2,1);hF=[K.hx,K.hy];q.hF=hF;
    if(!st.om.armUp){c.save();c.translate(shF[0],shF[1]);c.rotate(K.a1-PI/2);note(c,'armUp');put2(c,'hautL',K.a1-PI/2);c.restore()}
    if(!st.om.armLow){c.save();c.translate(K.ex,K.ey);c.rotate(K.a2-PI/2);note(c,'armLow');put2(c,'basL',K.a2-PI/2);c.restore()}
    /* harpon : tenu, ou lancé ; il passe de l'un à l'autre en continu */
    if(!st.om.harp){const rb2=q.hang,h0=[hF[0]+cos(rb2)*138,hF[1]+sin(rb2)*138];let tip=h0,an=rb2,s=1,vol_=0;
      if(st.thrown){/* la pointe part de celle du harpon tenu et rattrape celle du jeu à l'arrivée : aucun saut */const t=st.thrown.tip,ty=t.y+q.bbh,d=hyp(t.x-hF[0],ty-hF[1]),u=cl(d/(700-HX-190+(st.X-700))),b=1-sm(d/90);an=st.thrown.a+ad(rb2,st.thrown.a)*b;s=1-.28*sm(u*1.3);tip=[t.x+(h0[0]-hF[0])*(1-u),ty+(h0[1]-hF[1])*(1-u)];vol_=d<2?0:1}
      const o=[tip[0]-cos(an)*150*s,tip[1]-sin(an)*150*s];q.harp={o,an,s,vol:vol_};
      if(!st.om.armLow){c.save();c.translate(hF[0],hF[1]);c.rotate(rb2);put2(c,'paumeL',rb2);c.restore()}
      const rg=[o[0]-cos(an)*108*s,o[1]-sin(an)*108*s];q.rg=rg;
      if(vol_>=.02){const h=hF,g=rg,mou=(st.G||{}).mou||0,n=max(4,Math.round(hyp(g[0]-h[0],g[1]-h[1])/11)),sag=st.chainOn?6:14+22*mou;
        chaine(c,u=>bz([h,[h[0]+(g[0]-h[0])*.33,h[1]+(g[1]-h[1])*.33+sag+sin(T_*30)*(mou?0:1.6)],[h[0]+(g[0]-h[0])*.66,h[1]+(g[1]-h[1])*.66+sag*1.2],g],u),n,.74)}
      c.save();c.translate(o[0],o[1]);c.rotate(an);c.scale(s,s);note(c,'harp');put2(c,'harpon',an);c.restore();
      if(!st.om.armLow){c.save();c.translate(hF[0],hF[1]);c.rotate(rb2);put2(c,'poingL',rb2);c.restore()}
      if(vol_<.02)chaine(c,u=>bz([rg,[rg[0]+12,rg[1]+46],[hF[0]+34,hF[1]+52+4*q.pend],[hF[0]+4,hF[1]+10]],u),11,.72)}
    else if(!st.om.armLow){c.save();c.translate(hF[0],hF[1]);c.rotate(q.hang);put2(c,'poingL',q.hang);c.restore()}
    }
  if(!st.om.ep0){const p=B([-104*cp-20*sin(ps),-250]);c.save();c.translate(p[0],p[1]);c.rotate(-.44+sp+q.eL);note(c,'ep0');put(c,'epL');c.restore()}
  jambe(1);
  /* bassin, jupe et taille : les deux cloches tournent en sens contraire, cran par cran */
  creux('jupeO');
  const tier=(key,Bx,k,th,det)=>{c.save();c.translate(hx*k,bb);c.translate(0,-118);c.rotate(sp*k*.5+q.til*k);c.translate(0,118);put(c,key);det(th);c.restore()};
  tier('jupe',SK,.94,q.th1,th=>{for(let i=0;i<14;i++){const a=th+i/14*TAU;pose(c,SK,a,.905,()=>put(c,'rv'));if(i%5===0)pose(c,SK,a+.2,.86,()=>put(c,i%2?'cv':'cr'))}});
  tier('taille',WA,1,q.th2,th=>{for(let i=0;i<13;i++){const a=th+i/13*TAU;pose(c,WA,a,.895,()=>put(c,'rv'));if(i%5===1)pose(c,WA,a+.2,.85,()=>put(c,i%2?'cr':'cv'));if(i===4)pose(c,WA,a,.72,()=>put(c,'fuite'))}});
  dansB(()=>{
    c.save();c.translate(-5*sin(ps),0);put(c,'barre');put(c,'buste');
    for(let i=0;i<14;i++){const a=i/14*TAU-ps;pose(c,CH,a,.945,()=>put(c,'rv'))}
    for(const[a,v,k]of[[-.95,.5,'cv'],[-.75,.34,'cr'],[.62,.5,'cv'],[.86,.42,'cr'],[-1.15,.72,'cr']])pose(c,CH,a-ps,v,()=>put(c,k));
    /* fuites de lueur : les jointures laissent passer la lumière volée, plus nombreuses à chaque rage */
    for(const[a,v,n]of[[-.86,.62,0],[.66,.6,0],[.98,.72,1],[-1.12,.44,1],[.3,.84,2],[-.42,.86,2]]){const al=cl(q.rage-n+1);if(al>0){const o=c.globalAlpha;c.globalAlpha=o*al;pose(c,CH,a-ps,v,()=>put(c,'fuite'));c.globalAlpha=o}}
    /* le cœur : tôle éventrée, roue d'échappement devant la lueur, barreaux tordus */
    {const a=-.12-ps*.85,k=cos(a);c.save();c.translate(CH.R*.9*sin(a),-192);c.scale(k,1);put(c,'trou');
      c.save();c.clip(P(HOLE));c.translate(-2-ps*9,2);c.save();c.rotate(q.roue);put(c,'roue');c.restore();c.translate(24,-26);c.rotate(-q.roue*1.6);c.scale(.6,.6);put(c,'roue');c.restore();
      c.translate(ps*4,0);put(c,'barreaux');c.restore()}
    /* bandoulière de l'ancre */
    if(!q.cp.sangle){const s=-14*sin(ps),l=q.band;chaine(c,u=>bz([[80+s,-262],[58+s,-190+l],[-6+s,-142+l],[-84+s*.6,-168]],u),14,1.12)}
    c.restore()});
  /* lanterne éteinte à la ceinture : pendule */
  if(!st.om.lant){const p=[hx+46-20*sin(ps),-124+bb];c.save();c.translate(p[0],p[1]);c.rotate(q.pend*.9);chaine(c,u=>[0,u*22],3,.62);c.translate(0,46);put(c,'lant');c.restore()}
  /* la tête : la cloche du Phare, penchée ; la lampe et le battant dessous */
  {const n=B([-34-10*sin(ps),-256]);c.save();c.translate(n[0],n[1]);c.rotate(sp*.6+st.hr+q.tete);q.head=n;/* ANP.vieux : la lampe validée le 21 déc., pour comparer dans la planche */const LN=ANP.vieux?'0':'';
    put(c,'teteA'+LN);c.save();c.rotate(-.3);for(let i=0;i<14;i++){const a=i/14*TAU+q.regard;pose(c,HD,a,.53,()=>put(c,'g'+i%7))}for(let i=0;i<10;i++)pose(c,HD,i/10*TAU+q.regard+.2,.9,()=>put(c,'rv'));c.restore();
    /* la lampe dépasse de l'ombre de la lèvre */
    c.save();c.globalAlpha*=(.72+.28*st.lit)*(q.cp.lampe==null?1:q.cp.lampe);put(c,'lampe'+LN);c.restore();
    if(LN&&q.cp.lampe<1){c.save();c.globalAlpha*=.9*(1-q.cp.lampe);c.rotate(-.3);const g=c.createLinearGradient(-50,0,50,0);g.addColorStop(0,'#120912');g.addColorStop(1,'#3a2028');c.fillStyle=g;c.beginPath();c.ellipse(0,4,57,16.6,0,0,TAU);c.fill();c.restore()}
    c.save();c.rotate(-.3);c.translate(-4,2);c.rotate(q.batt);put(c,'battant'+LN);c.restore();put(c,'levre');c.restore()}
  if(!st.om.cape){let p=B([-120*cp-20*sin(ps),-236]);if(q.cp.cape)p=q.cp.cape;else if(S.cp)S.cp.N.cape={x:p[0],y:p[1]};etoffe(c,'e1',[p[0]+14,p[1]+2],14,8,12,-26-q.vx*.35,false);etoffe(c,'e0',[p[0],p[1]],17,11,17,-14-q.vx*.35,true);c.save();c.translate(p[0]+2,p[1]+1);put(c,'fibule');c.restore()}
  {const p=B([-46,-150]);algue(c,p[0]-34,p[1]+22,34,q.pend*.8-.1,1);algue(c,p[0]+120,p[1]+28,26,q.pend*.9,.8)}
}
/* bras proche, ancre en main, cloche d'épaule */
function brasN(c,st,q){const {sp,ps,B}=q,cp=cos(ps),S=B([SN[0]*cp+30*sin(-ps),SN[1]+6*sin(ps)]);
  let H,phi=null;
  if(st.tient){H=[st.T.h[0],st.T.h[1]+st.bb0];phi=st.T.phi;const g=B(G0),u=st.T.u;H[0]+=(g[0]-G0[0])*u;H[1]+=(g[1]-G0[1]-st.bb0)*u}
  else if(st.T.poing){H=[st.T.h[0],st.T.h[1]+st.bb0]}
  else{const e=st.T.e,r=[R0[0]+q.balH[0]+34*(st.rug||0),R0[1]+q.balH[1]-84*(st.rug||0)];H=B([r[0]+(G0[0]-r[0])*e,r[1]+(G0[1]-r[1])*e])}
  if(q.cp.hN){const g=q.cp.hN,w=q.cp.wN==null?1:q.cp.wN;H=[H[0]+(g[0]-H[0])*w,H[1]+(g[1]-H[1])*w]}
  const K=ik(S[0],S[1],H[0],H[1],L1,L2,-1),r1=K.a1-PI/2,r2=K.a2-PI/2;H=[K.hx,K.hy];q.H=H;
  c.save();c.translate(S[0],S[1]);c.rotate(r1);put2(c,'hautN',r1);c.restore();
  c.save();c.translate(K.ex,K.ey);c.rotate(r2);put2(c,'basN',r2);c.restore();
  const w=[K.ex+cos(K.a2)*88,K.ey+sin(K.a2)*88];
  if(st.tient){const g=[K.ex+cos(K.a2)*(L2),K.ey+sin(K.a2)*(L2)];
    c.save();c.translate(g[0],g[1]);c.rotate(r2);put2(c,'paumeN',r2);c.restore();
    c.save();c.translate(g[0],g[1]);c.rotate(phi);put2(c,'ancre',phi);put2(c,'poingN',phi);c.restore();
    q.crown=[g[0]+cos(phi)*306,g[1]+sin(phi)*306]}
  else if(!st.om.fist){c.save();mainN(c,[w[0]+cos(K.a2)*16,w[1]+sin(K.a2)*16],r2,q.poing,q.pend*.5);c.restore()}
  /* l'anneau de chaîne au poignet (le nom effacé) */
  {const s=q.pend,a=[w[0]+sin(K.a2)*-30*-1,w[1]];chaine(c,u=>{const x=w[0]+(u-.5)*2*34*cos(r2),y=w[1]+(u-.5)*2*34*sin(r2)+sin(PI*u)*9;return[x,y]},8,.86);const e=[w[0]+34*cos(r2),w[1]+34*sin(r2)];chaine(c,u=>[e[0]+sin(s*1.4)*u*34,e[1]+u*34*cos(s)],5,.7)}
  if(!st.om.ep1){const p=B([100*cp-10*sin(ps),-246]);c.save();c.translate(p[0],p[1]);c.rotate(.34+sp*.7+q.eN);c.scale(1.2,1.2);note(c,'ep1');put(c,'epN');c.restore()}}
function mem0(){LB.mem.use('ancien2')}
LB.mem.set('ancien2',{uses:['p2','menu'],free:()=>{for(const s of SPR.m.values())if(s.e)LB.mem.zero(s.e);SPR.m.clear()}});
/* ---- une image ---- */
function draw(st){mem0();const c=ctx,ga=c.globalAlpha;T_=st.rt;
  if(!SPR.m.size){const m=c.getTransform();SPR.k=max(1.25,min(2,hyp(m.a,m.b)))}
  if(last==null||st.rt<last||st.rt-last>.4){if(last!=null)oubli();DT=0;last=st.rt}DT=clamp(st.rt-last,0,.1);last=st.rt;
  const cine=!!S.cine,om=st.omit||{},rt=st.rt;st.om=om;HOT=0;
  if(st.hot){c.filter='none';HOT=st.hot}
  /* le mécanisme : crans du jeu (tête, bras, buste, ancre, cœur) */
  const w=suit('rm',st.meca?1:0,8)*(1+DYN.k()*DYN_T.ancien.meca),rw=suit('rw',st.idle?1:0,8);
  st.hr+=meca(rt,MECA.tr)*w;const bb0=st.bb+meca(rt,MECA.br)*w;st.bras=(st.bras||0)+meca(rt,MECA.bras)*w;st.ancre=meca(rt,MECA.ancre)*w;st.coeur=max(.35*claque(rt,MECA.coeur)*w,st.flare||0);st.bb0=bb0;
  const A=st.A||{},X=st.X||0,G=st.G||{};
  /* gestes : buste qui s'arme, vrille et suit (dessin seul, les points d'impact ne bougent pas) */
  let ps=0,sp=st.lean||0,ti=0;
  if(st.larm){ps-=.42*st.larm*(1-G.jet)-.34*G.jet;sp+=.09*st.larm*(1-G.jet)-.10*G.jet;ps-=.5*G.tire;sp+=.12*G.tire}
  if(!st.onBack&&!st.fistH&&!st.noAnchor){const l=max(-1,min(1,-X_(st)/175));ps+=.44*l-.3*cl(1-abs(ad(st.clap,BACK_DIR))/.9);sp-=.13*l}
  if(st.fistH){ps+=clamp((127-st.fistH[0])/127*.42,-.5,.45)}
  if(G.stomp){sp-=.05*G.stomp;ps+=.12*G.stomp}
  st.rug=suit('rug',G.roar||0,10);if(st.rug>.01){sp+=.15*st.rug;st.fh=[-44*st.rug,-56*st.rug]}
  const cp=S.cp||{};ps+=cp.ps||0;sp+=cp.sp||0;
  const PS=res('ps',ps,S.cp?13:cine?9:15,.72),SPn=res('sp',sp,S.cp?13:cine?9:17,.62),kick=G.coup>=0?Math.exp(-7*G.coup)*sin(G.coup*26)*5:0;
  const Fx=pieds(X,st.legs),porte=Fx.reduce((a,f)=>a+f.dx,0)/2,vx=DT>0?((X-(Z.vX==null?X:Z.vX))/DT):0;Z.vX=X;const vs=suit('vs',vx+(cp.vx||0),10);
  const lev=Fx[0].dy-Fx[1].dy,hx=res('hx',clamp(porte*.1+(lev<0?-9:lev>0?6:0)*min(1,abs(lev)/20),-16,16),14,.7);
  const bb=bb0+min(12,abs(Fx[0].dx-Fx[1].dx)*.09)+abs(kick)*.7;
  const pend=res('pend',-vs*.0011-SPn*1.2+sin(rt*1.3)*.05,5.4,.09);
  const crans=(()=>{const n=Math.floor(rt/4.8),u=rt-n*4.8;let k=n*CR.length;for(const h of CR)if(u>=h)k++;return k})();if(Z.c0==null)Z.c0=crans;
  const vit=G.roar?rt*5*G.roar:0;Z.vit=(Z.vit||0)+(G.roar||0)*DT*6;
  const th=(crans-Z.c0)*.34*(st.meca?1:0);if(st.meca)Z.th=th;const th1=res('th1',(Z.th||0)+Z.vit,24,.34)-PS,th2=-res('th2',(Z.th||0)*.8+Z.vit,20,.3)-PS;
  const tic=Math.floor(rt/.4),roue=res('roue',(tic-(Z.t0==null?Z.t0=tic:Z.t0))*TAU/22+Z.vit*1.5,38,.42);
  const haut=st.tient||!st.onBack?cl((-150-(st.T.h[1]))/120):0;
  const q={cp,bb,bbh:0,X,ps:PS,sp:SPn,F:Fx,hx,th1,th2,roue,til:kick*.006,pend,vx:vs,rage:suit('rage',S.rageN||0,2),
    larm:suit('larm',st.larm,st.larm>=(Z.larm?Z.larm.x:0)?60:9),hang:0,
    eL:res('eL',(cp.eL||0)-.25*(st.larm||0)+SPn*.5,13,.3),eN:res('eN',(cp.eN||0)-.42*haut*(st.onBack?0:1)-(st.onBack?.18*st.T.e:0)-SPn*.6+vs*.0003,13,.32),
    tete:res('tete',(cp.tete||0)+PS*.16-SPn*.35+(G.roar||0)*.42+(G.glas||0),11,.42),regard:res('reg',-PS*1.1+meca(rt,MECA.tr)*4*w+(G.roar?0:0),13,.5),
    batt:0,band:res('band',-bb*.5+vs*.004,16,.25),balH:[res('bhx',-vs*.012+PS*-8+SPn*40,7,.3),res('bhy',kick*.6-bb*.0,12,.4)],poing:suit('poing',cp.main!=null?cp.main:st.T.poing||G.roar>.3?1:st.T.e>.7?.95:.38,14)};
  q.batt=res('batt',-(st.hr+q.tete)*1.4+(G.batt||0)+(cp.batt||0),11,.12);
  /* harpon tenu : pointe au sol au repos, dressé vers le Veilleur au lancer */
  q.hang=AH+(st.bras||0)*.6+(st.dth||0);{const vise=PI-.02;q.hang+=ad(vise,q.hang)*sm(q.larm)}if(cp.hang!=null)q.hang+=(cp.hang-q.hang)*(cp.wF==null?1:cp.wF);
  c.save();c.translate(0,GY);
  /* appuis */
  tache(c,'omb',-6,6,196,13,.72);Fx.forEach((f,i)=>tache(c,'omb',PIED[i][0]+f.dx,PIED[i][1]+8,i?78:64,i?11:9,.85*(1-cl(f.dy/22)*.75)));
  corps(c,st,q);
  if(st.tient&&LB.quality.level>0){/* ombre du bras et de l'ancre sur le corps */const H=q.B([20,-190]);tache(c,'omb',H[0],H[1]+20,70,60,.35)}
  brasN(c,st,q);
  /* lumières : le cœur (fixe, une copie du Lumen), la lampe */
  HOT=0;const h=q.B([-13,-192]);lueur(c,'lT',h[0],h[1],150,.3);lueur(c,'lT',h[0],h[1],58,.34);lueur(c,'lA',q.head[0]-2,q.head[1]+6,58,(.3+.14*st.lit)*(cp.lampe==null?1:cp.lampe));
  if(st.coeur>0)lueur(c,'lT',h[0],h[1],50+110*st.coeur,st.coeur*.6);
  /* rouille qui tombe des jointures à chaque cran, eau de mer qui goutte des lèvres */
  if(rw>.01){const uu=((rt%4.8)+4.8)%4.8;for(const[h0,x,y]of[[.5,-34,-209],[1.2,-90,-224],[2,-90,-224],[2.9,-100,-154],[4.3,80,-130]]){const k=(uu-h0-.14)/.8;if(k>0&&k<1)for(let i=0;i<12;i++){c.fillStyle=i%3?'#a5563a':'#d98a58';c.globalAlpha=ga*(1-k)*rw;const s=1.4+(i%3)*.9,xx=x+((i*47)%150-75)*.7+sin(i*3+k*5)*5,yy=y+k*k*(110+(i*31)%120);c.fillRect(xx,yy,s*1.5,s)}}c.globalAlpha=ga}
  {const r=rn(51);c.fillStyle='#bdf4ea';for(let i=0;i<9;i++){const x=-96+r()*192,k=(rt*.42+r())%1,y0=i%2?-98:-126;c.globalAlpha=ga*.6*(1-k);c.beginPath();c.ellipse(x,y0+bb+k*k*96,1.2,2+k*4,0,0,TAU);c.fill()}c.globalAlpha=ga}
  c.restore();
  CROWN.ok=!!q.crown;if(q.crown){CROWN.x=q.crown[0];CROWN.y=q.crown[1]}
  AN16.q=q}
const X_=st=>st.X-(st.X0||700);
/* ---- entrée du dessin : même contrat que l'ancien ---- */
function entree(st){
  const bhx=80+cos(ARM_BACK)*82,bhy=-202+sin(ARM_BACK)*82;
  if(st.fistH){st.T={h:st.fistH,poing:1,e:0};st.dos=!st.noAnchor}
  else if(st.onBack){const e=clamp((ARM_REST-st.armA)/(ARM_REST-ARM_BACK),0,1);st.T={h:[0,0],e:e*e*(3-2*e)};st.dos=!st.noAnchor}
  else{let u=1-clamp(abs(ad(st.clap,BACK_DIR))/.9,0,1);u=u*u*(3-2*u);st.T={h:[st.rh.x+(G0[0]-bhx)*u,st.rh.y+(G0[1]-bhy)*u],u,e:1};st.dos=false;if(!st.noAnchor){st.T.phi=st.clap-(BACK_DIR-PHI)*u;st.tient=true}}
  draw(st)}
/* ---- pièces seules (mort, entrée) : mêmes centres que l'ancien ---- */
const PCS={cape:{a:c=>{c.save();DT=0;const z=Z.e9;delete Z.e9;etoffe(c,'e9',[-130,-232],17,11,17,0,true);if(z)Z.e9=z;c.restore()},A:[-130,-176]},ep0:{a:c=>put(c,'epL'),A:[0,-25]},ep1:{a:c=>put(c,'epN'),A:[0,-25]},
  harp:{a:c=>{c.translate(FHN[0],FHN[1]);c.rotate(AH);put(c,'harpon')},A:[-190,-110]},
  armUp:{a:c=>{c.translate(SF[0],SF[1]);c.rotate(at2(50,-61)-PI/2);put(c,'hautL')},A:[-100,-228]},armLow:{a:c=>{c.translate(-131,-200);c.rotate(at2(77,-44)-PI/2);put(c,'basL');c.translate(0,89);c.rotate(PI/2);put(c,'poingL')},A:[-165,-140]},
  fist:{a:c=>mainN(c,[127,-78],0,.4,0),A:[127,-70]},anchor:{a:c=>{c.translate(G0[0],G0[1]);c.rotate(PHI);put(c,'ancre')},A:[20,-190]}};
const BODY={cape:[0,0,0,1],ep0:[-104,-250,-.44,1],ep1:[104,-250,.34,1.2],harp:[0,0,0,1],armUp:[0,0,0,1],armLow:[0,0,0,1],fist:[0,0,0,1],anchor:[0,0,0,1]};
function place(id,x,y,r,s,k){mem0();const q=PCS[id],c=ctx;c.save();c.translate(x,y);c.scale(1,k==null?1:k);c.rotate(r);c.scale(s,s);c.translate(-q.A[0],-q.A[1]);q.a(c);c.restore()}
function bodyPose(id){const[x,y,r,s]=BODY[id],A=PCS[id].A,co=cos(r),si=sin(r);return{x:x+s*(A[0]*co-A[1]*si),y:y+s*(A[0]*si+A[1]*co),r,s}}
function held(x,y,a){mem0();const c=ctx;c.save();c.translate(x,y);c.rotate(a-BACK_DIR+PHI);put2(c,'ancre',a-BACK_DIR+PHI);c.restore()}
return{o:{cloche,vol,disque,rivet,joint,coulure,berniques,prof,tr,P,BR,BL,FE,HD,LUM,GLY,ENCRE},draw:entree,CROWN,place,bodyPose,held,SPR,PIECES,put,put2,memo:mem0,PHI,bake,q:null}})();
