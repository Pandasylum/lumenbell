/* ================= les ultimes du Colosse : ses gestes et ses pièces de feu =================
   Fabriqué par tools/c1_ultimes.py d'après les planches validées (docs/planches/src-c1-ultimes, src-c7-montee-combos), ne pas retoucher ici.
   ULK.OM.piste : une pose par clés · GS : le Colosse, marteau ou main libre · F6 : la matière commune (LB.matiere) · mkU(A) : traînée, langues, boule enchaînée, braise du marteau, coup qui porte.
   A : HX, ZV pieds du Veilleur ; KV sa taille ; EGT taille du Colosse ; haut, bel par où passe la boule. */
const ULK=(()=>{
const OM=(()=>{const cl=v=>v<0?0:v>1?1:v,
 sm=v=>{v=cl(v);return v*v*(3-2*v)},
 lp=(a,b,k)=>a+(b-a)*k,
 w=(u,a,b)=>cl((u-a)/(b-a)),
 HZ=(i,k)=>{const x=Math.sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x)};
const pose=(c,q,dx,dy)=>c.drawImage(q.e,0,0,q.W,q.H,q.B[0]+(dx||0),q.B[1]+(dy||0),q.W/q.d,q.H/q.d);
const fin=(c,s,B,px)=>{const m=c.getTransform();return Math.min(2,Math.hypot(m.a,m.b)*s,Math.sqrt((px||9e5)/((B[2]-B[0])*(B[3]-B[1]))))};
function piste(K,base,o){o=o||{};const net=o.net&&new Set(o.net.split(' ')),ret=o.ret||{},F=[];let P={...base};for(const [t,q,e] of K){P={...P,...q};F.push([t,P,e])}const n=F.length,Z=F[n-1][1],nb=Object.keys(Z).filter(k=>typeof Z[k]==='number'),
   al=(i,k)=>net&&!net.has(k)?null:F[i][2],pen=(i,k)=>(F[i+1][1][k]-F[i][1][k])/(F[i+1][0]-F[i][0]),
   /* la vitesse au passage de chaque clé : jamais plus que ce que permettent ses deux voisines */M=F.map((_,i)=>{const m={};for(const k of nb){const a=i&&i<n-1?pen(i-1,k):0,b=i&&i<n-1?pen(i,k):0,g=a*b<=0?0:2*a*b/(a+b),s=i?al(i,k):null,z=i<n-1?al(i+1,k):null;m[k]=[s==='in'?3*pen(i-1,k):s==='vif'?2*pen(i-1,k):s==='lin'?pen(i-1,k):g,z==='out'?3*pen(i,k):z==='lin'?pen(i,k):g]}return m}),
   val=(k,t)=>{if(t<=F[0][0])return F[0][1][k];if(t>=F[n-1][0])return Z[k];let i=0;while(t>=F[i+1][0])i++;const a=F[i][1][k],b=F[i+1][1][k];if(a===b)return a;const h=F[i+1][0]-F[i][0],u=(t-F[i][0])/h,v=1-u;return a*(1+2*u)*v*v+b*u*u*(3-2*u)+h*(M[i][k][1]*u*v*v-M[i+1][k][0]*u*u*v)};
  return t=>{let i=n-1;while(i&&t<F[i][0])i--;const R={...F[i][1]},f=o.fin?cl((o.fin-t)/.4):1;for(const k of nb)R[k]=val(k,t-(ret[k]||0)*f);return R}}
return{cl,sm,lp,w,HZ,pose,fin,piste}})();
const {cl,sm,lp,w,HZ}=OM;
const GS=(()=>{const DG=Math.PI/180,mi=(a,b,u)=>[lp(a[0],b[0],u),lp(a[1],b[1],u)],borne=(m,o,r)=>{const u=[m[0]-o[0],m[1]-o[1]],l=Math.hypot(u[0],u[1]);return l>r?[o[0]+u[0]*r/l,o[1]+u[1]*r/l]:m};
const R0={hx:0,hy:2,b:-.015,v:-.027,a:-.028,te:-.2,ja:0,el:1,dF:0,dN:0,mx:34,my:-96,ma:-62,mg:150,F:-56,P:66,Fh:0,Ph:0,yeux:.3,foy:.55,feu:1,X:0,Y:0,lh:0,Hx:-110,Hy:-110,ho:.4,bo:0,bk:.8,emb:0,ca:0,br:0,ouv:0,vide:0,ete:0,tr:0,tc:0};
/* des poses entières, reprises d'un combo à l'autre */
const PO7={/* levé devant lui : on voit la tête du marteau, et si elle brûle */arme:{hx:14,hy:20,b:.03,v:.04,a:.06,te:-.26,ja:5,dF:4,dN:-26,el:.97,mx:-24,my:-140,ma:-140,mg:156,yeux:.8,foy:.9},
 haut:{hx:42,hy:28,b:.08,a:.2,dF:26,mx:92,my:-212,ma:-14},passe:{hx:8,hy:14,b:-.03,a:.03,mx:28,my:-232,ma:-84,F:-74,dN:-14},
 frappe:{hx:-30,hy:27,b:-.13,v:-.1,a:-.14,te:-.22,ja:16,mx:-76,my:-106,ma:-208,mg:178,dF:4,dN:-46,F:-92,yeux:1},
 /* une main au marteau posé à terre derrière lui, l'autre libre */libre:{lh:1,mx:124,my:-124,ma:74,mg:150,dN:14},
 repos:{...R0}};
/* les points de son corps d'où montent les flammes, sans rien dessiner */const CORPS=[[-84,-262,.9],[-30,-300,1],[36,-296,1.1],[92,-262,1.1],[-112,-206,.9],[122,-208,1],[-84,-120,.8],[96,-120,1],[-60,-60,.7],[84,-50,.8],[30,-250,1.1],[0,-160,1]];
const corps=(P,t)=>{const S=COLOSSE.os({hx:P.hx,hy:P.hy,b:P.b,v:P.v,a:P.a,te:P.te,el:P.el,F:[P.F,-35.5,0],P:[P.P,-25,0]});return CORPS.map(z=>[...S.A(z[0],z[1]),z[2]])};
/* l'arête de ses épaules et de son dos, d'où le feu lèche vers l'avant */const bord=P=>{const C=corps(P);/* sept foyers, aucun pareil, jamais en rang */return[[4,0,.35,.62,8],[0,1,.12,.95,20],[0,1,.58,.5,2],[2,3,.05,.45,6],[2,3,.5,1.05,24],[3,5,.02,.6,10],[3,5,.55,.85,26]].map(([a,b,u,z,d])=>[lp(C[a][0],C[b][0],u),lp(C[a][1],C[b][1],u)+d,z])};
const TC=[-2,-156];const poseK=K=>OM.piste([[-2,{}],...K],R0);
function dessine(c,t,regle){const P=V.P,kf=P.kf||0,kn=P.kn||0,/* à genoux ; hl : le marteau lui échappe */hl=P.hl||0,K=COLOSSE,b=Math.sin(t*1.3),tx=P.tr*1.5*Math.sin(t*83),p={hx:P.hx+tx,hy:P.hy+b*.8,b:P.b,v:P.v,a:P.a+.006*b+.006*P.tr*Math.sin(t*71),te:P.te,ja:P.ja,el:P.el,dF:P.dF,dN:P.dN,F:[lp(P.F,-36,kf),lp(-35.5-P.Fh,-38,kf),-1.02*kf],P:[lp(P.P,92,kn),lp(-25-P.Ph,-44,kn),-1.02*kn],kf:[-72,-32,kf],kn:[50,-33,kn],H:[-138,-118],ho:P.ho,N:[112,-104],ng:1,no:.4,trouK:sm(P.ouv),trou:null,bt:[-112,-20],bs:4,bo:P.bo,bk:P.bk,pl:0,pr:0,q:[150,-56,104,18,196,-26],wL:0,wR:0,pL:0,pR:0,feu:P.feu,foy:P.foy,ca:P.ca,ra:0,rl:0,yeux:P.yeux,t};
 const S=K.os(p),nr=S.A(70+p.dN/p.el,-215),fr=S.A(-70+p.dF/p.el,-215),a=P.ma*DG,D=[Math.cos(a),Math.sin(a)];let m=borne([P.mx,P.my],nr,130),B0=[m[0]-D[0]*34,m[1]-D[1]*34];const q=borne(B0,fr,130),u=1-P.lh;m=[m[0]+(q[0]-B0[0])*u,m[1]+(q[1]-B0[1])*u];B0=[m[0]-D[0]*34,m[1]-D[1]*34];const H=mi(B0,borne([P.Hx,P.Hy],fr,146),sm(P.lh));
 p.bt=[H[0]-6,H[1]+10];Object.assign(p,{ham:{x:m[0]+D[0]*P.mg,y:m[1]+D[1]*P.mg,a},hamDer:P.lh>.5?1:0,hamAv:P.lh<.5&&P.ma<-66,main:m,N:m,ng:1,H,hg:P.lh>.4&&P.tc<.5?0:1,ns:-1,hs:-1});
 if(hl){const u=sm(hl);p.ham={x:lp(p.ham.x,190,u),y:lp(p.ham.y,-26,hl*hl),a:lp(a,Math.PI*1.02,hl*hl)};p.ng=0;p.no=.9;p.hamDer=1;p.hamAv=0;p.N=mi(m,[96,-64],u);p.main=p.N}const hm=p.ham;if(regle)regle(p);/* la phase règle la pose : jambes, ailes, marteau au dos */const Z=K.vif(c,p);p.ham=hm;const e=P.emb,det=[[S.coeur[0],S.coeur[1],46+30*e,'255,140,60',e*(1-.75*sm(P.ouv)),e]];if(e>.02)for(const [x,y,r] of [[10,-120,130],[-50,-250,120],[70,-220,120],[-70,-40,90],[80,-40,90]]){const z=S.A(x,y);det.push([z[0],z[1],r,'255,120,50',.4*e,.25])}if(e>.02&&P.kn!=null)for(const [z,r] of [[H,105],[mi(H,fr,.5),95]])det.push([z[0],z[1],r,'255,120,50',.4*e,.12]);if(P.ouv>.02)det.push([...S.A(TC[0],TC[1]),50,'255,120,50',P.ouv,.03]);if(P.br>.02)det.push([p.ham.x,p.ham.y,58,'255,140,60',P.br]);
 return{det,pointe:[p.ham.x,p.ham.y],coeur:S.tete,ham:[p.ham.x,p.ham.y,a],loin:P.tc<.5?Z.loin:(([E,W])=>{const l=Math.hypot(W[0]-E[0],W[1]-E[1])||1;return[W[0]+(W[0]-E[0])/l*13,W[1]+(W[1]-E[1])/l*13]})(Z.plaies.bras[0]),foyer:S.A(TC[0],TC[1]),gueule:Z.gueule,tete:S.T(-52,-244),ang:S.ang}}
/* la boule de sa ceinture, vraie image du Chapitre I */
const boulet=(c,x,y,a,z,d)=>{c.save();c.translate(x,y);COLOSSE.outils().boulet(c,a,z,d);c.restore()};
/* une main qui passe tout contre son épaule faisait tourner le bras d'un demi-tour en une image : le geste contourne l'épaule à DET.r, dans le même sens, et dure au moins DET.m de part et d'autre ; t0 à t1 : la durée de la scène.
   Les instants des clés loin de l'épaule ne bougent pas. Contrôle : tests/sauts.js */
const DET={r:58,m:.12,pas:1/120};function detour(pose,t0,t1){let L=null;const ep=P=>{const S=COLOSSE.os({hx:P.hx,hy:P.hy,b:P.b,v:P.v,a:P.a,te:P.te,el:P.el,F:[P.F,-35.5,0],P:[P.P,-25,0]});return[S.A(-70+P.dF/P.el,-215),S.A(70+P.dN/P.el,-215)]},MA=[['Hx','Hy'],['mx','my']],
  pol=(P,E,k)=>{const x=P[MA[k][0]]-E[k][0],y=P[MA[k][1]]-E[k][1];return[Math.hypot(x,y),Math.atan2(y,x)]};
 const fait=()=>{L=[];const n=Math.ceil((t1-t0)/DET.pas),T=[];for(let i=0;i<=n;i++){const t=t0+i*DET.pas,P=pose(t),E=ep(P);T.push([t,pol(P,E,0),pol(P,E,1),P.lh])}const g=Math.round(DET.m/DET.pas);
  for(const k of [0,1])for(let i=0;i<=n;i++){if(T[i][k+1][0]>=DET.r*.8||T[i][3]<.99)continue;let j=i;while(j<n&&T[j+1][k+1][0]<DET.r*.8)j++;const a=Math.max(0,i-g),b=Math.min(n,j+g);let tour=0;for(let q=a;q<b;q++){const d=T[q+1][k+1][1]-T[q][k+1][1];tour+=d-2*Math.PI*Math.round(d/2/Math.PI)}
   L.push({k,a:T[a][0],b:T[b][0],r:[T[a][k+1][0],T[b][k+1][0]],o:T[a][k+1][1],tour});i=b}};
 return t=>{const P=pose(t);if(!L)fait();for(const D of L){if(t<=D.a||t>=D.b)continue;const E=ep(P)[D.k],u=(t-D.a)/(D.b-D.a),r=Math.max(lp(D.r[0],D.r[1],u),DET.r*Math.sin(Math.PI*Math.min(1,Math.max(0,u)))),o=D.o+D.tour*lp(u,sm(u),.7);P[MA[D.k][0]]=E[0]+Math.cos(o)*r;P[MA[D.k][1]]=E[1]+Math.sin(o)*r}return P}}
const V={P:null,detour,piste:(K,B)=>OM.piste([[-2,{}],...K],B),corps,bord,R0,PO7,pose:poseK,dessine,boulet};return V})();
const F6=(()=>{const M=LB.matiere,
 {H:H2}=M;
const TONS={},
 HA={};
let TN='feu';
const R=n=>{if(n==='feu')n=TN;return TONS[n]||(M.R[n]?n:n==='fer'?'pierre':n)},
 feu=()=>TN==='feu',
 T=(n,v,a)=>M.T(R(n),v,a);
const ton=(n,f)=>{const o=TN;TN=n||'feu';try{return f()}finally{TN=o}},
 halo=(c,x,y,r,col,a)=>LB.da.glow(c,x,y,r,HA[TN]||col,HA[TN]?a*.55:a),
 vif=col=>feu()?col:M.T(R('feu'),.9,1);
const masse=(c,B,n,v,a)=>M.masse(c,R(n),B,v,a),
 grainsM=(c,n,P,v,a)=>M.grains(c,R(n),P,v,a);
const bandeC=(c,P,t,v,f,nf,n,large)=>M.flot(c,P.map(p=>[p[0],p[1],p[2],p[3],p[5]]),t,R(n||'feu'),v,f,nf,large);
const flammeJ=(c,x,y,a,l,s,t)=>{if(feu())M.langue(c,x,y,a,l,s,t,'feu',1)},
 foyer6=(c,x,y,w,h,t,s,l)=>{if(feu())M.foyer(c,x,y,w,h,t,s,l)};
const boom=(c,p,u,r,sd,o)=>M.boom(c,p[0],p[1],u,r,{ton:R('feu'),nuit:feu()?'suie':R('feu'),dur:.9,seed:sd,...o});
return{ton,halo,vif,feu,R,T,H2,masse,grainsM,bandeC,flammeJ,foyer6,boom}})();
const mkU=A=>{const {HX,ZV,KV,EGT}=A,HAUTB=A.haut,BEL=A.bel,RD=LB.DOME_FX.r*KV,PG=[HX+80*KV,ZV-76*KV];
const C1=(()=>{const PI=Math.PI,
 {masse:nue,grainsM,bandeC,flammeJ,foyer6,H2}=F6;
const chaine=(c,a,b,mou)=>{const k=.98*EGT;COLOSSE.outils().chaine(c,[a,[lp(a[0],b[0],.33),lp(a[1],b[1],.33)+mou],[lp(a[0],b[0],.67),lp(a[1],b[1],.67)+mou],b],k)};
const serree=(m,p)=>{const d=Math.hypot(p[0]-m[0],p[1]-m[1])||1,k=Math.min(d*.4,13*EGT);return[m[0]+(p[0]-m[0])/d*k,m[1]+(p[1]-m[1])/d*k]};
const sillon=(f,s,du,r,n)=>{const Q=[],P=[];n=n||14;for(let i=0;i<=n;i++){const q=f(s-du*i/n);if(!Q.length||Math.hypot(q[0]-Q[Q.length-1][0],q[1]-Q[Q.length-1][1])>2)Q.push(q)}const m=Q.length-1;if(m<3)return null;let L=0;for(let i=1;i<=m;i++)L+=Math.hypot(Q[i][0]-Q[i-1][0],Q[i][1]-Q[i-1][1]);const k=Math.min(1,L/(r*2));for(let i=0;i<=m;i++){const a=Q[Math.max(0,i-1)],b=Q[Math.min(m,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,u=i/m,z=r*k*Math.pow(1-u,.8);P.push([Q[i][0],Q[i][1],-(b[1]-a[1])/l,(b[0]-a[0])/l,-z,z])}return P};
const queue=(c,s,f,r,du)=>{const P=sillon(f,s,(du||.17)*1.25,r*1.05);if(!P)return;const n=P.length-1,mince=(k,m)=>P.slice(0,Math.max(4,Math.ceil(n*m))).map(p=>[p[0],p[1],p[2],p[3],p[4]*k,p[5]*k]);bandeC(c,P,s,.3,520,0,'feu',.8);bandeC(c,mince(.62,.85),s,.56,620,5,'feu',.8);
 c.save();c.globalAlpha*=.7;for(let i=0;i<6;i++){const u=(s*2.6+H2(i,71))%1,q=P[Math.min(n-1,1+Math.floor(u*(n-1)))],z=P[Math.min(n,2+Math.floor(u*(n-1)))],h=(H2(i,72)-.5)*1.1*q[5];flammeJ(c,q[0]+q[2]*h,q[1]+q[3]*h,Math.atan2(z[1]-q[1],z[0]-q[0]),r*(1.6+1.2*H2(i,73))*Math.sin(PI*Math.min(1,u+.2)),i+2,s)}c.restore();bandeC(c,mince(.32,.6),s,.86,700,0,'feu',.8);
 const G=[];for(let i=0;i<16;i++){const u=(s*1.9+H2(i,74))%1,q=P[Math.floor(u*n)];G.push([q[0]+(H2(i,75)-.5)*r*2.4,q[1]+(H2(i,76)-.5)*r*2.4-14*u,(1.4+2.2*H2(i,77))*(1-u),i+s*9])}grainsM(c,'feu',G,.86)};
const boule=(c,s,f,main,mou,ch,a)=>{const p=f(s),R=37*.8*EGT;if(ch>.02){c.save();c.globalAlpha*=Math.min(1,ch*1.4);c.save();c.globalCompositeOperation='screen';F6.halo(c,p[0],p[1],R*3.4,'255,130,56',.5*ch);c.restore();const z=f(s-.02),v=[z[0]-p[0],z[1]-p[1]],av=Math.min(1,Math.hypot(...v)/18),d0=Math.atan2(v[1]*av-8*(1-av),v[0]*av);for(let i=0;i<9;i++){const h=(i-4)/4*1.7,b=d0+h;flammeJ(c,p[0]+Math.cos(b)*R*.7,p[1]+Math.sin(b)*R*.7,d0+h*.45,R*(1.9-.5*Math.abs(h))*ch*(.8+.4*H2(i,61)),i+11,s,1)}c.restore()}
 chaine(c,serree(main,p),p,mou); GS.boulet(c,p[0],p[1],a,.86*EGT,Math.atan2(main[1]-p[1]+mou*3,main[0]-p[0]));if(ch>.02){c.save();c.globalAlpha*=ch;const L=[];for(let i=0;i<5;i++){const b=i*1.26+s*3;L.push([p[0]+Math.cos(b)*R*.82,p[1]+Math.sin(b)*R*.82,R*.2])}nue(c,L,'feu',.62);c.restore()}};
const explose=(c,p,u,B,t,sd,sol,an,ec)=>{if(u<0||u>2.6)return;F6.boom(c,p,u,135*B,sd,{an,ec:ec&&F6.R(ec),ne:Math.round(14*B),sol});
 /* des flammèches finissent sur la dalle */if(sol!=null)for(let i=0;i<5;i++){const f=w(u,.3+.05*i,.5+.05*i)*(1-w(u,1.1+.7*H2(i,sd+9),1.7+.8*H2(i,sd+9)));if(f>0){const z=(.4+.8*Math.pow(H2(i,sd+10),1.6))*Math.min(1.2,B+.25),x=p[0]+(H2(i,sd+11)-.5)*230*B;if(Math.abs(x-HX)<46)continue;foyer6(c,x,sol+7*H2(i,sd+12),12*z*f,38*z*f,u,i+sd,5*(H2(i,sd+13)-.3))}}};
const langues=(c,s,o,al)=>{const k=o.k;if(k<=.02)return;c.save();if(al!=null)c.globalAlpha*=al;const B=[];o.pts.forEach((p,i)=>{const z=(p[2]||1)*k;for(let j=0;j<2;j++){const v=(s*.7+H2(i*2+j,141))%1;B.push([p[0]+(H2(i*2+j,142)-.5)*34*z+(o.dx||0)*v,p[1]-34*z-60*z*v,(15+8*H2(i,143))*z*(1-v*v)*Math.min(1,v*5)])}});nue(c,B,'feu',.14);/* chaque flamme est la coulée du souffle, dressée : du pied à la pointe, sombre dehors, claire au cœur ; elle respire, penche et se rompt à son heure */
 const G=[];o.pts.forEach((p,i)=>{const z=(p[2]||1)*k,sd=(o.sd||0)*7+i;for(let j=0;j<2;j++){const e=sd*3+j,v=(s*(.75+.3*H2(e,146))+H2(e,147))%1,h=(132+62*H2(e,145))*z*(j?.62:1)*(.72+.34*Math.sin(PI*v)),la=(23+8*H2(e,144))*z*(j?.7:1),x0=p[0]+(j?(H2(e,148)-.5)*46*z:0),pen=(o.dx||0)*(.7+.5*H2(e,149))+22*z*(H2(e,150)-.5),X=u=>[x0+pen*Math.pow(u,1.5)+Math.sin(s*7.5-u*5+e*2)*13*z*u,p[1]+4*z-h*u],W=u=>la*Math.pow(1-u,1.05)*(1.15+.35*Math.sin(PI*Math.min(1,u*1.8)));
  c.save();/* cuite d'avance : une seule pose par flamme */LB.matiere.dresse(c,x0,p[1]+4*z,h,la,pen,s*7.5+e*2,F6.R('feu'));c.restore();for(let g=0;g<3;g++){const u=(s*(.9+.4*H2(e*5+g,151))+H2(e*5+g,152))%1,q=X(Math.min(1.15,u*1.2));G.push([q[0]+(H2(e*5+g,153)-.5)*la*1.7,q[1],(1.2+1.8*H2(e*5+g,154))*(1-u),g+s*8])}}});grainsM(c,'feu',G,.85);c.restore()};
const file=(c,s,f,ch)=>{if(ch>.02){c.save();c.globalAlpha*=Math.min(1,ch*1.4);queue(c,s,f,37*.8*EGT*1.05*ch,.12);c.restore()}};
return{chaine,serree,file,boule,explose,langues,queue}})();
const poly=(c,P,f)=>{c.fillStyle=f;c.beginPath();P.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fill()};
const morceauxB=(c,p,u,sl)=>{if(u<0||u>2.6)return;for(let i=0;i<11;i++){const a=-2.6+3.6*HZ(i,31),v=120+210*HZ(i,32),r=5+8*HZ(i,33),sol=(sl||ZV-3)-14*HZ(i,34),g=900,vy=Math.sin(a)*v,h=sol-p[1],tt=(-vy+Math.sqrt(vy*vy+2*g*h))/g,q=Math.min(u,tt),x=p[0]+Math.cos(a)*v*(q+.12*cl((u-tt)/.3)),y=u<tt?p[1]+vy*q+g/2*q*q:sol-7*Math.abs(Math.sin(cl((u-tt)/.25)*Math.PI)),ch=1-sm(w(u,.3,1.6));c.save();c.globalAlpha*=1-sm(w(u,1.8,2.6));c.fillStyle='rgba(6,6,22,.4)';if(u>tt*.6){c.beginPath();c.ellipse(x,sol+r*.5,r*1.1,r*.25,0,0,7);c.fill()}c.translate(x,y);c.rotate(q*9*(i%2?1:-1)+i);poly(c,[[-r,r*.3],[-r*.4,-r*.8],[r*.7,-r*.6],[r,r*.3],[0,r*.8]],'#1b1830');poly(c,[[-r,r*.3],[-r*.4,-r*.8],[r*.7,-r*.6],[-r*.1,0]],'#4a4470');c.globalAlpha*=ch;poly(c,[[-r*.1,0],[r*.7,-r*.6],[r,r*.3],[0,r*.8]],'#ff8a3a');c.restore()}};
const boulePath=m=>{if(m.bp)return m.bp;const T=[PG[0]+16,PG[1]-6],K=[[m.b-.9,{x:BEL[0],y:BEL[1]}],[m.b-.62,{x:BEL[0]-90,y:BEL[1]-150}],[m.b-.44,{x:HAUTB[0]+44,y:HAUTB[1]+46}],[m.b-.3,{x:HAUTB[0],y:HAUTB[1]}],[m.b,{x:T[0],y:T[1]},'in']];if(m.b2)K.push([m.b+.2,{x:420,y:210},'out'],[m.b+.42,{x:640,y:36}],[m.b2-.3,{x:HAUTB[0],y:HAUTB[1]}],[m.b2,{x:T[0],y:T[1]},'in']);const f=OM.piste(K,{x:0,y:0});return m.bp=t=>{const q=f(t);return[q.x,q.y]}};
const creve=(c,p,u,z,sd)=>C1.explose(c,p,u,z,u*1.4+sd,sd,ZV+2);
const CH={boule(c,s,m,main){const f=boulePath(m),p=f(s),d=Math.hypot(p[0]-main[0],p[1]-main[1]),ch=sm(w(s,m.b-.8,m.b-.45));c.save();c.globalAlpha*=w(s,m.b-.86,m.b-.8);C1.boule(c,s,f,main,34*(1-w(d,60,330)),ch,s*7);c.restore()},
 /* la chaîne vide retombe de sa main */reste(c,u,main){if(u>1)return;c.save();c.globalAlpha*=1-sm(w(u,.45,1));C1.chaine(c,C1.serree(main,[main[0],main[1]+90]),[lp(PG[0]+40,main[0]-40,sm(w(u,0,.45))),lp(PG[1],main[1]+130,sm(w(u,0,.4)))],50);c.restore()},};
const MA={l:null,braise(c,s,m,h,k,an){const an_=an,D=[Math.cos(an_),Math.sin(an_)],N=[-D[1],D[0]];if(k>.02){c.save();c.globalCompositeOperation='screen';LB.da.glow(c,h[0],h[1],118,'255,130,56',.75*k);c.restore();const p=t=>[h[0],h[1]],pts=[-1,-.35,.35,1].map(v=>[h[0]+N[0]*46*v+D[0]*6,h[1]+N[1]*46*v+D[1]*6,.78]),v=this.vit(s,m,h),G=C1.langues(c,s,{pts,k,dx:Math.max(-90,Math.min(90,-v[0]*.05)),sd:9},.95)}},vit(s,m,h){const l=this.l;this.l=[s,h[0],h[1]];if(!l||s<=l[0]||s-l[0]>.2)return[0,0];return[(h[0]-l[1])/(s-l[0]),(h[1]-l[2])/(s-l[0])]},};
return{HX,ZV,KV,EGT,RD,PG,C1,CH,MA,creve,morceauxB,boulePath,W:(q,p)=>[q.gx+p[0]*EGT,q.gy+p[1]*EGT]}};
return{OM,F6,GS,mkU}})();
