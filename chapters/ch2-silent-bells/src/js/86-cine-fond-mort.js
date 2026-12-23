/* ================= La mort de la Sans-Fond (C2, phase III, forme II) =================
   13,8 s, puis fondu et plan de la cloche fêlée (84-cine-phases.js). La foudre du Veilleur lui fait lâcher ses pièces, le coup de grâce la fend, elle s'accroche au toit du Phare,
   la cloche cède sous elle, elle tombe, rampe vers lui, lève un dernier bras ; elle se rompt, la lumière volée monte au ciel et ne revient pas dans la lanterne (docs/LORE.md).
   Il reste une flaque d'encre et ses crocs. Tout se lit dans MZ (instants, s). Le corps est celui du combat (NV.corps) : une seule déformation, `def`, plie le manteau, la jupe, les yeux
   et la gueule ensemble. Les bras sont des cordes musclées à pas fixe : la simulation avance avec la scène (deux pas par image) et ses poses sont gardées, donc même image à chaque passage.
   Repère des maquettes (sol G, centre TX), pièces et places de DA4 (45-p3-form2-da.js) ; la première image est celle du Glas.
   Planche validée : docs/planches/c2-mort-sans-fond.html ; décision : docs/decisions/2026-12-23-mort-sans-fond.md. */
const FMO=K=>{const{G,TX,TAU,W,H,cl,lp,ei,eo,eio,seg01,rnd,gl,abs,P_,PC,LISTE,SOUCHE,CHUTE,CLOCHE,LAMP,mettre,lambeau}=K;
const MZ={zaps:[.5,.72,.94,1.16,1.38,1.6,1.8],charge:1.95,grace:2.7,cri:2.92,agrippe:3.75,cede:4.95,lache:5.36,choc:5.66,
  rampe:[6.5,7.2],leve:7.75,retombe:8.35,yeux:[7.55,8.05,8.3,8.75],rompt:8.95,vide:9.25,encre:9.7,fenetres:9.3,fele:9.9,marche:[11.5,1.7],fin:13.8};
const SOLB=G+25,NAP=[352,SOLB+3],RB=58;                                    /* sol du premier plan, flaque, rayon du corps */
/* piste : valeurs reliées sans à-coup (Hermite monotone) */
const piste=K=>{const n=K.length,d=[],m=[];for(let i=0;i<n-1;i++)d.push((K[i+1][1]-K[i][1])/(K[i+1][0]-K[i][0]));m[0]=0;m[n-1]=0;for(let i=1;i<n-1;i++)m[i]=d[i-1]*d[i]<=0?0:2*d[i-1]*d[i]/(d[i-1]+d[i]);
  return t=>{if(t<=K[0][0])return K[0][1];if(t>=K[n-1][0])return K[n-1][1];let i=0;while(t>K[i+1][0])i++;const h=K[i+1][0]-K[i][0],u=(t-K[i][0])/h,u2=u*u,u3=u2*u;return(2*u3-3*u2+1)*K[i][1]+(u3-2*u2+u)*h*m[i]+(3*u2-2*u3)*K[i+1][1]+(u3-u2)*h*m[i+1]}};
const pic=(t,a,mo,de)=>t<a?0:t<a+mo?eo((t-a)/mo):Math.exp(-(t-a-mo)/de);
const C_=MZ.choc;
/* le corps : place, puis formes. af affaisse, et étire, lean penche, plie traîne du sommet, gon gonfle, fend ouvre la déchirure */
const X_=piste([[0,464],[1.9,464],[2.55,468],[2.8,474],[3.2,464],[3.8,470],[4.4,462],[MZ.cede,452],[MZ.lache,424],[C_-.1,382],[C_,374],[C_+.35,368],[6.6,368],[6.95,357],[7.25,357],[7.6,347],[MZ.fin,347]]),
 Y_=piste([[0,240],[1.9,239],[2.6,214],[2.72,216],[2.84,262],[3.12,234],[3.6,226],[4.1,246],[4.6,268],[MZ.cede,275],[MZ.lache,300],[C_-.12,372],[C_,SOLB-8],[C_+.2,SOLB-17],[C_+.42,SOLB-8],[MZ.fin,SOLB-8]]),
 AF=piste([[0,0],[2.72,0],[2.84,.34],[3.08,-.05],[3.9,0],[4.6,.16],[MZ.cede,.24],[5.2,.06],[C_-.05,-.06],[C_+.07,.62],[C_+.25,.18],[C_+.52,.44],[6.3,.34],[6.62,.24],[6.9,.40],[7.2,.26],[7.55,.41],[8.5,.50],[MZ.rompt-.02,.26],[MZ.rompt+.3,.44],[9.8,.72],[10.2,.86],[10.9,.98],[MZ.fin,.98]]),
 ET=piste([[0,0],[1.95,0],[2.62,.16],[2.84,-.1],[3.2,.2],[3.75,.12],[4.3,0],[5.3,.06],[C_-.03,.2],[C_+.06,0],[MZ.fin,0]]),
 SE=piste([[0,0],[1.95,0],[2.62,.30],[2.84,-.12],[3.2,.02],[MZ.fin,.02]]),                                             /* serre : elle se contracte avant le coup */
 LE=piste([[0,0],[2.7,0],[2.84,.12],[3.15,-.14],[3.6,.12],[4.1,-.05],[MZ.cede,-.2],[MZ.lache,-.42],[C_-.04,-.5],[C_+.1,.1],[C_+.4,-.12],[6.6,-.10],[6.95,-.3],[7.3,-.12],[7.6,-.3],[8.3,-.1],[MZ.fin,0]]),
 RO=piste([[0,0],[2.7,0],[2.85,.06],[3.2,-.05],[3.7,.05],[4.4,-.03],[MZ.cede,-.14],[MZ.lache,-.36],[C_-.08,-.30],[C_+.05,0],[MZ.fin,0]]),
 GO=piste([[0,0],[2.72,0],[3.05,.26],[3.7,.14],[4.4,0],[8.5,0],[MZ.rompt-.03,.42],[MZ.rompt+.25,.05],[MZ.fin,0]]),
 FE=piste([[0,0],[2.75,0],[2.95,.05],[4,.03],[8.45,.03],[MZ.rompt-.06,.10],[MZ.rompt+.2,.62],[10,.8],[MZ.fin,.9]]),
 GU=piste([[0,.55],[.05,.55],[.45,1],[1.95,1],[2.6,.12],[2.72,.2],[2.95,1.55],[3.7,1.35],[4.4,.75],[MZ.cede,.9],[MZ.lache,1.35],[C_+.05,1.5],[C_+.5,.6],[6.6,.75],[6.8,1.0],[7.2,.6],[7.5,.95],[8.2,.42],[8.8,.3],[MZ.rompt+.2,.9],[MZ.fin,.7]]),
 VIE=piste([[0,1],[2.7,1],[3.3,.85],[4.0,.4],[4.8,.14],[MZ.lache,.05],[C_,0],[MZ.fin,0]]),
 LUM=piste([[0,1],[8.9,1],[10.4,0],[MZ.fin,0]]);
const souffleSol=t=>t<C_+.5||t>8.9?0:.035*Math.sin((t-C_)*TAU/1.25)*(1-seg01(t,7.6,1.2));
const secZ=t=>{let x=0,y=0,k=0;MZ.zaps.forEach((z,i)=>{const u=t-z;if(u<0||u>.6)return;const e=Math.exp(-u*7),d=i%2?1:-1;x+=d*13*e*Math.sin(u*34);y+=9*e*Math.sin(u*27);k+=e});return[x,y,k]};
function corpsA(t){const z=secZ(t),tr=(seg01(t,1.95,.7)*(t<2.7?1:0)*2.4+(t>MZ.cri&&t<4?1.6*(1-seg01(t,3.5,.5)):0)),x=X_(t)+z[0]+Math.sin(t*61)*tr,y=Y_(t)+z[1]+Math.cos(t*53)*tr*.6,
   e=.03,vx=(X_(t+e)-X_(t-e))/(2*e),vy=(Y_(t+e)-Y_(t-e))/(2*e);
  return{t,x,y,r:RB,rot:RO(t),af:AF(t)+souffleSol(t)+.09*z[2],et:ET(t)+cl((vy-60)/700)*.18,se:SE(t),lean:LE(t),plie:Math.max(-.5,Math.min(.5,-vx/520)),gon:GO(t),fend:FE(t)}}
/* déformation commune : (X, Y) en rayons, bord du manteau en Y = .14 */
const defDe=B=>{const af=B.af,k=af>0?1-.93*af:1-af*.5;return(X,Y)=>{let h=.14-Y;const s=X<0?-1:1,ax=Math.abs(X);
   if(h>=0){const v=Math.min(1.35,h);
     let H_=h*k*(1+B.et);H_-=af>0?af*h*.34*Math.exp(-X*X*3.2)*(1-B.gon):0;                          /* le sommet se creuse */
     H_+=af*.055*Math.sin(X*8.2+1.1)*Math.min(1,h*1.8);                                          /* plis de l'étoffe vide */
     let x=X*(1-.5*B.et*v)*(1-B.se*(.55+.25*v))*(1+af*(.30-.10*v))*(1+B.gon*.42*Math.sin(Math.PI*Math.min(1,v/1.25)));
     x+=s*B.fend*.34*Math.pow(Math.max(0,1-ax/1.35),1.2)*Math.min(1,h*1.1+.1);                      /* la déchirure écarte les deux pans */
     H_*=1+B.gon*.16;x+=B.lean*H_+B.plie*H_*h*.8;return[x,.14-H_]}
   const q=-h;return[X*(1-B.se*.5)*(1+af*.34)+B.plie*-.25*q,.14+q*(1-.62*Math.max(0,af))]}};
const monde=(B,X,Y)=>{const p=B.def(X,Y),a=Math.cos(B.rot),b=Math.sin(B.rot);return[B.x+(p[0]*a-p[1]*b)*B.r,B.y+(p[0]*b+p[1]*a)*B.r]};
/* ---------- les bras : 5 filaments, 4 bras de derrière, 4 de devant [racine, longueur, largeur, phase, plan, sol, étalement] ---------- */
const BRAS=[];for(let k=0;k<5;k++)BRAS.push({u:(k-2)*.42,L:2.1+(k%3)*.3,w:.055,ph:k*1.7,av:0,fil:1,n:14,fl:-4+k*2,ds:-3+k*3});
[[-.95,2.7,.29,0,-7,14],[.95,2.6,.29,1.4,-8,-6],[-.55,2.5,.27,2.6,-2,24],[.55,2.55,.27,4,-4,12]].forEach(([u,L,w,ph,fl,ds])=>BRAS.push({u,L,w,ph,av:0,n:22,fl,ds,crocs:1,rec:1}));
[[-.68,1.75,.2,.7,4,26],[.7,1.7,.2,3.1,3,20],[-.26,2.05,.21,2,8,30],[.3,1.95,.21,5,8,28]].forEach(([u,L,w,ph,fl,ds])=>BRAS.push({u,L,w,ph,av:1,n:20,fl,ds,rec:.55}));
const RAMPE=5,TIENT=6,HZ=120,PH_=60;BRAS[RAMPE].w=.34;BRAS[TIENT].w=.32;BRAS[TIENT].L=2.75;
/* le bord du toit du Phare : la pointe passe par-dessus et s'y colle ; à la fin elle glisse vers le bord, puis lâche */
const TOIT=(t,gl)=>{const q=poseS(P_.t2,t),k=1-gl,f=(x,y)=>{const a=Math.cos(q.r||0),b=Math.sin(q.r||0);x*=q.sx||1;y*=q.sy||1;return[q.x+x*a-y*b,q.y+x*b+y*a]};return[f(-123+k*3,2-k*2),f(-122+k*8,-2-k*9),f(-122+k*17,-4-k*21),f(-122+k*27,-6-k*35)]};
const TIP=(()=>{const x=piste([[MZ.rampe[0]-.3,268],[6.5,262],[6.68,226],[7.12,226],[7.2,232],[7.38,203],[7.7,203],[MZ.leve,206],[8.1,204],[MZ.retombe,200],[8.5,192],[8.64,182],[9.1,184]]),y=piste([[MZ.rampe[0]-.3,SOLB+4],[6.4,SOLB-26],[6.52,SOLB-34],[6.68,SOLB+7],[7.02,SOLB+7],[7.2,SOLB-32],[7.38,SOLB+8],[7.7,SOLB+7],[7.95,SOLB-58],[8.15,SOLB-100],[MZ.retombe,SOLB-106],[8.5,SOLB-62],[8.64,SOLB+9],[8.71,SOLB+3],[8.8,SOLB+9],[9.1,SOLB+9]]);return t=>[x(t)+Math.sin(t*37)*1.6*seg01(t,7.9,.3)*(1-seg01(t,8.3,.1)),y(t)+Math.sin(t*43)*1.8*seg01(t,7.9,.3)*(1-seg01(t,8.3,.1))]})();
/* courbure voulue par le muscle (repos : celle du combat) */
const courb=(b,t,B,cou)=>{const sg=Math.sign(b.u)||1,en=nage_(t-.35)*.35,ch=seg01(t,1.95,.55)*(1-seg01(t,2.7,.1)),fl=pic(t,2.8,.15,.5),z=secZ(t)[2];
  return x=>{let k=b.fil?1.6*Math.sin(t*1.2-x*5+b.ph)*(.3+x):sg*(1.1*Math.sin(x*2.6)+en)*b.rec-(x>.5&&!cou?sg*(x-.5)*(33+5*Math.sin(t*.8+b.ph)):0)+(.35+1.5*x)*Math.sin(t*1.45-x*4.4+b.ph);
    k*=1-.75*Math.min(1,z);k-=sg*3.0*ch*(b.fil?.3:1);k+=fl*(cou?3:7)*Math.sin(t*15-x*7+b.ph*2);return k}};
const nage_=t=>Math.sin(t*TAU/2.4);
const kp0=t=>eio(seg01(t,MZ.agrippe,.3));
/* le bras qui rampe, se lève vers la lanterne puis retombe : c'est la pointe qui mène. On cherche l'arc de longueur exacte
   qui joint la racine à la pointe ; R0 et R1 = début et fin de ce geste, avant et après il pend et pèse comme les autres */
const R0=MZ.rampe[0]-.3,R1=8.95;let ARC=null;
function rampeA(p,o,n,d,L,t){const le=seg01(t,MZ.leve,.4)*(1-seg01(t,MZ.retombe,.28)),to=pic(t,8.5,.12,.2);
  const ex=u=>.35*Math.sin(u*6.5-t*3.2)*u*(1-.5*le)+(.9*le-1.5*to)*-Math.pow(u,4)*1.1+.9*(pic(t,6.45,.14,.14)+pic(t,7.2,.12,.14))*-Math.pow(u,5);
  if(!ARC){ARC={A:Math.PI+.9,B:-1.8,h:[]};for(let i=0;i<n-1;i++){let h=Math.atan2(o[i*2+3]-o[i*2+1],o[i*2+2]-o[i*2]);if(i)h=ARC.h[i-1]+Math.atan2(Math.sin(h-ARC.h[i-1]),Math.cos(h-ARC.h[i-1]));else if(h<0)h+=TAU;ARC.h.push(h)}}
  let[tx,ty]=TIP(t);tx-=p[0];ty-=p[1];const c=Math.hypot(tx,ty),mc=.96*L;if(c>mc){tx*=mc/c;ty*=mc/c}
  for(let it=0;it<8;it++){let X=0,Y=0,XA=0,YA=0,XB=0,YB=0;for(let i=0;i<n-1;i++){const u=(i+.5)/(n-1),h=ARC.A+ARC.B*u+ex(u),a=Math.cos(h)*d,b=Math.sin(h)*d;X+=a;Y+=b;XA-=b;YA+=a;XB-=b*u;YB+=a*u}
    const D=XA*YB-XB*YA,eX=tx-X,eY=ty-Y;if(Math.abs(D)<1)break;const l=v=>Math.max(-.25,Math.min(.25,v));ARC.A+=l((eX*YB-XB*eY)/D);ARC.B+=l((XA*eY-eX*YA)/D)}
  const q=eio(seg01(t,R0,.32));for(let i=0;i<n-1;i++){const u=(i+.5)/(n-1),h=lp(ARC.h[i],ARC.A+ARC.B*u+ex(u),q);p[i*2+2]=p[i*2]+Math.cos(h)*d;p[i*2+3]=p[i*2+1]+Math.sin(h)*d}}
/* SIM : poses gardées, une par image de 1/60 s ; avance(t) calcule celles qui manquent jusqu'à t */
let SIM=null;const NF=Math.ceil(MZ.fin*PH_)+2;
function avance(jusqu){if(!SIM){ARC=null;SIM={s:0,out:BRAS.map(b=>new Float32Array(NF*b.n*2)),P:BRAS.map(()=>null),V:BRAS.map(()=>null)}}
  const{out,P,V}=SIM,nf=NF,dt=1/HZ,g0=1500,but=Math.min(NF*HZ/PH_,(Math.ceil(jusqu*PH_)+2)*HZ/PH_);
  for(;SIM.s<=but;SIM.s++){const s=SIM.s,t=s*dt,B=corpsA(t);B.def=defDe(B);const vie=VIE(t),sol=t>3.2,ch=seg01(t,1.95,.55)*(1-seg01(t,2.7,.1)),z=secZ(t)[2];
    BRAS.forEach((b,ai)=>{const n=b.n,/* au Glas ses bras sont à demi rentrés */cou=b.fil?0:NV.FB.coupe(b.u),L=b.L*(cou||1)*RB*(b.fil?1:lp(b.av?.75:.775,1,eio(seg01(t,.05,.7)))),d=L/(n-1),r=monde(B,b.u,b.fil?.18:.2),sg=Math.sign(b.u)||1;let a0=(b.fil?Math.PI/2-b.u*.4:Math.PI/2-sg*(.15+.75*Math.abs(b.u)))+B.rot;a0-=sg*(.55*ch+.55*Math.min(1,z)+.8*pic(t,2.8,.12,.35))*(b.fil?.4:1);
      let k=courb(b,t,B,cou);
      if(!P[ai]){P[ai]=Float32Array.from(NV.pousse(r[0],r[1],a0,L,n,k).subarray(0,n*2));V[ai]=new Float32Array(n*2)}
      const p=P[ai],v=V[ai],o=p.slice();const tient=ai===TIENT&&t>MZ.agrippe&&t<MZ.lache,rampe=ai===RAMPE&&t>MZ.rampe[0]-.3&&t<R1;
      const am=t>C_?.982:Math.pow(.9,vie)*.992,g=g0*(1-vie);
      for(let i=1;i<n;i++){v[i*2]*=am;v[i*2+1]=v[i*2+1]*am+g*dt;p[i*2]+=v[i*2]*dt;p[i*2+1]+=v[i*2+1]*dt}
      p[0]=r[0];p[1]=r[1];
      /* muscle : chaque segment cherche l'angle de son voisin ; il lâche peu à peu, il reste des spasmes au sol */
      let m=.02+.36*Math.pow(vie,1.3);if(t>C_&&t<8.6)m=.012+.05*Math.max(0,Math.sin(t*2.3+b.ph*1.7))**6*(1-seg01(t,7,1.6));if(t>8.6)m=.004;if(tient)m=.05*(1-kp0(t));
      let h=a0;for(let i=0;i<n-1;i++){const tx=p[i*2]+Math.cos(h)*d,ty=p[i*2+1]+Math.sin(h)*d,q=i<2?Math.max(m,.12):m;p[i*2+2]+=(tx-p[i*2+2])*q;p[i*2+3]+=(ty-p[i*2+3])*q;h=Math.atan2(p[i*2+3]-p[i*2+1],p[i*2+2]-p[i*2])+k((i+1)/(n-1))/(n-1)}
      const prise=tient?TOIT(t,eio(seg01(t,MZ.lache-.3,.3))):null,kp=tient?eio(seg01(t,MZ.agrippe,.3)):0;
      for(let it=0;it<10;it++){for(let i=0;i<n-1;i++){const x0=p[i*2],y0=p[i*2+1],dx=p[i*2+2]-x0,dy=p[i*2+3]-y0,l=Math.hypot(dx,dy)||1,q=(l-d)/l,a=i?.5:0;p[i*2]+=dx*q*a;p[i*2+1]+=dy*q*a;p[i*2+2]-=dx*q*(1-a);p[i*2+3]-=dy*q*(1-a)}
        for(let i=0;i<n-2;i++){const dx=p[i*2+4]-p[i*2],dy=p[i*2+5]-p[i*2+1],l=Math.hypot(dx,dy)||1,mi=d*1.84;if(l<mi){const q=(mi-l)/l*.6;if(i){p[i*2]-=dx*q*.5;p[i*2+1]-=dy*q*.5}p[i*2+4]+=dx*q*.5;p[i*2+5]+=dy*q*.5}}
        if(prise)for(let j=0;j<4;j++){const i=n-5+j+(j===3?1:0),P_1=prise[j];if(i>=n)continue;p[i*2]+=(P_1[0]-p[i*2])*kp;p[i*2+1]+=(P_1[1]-p[i*2+1])*kp}}
      if(sol)for(let i=1;i<n;i++){const u=i/(n-1),fy=SOLB+b.fl+b.ds*u*.8+4.5*Math.sin(p[i*2]*.05+b.ph)*u;if(p[i*2+1]>fy&&(t>5.1||p[i*2]<430)){p[i*2+1]=fy;const f=.24;p[i*2]=o[i*2]+(p[i*2]-o[i*2])*f}}
      /* dernière passe, de la racine à la pointe : longueur constante, aucun coude cassé ; le sol se longe, il ne se traverse pas */
      {const tol=prise?.12:.02;let ha=null;for(let i=1;i<n;i++){const x0=p[i*2-2],y0=p[i*2-1],dx=p[i*2]-x0,dy=p[i*2+1]-y0,l=Math.max(d*(1-tol),Math.min(d*(1+tol),Math.hypot(dx,dy)||d)),mx=b.fil?.8:.62;let h1=Math.atan2(dy,dx);if(ha!==null){const e=Math.atan2(Math.sin(h1-ha),Math.cos(h1-ha));h1=ha+Math.max(-mx,Math.min(mx,e))}
        let x=x0+Math.cos(h1)*l,y=y0+Math.sin(h1)*l;if(sol&&(t>5.1||x<430)){const u=i/(n-1),fy=SOLB+b.fl+b.ds*u*.8+4.5*Math.sin(x*.05+b.ph)*u;if(y>fy&&fy>y0-l){const ny=Math.max(fy,y0-l*.98),w=Math.sqrt(Math.max(0,l*l-(ny-y0)**2));const cs=Math.cos(h1),cg=Math.abs(cs)<.6?o[i*2]-o[i*2-2]:cs;x=x0+(cg>=0?w:-w);y=ny;h1=Math.atan2(y-y0,x-x0)}}
        p[i*2]=x;p[i*2+1]=y;ha=h1}}
      if(rampe)rampeA(p,o,n,d,L,t);
      for(let i=1;i<n;i++){v[i*2]=(p[i*2]-o[i*2])/dt;v[i*2+1]=(p[i*2+1]-o[i*2+1])/dt;const l=Math.hypot(v[i*2],v[i*2+1]);if(l>1500){v[i*2]*=1500/l;v[i*2+1]*=1500/l}}
      if(s%(HZ/PH_)===0){const f=s/(HZ/PH_);if(f<nf)out[ai].set(p,f*n*2)}})}}
const lis=(ai,t,buf)=>{const b=BRAS[ai],n=b.n*2,A=SIM.out[ai],f=Math.max(0,Math.min(A.length/n-1.001,t*PH_)),i=Math.floor(f),k=f-i;for(let j=0;j<n;j++)buf[j]=A[i*n+j]*(1-k)+A[(i+1)*n+j]*k;return buf};
const TB_=BRAS.map(b=>new Float32Array(128));
function brasM(c,av,B,t){const sec=seg01(t,MZ.encre,1.4);BRAS.forEach((b,ai)=>{if(b.av!==av)return;const p=lis(ai,t,TB_[ai]),w=b.w*RB*(1-.55*sec),sg=Math.sign(b.u)||1;
   const cou=b.fil?0:NV.FB.coupe(b.u);if(cou){NV.tentacule(c,p,b.n,w,w*.66,{v:sg>0?1:-1,pw:.9,racine:.25});NV.FB.tranche(c,p,b.n,w*.66,t,b.ph);return}   /* tranché pendant le combat */
   NV.tentacule(c,p,b.n,w,b.fil?.4:Math.max(.8,w*.035),b.fil?{sansVent:1,enc:.7}:{v:sg>0?1:-1,crocs:b.crocs,pw:.9,racine:.25})})}
/* ---------- les bras qui tenaient les pièces : chacun lâche à son éclair, claque et rentre sous le manteau ---------- */
const TENUS=LISTE.map(l=>l[0]).filter(n=>!SOUCHE.has(n)&&CHUTE[n]&&n!=='tete'&&n!=='cape'),lacheA=n=>MZ.zaps[TENUS.indexOf(n)%6]+.03+(TENUS.indexOf(n)>5?.1:0);
function rentre(c,n,B,t){const D_=LIENS&&LIENS[n];if(!D_)return;const u=t-lacheA(n),d=.62;if(u<0||u>d)return;const[p,W,ew,sd]=D_,k=u/d,r0=[p[0],p[1]],rc=1-eio(k)*.94,q=TB2,m=30;
  for(let i=0;i<m;i++){const v=i/(m-1),j=v*rc*(m-1),a=Math.min(m-2,Math.floor(j)),f=j-a,x=p[a*2]*(1-f)+p[a*2+2]*f,y=p[a*2+1]*(1-f)+p[a*2+3]*f,on=Math.sin(v*9-u*34)*26*v*Math.sin(Math.PI*Math.min(1,k*1.15));q[i*2]=x+(B.x-464)*(1-v)+on*.35;q[i*2+1]=y+(B.y-240)*(1-v)-on-46*v*v*Math.sin(Math.PI*k)}
  NV.tentacule(c,q,m,W*(1-.35*k),Math.max(1,ew*(1-k)*.6),{v:sd,racine:.3})}
const TB2=new Float32Array(128);
/* ---------- fissures : elles suivent le manteau ; points en rayons, instant où elles courent ---------- */
const FIS=[[2.72,[[-.03,-1.34],[.07,-1.18],[-.06,-1.04],[.05,-.92],[-.01,-.80]],.085],[2.74,[[.02,.02],[-.05,.12],[.07,.20],[-.02,.30],[.05,.44]],.07],
 [.5,[[-.42,-1.16],[-.36,-.98],[-.46,-.84],[-.37,-.68]],.045],[.72,[[.62,-1.02],[.52,-.86],[.62,-.72],[.52,-.60],[.58,-.44]],.05],[.94,[[-1.12,-.62],[-.94,-.62],[-.80,-.72],[-.62,-.64],[-.50,-.70]],.05],
 [1.16,[[1.2,-.28],[1.02,-.22],[.9,-.30],[.72,-.20],[.6,-.24]],.05],[1.38,[[-.98,.06],[-.86,-.08],[-.90,-.20],[-.70,-.24],[-.56,-.18]],.045],[1.6,[[.22,-1.3],[.28,-1.12],[.2,-1.0],[.34,-.86]],.045],
 [2.76,[[-.36,-.98],[-.2,-1.0],[-.06,-1.04]],.04],[2.78,[[.62,-.72],[.78,-.78],[.92,-.92]],.035],[2.8,[[-.62,-.64],[-.60,-.44],[-.50,-.30]],.04],[2.8,[[.72,-.20],[.66,-.02],[.74,.1]],.04]];
function fissures(c,q,t,B){const or=1-seg01(t,3.0,.9),e=1-seg01(t,MZ.encre-.3,1),r=q.r,P=NV.projD;const coul=(a,b)=>{const f=i=>Math.round(lp(a[i],b[i],1-or));return`rgb(${f(0)},${f(1)},${f(2)})`};
  c.save();c.lineJoin='round';for(const[z,L,w]of FIS){const k=eo(seg01(t,z,.22));if(k<=0)continue;const ou=.56*(1+.55*pic(t,z,.05,.25)+.5*seg01(t,2.74,.2))*w*(1+.25*B.gon*2),n=L.length,m=1+Math.ceil((n-1)*k),A=[],C=[];
    for(let i=0;i<m;i++){const f=i===m-1?((n-1)*k-(m-2)):1,a=L[Math.max(0,i-1)],b=L[i],x=i?lp(a[0],b[0],f):b[0],y=i?lp(a[1],b[1],f):b[1],nx=L[Math.min(n-1,i+1)],dx=nx[0]-a[0],dy=nx[1]-a[1],l=Math.hypot(dx,dy)||1,h=ou*(i===0?(z>2.7&&z<2.75?.7:.06):i===m-1?.05:(i%2?1:.62));A.push([x-dy/l*h,y+dx/l*h]);C.push([x+dy/l*h,y-dx/l*h])}
    const tr=s=>{c.beginPath();A.forEach((p,i)=>{const o=C[i],mx=(p[0]+o[0])/2,my=(p[1]+o[1])/2,v=P(q,lp(mx,p[0],s),lp(my,p[1],s));i?c.lineTo(v[0],v[1]):c.moveTo(v[0],v[1])});for(let i=C.length-1;i>=0;i--){const p=A[i],o=C[i],mx=(p[0]+o[0])/2,my=(p[1]+o[1])/2,v=P(q,lp(mx,o[0],s),lp(my,o[1],s));c.lineTo(v[0],v[1])}c.closePath()};
    tr(1.25);c.strokeStyle='#0a1e30';c.lineWidth=1;c.stroke();c.fillStyle='#160a22';c.fill();if(e>0){c.globalAlpha=e;tr(.86);c.fillStyle=coul([240,150,60],[46,176,176]);c.fill();tr(.5);c.fillStyle=coul([255,220,130],[140,244,232]);c.fill();tr(.14);c.fillStyle='#fbfff6';c.fill();c.globalAlpha=1}}
  /* la grande déchirure : du sommet à la gueule, puis jusqu'à la jupe */
  const f=seg01(t,MZ.rompt-.08,.12);if(f>0){const g=(s,d,col)=>{c.beginPath();const Y=[-1.36,-1.2,-1.04,-.9,-.74,-.56,-.38,-.2,-.02,.1],j=i=>(i%2?.05:-.03)*(1-d);Y.forEach((y,i)=>{const p=P(q,-.004-j(i)*-1-d*-.0,y),a=P(q,.004,y);const mx=(p[0]+a[0])/2;const x=lp(p[0]-3,mx,d);i?c.lineTo(x,p[1]+(i===0?-3:0)):c.moveTo(x,p[1]-2)});for(let i=Y.length-1;i>=0;i--){const p=P(q,-.004,Y[i]),a=P(q,.004+j(i),Y[i]),mx=(p[0]+a[0])/2;c.lineTo(lp(a[0]+3,mx,d),a[1])}c.closePath();c.fillStyle=col;c.fill()};
    c.globalAlpha=f;g(0,0,'#2a0f28');g(0,.16,'#6a3e58');g(0,.3,'#1a0a20');if(e>0){c.globalAlpha=f*e;g(0,.38,'#1d7c86');g(0,.56,'#7deee0');g(0,.76,'#f6fffb')}c.globalAlpha=1}
  c.restore()}
/* ---------- la Rémanence : le Lumen volé monte, du turquoise au blanc ; il ne retourne pas dans la lanterne ---------- */
const HAUT=-70;
function voiles(c,t){const a=seg01(t,MZ.rompt,.5)*(1-seg01(t,11.6,1.8));if(a<=0)return;const mg=eo(seg01(t,MZ.rompt,2.1)),yh=lp(SOLB-10,HAUT-30,mg),g=c.createLinearGradient(0,SOLB,0,yh);g.addColorStop(0,'rgba(74,214,206,.9)');g.addColorStop(.3,'rgba(130,242,230,.6)');g.addColorStop(.62,'rgba(236,255,251,.36)');g.addColorStop(.9,'rgba(255,255,255,.04)');g.addColorStop(1,'rgba(255,255,255,0)');
  c.save();c.fillStyle=g;for(let k=0;k<7;k++){const mt=1.05*eo(seg01(t,MZ.rompt+k*.07,1.7)),ba=ei(seg01(t,10.3+k*.13,1.9));if(mt<=ba)continue;const n=22,A=[],C=[];
    for(let i=0;i<=n;i++){const u=lp(ba,mt,i/n),y=lp(SOLB-10,HAUT,u),am=6+46*u,x=NAP[0]-6+(k-3)*(4+13*u)+Math.sin(u*5.2-t*1.25+k*1.9)*am*.62+Math.sin(u*11-t*2+k)*5*u,w=(k%2?5:11)*(1+1.1*u)*Math.min(1,.25+i/n*2.5)*(1+.35*Math.sin(u*9-t*2.2+k*2));A.push([x-w,y]);C.push([x+w,y])}
    c.globalAlpha=a*(k%2?.55:.34);c.beginPath();A.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));for(let i=n;i>=0;i--)c.lineTo(C[i][0],C[i][1]);c.closePath();c.fill()}
  c.restore()}
const GR=[];{const r=rnd(61);for(let i=0;i<230;i++)GR.push([r(),r(),r(),r(),r()])}
function grains(c,t){c.save();for(let i=0;i<GR.length;i++){const[a,b,d,e,f]=GR[i];/* fuite lente pendant l'agonie, puis tout part */const av=i<50,t0=av?3.0+a*5.6:MZ.rompt+.02+a*a*2.4,D=av?2.2+b:2.8+b*2.2,k=(t-t0)/D;if(k<=0||k>=1)continue;const B=av?corpsA(t0):null,ox=av?B.x+(d-.5)*70:NAP[0]+(d-.5)*(110-40*k),oy=av?B.y-20-30*e*(1-AF(t0)):SOLB-12,h=av?90+80*e:430+90*e,x=ox+Math.sin(k*7+i)*(av?10:22)*k+(av?0:(d-.5)*90*k),y=oy-h*(av?eo(k):Math.pow(k,.85)),w=cl(k*1.7-.1),s=(1+2.3*f)*(1-.55*k)*(av?.8:1);
    c.globalAlpha=Math.min(1,k*9)*(1-k*k)*.95;c.fillStyle=`rgb(${Math.round(lp(96,255,w))},${Math.round(lp(236,255,w))},${Math.round(lp(226,255,w))})`;c.beginPath();c.moveTo(x,y-s*1.9);c.quadraticCurveTo(x+s*.9,y-s*.2,x,y+s*1.2);c.quadraticCurveTo(x-s*.9,y-s*.2,x,y-s*1.9);c.fill();if(i%13===0)gl(c,x,y,13,'190,255,246',.45*(1-k))}c.restore()}
/* ce qui arrive en haut y reste : de petites lueurs calmes, sans branches */
function hautes(c,t){const r=F_.rnd(14);for(let i=0;i<18;i++){const x=214+r()*300,y=-22+r()*150,a=eio(seg01(t,10.4+i*.12,.7))*(.82+.18*Math.sin(t*1.3+i*2.1)),q=1.1+.5*((i*7)%3);if(a<=0)continue;gl(c,x,y,8+q*2,'190,255,246',a*.6);c.save();c.globalAlpha*=a;c.fillStyle='#f4fffc';c.beginPath();c.ellipse(x,y,q*.8,q,0,0,TAU);c.fill();c.restore()}}
const F_=CFX;
/* ---------- la mer : le coup et la chute la soulèvent derrière le pont ---------- */
function gerbeMer(c,x,t0,h,w,t,sd){const u=(t-t0)/1.25;if(u<=0||u>=1)return;const H_=h*(1-Math.pow(2*Math.min(1,u*1.12)-1,2))*(u<.45?1:.96),W_=w*(.7+.5*u);if(H_<2)return;c.save();c.beginPath();c.rect(x-w*3,-60,w*6,G-24+60);c.clip();const yb=G-20;
  const pk=[[-.52,.62,.55],[.5,.74,.52],[-.04,1,.62]];
  for(const[dx,kh,kw]of pk){const X=x+dx*W_,hh=H_*kh*(.86+.2*NV.H1(kh*9|0,sd)),ww=W_*kw*1.25,m=(k,col,sx)=>{c.fillStyle=col;c.beginPath();c.moveTo(X-ww*k+sx,yb);c.bezierCurveTo(X-ww*.42*k+sx,yb-hh*.06,X-ww*.14*k+sx,yb-hh*.52*k,X+sx*.4-1.5,yb-hh*k);c.quadraticCurveTo(X+sx*.4,yb-hh*k-3,X+sx*.4+2,yb-hh*k+1);c.bezierCurveTo(X+ww*.16*k+sx,yb-hh*.5*k,X+ww*.4*k+sx,yb-hh*.08,X+ww*k+sx,yb);c.closePath();c.fill()};m(1,'#79bdb4',0);m(.86,'#b9e6d9',-ww*.06);m(.6,'#e9fff5',-ww*.12)}
  c.restore();
  c.fillStyle='#d9fff2';for(let i=0;i<16;i++){const a=NV.H1(i,sd+9)*2-1,b=NV.H1(i,sd+4),v=cl(u*1.25-b*.2);if(v<=0||v>=1)continue;const px=x+a*W_*(.4+1.3*v),py=yb-h*(.45+1.0*NV.H1(i+3,sd+21))*4*v*(1-v)*.95;if(py>yb-2)continue;c.beginPath();c.ellipse(px,py,1.3+1.8*b*(1-v),(1.8+2.4*b)*(1-v*.5),a*.6,0,TAU);c.fill()}}
function mer(c,t){[[2.78,330,62,26,1],[2.9,226,44,22,2],[2.92,560,48,22,3],[C_+.08,298,92,34,4],[C_+.16,196,58,26,5],[C_+.2,420,70,28,6],[C_+.34,110,40,22,7],[C_+.36,548,46,24,8]].forEach(q=>gerbeMer(c,q[1],q[0],q[2],q[3],t,q[4]));
  /* le reflet de la lumière qui monte, dans l'eau */const a=seg01(t,MZ.rompt+.1,.8)*(1-seg01(t,11.4,1.8));if(a>0){c.save();for(let i=0;i<9;i++){const y=G-43+i*2.6,w=(20+i*7)*(1+.2*Math.sin(t*1.7+i*2));c.globalAlpha=a*(.30-.02*i);c.fillStyle=i%3?'#8df0e2':'#eafffa';c.beginPath();c.ellipse(NAP[0]+Math.sin(t*1.3+i*1.4)*9,y,w,1.1,0,0,TAU);c.fill()}c.restore()}}
/* ---------- le Phare : la tour encaisse, puis elle retient tout le poids du monstre ; ses fenêtres s'éteignent une à une ---------- */
const LT=piste([[0,0],[MZ.agrippe,0],[4.3,.018],[MZ.cede,.05],[MZ.lache-.02,.095],[MZ.lache+.12,-.03],[MZ.lache+.32,.018],[MZ.lache+.55,-.008],[6.3,0],[MZ.fin,0]]);
function leanTour(t,u){return LT(t-.10*(1-u))*u}
const HT={t0:.38,t1:.68,t2:1,rL0:.3,rL1:.5,rL2:.6,rR0:.45,poing:.35,harpon:.25,piedL:0,piedR:0};
const secT=t=>pic(t,2.76,.03,.16)*5+pic(t,C_,.03,.2)*4+MZ.zaps.reduce((a,z)=>a+pic(t,z,.02,.08)*1.4,0);
function poseS([n,,,T],t){const u=HT[n]||0,q=abs({...T}),L=leanTour(t,u),sec=secT(t);q.x+=-L*(G-q.y)*.9+Math.sin(t*78+u*9)*sec*u;q.y+=Math.abs(L)*12*u+Math.cos(t*66+u*5)*sec*.4*u;q.r=(q.r||0)-L*(n==='t2'?1.25:.9);return q}
function socleP(c,t){
  LISTE.forEach(l=>{const n=l[0];if(!SOUCHE.has(n))return;const q=poseS(l,t);mettre(c,PC[P_[n][1]],q);
    if(n==='t0'||n==='t1'||n==='t2'){const h=n==='t2'?96:n==='t1'?64:66;c.save();c.translate(q.x,q.y);c.rotate(q.r||0);c.scale(q.sx||1,q.sy||1);for(let i=-2;i<=2;i++){const k=eio(seg01(t,MZ.fenetres+(n==='t2'?0:n==='t1'?.5:1)+((i*3+12)%5)*.13,.35));if(k<=0||n==='t2')continue;c.globalAlpha=k;c.fillStyle='#0d1422';c.fillRect(Math.sin(i*.52)*44-3.4,-h-11.4,6.8,10.8)}c.restore()}})}
const TUI=[];{const r=rnd(77);for(let i=0;i<15;i++)TUI.push([i<4?4.3+i*.17:i<9?MZ.lache+.02+(i-4)*.05:C_+.02+(i-9)*.05,592+r()*(i<9?40:150),i<9?246:232+r()*20,(r()-.62)*110,3.5+r()*4.5,r()*9])}
function tuiles(c,t){TUI.forEach(([t0,x,y,vx,s,a],i)=>{const u=t-t0;if(u<=0)return;const yf=G+10+(i%5)*5,g=900,tf=Math.sqrt(2*(yf-y)/g),v=Math.min(u,tf),b=u>tf?Math.max(0,Math.sin(Math.PI*cl((u-tf)/.26)))*14:0,px=x+vx*(v+(u>tf?Math.min(.26,u-tf)*.4:0)),py=y+.5*g*v*v-b,ro=a+(u<tf?u*7:tf*7+Math.min(.26,u-tf)*4),al=1-seg01(u,tf+3,.8);if(al<=0)return;
   c.save();c.globalAlpha*=al;c.translate(px,py);c.rotate(ro);c.beginPath();c.moveTo(-s,-s*.4);c.lineTo(s*.3,-s*.7);c.lineTo(s,s*.1);c.lineTo(-s*.2,s*.7);c.closePath();c.strokeStyle='#1b0e19';c.lineWidth=1.6;c.stroke();c.fillStyle='#643637';c.fill();c.beginPath();c.moveTo(-s,-s*.4);c.lineTo(s*.3,-s*.7);c.lineTo(0,0);c.closePath();c.fillStyle='#cf835a';c.fill();c.restore();
   if(u>tf&&u<tf+.4)F_.poussiere(c,px,yf+2,(u-tf)/.4,9,i+3)})}
/* ---------- ce qu'il en reste : une flaque d'encre et ses crocs ---------- */
const FLA=(()=>{const r=rnd(29),o=[];for(let i=0;i<30;i++)o.push(.84+.3*r()+(i%7===0?.2:0));return o})();
function flaque(c,k,cx=NAP[0],cy=NAP[1]){if(k<=0)return;const f=(m,dy,col)=>{c.beginPath();const n=30,P=i=>{const a=i/n*TAU,s=FLA[(i+30)%30]*lp(.5,1,k);return[cx+Math.cos(a)*(104*k*s+m),cy+dy+Math.sin(a)*(14.5*k*s+m*.35)]};let a=P(0),b=P(1);c.moveTo((a[0]+b[0])/2,(a[1]+b[1])/2);for(let i=1;i<=n;i++){const p=P(i),q=P(i+1);c.quadraticCurveTo(p[0],p[1],(p[0]+q[0])/2,(p[1]+q[1])/2)}c.closePath();c.fillStyle=col;c.fill()};
  f(2,0,'rgba(120,196,186,.35)');f(0,.6,'#050c14');c.save();c.globalAlpha*=.9;c.fillStyle='#173a48';c.beginPath();c.ellipse(cx-30*k,cy-3.6*k,40*k,2.4*k,-.03,0,TAU);c.fill();c.fillStyle='#6fb8ac';c.beginPath();c.ellipse(cx-38*k,cy-4.6*k,20*k,.9*k,-.03,0,TAU);c.fill();c.fillStyle='#12303d';c.beginPath();c.ellipse(cx+44*k,cy+3*k,24*k,1.8*k,.02,0,TAU);c.fill();c.restore()}
const CRO=[[-34,3,.3,8,9.35],[-15,8,-1.2,10,9.5],[4,1,.9,11,9.28],[17,7,2.6,9,9.62],[33,2,-.5,8,9.45],[-4,11,1.9,7,9.75],[50,8,.2,6,9.85]];
function crocsSol(c,t){CRO.forEach(([dx,dy,a,l,t0],i)=>{const u=t-t0;if(u<=0)return;const x0=NAP[0]+dx*.35,y0=SOLB-34,x1=NAP[0]+dx,y1=NAP[1]+dy-2,k=cl(u/.32),b=u>.32?Math.sin(Math.PI*cl((u-.32)/.2))*6:0,x=lp(x0,x1,cl(u/.5)),y=lp(y0,y1,k*k)-Math.sin(Math.PI*k)*10-b;
   c.save();c.translate(x,y);c.rotate(a+(1-cl(u/.52))*5);c.beginPath();c.moveTo(-l*.5,-l*.2);c.quadraticCurveTo(l*.2,-l*.34,l*.72,l*.1);c.quadraticCurveTo(0,l*.16,-l*.5,l*.2);c.closePath();c.strokeStyle='#2a1a1e';c.lineWidth=1.7;c.lineJoin='round';c.stroke();c.fillStyle='#f1e6c6';c.fill();c.beginPath();c.moveTo(-l*.5,l*.03);c.quadraticCurveTo(0,l*.1,l*.72,l*.1);c.quadraticCurveTo(0,l*.16,-l*.5,l*.2);c.closePath();c.fillStyle='#b59f7e';c.fill();c.restore()})}
/* ---------- le corps, à l'instant t ---------- */
function monstre(c,t){const B=corpsA(t);B.def=defDe(B);const y=MZ.yeux.map((z,i)=>{let o=.55+.35*seg01(t,.05,.4);const zk=secZ(t)[2];o*=1-.85*Math.min(1,zk*1.3);o*=1-seg01(t,2.0,.4)*(t<2.75?.9:0);if(t>2.75&&t<4.2)o=1.2-.3*seg01(t,3.6,.6);if(t>C_&&t<C_+.5)o*=.1+.9*seg01(t,C_+.2,.3);if(t>6)o*=.78+.1*Math.sin(t*1.7+i);const f=eio(seg01(t,z-.35,.45));return Math.max(0,o*(1-f))});
  const J=(X,Y)=>{const e=.02,a=B.def(X,Y),b=B.def(X+.3,Y),d=B.def(X-.3,Y),f=B.def(X,Y+e),h=B.def(X,Y-.3),g=B.def(X,Y+.3);return[(b[0]-d[0])/.6,(b[1]-d[1])/.6,(g[0]-h[0])/.6,(g[1]-h[1])/.6,a[0],a[1]]};
  const m=J(0,-.34);m[0]=Math.min(m[0],1.35);const gy=-.34*RB,fa=[m[0],m[1],m[2],Math.max(.12,m[3]),m[4]*RB-m[2]*gy,m[5]*RB-Math.max(.12,m[3])*gy];
  const enc=seg01(t,MZ.encre,1.15),fin=1-seg01(t,10.75,.5),vis=t<6?[-.72,.55]:[-.95,-.05];
  const Q={rot:B.rot,def:B.def,bras:(c,av)=>{c.save();c.rotate(-B.rot);c.translate(-B.x,-B.y);brasM(c,av,B,t);c.restore()},yeux:y,vise:vis,face:fa,lum:LUM(t),ys:Math.max(.3,Math.min(1,Math.abs(m[3])*1.15)),sur:(c,q)=>fissures(c,q,t,B)};
  const d=c=>NV.corps(c,B.x,B.y,RB,t+BAT,1,GU(t),Q);
  if(enc<=0)return void d(c);if(fin<=0)return;
  c.save();c.globalAlpha=fin;NV.cale('mort',c,120,250,420,240,x=>{d(x);x.globalCompositeOperation='source-atop';const g=x.createLinearGradient(0,SOLB+10,0,SOLB-60);g.addColorStop(0,`rgba(5,12,20,${cl(enc*1.7)})`);g.addColorStop(1,`rgba(9,22,34,${cl(enc*1.7-.55)})`);x.fillStyle=g;x.fillRect(100,200,500,320)});c.restore()}
/* rais de lumière qui sortent des fentes, dans la forme d'une lame douce, stables */
function rais(c,t){const a=pic(t,2.86,.3,.75)*(1-seg01(t,4.2,.8))+.9*pic(t,MZ.rompt-.04,.18,.55);if(a<.02)return;const B=corpsA(t);B.def=defDe(B);c.save();const L=t<6?[[0,-1.3,-1.62,190],[-.95,-.62,-2.75,130],[1.05,-.25,-.35,130],[-.4,-1.0,-2.15,150],[.58,-.8,-.95,150],[-.86,-.05,2.95,100]]:[[0,-.9,-1.57,330],[-.1,-.9,-1.9,220],[.1,-.9,-1.24,220],[-.12,-.8,-2.3,140],[.12,-.8,-.86,140]];
  L.forEach(([X,Y,an,l],i)=>{const p=monde(B,X,Y),g_=an+B.rot+.05*Math.sin(t*1.6+i),le=l*(.5+.5*Math.min(1,a)),w=l*.10,x1=p[0]+Math.cos(g_)*le,y1=p[1]+Math.sin(g_)*le,g=c.createLinearGradient(p[0],p[1],x1,y1);g.addColorStop(0,'rgba(214,255,246,.85)');g.addColorStop(.3,'rgba(110,236,226,.42)');g.addColorStop(1,'rgba(90,220,220,0)');c.globalAlpha=Math.min(1,a);c.fillStyle=g;c.beginPath();c.moveTo(p[0]-Math.sin(g_)*2,p[1]+Math.cos(g_)*2);c.lineTo(x1-Math.sin(g_)*w,y1+Math.cos(g_)*w);c.lineTo(x1+Math.sin(g_)*w,y1-Math.cos(g_)*w);c.lineTo(p[0]+Math.sin(g_)*2,p[1]-Math.cos(g_)*2);c.closePath();c.fill()});c.restore()}
/* ---------- la scène ---------- */
const PASX=t=>-10*pic(t,2.74,.08,.5)-20*eo(seg01(t,C_+.02,.28))-10*eo(seg01(t,7.4,.26))+(CLOCHE[0]-420+30)*eio(seg01(t,...MZ.marche));
/* temps du corps : celui du combat, qui continue */
let BAT=20,vu=null;
/* chemin de chaque bras au moment où il lâche sa pièce (rentre le ramène sous le manteau) */
let LIENS=null;
function liens(){LIENS=NV.lienP={};SF.M=null;NV.sansJupe=true;const x=document.createElement('canvas').getContext('2d');TENUS.forEach(n=>SF.lien(x,n,{...abs({...CHUTE[n]}),z:-1},{x:464,y:240,r:RB},1,0,BAT+lacheA(n)));NV.sansJupe=false;NV.lienP=null}
/* la lumière frappe : lames ouvertes chassées de part et d'autre, jamais une étoile */
const frappe=(x,y,u,R,d,n)=>{for(const s of[0,1])CK.chasse(x,y,u,{dir:s?-.15:Math.PI+.15,ev:.8,R,n,e:R*.1,d,sd:3+s*4})};
/* le Glas la laisse deux bras refermés sur la cloche : le premier éclair les fait lâcher, ils rentrent sous la jupe */
function lachent(c,t){if(t>=.62)return;const B=corpsA(t),k=1-ei(seg01(t,.34,.28)),lv=B.y+.47*RB,BX=TX+CHUTE.tete.x,BY=G-34;c.save();c.beginPath();c.rect(B.x-300,lv,600,400);c.clip();
  for(const g of[-1,1]){const q=(x,y)=>[lp(B.x+g*34,x,k),lp(lv-16,y,k)];NV.tentacule(c,NV.courbe([[B.x+g*24,lv-12],q(B.x+g*74,lv+26),q(BX+g*78,BY-20),q(BX+g*12,BY-40)],24,3,7,(t+BAT)*4),24,15,4,{v:g,pw:1.1})}c.restore()}
/* le Veilleur frappe : éclairs du ciel et de la lanterne. Dessiné après lui, pour partir de sa lanterne telle qu'elle est à cette image */
function coups(c,t){if(t>4.8)return;const F=CFX,B=corpsA(t);
  const ox=LAMP.x+0,oy=LAMP.y,bx=B.x,by=B.y-24;
  if(t<2.8){const a=cl(t*3)*(1-seg01(t,2.7,.1));gl(c,ox,oy,54+20*seg01(t,1.4,1.2),'255,214,120',.6*a);for(let k=0;k<2;k++){const an=k*2.6+Math.floor(t*14)*1.7,x=Math.cos(an),y=Math.sin(an);F.foudre(c,ox+x*17,oy+y*20,ox+x*50,oy+y*50,1.8,a,Math.floor(t*14)+k)}}   /* de petits arcs quittent la lanterne ; elle reste lisible */
  MZ.zaps.forEach((z,i)=>{const d=t-z;if(d<0||d>.2)return;const a=1-d/.2,w=3+i*.7,Bz=corpsA(t);Bz.def=defDe(Bz);const L=FIS[2+i]?FIS[2+i][1][i<6?2:1]:[0,-.6],h=monde(Bz,L[0],L[1]);if(i%2===0)F.foudre(c,h[0]+((i*97)%220-110),-40,h[0],h[1],w,a,i*13);else F.foudre(c,ox,oy,h[0],h[1],w,a,i*17);
    frappe(h[0],h[1],d+.02,58+6*i,.24,4);});
  if(t>1.95&&t<2.7){const g=(t-1.95)/.75;for(let k=0;k<5;k++){/* la foudre la cerne : chaque arc mord le bord du manteau de son côté, aucun ne passe par le centre */const a=[-2.75,-2.15,-1.35,-.75,-.2][k]+.18*Math.sin(t*5+k*2),r=230*(1-g)+92;F.foudre(c,bx+Math.cos(a)*r,by+Math.sin(a)*r*.7,bx+Math.cos(a-.35+.17*k)*56,by+Math.sin(a-.35+.17*k)*46,1.1+g*1.5,.5+g*.4,Math.floor(t*18)+k)}}
  const q=t-2.7;if(q>=0&&q<.6){const a=1-q/.6;NV.pilier(c,bx,by,a,q);F.foudre(c,ox,oy,bx,by,10*a+3,a,77);frappe(bx,by,q+.03,230,.5,5);}
  CK.bris(bx,by,q,{n:16,dir:-Math.PI/2,ev:2.7,v:430,r:6,pal:'verre',pal2:'or',sd:23,lx:70,ly:30,sol:SOLB+4});}
const scene=(c,t,rt_)=>{NV.G2=null;if(vu==null||t<vu||t<.05){BAT=rt_-t;liens()}vu=t;avance(t);
  const F=CFX;let sh=0;MZ.zaps.forEach((z,i)=>{if(t>=z&&t<z+.2)sh=6+i*1.2});sh=Math.max(sh,22*pic(t,2.71,.03,.3),16*pic(t,C_,.02,.22),4*pic(t,6.68,.02,.1),4*pic(t,7.38,.02,.1),7*pic(t,MZ.rompt,.05,.35),6*pic(t,MZ.lache+.05,.03,.16));if(sh<.4)sh=0;
  mer(c,t);
  c.fillStyle='rgba(1,8,12,.6)';c.beginPath();c.ellipse(TX,G+6,230,11,0,0,TAU);c.fill();lambeau(c,rt_);
  socleP(c,t);
  const B=corpsA(t),med={x:B.x,y:B.y,r:RB},pose={},vib=n=>pic(t,2.76,.03,.15)*3+pic(t,C_,.03,.16)*3.5+(lacheA(n)?pic(t,lacheA(n)+.05,.03,.12)*3:0);
  TENUS.forEach((n,i)=>{const q=abs({...CHUTE[n]});q.x+=Math.sin(t*70+i)*vib(n)*.6;q.y-=Math.abs(Math.sin(t*41+i*2))*vib(n)*.9;pose[n]=q});
  /* la grande cloche : elle porte la bête, bascule sous son poids et roule à sa place */
  const T0={x:TX+CHUTE.tete.x,y:G-62,r:0,sx:CHUTE.tete.sx,sy:CHUTE.tete.sy},T1=abs({...CHUTE.tete}),bas=ei(seg01(t,MZ.cede-.15,.62)),reb=t>MZ.cede+.47?Math.exp(-(t-MZ.cede-.47)*5)*Math.sin((t-MZ.cede-.47)*17)*.10:0,poids=seg01(t,4.2,.7)*(1-bas);
  const cloche={x:lp(T0.x,T1.x,bas)-14*Math.sin(Math.PI*bas),y:lp(T0.y,T1.y,bas)+2*poids,r:lp(0,CHUTE.tete.r,bas)+reb+.025*Math.sin(t*6)*poids+.05*secZ(t)[0]/13+.07*pic(t,2.76,.05,.3)*Math.sin((t-2.7)*20),sx:T0.sx,sy:T0.sy*(1-.05*poids)};
  const tete=()=>{mettre(c,PC.tete,cloche);fele(c,cloche,eio(seg01(t,MZ.fele,1.6)))};
  const une=n=>{if(n==='cage'){mettre(c,PC.cageFond,pose[n]);const et=eio(seg01(t,9.7,1));if(et>0){const q=pose[n];c.save();c.translate(q.x,q.y);c.rotate(q.r||0);c.scale(q.sx||1,q.sy||1);c.globalAlpha=.72*et;c.fillStyle='#0a1824';c.fillRect(-40,-36,80,70);c.restore()}mettre(c,PC.cageFace,pose[n])}else mettre(c,PC[P_[n][1]],pose[n])};
  NV.sansJupe=true;TENUS.forEach(n=>{const tn=t<lacheA(n);if(tn)SF.lien(c,n,pose[n],med,1,0,t+BAT);une(n);if(tn)SF.lien(c,n,pose[n],med,1,1,t+BAT)});TENUS.forEach(n=>rentre(c,n,B,t));NV.sansJupe=false;
  tuiles(c,t);
  const devant=t>2.76;if(devant)tete();
  /* ombre de la bête : elle grandit et se resserre à mesure qu'elle tombe */
  {const h=Math.max(0,SOLB-8-B.y),k=1-cl(h/210),a=(.18+.5*k)*(1-seg01(t,10.2,.8));c.fillStyle=`rgba(1,6,10,${a})`;c.beginPath();c.ellipse(lp(B.x,B.x-4,k),SOLB+5,lp(60,112,k)*(1+.2*AF(t)),lp(7,13,k),0,0,TAU);c.fill()}
  {const a=seg01(t,MZ.rompt-.1,.4)*(1-seg01(t,10.6,2));if(a>0)gl(c,NAP[0],SOLB+4,190,'104,232,220',.42*a)}
  flaque(c,eio(seg01(t,MZ.vide,1.9)));
  rais(c,t);monstre(c,t);if(!devant)tete();lachent(c,t);
  crocsSol(c,t);
  /* lambeaux de jupe arrachés par le coup */
  for(let i=0;i<9;i++){const u=(t-2.74-i*.02)/1.5;if(u<=0||u>=1)continue;const a=-2.9+i*.34,v=150+70*NV.H1(i,3),x=470+Math.cos(a)*v*eo(u)*1.1,y=236+Math.sin(a)*v*.8*eo(u)+190*u*u,s=(5+5*NV.H1(i,5))*(1-u*.35);c.save();c.globalAlpha=1-Math.pow(u,5);c.translate(x,y);c.rotate(i+u*7);c.beginPath();c.moveTo(-s,0);c.quadraticCurveTo(-s*.2,-s*.8,s,-s*.2);c.quadraticCurveTo(s*.2,s*.2,s*.5,s*.8);c.quadraticCurveTo(-s*.5,s*.6,-s,0);c.closePath();c.strokeStyle='#0a1e30';c.lineWidth=1.5;c.stroke();c.fillStyle=i%2?'#256a70':'#3f9d8f';c.fill();c.strokeStyle='#94606e';c.lineWidth=1.4;c.beginPath();c.moveTo(s*.9,-s*.15);c.quadraticCurveTo(s*.2,s*.2,s*.45,s*.7);c.stroke();c.restore()}
  /* la chute : le pont, l'eau, la poussière ; puis chaque bras qui claque */
  [[C_,374,120,0],[C_+.09,300,60,1],[C_+.13,452,64,2],[6.68,228,34,3],[7.38,204,34,4],[8.62,226,30,5]].forEach(([a,x,w,i])=>{const k=(t-a)/(i?.55:.9);if(k>0&&k<1){F.poussiere(c,x,SOLB+9,k,w,44+i);}});
  {const u=(t-C_)/.75;if(u>0&&u<1){c.fillStyle='#d9fff2';for(let i=0;i<34;i++){const a=NV.H1(i,71)*2-1,b=NV.H1(i,72),x=374+a*(70+150*u),y=SOLB+6-(70+80*b)*4*u*(1-u)*(1-.5*Math.abs(a));c.globalAlpha=1-u*u;c.beginPath();c.ellipse(x,y,1.2+1.6*b,2+2.6*b*(1-u),a*.7,0,TAU);c.fill()}c.globalAlpha=1}}
  voiles(c,t);grains(c,t);hautes(c,t);F.air(c,t);
  if(t>MZ.fin-1.6)gl(c,CLOCHE[0],CLOCHE[1],46,'190,255,240',.22*cl((t-MZ.fin+1.6)/.5));
  return{sh,dx:PASX(t)}};
/* le Veilleur : il frappe de tout son corps, encaisse le souffle, recule devant le bras, regarde monter la lumière, puis marche (S.heroW : pose imposée, 18-hero-draw.js) */
const JET=2.1;
const heros=u=>{const up=eio(cl(u/.4)),th=eo(cl((u-1.95)/.2)),P=(pose,o)=>{S.heroW={pose,o}};S.heroW=null;S.heroPose=null;S.heroAnim=null;
  if(u<3.95){const r=pic(u,2.72,.06,.3),re=eio(seg01(u,3.3,.65));S.heroPose=u<1.95?{staffA:lp(-1.42,-1.86,up),lean:-.06*up}:{staffA:lp(lp(-1.86,-.5,th)-.18*r,-1.42,re),lean:(.12*th-.2*r)*(1-re)};S.heroAnim=corpsContre(u,JET)}
  else if(u>C_&&u<C_+.62)P('hurt',{k:Math.sin(Math.PI*Math.pow(cl((u-C_)/.62),.6))*.9});
  else if(u>6.35&&u<8.5)P('block',{k:eio(seg01(u,6.35,.3))*(1-eio(seg01(u,8.25,.25)))});
  else if(u>MZ.marche[0]&&u<MZ.marche[0]+MZ.marche[1]-.15)S.heroVit=46;
  if(!(u>MZ.marche[0]&&u<MZ.marche[0]+MZ.marche[1]-.15))S.heroVit=0};
/* caméra : elle se serre sur la bête, suit sa chute, puis remonte avec la lumière */
const cam=(()=>{const z=piste([[0,1],[1.7,1.02],[2.65,1.22],[2.8,1.12],[3.4,1.14],[MZ.cede,1.17],[C_,1.2],[6.4,1.34],[8.6,1.42],[MZ.rompt+.2,1.36],[10.6,1.06],[11.6,1],[MZ.fin,1]]),x=piste([[0,W/2],[2.65,500],[4.4,520],[MZ.lache,500],[C_+.1,440],[6.5,390],[8.6,384],[10.6,440],[11.6,W/2],[MZ.fin,W/2]]),y=piste([[0,H/2],[2.65,262],[MZ.cede,290],[C_+.1,350],[6.5,370],[8.8,372],[10,270],[11.6,H/2],[MZ.fin,H/2]]);
return t=>t<MZ.fin?{z:Math.max(1.0001,z(t)),x:x(t),y:y(t)}:null})();
/* la nuit, derrière les personnages : elle se referme au coup et laisse voir la lumière qui monte ; jamais d'éclair */
const nuit=t=>.30*eio(seg01(t,.2,1.4))*(1-seg01(t,4.2,1.4))+.26*pic(t,2.7,.06,.5)+.34*eio(seg01(t,8.5,.8))*(1-seg01(t,11.2,2));
/* la fêlure de la cloche : une vraie fente dans le bronze. Elle part du bord cassé, s'affine en montant et se ramifie ;
   elle reste sur le métal, aux tons du bronze (plus de trait noir épais bordé de blanc) */
const FEL=[[[9,-27],[4,-35],[8,-43],[0,-52],[3,-60],[-5,-69],[-4,-78]],[[8,-43],[14,-48],[13,-55],[18,-61]],[[0,-52],[-7,-55],[-9,-62]]];
const fele=(c,q,k)=>{if(k<=0||!q)return;c.save();c.translate(q.x,q.y);c.rotate(q.r||0);c.scale(q.sx||1,q.sy||1);c.translate(0,30);
  FEL.forEach((L,j)=>{const kk=j?seg01(k,j===1?.4:.55,.45):seg01(k,0,.85);if(kk<=0)return;const n=L.length,m=(n-1)*kk,A=[],C=[],w0=j?1.1:2.5;
    for(let i=0;i<=Math.ceil(m);i++){const f=Math.min(i,m),a=Math.min(n-2,Math.floor(f)),u=f-a,x=lp(L[a][0],L[a+1][0],u),y=lp(L[a][1],L[a+1][1],u),w=w0*(1-f/Math.max(.01,m))*(i%2?1:.72)+(f<m?.18:0);A.push([x-w,y]);C.push([x+w,y])}
    const tr=()=>{c.beginPath();A.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));for(let i=C.length-1;i>=0;i--)c.lineTo(C[i][0],C[i][1]);c.closePath()};
    c.save();c.translate(1.1,.3);tr();c.fillStyle='rgba(240,168,120,.75)';c.fill();c.restore();tr();c.fillStyle='#2b1118';c.fill();
    if(!j){const g=c.createLinearGradient(0,-26,0,-50);g.addColorStop(0,'rgba(255,190,96,.9)');g.addColorStop(1,'rgba(214,96,40,0)');c.beginPath();A.forEach((p,i)=>{const mx=(p[0]+C[i][0])/2,h=(C[i][0]-p[0])*.2;i?c.lineTo(mx-h,p[1]):c.moveTo(mx-h,p[1])});for(let i=C.length-1;i>=0;i--){const mx=(A[i][0]+C[i][0])/2,h=(C[i][0]-A[i][0])*.2;c.lineTo(mx+h,C[i][1])}c.closePath();c.fillStyle=g;c.fill()}});
  c.restore()};
const reste=c=>{flaque(c,1);crocsSol(c,99)};
return{MZ,scene,coups,cam,heros,nuit,fele,reste}};
